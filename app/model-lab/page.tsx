import { BrainCircuit, Gauge, LineChart, Microscope } from "lucide-react";

import { Badge } from "@/components/badge";
import { Disclaimer } from "@/components/disclaimer";
import { PageHeader } from "@/components/page-header";
import { TerminalPanel } from "@/components/terminal-panel";
import {
  calibrationEvents,
  calibrationRules,
  expectancyMetrics,
  modelEvaluations,
  signalAttribution,
  signalOutcomeAudits
} from "@/lib/mock-data";

export default function ModelLabPage() {
  const avgPrecision = Math.round(modelEvaluations.reduce((total, item) => total + item.precision, 0) / modelEvaluations.length);
  const avgCalibrationError = Math.round(
    modelEvaluations.reduce((total, item) => total + item.calibration_error, 0) / modelEvaluations.length
  );
  const highestFalsePositive = [...modelEvaluations].sort((a, b) => b.false_positive_rate - a.false_positive_rate)[0];
  const strongestFactor = [...signalAttribution].sort((a, b) => b.predictive_weight - a.predictive_weight)[0];
  const appliedRules = calibrationRules.filter((rule) => rule.status === "applied" || rule.status === "approved").length;

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Phases 40-42"
        title="Performance Intelligence Lab™"
        description="Expectancy, attribution, and AI self-calibration help the system learn from actual outcomes instead of relying on attractive but untested signals."
        badge="Learning layer"
      />

      <div className="mb-6 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <LabMetric icon={Microscope} label="Avg Precision" value={`${avgPrecision}%`} detail="across evaluated signal families" />
        <LabMetric icon={Gauge} label="Calibration Error" value={`${avgCalibrationError}%`} detail="lower is better" />
        <LabMetric icon={BrainCircuit} label="Strongest Factor" value={strongestFactor.factor} detail={`${strongestFactor.predictive_weight}% predictive weight`} />
        <LabMetric icon={LineChart} label="Highest FPR" value={`${highestFalsePositive.false_positive_rate}%`} detail={highestFalsePositive.model_name} />
        <LabMetric icon={Gauge} label="Rules Ready" value={`${appliedRules}/${calibrationRules.length}`} detail={`${signalOutcomeAudits.length} audited outcomes`} />
      </div>

      <TerminalPanel title="Continuous Model Evaluation">
        <div className="scrollbar-thin overflow-x-auto">
          <table className="terminal-table">
            <thead>
              <tr>
                <th>Model</th>
                <th>Family</th>
                <th>Precision</th>
                <th>Recall</th>
                <th>False Positive</th>
                <th>Calibration</th>
                <th>Weight</th>
                <th>Sample</th>
              </tr>
            </thead>
            <tbody>
              {modelEvaluations.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="font-bold text-terminal-text">{item.model_name}</div>
                    <div className="text-xs text-terminal-muted">{item.lookback_window}</div>
                  </td>
                  <td>{item.signal_family}</td>
                  <td><ScoreBar value={item.precision} goodAbove={65} /></td>
                  <td><ScoreBar value={item.recall} goodAbove={60} /></td>
                  <td><ScoreBar value={item.false_positive_rate} inverse goodAbove={24} /></td>
                  <td><ScoreBar value={item.calibration_error} inverse goodAbove={8} /></td>
                  <td>
                    <Badge tone={item.recommended_weight > item.current_weight ? "green" : item.recommended_weight < item.current_weight ? "amber" : "blue"}>
                      {item.current_weight} to {item.recommended_weight}
                    </Badge>
                  </td>
                  <td>{item.sample_size}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </TerminalPanel>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <TerminalPanel title="Signal Attribution Engine™">
          <div className="grid gap-3">
            {signalAttribution.map((item) => (
              <div key={item.factor} className="rounded-md border border-white/10 bg-black/20 p-3">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <Badge tone="blue">{item.predictive_weight}% weight</Badge>
                  <Badge tone={item.direction === "positive" ? "green" : item.direction === "mixed" ? "amber" : "red"}>
                    {item.direction}
                  </Badge>
                  <Badge tone="muted">{item.sample_size} samples</Badge>
                  <Badge tone="green">{item.last_30d_accuracy}% 30d accuracy</Badge>
                </div>
                <div className="font-bold text-terminal-text">{item.factor}</div>
                <p className="mt-2 text-sm leading-6 text-terminal-muted">{item.win_explanation}</p>
                <p className="mt-2 text-sm leading-6 text-terminal-muted">{item.loss_explanation}</p>
                <div className="mt-3 rounded border border-terminal-blue/20 bg-terminal-blue/10 p-3 text-sm leading-6 text-terminal-blue">
                  {item.recommended_action}
                </div>
              </div>
            ))}
          </div>
        </TerminalPanel>

        <TerminalPanel title="AI Self-Calibration Engine™">
          <div className="grid gap-3">
            {calibrationEvents.map((event) => (
              <div key={event.id} className="rounded-md border border-white/10 bg-black/20 p-3">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <Badge tone="violet">{event.model_area}</Badge>
                  <Badge tone={event.after > event.before ? "green" : "amber"}>{event.before} to {event.after}</Badge>
                </div>
                <div className="font-bold text-terminal-text">{event.adjustment}</div>
                <p className="mt-2 text-sm leading-6 text-terminal-muted">{event.reason}</p>
              </div>
            ))}
          </div>
        </TerminalPanel>
      </div>

      <TerminalPanel title="Expectancy By Signal Family" className="mt-6">
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {expectancyMetrics.map((metric) => (
            <div key={metric.signal_type} className="rounded-md border border-white/10 bg-black/20 p-3">
              <div className="mb-3 flex items-center justify-between gap-3">
                <div className="font-bold text-terminal-text">{metric.signal_type}</div>
                <Badge tone={metric.expectancy >= 3 ? "green" : "amber"}>{metric.expectancy.toFixed(1)}%</Badge>
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <Mini label="Win Rate" value={`${metric.win_rate}%`} />
                <Mini label="Risk Reward" value={`${metric.risk_reward.toFixed(1)}x`} />
                <Mini label="Avg Win" value={`+${metric.average_win.toFixed(1)}%`} />
                <Mini label="Avg Loss" value={`${metric.average_loss.toFixed(1)}%`} />
              </div>
            </div>
          ))}
        </div>
      </TerminalPanel>

      <Disclaimer className="mt-6" />
    </main>
  );
}

function LabMetric({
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
        <Icon className="h-5 w-5 text-terminal-blue" aria-hidden />
      </div>
      <div className="line-clamp-2 font-mono text-xl font-black text-terminal-text">{value}</div>
      <div className="mt-2 text-sm leading-5 text-terminal-muted">{detail}</div>
    </div>
  );
}

function ScoreBar({ value, inverse = false, goodAbove }: { value: number; inverse?: boolean; goodAbove: number }) {
  const effective = inverse ? 100 - value : value;
  const tone = effective >= goodAbove ? "bg-terminal-green" : effective >= goodAbove - 15 ? "bg-terminal-amber" : "bg-terminal-red";

  return (
    <div className="min-w-[120px]">
      <div className="mb-1 flex justify-between text-xs">
        <span className="font-mono font-bold text-terminal-text">{value}%</span>
        <span className="text-terminal-muted">{inverse ? "lower" : "higher"}</span>
      </div>
      <div className="h-2 overflow-hidden rounded bg-white/10">
        <div className={`h-full rounded ${tone}`} style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
      </div>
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
