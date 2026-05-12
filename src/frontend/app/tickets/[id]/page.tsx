"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import {
  createAttachment,
  getAttachments,
  type Attachment
} from "@/services/attachments";
import { createComment, getComments, type Comment } from "@/services/comments";
import {
  getAuthenticatedTicket,
  updateAuthenticatedTicket,
  type Ticket,
  type UpdateTicketPayload
} from "@/services/tickets";

type TicketDetailPageProps = {
  params: {
    id: string;
  };
};

export default function TicketDetailPage({ params }: TicketDetailPageProps) {
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const [ticketData, commentData, attachmentData] = await Promise.all([
          getAuthenticatedTicket(params.id),
          getComments(params.id),
          getAttachments(params.id)
        ]);
        setTicket(ticketData);
        setComments(commentData.results);
        setAttachments(attachmentData.results);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unable to load ticket.");
      }
    }

    void load();
  }, [params.id]);

  async function handleUpdate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsSaving(true);

    const formData = new FormData(event.currentTarget);
    const payload: UpdateTicketPayload = {
      status: String(formData.get("status") ?? "open") as UpdateTicketPayload["status"],
      priority: String(formData.get("priority") ?? "medium") as UpdateTicketPayload["priority"],
      impact: String(formData.get("impact") ?? "medium") as UpdateTicketPayload["impact"],
      urgency: String(formData.get("urgency") ?? "medium") as UpdateTicketPayload["urgency"],
      sla_due_at: String(formData.get("sla_due_at") || "") || null
    };

    try {
      setTicket(await updateAuthenticatedTicket(params.id, payload));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to update ticket.");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleCommentCreate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      await createComment({
        ticket_id: params.id,
        body: String(formData.get("body") ?? ""),
        is_internal: Boolean(formData.get("is_internal"))
      });
      form.reset();
      setComments((await getComments(params.id)).results);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to create comment.");
    }
  }

  async function handleAttachmentCreate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      await createAttachment({
        ticket_id: params.id,
        file_name: String(formData.get("file_name") ?? ""),
        content_type: String(formData.get("content_type") ?? ""),
        size_bytes: Number(formData.get("size_bytes") ?? 0),
        storage_key: String(formData.get("storage_key") ?? "")
      });
      form.reset();
      setAttachments((await getAttachments(params.id)).results);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to create attachment metadata.");
    }
  }

  return (
    <AppShell>
      <main className="px-6 py-8">
        <section className="mx-auto max-w-5xl">
          <Button asChild variant="secondary">
            <Link href="/tickets">Back to tickets</Link>
          </Button>

          <div className="mt-6 rounded-md border border-border bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">Ticket</p>
            <h1 className="mt-2 text-3xl font-semibold">{ticket?.title ?? params.id}</h1>
            {error ? <p className="mt-4 text-sm text-red-700">{error}</p> : null}

            {ticket ? (
              <div className="mt-5 grid gap-6">
                <p className="text-sm leading-6 text-muted-foreground">{ticket.description}</p>

                <div className="grid gap-3 text-sm sm:grid-cols-4">
                  {[
                    ["Status", ticket.status],
                    ["Priority", ticket.priority],
                    ["Impact", ticket.impact],
                    ["Urgency", ticket.urgency]
                  ].map(([label, value]) => (
                    <div className="rounded-md bg-muted p-3" key={label}>
                      <span className="text-muted-foreground">{label}</span>
                      <p className="mt-1 font-medium">{value}</p>
                    </div>
                  ))}
                </div>

                <form className="grid gap-4 border-t border-border pt-5 sm:grid-cols-4" onSubmit={handleUpdate}>
                  <label className="grid gap-2 text-sm font-medium">
                    Status
                    <select className="rounded-md border border-border px-3 py-2" defaultValue={ticket.status} name="status">
                      <option value="open">Open</option>
                      <option value="in_progress">In progress</option>
                      <option value="resolved">Resolved</option>
                      <option value="closed">Closed</option>
                    </select>
                  </label>
                  <label className="grid gap-2 text-sm font-medium">
                    Priority
                    <select className="rounded-md border border-border px-3 py-2" defaultValue={ticket.priority} name="priority">
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                      <option value="critical">Critical</option>
                    </select>
                  </label>
                  <label className="grid gap-2 text-sm font-medium">
                    Impact
                    <select className="rounded-md border border-border px-3 py-2" defaultValue={ticket.impact} name="impact">
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </select>
                  </label>
                  <label className="grid gap-2 text-sm font-medium">
                    Urgency
                    <select className="rounded-md border border-border px-3 py-2" defaultValue={ticket.urgency} name="urgency">
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </select>
                  </label>
                  <label className="grid gap-2 text-sm font-medium sm:col-span-2">
                    SLA due at
                    <input
                      className="rounded-md border border-border px-3 py-2"
                      defaultValue={ticket.sla_due_at ?? ""}
                      name="sla_due_at"
                      type="datetime-local"
                    />
                  </label>
                  <div className="sm:col-span-4">
                    <Button disabled={isSaving} type="submit">
                      {isSaving ? "Saving..." : "Save changes"}
                    </Button>
                  </div>
                </form>
              </div>
            ) : null}
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <section className="rounded-md border border-border bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold">Comments</h2>
              <form className="mt-4 grid gap-3" onSubmit={handleCommentCreate}>
                <textarea className="min-h-28 rounded-md border border-border px-3 py-2 text-sm" name="body" required />
                <label className="flex items-center gap-2 text-sm">
                  <input name="is_internal" type="checkbox" />
                  Internal note
                </label>
                <Button type="submit">Add comment</Button>
              </form>
              <div className="mt-5 grid gap-3">
                {comments.map((comment) => (
                  <article className="rounded-md bg-muted p-3 text-sm" key={comment.id}>
                    <p className="font-medium">{comment.author}</p>
                    <p className="mt-1 text-muted-foreground">{comment.body}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="rounded-md border border-border bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold">Attachments</h2>
              <form className="mt-4 grid gap-3" onSubmit={handleAttachmentCreate}>
                <input className="rounded-md border border-border px-3 py-2 text-sm" name="file_name" placeholder="file name" required />
                <input className="rounded-md border border-border px-3 py-2 text-sm" name="content_type" placeholder="content type" />
                <input className="rounded-md border border-border px-3 py-2 text-sm" min="0" name="size_bytes" placeholder="size bytes" type="number" />
                <input className="rounded-md border border-border px-3 py-2 text-sm" name="storage_key" placeholder="storage key" />
                <Button type="submit">Add metadata</Button>
              </form>
              <div className="mt-5 grid gap-3">
                {attachments.map((attachment) => (
                  <article className="rounded-md bg-muted p-3 text-sm" key={attachment.id}>
                    <p className="font-medium">{attachment.file_name}</p>
                    <p className="mt-1 text-muted-foreground">
                      {attachment.content_type || "unknown"} · {attachment.size_bytes} bytes
                    </p>
                  </article>
                ))}
              </div>
            </section>
          </div>

          <section className="mt-6 rounded-md border border-border bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold">History</h2>
            <div className="mt-3 grid gap-3">
              {(ticket?.history_events ?? []).length === 0 ? (
                <p className="text-sm text-muted-foreground">No history events yet.</p>
              ) : null}
              {(ticket?.history_events ?? []).map((event) => (
                <div className="rounded-md bg-muted p-3 text-sm" key={event.id}>
                  <p className="font-medium">{event.event_type}</p>
                  <p className="mt-1 text-muted-foreground">
                    {event.from_value || "none"} to {event.to_value || "none"} by {event.actor ?? "system"}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </section>
      </main>
    </AppShell>
  );
}
