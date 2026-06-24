"use client";

import { useState } from "react";
import { BellRing, Save } from "lucide-react";

import { defaultAlertPreferences } from "@/lib/mock-data";
import type { AlertPreferences } from "@/lib/types";

export function AlertPreferencesForm({ initial = defaultAlertPreferences }: { initial?: AlertPreferences }) {
  const [prefs, setPrefs] = useState(initial);
  const [status, setStatus] = useState<string | null>(null);

  function update<K extends keyof AlertPreferences>(key: K, value: AlertPreferences[K]) {
    setPrefs((current) => ({ ...current, [key]: value }));
  }

  async function save() {
    const response = await fetch("/api/alerts", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(prefs)
    });

    setStatus(response.ok ? "Alert preferences saved." : "Alert preferences kept locally in mock mode.");
  }

  return (
    <div className="glass-panel max-w-3xl rounded-lg p-5">
      <div className="mb-5 flex items-center gap-3">
        <div className="rounded-md border border-terminal-blue/30 bg-terminal-blue/10 p-2 text-terminal-blue">
          <BellRing className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h2 className="text-xl font-black text-terminal-text">Alert thresholds</h2>
          <p className="text-sm text-terminal-muted">Email first. SMS, push, Telegram, and Discord are structured for later.</p>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <Range
          label="Min opportunity"
          value={prefs.min_opportunity_score}
          onChange={(value) => update("min_opportunity_score", value)}
        />
        <Range
          label="Min undervaluation"
          value={prefs.min_undervaluation_score}
          onChange={(value) => update("min_undervaluation_score", value)}
        />
        <Range
          label="Max risk"
          value={prefs.max_risk_score}
          onChange={(value) => update("max_risk_score", value)}
        />
      </div>
      <div className="mt-5 grid gap-3 md:grid-cols-3">
        <Toggle
          label="Email"
          checked={prefs.alert_email_enabled}
          onChange={(value) => update("alert_email_enabled", value)}
        />
        <Toggle label="SMS later" checked={prefs.alert_sms_enabled} onChange={(value) => update("alert_sms_enabled", value)} />
        <Toggle label="Push later" checked={prefs.alert_push_enabled} onChange={(value) => update("alert_push_enabled", value)} />
      </div>
      <button
        type="button"
        onClick={save}
        className="mt-5 inline-flex items-center gap-2 rounded-md border border-terminal-green/40 bg-terminal-green px-4 py-3 text-sm font-black text-black"
      >
        <Save className="h-4 w-4" aria-hidden="true" />
        Save preferences
      </button>
      {status ? <p className="mt-3 text-sm text-terminal-muted">{status}</p> : null}
    </div>
  );
}

function Range({ label, value, onChange }: { label: string; value: number; onChange: (value: number) => void }) {
  return (
    <label className="rounded-md border border-white/10 bg-white/[0.03] p-3">
      <span className="mb-3 flex items-center justify-between text-xs font-bold uppercase tracking-[0.1em] text-terminal-muted">
        {label}
        <span className="font-mono text-terminal-text">{value}</span>
      </span>
      <input
        type="range"
        min="0"
        max="100"
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="w-full accent-terminal-green"
      />
    </label>
  );
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (value: boolean) => void }) {
  return (
    <label className="flex items-center justify-between gap-4 rounded-md border border-white/10 bg-white/[0.03] p-3 text-sm font-bold text-terminal-text">
      {label}
      <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} className="h-5 w-5 accent-terminal-green" />
    </label>
  );
}
