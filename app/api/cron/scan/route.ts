import { NextResponse } from "next/server";

import { getDefiLlamaMoneyFlowSnapshot } from "@/lib/defillama";
import { getTopMarketCoins } from "@/lib/market-providers";
import {
  alertDeliveryChannels,
  alertDeliveryEvents,
  calibrationEvents,
  calibrationRules,
  catalystSignals,
  cioBriefs,
  complianceControls,
  currentMarketRegime,
  dataProviderHealth,
  dataQualityIssues,
  deviationSignals,
  expectancyByHorizon,
  executionQuality,
  expectancyMetrics,
  externalConnectors,
  featureEntitlements,
  historicalBacktestRuns,
  institutionalScores,
  ingestionFreshnessMetrics,
  ingestionPipelines,
  leverageRisk,
  liquidityStability,
  moneyFlowSignals,
  modelEvaluations,
  mobileAlertProfiles,
  momentumExhaustion,
  narrativeMomentum,
  observabilityMetrics,
  personalizedSignalRecommendations,
  portfolioRiskSimulations,
  relativeStrength,
  resilienceScenarios,
  riskSignals,
  securityAuditControls,
  signalAttribution,
  signalOutcomeAudits,
  signals,
  smartEntryLadders,
  sourceReliabilityScores,
  subscriptionGateChecks,
  tailRiskEvents,
  providerFailoverEvents,
  timeframeAlignment,
  undervaluationSignals
} from "@/lib/mock-data";
import { scanNewsFeeds } from "@/lib/news";
import { createAdminClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  return runScan(request);
}

export async function POST(request: Request) {
  return runScan(request);
}

async function runScan(request: Request) {
  const secret = request.headers.get("x-cron-secret") ?? new URL(request.url).searchParams.get("secret");

  if (process.env.CRON_SECRET && secret !== process.env.CRON_SECRET) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const startedAt = Date.now();
  const [coins, news, moneyFlowSnapshot] = await Promise.all([
    getTopMarketCoins(),
    scanNewsFeeds(),
    getDefiLlamaMoneyFlowSnapshot()
  ]);
  const latency = Date.now() - startedAt;

  const admin = createAdminClient();
  if (admin) {
    await admin.from("api_health_logs").insert({
      service: "cron-scan",
      status: "ok",
      latency_ms: latency
    });
  }

  return NextResponse.json({
    status: "ok",
    latency_ms: latency,
    market_rows: coins.length,
    news_events: news.length,
    live_money_flow_source: moneyFlowSnapshot.source,
    stablecoin_market_cap: moneyFlowSnapshot.stablecoin_market_cap,
    dex_volume_24h: moneyFlowSnapshot.dex_volume_24h,
    deviation_signals: deviationSignals.length,
    money_flow_signals: moneyFlowSignals.length,
    undervaluation_signals: undervaluationSignals.length,
    risk_signals: riskSignals.length,
    ingestion_pipelines: ingestionPipelines.length,
    ingestion_freshness_metrics: ingestionFreshnessMetrics.length,
    provider_failover_events: providerFailoverEvents.length,
    alert_delivery_channels: alertDeliveryChannels.length,
    alert_delivery_events: alertDeliveryEvents.length,
    mobile_alert_profiles: mobileAlertProfiles.length,
    feature_entitlements: featureEntitlements.length,
    subscription_gate_checks: subscriptionGateChecks.length,
    external_connectors: externalConnectors.length,
    source_reliability_scores: sourceReliabilityScores.length,
    data_quality_issues: dataQualityIssues.length,
    personalized_recommendations: personalizedSignalRecommendations.length,
    portfolio_risk_simulations: portfolioRiskSimulations.length,
    historical_backtest_runs: historicalBacktestRuns.length,
    security_audit_controls: securityAuditControls.length,
    observability_metrics: observabilityMetrics.length,
    catalyst_signals: catalystSignals.length,
    narrative_momentum: narrativeMomentum.length,
    relative_strength: relativeStrength.length,
    liquidity_stability: liquidityStability.length,
    execution_quality: executionQuality.length,
    tail_risk_events: tailRiskEvents.length,
    leverage_risk: leverageRisk.length,
    timeframe_alignment: timeframeAlignment.length,
    momentum_exhaustion: momentumExhaustion.length,
    smart_entry_ladders: smartEntryLadders.length,
    expectancy_metrics: expectancyMetrics.length,
    expectancy_by_horizon: expectancyByHorizon.length,
    signal_outcome_audits: signalOutcomeAudits.length,
    signal_attribution_factors: signalAttribution.length,
    calibration_events: calibrationEvents.length,
    calibration_rules: calibrationRules.length,
    model_evaluations: modelEvaluations.length,
    data_provider_health: dataProviderHealth.length,
    compliance_controls: complianceControls.length,
    resilience_scenarios: resilienceScenarios.length,
    institutional_scores: institutionalScores.length,
    cio_briefs: cioBriefs.length,
    signals: signals.length,
    market_regime: currentMarketRegime,
    disclaimer: "Research and market intelligence only. Data may be delayed."
  });
}
