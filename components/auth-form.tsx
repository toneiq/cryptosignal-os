"use client";

import { useMemo, useState } from "react";
import { KeyRound, Mail } from "lucide-react";

import { createClient } from "@/lib/supabase/client";

export function AuthForm({ next = "/dashboard" }: { next?: string }) {
  const supabase = useMemo(() => createClient(), []);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function signInWithPassword() {
    setLoading(true);
    setStatus(null);

    if (!supabase) {
      setStatus("Supabase environment variables are not configured. Mock mode is active.");
      setLoading(false);
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);

    if (error) {
      setStatus(error.message);
      return;
    }

    window.location.href = next;
  }

  async function sendMagicLink() {
    setLoading(true);
    setStatus(null);

    if (!supabase) {
      setStatus("Supabase environment variables are not configured. Mock mode is active.");
      setLoading(false);
      return;
    }

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`
      }
    });

    setLoading(false);
    setStatus(error ? error.message : "Magic link sent. Check your inbox.");
  }

  return (
    <div className="glass-panel mx-auto w-full max-w-md rounded-lg p-5">
      <div className="mb-5">
        <h1 className="text-2xl font-black text-terminal-text">Access terminal</h1>
        <p className="mt-2 text-sm leading-6 text-terminal-muted">
          Sign in with email/password or request a magic link.
        </p>
      </div>
      <label className="mb-4 block">
        <span className="mb-2 block text-xs font-bold uppercase tracking-[0.1em] text-terminal-muted">Email</span>
        <input
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          type="email"
          autoComplete="email"
          className="w-full rounded-md border border-white/10 bg-black/40 px-3 py-3 text-terminal-text outline-none transition focus:border-terminal-green/50"
        />
      </label>
      <label className="mb-4 block">
        <span className="mb-2 block text-xs font-bold uppercase tracking-[0.1em] text-terminal-muted">Password</span>
        <input
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          type="password"
          autoComplete="current-password"
          className="w-full rounded-md border border-white/10 bg-black/40 px-3 py-3 text-terminal-text outline-none transition focus:border-terminal-green/50"
        />
      </label>
      <div className="grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={signInWithPassword}
          disabled={loading || !email || !password}
          className="inline-flex items-center justify-center gap-2 rounded-md border border-terminal-green/40 bg-terminal-green px-4 py-3 text-sm font-black text-black disabled:cursor-not-allowed disabled:opacity-50"
        >
          <KeyRound className="h-4 w-4" aria-hidden="true" />
          Sign in
        </button>
        <button
          type="button"
          onClick={sendMagicLink}
          disabled={loading || !email}
          className="inline-flex items-center justify-center gap-2 rounded-md border border-terminal-blue/30 bg-terminal-blue/10 px-4 py-3 text-sm font-black text-terminal-blue disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          Magic link
        </button>
      </div>
      {status ? (
        <div className="mt-4 rounded-md border border-white/10 bg-white/[0.035] p-3 text-sm text-terminal-muted">
          {status}
        </div>
      ) : null}
    </div>
  );
}
