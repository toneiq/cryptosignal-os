import { Badge } from "@/components/badge";
import { formatCompactCurrency, formatCurrency, formatPercent } from "@/lib/scoring";
import type { MarketCoin } from "@/lib/types";

export function MarketTable({ coins }: { coins: MarketCoin[] }) {
  return (
    <div className="scrollbar-thin overflow-x-auto">
      <table className="terminal-table">
        <thead>
          <tr>
            <th>Asset</th>
            <th>Price</th>
            <th>1h</th>
            <th>24h</th>
            <th>7d</th>
            <th>Market Cap</th>
            <th>Volume</th>
            <th>Liquidity</th>
            <th>Volatility</th>
            <th>Trend</th>
          </tr>
        </thead>
        <tbody>
          {coins.map((coin) => (
            <tr key={coin.symbol} className="hover:bg-white/[0.025]">
              <td>
                <div className="font-bold text-terminal-text">{coin.symbol}</div>
                <div className="text-xs text-terminal-muted">{coin.name}</div>
              </td>
              <td className="font-mono text-sm">{formatCurrency(coin.price)}</td>
              <td className={coin.change_1h >= 0 ? "text-terminal-green" : "text-terminal-red"}>
                {formatPercent(coin.change_1h)}
              </td>
              <td className={coin.change_24h >= 0 ? "text-terminal-green" : "text-terminal-red"}>
                {formatPercent(coin.change_24h)}
              </td>
              <td className={coin.change_7d >= 0 ? "text-terminal-green" : "text-terminal-red"}>
                {formatPercent(coin.change_7d)}
              </td>
              <td>{formatCompactCurrency(coin.market_cap)}</td>
              <td>{formatCompactCurrency(coin.volume_24h)}</td>
              <td>
                <ScorePill value={coin.liquidity_score} />
              </td>
              <td>
                <ScorePill value={coin.volatility_score} inverse />
              </td>
              <td>
                <Badge tone={coin.trend === "downtrend" ? "red" : coin.trend === "rotation" ? "violet" : "blue"}>
                  {coin.trend}
                </Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ScorePill({ value, inverse = false }: { value: number; inverse?: boolean }) {
  const score = inverse ? 100 - value : value;
  const tone = score >= 75 ? "green" : score >= 55 ? "amber" : "red";
  return <Badge tone={tone}>{value}/100</Badge>;
}
