import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";

import { Badge } from "@/components/badge";
import { cn } from "@/lib/utils";

type MetricCardProps = {
  label: string;
  value: string;
  delta?: number;
  detail?: string;
  tone?: "green" | "blue" | "violet" | "amber" | "red" | "muted";
};

export function MetricCard({ label, value, delta, detail, tone = "muted" }: MetricCardProps) {
  const trendTone = delta === undefined ? tone : delta >= 0 ? "green" : "red";
  const Icon = delta === undefined ? Minus : delta >= 0 ? ArrowUpRight : ArrowDownRight;

  return (
    <div className="glass-panel rounded-lg p-4">
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="text-xs font-bold uppercase tracking-[0.12em] text-terminal-muted">{label}</p>
        <Badge tone={trendTone}>{delta === undefined ? "live" : `${delta > 0 ? "+" : ""}${delta.toFixed(2)}%`}</Badge>
      </div>
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="font-mono text-2xl font-black text-terminal-text">{value}</p>
          {detail ? <p className="mt-2 text-sm text-terminal-muted">{detail}</p> : null}
        </div>
        <div
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-md border",
            trendTone === "green" && "border-terminal-green/30 bg-terminal-green/10 text-terminal-green",
            trendTone === "red" && "border-terminal-red/30 bg-terminal-red/10 text-terminal-red",
            trendTone === "amber" && "border-terminal-amber/30 bg-terminal-amber/10 text-terminal-amber",
            trendTone === "blue" && "border-terminal-blue/30 bg-terminal-blue/10 text-terminal-blue",
            trendTone === "violet" && "border-terminal-violet/30 bg-terminal-violet/10 text-terminal-violet",
            trendTone === "muted" && "border-white/10 bg-white/5 text-terminal-muted"
          )}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
