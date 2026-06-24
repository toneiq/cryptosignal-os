import { NextResponse } from "next/server";

import { GLOBAL_DISCLAIMER } from "@/lib/constants";
import { hasSupabaseConfig } from "@/lib/env";
import { ingestionFreshnessMetrics, ingestionPipelines, providerFailoverEvents } from "@/lib/mock-data";
import { rateLimit, requestIp } from "@/lib/rate-limit";
import { requireCurrentUserSubscription } from "@/lib/subscription";
import { subscriptionErrorResponse } from "@/lib/subscription-response";

export async function GET(request: Request) {
  const limited = rateLimit(`ingestion-status:${requestIp(request)}`, 60, 60_000);
  if (limited) return limited;

  if (hasSupabaseConfig()) {
    try {
      await requireCurrentUserSubscription("institutional");
    } catch (error) {
      return subscriptionErrorResponse(error);
    }
  }

  const freshPipelines = ingestionPipelines.filter((pipeline) => pipeline.status === "fresh").length;
  const delayedPipelines = ingestionPipelines.filter(
    (pipeline) => pipeline.status === "delayed" || pipeline.status === "stale" || pipeline.status === "failed"
  ).length;
  const activeFailovers = providerFailoverEvents.filter((event) => event.status !== "resolved").length;
  const staleDomains = ingestionFreshnessMetrics.filter(
    (metric) => metric.status === "stale" || metric.status === "failed" || metric.status === "delayed"
  ).length;

  return NextResponse.json({
    data: {
      pipelines: ingestionPipelines,
      freshness: ingestionFreshnessMetrics,
      failover_events: providerFailoverEvents
    },
    summary: {
      fresh_pipelines: freshPipelines,
      delayed_pipelines: delayedPipelines,
      active_failovers: activeFailovers,
      stale_or_delayed_domains: staleDomains,
      total_records_ingested: ingestionPipelines.reduce((total, pipeline) => total + pipeline.records_ingested, 0)
    },
    labels: {
      data_may_be_delayed: true,
      source_attribution_required: true,
      decision_support_only: true
    },
    disclaimer: GLOBAL_DISCLAIMER
  });
}
