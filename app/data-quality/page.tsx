import { DatabaseZap, RadioTower, ShieldAlert } from "lucide-react";

import { Badge } from "@/components/badge";
import { Disclaimer } from "@/components/disclaimer";
import { PageHeader } from "@/components/page-header";
import { TerminalPanel } from "@/components/terminal-panel";
import { dataQualityIssues, externalConnectors, sourceReliabilityScores } from "@/lib/mock-data";

export default function DataQualityPage() {
  const trustedSources = sourceReliabilityScores.filter((source) => source.status === "trusted").length;
  const connectedConnectors = externalConnectors.filter((connector) => connector.status === "connected").length;
  const openIssues = dataQualityIssues.length;

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Phase 27"
        title="Source Reliability And Data Quality"
        description="Ranks data sources, tracks connector readiness, identifies stale or conflicting data, and prevents weak inputs from inflating signal confidence."
        badge="Data quality layer"
      />

      <div className="mb-6 grid gap-4 md:grid-cols-3">
        <Metric icon={ShieldAlert} label="Trusted Sources" value={`${trustedSources}/${sourceReliabilityScores.length}`} detail="eligible for confidence boosts" />
        <Metric icon={DatabaseZap} label="Connectors" value={`${connectedConnectors}/${externalConnectors.length}`} detail="live or planned feeds" />
        <Metric icon={RadioTower} label="Open Issues" value={String(openIssues)} detail="quality mitigations active" />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <TerminalPanel title="Source Reliability Scores">
          <div className="scrollbar-thin overflow-x-auto">
            <table className="terminal-table">
              <thead>
                <tr>
                  <th>Source</th>
                  <th>Type</th>
                  <th>Status</th>
                  <th>Reliability</th>
                  <th>Accuracy</th>
                  <th>Latency</th>
                  <th>Manipulation Risk</th>
                </tr>
              </thead>
              <tbody>
                {sourceReliabilityScores.map((source) => (
                  <tr key={source.id}>
                    <td>
                      <div className="font-bold text-terminal-text">{source.source_name}</div>
                      <div className="text-xs text-terminal-muted">{source.notes}</div>
                    </td>
                    <td>{source.source_type}</td>
                    <td>
                      <Badge tone={source.status === "trusted" ? "green" : source.status === "watch" ? "amber" : source.status === "blocked" ? "red" : "blue"}>
                        {source.status}
                      </Badge>
                    </td>
                    <td>{source.reliability_score}</td>
                    <td>{source.accuracy_score}</td>
                    <td>{source.latency_score}</td>
                    <td>{source.manipulation_risk}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TerminalPanel>

        <TerminalPanel title="Connector Readiness">
          <div className="grid gap-3">
            {externalConnectors.map((connector) => (
              <div key={connector.id} className="rounded-md border border-white/10 bg-black/20 p-3">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <Badge tone={connector.status === "connected" ? "green" : connector.status === "degraded" ? "amber" : connector.status === "mock" ? "blue" : "muted"}>
                    {connector.status}
                  </Badge>
                  <Badge tone="blue">{connector.provider_name}</Badge>
                  <Badge tone="muted">{connector.connector_type}</Badge>
                </div>
                <div className="grid grid-cols-2 gap-2 text-center">
                  <Mini label="Freshness" value={connector.freshness_seconds ? `${connector.freshness_seconds}s` : "pending"} />
                  <Mini label="Confidence" value={`${connector.confidence_score}/100`} />
                </div>
                <p className="mt-3 text-sm leading-6 text-terminal-muted">
                  Coverage: {connector.coverage.join(", ")}. Fallback: {connector.fallback}.
                </p>
              </div>
            ))}
          </div>
        </TerminalPanel>
      </div>

      <TerminalPanel title="Data Quality Issues" className="mt-6">
        <div className="grid gap-3 md:grid-cols-3">
          {dataQualityIssues.map((issue) => (
            <div key={issue.id} className="rounded-md border border-white/10 bg-black/20 p-3">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <Badge tone={issue.severity === "high" ? "red" : issue.severity === "medium" ? "amber" : "blue"}>{issue.severity}</Badge>
                <Badge tone="muted">{issue.issue_type}</Badge>
              </div>
              <div className="font-bold text-terminal-text">{issue.source_name}</div>
              <div className="mt-1 text-xs uppercase tracking-[0.1em] text-terminal-muted">{issue.affected_system}</div>
              <p className="mt-3 text-sm leading-6 text-terminal-muted">{issue.mitigation}</p>
            </div>
          ))}
        </div>
      </TerminalPanel>

      <div className="mt-6 rounded-md border border-terminal-blue/20 bg-terminal-blue/10 p-4 text-sm leading-6 text-terminal-blue">
        Data quality scores can reduce confidence, cap catalyst impact, or force a signal into watch-only status.
      </div>

      <Disclaimer className="mt-6" />
    </main>
  );
}

function Metric({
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

function Mini({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded border border-white/10 bg-white/[0.03] p-2">
      <div className="text-[0.62rem] font-bold uppercase tracking-[0.08em] text-terminal-muted">{label}</div>
      <div className="mt-1 font-mono text-sm font-black text-terminal-text">{value}</div>
    </div>
  );
}
