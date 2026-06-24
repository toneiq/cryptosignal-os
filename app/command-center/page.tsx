import Link from "next/link";
import { ArrowRight, BrainCircuit, Crosshair, Flame, Landmark, Waves } from "lucide-react";

import { Badge } from "@/components/badge";
import { Disclaimer } from "@/components/disclaimer";
import { GradeBadge } from "@/components/institutional-score-card";
import { PageHeader } from "@/components/page-header";
import { RadarStrip } from "@/components/radar-strip";
import { TerminalPanel } from "@/components/terminal-panel";
import {
  catalystSignals,
  cioBriefs,
  currentMarketRegime,
  institutionalScores,
  moneyFlowSignals,
  narrativeMomentum,
  opportunityCommandCenter,
  signals,
  undervaluationSignals
} from "@/lib/mock-data";
import { formatCompactCurrency } from "@/lib/scoring";

export default function CommandCenterPage() {
  const ranked = [...institutionalScores].sort((a, b) => b.final_score - a.final_score);
  const latestBrief = cioBriefs[0];

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Founder Mode™"
        title="Opportunity Command Center™"
        description="One institutional screen for highest conviction setups, potential undervaluation, whale accumulation, money flow, catalysts, expectancy, market radar, and CIO-style briefs."
        badge="World-class UX layer"
      />

      <RadarStrip
        state="risk-on"
        risk={currentMarketRegime.risk_level}
        explanation="Market Radar™ shows a risk-on but selective environment: stablecoin flow is improving, narratives are rotating into AI and Solana ecosystem assets, and leverage risk remains moderate."
      />

      <div className="mt-6 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <TerminalPanel title="Highest Conviction Setups">
          <div className="grid gap-3">
            {ranked.slice(0, 4).map((score) => {
              const signal = signals.find((item) => item.id === score.signal_id);
              return (
                <Link
                  key={score.signal_id}
                  href={`/signals/${score.signal_id}`}
                  className="rounded-md border border-white/10 bg-black/20 p-3 transition hover:border-terminal-green/30"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <div className="mb-2 flex flex-wrap gap-2">
                        <GradeBadge grade={score.grade} />
                        <Badge tone="blue">{score.asset_symbol}</Badge>
                        <Badge tone="muted">Score {score.final_score}</Badge>
                      </div>
                      <div className="font-bold text-terminal-text">{signal?.title}</div>
                      <p className="mt-1 text-sm leading-6 text-terminal-muted">{signal?.summary}</p>
                    </div>
                    <ArrowRight className="hidden h-5 w-5 text-terminal-green sm:block" aria-hidden="true" />
                  </div>
                </Link>
              );
            })}
          </div>
        </TerminalPanel>

        <TerminalPanel title="AI Chief Investment Officer™">
          <div className="mb-3 flex flex-wrap gap-2">
            <Badge tone="green">{latestBrief.session}</Badge>
            <Badge tone="blue">Decision-support only</Badge>
          </div>
          <p className="text-sm leading-6 text-terminal-text">{latestBrief.summary}</p>
          <div className="mt-4 grid gap-2">
            {latestBrief.key_points.map((point) => (
              <div key={point} className="rounded-md border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-terminal-muted">
                {point}
              </div>
            ))}
          </div>
        </TerminalPanel>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <CommandPanel
          icon={Landmark}
          title="Highest Potential Undervaluation"
          badge={`${undervaluationSignals[0].undervaluation_score}/100`}
          items={opportunityCommandCenter.highestUndervaluation.map(
            (item) => `${item.asset_symbol}: ${formatCompactCurrency(item.market_cap)} cap, ${item.undervaluation_score}/100`
          )}
        />
        <CommandPanel
          icon={Waves}
          title="Largest Whale Accumulation"
          badge={`${moneyFlowSignals[0].flow_score}/100`}
          items={opportunityCommandCenter.largestWhaleAccumulation.map(
            (item) => `${item.asset_symbol}: ${item.whale_signal}`
          )}
        />
        <CommandPanel
          icon={Flame}
          title="Strongest Money Flow"
          badge={`${moneyFlowSignals[0].flow_score}/100`}
          items={opportunityCommandCenter.strongestMoneyFlow.map(
            (item) => `${item.asset_symbol}: ${item.rotation_signal}`
          )}
        />
        <CommandPanel
          icon={Crosshair}
          title="Biggest Catalysts"
          badge={`${catalystSignals[0].catalyst_strength_score}/100`}
          items={opportunityCommandCenter.biggestCatalysts.map(
            (item) => `${item.asset_symbol}: ${item.catalyst_type} ${item.catalyst_strength_score}/100`
          )}
        />
        <CommandPanel
          icon={BrainCircuit}
          title="Strongest Narratives"
          badge={`${narrativeMomentum[0].narrative_momentum_score}/100`}
          items={narrativeMomentum
            .slice(0, 5)
            .map((item) => `#${item.rank} ${item.narrative_name}: ${item.state} - ${item.money_flow_confirmation}`)}
        />
      </div>

      <Disclaimer className="mt-6" />
    </main>
  );
}

function CommandPanel({
  icon: Icon,
  title,
  badge,
  items
}: {
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  title: string;
  badge: string;
  items: string[];
}) {
  return (
    <TerminalPanel
      title={title}
      action={<Badge tone="green">{badge}</Badge>}
      className="h-full"
    >
      <Icon className="mb-4 h-6 w-6 text-terminal-blue" aria-hidden />
      <div className="grid gap-2">
        {items.slice(0, 4).map((item) => (
          <div key={item} className="rounded-md border border-white/10 bg-black/20 px-3 py-2 text-sm leading-6 text-terminal-muted">
            {item}
          </div>
        ))}
      </div>
    </TerminalPanel>
  );
}
