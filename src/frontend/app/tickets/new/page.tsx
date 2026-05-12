"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { createAuthenticatedTicket, type CreateTicketPayload } from "@/services/tickets";

export default function NewTicketPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const payload: CreateTicketPayload = {
      title: String(formData.get("title") ?? ""),
      description: String(formData.get("description") ?? ""),
      impact: String(formData.get("impact") ?? "medium") as CreateTicketPayload["impact"],
      urgency: String(formData.get("urgency") ?? "medium") as CreateTicketPayload["urgency"],
      priority: String(formData.get("priority") ?? "medium") as CreateTicketPayload["priority"]
    };

    try {
      const ticket = await createAuthenticatedTicket(payload);
      router.push(`/tickets/${ticket.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to create ticket.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AppShell>
    <main className="px-6 py-8">
      <section className="mx-auto max-w-3xl">
        <Button asChild variant="secondary">
          <Link href="/tickets">Back to tickets</Link>
        </Button>

        <form className="mt-6 grid gap-5 rounded-md border border-border bg-white p-6 shadow-sm" onSubmit={handleSubmit}>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">New ticket</p>
            <h1 className="mt-2 text-3xl font-semibold">Create incident</h1>
          </div>

          <label className="grid gap-2 text-sm font-medium">
            Title
            <input className="rounded-md border border-border px-3 py-2" name="title" required />
          </label>

          <label className="grid gap-2 text-sm font-medium">
            Description
            <textarea className="min-h-36 rounded-md border border-border px-3 py-2" name="description" required />
          </label>

          <div className="grid gap-4 sm:grid-cols-3">
            <label className="grid gap-2 text-sm font-medium">
              Impact
              <select className="rounded-md border border-border px-3 py-2" name="impact">
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </label>
            <label className="grid gap-2 text-sm font-medium">
              Urgency
              <select className="rounded-md border border-border px-3 py-2" name="urgency">
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </label>
            <label className="grid gap-2 text-sm font-medium">
              Priority
              <select className="rounded-md border border-border px-3 py-2" name="priority">
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="critical">Critical</option>
              </select>
            </label>
          </div>

          {error ? <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p> : null}
          <Button disabled={isSubmitting} type="submit">
            {isSubmitting ? "Creating..." : "Create ticket"}
          </Button>
        </form>
      </section>
    </main>
    </AppShell>
  );
}
