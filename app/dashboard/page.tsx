import { Activity, Gauge, ShieldAlert, TrendingUp } from "lucide-react";

import { MarketTable } from "@/components/market-table";
import { MetricCard } from "@/components/metric-card";
import { PageHeader } from "@/components/page-header";
import { TerminalPanel } from "@/components/terminal-panel";
import { PAYMENTS_COMPLIANCE_COPY } from "@/lib/constants";
import { currentMarketRegime, marketCoins, narrativeMomentum } from "@/lib/mock-data";
import { getTopMarketCoins } from "@/lib/market-providers";
import { formatCompactCurrency, formatCurrency } from "@/lib/scoring";

export default async function DashboardPage({
  searchParams
}: {
  searchParams?: Promise<{ checkout?: string }>;
}) {
  const params = await searchParams;
  const coins = await getTopMarketCoins();
  const featured = ["BTC", "ETH", "SOL"].map((symbol) => coins.find((coin) => coin.symbol === symbol) ?? marketCoins.find((coin) => coin.symbol === symbol)!);
  const topMovers = [...coins].sort((a, b) => b.change_24h - a.change_24h).slice(0, 5);
  const volumeSpikes = [...coins].sort((a, b) => b.volume_24h - a.volume_24h).slice(0, 5);
  const highestLiquidity = [...coins].sort((a, b) => b.liquidity_score - a.liquidity_score).slice(0, 5);
  const highestVolatility = [...coins].sort((a, b) => b.volatility_score - a.volatility_score).slice(0, 5);

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Market dashboard"
        title="24/7 crypto market scan"
        description="Track what is moving, why it is moving, where liquidity is concentrating, and where risk is expanding."
        badge="Data may be delayed"
      />
      {params?.checkout === "success" ? (
        <div className="mb-6 rounded-lg border border-terminal-green/30 bg-terminal-green/10 p-5">
          <div className="text-xs font-bold uppercase tracking-[0.1em] text-terminal-green">Checkout returned</div>
          <p className="mt-2 text-sm leading-6 text-terminal-muted">
            Access unlocks after Stripe sends a signed billing webhook and the subscription is marked active on the
            server. The browser redirect alone is not used as payment proof.
          </p>
        </div>
      ) : null}

      <div className="mb-6 grid gap-4 md:grid-cols-3">
        {featured.map((coin) => (
          <MetricCard
            key={coin.symbol}
            label={`${coin.symbol} market`}
            value={formatCurrency(coin.price)}
            delta={coin.change_24h}
            detail={`${formatCompactCurrency(coin.market_cap)} market cap`}
            tone="green"
          />
        ))}
      </div>

      <div className="mb-6 grid gap-4 lg:grid-cols-4">
        <RegimeCard icon={Gauge} label="Market regime" value={currentMarketRegime.regime} tone="text-terminal-blue" />
        <RegimeCard icon={ShieldAlert} label="Risk level" value={currentMarketRegime.risk_level} tone="text-terminal-amber" />
        <RegimeCard icon={TrendingUp} label="Top 24h mover" value={topMovers[0]?.symbol ?? "N/A"} tone="text-terminal-green" />
        <RegimeCard icon={Activity} label="Volume leader" value={volumeSpikes[0]?.symbol ?? "N/A"} tone="text-terminal-violet" />
      </div>

      <TerminalPanel title="Top 50 coins">
        <MarketTable coins={coins} />
      </TerminalPanel>

      <div className="mt-6 grid gap-4 lg:grid-cols-4">
        <ListPanel title="Top movers" items={topMovers.map((coin) => `${coin.symbol} ${coin.change_24h > 0 ? "+" : ""}${coin.change_24h.toFixed(2)}%`)} />
        <ListPanel title="Volume spikes" items={volumeSpikes.map((coin) => `${coin.symbol} ${formatCompactCurrency(coin.volume_24h)}`)} />
        <ListPanel title="Highest liquidity" items={highestLiquidity.map((coin) => `${coin.symbol} ${coin.liquidity_score}/100`)} />
        <ListPanel title="Highest volatility" items={highestVolatility.map((coin) => `${coin.symbol} ${coin.volatility_score}/100`)} />
      </div>

      <TerminalPanel title="Market regime summary" className="mt-6">
        <div className="grid gap-4 md:grid-cols-[1fr_1.2fr]">
          <p className="text-sm leading-6 text-terminal-muted">{currentMarketRegime.summary}</p>
          <div className="rounded-md border border-white/10 bg-black/20 p-4">
            <div className="text-xs font-bold uppercase tracking-[0.1em] text-terminal-muted">Best strategy</div>
            <p className="mt-2 text-sm leading-6 text-terminal-text">{currentMarketRegime.best_strategy}</p>
          </div>
        </div>
        <div className="mt-4 rounded-md border border-terminal-violet/20 bg-terminal-violet/10 p-4">
          <div className="text-xs font-bold uppercase tracking-[0.1em] text-terminal-muted">
            Narrative Momentum Engine™ input
          </div>
          <p className="mt-2 text-sm leading-6 text-terminal-text">
            Strongest narrative: {narrativeMomentum[0].narrative_name} ({narrativeMomentum[0].state},{" "}
            {narrativeMomentum[0].narrative_momentum_score}/100). This feeds the Market Regime Engine™ and
            Institutional Signal Rank™ as a rotation-quality input.
          </p>
        </div>
      </TerminalPanel>

      <div className="mt-6 rounded-md border border-white/10 bg-white/[0.035] p-4 text-sm leading-6 text-terminal-muted">
        {PAYMENTS_COMPLIANCE_COPY}
      </div>
    </main>
  );
}

function RegimeCard({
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
    <div className="glass-panel rounded-lg p-4">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-[0.1em] text-terminal-muted">{label}</span>
        <Icon className={`h-5 w-5 ${tone}`} aria-hidden />
      </div>
      <div className="text-xl font-black capitalize text-terminal-text">{value}</div>
    </div>
  );
}

function ListPanel({ title, items }: { title: string; items: string[] }) {
  return (
    <TerminalPanel title={title}>
      <div className="grid gap-2">
        {items.map((item, index) => (
          <div key={item} className="flex items-center justify-between rounded-md border border-white/10 bg-black/20 px-3 py-2 text-sm">
            <span className="font-mono text-terminal-muted">#{index + 1}</span>
            <span className="font-bold text-terminal-text">{item}</span>
          </div>
        ))}
      </div>
    </TerminalPanel>
  );
}
