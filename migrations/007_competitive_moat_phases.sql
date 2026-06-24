create table if not exists public.alert_delivery_channels (
  id uuid primary key default gen_random_uuid(),
  channel text check (channel in ('email','sms','push','telegram','discord')),
  status text check (status in ('live','queued','planned','disabled')),
  provider text,
  delivery_sla_seconds int,
  success_rate numeric,
  last_tested_at timestamptz,
  notes text,
  created_at timestamptz default now()
);

create table if not exists public.alert_delivery_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete set null,
  user_segment text,
  channel text check (channel in ('email','sms','push','telegram','discord')),
  asset_symbol text,
  trigger_type text,
  priority text check (priority in ('low','medium','high','extreme')),
  status text check (status in ('queued','sent','failed','suppressed')),
  delivery_latency_seconds int,
  failure_reason text,
  created_at timestamptz default now()
);

create table if not exists public.mobile_alert_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete cascade,
  profile_name text,
  quiet_hours text,
  priority_filter text check (priority_filter in ('all','high only','extreme only')),
  watchlist_first boolean default true,
  digest_enabled boolean default true,
  escalation_path text[],
  created_at timestamptz default now()
);

create table if not exists public.feature_entitlements (
  id uuid primary key default gen_random_uuid(),
  feature_key text unique not null,
  feature_name text,
  required_plan text,
  enforcement_point text,
  status text check (status in ('enforced','mock','needs review')),
  fallback_behavior text,
  created_at timestamptz default now()
);

create table if not exists public.subscription_gate_checks (
  id uuid primary key default gen_random_uuid(),
  route text,
  required_plan text,
  server_verified boolean default false,
  client_trust_allowed boolean default false,
  last_checked_at timestamptz,
  notes text,
  created_at timestamptz default now()
);

create table if not exists public.external_connectors (
  id uuid primary key default gen_random_uuid(),
  provider_name text not null,
  connector_type text check (connector_type in ('exchange','on-chain','market','social','security')),
  status text check (status in ('connected','mock','planned','degraded')),
  coverage text[],
  freshness_seconds int,
  confidence_score int,
  fallback text,
  created_at timestamptz default now()
);

create table if not exists public.source_reliability_scores (
  id uuid primary key default gen_random_uuid(),
  source_name text not null,
  source_type text check (source_type in ('market','news','exchange','on-chain','social','security')),
  reliability_score int,
  accuracy_score int,
  latency_score int,
  manipulation_risk int,
  status text check (status in ('trusted','watch','limited','blocked')),
  notes text,
  created_at timestamptz default now()
);

create table if not exists public.data_quality_issues (
  id uuid primary key default gen_random_uuid(),
  source_name text,
  severity text check (severity in ('low','medium','high')),
  issue_type text check (issue_type in ('stale','outlier','missing attribution','conflict','schema drift')),
  affected_system text,
  mitigation text,
  created_at timestamptz default now()
);

create table if not exists public.user_personalization_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete cascade,
  profile_name text,
  risk_tolerance text check (risk_tolerance in ('low','medium','high','extreme')),
  preferred_time_horizons text[],
  preferred_assets text[],
  excluded_assets text[],
  minimum_liquidity_score int,
  maximum_correlation_score int,
  created_at timestamptz default now()
);

create table if not exists public.personalized_signal_recommendations (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references public.user_personalization_profiles(id) on delete cascade,
  asset_symbol text,
  signal_id uuid references public.signals(id) on delete set null,
  personalization_score int,
  reason text,
  caution text,
  created_at timestamptz default now()
);

create table if not exists public.portfolio_risk_simulations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete cascade,
  scenario_name text,
  portfolio_beta numeric,
  max_drawdown_estimate numeric,
  correlation_cluster text,
  concentration_score int,
  stress_result text,
  suggested_adjustment text,
  created_at timestamptz default now()
);

create table if not exists public.historical_backtest_runs (
  id uuid primary key default gen_random_uuid(),
  strategy_name text,
  data_window text,
  signal_count int,
  win_rate numeric,
  average_return numeric,
  max_drawdown numeric,
  expectancy numeric,
  false_positive_rate numeric,
  notes text,
  created_at timestamptz default now()
);

create table if not exists public.security_audit_controls (
  id uuid primary key default gen_random_uuid(),
  control_name text not null,
  category text check (category in ('auth','billing','webhook','secrets','rls','legal','api')),
  status text check (status in ('passing','warning','blocked')),
  severity text check (severity in ('low','medium','high')),
  evidence text,
  owner text,
  created_at timestamptz default now()
);

