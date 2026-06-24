import { BrainCircuit, Gauge, Target } from "lucide-react";

import { Badge } from "@/components/badge";
import { Disclaimer } from "@/components/disclaimer";
import { EngineMatrix } from "@/components/engine-matrix";
import { InstitutionalScoreCard } from "@/components/institutional-score-card";
import { PageHeader } from "@/components/page-header";
import { TerminalPanel } from "@/components/terminal-panel";
import {
  catalystSignals,
  institutionalScores,
  narrativeMomentum,
  relativeStrength,
  signals
} from "@/lib/mock-data";

const engines = [
  {
    phase: "L1",
    name: "Market Intelligence",
    layer: "Understand",
    status: "existing" as const,
    purpose: "Dashboard, deviation, news, money flow, and potential undervaluation scans."
  },
  {
    phase: "P17",
    name: "Live Data Ingestion Hardening",
    layer: "Reliability",
    status: "added" as const,
    purpose: "Tracks pipeline freshness, provider fallback, source attribution, stale-data actions, and failover events."
  },
  {
    phase: "P18",
    name: "Signal Attribution Engine™",
    layer: "Learning",
    status: "added" as const,
    purpose: "Explains why signals worked or failed and ranks the most predictive factors."
  },
  {
    phase: "P19",
    name: "AI Self-Calibration Engine™",
    layer: "Learning",
    status: "added" as const,
    purpose: "Adjusts weights, thresholds, and confidence scoring from measured outcomes."
  },
  {
    phase: "P20",
    name: "AI Chief Investment Officer™",
    layer: "Briefing",
    status: "added" as const,
    purpose: "Produces morning, midday, and evening desk briefs with risk controls and source attribution."
  },
  {
    phase: "P21",
    name: "Data-Provider Redundancy",
    layer: "Reliability",
    status: "added" as const,
    purpose: "Tracks provider freshness, fallback feeds, latency, reliability, and stale-data labels."
  },
  {
    phase: "P22",
    name: "Compliance Review Layer",
    layer: "Governance",
    status: "added" as const,
    purpose: "Audits legal copy, disclaimers, data rights, subscription enforcement, privacy, and security controls."
  },
  {
    phase: "P23",
    name: "Failure Recovery Lab",
    layer: "Resilience",
    status: "added" as const,
    purpose: "Monitors load testing, cron retries, provider failover, alert bursts, and recovery plans."
  },
  {
    phase: "P24",
    name: "Continuous Model Evaluation",
    layer: "Learning",
    status: "added" as const,
    purpose: "Measures precision, recall, false positives, calibration error, samples, and recommended weight changes."
  },
  {
    phase: "P25",
    name: "Real Alert Delivery",
    layer: "Activation",
    status: "added" as const,
    purpose: "Tracks email-first delivery, mobile escalation profiles, alert event status, latency, and suppression rules."
  },
  {
    phase: "P26",
    name: "Paid Feature Enforcement",
    layer: "Access",
    status: "added" as const,
    purpose: "Maps plans to entitlements and verifies premium routes or APIs through server-side subscription checks."
  },
  {
    phase: "P27",
    name: "Source Reliability + Data Quality",
    layer: "Data Trust",
    status: "added" as const,
    purpose: "Scores source quality, connector readiness, manipulation risk, stale data, and conflicting provider inputs."
  },
  {
    phase: "P28",
    name: "Production QA / Launch Readiness",
    layer: "Launch",
    status: "added" as const,
    purpose: "Connects security controls, observability metrics, rollout checks, and operational readiness into launch review."
  },
  {
    phase: "P29",
    name: "Catalyst Intelligence Engine™",
    layer: "Qualify",
    status: "added" as const,
    purpose: "Scores ETF approvals, upgrades, governance votes, token burns, listings, partnerships, and regulation."
  },
  {
    phase: "P30",
    name: "Narrative Momentum Engine™",
    layer: "Qualify",
    status: "added" as const,
    purpose: "Ranks sector narratives and detects early rotation before broad price confirmation."
  },
  {
    phase: "P31",
    name: "Relative Strength Engine™",
    layer: "Qualify",
    status: "added" as const,
    purpose: "Ranks assets versus BTC, ETH, sector peers, and the broad market average."
  },
  {
    phase: "P33",
    name: "Execution Quality Score™",
    layer: "Tradeability",
    status: "added" as const,
    purpose: "Combines liquidity, spread, slippage, fees, and volatility into a tradeability grade."
  },
  {
    phase: "P35",
    name: "Tail Risk Engine™",
    layer: "Risk",
    status: "added" as const,
    purpose: "Monitors exchange failures, stablecoin stress, regulatory shocks, major hacks, and macro events."
  },
  {
    phase: "P40",
    name: "Expectancy Engine™",
    layer: "Performance",
    status: "added" as const,
    purpose: "Tracks win rate, average win, average loss, drawdown, false positives, and expectancy by signal type and horizon."
  },
  {
    phase: "P41",
    name: "Signal Attribution Engine™",
    layer: "Performance",
    status: "added" as const,
    purpose: "Audits actual outcomes to explain why signals worked, why they failed, and which factors were most predictive."
  },
  {
    phase: "P42",
    name: "AI Self-Calibration Engine™",
    layer: "Learning",
    status: "added" as const,
    purpose: "Moves model weights through monitored calibration rules with evidence, expected effect, and guardrails."
  },
  {
    phase: "M1",
    name: "Exchange + On-Chain Connectors",
    layer: "Moat",
    status: "added" as const,
    purpose: "Tracks exchange, on-chain, market, security, and social connector coverage with mock-safe fallbacks."
  },
  {
    phase: "M2",
    name: "User-Specific Signal Personalization",
    layer: "Moat",
    status: "added" as const,
    purpose: "Ranks signals against user risk tolerance, preferred horizons, liquidity thresholds, and excluded assets."
  },
  {
    phase: "M3",
    name: "Portfolio Exposure + Risk Simulator",
    layer: "Moat",
    status: "added" as const,
    purpose: "Stress-tests beta, correlation clusters, concentration, and drawdown scenarios before users stack risk."
  },
  {
    phase: "M4",
    name: "Historical Backtesting With Market Data",
    layer: "Moat",
    status: "added" as const,
    purpose: "Compares strategy windows, signal counts, drawdowns, false positives, and expectancy across historical runs."
  },
  {
    phase: "M5",
    name: "Mobile-First Alert Experience",
    layer: "Moat",
    status: "added" as const,
    purpose: "Adds priority filters, quiet hours, watchlist-first routing, digest controls, and escalation paths."
  },
  {
    phase: "M6",
    name: "Security / Compliance Audit + Observability",
    layer: "Moat",
    status: "added" as const,
    purpose: "Surfaces security controls, launch telemetry, API latency, alert success rate, and AI cost monitoring."
  }
];

