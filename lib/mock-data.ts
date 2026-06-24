import type {
  AlertPreferences,
  AlertDeliveryChannel,
  AlertDeliveryEvent,
  CalibrationRule,
  CalibrationEvent,
  CatalystSignal,
  CIOBrief,
  ComplianceControl,
  DataProviderHealth,
  DeviationSignal,
  ExpectancyByHorizon,
  ExecutionQuality,
  ExpectancyMetric,
  ExternalConnector,
  FeatureEntitlement,
  HistoricalBacktestRun,
  InstitutionalScore,
  IngestionFreshnessMetric,
  IngestionPipeline,
  LeverageRisk,
  LiquidityStability,
  MarketCoin,
  MarketRegime,
  ModelEvaluation,
  MobileAlertProfile,
  MoneyFlowSignal,
  MomentumExhaustion,
  NarrativeMomentum,
  NewsEvent,
  PortfolioExposure,
  PortfolioRiskSimulation,
  RelativeStrength,
  ResilienceScenario,
  RiskSignal,
  SecurityAuditControl,
  Signal,
  SignalAttribution,
  SignalOutcomeAudit,
  SmartEntryLadder,
  SourceReliabilityScore,
  SubscriptionGateCheck,
  TailRisk,
  ProviderFailoverEvent,
  TimeframeAlignment,
  UserPersonalizationProfile,
  PersonalizedSignalRecommendation,
  ObservabilityMetric,
  DataQualityIssue,
  UndervaluationSignal,
  WatchlistAsset
} from "@/lib/types";
import {
  calculateInstitutionalSignalScore,
  calculateNarrativeMomentumScore,
  institutionalGrade,
  tradeabilityGrade
} from "@/lib/scoring";

const now = new Date("2026-06-20T23:45:00.000Z").toISOString();

export const marketCoins: MarketCoin[] = [
  {
    symbol: "BTC",
    name: "Bitcoin",
    price: 104240.22,
    change_1h: 0.42,
    change_24h: 2.18,
    change_7d: 5.94,
    market_cap: 2056000000000,
    volume_24h: 39800000000,
    volatility_score: 48,
    liquidity_score: 94,
    trend: "uptrend"
  },
  {
    symbol: "ETH",
    name: "Ethereum",
    price: 3825.43,
    change_1h: 0.74,
    change_24h: 3.86,
    change_7d: 8.12,
    market_cap: 459000000000,
    volume_24h: 21400000000,
    volatility_score: 54,
    liquidity_score: 91,
    trend: "uptrend"
  },
  {
    symbol: "SOL",
    name: "Solana",
    price: 186.28,
    change_1h: 2.12,
    change_24h: 7.4,
    change_7d: 14.6,
    market_cap: 87600000000,
    volume_24h: 8140000000,
    volatility_score: 72,
    liquidity_score: 86,
    trend: "rotation"
  },
  {
    symbol: "LINK",
    name: "Chainlink",
    price: 21.32,
    change_1h: 1.1,
    change_24h: 5.84,
    change_7d: 10.31,
    market_cap: 13600000000,
    volume_24h: 1280000000,
    volatility_score: 63,
    liquidity_score: 78,
    trend: "rotation"
  },
  {
    symbol: "AAVE",
    name: "Aave",
    price: 312.9,
    change_1h: -0.24,
    change_24h: 1.68,
    change_7d: 6.83,
    market_cap: 4680000000,
    volume_24h: 414000000,
    volatility_score: 57,
    liquidity_score: 72,
    trend: "range"
  },
  {
    symbol: "ARB",
    name: "Arbitrum",
    price: 1.18,
    change_1h: 0.88,
    change_24h: 4.22,
    change_7d: 9.04,
    market_cap: 5220000000,
    volume_24h: 692000000,
    volatility_score: 69,
    liquidity_score: 74,
    trend: "rotation"
  },
  {
    symbol: "OP",
    name: "Optimism",
    price: 2.48,
    change_1h: 0.31,
    change_24h: 3.34,
    change_7d: 7.92,
    market_cap: 3260000000,
    volume_24h: 488000000,
    volatility_score: 66,
    liquidity_score: 71,
    trend: "rotation"
  },
  {
    symbol: "INJ",
    name: "Injective",
    price: 31.22,
    change_1h: 1.86,
    change_24h: 8.92,
    change_7d: 16.5,
    market_cap: 3050000000,
    volume_24h: 376000000,
    volatility_score: 81,
    liquidity_score: 64,
    trend: "uptrend"
  },
  {
    symbol: "UNI",
    name: "Uniswap",
    price: 11.74,
    change_1h: -0.45,
    change_24h: -2.62,
    change_7d: 1.94,
    market_cap: 7040000000,
    volume_24h: 318000000,
    volatility_score: 61,
    liquidity_score: 76,
    trend: "range"
  },
  {
    symbol: "TIA",
    name: "Celestia",
    price: 8.46,
    change_1h: -2.02,
    change_24h: -8.88,
    change_7d: -11.4,
    market_cap: 1830000000,
    volume_24h: 284000000,
    volatility_score: 88,
    liquidity_score: 58,
    trend: "downtrend"
  },
  {
    symbol: "MKR",
    name: "Maker",
    price: 2910.4,
    change_1h: 0.14,
    change_24h: 1.92,
    change_7d: 4.34,
    market_cap: 2620000000,
    volume_24h: 196000000,
    volatility_score: 45,
    liquidity_score: 69,
    trend: "range"
  },
  {
    symbol: "RUNE",
    name: "THORChain",
    price: 5.84,
    change_1h: 2.78,
    change_24h: 9.88,
    change_7d: 18.72,
    market_cap: 1950000000,
    volume_24h: 412000000,
    volatility_score: 86,
    liquidity_score: 62,
    trend: "uptrend"
  }
];

export const deviationSignals: DeviationSignal[] = [
  {
    id: "dev-sol-001",
    asset_symbol: "SOL",
    asset_name: "Solana",
    deviation_score: 84,
    volume_deviation: 2.84,
    price_deviation: 2.2,
    volatility_deviation: 1.68,
    direction: "bullish",
    confidence_score: 81,
    risk_score: 52,
    explanation:
      "SOL deviation detected. Volume is 184% above its 7-day average, price moved 6.2% inside the current scan window, and liquidity remains healthy. Risk level: medium.",
    created_at: now
  },
  {
    id: "dev-tia-002",
    asset_symbol: "TIA",
    asset_name: "Celestia",
    deviation_score: 76,
    volume_deviation: 2.12,
    price_deviation: 2.7,
    volatility_deviation: 1.92,
    direction: "bearish",
    confidence_score: 74,
    risk_score: 78,
    explanation:
      "TIA risk deviation detected. Downside volatility expanded while liquidity thinned and social volume increased. Decision-support only.",
    created_at: now
  }
];

export const moneyFlowSignals: MoneyFlowSignal[] = [
  {
    id: "flow-sol-001",
    asset_symbol: "SOL",
    flow_score: 82,
    stablecoin_flow_signal: "Stablecoin liquidity is expanding across high-throughput ecosystems.",
    whale_signal: "Large wallet accumulation appears elevated relative to the prior 7-day baseline.",
    exchange_flow_signal: "Exchange balances are not showing a broad inflow spike.",
    derivatives_signal: "Open interest is rising with manageable funding pressure.",
    rotation_signal: "Capital rotating into Solana ecosystem.",
    explanation:
      "Money-flow data points to expanding liquidity and sector rotation, with leverage risk still below the extreme zone.",
    created_at: now
  },
  {
    id: "flow-eth-002",
    asset_symbol: "ETH",
    flow_score: 78,
    stablecoin_flow_signal: "Stablecoin liquidity increasing.",
    whale_signal: "Whale activity is constructive but not extreme.",
    exchange_flow_signal: "Exchange inflows remain neutral.",
    derivatives_signal: "Open interest rising with positive funding, creating leverage risk to monitor.",
    rotation_signal: "ETH/BTC trend is improving.",
    explanation:
      "ETH Opportunity Score support comes from better ETH/BTC trend, improving spot volume, and moderate risk.",
    created_at: now
  }
];

export const undervaluationSignals: UndervaluationSignal[] = [
  {
    id: "und-aave-001",
    asset_symbol: "AAVE",
    asset_name: "Aave",
    undervaluation_score: 81,
    market_cap: 4680000000,
    tvl: 12800000000,
    revenue_estimate: 184000000,
    peer_comparison:
      "Protocol has roughly 60% of a competitor peer set's usage but about 18% of the combined market cap.",
    catalyst_summary: "Revenue growth, expanding collateral markets, and renewed DeFi activity are active catalysts.",
    risk_score: 44,
    explanation:
      "Potential undervaluation detected. TVL is rising while price has lagged the sector and peer discount remains elevated.",
    created_at: now
  },
  {
    id: "und-link-002",
    asset_symbol: "LINK",
    asset_name: "Chainlink",
    undervaluation_score: 74,
    market_cap: 13600000000,
    tvl: 0,
    revenue_estimate: 98000000,
    peer_comparison:
      "Infrastructure usage is broadening while market cap growth trails comparable high-usage infrastructure assets.",
    catalyst_summary: "Cross-chain messaging and institutional data products are active watch catalysts.",
    risk_score: 49,
    explanation:
      "Potentially undervalued infrastructure signal. Usage growth and catalyst density are improving, with moderate risk.",
    created_at: now
  }
];

export const riskSignals: RiskSignal[] = [
  {
    id: "risk-tia-001",
    asset_symbol: "TIA",
    risk_score: 84,
    risk_level: "high",
    risk_reasons: ["Extreme volatility", "Token unlock upcoming", "Low liquidity", "Volume appears abnormal"],
    warning_summary:
      "Risk spike detected as volatility expands, liquidity thins, and token unlock monitoring remains active.",
    created_at: now
  },
  {
    id: "risk-inj-002",
    asset_symbol: "INJ",
    risk_score: 69,
    risk_level: "medium",
    risk_reasons: ["High leverage", "Funding imbalance", "Suspicious volume"],
    warning_summary:
      "Momentum remains strong, but derivatives data shows leverage risk increasing. Watch invalidation closely.",
    created_at: now
  }
];

export const newsEvents: NewsEvent[] = [
  {
    id: "news-eth-001",
    headline: "ETF flow desk reports renewed institutional demand for ETH exposure",
    source: "Mock ETF Desk RSS",
    url: "https://example.com/eth-etf-flow",
    affected_assets: ["ETH"],
    sentiment: "bullish",
    urgency: "medium",
    catalyst_type: "ETF",
    ai_summary:
      "Institutional flow interest is improving. Possible market impact is constructive for ETH relative strength, but confirmation requires spot volume follow-through.",
    confidence_score: 72,
    created_at: now
  },
  {
    id: "news-tia-002",
    headline: "Large token unlock window approaches for a modular data network",
    source: "Mock Unlock Calendar RSS",
    url: "https://example.com/tia-unlock",
    affected_assets: ["TIA"],
    sentiment: "bearish",
    urgency: "high",
    catalyst_type: "token unlock",
    ai_summary:
      "Unlock-related supply risk can increase volatility and sell-pressure monitoring. Treat this as a risk event, not a directional forecast.",
    confidence_score: 79,
    created_at: now
  },
  {
    id: "news-sol-003",
    headline: "Major wallet provider expands Solana ecosystem support",
    source: "Mock Project Blog RSS",
    url: "https://example.com/sol-wallet-support",
    affected_assets: ["SOL"],
    sentiment: "bullish",
    urgency: "medium",
    catalyst_type: "partnership",
    ai_summary:
      "Distribution support may improve ecosystem activity. Watch whether DEX volume and active addresses confirm the catalyst.",
    confidence_score: 68,
    created_at: now
  }
];

