import { Badge } from "@/components/badge";
import { Disclaimer } from "@/components/disclaimer";
import { PageHeader } from "@/components/page-header";
import { TerminalPanel } from "@/components/terminal-panel";
import { momentumExhaustion, smartEntryLadders, timeframeAlignment } from "@/lib/mock-data";

export default function TimingPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Institutional timing layer"
        title="Enter only when timing quality supports the setup"
        description="Multi-Timeframe Alignment Engine™, Momentum Exhaustion Engine™, and Smart Entry Ladder Engine™ keep high-ranked signals from appearing too early or too late."
        badge="Entry ladder research"
      />

      <div className="grid gap-4 lg:grid-cols-[1fr_0.9fr]">
        <TerminalPanel title="Multi-Timeframe Alignment Engine™">
          <div className="grid gap-3">
            {timeframeAlignment.map((item) => (
              <div key={item.asset_symbol} className="rounded-md border border-white/10 bg-black/20 p-3">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <div className="font-bold text-terminal-text">{item.asset_symbol}</div>
                  <Badge tone={item.alignment_score >= 75 ? "green" : item.alignment_score >= 55 ? "amber" : "red"}>
                    Alignment {item.alignment_score}
                  </Badge>
                </div>
                <p className="text-sm leading-6 text-terminal-muted">{item.summary}</p>
                <div className="mt-3 grid grid-cols-5 gap-2">
                  <Frame label="5m" value={item.m5} />
                  <Frame label="15m" value={item.m15} />
                  <Frame label="1h" value={item.h1} />
                  <Frame label="4h" value={item.h4} />
                  <Frame label="Daily" value={item.daily} />
                </div>
              </div>
            ))}
          </div>
        </TerminalPanel>

        <TerminalPanel title="Momentum Exhaustion Engine™">
          <div className="grid gap-3">
            {momentumExhaustion.map((item) => (
              <div key={item.asset_symbol} className="rounded-md border border-white/10 bg-black/20 p-3">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <div className="font-bold text-terminal-text">{item.asset_symbol}</div>
                  <Badge tone={item.exhaustion_score >= 65 ? "red" : item.exhaustion_score >= 45 ? "amber" : "green"}>
                    Exhaustion {item.exhaustion_score}
                  </Badge>
                </div>
                <p className="text-sm leading-6 text-terminal-muted">{item.summary}</p>
              </div>
            ))}
          </div>
        </TerminalPanel>
      </div>

      <TerminalPanel title="Smart Entry Ladder Engine™" className="mt-6">
        <div className="grid gap-4 lg:grid-cols-2">
          {smartEntryLadders.map((ladder) => (
            <div key={ladder.asset_symbol} className="rounded-md border border-white/10 bg-black/20 p-4">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-bold text-terminal-text">{ladder.asset_symbol}</h2>
                <Badge tone="blue">Probability zones</Badge>
              </div>
              <div className="grid gap-3">
                {ladder.entries.map((entry) => (
                  <div key={entry.label} className="rounded-md border border-white/10 bg-white/[0.03] p-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="font-bold text-terminal-text">{entry.label}</div>
                      <Badge tone={entry.probability >= 70 ? "green" : entry.probability >= 60 ? "amber" : "blue"}>
                        {entry.probability}%
                      </Badge>
                    </div>
                    <div className="mt-2 font-mono text-sm text-terminal-green">{entry.zone}</div>
                    <p className="mt-2 text-sm leading-6 text-terminal-muted">{entry.condition}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </TerminalPanel>

      <Disclaimer className="mt-6" />
    </main>
  );
}

function Frame({ label, value }: { label: string; value: "bullish" | "bearish" | "neutral" }) {
  const tone = value === "bullish" ? "green" : value === "bearish" ? "red" : "blue";
  return (
    <div className="rounded border border-white/10 bg-white/[0.03] p-2 text-center">
      <div className="text-[0.6rem] font-bold uppercase tracking-[0.08em] text-terminal-muted">{label}</div>
      <div className="mt-1">
        <Badge tone={tone}>{value}</Badge>
      </div>
    </div>
  );
}
