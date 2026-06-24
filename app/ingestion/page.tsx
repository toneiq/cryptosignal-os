import { Activity, Clock, Database, RadioTower, ShieldCheck } from "lucide-react";

import { Badge } from "@/components/badge";
import { Disclaimer } from "@/components/disclaimer";
import { PageHeader } from "@/components/page-header";
import { TerminalPanel } from "@/components/terminal-panel";
import { ingestionFreshnessMetrics, ingestionPipelines, providerFailoverEvents } from "@/lib/mock-data";

export default function IngestionPage() {
  const freshPipelines = ingestionPipelines.filter((pipeline) => pipeline.status === "fresh").length;
  const delayedPipelines = ingestionPipelines.filter(
    (pipeline) => pipeline.status === "delayed" || pipeline.status === "stale" || pipeline.status === "failed"
  ).length;
  const activeFailovers = providerFailoverEvents.filter((event) => event.status !== "resolved").length;
  const avgLatency = Math.round(
    ingestionPipelines.reduce((total, pipeline) => total + pipeline.latency_ms, 0) / ingestionPipelines.length
  );

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Phase 17"
        title="Live Data Ingestion Hardening"
        description="Provider freshness, source attribution, fallback state, and stale-data handling for the feeds that power signals, alerts, market regime, and AI briefs."
        badge="Data trust layer"
      />

      <div className="mb-6 grid gap-4 md:grid-cols-4">
        <IngestionMetric icon={Database} label="Fresh Pipelines" value={`${freshPipelines}/${ingestionPipelines.length}`} detail="inside configured SLA" />
        <IngestionMetric icon={Clock} label="Delayed Watch" value={String(delayedPipelines)} detail="needs label or cap" />
        <IngestionMetric icon={RadioTower} label="Failovers" value={String(activeFailovers)} detail="active or monitoring" />
        <IngestionMetric icon={Activity} label="Avg Latency" value={`${avgLatency}ms`} detail="pipeline execution time" />
      </div>

      <TerminalPanel title="Ingestion Pipeline Status">
        <div className="scrollbar-thin overflow-x-auto">
          <table className="terminal-table">
            <thead>
              <tr>
                <th>Pipeline</th>
                <th>Status</th>
                <th>Cadence</th>
                <th>SLA</th>
                <th>Latency</th>
                <th>Rows</th>
                <th>Error Rate</th>
                <th>Fallback</th>
              </tr>
            </thead>
            <tbody>
              {ingestionPipelines.map((pipeline) => (
                <tr key={pipeline.id}>
                  <td>
                    <div className="font-bold text-terminal-text">{pipeline.name}</div>
                    <div className="text-xs text-terminal-muted">{pipeline.primary_provider}</div>
                  </td>
                  <td>
                    <Badge tone={statusTone(pipeline.status)}>{pipeline.status}</Badge>
                  </td>
                  <td>{pipeline.cadence_seconds ? `${pipeline.cadence_seconds}s` : "event"}</td>
                  <td>{pipeline.freshness_sla_seconds}s</td>
                  <td>{pipeline.latency_ms ? `${pipeline.latency_ms}ms` : "local"}</td>
                  <td>{pipeline.records_ingested}</td>
                  <td>{pipeline.error_rate.toFixed(1)}%</td>
                  <td>{pipeline.fallback_provider}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </TerminalPanel>

      <div className="mt-6 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <TerminalPanel title="Freshness SLA Monitor">
          <div className="grid gap-3">
            {ingestionFreshnessMetrics.map((metric) => (
              <div key={metric.id} className="rounded-md border border-white/10 bg-black/20 p-3">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <Badge tone={statusTone(metric.status)}>{metric.status}</Badge>
                  <Badge tone="blue">{metric.data_domain}</Badge>
                  <Badge tone="muted">{metric.age_seconds}s old</Badge>
                </div>
                <div className="h-2 overflow-hidden rounded bg-white/10">
                  <div
                    className={`h-full rounded ${metric.age_seconds <= metric.sla_seconds ? "bg-terminal-green" : "bg-terminal-red"}`}
                    style={{ width: `${Math.min(100, Math.round((metric.age_seconds / metric.sla_seconds) * 100))}%` }}
                  />
                </div>
                <div className="mt-2 text-xs text-terminal-muted">SLA: {metric.sla_seconds}s</div>
                <p className="mt-3 text-sm leading-6 text-terminal-muted">{metric.stale_data_action}</p>
              </div>
            ))}
          </div>
        </TerminalPanel>

        <TerminalPanel title="Provider Failover Events">
          <div className="grid gap-3">
            {providerFailoverEvents.map((event) => (
              <div key={event.id} className="rounded-md border border-white/10 bg-black/20 p-3">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <Badge tone={event.status === "resolved" ? "green" : event.status === "monitoring" ? "amber" : "red"}>
                    {event.status}
                  </Badge>
                  <Badge tone="blue">{event.provider_name}</Badge>
                  <Badge tone="muted">fallback: {event.fallback_provider}</Badge>
                </div>
                <div className="font-bold text-terminal-text">{event.trigger}</div>
                <p className="mt-2 text-sm leading-6 text-terminal-muted">{event.impact}</p>
              </div>
            ))}
          </div>
        </TerminalPanel>
      </div>

      <TerminalPanel title="Ingestion Guardrails" className="mt-6">
        <div className="grid gap-3 md:grid-cols-3">
          <Guardrail
            title="Stale data labeling"
            detail="Signals and briefs must show delayed-data context when freshness exceeds SLA."
          />
          <Guardrail
            title="Provider fallback"
            detail="Market and flow scans should use fallback providers or cached snapshots instead of failing silently."
          />
          <Guardrail
            title="Source attribution"
            detail="Every signal must keep provider/source references attached to the data timestamp."
          />
        </div>
      </TerminalPanel>

      <Disclaimer className="mt-6" />
    </main>
  );
}

function IngestionMetric({
  icon: Icon,
  label,
  value,
  detail
}: {
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  label: string;
  value: string;
  detail: string;
}) {
  return (
    <div className="glass-panel rounded-lg p-4">
      <div className="mb-4 flex items-center justify-between gap-3">
        <span className="text-xs font-bold uppercase tracking-[0.1em] text-terminal-muted">{label}</span>
        <Icon className="h-5 w-5 text-terminal-green" aria-hidden />
      </div>
      <div className="font-mono text-2xl font-black text-terminal-text">{value}</div>
      <div className="mt-2 text-sm leading-5 text-terminal-muted">{detail}</div>
    </div>
  );
}

function Guardrail({ title, detail }: { title: string; detail: string }) {
  return (
    <div className="rounded-md border border-white/10 bg-black/20 p-3">
      <div className="mb-2 flex items-center gap-2">
        <ShieldCheck className="h-4 w-4 text-terminal-green" aria-hidden />
        <div className="font-bold text-terminal-text">{title}</div>
      </div>
      <p className="text-sm leading-6 text-terminal-muted">{detail}</p>
    </div>
  );
}

function statusTone(status: string): "green" | "blue" | "violet" | "amber" | "red" | "muted" {
  if (status === "fresh") return "green";
  if (status === "mock") return "blue";
  if (status === "delayed") return "amber";
  if (status === "stale" || status === "failed") return "red";
  return "muted";
}
