import Link from "next/link";
import { Activity, Inbox, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <main className="min-h-screen px-6 py-8">
      <section className="mx-auto grid w-full max-w-6xl gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="flex flex-col justify-center gap-6">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">OvaFlow</p>
            <h1 className="mt-3 text-4xl font-semibold leading-tight text-foreground md:text-5xl">
              AI-powered ticketing for enterprise incident operations.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
              Manage tickets, triage incidents, and prepare the workflow for AI-assisted
              classification, recommendations, and future RAG.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/dashboard">Open dashboard</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href="/tickets">View tickets</Link>
            </Button>
          </div>
        </div>

        <div className="grid gap-4">
          {[
            { icon: Inbox, label: "Ticket intake", value: "REST-first workflow" },
            { icon: Activity, label: "Operations", value: "PostgreSQL + Redis ready" },
            { icon: ShieldCheck, label: "Governance", value: "Audit-ready foundation" }
          ].map((item) => (
            <div className="rounded-md border border-border bg-white p-5 shadow-sm" key={item.label}>
              <item.icon className="h-5 w-5 text-primary" aria-hidden="true" />
              <h2 className="mt-4 text-lg font-semibold">{item.label}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{item.value}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
