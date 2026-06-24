"use client";

import { RotateCcw } from "lucide-react";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-3xl items-center px-4 py-10 sm:px-6 lg:px-8">
      <div className="glass-panel w-full rounded-lg p-6">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-terminal-red">Terminal error</p>
        <h1 className="mt-3 text-3xl font-black text-terminal-text">The scan view failed to load.</h1>
        <p className="mt-3 text-sm leading-6 text-terminal-muted">
          {error.message || "An unexpected error occurred while loading market intelligence."}
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-5 inline-flex items-center gap-2 rounded-md border border-terminal-green/40 bg-terminal-green px-4 py-3 text-sm font-black text-black"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Retry scan
        </button>
      </div>
    </main>
  );
}
