import { NextResponse } from "next/server";

import { GLOBAL_DISCLAIMER } from "@/lib/constants";
import { adminEmails, hasSupabaseConfig } from "@/lib/env";
import {
  alertDeliveryChannels,
  complianceControls,
  dataProviderHealth,
  dataQualityIssues,
  ingestionFreshnessMetrics,
  ingestionPipelines,
  observabilityMetrics,
  providerFailoverEvents,
  resilienceScenarios
} from "@/lib/mock-data";
import { rateLimit, requestIp } from "@/lib/rate-limit";
import { requireActiveSubscription } from "@/lib/subscription";
import { subscriptionErrorResponse } from "@/lib/subscription-response";
import { getUser } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const limited = rateLimit(`ops-health:${requestIp(request)}`, 60, 60_000);
  if (limited) return limited;

  if (hasSupabaseConfig()) {
    const user = await getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const allowed = adminEmails();
    if (allowed.length && !allowed.includes(user.email?.toLowerCase() ?? "")) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    try {
      await requireActiveSubscription(user.id, "institutional");
    } catch (error) {
      return subscriptionErrorResponse(error);
    }
  }

  const healthyProviders = dataProviderHealth.filter((provider) => provider.status === "healthy").length;
  const degradedProviders = dataProviderHealth.filter((provider) => provider.status === "degraded").length;
  const controlsNeedingReview = complianceControls.filter((control) => control.status !== "passing").length;
  const warningScenarios = resilienceScenarios.filter((scenario) => scenario.status !== "passed").length;
  const delayedPipelines = ingestionPipelines.filter(
    (pipeline) => pipeline.status === "delayed" || pipeline.status === "stale" || pipeline.status === "failed"
  ).length;
  const activeFailovers = providerFailoverEvents.filter((event) => event.status !== "resolved").length;
  const liveAlertChannels = alertDeliveryChannels.filter((channel) => channel.status === "live").length;
  const highDataQualityIssues = dataQualityIssues.filter((issue) => issue.severity === "high").length;
  const unhealthyObservability = observabilityMetrics.filter((metric) => metric.status !== "healthy").length;

  return NextResponse.json({
    data: {
      providers: dataProviderHealth,
      ingestion_pipelines: ingestionPipelines,
      ingestion_freshness: ingestionFreshnessMetrics,
      provider_failover_events: providerFailoverEvents,
      alert_delivery_channels: alertDeliveryChannels,
      data_quality_issues: dataQualityIssues,
      observability_metrics: observabilityMetrics,
      compliance_controls: complianceControls,
      resilience_scenarios: resilienceScenarios
    },
    summary: {
      healthy_providers: healthyProviders,
      degraded_providers: degradedProviders,
      delayed_ingestion_pipelines: delayedPipelines,
      active_failovers: activeFailovers,
      live_alert_channels: liveAlertChannels,
      high_data_quality_issues: highDataQualityIssues,
      unhealthy_observability_metrics: unhealthyObservability,
      controls_needing_review: controlsNeedingReview,
      warning_scenarios: warningScenarios
    },
    labels: {
      data_may_be_delayed: true,
      source_attribution_required: true,
      decision_support_only: true
    },
    disclaimer: GLOBAL_DISCLAIMER
  });
}