export const signals: Signal[] = [
  {
    id: "sig-sol-rotation-001",
    asset_symbol: "SOL",
    asset_name: "Solana",
    signal_type: "Deviation alert",
    signal_strength: 84,
    opportunity_score: 82,
    undervaluation_score: 61,
    risk_score: 52,
    confidence_score: 81,
    title: "SOL deviation detected with capital rotation confirmation",
    summary:
      "Signal detected as SOL volume expands above baseline, price momentum accelerates, and liquidity quality remains healthy.",
    ai_brief:
      "SOL is showing a potential setup driven by abnormal volume, ecosystem rotation, and improving money-flow conditions. The signal requires discipline because volatility has expanded.",
    watch_zone: "$181.40-$188.20",
    invalidation_zone: "Below $174.60 or if liquidity score drops under 65",
    time_horizon: "24h",
    created_at: now,
    source: "CoinGecko market data, DefiLlama liquidity proxy, mock exchange-flow feed",
    direction: "bullish"
  },
  {
    id: "sig-aave-undervalue-002",
    asset_symbol: "AAVE",
    asset_name: "Aave",
    signal_type: "Undervaluation alert",
    signal_strength: 78,
    opportunity_score: 76,
    undervaluation_score: 81,
    risk_score: 44,
    confidence_score: 77,
    title: "AAVE potentially undervalued versus usage and TVL",
    summary:
      "Potentially undervalued research signal as usage, revenue estimate, and TVL compare favorably to current market cap.",
    ai_brief:
      "AAVE has a potential undervaluation case based on protocol usage, revenue estimate, and peer discount. Risk remains moderate and catalyst timing is uncertain.",
    watch_zone: "$298-$326",
    invalidation_zone: "Below $282 or if DeFi TVL trend turns negative",
    time_horizon: "swing",
    created_at: now,
    source: "DefiLlama TVL, protocol revenue estimate, peer comparison model",
    direction: "neutral"
  },
  {
    id: "sig-eth-flow-003",
    asset_symbol: "ETH",
    asset_name: "Ethereum",
    signal_type: "News catalyst",
    signal_strength: 74,
    opportunity_score: 78,
    undervaluation_score: 58,
    risk_score: 47,
    confidence_score: 72,
    title: "ETH money flow improves with ETF catalyst watch",
    summary:
      "Potential setup as ETH/BTC trend improves, ETF news turns constructive, and liquidity quality remains high.",
    ai_brief:
      "ETH shows improving money-flow and catalyst alignment. Confirmation should come from spot volume and relative strength, while leverage risk remains monitored.",
    watch_zone: "$3,760-$3,880",
    invalidation_zone: "Below $3,620 or if ETH/BTC relative strength reverses",
    time_horizon: "3-7 day",
    created_at: now,
    source: "ETF RSS classification, CoinGecko market data, derivatives proxy",
    direction: "bullish"
  },
  {
    id: "sig-tia-risk-004",
    asset_symbol: "TIA",
    asset_name: "Celestia",
    signal_type: "Risk spike",
    signal_strength: 83,
    opportunity_score: 34,
    undervaluation_score: 49,
    risk_score: 84,
    confidence_score: 79,
    title: "TIA risk spike detected during unlock watch window",
    summary:
      "Risk level increased as volatility expands, liquidity quality weakens, and unlock-related catalyst risk is active.",
    ai_brief:
      "TIA is in a high-risk monitoring window. This is a risk shield signal for decision-support, not a directional instruction.",
    watch_zone: "$8.10-$8.70 risk monitoring band",
    invalidation_zone: "Risk alert cools if liquidity score recovers above 70 and volatility compresses",
    time_horizon: "intraday",
    created_at: now,
    source: "Unlock calendar RSS, market volatility model, liquidity proxy",
    direction: "bearish"
  },
  {
    id: "sig-link-breakout-005",
    asset_symbol: "LINK",
    asset_name: "Chainlink",
    signal_type: "Breakout watch",
    signal_strength: 71,
    opportunity_score: 73,
    undervaluation_score: 74,
    risk_score: 49,
    confidence_score: 69,
    title: "LINK breakout watch with infrastructure catalyst density",
    summary:
      "Potential setup detected as infrastructure narrative strength improves and market trend remains supportive.",
    ai_brief:
      "LINK has a developing breakout watch profile, but the setup needs liquidity and volume confirmation before confidence can improve.",
    watch_zone: "$20.80-$22.10",
    invalidation_zone: "Below $19.90 or if volume falls back under baseline",
    time_horizon: "swing",
    created_at: now,
    source: "Market data, RSS catalyst classification, peer discount model",
    direction: "neutral"
  }
];

export const watchlistAssets: WatchlistAsset[] = [
  { id: "wl-1", asset_symbol: "BTC", asset_name: "Bitcoin", created_at: now },
  { id: "wl-2", asset_symbol: "ETH", asset_name: "Ethereum", created_at: now },
  { id: "wl-3", asset_symbol: "SOL", asset_name: "Solana", created_at: now }
];

export const defaultAlertPreferences: AlertPreferences = {
  min_opportunity_score: 70,
  min_undervaluation_score: 70,
  max_risk_score: 60,
  alert_email_enabled: true,
  alert_sms_enabled: false,
  alert_push_enabled: false
};

export const currentMarketRegime: MarketRegime = {
  regime: "Altcoin Rotation",
  risk_level: "medium",
  summary:
    "Current Market Regime: Altcoin Rotation. BTC remains constructive while higher beta liquidity is moving into high-liquidity alt assets.",
  best_strategy:
    "Watch high-liquidity momentum assets. Avoid low-cap pumps and require clear invalidation zones.",
  created_at: now
};

export const performanceStats = {
  winRate: 62,
  falsePositiveRate: 21,
  averageDrawdown: -4.8,
  averageSignalPerformance24h: 3.4,
  bestSignalTypes: ["Deviation alert", "News catalyst", "Undervaluation alert"],
  worstSignalTypes: ["Low-liquidity breakout", "High leverage momentum"]
};

export const catalystSignals: CatalystSignal[] = [
  {
    id: "cat-eth-etf-001",
    asset_symbol: "ETH",
    catalyst_type: "ETF approval",
    catalyst_strength_score: 78,
    urgency: "medium",
    summary:
      "ETF-related flow watch remains constructive, with confirmation dependent on spot volume and relative strength.",
    source: "ETF RSS classification, flow desk summary",
    created_at: now
  },
  {
    id: "cat-sol-partner-002",
    asset_symbol: "SOL",
    catalyst_type: "partnership",
    catalyst_strength_score: 74,
    urgency: "medium",
    summary:
      "Ecosystem distribution catalyst is active; scanner is monitoring whether usage and DEX volume confirm the story.",
    source: "Project blog RSS, ecosystem activity model",
    created_at: now
  },
  {
    id: "cat-link-upgrade-003",
    asset_symbol: "LINK",
    catalyst_type: "protocol upgrade",
    catalyst_strength_score: 71,
    urgency: "low",
    summary:
      "Infrastructure upgrade narrative is improving, with strongest confirmation from enterprise integrations and on-chain usage.",
    source: "Protocol release feed, AI catalyst classifier",
    created_at: now
  }
];

