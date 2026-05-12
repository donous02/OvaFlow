import { z } from "zod";

import { authenticatedRequest } from "@/services/authenticated-api";

export const AttachmentSchema = z.object({
  id: z.string(),
  ticket: z.string(),
  uploaded_by: z.string(),
  file_name: z.string(),
  content_type: z.string(),
  size_bytes: z.number(),
  storage_key: z.string(),
  created_at: z.string()
});

export type Attachment = z.infer<typeof AttachmentSchema>;

type PaginatedAttachments = {
  count: number;
  next: string | null;
  previous: string | null;
  results: Attachment[];
};

export async function getAttachments(ticketId: string): Promise<PaginatedAttachments> {
  return authenticatedRequest<PaginatedAttachments>(`/attachments/?ticket=${ticketId}`);
}

export async function createAttachment(payload: {
  ticket_id: string;
  file_name: string;
  content_type: string;
  size_bytes: number;
  storage_key: string;
}): Promise<Attachment> {
  return authenticatedRequest<Attachment>("/attachments/", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

