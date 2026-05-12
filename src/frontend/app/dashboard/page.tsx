"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Activity, AlertTriangle, CheckCircle2, Clock } from "lucide-react";

import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { getAuthenticatedTicketSummary, type TicketSummary } from "@/services/tickets";

export default function DashboardPage() {
  const [summary, setSummary] = useState<TicketSummary | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadSummary() {
      try {
        setSummary(await getAuthenticatedTicketSummary());
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unable to load dashboard metrics.");
      }
    }

    void loadSummary();
  }, []);

  const metrics = [
    { label: "Open tickets", value: summary?.open ?? 0, icon: Clock },
    { label: "In progress", value: summary?.in_progress ?? 0, icon: Activity },
    { label: "Critical", value: summary?.critical ?? 0, icon: AlertTriangle },
    { label: "Resolved", value: summary?.resolved ?? 0, icon: CheckCircle2 },
    { label: "SLA at risk", value: summary?.sla_at_risk ?? 0, icon: AlertTriangle }
  ];

  return (
    <AppShell>
    <main className="px-6 py-8">
      <section className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">Dashboard</p>
            <h1 className="mt-2 text-3xl font-semibold">Operations overview</h1>
          </div>
          <Button asChild>
            <Link href="/tickets">Open ticket queue</Link>
          </Button>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {metrics.map((metric) => (
            <div className="rounded-md border border-border bg-white p-5 shadow-sm" key={metric.label}>
              <metric.icon className="h-5 w-5 text-primary" aria-hidden="true" />
              <p className="mt-4 text-sm text-muted-foreground">{metric.label}</p>
              <p className="mt-2 text-3xl font-semibold">{metric.value}</p>
            </div>
          ))}
        </div>

        {error ? (
          <div className="mt-6 flex items-center justify-between gap-4 rounded-md border border-border bg-white p-4 text-sm text-red-700 shadow-sm">
            <span>{error}</span>
            <Button asChild variant="secondary">
              <Link href="/login">Sign in</Link>
            </Button>
          </div>
        ) : null}

        <div className="mt-6 rounded-md border border-border bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">SLA and AI readiness</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Ticket metrics are loaded from `/api/v1/tickets/summary/` when a valid session is available.
          </p>
        </div>
      </section>
    </main>
    </AppShell>
  );
}
