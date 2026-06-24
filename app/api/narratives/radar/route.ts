import { NextResponse } from "next/server";

import { GLOBAL_DISCLAIMER } from "@/lib/constants";
import { narrativeMomentum } from "@/lib/mock-data";
import { rateLimit, requestIp } from "@/lib/rate-limit";
import { requireCurrentUserSubscription } from "@/lib/subscription";
import { subscriptionErrorResponse } from "@/lib/subscription-response";

export async function GET(request: Request) {
  const limited = rateLimit(`narrative-radar:${requestIp(request)}`, 90, 60_000);
  if (limited) return limited;

  try {
    await requireCurrentUserSubscription("pro");
  } catch (error) {
    return subscriptionErrorResponse(error);
  }

  const sorted = [...narrativeMomentum].sort(
    (a, b) => b.narrative_momentum_score - a.narrative_momentum_score
  );
  const fastestRising = [...narrativeMomentum].sort(
    (a, b) =>
      b.capital_rotation_score +
      b.volume_expansion_score +
      b.news_velocity_score -
      (a.capital_rotation_score + a.volume_expansion_score + a.news_velocity_score)
  );
  const fading = narrativeMomentum.filter((item) => item.state === "Exhausted" || item.state === "Reversing");
  const crowded = narrativeMomentum.filter((item) => item.state === "Crowded");
  const hiddenEarlyRotations = narrativeMomentum.filter(
    (item) =>
      item.state === "Early Rotation" &&
      item.narrative_momentum_score >= 60 &&
      item.social_attention_score <= 70
  );

  return NextResponse.json({
    data: sorted,
    groups: {
      strongest_today: sorted.slice(0, 5),
      fastest_rising: fastestRising.slice(0, 5),
      fading_narratives: fading,
      crowded_narratives: crowded,
      hidden_early_rotations: hiddenEarlyRotations
    },
    feeds_into: [
      "Opportunity Score™",
      "Undervaluation Scanner™",
      "Market Regime Engine™",
      "Institutional Signal Rank™",
      "AI Signal Briefs™"
    ],
    disclaimer: GLOBAL_DISCLAIMER
  });
}
