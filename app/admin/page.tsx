import { Badge } from "@/components/badge";
import { PageHeader } from "@/components/page-header";
import { TerminalPanel } from "@/components/terminal-panel";
import { complianceControls, dataProviderHealth, modelEvaluations, performanceStats, resilienceScenarios, signals } from "@/lib/mock-data";

const adminActions = [
  "disable bad signal",
  "manually feature signal",
  "edit AI brief",
  "mark source unreliable",
  "force scan",
  "resend alert"
];

export default function AdminPage() {
  const controlsNeedingReview = complianceControls.filter((control) => control.status !== "passing").length;
  const providerWarnings = dataProviderHealth.filter((provider) => provider.status === "degraded" || provider.status === "offline").length;
  const resilienceWarnings = resilienceScenarios.filter((scenario) => scenario.status !== "passed").length;

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Admin"
        title="Operations dashboard"
        description="Admin-only surface for users, signal quality, failed scans, API health, subscriptions, alerts, news logs, and AI cost monitoring."
        badge="Admin only"
      />

      <div className="mb-6 grid gap-4 md:grid-cols-4">
        <AdminMetric label="Users" value="128" />
        <AdminMetric label="Signals" value={String(signals.length)} />
        <AdminMetric label="Provider warnings" value={String(providerWarnings)} />
        <AdminMetric label="Controls review" value={String(controlsNeedingReview)} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <TerminalPanel title="Signal quality">
          <div className="grid gap-3">
            {signals.map((signal) => (
              <div key={signal.id} className="rounded-md border border-white/10 bg-black/20 p-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone={signal.risk_score > 65 ? "red" : "green"}>{signal.asset_symbol}</Badge>
                  <Badge tone="blue">Conf {signal.confidence_score}</Badge>
                  <Badge tone="amber">Risk {signal.risk_score}</Badge>
                </div>
                <p className="mt-2 text-sm text-terminal-muted">{signal.title}</p>
              </div>
            ))}
          </div>
        </TerminalPanel>

        <TerminalPanel title="API health">
          <div className="grid gap-3">
            {dataProviderHealth.map((item) => (
              <div key={item.id} className="flex items-center justify-between rounded-md border border-white/10 bg-black/20 p-3">
                <div>
                  <div className="font-bold text-terminal-text">{item.provider_name}</div>
                  <div className="text-xs text-terminal-muted">
                    {item.latency_ms ? `${item.latency_ms}ms` : "local"} - fallback: {item.fallback_provider}
                  </div>
                </div>
                <Badge tone={item.status === "healthy" ? "green" : item.status === "degraded" ? "amber" : item.status === "offline" ? "red" : "blue"}>
                  {item.status}
                </Badge>
              </div>
            ))}
          </div>
        </TerminalPanel>

        <TerminalPanel title="Admin actions">
          <div className="grid gap-2 sm:grid-cols-2">
            {adminActions.map((action) => (
              <button
                key={action}
                type="button"
                className="rounded-md border border-white/10 bg-white/[0.035] px-3 py-3 text-left text-sm font-bold capitalize text-terminal-text transition hover:border-terminal-blue/30"
              >
                {action}
              </button>
            ))}
          </div>
        </TerminalPanel>

        <TerminalPanel title="Backtesting snapshot">
          <div className="grid gap-3">
            <Field label="Average 24h signal performance" value={`${performanceStats.averageSignalPerformance24h}%`} />
            <Field label="Average drawdown" value={`${performanceStats.averageDrawdown}%`} />
            <Field label="Best signal types" value={performanceStats.bestSignalTypes.join(", ")} />
            <Field label="Worst signal types" value={performanceStats.worstSignalTypes.join(", ")} />
          </div>
        </TerminalPanel>

        <TerminalPanel title="Model governance">
          <div className="grid gap-3">
            {modelEvaluations.map((item) => (
              <div key={item.id} className="rounded-md border border-white/10 bg-black/20 p-3">
                <div className="mb-2 flex flex-wrap gap-2">
                  <Badge tone="blue">{item.model_name}</Badge>
                  <Badge tone={item.false_positive_rate <= 18 ? "green" : item.false_positive_rate <= 24 ? "amber" : "red"}>
                    FPR {item.false_positive_rate}%
                  </Badge>
                </div>
                <p className="text-sm leading-6 text-terminal-muted">{item.recommendation}</p>
              </div>
            ))}
            <Field label="Resilience warnings" value={String(resilienceWarnings)} />
          </div>
        </TerminalPanel>
      </div>
    </main>
  );
}

function AdminMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="glass-panel rounded-lg p-4">
      <div className="text-xs font-bold uppercase tracking-[0.1em] text-terminal-muted">{label}</div>
      <div className="mt-3 font-mono text-3xl font-black text-terminal-text">{value}</div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-white/10 bg-black/20 p-3">
      <div className="text-[0.65rem] font-bold uppercase tracking-[0.1em] text-terminal-muted">{label}</div>
      <div className="mt-1 text-sm text-terminal-text">{value}</div>
    </div>
  );
}
