type ScoreInput = Record<string, number>;

const clamp = (value: number) => Math.max(0, Math.min(100, Math.round(value)));

export function calculateDeviationScore(input: {
  volumeSpike: number;
  abnormalPriceMove: number;
  liquidityChange: number;
  volatilityExpansion: number;
  againstMarketTrend: number;
}) {
  return clamp(
    input.volumeSpike * 24 +
      input.abnormalPriceMove * 24 +
      input.liquidityChange * 16 +
      input.volatilityExpansion * 24 +
      input.againstMarketTrend * 12
  );
}

export function calculateUndervaluationScore(input: {
  usage_vs_market_cap: number;
  revenue_vs_market_cap: number;
  tvl_vs_market_cap: number;
  growth_rate: number;
  peer_discount: number;
  catalyst_score: number;
  risk_adjustment: number;
}) {
  return weightedScore(input, {
    usage_vs_market_cap: 20,
    revenue_vs_market_cap: 15,
    tvl_vs_market_cap: 15,
    growth_rate: 15,
    peer_discount: 15,
    catalyst_score: 10,
    risk_adjustment: 10
  });
}

export function calculateOpportunityScore(input: {
  market_momentum: number;
  deviation_strength: number;
  money_flow: number;
  news_catalyst: number;
  narrative_momentum?: number;
  undervaluation_score: number;
  liquidity_quality: number;
  risk_adjustment: number;
}) {
  return weightedScore(
    {
      ...input,
      narrative_momentum: input.narrative_momentum ?? 50
    },
    {
      market_momentum: 12,
      deviation_strength: 15,
      money_flow: 18,
      news_catalyst: 12,
      narrative_momentum: 10,
      undervaluation_score: 15,
      liquidity_quality: 10,
      risk_adjustment: 8
    }
  );
}

export function calculateNarrativeMomentumScore(input: {
  sector_price_strength: number;
  sector_volume_increase: number;
  stablecoin_inflows: number;
  whale_accumulation: number;
  dex_volume_growth: number;
  exchange_outflows: number;
  social_mentions: number;
  news_frequency: number;
  developer_activity: number;
  new_listings: number;
  regulatory_changes: number;
  macro_relevance: number;
  historical_rotation_similarity: number;
}) {
  return weightedScore(input, {
    sector_price_strength: 13,
    sector_volume_increase: 11,
    stablecoin_inflows: 8,
    whale_accumulation: 8,
    dex_volume_growth: 8,
    exchange_outflows: 7,
    social_mentions: 9,
    news_frequency: 8,
    developer_activity: 7,
    new_listings: 6,
    regulatory_changes: 5,
    macro_relevance: 5,
    historical_rotation_similarity: 5
  });
}

export function calculateRiskScore(input: {
  low_liquidity: number;
  extreme_volatility: number;
  negative_news: number;
  hack_risk: number;
  token_unlock_risk: number;
  overbought_signal: number;
  whale_selling: number;
  exchange_inflow: number;
  suspicious_volume: number;
  high_leverage: number;
  funding_imbalance: number;
}) {
  return clamp(
    Object.values(input).reduce((total, value) => total + value, 0) *
      (100 / Object.keys(input).length)
  );
}

export function calculateInstitutionalSignalScore(input: {
  opportunity_score: number;
  money_flow_score: number;
  undervaluation_score: number;
  catalyst_score: number;
  narrative_score?: number;
  liquidity_score: number;
  risk_score: number;
  execution_score: number;
  correlation_score: number;
  market_regime_score: number;
  historical_similarity_score: number;
}) {
  const adjustedRisk = 100 - input.risk_score;

  return weightedScore(
    {
      opportunity_score: input.opportunity_score,
      money_flow_score: input.money_flow_score,
      undervaluation_score: input.undervaluation_score,
      catalyst_score: input.catalyst_score,
      narrative_score: input.narrative_score ?? 50,
      liquidity_score: input.liquidity_score,
      adjusted_risk: adjustedRisk,
      execution_score: input.execution_score,
      correlation_score: input.correlation_score,
      market_regime_score: input.market_regime_score,
      historical_similarity_score: input.historical_similarity_score
    },
    {
      opportunity_score: 13,
      money_flow_score: 12,
      undervaluation_score: 9,
      catalyst_score: 10,
      narrative_score: 8,
      liquidity_score: 10,
      adjusted_risk: 11,
      execution_score: 10,
      correlation_score: 7,
      market_regime_score: 7,
      historical_similarity_score: 3
    }
  );
}

export function institutionalGrade(score: number) {
  if (score >= 85) return "A+";
  if (score >= 75) return "A";
  if (score >= 65) return "B";
  if (score >= 55) return "C";
  if (score >= 40) return "Watch Only";
  return "Reject";
}

export function tradeabilityGrade(score: number) {
  if (score >= 88) return "A+";
  if (score >= 78) return "A";
  if (score >= 66) return "B";
  if (score >= 55) return "C";
  return "Avoid";
}

function weightedScore(input: ScoreInput, weights: ScoreInput) {
  const weighted = Object.entries(weights).reduce((total, [key, weight]) => {
    return total + (input[key] ?? 0) * weight;
  }, 0);

  return clamp(weighted / 100);
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: value >= 100 ? 0 : 2
  }).format(value);
}

export function formatCompactCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: "compact",
    maximumFractionDigits: 1
  }).format(value);
}

export function formatPercent(value: number) {
  const sign = value > 0 ? "+" : "";
  return `${sign}${value.toFixed(2)}%`;
}
