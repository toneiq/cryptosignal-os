export type Direction = "bullish" | "bearish" | "neutral";
export type RiskLevel = "low" | "medium" | "high" | "extreme";
export type TimeHorizon = "intraday" | "24h" | "3-7 day" | "swing" | "long-term watch";
export type InstitutionalGrade = "A+" | "A" | "B" | "C" | "Watch Only" | "Reject";
export type TradeabilityGrade = "A+" | "A" | "B" | "C" | "Avoid";
export type NarrativeState =
  | "Dormant"
  | "Early Rotation"
  | "Accelerating"
  | "Crowded"
  | "Exhausted"
  | "Reversing";

export type MarketCoin = {
  symbol: string;
  name: string;
  price: number;
  change_1h: number;
  change_24h: number;
  change_7d: number;
  market_cap: number;
  volume_24h: number;
  volatility_score: number;
  liquidity_score: number;
  trend: "uptrend" | "downtrend" | "range" | "rotation";
};

export type Signal = {
  id: string;
  asset_symbol: string;
  asset_name: string;
  signal_type:
    | "Bullish setup"
    | "Bearish setup"
    | "Deviation alert"
    | "Undervaluation alert"
    | "Whale alert"
    | "News catalyst"
    | "Liquidity warning"
    | "Breakout watch"
    | "Reversal watch"
    | "Risk spike"
    | "Market regime shift";
  signal_strength: number;
  opportunity_score: number;
  undervaluation_score: number;
  risk_score: number;
  confidence_score: number;
  title: string;
  summary: string;
  ai_brief: string;
  watch_zone: string;
  invalidation_zone: string;
  time_horizon: TimeHorizon;
  created_at: string;
  source: string;
  direction: Direction;
};

export type DeviationSignal = {
  id: string;
  asset_symbol: string;
  asset_name: string;
  deviation_score: number;
  volume_deviation: number;
  price_deviation: number;
  volatility_deviation: number;
  direction: Direction;
  confidence_score: number;
  risk_score: number;
  explanation: string;
  created_at: string;
};

export type NewsEvent = {
  id: string;
  headline: string;
  source: string;
  url: string;
  affected_assets: string[];
  sentiment: Direction;
  urgency: "low" | "medium" | "high";
  catalyst_type:
    | "regulation"
    | "ETF"
    | "hack"
    | "exchange listing"
    | "token unlock"
    | "macro"
    | "partnership"
    | "founder news"
    | "protocol upgrade"
    | "lawsuit"
    | "security risk";
  ai_summary: string;
  confidence_score: number;
  created_at: string;
};

export type MoneyFlowSignal = {
  id: string;
  asset_symbol: string;
  flow_score: number;
  stablecoin_flow_signal: string;
  whale_signal: string;
  exchange_flow_signal: string;
  derivatives_signal: string;
  rotation_signal: string;
  explanation: string;
  created_at: string;
};

export type UndervaluationSignal = {
  id: string;
  asset_symbol: string;
  asset_name: string;
  undervaluation_score: number;
  market_cap: number;
  tvl: number;
  revenue_estimate: number;
  peer_comparison: string;
  catalyst_summary: string;
  risk_score: number;
  explanation: string;
  created_at: string;
};

export type RiskSignal = {
  id: string;
  asset_symbol: string;
  risk_score: number;
  risk_level: RiskLevel;
  risk_reasons: string[];
  warning_summary: string;
  created_at: string;
};

export type AlertPreferences = {
  min_opportunity_score: number;
  min_undervaluation_score: number;
  max_risk_score: number;
  alert_email_enabled: boolean;
  alert_sms_enabled: boolean;
  alert_push_enabled: boolean;
};

export type WatchlistAsset = {
  id: string;
  asset_symbol: string;
  asset_name: string;
  created_at: string;
};

export type MarketRegime = {
  regime: string;
  risk_level: RiskLevel;
  summary: string;
  best_strategy: string;
  created_at: string;
};

export type CatalystSignal = {
  id: string;
  asset_symbol: string;
  catalyst_type:
    | "ETF approval"
    | "protocol upgrade"
    | "governance vote"
    | "token burn"
    | "exchange listing"
    | "partnership"
    | "regulatory development";
  catalyst_strength_score: number;
  urgency: "low" | "medium" | "high";
  summary: string;
  source: string;
  created_at: string;
};

