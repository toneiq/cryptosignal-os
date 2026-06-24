"use client";

import { useMemo, useState } from "react";
import { Plus, Trash2 } from "lucide-react";

import { watchlistAssets } from "@/lib/mock-data";
import { createClient } from "@/lib/supabase/client";
import type { WatchlistAsset } from "@/lib/types";

export function WatchlistManager({ initialAssets = watchlistAssets }: { initialAssets?: WatchlistAsset[] }) {
  const supabase = useMemo(() => createClient(), []);
  const [assets, setAssets] = useState(initialAssets);
  const [symbol, setSymbol] = useState("");
  const [name, setName] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  async function addAsset() {
    const nextAsset = {
      id: crypto.randomUUID(),
      asset_symbol: symbol.trim().toUpperCase(),
      asset_name: name.trim() || symbol.trim().toUpperCase(),
      created_at: new Date().toISOString()
    };

    setAssets((current) => [nextAsset, ...current]);
    setSymbol("");
    setName("");

    if (!supabase) {
      setStatus("Mock mode: configure Supabase to persist watchlists.");
      return;
    }

    await fetch("/api/watchlist", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        asset_symbol: nextAsset.asset_symbol,
        asset_name: nextAsset.asset_name
      })
    });
  }

  async function removeAsset(id: string) {
    setAssets((current) => current.filter((asset) => asset.id !== id));

    if (!supabase) {
      setStatus("Mock mode: configure Supabase to persist watchlists.");
      return;
    }

    await fetch(`/api/watchlist?id=${id}`, { method: "DELETE" });
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[360px_1fr]">
      <div className="glass-panel rounded-lg p-4">
        <h2 className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-terminal-muted">
          Add watch asset
        </h2>
        <div className="mt-4 grid gap-3">
          <input
            value={symbol}
            onChange={(event) => setSymbol(event.target.value)}
            placeholder="Symbol, e.g. SOL"
            className="rounded-md border border-white/10 bg-black/40 px-3 py-3 text-sm outline-none focus:border-terminal-green/50"
          />
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Asset name"
            className="rounded-md border border-white/10 bg-black/40 px-3 py-3 text-sm outline-none focus:border-terminal-green/50"
          />
          <button
            type="button"
            onClick={addAsset}
            disabled={!symbol.trim()}
            className="inline-flex items-center justify-center gap-2 rounded-md border border-terminal-green/40 bg-terminal-green px-4 py-3 text-sm font-black text-black disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add asset
          </button>
        </div>
        {status ? <p className="mt-3 text-sm text-terminal-muted">{status}</p> : null}
      </div>
      <div className="glass-panel rounded-lg">
        <div className="border-b border-white/10 px-4 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] text-terminal-muted">
          Watchlist
        </div>
        <div className="divide-y divide-white/10">
          {assets.map((asset) => (
            <div key={asset.id} className="flex items-center justify-between gap-3 px-4 py-3">
              <div>
                <div className="font-bold text-terminal-text">{asset.asset_symbol}</div>
                <div className="text-sm text-terminal-muted">{asset.asset_name}</div>
              </div>
              <button
                type="button"
                onClick={() => removeAsset(asset.id)}
                className="rounded-md border border-terminal-red/30 bg-terminal-red/10 p-2 text-terminal-red"
                aria-label={`Remove ${asset.asset_symbol}`}
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
