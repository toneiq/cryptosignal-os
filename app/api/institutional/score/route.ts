import { NextResponse } from "next/server";

import { GLOBAL_DISCLAIMER } from "@/lib/constants";
import { institutionalScores, signals } from "@/lib/mock-data";
import { rateLimit, requestIp } from "@/lib/rate-limit";
import { requireCurrentUserSubscription } from "@/lib/subscription";
import { subscriptionErrorResponse } from "@/lib/subscription-response";

export async function GET(request: Request) {
  const limited = rateLimit(`institutional-score:${requestIp(request)}`, 90, 60_000);
  if (limited) return limited;

  try {
    await requireCurrentUserSubscription("institutional");
  } catch (error) {
    return subscriptionErrorResponse(error);
  }

  const url = new URL(request.url);
  const asset = url.searchParams.get("asset")?.toUpperCase();
  const rows = asset
    ? institutionalScores.filter((score) => score.asset_symbol === asset)
    : [...institutionalScores].sort((a, b) => b.final_score - a.final_score);

  return NextResponse.json({
    data: rows.map((score) => ({
      ...score,
      signal: signals.find((signal) => signal.id === score.signal_id)
    })),
    grading: {
      "A+": "85-100",
      A: "75-84",
      B: "65-74",
      C: "55-64",
      "Watch Only": "40-54",
      Reject: "Below 40"
    },
    disclaimer: GLOBAL_DISCLAIMER
  });
}
