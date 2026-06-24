import { NextResponse } from "next/server";

import { GLOBAL_DISCLAIMER } from "@/lib/constants";
import { hasSupabaseConfig } from "@/lib/env";
import {
  historicalBacktestRuns,
  observabilityMetrics,
  personalizedSignalRecommendations,
  portfolioRiskSimulations,
  securityAuditControls,
  userPersonalizationProfiles
} from "@/lib/mock-data";
import { rateLimit, requestIp } from "@/lib/rate-limit";
import { requireCurrentUserSubscription } from "@/lib/subscription";
import { subscriptionErrorResponse } from "@/lib/subscription-response";

export async function GET(request: Request) {
  const limited = rateLimit(`moat-lab:${requestIp(request)}`, 60, 60_000);
  if (limited) return limited;

  if (hasSupabaseConfig()) {
    try {
      await requireCurrentUserSubscription("institutional");
    } catch (error) {
      return subscriptionErrorResponse(error);
    }
  }

  return NextResponse.json({
    data: {
      personalization_profiles: userPersonalizationProfiles,
      personalized_recommendations: personalizedSignalRecommendations,
      portfolio_simulations: portfolioRiskSimulations,
      backtests: historicalBacktestRuns,
      security_controls: securityAuditControls,
      observability_metrics: observabilityMetrics
    },
    summary: {
      personalization_profiles: userPersonalizationProfiles.length,
      simulations: portfolioRiskSimulations.length,
      backtests: historicalBacktestRuns.length,
      passing_security_controls: securityAuditControls.filter((control) => control.status === "passing").length,
      healthy_observability_metrics: observabilityMetrics.filter((metric) => metric.status === "healthy").length
    },
    labels: {
      historical_results_do_not_guarantee_future_results: true,
      decision_support_only: true
    },
    disclaimer: GLOBAL_DISCLAIMER
  });
}
