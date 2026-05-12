import { z } from "zod";

import { authenticatedRequest } from "@/services/authenticated-api";

export const AuditEventSchema = z.object({
  id: z.string(),
  actor: z.string().nullable(),
  action: z.string(),
  entity_type: z.string(),
  entity_id: z.string(),
  metadata: z.record(z.unknown()),
  created_at: z.string()
});

export type AuditEvent = z.infer<typeof AuditEventSchema>;

export const AsyncTaskLogSchema = z.object({
  id: z.string(),
  task_name: z.string(),
  task_id: z.string(),
  status: z.string(),
  entity_type: z.string(),
  entity_id: z.string(),
  payload: z.record(z.unknown()),
  result: z.record(z.unknown()),
  error: z.string(),
  created_at: z.string(),
  updated_at: z.string()
});

export type AsyncTaskLog = z.infer<typeof AsyncTaskLogSchema>;

type PaginatedAuditEvents = {
  count: number;
  next: string | null;
  previous: string | null;
  results: AuditEvent[];
};

type PaginatedAsyncTaskLogs = {
  count: number;
  next: string | null;
  previous: string | null;
  results: AsyncTaskLog[];
};

export async function getAuditEvents(query = ""): Promise<PaginatedAuditEvents> {
  return authenticatedRequest<PaginatedAuditEvents>(`/audit-events/${query}`);
}

export async function getAsyncTaskLogs(query = ""): Promise<PaginatedAsyncTaskLogs> {
  return authenticatedRequest<PaginatedAsyncTaskLogs>(`/async-task-logs/${query}`);
}
