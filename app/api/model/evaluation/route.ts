import { NextResponse } from "next/server";

import { GLOBAL_DISCLAIMER } from "@/lib/constants";
import { hasSupabaseConfig } from "@/lib/env";
import {
  calibrationEvents,
  calibrationRules,
  expectancyByHorizon,
  expectancyMetrics,
  modelEvaluations,
  signalAttribution,
  signalOutcomeAudits
} from "@/lib/mock-data";
import { rateLimit, requestIp } from "@/lib/rate-limit";
import { requireCurrentUserSubscription } from "@/lib/subscription";
import { subscriptionErrorResponse } from "@/lib/subscription-response";

export async function GET(request: Request) {
  const limited = rateLimit(`model-evaluation:${requestIp(request)}`, 60, 60_000);
  if (limited) return limited;

  if (hasSupabaseConfig()) {
    try {
      await requireCurrentUserSubscription("institutional");
    } catch (error) {
      return subscriptionErrorResponse(error);
    }
  }

  const averagePrecision = Math.round(
    modelEvaluations.reduce((total, item) => total + item.precision, 0) / modelEvaluations.length
  );
  const averageFalsePositiveRate = Math.round(
    modelEvaluations.reduce((total, item) => total + item.false_positive_rate, 0) / modelEvaluations.length
  );
  const averageCalibrationError = Math.round(
    modelEvaluations.reduce((total, item) => total + item.calibration_error, 0) / modelEvaluations.length
  );

  return NextResponse.json({
    data: {
      evaluations: modelEvaluations,
      attribution: signalAttribution,
      calibration_events: calibrationEvents,
      calibration_rules: calibrationRules,
      expectancy_metrics: expectancyMetrics,
      expectancy_by_horizon: expectancyByHorizon,
      signal_outcome_audits: signalOutcomeAudits
    },
    summary: {
      average_precision: averagePrecision,
      average_false_positive_rate: averageFalsePositiveRate,
      average_calibration_error: averageCalibrationError,
      audited_outcomes: signalOutcomeAudits.length,
      calibration_rules: calibrationRules.length,
      evaluation_count: modelEvaluations.length
    },
    labels: {
      historical_results_do_not_guarantee_future_results: true,
      decision_support_only: true
    },
    disclaimer: GLOBAL_DISCLAIMER
  });
}