export const narrativeMomentum: NarrativeMomentum[] = [
  {
    id: "nar-ai-001",
    narrative_name: "AI Tokens",
    narrative_category: "AI sector",
    top_assets: ["RNDR", "FET", "TAO"],
    rising_assets: ["INJ", "AKT", "AIOZ"],
    weakening_assets: ["AGIX", "OCEAN"],
    narrative_momentum_score: calculateNarrativeMomentumScore({
      sector_price_strength: 82,
      sector_volume_increase: 84,
      stablecoin_inflows: 76,
      whale_accumulation: 78,
      dex_volume_growth: 74,
      exchange_outflows: 70,
      social_mentions: 88,
      news_frequency: 82,
      developer_activity: 77,
      new_listings: 68,
      regulatory_changes: 46,
      macro_relevance: 84,
      historical_rotation_similarity: 79
    }),
    capital_rotation_score: 81,
    social_attention_score: 88,
    news_velocity_score: 82,
    volume_expansion_score: 84,
    relative_strength_score: 86,
    money_flow_confirmation: "Stablecoin inflows, DEX volume growth, and whale accumulation are above baseline.",
    risk_level: "medium",
    state: "Early Rotation",
    ai_explanation:
      "AI-related assets are showing stronger relative performance, rising volume, and increasing social/news attention. This may indicate early sector rotation, but individual assets still require liquidity, money-flow, and risk confirmation before becoming tradeable signals.",
    rank: 1,
    created_at: now
  },
  {
    id: "nar-sol-002",
    narrative_name: "Solana Ecosystem",
    narrative_category: "Ecosystem",
    top_assets: ["SOL", "JUP", "PYTH"],
    rising_assets: ["JTO", "WIF", "BONK"],
    weakening_assets: ["ORCA"],
    narrative_momentum_score: 82,
    capital_rotation_score: 84,
    social_attention_score: 79,
    news_velocity_score: 76,
    volume_expansion_score: 86,
    relative_strength_score: 84,
    money_flow_confirmation: "Exchange outflow pressure is low while spot volume and ecosystem DEX activity remain elevated.",
    risk_level: "medium",
    state: "Accelerating",
    rank: 2,
    ai_explanation:
      "Solana ecosystem assets are receiving broad attention from volume, social, and relative-strength signals. The narrative is accelerating, so the risk filter should watch for leverage crowding and liquidity deterioration.",
    created_at: now
  },
  {
    id: "nar-infra-003",
    narrative_name: "Infrastructure",
    narrative_category: "Core infrastructure",
    top_assets: ["LINK", "AAVE", "MKR"],
    rising_assets: ["ENS", "GRT", "LDO"],
    weakening_assets: ["FIL"],
    narrative_momentum_score: 74,
    capital_rotation_score: 69,
    social_attention_score: 61,
    news_velocity_score: 72,
    volume_expansion_score: 68,
    relative_strength_score: 76,
    money_flow_confirmation: "Money flow is selective and strongest in high-liquidity infrastructure assets.",
    risk_level: "medium",
    state: "Early Rotation",
    rank: 3,
    ai_explanation:
      "Infrastructure bids are improving while lower-liquidity narratives lag. This narrative is less crowded than AI or Solana ecosystem assets and should be cross-checked with catalyst and revenue/usage data.",
    created_at: now
  },
  {
    id: "nar-rwa-004",
    narrative_name: "RWA",
    narrative_category: "Real-world assets",
    top_assets: ["ONDO", "MKR", "CFG"],
    rising_assets: ["POLYX", "CPOOL"],
    weakening_assets: ["TRU"],
    narrative_momentum_score: 67,
    capital_rotation_score: 62,
    social_attention_score: 58,
    news_velocity_score: 70,
    volume_expansion_score: 63,
    relative_strength_score: 65,
    money_flow_confirmation: "Stablecoin inflow confirmation is constructive, but asset-level volume is mixed.",
    risk_level: "medium",
    state: "Early Rotation",
    rank: 4,
    ai_explanation:
      "RWA remains constructive due to macro relevance and steady news velocity, but confirmation is selective. Stronger tradeability requires asset-level liquidity and relative-strength confirmation.",
    created_at: now
  },
  {
    id: "nar-restake-005",
    narrative_name: "Restaking",
    narrative_category: "Yield infrastructure",
    top_assets: ["EIGEN", "ETHFI", "PENDLE"],
    rising_assets: ["REZ", "ALT"],
    weakening_assets: ["SSV"],
    narrative_momentum_score: 72,
    capital_rotation_score: 74,
    social_attention_score: 69,
    news_velocity_score: 71,
    volume_expansion_score: 73,
    relative_strength_score: 70,
    money_flow_confirmation: "DEX activity and protocol TVL attention are improving, but token dispersion is high.",
    risk_level: "high",
    state: "Accelerating",
    rank: 5,
    ai_explanation:
      "Restaking is gaining attention from TVL growth and renewed yield-infrastructure discussions. Risk is high because token designs, unlocks, and liquidity quality vary widely across assets.",
    created_at: now
  },
  {
    id: "nar-btc-006",
    narrative_name: "Bitcoin Ecosystem",
    narrative_category: "Bitcoin beta",
    top_assets: ["BTC", "ORDI", "STX"],
    rising_assets: ["RUNE", "SATS"],
    weakening_assets: ["BADGER"],
    narrative_momentum_score: 64,
    capital_rotation_score: 58,
    social_attention_score: 66,
    news_velocity_score: 62,
    volume_expansion_score: 57,
    relative_strength_score: 69,
    money_flow_confirmation: "BTC liquidity is stable, but ecosystem asset confirmation is uneven.",
    risk_level: "medium",
    state: "Dormant",
    rank: 6,
    ai_explanation:
      "Bitcoin ecosystem attention is present but not yet broad enough for an accelerating rotation. BTC itself remains liquid; smaller ecosystem assets need stronger volume confirmation.",
    created_at: now
  },
  {
    id: "nar-l2-007",
    narrative_name: "Layer 2s",
    narrative_category: "Scaling",
    top_assets: ["ARB", "OP", "MATIC"],
    rising_assets: ["STRK", "ZK"],
    weakening_assets: ["METIS"],
    narrative_momentum_score: 61,
    capital_rotation_score: 57,
    social_attention_score: 54,
    news_velocity_score: 60,
    volume_expansion_score: 59,
    relative_strength_score: 63,
    money_flow_confirmation: "Sector money flow is improving slowly, but leadership is fragmented.",
    risk_level: "medium",
    state: "Dormant",
    rank: 7,
    ai_explanation:
      "Layer 2 assets are not leading the market today. Watch for governance, upgrade, or fee-growth catalysts before treating the narrative as active.",
    created_at: now
  },
  {
    id: "nar-depin-008",
    narrative_name: "DePIN",
    narrative_category: "Physical infrastructure",
    top_assets: ["HNT", "AKT", "IO"],
    rising_assets: ["MOBILE", "NOS"],
    weakening_assets: ["IOTX"],
    narrative_momentum_score: 58,
    capital_rotation_score: 55,
    social_attention_score: 62,
    news_velocity_score: 56,
    volume_expansion_score: 53,
    relative_strength_score: 57,
    money_flow_confirmation: "Social attention is improving, but money-flow confirmation remains incomplete.",
    risk_level: "medium",
    state: "Dormant",
    rank: 8,
    ai_explanation:
      "DePIN is showing attention but not enough capital rotation for a strong narrative signal. The radar classifies it as watchlist material until volume and flow improve.",
    created_at: now
  },
  {
    id: "nar-data-009",
    narrative_name: "Data Availability",
    narrative_category: "Modular infrastructure",
    top_assets: ["TIA", "DYM", "AVAIL"],
    rising_assets: ["ALT"],
    weakening_assets: ["TIA"],
    narrative_momentum_score: 52,
    capital_rotation_score: 48,
    social_attention_score: 59,
    news_velocity_score: 55,
    volume_expansion_score: 50,
    relative_strength_score: 47,
    money_flow_confirmation: "News attention exists, but exchange inflow and unlock risk reduce confirmation.",
    risk_level: "high",
    state: "Reversing",
    rank: 9,
    ai_explanation:
      "Data availability remains visible, but relative strength is fading and risk is elevated around supply events. This is a risk-monitoring narrative rather than an opportunity leader.",
    created_at: now
  },
  {
    id: "nar-inter-010",
    narrative_name: "Interoperability",
    narrative_category: "Cross-chain infrastructure",
    top_assets: ["ATOM", "AXL", "W"],
    rising_assets: ["ZETA"],
    weakening_assets: ["OSMO"],
    narrative_momentum_score: 49,
    capital_rotation_score: 44,
    social_attention_score: 48,
    news_velocity_score: 51,
    volume_expansion_score: 46,
    relative_strength_score: 50,
    money_flow_confirmation: "Flow is neutral with no broad sector confirmation.",
    risk_level: "medium",
    state: "Dormant",
    rank: 10,
    ai_explanation:
      "Interoperability has steady development activity but lacks urgency in price, volume, and social data. The narrative is dormant until capital rotation improves.",
    created_at: now
  },
  {
    id: "nar-gaming-011",
    narrative_name: "Gaming",
    narrative_category: "Consumer crypto",
    top_assets: ["IMX", "RON", "GALA"],
    rising_assets: ["PRIME"],
    weakening_assets: ["SAND", "MANA"],
    narrative_momentum_score: 46,
    capital_rotation_score: 42,
    social_attention_score: 45,
    news_velocity_score: 44,
    volume_expansion_score: 43,
    relative_strength_score: 48,
    money_flow_confirmation: "No broad money-flow confirmation; leadership remains narrow.",
    risk_level: "medium",
    state: "Dormant",
    rank: 11,
    ai_explanation:
      "Gaming is quiet relative to stronger narratives. Individual assets may still have catalysts, but the sector-wide momentum score does not confirm a rotation.",
    created_at: now
  },
  {
    id: "nar-meme-012",
    narrative_name: "Memecoins",
    narrative_category: "Speculation",
    top_assets: ["DOGE", "PEPE", "WIF"],
    rising_assets: ["BONK", "FLOKI"],
    weakening_assets: ["SHIB"],
    narrative_momentum_score: 79,
    capital_rotation_score: 77,
    social_attention_score: 92,
    news_velocity_score: 68,
    volume_expansion_score: 88,
    relative_strength_score: 75,
    money_flow_confirmation: "Volume expansion is strong, but liquidity quality and crowded positioning require risk controls.",
    risk_level: "high",
    state: "Crowded",
    rank: 12,
    ai_explanation:
      "Memecoin attention and volume are elevated, but the narrative is crowded. The engine treats this as high-risk speculation unless liquidity, slippage, and leverage checks are favorable.",
    created_at: now
  },
  {
    id: "nar-stable-013",
    narrative_name: "Stablecoins",
    narrative_category: "Liquidity base",
    top_assets: ["USDT", "USDC", "DAI"],
    rising_assets: ["PYUSD"],
    weakening_assets: ["FRAX"],
    narrative_momentum_score: 55,
    capital_rotation_score: 60,
    social_attention_score: 34,
    news_velocity_score: 52,
    volume_expansion_score: 61,
    relative_strength_score: 50,
    money_flow_confirmation: "Stablecoin market cap and exchange liquidity are improving, supporting broader risk-on conditions.",
    risk_level: "low",
    state: "Dormant",
    rank: 13,
    ai_explanation:
      "Stablecoin growth supports market liquidity but is not a directional narrative by itself. It feeds the Market Regime Engine as a liquidity condition.",
    created_at: now
  },
  {
    id: "nar-privacy-014",
    narrative_name: "Privacy Coins",
    narrative_category: "Privacy",
    top_assets: ["XMR", "ZEC", "SCRT"],
    rising_assets: ["ROSE"],
    weakening_assets: ["DASH"],
    narrative_momentum_score: 38,
    capital_rotation_score: 34,
    social_attention_score: 40,
    news_velocity_score: 45,
    volume_expansion_score: 33,
    relative_strength_score: 36,
    money_flow_confirmation: "Regulatory friction and weak volume reduce confirmation.",
    risk_level: "high",
    state: "Exhausted",
    rank: 14,
    ai_explanation:
      "Privacy coins show weak relative strength and elevated regulatory sensitivity. The engine classifies the narrative as exhausted until volume and flow recover.",
    created_at: now
  }
];

export const relativeStrength: RelativeStrength[] = [
  {
    asset_symbol: "SOL",
    vs_btc: 81,
    vs_eth: 78,
    vs_sector_peers: 84,
    vs_market_average: 88,
    rank: 1,
    summary: "SOL ranks ahead of BTC, ETH, sector peers, and the broad market average in the current scan."
  },
  {
    asset_symbol: "ETH",
    vs_btc: 68,
    vs_eth: 50,
    vs_sector_peers: 72,
    vs_market_average: 76,
    rank: 2,
    summary: "ETH relative strength is improving, especially versus the broader market."
  },
  {
    asset_symbol: "LINK",
    vs_btc: 64,
    vs_eth: 61,
    vs_sector_peers: 73,
    vs_market_average: 71,
    rank: 3,
    summary: "LINK is outperforming infrastructure peers but still needs volume confirmation."
  },
  {
    asset_symbol: "AAVE",
    vs_btc: 58,
    vs_eth: 55,
    vs_sector_peers: 69,
    vs_market_average: 66,
    rank: 4,
    summary: "AAVE has improving sector-relative behavior with a stronger undervaluation case than momentum profile."
  }
];

