import { moneyFlowSignals } from "@/lib/mock-data";

export type DefiLlamaMoneyFlowSnapshot = {
  source: "DefiLlama" | "fallback";
  stablecoin_market_cap: number | null;
  stablecoin_change_7d: number | null;
  total_chain_tvl: number | null;
  dex_volume_24h: number | null;
  top_chains_by_tvl: Array<{ name: string; tvl: number }>;
  money_flow_confirmation: string;
  risk_note: string;
  created_at: string;
};

type StablecoinsResponse = {
  totalCirculatingUSD?: {
    peggedUSD?: number;
  };
  change_7d?: number;
};

type ChainTvl = {
  name?: string;
  tvl?: number;
};

type DexOverview = {
  total24h?: number;
  protocols?: Array<{ name?: string; total24h?: number }>;
};

function baseUrl() {
  return (process.env.DEFILLAMA_BASE_URL || "https://api.llama.fi").replace(/\/$/, "");
}

async function fetchJson<T>(path: string): Promise<T | null> {
  try {
    const response = await fetch(`${baseUrl()}${path}`, {
      next: { revalidate: 300 }
    });

    if (!response.ok) return null;
    return (await response.json()) as T;
  } catch {
    return null;
  }
}

export async function getDefiLlamaMoneyFlowSnapshot(): Promise<DefiLlamaMoneyFlowSnapshot> {
  const [stablecoins, chains, dexOverview] = await Promise.all([
    fetchJson<StablecoinsResponse>("/stablecoins?includePrices=true"),
    fetchJson<ChainTvl[]>("/v2/chains"),
    fetchJson<DexOverview>("/overview/dexs?excludeTotalDataChart=true&excludeTotalDataChartBreakdown=true")
  ]);

  if (!stablecoins && !chains && !dexOverview) {
    return {
      source: "fallback",
      stablecoin_market_cap: null,
      stablecoin_change_7d: null,
      total_chain_tvl: null,
      dex_volume_24h: null,
      top_chains_by_tvl: [],
      money_flow_confirmation: moneyFlowSignals[0]?.explanation ?? "Fallback money-flow research model is active.",
      risk_note: "DefiLlama provider is unavailable or not reachable from this environment. Data may be delayed.",
      created_at: new Date().toISOString()
    };
  }

  const topChains = (chains ?? [])
    .filter((chain) => chain.name && typeof chain.tvl === "number")
    .sort((a, b) => (b.tvl ?? 0) - (a.tvl ?? 0))
    .slice(0, 8)
    .map((chain) => ({ name: chain.name!, tvl: chain.tvl! }));

  const stablecoinCap = stablecoins?.totalCirculatingUSD?.peggedUSD ?? null;
  const totalTvl = topChains.reduce((total, chain) => total + chain.tvl, 0);
  const dexVolume24h =
    dexOverview?.total24h ??
    dexOverview?.protocols?.reduce((total, protocol) => total + (protocol.total24h ?? 0), 0) ??
    null;
  const stablecoinChange = stablecoins?.change_7d ?? null;

  return {
    source: "DefiLlama",
    stablecoin_market_cap: stablecoinCap,
    stablecoin_change_7d: stablecoinChange,
    total_chain_tvl: totalTvl || null,
    dex_volume_24h: dexVolume24h,
    top_chains_by_tvl: topChains,
    money_flow_confirmation:
      stablecoinChange !== null && stablecoinChange > 0
        ? "Stablecoin liquidity is expanding, which can support risk-on rotation if confirmed by volume and market breadth."
        : "Money-flow confirmation is mixed. Require asset-level liquidity and risk checks before elevating signals.",
    risk_note:
      stablecoinChange !== null && stablecoinChange < 0
        ? "Stablecoin liquidity contraction can increase fragility. Treat opportunity signals with tighter risk review."
        : "Data may be delayed. DefiLlama confirms macro liquidity context, not trade execution quality.",
    created_at: new Date().toISOString()
  };
}
