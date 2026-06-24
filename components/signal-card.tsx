import Link from "next/link";
import { Eye, Radar } from "lucide-react";

import { Badge } from "@/components/badge";
import { GradeBadge } from "@/components/institutional-score-card";
import type { InstitutionalScore, Signal } from "@/lib/types";
import { cn, shortDate } from "@/lib/utils";

export function SignalCard({
  signal,
  compact = false,
  institutionalScore
}: {
  signal: Signal;
  compact?: boolean;
  institutionalScore?: InstitutionalScore;
}) {
  const directionTone = signal.direction === "bullish" ? "green" : signal.direction === "bearish" ? "red" : "blue";

  return (
    <article className="glass-panel rounded-lg p-4 transition hover:border-terminal-green/30">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <Badge tone={directionTone}>{signal.signal_type}</Badge>
            <Badge tone="muted">{signal.asset_symbol}</Badge>
            {institutionalScore ? <GradeBadge grade={institutionalScore.grade} /> : null}
            <span className="text-xs text-terminal-muted">{shortDate(signal.created_at)}</span>
          </div>
          <h3 className="text-lg font-black text-terminal-text">{signal.title}</h3>
          <p className="mt-2 text-sm leading-6 text-terminal-muted">{signal.summary}</p>
        </div>
        <div className="grid min-w-[220px] grid-cols-3 gap-2 text-center">
          <Score label="Opp" value={signal.opportunity_score} />
          <Score label="Risk" value={signal.risk_score} risk />
          <Score label={institutionalScore ? "Inst" : "Conf"} value={institutionalScore?.final_score ?? signal.confidence_score} />
        </div>
      </div>
      {!compact ? (
        <div className="mt-4 grid gap-3 border-t border-white/10 pt-4 md:grid-cols-3">
          <Info label="Watch zone" value={signal.watch_zone} />
          <Info label="Invalidation" value={signal.invalidation_zone} />
          <Info label="Horizon" value={signal.time_horizon} />
        </div>
      ) : null}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-terminal-muted">
          <Radar className="h-4 w-4 text-terminal-blue" aria-hidden="true" />
          Data may be delayed
        </div>
        <Link
          href={`/signals/${signal.id}`}
          className="inline-flex items-center gap-2 rounded-md border border-terminal-blue/30 bg-terminal-blue/10 px-3 py-2 text-sm font-bold text-terminal-blue transition hover:bg-terminal-blue/15"
        >
          <Eye className="h-4 w-4" aria-hidden="true" />
          View AI Brief
        </Link>
      </div>
    </article>
  );
}

function Score({ label, value, risk = false }: { label: string; value: number; risk?: boolean }) {
  const tone = risk
    ? value >= 70
      ? "text-terminal-red"
      : value >= 45
        ? "text-terminal-amber"
        : "text-terminal-green"
    : value >= 70
      ? "text-terminal-green"
      : value >= 45
        ? "text-terminal-amber"
        : "text-terminal-red";

  return (
    <div className="rounded-md border border-white/10 bg-white/[0.03] p-2">
      <div className="text-[0.65rem] font-bold uppercase tracking-[0.1em] text-terminal-muted">{label}</div>
      <div className={cn("font-mono text-lg font-black", tone)}>{value}</div>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-white/10 bg-black/20 p-3">
      <div className="text-[0.65rem] font-bold uppercase tracking-[0.1em] text-terminal-muted">{label}</div>
      <div className="mt-1 text-sm text-terminal-text">{value}</div>
    </div>
  );
}
