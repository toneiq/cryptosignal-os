import { NextResponse } from "next/server";

import { hasSupabaseConfig } from "@/lib/env";
import { getTopMarketCoins } from "@/lib/market-providers";
import { rateLimit, requestIp } from "@/lib/rate-limit";
import { requireCurrentUserSubscription } from "@/lib/subscription";
import { subscriptionErrorResponse } from "@/lib/subscription-response";

export async function GET(request: Request) {
  const limited = rateLimit(`market:${requestIp(request)}`, 90, 60_000);
  if (limited) return limited;

  if (hasSupabaseConfig()) {
    try {
      await requireCurrentUserSubscription("starter");
    } catch (error) {
      return subscriptionErrorResponse(error);
    }
  }

  const coins = await getTopMarketCoins();

  return NextResponse.json({
    data: coins.map((coin) => ({
      symbol: coin.symbol,
      name: coin.name,
      price: coin.price,
      change_1h: coin.change_1h,
      change_24h: coin.change_24h,
      change_7d: coin.change_7d,
      market_cap: coin.market_cap,
      volume_24h: coin.volume_24h,
      volatility_score: coin.volatility_score,
      liquidity_score: coin.liquidity_score
    })),
    source: process.env.COINGECKO_API_KEY ? "CoinGecko" : process.env.COINMARKETCAP_API_KEY ? "CoinMarketCap" : "mock/fallback",
    disclaimer: "Research and market intelligence only. Data may be delayed."
  });
}
