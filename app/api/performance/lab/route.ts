import { NextResponse } from "next/server";

import { GLOBAL_DISCLAIMER } from "@/lib/constants";
import { hasSupabaseConfig } from "@/lib/env";
import {
  calibrationEvents,
  calibrationRules,
  expectancyByHorizon,
  expectancyMetrics,
  signalAttribution,
  signalOutcomeAudits
} from "@/lib/mock-data";
import { rateLimit, requestIp } from "@/lib/rate-limit";
import { requireCurrentUserSubscription } from "@/lib/subscription";
import { subscriptionErrorResponse } from "@/lib/subscription-response";

export async function GET(request: Request) {
  const limited = rateLimit(`performance-lab:${requestIp(request)}`, 60, 60_000);
  if (limited) return limited;

  if (hasSupabaseConfig()) {
    try {
      await requireCurrentUserSubscription("pro");
    } catch (error) {
      return subscriptionErrorResponse(error);
    }
  }

  const averageExpectancy =
    expectancyMetrics.reduce((total, metric) => total + metric.expectancy, 0) / expectancyMetrics.length;
  const averageFalsePositiveRate =
    expectancyMetrics.reduce((total, metric) => total + metric.false_positive_rate, 0) / expectancyMetrics.length;
  const auditedWinRate =
    (signalOutcomeAudits.filter((audit) => audit.result === "win").length / signalOutcomeAudits.length) * 100;

  return NextResponse.json({
    data: {
      expectancy_metrics: expectancyMetrics,
      expectancy_by_horizon: expectancyByHorizon,
      signal_outcome_audits: signalOutcomeAudits,
      attribution: signalAttribution,
      calibration_rules: calibrationRules,
      calibration_events: calibrationEvents
    },
    summary: {
      average_expectancy: Number(averageExpectancy.toFixed(2)),
      average_false_positive_rate: Number(averageFalsePositiveRate.toFixed(2)),
      audited_win_rate: Number(auditedWinRate.toFixed(2)),
      audited_outcomes: signalOutcomeAudits.length,
      approved_or_applied_rules: calibrationRules.filter(
        (rule) => rule.status === "approved" || rule.status === "applied"
      ).length
    },
    phases: {
      "40": "Expectancy Engine™",
      "41": "Signal Attribution Engine™",
      "42": "AI Self-Calibration Engine™"
    },
    labels: {
      historical_results_do_not_guarantee_future_results: true,
      data_may_be_delayed: true,
      decision_support_only: true
    },
    disclaimer: GLOBAL_DISCLAIMER
  });
}
