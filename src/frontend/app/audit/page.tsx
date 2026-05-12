"use client";

import { useEffect, useState } from "react";

import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import {
  getAsyncTaskLogs,
  getAuditEvents,
  type AsyncTaskLog,
  type AuditEvent
} from "@/services/audit";

export default function AuditPage() {
  const [events, setEvents] = useState<AuditEvent[]>([]);
  const [tasks, setTasks] = useState<AsyncTaskLog[]>([]);
  const [view, setView] = useState<"events" | "tasks">("events");
  const [action, setAction] = useState("");
  const [entityType, setEntityType] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadEvents() {
      setIsLoading(true);
      setError(null);

      const params = new URLSearchParams();
      if (action) params.set("action", action);
      if (entityType) params.set("entity_type", entityType);

      try {
        const query = params.toString() ? `?${params.toString()}` : "";
        if (view === "events") {
          const data = await getAuditEvents(query);
          setEvents(data.results);
        } else {
          const data = await getAsyncTaskLogs(query);
          setTasks(data.results);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unable to load audit events.");
      } finally {
        setIsLoading(false);
      }
    }

    void loadEvents();
  }, [action, entityType, view]);

  return (
    <AppShell>
      <main className="px-6 py-8">
        <section className="mx-auto max-w-6xl">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">Audit</p>
            <h1 className="mt-2 text-3xl font-semibold">System activity</h1>
          </div>

          <div className="mt-6 flex gap-2">
            <Button onClick={() => setView("events")} type="button" variant={view === "events" ? "primary" : "secondary"}>
              Audit events
            </Button>
            <Button onClick={() => setView("tasks")} type="button" variant={view === "tasks" ? "primary" : "secondary"}>
              Async tasks
            </Button>
          </div>

          <div className="mt-6 grid gap-3 rounded-md border border-border bg-white p-4 shadow-sm sm:grid-cols-3">
            <label className="grid gap-2 text-sm font-medium">
              Action
              <input
                className="rounded-md border border-border px-3 py-2"
                onChange={(event) => setAction(event.target.value)}
                placeholder="ticket.updated"
                value={action}
              />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              Entity type
              <input
                className="rounded-md border border-border px-3 py-2"
                onChange={(event) => setEntityType(event.target.value)}
                placeholder="ticket"
                value={entityType}
              />
            </label>
            <div className="flex items-end">
              <Button
                onClick={() => {
                  setAction("");
                  setEntityType("");
                }}
                type="button"
                variant="secondary"
              >
                Clear filters
              </Button>
            </div>
          </div>

          <div className="mt-6 overflow-hidden rounded-md border border-border bg-white shadow-sm">
            {isLoading ? <p className="p-4 text-sm text-muted-foreground">Loading audit events...</p> : null}
            {error ? <p className="p-4 text-sm text-red-700">{error}</p> : null}
            {!isLoading && !error && view === "events" && events.length === 0 ? (
              <p className="p-4 text-sm text-muted-foreground">No audit events found.</p>
            ) : null}
            {!isLoading && !error && view === "tasks" && tasks.length === 0 ? (
              <p className="p-4 text-sm text-muted-foreground">No async task logs found.</p>
            ) : null}

            {view === "events" ? <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-muted text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 font-medium">Action</th>
                  <th className="px-4 py-3 font-medium">Entity</th>
                  <th className="px-4 py-3 font-medium">Actor</th>
                  <th className="px-4 py-3 font-medium">Created</th>
                </tr>
              </thead>
              <tbody>
                {events.map((event) => (
                  <tr className="border-t border-border" key={event.id}>
                    <td className="px-4 py-3 font-medium">{event.action}</td>
                    <td className="px-4 py-3">
                      {event.entity_type} · {event.entity_id || "n/a"}
                    </td>
                    <td className="px-4 py-3">{event.actor ?? "system"}</td>
                    <td className="px-4 py-3">{new Date(event.created_at).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table> : null}

            {view === "tasks" ? <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-muted text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 font-medium">Task</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Entity</th>
                  <th className="px-4 py-3 font-medium">Created</th>
                </tr>
              </thead>
              <tbody>
                {tasks.map((task) => (
                  <tr className="border-t border-border" key={task.id}>
                    <td className="px-4 py-3 font-medium">{task.task_name}</td>
                    <td className="px-4 py-3">{task.status}</td>
                    <td className="px-4 py-3">
                      {task.entity_type} · {task.entity_id || "n/a"}
                    </td>
                    <td className="px-4 py-3">{new Date(task.created_at).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table> : null}
          </div>
        </section>
      </main>
    </AppShell>
  );
}
