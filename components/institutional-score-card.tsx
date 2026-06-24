import { Badge } from "@/components/badge";
import { TerminalPanel } from "@/components/terminal-panel";
import type { InstitutionalScore, Signal } from "@/lib/types";
import { cn } from "@/lib/utils";

const componentLabels: { key: keyof Omit<InstitutionalScore, "signal_id" | "asset_symbol" | "final_score" | "grade">; label: string }[] = [
  { key: "opportunity_score", label: "Opportunity" },
  { key: "money_flow_score", label: "Money Flow" },
  { key: "undervaluation_score", label: "Undervaluation" },
  { key: "catalyst_score", label: "Catalyst" },
  { key: "narrative_score", label: "Narrative" },
  { key: "liquidity_score", label: "Liquidity" },
  { key: "risk_score", label: "Risk" },
  { key: "execution_score", label: "Execution" },
  { key: "correlation_score", label: "Correlation" },
  { key: "market_regime_score", label: "Regime" },
  { key: "historical_similarity_score", label: "Similarity" }
];

export function InstitutionalScoreCard({
  score,
  signal,
  compact = false
}: {
  score: InstitutionalScore;
  signal?: Signal;
  compact?: boolean;
}) {
  return (
    <TerminalPanel
      title={`${score.asset_symbol} Institutional Signal Score™`}
      action={<GradeBadge grade={score.grade} />}
      className="h-full"
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <div className="font-mono text-4xl font-black text-terminal-text">{score.final_score}</div>
            <p className="mt-1 text-xs font-bold uppercase tracking-[0.12em] text-terminal-muted">
              Final institutional score
            </p>
          </div>
          <div className="text-right">
            <div className="text-lg font-black text-terminal-text">{score.asset_symbol}</div>
            {signal ? <p className="mt-1 max-w-[220px] text-xs leading-5 text-terminal-muted">{signal.signal_type}</p> : null}
          </div>
        </div>

        {signal ? <p className="text-sm leading-6 text-terminal-muted">{signal.summary}</p> : null}

        {!compact ? (
          <div className="grid gap-2 sm:grid-cols-2">
            {componentLabels.map((component) => {
              const value = score[component.key];
              const isRisk = component.key === "risk_score";
              return <ScoreRow key={component.key} label={component.label} value={value} inverse={isRisk} />;
            })}
          </div>
        ) : null}
      </div>
    </TerminalPanel>
  );
}

export function GradeBadge({ grade }: { grade: InstitutionalScore["grade"] }) {
  const tone = grade === "A+" || grade === "A" ? "green" : grade === "B" ? "blue" : grade === "C" ? "amber" : "red";
  return <Badge tone={tone}>{grade}</Badge>;
}

function ScoreRow({ label, value, inverse = false }: { label: string; value: number; inverse?: boolean }) {
  const normalized = inverse ? 100 - value : value;
  const fill = Math.max(5, Math.min(100, normalized));

  return (
    <div className="rounded-md border border-white/10 bg-black/20 p-3">
      <div className="mb-2 flex items-center justify-between gap-3">
        <span className="text-[0.65rem] font-bold uppercase tracking-[0.1em] text-terminal-muted">{label}</span>
        <span
          className={cn(
            "font-mono text-xs font-black",
            normalized >= 75 ? "text-terminal-green" : normalized >= 55 ? "text-terminal-amber" : "text-terminal-red"
          )}
        >
          {value}
        </span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
        <div
          className={cn(
            "h-full rounded-full",
            normalized >= 75 ? "bg-terminal-green" : normalized >= 55 ? "bg-terminal-amber" : "bg-terminal-red"
          )}
          style={{ width: `${fill}%` }}
        />
      </div>
    </div>
  );
}
