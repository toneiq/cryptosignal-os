"use client";

import { useState } from "react";
import { ExternalLink, Loader2 } from "lucide-react";

export function BillingPortalButton() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function openPortal() {
    setLoading(true);
    setError(null);

    const response = await fetch("/api/stripe/create-billing-portal-session", {
      method: "POST"
    });
    const data = (await response.json()) as { url?: string; error?: string };
    setLoading(false);

    if (data.url) {
      window.location.href = data.url;
      return;
    }

    setError(data.error ?? "Billing portal is not available yet.");
  }

  return (
    <div>
      <button
        type="button"
        onClick={openPortal}
        disabled={loading}
        className="inline-flex items-center gap-2 rounded-md border border-terminal-blue/30 bg-terminal-blue/10 px-4 py-3 text-sm font-black text-terminal-blue transition hover:bg-terminal-blue/15 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <ExternalLink className="h-4 w-4" aria-hidden />}
        Open customer portal
      </button>
      {error ? (
        <div className="mt-3 rounded-md border border-terminal-amber/30 bg-terminal-amber/10 p-3 text-sm text-terminal-amber">
          {error}
        </div>
      ) : null}
    </div>
  );
}
