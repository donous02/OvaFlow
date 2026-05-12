"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LockKeyhole } from "lucide-react";

import { Button } from "@/components/ui/button";
import { login } from "@/services/auth";
import { setSession } from "@/store/session";

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const username = String(formData.get("username") ?? "");
    const password = String(formData.get("password") ?? "");

    try {
      const tokens = await login(username, password);
      setSession({ accessToken: tokens.access, refreshToken: tokens.refresh });
      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to sign in.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <section className="w-full max-w-sm rounded-md border border-border bg-white p-6 shadow-sm">
        <LockKeyhole className="h-6 w-6 text-primary" aria-hidden="true" />
        <h1 className="mt-4 text-2xl font-semibold">Sign in to OvaFlow</h1>
        <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
          <label className="grid gap-2 text-sm font-medium">
            Username
            <input
              className="rounded-md border border-border px-3 py-2"
              defaultValue="admin"
              name="username"
              required
            />
          </label>
          <label className="grid gap-2 text-sm font-medium">
            Password
            <input
              className="rounded-md border border-border px-3 py-2"
              defaultValue="admin12345"
              name="password"
              required
              type="password"
            />
          </label>
          {error ? <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p> : null}
          <Button disabled={isSubmitting} type="submit">
            {isSubmitting ? "Signing in..." : "Continue"}
          </Button>
        </form>
      </section>
    </main>
  );
}
