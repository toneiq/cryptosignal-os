import { Activity, BrainCircuit, ShieldAlert, TrendingUp } from "lucide-react";

import { Badge } from "@/components/badge";
import { marketCoins, signals } from "@/lib/mock-data";
import { formatCurrency, formatPercent } from "@/lib/scoring";

export function TerminalPreview() {
  return (
    <div className="glass-panel rounded-lg p-4">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-terminal-green">
            Live intelligence preview
          </p>
          <p className="mt-1 text-sm text-terminal-muted">Research terminal feed. Data may be delayed.</p>
        </div>
        <Badge tone="green">Scanning</Badge>
      </div>
      <div className="grid gap-3 md:grid-cols-4">
        <MiniMetric icon={TrendingUp} label="Opportunity" value="82" tone="text-terminal-green" />
        <MiniMetric icon={ShieldAlert} label="Risk Shield" value="52" tone="text-terminal-amber" />
        <MiniMetric icon={Activity} label="Deviation" value="84" tone="text-terminal-blue" />
        <MiniMetric icon={BrainCircuit} label="AI Conf." value="81" tone="text-terminal-violet" />
      </div>
      <div className="mt-4 overflow-hidden rounded-md border border-white/10">
        <table className="terminal-table">
          <thead>
            <tr>
              <th>Asset</th>
              <th>Price</th>
              <th>24h</th>
              <th>Signal</th>
            </tr>
          </thead>
          <tbody>
            {marketCoins.slice(0, 5).map((coin) => {
              const signal = signals.find((item) => item.asset_symbol === coin.symbol);
              return (
                <tr key={coin.symbol}>
                  <td>
                    <div className="font-bold">{coin.symbol}</div>
                    <div className="text-xs text-terminal-muted">{coin.name}</div>
                  </td>
                  <td>{formatCurrency(coin.price)}</td>
                  <td className={coin.change_24h >= 0 ? "text-terminal-green" : "text-terminal-red"}>
                    {formatPercent(coin.change_24h)}
                  </td>
                  <td>{signal ? <Badge tone="blue">{signal.signal_type}</Badge> : <Badge tone="muted">Watch</Badge>}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function MiniMetric({
  icon: Icon,
  label,
  value,
  tone
}: {
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  label: string;
  value: string;
  tone: string;
}) {
  return (
    <div className="rounded-md border border-white/10 bg-black/25 p-3">
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="text-xs font-bold uppercase tracking-[0.1em] text-terminal-muted">{label}</span>
        <Icon className={`h-4 w-4 ${tone}`} aria-hidden />
      </div>
      <div className={`font-mono text-2xl font-black ${tone}`}>{value}</div>
    </div>
  );
}