export const liquidityStability: LiquidityStability[] = [
  {
    asset_symbol: "BTC",
    order_book_depth_score: 96,
    spread_consistency_score: 94,
    liquidity_withdrawal_risk: 14,
    weekend_deterioration_risk: 18,
    liquidity_stability_score: 92,
    summary: "BTC liquidity remains stable across sessions, with low spread variability."
  },
  {
    asset_symbol: "ETH",
    order_book_depth_score: 91,
    spread_consistency_score: 90,
    liquidity_withdrawal_risk: 21,
    weekend_deterioration_risk: 24,
    liquidity_stability_score: 86,
    summary: "ETH liquidity is institutional-grade, though weekend depth can deteriorate modestly."
  },
  {
    asset_symbol: "SOL",
    order_book_depth_score: 86,
    spread_consistency_score: 82,
    liquidity_withdrawal_risk: 29,
    weekend_deterioration_risk: 34,
    liquidity_stability_score: 79,
    summary: "SOL liquidity is healthy but requires spread monitoring during volatility expansion."
  },
  {
    asset_symbol: "TIA",
    order_book_depth_score: 54,
    spread_consistency_score: 49,
    liquidity_withdrawal_risk: 72,
    weekend_deterioration_risk: 76,
    liquidity_stability_score: 44,
    summary: "TIA liquidity can deteriorate quickly during risk events; execution quality is constrained."
  }
];

export const executionQuality: ExecutionQuality[] = [
  {
    asset_symbol: "BTC",
    liquidity_score: 94,
    spread_score: 92,
    slippage_score: 90,
    fee_score: 86,
    volatility_score: 72,
    execution_score: 89,
    tradeability_grade: tradeabilityGrade(89),
    summary: "Execution quality is high due to deep order books, consistent spreads, and low slippage risk."
  },
  {
    asset_symbol: "ETH",
    liquidity_score: 91,
    spread_score: 88,
    slippage_score: 86,
    fee_score: 78,
    volatility_score: 74,
    execution_score: 84,
    tradeability_grade: tradeabilityGrade(84),
    summary: "ETH has strong tradeability with manageable fee and volatility impact."
  },
  {
    asset_symbol: "SOL",
    liquidity_score: 86,
    spread_score: 79,
    slippage_score: 78,
    fee_score: 82,
    volatility_score: 64,
    execution_score: 78,
    tradeability_grade: tradeabilityGrade(78),
    summary: "SOL remains tradable, but volatility and spread expansion reduce the grade."
  },
  {
    asset_symbol: "TIA",
    liquidity_score: 58,
    spread_score: 47,
    slippage_score: 43,
    fee_score: 70,
    volatility_score: 28,
    execution_score: 49,
    tradeability_grade: tradeabilityGrade(49),
    summary: "Avoid low-quality execution windows while liquidity and volatility remain unstable."
  }
];

export const portfolioExposure: PortfolioExposure = {
  btc_beta: 38,
  eth_beta: 34,
  solana_beta: 46,
  ai_beta: 42,
  altcoin_beta: 71,
  concentration_warning:
    "Current watchlist has elevated altcoin and Solana ecosystem beta; several setups may behave like the same trade under stress."
};

export const tailRiskEvents: TailRisk[] = [
  {
    id: "tail-stablecoin-001",
    risk_type: "stablecoin depeg",
    tail_risk_score: 36,
    summary: "Stablecoin market depth is healthy; depeg monitoring remains active but below stress threshold.",
    created_at: now
  },
  {
    id: "tail-reg-002",
    risk_type: "regulatory shock",
    tail_risk_score: 58,
    summary: "Regulatory headline risk is moderate due to active ETF, exchange, and enforcement news flow.",
    created_at: now
  },
  {
    id: "tail-hack-003",
    risk_type: "major hack",
    tail_risk_score: 42,
    summary: "Exploit monitoring is normal, with no high-confidence system-wide hack signal in the current scan.",
    created_at: now
  }
];

export const leverageRisk: LeverageRisk[] = [
  {
    asset_symbol: "SOL",
    open_interest_score: 72,
    crowded_positioning_score: 64,
    funding_extreme_score: 58,
    liquidation_cluster_score: 69,
    squeeze_probability: 66,
    summary: "High squeeze probability watch: open interest is elevated while funding remains manageable."
  },
  {
    asset_symbol: "ETH",
    open_interest_score: 63,
    crowded_positioning_score: 52,
    funding_extreme_score: 49,
    liquidation_cluster_score: 57,
    squeeze_probability: 55,
    summary: "Leverage risk is moderate; ETF catalyst confirmation should be checked against derivatives crowding."
  },
  {
    asset_symbol: "TIA",
    open_interest_score: 78,
    crowded_positioning_score: 76,
    funding_extreme_score: 71,
    liquidation_cluster_score: 82,
    squeeze_probability: 81,
    summary: "High squeeze probability and liquidation cluster risk are active during the unlock watch window."
  }
];

export const timeframeAlignment: TimeframeAlignment[] = [
  {
    asset_symbol: "SOL",
    m5: "bullish",
    m15: "bullish",
    h1: "bullish",
    h4: "bullish",
    daily: "neutral",
    alignment_score: 84,
    summary: "SOL has strong multi-timeframe agreement, with daily trend still requiring confirmation."
  },
  {
    asset_symbol: "ETH",
    m5: "neutral",
    m15: "bullish",
    h1: "bullish",
    h4: "neutral",
    daily: "bullish",
    alignment_score: 72,
    summary: "ETH alignment is constructive but not fully synchronized across intraday and 4h windows."
  },
  {
    asset_symbol: "TIA",
    m5: "bearish",
    m15: "bearish",
    h1: "bearish",
    h4: "neutral",
    daily: "bearish",
    alignment_score: 28,
    summary: "TIA alignment supports risk monitoring rather than opportunity escalation."
  }
];

export const momentumExhaustion: MomentumExhaustion[] = [
  {
    asset_symbol: "SOL",
    buying_climax_score: 46,
    volume_divergence_score: 38,
    weakening_trend_score: 34,
    exhaustion_score: 39,
    summary: "Momentum is not yet exhausted, but volatility expansion requires entry discipline."
  },
  {
    asset_symbol: "INJ",
    buying_climax_score: 72,
    volume_divergence_score: 68,
    weakening_trend_score: 61,
    exhaustion_score: 67,
    summary: "Momentum exhaustion risk is elevated after a strong advance; late entries should be filtered."
  },
  {
    asset_symbol: "TIA",
    buying_climax_score: 31,
    volume_divergence_score: 74,
    weakening_trend_score: 79,
    exhaustion_score: 71,
    summary: "Downside trend weakness and volume divergence keep the risk filter active."
  }
];

export const smartEntryLadders: SmartEntryLadder[] = [
  {
    asset_symbol: "SOL",
    entries: [
      {
        label: "Entry A",
        zone: "$181.40-$183.20",
        probability: 72,
        condition: "Liquidity score remains above 78 and 15m trend holds."
      },
      {
        label: "Entry B",
        zone: "$176.80-$179.20",
        probability: 64,
        condition: "Controlled pullback with volume above baseline."
      },
      {
        label: "Entry C",
        zone: "$188.20-$191.00",
        probability: 54,
        condition: "Breakout retest with spread consistency intact."
      }
    ]
  },
  {
    asset_symbol: "ETH",
    entries: [
      {
        label: "Entry A",
        zone: "$3,760-$3,810",
        probability: 69,
        condition: "ETH/BTC relative strength remains positive."
      },
      {
        label: "Entry B",
        zone: "$3,690-$3,735",
        probability: 61,
        condition: "ETF flow catalyst remains constructive after pullback."
      },
      {
        label: "Entry C",
        zone: "$3,880-$3,930",
        probability: 51,
        condition: "Momentum confirmation without leverage crowding."
      }
    ]
  }
];

export const expectancyMetrics: ExpectancyMetric[] = [
  {
    signal_type: "Deviation alert",
    sample_size: 248,
    win_rate: 64,
    average_win: 7.8,
    average_loss: -3.9,
    risk_reward: 2.0,
    expectancy: 3.6,
    false_positive_rate: 22,
    average_drawdown: -3.1,
    median_time_to_peak: "4h 20m",
    best_horizon: "24h"
  },
  {
    signal_type: "Undervaluation alert",
    sample_size: 164,
    win_rate: 58,
    average_win: 11.2,
    average_loss: -5.4,
    risk_reward: 2.1,
    expectancy: 4.2,
    false_positive_rate: 20,
    average_drawdown: -4.6,
    median_time_to_peak: "3d 8h",
    best_horizon: "3-7 day"
  },
  {
    signal_type: "News catalyst",
    sample_size: 301,
    win_rate: 55,
    average_win: 6.4,
    average_loss: -4.1,
    risk_reward: 1.6,
    expectancy: 1.7,
    false_positive_rate: 27,
    average_drawdown: -3.8,
    median_time_to_peak: "9h 10m",
    best_horizon: "24h"
  },
  {
    signal_type: "Risk spike",
    sample_size: 137,
    win_rate: 71,
    average_win: 4.8,
    average_loss: -2.2,
    risk_reward: 2.2,
    expectancy: 2.8,
    false_positive_rate: 16,
    average_drawdown: -1.9,
    median_time_to_peak: "1h 35m",
    best_horizon: "intraday"
  }
];

export const expectancyByHorizon: ExpectancyByHorizon[] = [
  {
    signal_type: "Deviation alert",
    horizon: "1h",
    sample_size: 248,
    win_rate: 52,
    average_win: 2.3,
    average_loss: -1.9,
    expectancy: 0.3,
    false_positive_rate: 28
  },
  {
    signal_type: "Deviation alert",
    horizon: "4h",
    sample_size: 248,
    win_rate: 61,
    average_win: 5.1,
    average_loss: -2.8,
    expectancy: 2.0,
    false_positive_rate: 23
  },
  {
    signal_type: "Deviation alert",
    horizon: "24h",
    sample_size: 248,
    win_rate: 64,
    average_win: 7.8,
    average_loss: -3.9,
    expectancy: 3.6,
    false_positive_rate: 22
  },
  {
    signal_type: "Undervaluation alert",
    horizon: "24h",
    sample_size: 164,
    win_rate: 49,
    average_win: 4.2,
    average_loss: -3.4,
    expectancy: 0.4,
    false_positive_rate: 31
  },
  {
    signal_type: "Undervaluation alert",
    horizon: "3-7 day",
    sample_size: 164,
    win_rate: 58,
    average_win: 11.2,
    average_loss: -5.4,
    expectancy: 4.2,
    false_positive_rate: 20
  },
  {
    signal_type: "News catalyst",
    horizon: "4h",
    sample_size: 301,
    win_rate: 53,
    average_win: 3.9,
    average_loss: -2.7,
    expectancy: 0.8,
    false_positive_rate: 29
  },
  {
    signal_type: "News catalyst",
    horizon: "24h",
    sample_size: 301,
    win_rate: 55,
    average_win: 6.4,
    average_loss: -4.1,
    expectancy: 1.7,
    false_positive_rate: 27
  },
  {
    signal_type: "Risk spike",
    horizon: "1h",
    sample_size: 137,
    win_rate: 71,
    average_win: 4.8,
    average_loss: -2.2,
    expectancy: 2.8,
    false_positive_rate: 16
  }
];

