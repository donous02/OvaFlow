import { z } from "zod";

import { apiRequest } from "@/services/api";
import { authenticatedRequest } from "@/services/authenticated-api";

export const TicketSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  status: z.string(),
  priority: z.string(),
  impact: z.string(),
  urgency: z.string(),
  sla_due_at: z.string().nullable().optional(),
  first_response_at: z.string().nullable().optional(),
  resolved_at: z.string().nullable().optional(),
  history_events: z
    .array(
      z.object({
        id: z.string(),
        event_type: z.string(),
        from_value: z.string(),
        to_value: z.string(),
        actor: z.string().nullable().optional(),
        created_at: z.string()
      })
    )
    .optional(),
  comments: z
    .array(
      z.object({
        id: z.string(),
        author: z.string(),
        body: z.string(),
        is_internal: z.boolean(),
        created_at: z.string()
      })
    )
    .optional(),
  attachments: z
    .array(
      z.object({
        id: z.string(),
        uploaded_by: z.string(),
        file_name: z.string(),
        content_type: z.string(),
        size_bytes: z.number(),
        storage_key: z.string(),
        created_at: z.string()
      })
    )
    .optional(),
  created_at: z.string(),
  updated_at: z.string()
});

export type Ticket = z.infer<typeof TicketSchema>;

export type CreateTicketPayload = {
  title: string;
  description: string;
  priority: "low" | "medium" | "high" | "critical";
  impact: "low" | "medium" | "high";
  urgency: "low" | "medium" | "high";
};

export type UpdateTicketPayload = Partial<CreateTicketPayload> & {
  status?: "open" | "in_progress" | "resolved" | "closed";
  sla_due_at?: string | null;
  first_response_at?: string | null;
  resolved_at?: string | null;
};

export const TicketSummarySchema = z.object({
  total: z.number(),
  open: z.number(),
  in_progress: z.number(),
  resolved: z.number(),
  closed: z.number(),
  critical: z.number(),
  high: z.number(),
  sla_at_risk: z.number()
});

export type TicketSummary = z.infer<typeof TicketSummarySchema>;

type PaginatedTickets = {
  count: number;
  next: string | null;
  previous: string | null;
  results: Ticket[];
};

export async function getTickets(accessToken: string): Promise<PaginatedTickets> {
  return apiRequest<PaginatedTickets>("/tickets/", { accessToken });
}

export async function getAuthenticatedTickets(query = ""): Promise<PaginatedTickets> {
  return authenticatedRequest<PaginatedTickets>(`/tickets/${query}`);
}

export async function getTicket(accessToken: string, id: string): Promise<Ticket> {
  return apiRequest<Ticket>(`/tickets/${id}/`, { accessToken });
}

export async function getAuthenticatedTicket(id: string): Promise<Ticket> {
  return authenticatedRequest<Ticket>(`/tickets/${id}/`);
}

export async function getTicketSummary(accessToken: string): Promise<TicketSummary> {
  return apiRequest<TicketSummary>("/tickets/summary/", { accessToken });
}

export async function getAuthenticatedTicketSummary(): Promise<TicketSummary> {
  return authenticatedRequest<TicketSummary>("/tickets/summary/");
}

export async function createTicket(
  accessToken: string,
  payload: CreateTicketPayload
): Promise<Ticket> {
  return apiRequest<Ticket>("/tickets/", {
    method: "POST",
    accessToken,
    body: JSON.stringify(payload)
  });
}

export async function createAuthenticatedTicket(payload: CreateTicketPayload): Promise<Ticket> {
  return authenticatedRequest<Ticket>("/tickets/", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export async function updateAuthenticatedTicket(
  id: string,
  payload: UpdateTicketPayload
): Promise<Ticket> {
  return authenticatedRequest<Ticket>(`/tickets/${id}/`, {
    method: "PATCH",
    body: JSON.stringify(payload)
  });
}