export type NarrativeMomentum = {
  id: string;
  narrative_name:
    | "AI Tokens"
    | "DePIN"
    | "RWA"
    | "Gaming"
    | "Bitcoin Ecosystem"
    | "Solana Ecosystem"
    | "Privacy Coins"
    | "Infrastructure"
    | "Layer 2s"
    | "Memecoins"
    | "Stablecoins"
    | "Restaking"
    | "Interoperability"
    | "Data Availability";
  narrative_category: string;
  top_assets: string[];
  rising_assets: string[];
  weakening_assets: string[];
  narrative_momentum_score: number;
  capital_rotation_score: number;
  social_attention_score: number;
  news_velocity_score: number;
  volume_expansion_score: number;
  relative_strength_score: number;
  money_flow_confirmation: string;
  risk_level: RiskLevel;
  state: NarrativeState;
  ai_explanation: string;
  rank: number;
  created_at: string;
};

export type RelativeStrength = {
  asset_symbol: string;
  vs_btc: number;
  vs_eth: number;
  vs_sector_peers: number;
  vs_market_average: number;
  rank: number;
  summary: string;
};

export type LiquidityStability = {
  asset_symbol: string;
  order_book_depth_score: number;
  spread_consistency_score: number;
  liquidity_withdrawal_risk: number;
  weekend_deterioration_risk: number;
  liquidity_stability_score: number;
  summary: string;
};

export type ExecutionQuality = {
  asset_symbol: string;
  liquidity_score: number;
  spread_score: number;
  slippage_score: number;
  fee_score: number;
  volatility_score: number;
  execution_score: number;
  tradeability_grade: TradeabilityGrade;
  summary: string;
};

export type PortfolioExposure = {
  btc_beta: number;
  eth_beta: number;
  solana_beta: number;
  ai_beta: number;
  altcoin_beta: number;
  concentration_warning: string;
};

export type TailRisk = {
  id: string;
  risk_type:
    | "exchange failure"
    | "stablecoin depeg"
    | "regulatory shock"
    | "major hack"
    | "macro event";
  tail_risk_score: number;
  summary: string;
  created_at: string;
};

export type LeverageRisk = {
  asset_symbol: string;
  open_interest_score: number;
  crowded_positioning_score: number;
  funding_extreme_score: number;
  liquidation_cluster_score: number;
  squeeze_probability: number;
  summary: string;
};

export type TimeframeAlignment = {
  asset_symbol: string;
  m5: Direction;
  m15: Direction;
  h1: Direction;
  h4: Direction;
  daily: Direction;
  alignment_score: number;
  summary: string;
};

export type MomentumExhaustion = {
  asset_symbol: string;
  buying_climax_score: number;
  volume_divergence_score: number;
  weakening_trend_score: number;
  exhaustion_score: number;
  summary: string;
};

export type SmartEntryLadder = {
  asset_symbol: string;
  entries: {
    label: "Entry A" | "Entry B" | "Entry C";
    zone: string;
    probability: number;
    condition: string;
  }[];
};

export type ExpectancyMetric = {
  signal_type: Signal["signal_type"];
  sample_size: number;
  win_rate: number;
  average_win: number;
  average_loss: number;
  risk_reward: number;
  expectancy: number;
  false_positive_rate: number;
  average_drawdown: number;
  median_time_to_peak: string;
  best_horizon: TimeHorizon;
};

export type ExpectancyByHorizon = {
  signal_type: Signal["signal_type"];
  horizon: "1h" | "4h" | "24h" | "3-7 day";
  sample_size: number;
  win_rate: number;
  average_win: number;
  average_loss: number;
  expectancy: number;
  false_positive_rate: number;
};

export type SignalOutcomeAudit = {
  id: string;
  signal_id: string;
  asset_symbol: string;
  signal_type: Signal["signal_type"];
  signal_price: number;
  price_1h: number;
  price_4h: number;
  price_24h: number;
  max_upside_percent: number;
  max_drawdown_percent: number;
  invalidation_hit: boolean;
  result: "win" | "loss" | "neutral";
  primary_factor: string;
  attribution_summary: string;
  learned_adjustment: string;
  created_at: string;
};