export const signalOutcomeAudits: SignalOutcomeAudit[] = [
  {
    id: "audit-sol-001",
    signal_id: "sig-sol-rotation-001",
    asset_symbol: "SOL",
    signal_type: "Deviation alert",
    signal_price: 174.6,
    price_1h: 177.1,
    price_4h: 182.9,
    price_24h: 186.2,
    max_upside_percent: 7.1,
    max_drawdown_percent: -1.8,
    invalidation_hit: false,
    result: "win",
    primary_factor: "Money-flow confirmation",
    attribution_summary: "Spot volume and ecosystem DEX flow confirmed the deviation before leverage became crowded.",
    learned_adjustment: "Keep SOL-style deviation signals ranked when volume expansion and liquidity stability agree.",
    created_at: now
  },
  {
    id: "audit-aave-002",
    signal_id: "sig-aave-undervalue-002",
    asset_symbol: "AAVE",
    signal_type: "Undervaluation alert",
    signal_price: 286.4,
    price_1h: 287.2,
    price_4h: 291.8,
    price_24h: 312.9,
    max_upside_percent: 9.7,
    max_drawdown_percent: -2.6,
    invalidation_hit: false,
    result: "win",
    primary_factor: "Catalyst confirmation",
    attribution_summary: "Potential undervaluation worked best after governance catalyst and TVL trend confirmed the setup.",
    learned_adjustment: "Increase undervaluation weight when protocol usage, catalyst strength, and risk score all improve together.",
    created_at: now
  },
  {
    id: "audit-tia-003",
    signal_id: "sig-tia-risk-004",
    asset_symbol: "TIA",
    signal_type: "Risk spike",
    signal_price: 6.92,
    price_1h: 6.71,
    price_4h: 6.36,
    price_24h: 6.58,
    max_upside_percent: 1.4,
    max_drawdown_percent: -8.1,
    invalidation_hit: true,
    result: "win",
    primary_factor: "Execution quality",
    attribution_summary: "The risk spike correctly downgraded tradeability before liquidity deterioration accelerated.",
    learned_adjustment: "Keep liquidity-withdrawal penalty aggressive when leverage risk and spread instability rise together.",
    created_at: now
  },
  {
    id: "audit-link-004",
    signal_id: "sig-link-breakout-005",
    asset_symbol: "LINK",
    signal_type: "Breakout watch",
    signal_price: 20.84,
    price_1h: 20.96,
    price_4h: 20.72,
    price_24h: 21.32,
    max_upside_percent: 3.6,
    max_drawdown_percent: -2.4,
    invalidation_hit: false,
    result: "neutral",
    primary_factor: "Relative strength persistence",
    attribution_summary: "Relative strength held, but volume expansion was not strong enough to classify the outcome as decisive.",
    learned_adjustment: "Require stronger sector-wide confirmation before upgrading infrastructure breakouts.",
    created_at: now
  },
  {
    id: "audit-eth-005",
    signal_id: "sig-eth-flow-003",
    asset_symbol: "ETH",
    signal_type: "News catalyst",
    signal_price: 3714.2,
    price_1h: 3720.8,
    price_4h: 3688.5,
    price_24h: 3825.4,
    max_upside_percent: 4.1,
    max_drawdown_percent: -1.9,
    invalidation_hit: false,
    result: "win",
    primary_factor: "Catalyst confirmation",
    attribution_summary: "ETF-related news had stronger follow-through because exchange outflows and liquidity quality confirmed the catalyst.",
    learned_adjustment: "Keep news catalysts conservative until money-flow confirmation arrives.",
    created_at: now
  }
];

export const signalAttribution: SignalAttribution[] = [
  {
    factor: "Money-flow confirmation",
    predictive_weight: 24,
    sample_size: 318,
    last_30d_accuracy: 69,
    direction: "positive",
    win_explanation: "Winning signals often had stablecoin expansion and no exchange inflow spike.",
    loss_explanation: "Losing signals frequently lacked follow-through from spot volume.",
    recommended_action: "Require spot volume confirmation before promoting medium-liquidity opportunities."
  },
  {
    factor: "Relative strength persistence",
    predictive_weight: 21,
    sample_size: 276,
    last_30d_accuracy: 66,
    direction: "positive",
    win_explanation: "Signals improved when assets stayed strong versus BTC and sector peers.",
    loss_explanation: "False positives often faded when peer-relative strength reversed.",
    recommended_action: "Keep peer-relative strength above 70 for top-ranked continuation setups."
  },
  {
    factor: "Execution quality",
    predictive_weight: 18,
    sample_size: 242,
    last_30d_accuracy: 63,
    direction: "mixed",
    win_explanation: "Better spread consistency reduced slippage and improved realized outcomes.",
    loss_explanation: "Weak order book depth amplified drawdowns during volatility shocks.",
    recommended_action: "Downgrade signals when spread stability drops for two consecutive scan windows."
  },
  {
    factor: "Catalyst confirmation",
    predictive_weight: 15,
    sample_size: 189,
    last_30d_accuracy: 58,
    direction: "mixed",
    win_explanation: "Catalysts worked best when RSS classification was confirmed by on-chain or volume data.",
    loss_explanation: "Headline-only catalysts decayed faster without liquidity confirmation.",
    recommended_action: "Separate headline velocity from confirmed market response in institutional ranking."
  }
];

export const calibrationEvents: CalibrationEvent[] = [
  {
    id: "cal-001",
    model_area: "News catalyst weighting",
    adjustment: "Reduced weight on headline-only news catalyst signals",
    before: 15,
    after: 11,
    reason: "Backtest attribution showed weaker expectancy without money-flow confirmation.",
    created_at: now
  },
  {
    id: "cal-002",
    model_area: "Execution quality penalty",
    adjustment: "Increased execution score penalty for unstable spreads",
    before: 8,
    after: 11,
    reason: "Signal outcomes degraded when liquidity vanished during high-volatility windows.",
    created_at: now
  },
  {
    id: "cal-003",
    model_area: "Relative strength threshold",
    adjustment: "Raised relative-strength threshold for highest-ranked setups",
    before: 68,
    after: 74,
    reason: "Institutional score accuracy improved when BTC and peer-relative strength agreed.",
    created_at: now
  }
];

export const calibrationRules: CalibrationRule[] = [
  {
    id: "rule-flow-confirm-001",
    rule_name: "Promote money-flow-confirmed opportunities",
    model_area: "Institutional Signal Rank™",
    current_weight: 20,
    proposed_weight: 23,
    status: "approved",
    evidence: "Signals with stablecoin expansion and low exchange inflows improved 30-day accuracy by 9 percentage points.",
    expected_effect: "Improve high-conviction ranking quality while reducing headline-only promotions.",
    guardrail: "Do not apply when risk score exceeds 65 or tradeability grade falls below B.",
    created_at: now
  },
  {
    id: "rule-news-throttle-002",
    rule_name: "Throttle headline-only catalyst signals",
    model_area: "News Intelligence Engine™",
    current_weight: 15,
    proposed_weight: 11,
    status: "applied",
    evidence: "News-only catalyst precision lagged flow-confirmed catalysts by 13 percentage points.",
    expected_effect: "Reduce false positives from fast-moving headlines that lack market confirmation.",
    guardrail: "Restore weight when volume expansion, exchange outflows, and relative strength all confirm.",
    created_at: now
  },
  {
    id: "rule-liquidity-weekend-003",
    rule_name: "Increase weekend liquidity penalty",
    model_area: "Execution Quality Score™",
    current_weight: 11,
    proposed_weight: 14,
    status: "monitoring",
    evidence: "Weekend scans showed 2.4% higher drawdown when spread stability weakened.",
    expected_effect: "Lower visibility for setups where execution quality can deteriorate quickly.",
    guardrail: "Only apply during weekend sessions or when liquidity withdrawal risk exceeds 60.",
    created_at: now
  },
  {
    id: "rule-undervalue-confirm-004",
    rule_name: "Reward undervaluation with catalyst confirmation",
    model_area: "Undervaluation Scanner™",
    current_weight: 15,
    proposed_weight: 17,
    status: "approved",
    evidence: "Potential undervaluation signals with confirmed catalysts had the strongest 3-7 day expectancy.",
    expected_effect: "Improve ranking for assets where usage, valuation, and catalyst timing align.",
    guardrail: "Do not promote if tail risk is above 60 or liquidity score is below 65.",
    created_at: now
  }
];

export const modelEvaluations: ModelEvaluation[] = [
  {
    id: "eval-inst-rank-001",
    model_name: "Institutional Signal Rank™",
    signal_family: "Institutional Rank",
    precision: 68,
    recall: 57,
    false_positive_rate: 18,
    calibration_error: 6,
    sample_size: 612,
    lookback_window: "90 days",
    current_weight: 100,
    recommended_weight: 100,
    recommendation: "Keep rank formula stable while increasing liquidity instability penalty during weekend sessions.",
    last_evaluated_at: now
  },
  {
    id: "eval-dev-001",
    model_name: "Deviation Scanner™",
    signal_family: "Deviation alert",
    precision: 64,
    recall: 61,
    false_positive_rate: 22,
    calibration_error: 8,
    sample_size: 248,
    lookback_window: "60 days",
    current_weight: 15,
    recommended_weight: 14,
    recommendation: "Slightly reduce weight when volume spike is not supported by relative strength.",
    last_evaluated_at: now
  },
  {
    id: "eval-under-001",
    model_name: "Undervaluation Scanner™",
    signal_family: "Undervaluation alert",
    precision: 59,
    recall: 49,
    false_positive_rate: 20,
    calibration_error: 5,
    sample_size: 164,
    lookback_window: "120 days",
    current_weight: 15,
    recommended_weight: 17,
    recommendation: "Increase weight when potential undervaluation aligns with catalyst strength and money flow.",
    last_evaluated_at: now
  },
  {
    id: "eval-news-001",
    model_name: "News Intelligence Engine™",
    signal_family: "News catalyst",
    precision: 55,
    recall: 52,
    false_positive_rate: 27,
    calibration_error: 11,
    sample_size: 301,
    lookback_window: "45 days",
    current_weight: 15,
    recommended_weight: 11,
    recommendation: "Require corroboration from volume expansion or exchange outflows before elevating news-only catalysts.",
    last_evaluated_at: now
  },
  {
    id: "eval-cio-001",
    model_name: "AI Chief Investment Officer™",
    signal_family: "CIO Brief",
    precision: 71,
    recall: 54,
    false_positive_rate: 14,
    calibration_error: 4,
    sample_size: 93,
    lookback_window: "30 briefs",
    current_weight: 100,
    recommended_weight: 100,
    recommendation: "Keep brief generation conservative and emphasize disagreements between market regime, leverage, and narratives.",
    last_evaluated_at: now
  }
];