create table if not exists public.observability_metrics (
  id uuid primary key default gen_random_uuid(),
  metric_name text not null,
  service text,
  current_value numeric,
  unit text check (unit in ('ms','%','count','usd')),
  threshold numeric,
  status text check (status in ('healthy','warning','critical')),
  notes text,
  created_at timestamptz default now()
);

create index if not exists alert_delivery_events_status_idx on public.alert_delivery_events(status, priority, created_at desc);
create index if not exists feature_entitlements_key_idx on public.feature_entitlements(feature_key);
create index if not exists source_reliability_status_idx on public.source_reliability_scores(status, source_type, created_at desc);
create index if not exists data_quality_issues_severity_idx on public.data_quality_issues(severity, created_at desc);
create index if not exists backtest_runs_strategy_idx on public.historical_backtest_runs(strategy_name, created_at desc);
create index if not exists observability_metrics_status_idx on public.observability_metrics(status, service, created_at desc);

alter table public.alert_delivery_channels enable row level security;
alter table public.alert_delivery_events enable row level security;
alter table public.mobile_alert_profiles enable row level security;
alter table public.feature_entitlements enable row level security;
alter table public.subscription_gate_checks enable row level security;
alter table public.external_connectors enable row level security;
alter table public.source_reliability_scores enable row level security;
alter table public.data_quality_issues enable row level security;
alter table public.user_personalization_profiles enable row level security;
alter table public.personalized_signal_recommendations enable row level security;
alter table public.portfolio_risk_simulations enable row level security;
alter table public.historical_backtest_runs enable row level security;
alter table public.security_audit_controls enable row level security;
alter table public.observability_metrics enable row level security;

create policy "Authenticated users can read alert delivery channels" on public.alert_delivery_channels for select using (auth.role() = 'authenticated');
create policy "Users can read own alert delivery events" on public.alert_delivery_events for select using (auth.uid() = user_id or public.is_admin());
create policy "Users can manage own mobile alert profiles" on public.mobile_alert_profiles for all using (auth.uid() = user_id or public.is_admin()) with check (auth.uid() = user_id or public.is_admin());
create policy "Authenticated users can read feature entitlements" on public.feature_entitlements for select using (auth.role() = 'authenticated');
create policy "Authenticated users can read subscription gate checks" on public.subscription_gate_checks for select using (auth.role() = 'authenticated');
create policy "Authenticated users can read external connectors" on public.external_connectors for select using (auth.role() = 'authenticated');
create policy "Authenticated users can read source reliability" on public.source_reliability_scores for select using (auth.role() = 'authenticated');
create policy "Authenticated users can read data quality issues" on public.data_quality_issues for select using (auth.role() = 'authenticated');
create policy "Users can manage own personalization profiles" on public.user_personalization_profiles for all using (auth.uid() = user_id or public.is_admin()) with check (auth.uid() = user_id or public.is_admin());
create policy "Users can read own personalized recommendations" on public.personalized_signal_recommendations for select using (public.is_admin() or exists (select 1 from public.user_personalization_profiles p where p.id = profile_id and p.user_id = auth.uid()));
create policy "Users can manage own portfolio simulations" on public.portfolio_risk_simulations for all using (auth.uid() = user_id or public.is_admin()) with check (auth.uid() = user_id or public.is_admin());
create policy "Authenticated users can read historical backtests" on public.historical_backtest_runs for select using (auth.role() = 'authenticated');
create policy "Admins can read security audit controls" on public.security_audit_controls for select using (public.is_admin());
create policy "Admins can read observability metrics" on public.observability_metrics for select using (public.is_admin());

create policy "Admins can manage alert delivery channels" on public.alert_delivery_channels for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins can manage alert delivery events" on public.alert_delivery_events for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins can manage feature entitlements" on public.feature_entitlements for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins can manage subscription gate checks" on public.subscription_gate_checks for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins can manage external connectors" on public.external_connectors for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins can manage source reliability" on public.source_reliability_scores for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins can manage data quality issues" on public.data_quality_issues for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins can manage personalized recommendations" on public.personalized_signal_recommendations for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins can manage historical backtests" on public.historical_backtest_runs for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins can manage security audit controls" on public.security_audit_controls for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins can manage observability metrics" on public.observability_metrics for all using (public.is_admin()) with check (public.is_admin());
