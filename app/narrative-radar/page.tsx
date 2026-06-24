import { Eye, Flame, Radar, ShieldAlert, TrendingDown, TrendingUp } from "lucide-react";

import { Badge } from "@/components/badge";
import { Disclaimer } from "@/components/disclaimer";
import { PageHeader } from "@/components/page-header";
import { TerminalPanel } from "@/components/terminal-panel";
import { narrativeMomentum } from "@/lib/mock-data";
import type { NarrativeMomentum, NarrativeState, RiskLevel } from "@/lib/types";

export default function NarrativeRadarPage() {
  const strongest = [...narrativeMomentum].sort((a, b) => b.narrative_momentum_score - a.narrative_momentum_score);
  const fastestRising = [...narrativeMomentum].sort(
    (a, b) =>
      b.capital_rotation_score +
      b.volume_expansion_score +
      b.news_velocity_score -
      (a.capital_rotation_score + a.volume_expansion_score + a.news_velocity_score)
  );
  const fading = narrativeMomentum.filter((item) => item.state === "Exhausted" || item.state === "Reversing");
  const crowded = narrativeMomentum.filter((item) => item.state === "Crowded");
  const hiddenEarly = narrativeMomentum.filter(
    (item) =>
      item.state === "Early Rotation" &&
      item.narrative_momentum_score >= 60 &&
      item.social_attention_score <= 70
  );

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Phase 30"
        title="Narrative Radar"
        description="Narrative Momentum Engine™ detects which crypto sectors, themes, and narratives are gaining attention before the move becomes broadly obvious."
        badge="Decision-support only"
      />

      <div className="mb-6 grid gap-4 md:grid-cols-4">
        <RadarMetric icon={Radar} label="Tracked narratives" value={`${narrativeMomentum.length}`} detail="sectors and themes" />
        <RadarMetric
          icon={Flame}
          label="Strongest today"
          value={strongest[0].narrative_momentum_score.toString()}
          detail={strongest[0].narrative_name}
        />
        <RadarMetric
          icon={TrendingUp}
          label="Fastest rising"
          value={fastestRising[0].capital_rotation_score.toString()}
          detail={fastestRising[0].narrative_name}
        />
        <RadarMetric
          icon={ShieldAlert}
          label="Crowded risk"
          value={`${crowded.length}`}
          detail={crowded[0]?.narrative_name ?? "None active"}
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <TerminalPanel title="Strongest narratives today">
          <div className="grid gap-4">
            {strongest.slice(0, 5).map((item) => (
              <NarrativeCard key={item.id} narrative={item} expanded />
            ))}
          </div>
        </TerminalPanel>

        <div className="grid gap-6">
          <NarrativeList title="Fastest rising narratives" icon={TrendingUp} narratives={fastestRising.slice(0, 5)} />
          <NarrativeList title="Hidden early rotations" icon={Eye} narratives={hiddenEarly} />
          <NarrativeList title="Crowded narratives" icon={ShieldAlert} narratives={crowded} />
          <NarrativeList title="Fading narratives" icon={TrendingDown} narratives={fading} />
        </div>
      </div>

      <TerminalPanel title="Full Narrative Momentum Engine™ matrix" className="mt-6">
        <div className="scrollbar-thin overflow-x-auto">
          <table className="terminal-table">
            <thead>
              <tr>
                <th>Narrative</th>
                <th>State</th>
                <th>Momentum</th>
                <th>Capital</th>
                <th>Social</th>
                <th>News</th>
                <th>Volume</th>
                <th>Relative Strength</th>
                <th>Risk</th>
                <th>Top Assets</th>
              </tr>
            </thead>
            <tbody>
              {strongest.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="font-bold text-terminal-text">{item.narrative_name}</div>
                    <div className="text-xs text-terminal-muted">{item.narrative_category}</div>
                  </td>
                  <td>
                    <StateBadge state={item.state} />
                  </td>
                  <td className="font-mono text-terminal-green">{item.narrative_momentum_score}</td>
                  <td>{item.capital_rotation_score}</td>
                  <td>{item.social_attention_score}</td>
                  <td>{item.news_velocity_score}</td>
                  <td>{item.volume_expansion_score}</td>
                  <td>{item.relative_strength_score}</td>
                  <td>
                    <RiskBadge risk={item.risk_level} />
                  </td>
                  <td>{item.top_assets.join(", ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </TerminalPanel>

      <Disclaimer className="mt-6" />
    </main>
  );
}

function NarrativeCard({ narrative, expanded = false }: { narrative: NarrativeMomentum; expanded?: boolean }) {
  return (
    <article className="rounded-md border border-white/10 bg-black/20 p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="mb-3 flex flex-wrap gap-2">
            <Badge tone="blue">{narrative.narrative_category}</Badge>
            <StateBadge state={narrative.state} />
            <RiskBadge risk={narrative.risk_level} />
          </div>
          <h2 className="text-xl font-black text-terminal-text">{narrative.narrative_name}</h2>
          <p className="mt-2 text-sm leading-6 text-terminal-muted">{narrative.ai_explanation}</p>
        </div>
        <div className="min-w-[120px] rounded-md border border-terminal-green/30 bg-terminal-green/10 p-3 text-center">
          <div className="font-mono text-3xl font-black text-terminal-green">
            {narrative.narrative_momentum_score}
          </div>
          <div className="mt-1 text-[0.65rem] font-bold uppercase tracking-[0.1em] text-terminal-muted">Momentum</div>
        </div>
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-3">
        <AssetBlock label="Top assets" assets={narrative.top_assets} tone="green" />
        <AssetBlock label="Rising assets" assets={narrative.rising_assets} tone="blue" />
        <AssetBlock label="Weakening assets" assets={narrative.weakening_assets} tone="red" />
      </div>

      {expanded ? (
        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
          <MiniScore label="Capital rotation" value={narrative.capital_rotation_score} />
          <MiniScore label="Social attention" value={narrative.social_attention_score} />
          <MiniScore label="News velocity" value={narrative.news_velocity_score} />
          <MiniScore label="Volume expansion" value={narrative.volume_expansion_score} />
          <MiniScore label="Relative strength" value={narrative.relative_strength_score} />
        </div>
      ) : null}

      <div className="mt-4 rounded-md border border-white/10 bg-white/[0.03] p-3">
        <div className="text-[0.65rem] font-bold uppercase tracking-[0.1em] text-terminal-muted">
          Money flow confirmation
        </div>
        <p className="mt-2 text-sm leading-6 text-terminal-text">{narrative.money_flow_confirmation}</p>
      </div>
    </article>
  );
}

function NarrativeList({
  title,
  icon: Icon,
  narratives
}: {
  title: string;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  narratives: NarrativeMomentum[];
}) {
  return (
    <TerminalPanel title={title}>
      <Icon className="mb-4 h-5 w-5 text-terminal-blue" aria-hidden />
      <div className="grid gap-3">
        {narratives.length ? (
          narratives.map((item) => <NarrativeCard key={item.id} narrative={item} />)
        ) : (
          <div className="rounded-md border border-dashed border-white/15 bg-white/[0.025] p-4 text-sm text-terminal-muted">
            No narratives currently meet this radar filter.
          </div>
        )}
      </div>
    </TerminalPanel>
  );
}

function RadarMetric({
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
      <div className="mb-4 flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-[0.1em] text-terminal-muted">{label}</span>
        <Icon className="h-5 w-5 text-terminal-blue" aria-hidden />
      </div>
      <div className="font-mono text-3xl font-black text-terminal-text">{value}</div>
      <div className="mt-2 text-sm text-terminal-muted">{detail}</div>
    </div>
  );
}

function AssetBlock({
  label,
  assets,
  tone
}: {
  label: string;
  assets: string[];
  tone: "green" | "blue" | "red";
}) {
  return (
    <div className="rounded-md border border-white/10 bg-white/[0.03] p-3">
      <div className="mb-2 text-[0.65rem] font-bold uppercase tracking-[0.1em] text-terminal-muted">{label}</div>
      <div className="flex flex-wrap gap-2">
        {assets.map((asset) => (
          <Badge key={asset} tone={tone}>
            {asset}
          </Badge>
        ))}
      </div>
    </div>
  );
}

function MiniScore({ label, value }: { label: string; value: number }) {
  const tone = value >= 75 ? "text-terminal-green" : value >= 55 ? "text-terminal-amber" : "text-terminal-red";

  return (
    <div className="rounded-md border border-white/10 bg-white/[0.03] p-3">
      <div className="text-[0.62rem] font-bold uppercase tracking-[0.08em] text-terminal-muted">{label}</div>
      <div className={`mt-2 font-mono text-xl font-black ${tone}`}>{value}</div>
    </div>
  );
}

function StateBadge({ state }: { state: NarrativeState }) {
  const tone =
    state === "Early Rotation" || state === "Accelerating"
      ? "green"
      : state === "Crowded"
        ? "amber"
        : state === "Exhausted" || state === "Reversing"
          ? "red"
          : "muted";

  return <Badge tone={tone}>{state}</Badge>;
}

function RiskBadge({ risk }: { risk: RiskLevel }) {
  const tone = risk === "low" ? "green" : risk === "medium" ? "amber" : "red";
  return <Badge tone={tone}>{risk} risk</Badge>;
}