export type SignalAttribution = {
  factor: string;
  predictive_weight: number;
  sample_size: number;
  last_30d_accuracy: number;
  direction: "positive" | "negative" | "mixed";
  win_explanation: string;
  loss_explanation: string;
  recommended_action: string;
};

export type CalibrationEvent = {
  id: string;
  model_area: string;
  adjustment: string;
  before: number;
  after: number;
  reason: string;
  created_at: string;
};

export type CalibrationRule = {
  id: string;
  rule_name: string;
  model_area: string;
  current_weight: number;
  proposed_weight: number;
  status: "monitoring" | "approved" | "applied" | "rejected";
  evidence: string;
  expected_effect: string;
  guardrail: string;
  created_at: string;
};

export type IngestionStatus = "fresh" | "delayed" | "stale" | "failed" | "mock";

export type IngestionPipeline = {
  id: string;
  name: string;
  category: "market" | "news" | "on-chain" | "ai" | "billing" | "alerts";
  primary_provider: string;
  fallback_provider: string;
  cadence_seconds: number;
  freshness_sla_seconds: number;
  last_success_at: string;
  last_attempt_at: string;
  latency_ms: number;
  status: IngestionStatus;
  records_ingested: number;
  error_rate: number;
  source_attribution: string[];
  notes: string;
};

export type IngestionFreshnessMetric = {
  id: string;
  data_domain: string;
  latest_timestamp: string;
  age_seconds: number;
  sla_seconds: number;
  status: IngestionStatus;
  stale_data_action: string;
};

export type ProviderFailoverEvent = {
  id: string;
  provider_name: string;
  fallback_provider: string;
  trigger: string;
  status: "resolved" | "active" | "monitoring";
  impact: string;
  created_at: string;
  resolved_at: string | null;
};

export type AlertDeliveryChannel = {
  id: string;
  channel: "email" | "sms" | "push" | "telegram" | "discord";
  status: "live" | "queued" | "planned" | "disabled";
  provider: string;
  delivery_sla_seconds: number;
  success_rate: number;
  last_tested_at: string;
  notes: string;
};

export type AlertDeliveryEvent = {
  id: string;
  user_segment: string;
  channel: AlertDeliveryChannel["channel"];
  asset_symbol: string;
  trigger_type: string;
  priority: "low" | "medium" | "high" | "extreme";
  status: "queued" | "sent" | "failed" | "suppressed";
  delivery_latency_seconds: number;
  failure_reason: string | null;
  created_at: string;
};

export type MobileAlertProfile = {
  id: string;
  profile_name: string;
  quiet_hours: string;
  priority_filter: "all" | "high only" | "extreme only";
  watchlist_first: boolean;
  digest_enabled: boolean;
  escalation_path: string[];
};

export type FeatureEntitlement = {
  id: string;
  feature_key: string;
  feature_name: string;
  required_plan: "Free" | "Starter" | "Pro" | "Institutional";
  enforcement_point: "middleware" | "api" | "server component" | "stripe webhook";
  status: "enforced" | "mock" | "needs review";
  fallback_behavior: string;
};

export type SubscriptionGateCheck = {
  id: string;
  route: string;
  required_plan: FeatureEntitlement["required_plan"];
  server_verified: boolean;
  client_trust_allowed: boolean;
  last_checked_at: string;
  notes: string;
};

export type ExternalConnector = {
  id: string;
  provider_name: string;
  connector_type: "exchange" | "on-chain" | "market" | "social" | "security";
  status: "connected" | "mock" | "planned" | "degraded";
  coverage: string[];
  freshness_seconds: number;
  confidence_score: number;
  fallback: string;
};

export type SourceReliabilityScore = {
  id: string;
  source_name: string;
  source_type: "market" | "news" | "exchange" | "on-chain" | "social" | "security";
  reliability_score: number;
  accuracy_score: number;
  latency_score: number;
  manipulation_risk: number;
  status: "trusted" | "watch" | "limited" | "blocked";
  notes: string;
};

