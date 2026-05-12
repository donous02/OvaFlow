"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

import { Button } from "@/components/ui/button";
import { logout } from "@/services/auth";
import { clearSession, getSession } from "@/store/session";

export function AppShell({ children }: Readonly<{ children: React.ReactNode }>) {
  const router = useRouter();

  async function handleLogout() {
    const session = getSession();
    if (session.accessToken && session.refreshToken) {
      try {
        await logout(session.accessToken, session.refreshToken);
      } catch {
        // Local logout should still complete if the token is already invalid.
      }
    }

    clearSession();
    router.push("/login");
  }

  return (
    <div className="min-h-screen">
      <header className="border-b border-border bg-white">
        <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
          <Link className="text-sm font-semibold text-primary" href="/dashboard">
            OvaFlow
          </Link>
          <div className="flex items-center gap-2">
            <Button asChild variant="secondary">
              <Link href="/dashboard">Dashboard</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href="/tickets">Tickets</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href="/audit">Audit</Link>
            </Button>
            <Button aria-label="Sign out" onClick={handleLogout} variant="secondary">
              <LogOut className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </nav>
      </header>
      {children}
    </div>
  );
}
