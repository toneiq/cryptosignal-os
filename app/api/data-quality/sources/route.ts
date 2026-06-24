import { NextResponse } from "next/server";

import { GLOBAL_DISCLAIMER } from "@/lib/constants";
import { hasSupabaseConfig } from "@/lib/env";
import { dataQualityIssues, externalConnectors, sourceReliabilityScores } from "@/lib/mock-data";
import { rateLimit, requestIp } from "@/lib/rate-limit";
import { requireCurrentUserSubscription } from "@/lib/subscription";
import { subscriptionErrorResponse } from "@/lib/subscription-response";

export async function GET(request: Request) {
  const limited = rateLimit(`data-quality:${requestIp(request)}`, 60, 60_000);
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
      connectors: externalConnectors,
      source_reliability: sourceReliabilityScores,
      quality_issues: dataQualityIssues
    },
    summary: {
      connected_connectors: externalConnectors.filter((connector) => connector.status === "connected").length,
      trusted_sources: sourceReliabilityScores.filter((source) => source.status === "trusted").length,
      high_severity_issues: dataQualityIssues.filter((issue) => issue.severity === "high").length,
      open_issues: dataQualityIssues.length
    },
    labels: {
      source_attribution_required: true,
      data_may_be_delayed: true,
      decision_support_only: true
    },
    disclaimer: GLOBAL_DISCLAIMER
  });
}