export type DataQualityIssue = {
  id: string;
  source_name: string;
  severity: "low" | "medium" | "high";
  issue_type: "stale" | "outlier" | "missing attribution" | "conflict" | "schema drift";
  affected_system: string;
  mitigation: string;
  created_at: string;
};

export type UserPersonalizationProfile = {
  id: string;
  profile_name: string;
  risk_tolerance: RiskLevel;
  preferred_time_horizons: TimeHorizon[];
  preferred_assets: string[];
  excluded_assets: string[];
  minimum_liquidity_score: number;
  maximum_correlation_score: number;
};

export type PersonalizedSignalRecommendation = {
  id: string;
  profile_id: string;
  asset_symbol: string;
  signal_id: string;
  personalization_score: number;
  reason: string;
  caution: string;
};

export type PortfolioRiskSimulation = {
  id: string;
  scenario_name: string;
  portfolio_beta: number;
  max_drawdown_estimate: number;
  correlation_cluster: string;
  concentration_score: number;
  stress_result: string;
  suggested_adjustment: string;
};

export type HistoricalBacktestRun = {
  id: string;
  strategy_name: string;
  data_window: string;
  signal_count: number;
  win_rate: number;
  average_return: number;
  max_drawdown: number;
  expectancy: number;
  false_positive_rate: number;
  notes: string;
};

export type SecurityAuditControl = {
  id: string;
  control_name: string;
  category: "auth" | "billing" | "webhook" | "secrets" | "rls" | "legal" | "api";
  status: "passing" | "warning" | "blocked";
  severity: "low" | "medium" | "high";
  evidence: string;
  owner: string;
};

export type ObservabilityMetric = {
  id: string;
  metric_name: string;
  service: string;
  current_value: number;
  unit: "ms" | "%" | "count" | "usd";
  threshold: number;
  status: "healthy" | "warning" | "critical";
  notes: string;
};

export type DataProviderHealth = {
  id: string;
  provider_name: string;
  category: "market" | "on-chain" | "news" | "ai" | "payments" | "alerts";
  primary: boolean;
  status: "healthy" | "degraded" | "fallback" | "offline" | "mock";
  latency_ms: number;
  freshness_seconds: number;
  reliability_score: number;
  fallback_provider: string;
  last_success_at: string;
  notes: string;
};

export type ComplianceControl = {
  id: string;
  control_name: string;
  category: "legal copy" | "subscription" | "data rights" | "privacy" | "security" | "risk disclosure";
  status: "passing" | "needs review" | "blocked";
  severity: "low" | "medium" | "high";
  owner: string;
  evidence: string;
  last_reviewed_at: string;
  next_review_due: string;
};

export type ResilienceScenario = {
  id: string;
  scenario_name: string;
  layer: "api" | "data" | "ai" | "alerts" | "billing" | "cron";
  status: "passed" | "warning" | "failed";
  p95_latency_ms: number;
  error_rate: number;
  recovery_time_seconds: number;
  tested_load: string;
  failure_mode: string;
  recovery_plan: string;
  last_tested_at: string;
};

export type ModelEvaluation = {
  id: string;
  model_name: string;
  signal_family: Signal["signal_type"] | "Institutional Rank" | "CIO Brief";
  precision: number;
  recall: number;
  false_positive_rate: number;
  calibration_error: number;
  sample_size: number;
  lookback_window: string;
  current_weight: number;
  recommended_weight: number;
  recommendation: string;
  last_evaluated_at: string;
};

export type InstitutionalScore = {
  signal_id: string;
  asset_symbol: string;
  opportunity_score: number;
  money_flow_score: number;
  undervaluation_score: number;
  catalyst_score: number;
  narrative_score: number;
  liquidity_score: number;
  risk_score: number;
  execution_score: number;
  correlation_score: number;
  market_regime_score: number;
  historical_similarity_score: number;
  final_score: number;
  grade: InstitutionalGrade;
};

export type CIOBrief = {
  id: string;
  session: "Morning Brief" | "Midday Brief" | "Evening Brief";
  market_posture: "risk-on" | "risk-off" | "neutral";
  risk_posture: RiskLevel;
  opportunity_count: number;
  narrative_focus: string[];
  summary: string;
  key_points: string[];
  watch_items: string[];
  risk_controls: string[];
  source_attribution: string[];
  created_at: string;
};
