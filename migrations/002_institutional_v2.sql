create table if not exists public.catalyst_signals (
  id uuid primary key default gen_random_uuid(),
  asset_symbol text not null,
  catalyst_type text not null,
  catalyst_strength_score int,
  urgency text,
  summary text,
  source text,
  created_at timestamptz default now()
);

create table if not exists public.narrative_momentum (
  id uuid primary key default gen_random_uuid(),
  narrative text not null,
  narrative_strength int,
  rank int,
  leading_assets text[],
  rotation_signal text,
  created_at timestamptz default now()
);

create table if not exists public.relative_strength_signals (
  id uuid primary key default gen_random_uuid(),
  asset_symbol text not null,
  vs_btc int,
  vs_eth int,
  vs_sector_peers int,
  vs_market_average int,
  rank int,
  summary text,
  created_at timestamptz default now()
);

create table if not exists public.liquidity_stability_signals (
  id uuid primary key default gen_random_uuid(),
  asset_symbol text not null,
  order_book_depth_score int,
  spread_consistency_score int,
  liquidity_withdrawal_risk int,
  weekend_deterioration_risk int,
  liquidity_stability_score int,
  summary text,
  created_at timestamptz default now()
);

create table if not exists public.execution_quality_scores (
  id uuid primary key default gen_random_uuid(),
  asset_symbol text not null,
  liquidity_score int,
  spread_score int,
  slippage_score int,
  fee_score int,
  volatility_score int,
  execution_score int,
  tradeability_grade text check (tradeability_grade in ('A+','A','B','C','Avoid')),
  summary text,
  created_at timestamptz default now()
);

create table if not exists public.portfolio_exposure_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete cascade,
  btc_beta int,
  eth_beta int,
  solana_beta int,
  ai_beta int,
  altcoin_beta int,
  concentration_warning text,
  created_at timestamptz default now()
);

create table if not exists public.tail_risk_events (
  id uuid primary key default gen_random_uuid(),
  risk_type text not null,
  tail_risk_score int,
  summary text,
  created_at timestamptz default now()
);

create table if not exists public.leverage_risk_signals (
  id uuid primary key default gen_random_uuid(),
  asset_symbol text not null,
  open_interest_score int,
  crowded_positioning_score int,
  funding_extreme_score int,
  liquidation_cluster_score int,
  squeeze_probability int,
  summary text,
  created_at timestamptz default now()
);

create table if not exists public.timeframe_alignment_signals (
  id uuid primary key default gen_random_uuid(),
  asset_symbol text not null,
  m5 text,
  m15 text,
  h1 text,
  h4 text,
  daily text,
  alignment_score int,
  summary text,
  created_at timestamptz default now()
);

create table if not exists public.momentum_exhaustion_signals (
  id uuid primary key default gen_random_uuid(),
  asset_symbol text not null,
  buying_climax_score int,
  volume_divergence_score int,
  weakening_trend_score int,
  exhaustion_score int,
  summary text,
  created_at timestamptz default now()
);

create table if not exists public.smart_entry_ladders (
  id uuid primary key default gen_random_uuid(),
  asset_symbol text not null,
  entry_label text,
  zone text,
  probability int,
  condition text,
  created_at timestamptz default now()
);

create table if not exists public.expectancy_metrics (
  id uuid primary key default gen_random_uuid(),
  signal_type text,
  win_rate numeric,
  average_win numeric,
  average_loss numeric,
  risk_reward numeric,
  expectancy numeric,
  created_at timestamptz default now()
);

create table if not exists public.signal_attribution_logs (
  id uuid primary key default gen_random_uuid(),
  factor text,
  predictive_weight int,
  win_explanation text,
  loss_explanation text,
  created_at timestamptz default now()
);

create table if not exists public.calibration_events (
  id uuid primary key default gen_random_uuid(),
  adjustment text,
  before numeric,
  after numeric,
  reason text,
  created_at timestamptz default now()
);

create table if not exists public.institutional_signal_scores (
  id uuid primary key default gen_random_uuid(),
  signal_id uuid references public.signals(id) on delete cascade,
  asset_symbol text not null,
  opportunity_score int,
  money_flow_score int,
  undervaluation_score int,
  catalyst_score int,
  liquidity_score int,
  risk_score int,
  execution_score int,
  correlation_score int,
  market_regime_score int,
  historical_similarity_score int,
  final_score int,
  grade text check (grade in ('A+','A','B','C','Watch Only','Reject')),
  created_at timestamptz default now()
);

create table if not exists public.cio_briefs (
  id uuid primary key default gen_random_uuid(),
  session text,
  summary text,
  key_points text[],
  created_at timestamptz default now()
);

