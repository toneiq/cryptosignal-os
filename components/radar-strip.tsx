import { Badge } from "@/components/badge";

export function RadarStrip({
  state,
  risk,
  explanation
}: {
  state: "risk-on" | "risk-off" | "neutral";
  risk: "low" | "medium" | "high" | "extreme";
  explanation: string;
}) {
  const tone = state === "risk-on" ? "green" : state === "risk-off" ? "red" : "amber";

  return (
    <div className="glass-panel rounded-lg p-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="mb-3 flex flex-wrap gap-2">
            <Badge tone={tone}>{state}</Badge>
            <Badge tone={risk === "low" ? "green" : risk === "medium" ? "amber" : "red"}>{risk} risk</Badge>
            <Badge tone="blue">Market Radar™</Badge>
          </div>
          <h2 className="text-2xl font-black capitalize text-terminal-text">Market Radar: {state}</h2>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-terminal-muted">{explanation}</p>
        </div>
        <div className="grid min-w-[240px] grid-cols-3 gap-2">
          <RadarCell label="Flow" value={82} />
          <RadarCell label="Risk" value={risk === "medium" ? 58 : risk === "high" ? 74 : 38} inverse />
          <RadarCell label="Regime" value={76} />
        </div>
      </div>
    </div>
  );
}

function RadarCell({ label, value, inverse = false }: { label: string; value: number; inverse?: boolean }) {
  const normalized = inverse ? 100 - value : value;
  const color = normalized >= 70 ? "text-terminal-green" : normalized >= 50 ? "text-terminal-amber" : "text-terminal-red";

  return (
    <div className="rounded-md border border-white/10 bg-black/25 p-3 text-center">
      <div className="text-[0.65rem] font-bold uppercase tracking-[0.1em] text-terminal-muted">{label}</div>
      <div className={`mt-2 font-mono text-2xl font-black ${color}`}>{value}</div>
    </div>
  );
}
