import { marketCoins } from "@/lib/mock-data";
import type { MarketCoin } from "@/lib/types";

type CoinGeckoCoin = {
  symbol: string;
  name: string;
  current_price: number;
  price_change_percentage_1h_in_currency?: number;
  price_change_percentage_24h?: number;
  price_change_percentage_7d_in_currency?: number;
  market_cap: number;
  total_volume: number;
};

type CoinMarketCapCoin = {
  symbol: string;
  name: string;
  quote: {
    USD: {
      price: number;
      percent_change_1h?: number;
      percent_change_24h?: number;
      percent_change_7d?: number;
      market_cap: number;
      volume_24h: number;
    };
  };
};

export async function getTopMarketCoins(): Promise<MarketCoin[]> {
  if (!process.env.COINGECKO_API_KEY && !process.env.COINMARKETCAP_API_KEY) {
    return marketCoins;
  }

  if (process.env.COINGECKO_API_KEY) {
    const coins = await getCoinGeckoMarketCoins();
    if (coins.length) return coins;
  }

  if (process.env.COINMARKETCAP_API_KEY) {
    const coins = await getCoinMarketCapCoins();
    if (coins.length) return coins;
  }

  return marketCoins;
}

async function getCoinGeckoMarketCoins(): Promise<MarketCoin[]> {
  try {
    const headers: Record<string, string> = {};
    headers["x-cg-demo-api-key"] = process.env.COINGECKO_API_KEY!;

    const response = await fetch(
      "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1&sparkline=false&price_change_percentage=1h,24h,7d",
      {
        headers,
        next: { revalidate: 60 }
      }
    );

    if (!response.ok) {
      throw new Error(`CoinGecko responded ${response.status}`);
    }

    const data = (await response.json()) as CoinGeckoCoin[];
    return data.map((coin) =>
      normalizeMarketCoin({
        symbol: coin.symbol,
        name: coin.name,
        price: coin.current_price,
        change_1h: coin.price_change_percentage_1h_in_currency ?? 0,
        change_24h: coin.price_change_percentage_24h ?? 0,
        change_7d: coin.price_change_percentage_7d_in_currency ?? 0,
        market_cap: coin.market_cap,
        volume_24h: coin.total_volume
      })
    );
  } catch {
    return [];
  }
}

async function getCoinMarketCapCoins(): Promise<MarketCoin[]> {
  try {
    const response = await fetch(
      "https://pro-api.coinmarketcap.com/v1/cryptocurrency/listings/latest?start=1&limit=50&convert=USD",
      {
        headers: {
          "X-CMC_PRO_API_KEY": process.env.COINMARKETCAP_API_KEY!
        },
        next: { revalidate: 60 }
      }
    );

    if (!response.ok) {
      throw new Error(`CoinMarketCap responded ${response.status}`);
    }

    const payload = (await response.json()) as { data?: CoinMarketCapCoin[] };
    return (payload.data ?? []).map((coin) => {
      const usd = coin.quote.USD;
      return normalizeMarketCoin({
        symbol: coin.symbol,
        name: coin.name,
        price: usd.price,
        change_1h: usd.percent_change_1h ?? 0,
        change_24h: usd.percent_change_24h ?? 0,
        change_7d: usd.percent_change_7d ?? 0,
        market_cap: usd.market_cap,
        volume_24h: usd.volume_24h
      });
    });
  } catch {
    return [];
  }
}

function normalizeMarketCoin(input: Omit<MarketCoin, "volatility_score" | "liquidity_score" | "trend">): MarketCoin {
  const volumeToCap = input.market_cap > 0 ? input.volume_24h / input.market_cap : 0;

  return {
    ...input,
    symbol: input.symbol.toUpperCase(),
    volatility_score: Math.min(100, Math.round(Math.abs(input.change_24h) * 7 + Math.abs(input.change_7d) * 1.5)),
    liquidity_score: Math.min(100, Math.round(volumeToCap * 620 + 35)),
    trend: input.change_7d > 8 ? "uptrend" : input.change_7d < -6 ? "downtrend" : input.change_24h > 3 ? "rotation" : "range"
  };
}