export const ingestionPipelines: IngestionPipeline[] = [
  {
    id: "ingest-market-001",
    name: "Top Market Coins",
    category: "market",
    primary_provider: "CoinGecko",
    fallback_provider: "CoinMarketCap",
    cadence_seconds: 60,
    freshness_sla_seconds: 120,
    last_success_at: now,
    last_attempt_at: now,
    latency_ms: 184,
    status: "fresh",
    records_ingested: 50,
    error_rate: 0.6,
    source_attribution: ["CoinGecko markets endpoint", "CoinMarketCap fallback"],
    notes: "Market data is inside freshness SLA with fallback provider ready."
  },
  {
    id: "ingest-news-002",
    name: "RSS News Mesh",
    category: "news",
    primary_provider: "CoinDesk, Cointelegraph, Decrypt RSS",
    fallback_provider: "Exchange and project blog priority feeds",
    cadence_seconds: 300,
    freshness_sla_seconds: 900,
    last_success_at: now,
    last_attempt_at: now,
    latency_ms: 508,
    status: "delayed",
    records_ingested: 5,
    error_rate: 2.1,
    source_attribution: ["RSS ingestion", "OpenAI classification fallback"],
    notes: "One RSS source cluster is slow; delayed-data labels remain active."
  },
  {
    id: "ingest-defillama-003",
    name: "On-Chain Flow Snapshot",
    category: "on-chain",
    primary_provider: "DefiLlama",
    fallback_provider: "Last verified TVL and stablecoin snapshot",
    cadence_seconds: 600,
    freshness_sla_seconds: 1200,
    last_success_at: now,
    last_attempt_at: now,
    latency_ms: 142,
    status: "fresh",
    records_ingested: 38,
    error_rate: 0.4,
    source_attribution: ["DefiLlama TVL", "DefiLlama stablecoins", "DefiLlama DEX volume"],
    notes: "TVL, DEX volume, and stablecoin trend data are current."
  },
  {
    id: "ingest-ai-004",
    name: "AI Classification Queue",
    category: "ai",
    primary_provider: "OpenAI",
    fallback_provider: "Deterministic rule classifier",
    cadence_seconds: 300,
    freshness_sla_seconds: 900,
    last_success_at: now,
    last_attempt_at: now,
    latency_ms: 0,
    status: "mock",
    records_ingested: 5,
    error_rate: 0,
    source_attribution: ["OpenAI API when configured", "Local deterministic classification fallback"],
    notes: "Mock classification mode remains active until OPENAI_API_KEY is configured."
  },
  {
    id: "ingest-billing-005",
    name: "Subscription Webhook Sync",
    category: "billing",
    primary_provider: "Stripe",
    fallback_provider: "Customer portal state refresh",
    cadence_seconds: 0,
    freshness_sla_seconds: 300,
    last_success_at: now,
    last_attempt_at: now,
    latency_ms: 196,
    status: "fresh",
    records_ingested: 12,
    error_rate: 0.2,
    source_attribution: ["Stripe signed webhooks", "Supabase subscriptions table"],
    notes: "Webhook signature verification is required before production subscription updates."
  },
  {
    id: "ingest-alerts-006",
    name: "Alert Trigger Evaluation",
    category: "alerts",
    primary_provider: "Serverless cron scan",
    fallback_provider: "Queued email retry",
    cadence_seconds: 300,
    freshness_sla_seconds: 600,
    last_success_at: now,
    last_attempt_at: now,
    latency_ms: 338,
    status: "fresh",
    records_ingested: 128,
    error_rate: 1.2,
    source_attribution: ["Opportunity scores", "Watchlist rules", "Risk Shield™"],
    notes: "Email-first alert evaluation is within SLA; SMS and push remain future channels."
  }
];

export const ingestionFreshnessMetrics: IngestionFreshnessMetric[] = [
  {
    id: "fresh-market-001",
    data_domain: "Market prices",
    latest_timestamp: now,
    age_seconds: 42,
    sla_seconds: 120,
    status: "fresh",
    stale_data_action: "Use live values and keep source attribution visible."
  },
  {
    id: "fresh-news-002",
    data_domain: "News events",
    latest_timestamp: now,
    age_seconds: 360,
    sla_seconds: 900,
    status: "delayed",
    stale_data_action: "Show data-delay label and require catalyst confirmation before ranking."
  },
  {
    id: "fresh-onchain-003",
    data_domain: "TVL and money flow",
    latest_timestamp: now,
    age_seconds: 120,
    sla_seconds: 1200,
    status: "fresh",
    stale_data_action: "Allow money-flow confirmation when provider health remains green."
  },
  {
    id: "fresh-ai-004",
    data_domain: "AI classification",
    latest_timestamp: now,
    age_seconds: 0,
    sla_seconds: 900,
    status: "mock",
    stale_data_action: "Use deterministic classifier and mark local mock mode."
  },
  {
    id: "fresh-alerts-005",
    data_domain: "Alert evaluation",
    latest_timestamp: now,
    age_seconds: 75,
    sla_seconds: 600,
    status: "fresh",
    stale_data_action: "Evaluate watchlist thresholds and queue email-first alerts."
  }
];

export const providerFailoverEvents: ProviderFailoverEvent[] = [
  {
    id: "failover-rss-001",
    provider_name: "RSS News Mesh",
    fallback_provider: "Exchange and project blog priority feeds",
    trigger: "Source cluster latency exceeded internal warning threshold.",
    status: "monitoring",
    impact: "News velocity remains usable, but catalyst confidence is capped until source speed normalizes.",
    created_at: now,
    resolved_at: null
  },
  {
    id: "failover-openai-002",
    provider_name: "OpenAI",
    fallback_provider: "Deterministic rule classifier",
    trigger: "OPENAI_API_KEY not configured in local environment.",
    status: "active",
    impact: "AI summaries use deterministic fallback and should be treated as development-mode output.",
    created_at: now,
    resolved_at: null
  },
  {
    id: "failover-market-003",
    provider_name: "CoinGecko",
    fallback_provider: "CoinMarketCap",
    trigger: "Simulated provider timeout drill.",
    status: "resolved",
    impact: "Market rows stayed available through fallback, with data-delay labeling available if needed.",
    created_at: now,
    resolved_at: now
  }
];

export const alertDeliveryChannels: AlertDeliveryChannel[] = [
  {
    id: "channel-email-001",
    channel: "email",
    status: "live",
    provider: "Transactional email provider",
    delivery_sla_seconds: 90,
    success_rate: 98.4,
    last_tested_at: now,
    notes: "Email-first delivery is production path for watchlist, risk, and opportunity alerts."
  },
  {
    id: "channel-sms-002",
    channel: "sms",
    status: "queued",
    provider: "SMS provider integration",
    delivery_sla_seconds: 45,
    success_rate: 0,
    last_tested_at: now,
    notes: "SMS contract exists in the data model but is gated until provider credentials are configured."
  },
  {
    id: "channel-push-003",
    channel: "push",
    status: "planned",
    provider: "Web push",
    delivery_sla_seconds: 30,
    success_rate: 0,
    last_tested_at: now,
    notes: "Push is reserved for mobile-first extreme-risk and watchlist events."
  },
  {
    id: "channel-discord-004",
    channel: "discord",
    status: "planned",
    provider: "Discord webhook",
    delivery_sla_seconds: 60,
    success_rate: 0,
    last_tested_at: now,
    notes: "Discord/Telegram remain team and trader-room channels after email delivery is stable."
  }
];

export const alertDeliveryEvents: AlertDeliveryEvent[] = [
  {
    id: "alert-event-001",
    user_segment: "Pro watchlist",
    channel: "email",
    asset_symbol: "SOL",
    trigger_type: "Opportunity score threshold",
    priority: "high",
    status: "sent",
    delivery_latency_seconds: 18,
    failure_reason: null,
    created_at: now
  },
  {
    id: "alert-event-002",
    user_segment: "Pro risk scanner",
    channel: "email",
    asset_symbol: "TIA",
    trigger_type: "Risk spike",
    priority: "extreme",
    status: "sent",
    delivery_latency_seconds: 12,
    failure_reason: null,
    created_at: now
  },
  {
    id: "alert-event-003",
    user_segment: "Institutional custom rules",
    channel: "sms",
    asset_symbol: "ETH",
    trigger_type: "News catalyst confirmation",
    priority: "medium",
    status: "queued",
    delivery_latency_seconds: 0,
    failure_reason: "SMS provider credentials not configured",
    created_at: now
  },
  {
    id: "alert-event-004",
    user_segment: "Free delayed digest",
    channel: "email",
    asset_symbol: "BTC",
    trigger_type: "Daily market brief",
    priority: "low",
    status: "suppressed",
    delivery_latency_seconds: 0,
    failure_reason: "Digest already sent inside cool-down window",
    created_at: now
  }
];

export const mobileAlertProfiles: MobileAlertProfile[] = [
  {
    id: "mobile-profile-001",
    profile_name: "Watchlist first",
    quiet_hours: "22:00-07:00",
    priority_filter: "high only",
    watchlist_first: true,
    digest_enabled: true,
    escalation_path: ["email", "push", "sms"]
  },
  {
    id: "mobile-profile-002",
    profile_name: "Extreme risk only",
    quiet_hours: "always respect",
    priority_filter: "extreme only",
    watchlist_first: true,
    digest_enabled: false,
    escalation_path: ["push", "sms", "email"]
  }
];

export const featureEntitlements: FeatureEntitlement[] = [
  {
    id: "entitlement-realtime-001",
    feature_key: "real_time_signals",
    feature_name: "Real-time signal feed",
    required_plan: "Pro",
    enforcement_point: "api",
    status: "enforced",
    fallback_behavior: "Free users receive delayed and limited signal rows."
  },
  {
    id: "entitlement-undervalue-002",
    feature_key: "undervaluation_scanner",
    feature_name: "Undervaluation Scanner™",
    required_plan: "Pro",
    enforcement_point: "server component",
    status: "enforced",
    fallback_behavior: "Show preview metrics and route upgrade CTA through pricing."
  },
  {
    id: "entitlement-api-003",
    feature_key: "api_access",
    feature_name: "Institutional API access",
    required_plan: "Institutional",
    enforcement_point: "api",
    status: "mock",
    fallback_behavior: "Return mock API quota until Stripe subscription state is configured."
  },
  {
    id: "entitlement-admin-004",
    feature_key: "admin_console",
    feature_name: "Admin operations console",
    required_plan: "Institutional",
    enforcement_point: "middleware",
    status: "enforced",
    fallback_behavior: "ADMIN_EMAILS controls admin access independently of plan."
  }
];

export const subscriptionGateChecks: SubscriptionGateCheck[] = [
  {
    id: "gate-signals-001",
    route: "/signals",
    required_plan: "Pro",
    server_verified: true,
    client_trust_allowed: false,
    last_checked_at: now,
    notes: "Signal feed can be rendered with delayed Free rows or real-time Pro rows."
  },
  {
    id: "gate-undervalued-002",
    route: "/undervalued",
    required_plan: "Pro",
    server_verified: true,
    client_trust_allowed: false,
    last_checked_at: now,
    notes: "Potential undervaluation scanner should never trust client-side plan state."
  },
  {
    id: "gate-api-003",
    route: "/api/institutional/score",
    required_plan: "Institutional",
    server_verified: true,
    client_trust_allowed: false,
    last_checked_at: now,
    notes: "Institutional API access requires service-role subscription read and rate-limit policy."
  }
];

