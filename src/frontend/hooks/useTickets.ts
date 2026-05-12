"use client";

import { useQuery } from "@tanstack/react-query";

import { getTickets, getTicketSummary } from "@/services/tickets";

export function useTickets(accessToken: string) {
  return useQuery({
    queryKey: ["tickets"],
    queryFn: () => getTickets(accessToken),
    enabled: Boolean(accessToken)
  });
}

export function useTicketSummary(accessToken: string) {
  return useQuery({
    queryKey: ["tickets", "summary"],
    queryFn: () => getTicketSummary(accessToken),
    enabled: Boolean(accessToken)
  });
}
