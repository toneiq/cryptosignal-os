import { CheckCircle2, CircleAlert, CircleX, RadioTower } from "lucide-react";

import { Badge } from "@/components/badge";
import { Disclaimer } from "@/components/disclaimer";
import { PageHeader } from "@/components/page-header";
import { TerminalPanel } from "@/components/terminal-panel";
import { getProductionSetupStatus, type SetupState } from "@/lib/production-setup";

export default async function SetupPage() {
  const status = await getProductionSetupStatus();

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Production setup"
        title="Launch readiness checklist"
        description="Verify Stripe, Supabase, scanner providers, AI summaries, money-flow data, webhooks, and scheduled scans without exposing secret values."
        badge={status.ready_for_paid_launch ? "Paid launch ready" : "Needs setup"}
      />

      <div className="mb-6 grid gap-4 md:grid-cols-4">
        <SummaryCard label="Ready" value={status.summary.ready} tone="green" />
        <SummaryCard label="Warnings" value={status.summary.warning} tone="amber" />
        <SummaryCard label="Missing" value={status.summary.missing} tone="red" />
        <SummaryCard label="Database" value={status.supabase_database_status} tone={status.supabase_database_status === "reachable" ? "green" : "amber"} />
      </div>

      <TerminalPanel title="Production checks">
        <div className="grid gap-3">
          {status.checks.map((check) => (
            <div key={check.key} className="rounded-md border border-white/10 bg-black/20 p-4">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <StateIcon state={check.state} />
                <h2 className="font-bold text-terminal-text">{check.label}</h2>
                <Badge tone={check.state === "ready" ? "green" : check.state === "warning" ? "amber" : "red"}>
                  {check.state}
                </Badge>
              </div>
              <p className="text-sm leading-6 text-terminal-muted">{check.detail}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {check.required.map((item) => (
                  <Badge key={item} tone="muted">
                    {item}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </TerminalPanel>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <EndpointPanel title="Stripe webhook URL" value={status.webhook_url ?? "Set NEXT_PUBLIC_APP_URL first"} />
        <EndpointPanel title="Cron scan URL" value={status.cron_url ?? "Set NEXT_PUBLIC_APP_URL first"} />
      </div>

      <Disclaimer className="mt-6" />
    </main>
  );
}

function SummaryCard({ label, value, tone }: { label: string; value: string | number; tone: "green" | "amber" | "red" }) {
  return (
    <div className="glass-panel rounded-lg p-4">
      <div className="text-xs font-bold uppercase tracking-[0.1em] text-terminal-muted">{label}</div>
      <div className={`mt-3 font-mono text-2xl font-black ${tone === "green" ? "text-terminal-green" : tone === "amber" ? "text-terminal-amber" : "text-terminal-red"}`}>
        {value}
      </div>
    </div>
  );
}

function StateIcon({ state }: { state: SetupState }) {
  if (state === "ready") return <CheckCircle2 className="h-5 w-5 text-terminal-green" aria-hidden />;
  if (state === "warning") return <CircleAlert className="h-5 w-5 text-terminal-amber" aria-hidden />;
  return <CircleX className="h-5 w-5 text-terminal-red" aria-hidden />;
}

function EndpointPanel({ title, value }: { title: string; value: string }) {
  return (
    <TerminalPanel title={title}>
      <div className="flex items-start gap-3">
        <RadioTower className="mt-1 h-5 w-5 shrink-0 text-terminal-blue" aria-hidden />
        <code className="break-all text-sm text-terminal-text">{value}</code>
      </div>
    </TerminalPanel>
  );
}
