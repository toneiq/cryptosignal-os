import { LineChart, Radar, ShieldCheck, UserRoundCog } from "lucide-react";

import { Badge } from "@/components/badge";
import { Disclaimer } from "@/components/disclaimer";
import { PageHeader } from "@/components/page-header";
import { TerminalPanel } from "@/components/terminal-panel";
import {
  historicalBacktestRuns,
  observabilityMetrics,
  personalizedSignalRecommendations,
  portfolioRiskSimulations,
  securityAuditControls,
  userPersonalizationProfiles
} from "@/lib/mock-data";

export default function MoatLabPage() {
  const avgBacktestExpectancy =
    historicalBacktestRuns.reduce((total, run) => total + run.expectancy, 0) / historicalBacktestRuns.length;
  const passingSecurity = securityAuditControls.filter((control) => control.status === "passing").length;
  const healthyObservability = observabilityMetrics.filter((metric) => metric.status === "healthy").length;

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Moat phases"
        title="Competitive Moat Lab"
        description="Personalization, portfolio risk simulation, historical backtesting, security controls, and observability make the terminal harder to copy and more useful in practice."
        badge="Differentiation layer"
      />

      <div className="mb-6 grid gap-4 md:grid-cols-4">
        <Metric icon={UserRoundCog} label="Profiles" value={String(userPersonalizationProfiles.length)} detail="personalization models" />
        <Metric icon={Radar} label="Simulations" value={String(portfolioRiskSimulations.length)} detail="portfolio stress views" />
        <Metric icon={LineChart} label="Backtest Exp" value={`${avgBacktestExpectancy.toFixed(1)}%`} detail="mock historical runs" />
        <Metric icon={ShieldCheck} label="Security" value={`${passingSecurity}/${securityAuditControls.length}`} detail="controls passing" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <TerminalPanel title="User-Specific Signal Personalization">
          <div className="grid gap-3">
            {userPersonalizationProfiles.map((profile) => (
              <div key={profile.id} className="rounded-md border border-white/10 bg-black/20 p-3">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <Badge tone="green">{profile.profile_name}</Badge>
                  <Badge tone="muted">risk {profile.risk_tolerance}</Badge>
                  <Badge tone="blue">liq {profile.minimum_liquidity_score}+</Badge>
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  <Mini label="Horizons" value={profile.preferred_time_horizons.join(", ")} />
                  <Mini label="Preferred" value={profile.preferred_assets.join(", ")} />
                  <Mini label="Excluded" value={profile.excluded_assets.join(", ")} />
                  <Mini label="Max Corr" value={`${profile.maximum_correlation_score}`} />
                </div>
              </div>
            ))}
            {personalizedSignalRecommendations.map((item) => (
              <div key={item.id} className="rounded-md border border-terminal-blue/20 bg-terminal-blue/10 p-3">
                <div className="mb-2 flex flex-wrap gap-2">
                  <Badge tone="blue">{item.asset_symbol}</Badge>
                  <Badge tone="green">{item.personalization_score}/100</Badge>
                </div>
                <p className="text-sm leading-6 text-terminal-blue">{item.reason}</p>
                <p className="mt-2 text-sm leading-6 text-terminal-muted">{item.caution}</p>
              </div>
            ))}
          </div>
        </TerminalPanel>

        <TerminalPanel title="Portfolio Exposure And Risk Simulator">
          <div className="grid gap-3">
            {portfolioRiskSimulations.map((simulation) => (
              <div key={simulation.id} className="rounded-md border border-white/10 bg-black/20 p-3">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <Badge tone="violet">{simulation.scenario_name}</Badge>
                  <Badge tone={simulation.concentration_score > 70 ? "red" : "green"}>
                    concentration {simulation.concentration_score}
                  </Badge>
                </div>
                <div className="grid grid-cols-2 gap-2 text-center">
                  <Mini label="Beta" value={simulation.portfolio_beta.toFixed(2)} />
                  <Mini label="Drawdown Est" value={`${simulation.max_drawdown_estimate.toFixed(1)}%`} />
                </div>
                <p className="mt-3 text-sm leading-6 text-terminal-muted">{simulation.stress_result}</p>
                <div className="mt-3 rounded border border-terminal-amber/20 bg-terminal-amber/10 p-3 text-sm leading-6 text-terminal-amber">
                  {simulation.suggested_adjustment}
                </div>
              </div>
            ))}
          </div>
        </TerminalPanel>
      </div>

      <TerminalPanel title="Historical Backtesting With Market Data" className="mt-6">
        <div className="scrollbar-thin overflow-x-auto">
          <table className="terminal-table">
            <thead>
              <tr>
                <th>Strategy</th>
                <th>Window</th>
                <th>Signals</th>
                <th>Win Rate</th>
                <th>Avg Return</th>
                <th>Max Drawdown</th>
                <th>Expectancy</th>
                <th>False Positive</th>
              </tr>
            </thead>
            <tbody>
              {historicalBacktestRuns.map((run) => (
                <tr key={run.id}>
                  <td>
                    <div className="font-bold text-terminal-text">{run.strategy_name}</div>
                    <div className="text-xs text-terminal-muted">{run.notes}</div>
                  </td>
                  <td>{run.data_window}</td>
                  <td>{run.signal_count}</td>
                  <td>{run.win_rate}%</td>
                  <td className="text-terminal-green">+{run.average_return.toFixed(1)}%</td>
                  <td className="text-terminal-red">{run.max_drawdown.toFixed(1)}%</td>
                  <td>{run.expectancy.toFixed(1)}%</td>
                  <td>{run.false_positive_rate}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </TerminalPanel>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <TerminalPanel title="Security And Compliance Audit">
          <div className="grid gap-3">
            {securityAuditControls.map((control) => (
              <div key={control.id} className="rounded-md border border-white/10 bg-black/20 p-3">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <Badge tone={control.status === "passing" ? "green" : control.status === "warning" ? "amber" : "red"}>
                    {control.status}
                  </Badge>
                  <Badge tone={control.severity === "high" ? "red" : control.severity === "medium" ? "amber" : "blue"}>
                    {control.severity}
                  </Badge>
                  <Badge tone="muted">{control.category}</Badge>
                </div>
                <div className="font-bold text-terminal-text">{control.control_name}</div>
                <p className="mt-2 text-sm leading-6 text-terminal-muted">{control.evidence}</p>
              </div>
            ))}
          </div>
        </TerminalPanel>

        <TerminalPanel title="Observability">
          <div className="mb-3 flex flex-wrap gap-2">
            <Badge tone="green">{healthyObservability}/{observabilityMetrics.length} healthy</Badge>
            <Badge tone="blue">launch telemetry</Badge>
          </div>
          <div className="grid gap-3">
            {observabilityMetrics.map((metric) => (
              <div key={metric.id} className="rounded-md border border-white/10 bg-black/20 p-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="font-bold text-terminal-text">{metric.metric_name}</div>
                    <div className="text-xs text-terminal-muted">{metric.service}</div>
                  </div>
                  <Badge tone={metric.status === "healthy" ? "green" : metric.status === "warning" ? "amber" : "red"}>
                    {metric.current_value}{metric.unit}
                  </Badge>
                </div>
                <p className="mt-2 text-sm leading-6 text-terminal-muted">{metric.notes}</p>
              </div>
            ))}
          </div>
        </TerminalPanel>
      </div>

      <div className="mt-6 rounded-md border border-terminal-amber/20 bg-terminal-amber/10 p-4 text-sm leading-6 text-terminal-amber">
        Backtests and simulations are decision-support tools. Historical results and modeled scenarios do not guarantee future outcomes.
      </div>

      <Disclaimer className="mt-6" />
    </main>
  );
}

function Metric({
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
      <div className="font-mono text-2xl font-black text-terminal-text">{value}</div>
      <div className="mt-2 text-sm leading-5 text-terminal-muted">{detail}</div>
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
