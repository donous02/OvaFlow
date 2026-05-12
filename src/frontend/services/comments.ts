import { z } from "zod";

import { authenticatedRequest } from "@/services/authenticated-api";

export const CommentSchema = z.object({
  id: z.string(),
  ticket: z.string(),
  author: z.string(),
  body: z.string(),
  is_internal: z.boolean(),
  created_at: z.string(),
  updated_at: z.string()
});

export type Comment = z.infer<typeof CommentSchema>;

type PaginatedComments = {
  count: number;
  next: string | null;
  previous: string | null;
  results: Comment[];
};

export async function getComments(ticketId: string): Promise<PaginatedComments> {
  return authenticatedRequest<PaginatedComments>(`/comments/?ticket=${ticketId}`);
}

export async function createComment(payload: {
  ticket_id: string;
  body: string;
  is_internal: boolean;
}): Promise<Comment> {
  return authenticatedRequest<Comment>("/comments/", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

