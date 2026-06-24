import { NextResponse } from "next/server";

import { GLOBAL_DISCLAIMER } from "@/lib/constants";
import { hasSupabaseConfig } from "@/lib/env";
import {
  cioBriefs,
  currentMarketRegime,
  dataProviderHealth,
  institutionalScores,
  modelEvaluations,
  narrativeMomentum,
  signalAttribution,
  tailRiskEvents
} from "@/lib/mock-data";
import { rateLimit, requestIp } from "@/lib/rate-limit";
import { requireCurrentUserSubscription } from "@/lib/subscription";
import { subscriptionErrorResponse } from "@/lib/subscription-response";

export async function GET(request: Request) {
  const limited = rateLimit(`cio-brief:${requestIp(request)}`, 60, 60_000);
  if (limited) return limited;

  if (hasSupabaseConfig()) {
    try {
      await requireCurrentUserSubscription("institutional");
    } catch (error) {
      return subscriptionErrorResponse(error);
    }
  }

  const url = new URL(request.url);
  const session = url.searchParams.get("session");
  const brief =
    cioBriefs.find((item) => item.session.toLowerCase().startsWith(session?.toLowerCase() ?? "")) ??
    cioBriefs[0];

  return NextResponse.json({
    data: brief,
    context: {
      market_regime: currentMarketRegime,
      top_institutional_scores: [...institutionalScores].sort((a, b) => b.final_score - a.final_score).slice(0, 3),
      strongest_narratives: narrativeMomentum.slice(0, 3),
      tail_risk: tailRiskEvents,
      strongest_attribution_factors: [...signalAttribution].sort((a, b) => b.predictive_weight - a.predictive_weight).slice(0, 3),
      model_evaluation_summary: modelEvaluations.map((item) => ({
        model_name: item.model_name,
        precision: item.precision,
        false_positive_rate: item.false_positive_rate,
        recommendation: item.recommendation
      })),
      provider_health: dataProviderHealth.map((provider) => ({
        provider_name: provider.provider_name,
        status: provider.status,
        freshness_seconds: provider.freshness_seconds,
        fallback_provider: provider.fallback_provider
      }))
    },
    labels: {
      data_may_be_delayed: true,
      decision_support_only: true
    },
    disclaimer: GLOBAL_DISCLAIMER
  });
}