export const externalConnectors: ExternalConnector[] = [
  {
    id: "connector-binance-001",
    provider_name: "Binance market data",
    connector_type: "exchange",
    status: "planned",
    coverage: ["spot volume", "order book depth", "funding rates"],
    freshness_seconds: 0,
    confidence_score: 0,
    fallback: "CoinGecko market data and mock execution-quality model"
  },
  {
    id: "connector-coinbase-002",
    provider_name: "Coinbase exchange data",
    connector_type: "exchange",
    status: "planned",
    coverage: ["spot liquidity", "listed assets", "USD volume"],
    freshness_seconds: 0,
    confidence_score: 0,
    fallback: "CoinGecko market data"
  },
  {
    id: "connector-defillama-003",
    provider_name: "DefiLlama",
    connector_type: "on-chain",
    status: "connected",
    coverage: ["TVL", "stablecoins", "DEX volume", "protocol revenue"],
    freshness_seconds: 120,
    confidence_score: 96,
    fallback: "Last verified TVL snapshot"
  },
  {
    id: "connector-security-004",
    provider_name: "Exploit intelligence feed",
    connector_type: "security",
    status: "mock",
    coverage: ["hack risk", "protocol incident notes", "security warnings"],
    freshness_seconds: 0,
    confidence_score: 52,
    fallback: "RSS security-risk classifier"
  }
];

export const sourceReliabilityScores: SourceReliabilityScore[] = [
  {
    id: "source-coingecko-001",
    source_name: "CoinGecko",
    source_type: "market",
    reliability_score: 97,
    accuracy_score: 94,
    latency_score: 91,
    manipulation_risk: 12,
    status: "trusted",
    notes: "Primary market data source with fallback cross-check."
  },
  {
    id: "source-rss-002",
    source_name: "RSS News Mesh",
    source_type: "news",
    reliability_score: 82,
    accuracy_score: 76,
    latency_score: 68,
    manipulation_risk: 34,
    status: "watch",
    notes: "Useful for velocity, but individual headlines require source confirmation."
  },
  {
    id: "source-social-003",
    source_name: "Social mentions",
    source_type: "social",
    reliability_score: 54,
    accuracy_score: 48,
    latency_score: 88,
    manipulation_risk: 72,
    status: "limited",
    notes: "Social attention is useful only as one factor beside volume and liquidity."
  },
  {
    id: "source-defillama-004",
    source_name: "DefiLlama",
    source_type: "on-chain",
    reliability_score: 96,
    accuracy_score: 93,
    latency_score: 86,
    manipulation_risk: 18,
    status: "trusted",
    notes: "Core source for TVL, stablecoins, and protocol activity."
  }
];

export const dataQualityIssues: DataQualityIssue[] = [
  {
    id: "dq-news-001",
    source_name: "RSS News Mesh",
    severity: "medium",
    issue_type: "stale",
    affected_system: "News Intelligence Engine™",
    mitigation: "Cap catalyst confidence and show delayed-data label until feeds normalize.",
    created_at: now
  },
  {
    id: "dq-social-002",
    source_name: "Social mentions",
    severity: "high",
    issue_type: "outlier",
    affected_system: "Narrative Momentum Engine™",
    mitigation: "Require volume expansion and relative strength confirmation before ranking social-driven narratives.",
    created_at: now
  },
  {
    id: "dq-market-003",
    source_name: "CoinGecko",
    severity: "low",
    issue_type: "conflict",
    affected_system: "Market Dashboard",
    mitigation: "Cross-check outlier market-cap rows against fallback provider before publishing.",
  created_at: now
  }
];

export const userPersonalizationProfiles: UserPersonalizationProfile[] = [
  {
    id: "profile-balanced-001",
    profile_name: "Balanced swing researcher",
    risk_tolerance: "medium",
    preferred_time_horizons: ["3-7 day", "swing"],
    preferred_assets: ["BTC", "ETH", "SOL", "LINK", "AAVE"],
    excluded_assets: ["low-liquidity microcaps"],
    minimum_liquidity_score: 70,
    maximum_correlation_score: 72
  },
  {
    id: "profile-risk-002",
    profile_name: "Risk-first watchlist",
    risk_tolerance: "low",
    preferred_time_horizons: ["24h", "3-7 day"],
    preferred_assets: ["BTC", "ETH"],
    excluded_assets: ["memecoins", "new listings"],
    minimum_liquidity_score: 85,
    maximum_correlation_score: 60
  }
];

export const personalizedSignalRecommendations: PersonalizedSignalRecommendation[] = [
  {
    id: "personal-sol-001",
    profile_id: "profile-balanced-001",
    asset_symbol: "SOL",
    signal_id: "sig-sol-rotation-001",
    personalization_score: 82,
    reason: "Matches preferred horizon, liquidity threshold, and narrative rotation tolerance.",
    caution: "Correlation to altcoin beta remains elevated, so exposure control still matters."
  },
  {
    id: "personal-eth-002",
    profile_id: "profile-risk-002",
    asset_symbol: "ETH",
    signal_id: "sig-eth-flow-003",
    personalization_score: 77,
    reason: "High liquidity, lower relative risk, and catalyst confirmation match risk-first preferences.",
    caution: "ETF headline volatility can still distort short-horizon signals."
  }
];

export const portfolioRiskSimulations: PortfolioRiskSimulation[] = [
  {
    id: "sim-alt-beta-001",
    scenario_name: "Altcoin beta cluster stress",
    portfolio_beta: 1.42,
    max_drawdown_estimate: -12.8,
    correlation_cluster: "SOL, LINK, ARB, OP",
    concentration_score: 76,
    stress_result: "Multiple setups behave like one high-beta trade during risk-off shocks.",
    suggested_adjustment: "Reduce overlapping altcoin exposure or require stronger execution grades."
  },
  {
    id: "sim-stable-defense-002",
    scenario_name: "Stablecoin defense regime",
    portfolio_beta: 0.82,
    max_drawdown_estimate: -5.4,
    correlation_cluster: "BTC, ETH, stablecoin-heavy allocation",
    concentration_score: 42,
    stress_result: "Drawdown estimate improves when risk scanner suppresses crowded alt signals.",
    suggested_adjustment: "Favor higher-liquidity watch zones until money-flow confirmation returns."
  }
];

export const historicalBacktestRuns: HistoricalBacktestRun[] = [
  {
    id: "backtest-dev-001",
    strategy_name: "Deviation plus liquidity confirmation",
    data_window: "2025-01-01 to 2026-06-20",
    signal_count: 418,
    win_rate: 63,
    average_return: 3.8,
    max_drawdown: -9.4,
    expectancy: 2.9,
    false_positive_rate: 21,
    notes: "Best results came from volume deviation plus stable spread confirmation."
  },
  {
    id: "backtest-under-002",
    strategy_name: "Potential undervaluation plus catalyst",
    data_window: "2025-01-01 to 2026-06-20",
    signal_count: 164,
    win_rate: 58,
    average_return: 4.2,
    max_drawdown: -11.1,
    expectancy: 4.2,
    false_positive_rate: 20,
    notes: "Works best over 3-7 day windows and weakens without catalyst confirmation."
  }
];

export const securityAuditControls: SecurityAuditControl[] = [
  {
    id: "sec-rls-001",
    control_name: "Supabase RLS coverage",
    category: "rls",
    status: "passing",
    severity: "high",
    evidence: "Migrations enable RLS and admin manage policies for user and operational tables.",
    owner: "Engineering"
  },
  {
    id: "sec-webhook-002",
    control_name: "Stripe webhook signature verification",
    category: "webhook",
    status: "passing",
    severity: "high",
    evidence: "Webhook route verifies STRIPE_WEBHOOK_SECRET before subscription updates.",
    owner: "Engineering"
  },
  {
    id: "sec-paid-003",
    control_name: "Server-side paid feature checks",
    category: "billing",
    status: "warning",
    severity: "medium",
    evidence: "Entitlement contracts exist; production must connect checks to live Stripe/Supabase subscription reads.",
    owner: "Product Engineering"
  }
];

export const observabilityMetrics: ObservabilityMetric[] = [
  {
    id: "obs-api-latency-001",
    metric_name: "API p95 latency",
    service: "Serverless API",
    current_value: 612,
    unit: "ms",
    threshold: 900,
    status: "healthy",
    notes: "Inside target for terminal API reads."
  },
  {
    id: "obs-alert-success-002",
    metric_name: "Alert success rate",
    service: "Alert delivery",
    current_value: 98.4,
    unit: "%",
    threshold: 97,
    status: "healthy",
    notes: "Email delivery is inside target."
  },
  {
    id: "obs-ai-cost-003",
    metric_name: "AI classification cost",
    service: "OpenAI",
    current_value: 0,
    unit: "usd",
    threshold: 250,
    status: "healthy",
    notes: "Mock mode active until provider key is configured."
  }
];

export const dataProviderHealth: DataProviderHealth[] = [
  {
    id: "provider-coingecko-primary",
    provider_name: "CoinGecko",
    category: "market",
    primary: true,
    status: "healthy",
    latency_ms: 184,
    freshness_seconds: 42,
    reliability_score: 97,
    fallback_provider: "CoinMarketCap",
    last_success_at: now,
    notes: "Primary market data feed is fresh and inside latency budget."
  },
  {
    id: "provider-cmc-fallback",
    provider_name: "CoinMarketCap",
    category: "market",
    primary: false,
    status: "fallback",
    latency_ms: 231,
    freshness_seconds: 58,
    reliability_score: 94,
    fallback_provider: "Cached market snapshot",
    last_success_at: now,
    notes: "Standing by for provider failover and cross-feed sanity checks."
  },
  {
    id: "provider-defillama",
    provider_name: "DefiLlama",
    category: "on-chain",
    primary: true,
    status: "healthy",
    latency_ms: 142,
    freshness_seconds: 120,
    reliability_score: 96,
    fallback_provider: "Last verified TVL snapshot",
    last_success_at: now,
    notes: "TVL, DEX volume, and protocol revenue reads are available."
  },
  {
    id: "provider-rss",
    provider_name: "RSS News Mesh",
    category: "news",
    primary: true,
    status: "degraded",
    latency_ms: 508,
    freshness_seconds: 360,
    reliability_score: 88,
    fallback_provider: "Exchange and project blog priority feeds",
    last_success_at: now,
    notes: "One source cluster is slow, but source attribution remains available."
  },
  {
    id: "provider-openai",
    provider_name: "OpenAI",
    category: "ai",
    primary: true,
    status: "mock",
    latency_ms: 0,
    freshness_seconds: 0,
    reliability_score: 100,
    fallback_provider: "Deterministic scoring fallback",
    last_success_at: now,
    notes: "Local mock mode is active until OPENAI_API_KEY is provided."
  },
  {
    id: "provider-stripe",
    provider_name: "Stripe",
    category: "payments",
    primary: true,
    status: "healthy",
    latency_ms: 196,
    freshness_seconds: 75,
    reliability_score: 98,
    fallback_provider: "Portal-only subscription state refresh",
    last_success_at: now,
    notes: "Webhook signature verification is configured through environment variables."
  }
];