create index if not exists catalyst_signals_asset_created_idx on public.catalyst_signals(asset_symbol, created_at desc);
create index if not exists narrative_momentum_rank_idx on public.narrative_momentum(rank, created_at desc);
create index if not exists relative_strength_asset_created_idx on public.relative_strength_signals(asset_symbol, created_at desc);
create index if not exists execution_quality_asset_created_idx on public.execution_quality_scores(asset_symbol, created_at desc);
create index if not exists institutional_scores_rank_idx on public.institutional_signal_scores(final_score desc, created_at desc);
create index if not exists cio_briefs_created_idx on public.cio_briefs(created_at desc);

alter table public.catalyst_signals enable row level security;
alter table public.narrative_momentum enable row level security;
alter table public.relative_strength_signals enable row level security;
alter table public.liquidity_stability_signals enable row level security;
alter table public.execution_quality_scores enable row level security;
alter table public.portfolio_exposure_logs enable row level security;
alter table public.tail_risk_events enable row level security;
alter table public.leverage_risk_signals enable row level security;
alter table public.timeframe_alignment_signals enable row level security;
alter table public.momentum_exhaustion_signals enable row level security;
alter table public.smart_entry_ladders enable row level security;
alter table public.expectancy_metrics enable row level security;
alter table public.signal_attribution_logs enable row level security;
alter table public.calibration_events enable row level security;
alter table public.institutional_signal_scores enable row level security;
alter table public.cio_briefs enable row level security;

create policy "Authenticated users can read catalyst signals"
  on public.catalyst_signals for select using (auth.role() = 'authenticated');
create policy "Authenticated users can read narrative momentum"
  on public.narrative_momentum for select using (auth.role() = 'authenticated');
create policy "Authenticated users can read relative strength"
  on public.relative_strength_signals for select using (auth.role() = 'authenticated');
create policy "Authenticated users can read liquidity stability"
  on public.liquidity_stability_signals for select using (auth.role() = 'authenticated');
create policy "Authenticated users can read execution quality"
  on public.execution_quality_scores for select using (auth.role() = 'authenticated');
create policy "Users can read own portfolio exposure"
  on public.portfolio_exposure_logs for select using (auth.uid() = user_id or public.is_admin());
create policy "Authenticated users can read tail risk"
  on public.tail_risk_events for select using (auth.role() = 'authenticated');
create policy "Authenticated users can read leverage risk"
  on public.leverage_risk_signals for select using (auth.role() = 'authenticated');
create policy "Authenticated users can read timeframe alignment"
  on public.timeframe_alignment_signals for select using (auth.role() = 'authenticated');
create policy "Authenticated users can read momentum exhaustion"
  on public.momentum_exhaustion_signals for select using (auth.role() = 'authenticated');
create policy "Authenticated users can read smart entry ladders"
  on public.smart_entry_ladders for select using (auth.role() = 'authenticated');
create policy "Authenticated users can read expectancy metrics"
  on public.expectancy_metrics for select using (auth.role() = 'authenticated');
create policy "Authenticated users can read signal attribution"
  on public.signal_attribution_logs for select using (auth.role() = 'authenticated');
create policy "Authenticated users can read calibration events"
  on public.calibration_events for select using (auth.role() = 'authenticated');
create policy "Authenticated users can read institutional scores"
  on public.institutional_signal_scores for select using (auth.role() = 'authenticated');
create policy "Authenticated users can read cio briefs"
  on public.cio_briefs for select using (auth.role() = 'authenticated');

create policy "Admins can manage catalyst signals"
  on public.catalyst_signals for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins can manage narrative momentum"
  on public.narrative_momentum for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins can manage relative strength"
  on public.relative_strength_signals for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins can manage liquidity stability"
  on public.liquidity_stability_signals for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins can manage execution quality"
  on public.execution_quality_scores for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins can manage portfolio exposure"
  on public.portfolio_exposure_logs for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins can manage tail risk"
  on public.tail_risk_events for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins can manage leverage risk"
  on public.leverage_risk_signals for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins can manage timeframe alignment"
  on public.timeframe_alignment_signals for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins can manage momentum exhaustion"
  on public.momentum_exhaustion_signals for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins can manage smart entry ladders"
  on public.smart_entry_ladders for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins can manage expectancy metrics"
  on public.expectancy_metrics for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins can manage signal attribution"
  on public.signal_attribution_logs for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins can manage calibration events"
  on public.calibration_events for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins can manage institutional scores"
  on public.institutional_signal_scores for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins can manage cio briefs"
  on public.cio_briefs for all using (public.is_admin()) with check (public.is_admin());
