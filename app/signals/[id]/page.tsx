import { notFound } from "next/navigation";

import { Badge } from "@/components/badge";
import { Disclaimer } from "@/components/disclaimer";
import { InstitutionalScoreCard } from "@/components/institutional-score-card";
import { PageHeader } from "@/components/page-header";
import { TerminalPanel } from "@/components/terminal-panel";
import {
  institutionalScores,
  moneyFlowSignals,
  narrativeMomentum,
  newsEvents,
  signals,
  smartEntryLadders,
  undervaluationSignals
} from "@/lib/mock-data";
import { shortDate } from "@/lib/utils";

export default async function SignalDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const signal = signals.find((item) => item.id === id);

  if (!signal) {
    notFound();
  }

  const flow = moneyFlowSignals.find((item) => item.asset_symbol === signal.asset_symbol);
  const undervaluation = undervaluationSignals.find((item) => item.asset_symbol === signal.asset_symbol);
  const news = newsEvents.find((item) => item.affected_assets.includes(signal.asset_symbol));
  const institutionalScore = institutionalScores.find((item) => item.signal_id === signal.id);
  const entryLadder = smartEntryLadders.find((item) => item.asset_symbol === signal.asset_symbol);
  const narrative = narrativeMomentum.find((item) =>
    [...item.top_assets, ...item.rising_assets, ...item.weakening_assets].includes(signal.asset_symbol)
  );

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="AI signal brief"
        title={signal.title}
        description="Every signal is market research and decision-support only. It includes watch zone, invalidation zone, risk, confidence, timestamp, and sources."
        badge="Data may be delayed"
      />

      <div className="mb-6 grid gap-4 md:grid-cols-4">
        <ScoreBox label="Signal detected" value={signal.signal_type} tone="blue" />
        <ScoreBox label="Risk level" value={`${signal.risk_score}/100`} tone={signal.risk_score > 65 ? "red" : "amber"} />
        <ScoreBox
          label="Institutional score"
          value={institutionalScore ? `${institutionalScore.grade} ${institutionalScore.final_score}/100` : `${signal.confidence_score}/100`}
          tone="green"
        />
        <ScoreBox label="Timestamp" value={shortDate(signal.created_at)} tone="violet" />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="grid gap-6">
          <TerminalPanel title="Brief format">
            <div className="grid gap-4">
              <BriefLine label="Asset" value={`${signal.asset_name} (${signal.asset_symbol})`} />
              <BriefLine label="Signal" value={signal.signal_type} />
              <BriefLine label="Why it matters" value={signal.summary} />
              <BriefLine label="What changed" value={signal.ai_brief} />
              <BriefLine label="Money flow" value={flow?.explanation ?? "No active money-flow confirmation in this scan."} />
              <BriefLine
                label="Narrative momentum"
                value={
                  narrative
                    ? `${narrative.narrative_name}: ${narrative.state}, score ${narrative.narrative_momentum_score}/100. ${narrative.ai_explanation}`
                    : "No active narrative momentum confirmation attached."
                }
              />
              <BriefLine label="News catalyst" value={news?.ai_summary ?? "No high-urgency news catalyst attached."} />
              <BriefLine
                label="Undervaluation case"
                value={undervaluation?.explanation ?? "No potentially undervalued model confirmation attached."}
              />
              <BriefLine label="Risk" value={`Risk score ${signal.risk_score}/100. Every opportunity must be reviewed with risk beside it.`} />
              <BriefLine label="Watch zone" value={signal.watch_zone} />
              <BriefLine label="Invalidation" value={signal.invalidation_zone} />
              <BriefLine label="Time horizon" value={signal.time_horizon} />
              <BriefLine label="Confidence" value={`${signal.confidence_score}/100`} />
              <BriefLine label="Plain-English summary" value={signal.ai_brief} />
            </div>
          </TerminalPanel>
          {institutionalScore ? <InstitutionalScoreCard score={institutionalScore} signal={signal} /> : null}
        </div>

        <div className="grid gap-6">
          <TerminalPanel title="Required signal fields">
            <div className="grid gap-3">
              <Mini label="Signal detected" value={signal.signal_type} />
              <Mini label="Watch zone" value={signal.watch_zone} />
              <Mini label="Invalidation zone" value={signal.invalidation_zone} />
              <Mini label="Risk level" value={`${signal.risk_score}/100`} />
              <Mini label="Confidence score" value={`${signal.confidence_score}/100`} />
              <Mini label="Data timestamp" value={new Date(signal.created_at).toISOString()} />
              <Mini label="Source attribution" value={signal.source} />
              <Mini label="Data status" value="Data may be delayed" />
            </div>
          </TerminalPanel>
          {entryLadder ? (
            <TerminalPanel title="Smart Entry Ladder Engine™">
              <div className="grid gap-3">
                {entryLadder.entries.map((entry) => (
                  <Mini
                    key={entry.label}
                    label={`${entry.label} • ${entry.probability}%`}
                    value={`${entry.zone} - ${entry.condition}`}
                  />
                ))}
              </div>
            </TerminalPanel>
          ) : null}
          <Disclaimer signal />
        </div>
      </div>
    </main>
  );
}

function ScoreBox({ label, value, tone }: { label: string; value: string; tone: "green" | "blue" | "violet" | "amber" | "red" }) {
  return (
    <div className="glass-panel rounded-lg p-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-[0.1em] text-terminal-muted">{label}</span>
        <Badge tone={tone}>{tone}</Badge>
      </div>
      <div className="font-mono text-lg font-black text-terminal-text">{value}</div>
    </div>
  );
}

function BriefLine({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-2 rounded-md border border-white/10 bg-black/20 p-3 md:grid-cols-[180px_1fr]">
      <div className="text-xs font-bold uppercase tracking-[0.1em] text-terminal-muted">{label}</div>
      <div className="text-sm leading-6 text-terminal-text">{value}</div>
    </div>
  );
}

function Mini({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-white/10 bg-white/[0.03] p-3">
      <div className="text-[0.65rem] font-bold uppercase tracking-[0.1em] text-terminal-muted">{label}</div>
      <div className="mt-1 text-sm leading-5 text-terminal-text">{value}</div>
    </div>
  );
}