export const complianceControls: ComplianceControl[] = [
  {
    id: "control-copy-001",
    control_name: "Prohibited signal language scan",
    category: "legal copy",
    status: "passing",
    severity: "high",
    owner: "Compliance",
    evidence: "Visible product copy uses research, watch zone, risk level, and decision-support wording.",
    last_reviewed_at: now,
    next_review_due: "2026-06-27T23:45:00.000Z"
  },
  {
    id: "control-advice-002",
    control_name: "Signal disclaimer placement",
    category: "risk disclosure",
    status: "passing",
    severity: "high",
    owner: "Product",
    evidence: "Every signal detail surface includes data-delay and not-financial-advice disclaimers.",
    last_reviewed_at: now,
    next_review_due: "2026-06-27T23:45:00.000Z"
  },
  {
    id: "control-subscription-003",
    control_name: "Server-side subscription enforcement",
    category: "subscription",
    status: "needs review",
    severity: "medium",
    owner: "Engineering",
    evidence: "Protected-route middleware exists; paid feature checks should be backed by service-role subscription reads.",
    last_reviewed_at: now,
    next_review_due: "2026-06-24T23:45:00.000Z"
  },
  {
    id: "control-data-004",
    control_name: "Market data source attribution",
    category: "data rights",
    status: "passing",
    severity: "medium",
    owner: "Data Ops",
    evidence: "Market, news, narrative, and signal responses expose source attribution and timestamps.",
    last_reviewed_at: now,
    next_review_due: "2026-06-30T23:45:00.000Z"
  },
  {
    id: "control-security-005",
    control_name: "Secret isolation and webhook verification",
    category: "security",
    status: "passing",
    severity: "high",
    owner: "Security",
    evidence: "Provider keys are server-only and Stripe webhooks require signature verification.",
    last_reviewed_at: now,
    next_review_due: "2026-06-27T23:45:00.000Z"
  }
];

export const resilienceScenarios: ResilienceScenario[] = [
  {
    id: "resilience-market-failover-001",
    scenario_name: "Market data provider failover",
    layer: "data",
    status: "passed",
    p95_latency_ms: 612,
    error_rate: 0.7,
    recovery_time_seconds: 18,
    tested_load: "50k market rows/hour",
    failure_mode: "Primary market feed timeout",
    recovery_plan: "Switch to fallback provider, mark data delayed, and keep prior snapshot for comparison.",
    last_tested_at: now
  },
  {
    id: "resilience-news-sanitize-002",
    scenario_name: "Malformed RSS and hostile HTML",
    layer: "ai",
    status: "passed",
    p95_latency_ms: 884,
    error_rate: 1.1,
    recovery_time_seconds: 9,
    tested_load: "3k news items/hour",
    failure_mode: "Untrusted source returns malformed markup",
    recovery_plan: "Sanitize content, drop unsafe fields, and keep source marked for review.",
    last_tested_at: now
  },
  {
    id: "resilience-alert-spike-003",
    scenario_name: "Alert delivery burst",
    layer: "alerts",
    status: "warning",
    p95_latency_ms: 1240,
    error_rate: 2.4,
    recovery_time_seconds: 43,
    tested_load: "18k alert evaluations/hour",
    failure_mode: "Multiple watchlist assets trigger during market spike",
    recovery_plan: "Queue email first, batch duplicate notifications, and prioritize extreme risk alerts.",
    last_tested_at: now
  },
  {
    id: "resilience-cron-004",
    scenario_name: "Cron scan retries",
    layer: "cron",
    status: "passed",
    p95_latency_ms: 730,
    error_rate: 0.4,
    recovery_time_seconds: 21,
    tested_load: "5-minute scan cadence",
    failure_mode: "One scan fails during provider degradation",
    recovery_plan: "Log health event, retry with exponential backoff, and surface stale-data label in UI.",
    last_tested_at: now
  }
];

const rawInstitutionalScores = [
  {
    signal_id: "sig-sol-rotation-001",
    asset_symbol: "SOL",
    opportunity_score: 86,
    money_flow_score: 86,
    undervaluation_score: 68,
    catalyst_score: 82,
    narrative_score: 82,
    liquidity_score: 84,
    risk_score: 42,
    execution_score: 83,
    correlation_score: 70,
    market_regime_score: 86,
    historical_similarity_score: 82
  },
  {
    signal_id: "sig-aave-undervalue-002",
    asset_symbol: "AAVE",
    opportunity_score: 80,
    money_flow_score: 74,
    undervaluation_score: 86,
    catalyst_score: 74,
    narrative_score: 74,
    liquidity_score: 76,
    risk_score: 38,
    execution_score: 74,
    correlation_score: 78,
    market_regime_score: 76,
    historical_similarity_score: 78
  },
  {
    signal_id: "sig-eth-flow-003",
    asset_symbol: "ETH",
    opportunity_score: 83,
    money_flow_score: 83,
    undervaluation_score: 64,
    catalyst_score: 84,
    narrative_score: 72,
    liquidity_score: 90,
    risk_score: 40,
    execution_score: 87,
    correlation_score: 73,
    market_regime_score: 82,
    historical_similarity_score: 80
  },
  {
    signal_id: "sig-tia-risk-004",
    asset_symbol: "TIA",
    opportunity_score: 34,
    money_flow_score: 42,
    undervaluation_score: 49,
    catalyst_score: 38,
    narrative_score: 52,
    liquidity_score: 44,
    risk_score: 84,
    execution_score: 49,
    correlation_score: 35,
    market_regime_score: 41,
    historical_similarity_score: 33
  },
  {
    signal_id: "sig-link-breakout-005",
    asset_symbol: "LINK",
    opportunity_score: 73,
    money_flow_score: 66,
    undervaluation_score: 74,
    catalyst_score: 71,
    narrative_score: 74,
    liquidity_score: 78,
    risk_score: 49,
    execution_score: 72,
    correlation_score: 70,
    market_regime_score: 73,
    historical_similarity_score: 69
  }
];

export const institutionalScores: InstitutionalScore[] = rawInstitutionalScores.map((score) => {
  const finalScore = calculateInstitutionalSignalScore(score);

  return {
    ...score,
    final_score: finalScore,
    grade: institutionalGrade(finalScore)
  };
});

export const cioBriefs: CIOBrief[] = [
  {
    id: "cio-morning-001",
    session: "Morning Brief",
    market_posture: "risk-on",
    risk_posture: "medium",
    opportunity_count: 3,
    narrative_focus: ["AI Tokens", "Solana ecosystem", "Infrastructure"],
    summary:
      "BTC remains structurally constructive. Stablecoin inflows increased 12%. AI sector strength continues. Three A-grade opportunities are identified. Tail risk remains moderate due to elevated leverage.",
    key_points: [
      "Market Radar: risk-on with moderate leverage risk.",
      "Strongest narrative: AI sector, followed by Solana ecosystem.",
      "Highest institutional score: SOL deviation setup with execution-quality confirmation.",
      "Primary constraint: avoid stacked altcoin beta across highly correlated setups."
    ],
    watch_items: [
      "Whether AI token relative strength remains above BTC during the next liquidity window.",
      "Whether SOL ecosystem flows continue without leverage crowding.",
      "Whether exchange inflows rise during the US session."
    ],
    risk_controls: [
      "Require liquidity and execution grade confirmation before elevating any watchlist item.",
      "Keep tail-risk score below 60 for high-beta opportunities.",
      "Do not stack multiple correlated altcoin beta exposures without exposure review."
    ],
    source_attribution: [
      "CoinGecko market data",
      "DefiLlama TVL and DEX volume",
      "RSS News Mesh",
      "Internal backtest and signal attribution logs"
    ],
    created_at: now
  },
  {
    id: "cio-midday-002",
    session: "Midday Brief",
    market_posture: "neutral",
    risk_posture: "medium",
    opportunity_count: 2,
    narrative_focus: ["Ethereum ETF", "Layer 2s", "Restaking"],
    summary:
      "Money-flow signals remain constructive, but momentum exhaustion is rising in selected high-beta assets. Decision quality depends on execution grade and correlation control.",
    key_points: [
      "SOL and ETH remain above relative-strength thresholds.",
      "INJ shows elevated momentum-exhaustion risk.",
      "TIA remains in risk monitoring due to liquidity and leverage conditions."
    ],
    watch_items: [
      "Monitor whether ETH/BTC strength holds into the close.",
      "Watch for declining funding pressure before accepting continuation signals.",
      "Track whether L2 volume growth is confirmed by DEX activity."
    ],
    risk_controls: [
      "Downgrade crowded momentum if exhaustion score rises above 70.",
      "Reject signals with tradeability grade below B during volatile sessions.",
      "Keep headline-only catalysts below top-rank visibility until flow confirms."
    ],
    source_attribution: [
      "CoinGecko market data",
      "DefiLlama protocol activity",
      "Exchange announcement RSS",
      "AI calibration events"
    ],
    created_at: now
  },
  {
    id: "cio-evening-003",
    session: "Evening Brief",
    market_posture: "neutral",
    risk_posture: "medium",
    opportunity_count: 1,
    narrative_focus: ["Stablecoins", "Bitcoin ecosystem", "Privacy"],
    summary:
      "Market regime remains altcoin rotation with medium risk. Best setups require multi-timeframe alignment, stable spreads, and no new tail-risk escalation.",
    key_points: [
      "Expectancy remains strongest in deviation and undervaluation alerts.",
      "Regulatory tail risk is moderate and should be monitored overnight.",
      "Signal calibration reduced headline-only catalyst weighting."
    ],
    watch_items: [
      "Overnight stablecoin flow should remain positive for risk-on continuation.",
      "Weekend spread deterioration can reduce execution quality even when signals look strong.",
      "Regulatory headlines should be checked against source reliability before ranking."
    ],
    risk_controls: [
      "Mark stale signals clearly when provider freshness exceeds internal thresholds.",
      "Prefer watch zones and invalidation zones over directional calls.",
      "Keep extreme leverage warnings visible beside any opportunity score."
    ],
    source_attribution: [
      "CoinGecko market snapshot",
      "DefiLlama stablecoin and TVL feeds",
      "RSS News Mesh",
      "Signal Accuracy Lab™"
    ],
    created_at: now
  }
];

export const opportunityCommandCenter = {
  highestConviction: institutionalScores.filter((score) => score.grade === "A" || score.grade === "A+"),
  highestUndervaluation: undervaluationSignals,
  largestWhaleAccumulation: moneyFlowSignals.filter((signal) => signal.whale_signal.toLowerCase().includes("accumulation")),
  strongestMoneyFlow: moneyFlowSignals,
  biggestCatalysts: catalystSignals,
  highestExpectedReturn: expectancyMetrics
};
