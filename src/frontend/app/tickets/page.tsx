"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Plus } from "lucide-react";

import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { getAuthenticatedTickets, type Ticket } from "@/services/tickets";

export default function TicketsPage() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");

  useEffect(() => {
    async function loadTickets() {
      try {
        const params = new URLSearchParams();
        if (statusFilter) params.set("status", statusFilter);
        if (priorityFilter) params.set("priority", priorityFilter);
        const query = params.toString() ? `?${params.toString()}` : "";
        const data = await getAuthenticatedTickets(query);
        setTickets(data.results);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unable to load tickets.");
      } finally {
        setIsLoading(false);
      }
    }

    void loadTickets();
  }, [priorityFilter, statusFilter]);

  return (
    <AppShell>
    <main className="px-6 py-8">
      <section className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">Tickets</p>
            <h1 className="mt-2 text-3xl font-semibold">Incident queue</h1>
          </div>
          <Button asChild>
            <Link href="/tickets/new">
              <Plus className="h-4 w-4" aria-hidden="true" />
              New ticket
            </Link>
          </Button>
        </div>

        <div className="mt-6 grid gap-3 rounded-md border border-border bg-white p-4 shadow-sm sm:grid-cols-3">
          <label className="grid gap-2 text-sm font-medium">
            Status
            <select
              className="rounded-md border border-border px-3 py-2"
              onChange={(event) => setStatusFilter(event.target.value)}
              value={statusFilter}
            >
              <option value="">All</option>
              <option value="open">Open</option>
              <option value="in_progress">In progress</option>
              <option value="resolved">Resolved</option>
              <option value="closed">Closed</option>
            </select>
          </label>
          <label className="grid gap-2 text-sm font-medium">
            Priority
            <select
              className="rounded-md border border-border px-3 py-2"
              onChange={(event) => setPriorityFilter(event.target.value)}
              value={priorityFilter}
            >
              <option value="">All</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </label>
          <div className="flex items-end">
            <Button
              onClick={() => {
                setStatusFilter("");
                setPriorityFilter("");
              }}
              type="button"
              variant="secondary"
            >
              Clear filters
            </Button>
          </div>
        </div>

        <div className="mt-6 overflow-hidden rounded-md border border-border bg-white shadow-sm">
          {isLoading ? <p className="p-4 text-sm text-muted-foreground">Loading tickets...</p> : null}
          {error ? (
            <div className="flex items-center justify-between gap-4 p-4 text-sm text-red-700">
              <span>{error}</span>
              <Button asChild variant="secondary">
                <Link href="/login">Sign in</Link>
              </Button>
            </div>
          ) : null}
          {!isLoading && !error && tickets.length === 0 ? (
            <p className="p-4 text-sm text-muted-foreground">No tickets yet.</p>
          ) : null}
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-muted text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-medium">Title</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Priority</th>
              </tr>
            </thead>
            <tbody>
              {tickets.map((ticket) => (
                <tr className="border-t border-border" key={ticket.id}>
                  <td className="px-4 py-3">
                    <Link className="font-medium text-primary" href={`/tickets/${ticket.id}`}>
                      {ticket.title}
                    </Link>
                  </td>
                  <td className="px-4 py-3">{ticket.status}</td>
                  <td className="px-4 py-3">{ticket.priority}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
    </AppShell>
  );
}