export default function InstitutionalPage() {
  const topScores = [...institutionalScores].sort((a, b) => b.final_score - a.final_score);

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Institutional architecture"
        title="CryptoSignal OS™ v2"
        description="Seven intelligence layers move from understanding market conditions to qualifying opportunity, verifying tradeability, controlling portfolio risk, timing entries, learning from outcomes, and briefing the user."
        badge="Decision intelligence"
      />

      <div className="mb-6 grid gap-4 md:grid-cols-3">
        <LayerMetric icon={Gauge} label="Best score" value={`${topScores[0]?.final_score ?? 0}`} detail={topScores[0]?.grade ?? "N/A"} />
        <LayerMetric icon={Target} label="Catalysts" value={`${catalystSignals.length}`} detail="active classified events" />
        <LayerMetric icon={BrainCircuit} label="Narratives" value={`${narrativeMomentum.length}`} detail="ranked momentum themes" />
      </div>

      <div className="mb-6 grid gap-4 lg:grid-cols-2">
        {topScores.slice(0, 2).map((score) => (
          <InstitutionalScoreCard
            key={score.signal_id}
            score={score}
            signal={signals.find((signal) => signal.id === score.signal_id)}
          />
        ))}
      </div>

      <div className="mb-6 grid gap-4 lg:grid-cols-[1fr_0.85fr]">
        <TerminalPanel title="Catalyst Intelligence Engine™">
          <div className="grid gap-3">
            {catalystSignals.map((catalyst) => (
              <div key={catalyst.id} className="rounded-md border border-white/10 bg-black/20 p-3">
                <div className="mb-2 flex flex-wrap gap-2">
                  <Badge tone="green">{catalyst.asset_symbol}</Badge>
                  <Badge tone="violet">{catalyst.catalyst_type}</Badge>
                  <Badge tone={catalyst.urgency === "high" ? "red" : "amber"}>{catalyst.urgency}</Badge>
                </div>
                <div className="font-mono text-2xl font-black text-terminal-green">
                  {catalyst.catalyst_strength_score}/100
                </div>
                <p className="mt-2 text-sm leading-6 text-terminal-muted">{catalyst.summary}</p>
              </div>
            ))}
          </div>
        </TerminalPanel>

        <TerminalPanel title="Relative Strength Engine™">
          <div className="grid gap-3">
            {relativeStrength.map((item) => (
              <div key={item.asset_symbol} className="rounded-md border border-white/10 bg-black/20 p-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="font-bold text-terminal-text">
                    #{item.rank} {item.asset_symbol}
                  </div>
                  <Badge tone="blue">Peers {item.vs_sector_peers}</Badge>
                </div>
                <p className="mt-2 text-sm leading-6 text-terminal-muted">{item.summary}</p>
                <div className="mt-3 grid grid-cols-4 gap-2 text-center">
                  <Mini label="BTC" value={item.vs_btc} />
                  <Mini label="ETH" value={item.vs_eth} />
                  <Mini label="Peer" value={item.vs_sector_peers} />
                  <Mini label="Mkt" value={item.vs_market_average} />
                </div>
              </div>
            ))}
          </div>
        </TerminalPanel>
      </div>

      <EngineMatrix engines={engines} />
      <Disclaimer className="mt-6" />
    </main>
  );
}

function LayerMetric({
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

function Mini({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded border border-white/10 bg-white/[0.03] p-2">
      <div className="text-[0.62rem] font-bold uppercase tracking-[0.08em] text-terminal-muted">{label}</div>
      <div className="mt-1 font-mono text-sm font-black text-terminal-text">{value}</div>
    </div>
  );
}
