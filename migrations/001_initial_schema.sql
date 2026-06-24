create extension if not exists "pgcrypto";

create or replace function public.is_admin()
returns boolean
language sql
stable
as $$
  select coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') = 'admin';
$$;

create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  stripe_customer_id text,
  subscription_plan text default 'free',
  subscription_status text default 'inactive',
  created_at timestamptz default now()
);

create table if not exists public.watchlists (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete cascade,
  asset_symbol text not null,
  asset_name text not null,
  created_at timestamptz default now()
);

create table if not exists public.alert_preferences (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete cascade unique,
  min_opportunity_score int default 70,
  min_undervaluation_score int default 70,
  max_risk_score int default 60,
  alert_email_enabled boolean default true,
  alert_sms_enabled boolean default false,
  alert_push_enabled boolean default false,
  created_at timestamptz default now()
);

create table if not exists public.deviation_signals (
  id uuid primary key default gen_random_uuid(),
  asset_symbol text not null,
  asset_name text,
  deviation_score int,
  volume_deviation numeric,
  price_deviation numeric,
  volatility_deviation numeric,
  direction text check (direction in ('bullish','bearish','neutral')),
  confidence_score int,
  risk_score int,
  explanation text,
  created_at timestamptz default now()
);

create table if not exists public.news_events (
  id uuid primary key default gen_random_uuid(),
  headline text,
  source text,
  url text,
  affected_assets text[],
  sentiment text,
  urgency text,
  catalyst_type text,
  ai_summary text,
  confidence_score int,
  created_at timestamptz default now()
);

create table if not exists public.money_flow_signals (
  id uuid primary key default gen_random_uuid(),
  asset_symbol text not null,
  flow_score int,
  stablecoin_flow_signal text,
  whale_signal text,
  exchange_flow_signal text,
  derivatives_signal text,
  rotation_signal text,
  explanation text,
  created_at timestamptz default now()
);

create table if not exists public.undervaluation_signals (
  id uuid primary key default gen_random_uuid(),
  asset_symbol text not null,
  asset_name text,
  undervaluation_score int,
  market_cap numeric,
  tvl numeric,
  revenue_estimate numeric,
  peer_comparison text,
  catalyst_summary text,
  risk_score int,
  explanation text,
  created_at timestamptz default now()
);

create table if not exists public.opportunity_scores (
  id uuid primary key default gen_random_uuid(),
  asset_symbol text not null,
  opportunity_score int,
  undervaluation_score int,
  deviation_score int,
  money_flow_score int,
  news_score int,
  risk_score int,
  confidence_score int,
  time_horizon text,
  explanation text,
  created_at timestamptz default now()
);

create table if not exists public.risk_signals (
  id uuid primary key default gen_random_uuid(),
  asset_symbol text not null,
  risk_score int,
  risk_level text check (risk_level in ('low','medium','high','extreme')),
  risk_reasons text[],
  warning_summary text,
  created_at timestamptz default now()
);

create table if not exists public.signals (
  id uuid primary key default gen_random_uuid(),
  asset_symbol text not null,
  signal_type text,
  signal_strength int,
  opportunity_score int,
  undervaluation_score int,
  risk_score int,
  confidence_score int,
  title text,
  summary text,
  ai_brief text,
  watch_zone text,
  invalidation_zone text,
  time_horizon text,
  created_at timestamptz default now()
);

create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete cascade,
  stripe_customer_id text,
  stripe_subscription_id text unique,
  plan_name text,
  status text,
  current_period_end timestamptz,
  created_at timestamptz default now()
);

create table if not exists public.signal_performance (
  id uuid primary key default gen_random_uuid(),
  signal_id uuid references public.signals(id) on delete cascade,
  asset_symbol text,
  signal_price numeric,
  price_1h numeric,
  price_4h numeric,
  price_24h numeric,
  max_upside_percent numeric,
  max_drawdown_percent numeric,
  invalidation_hit boolean,
  result text,
  created_at timestamptz default now()
);

create table if not exists public.market_regime_logs (
  id uuid primary key default gen_random_uuid(),
  regime text,
  risk_level text,
  summary text,
  best_strategy text,
  created_at timestamptz default now()
);

create table if not exists public.api_health_logs (
  id uuid primary key default gen_random_uuid(),
  service text,
  status text,
  latency_ms int,
  error_message text,
  created_at timestamptz default now()
);

create index if not exists watchlists_user_id_idx on public.watchlists(user_id);
create index if not exists alert_preferences_user_id_idx on public.alert_preferences(user_id);
create index if not exists subscriptions_user_id_idx on public.subscriptions(user_id);
create index if not exists signals_asset_created_idx on public.signals(asset_symbol, created_at desc);
create index if not exists signals_score_created_idx on public.signals(opportunity_score desc, created_at desc);
create index if not exists risk_signals_asset_created_idx on public.risk_signals(asset_symbol, created_at desc);
create index if not exists news_events_created_idx on public.news_events(created_at desc);
create index if not exists api_health_logs_created_idx on public.api_health_logs(created_at desc);

alter table public.users enable row level security;
alter table public.watchlists enable row level security;
alter table public.alert_preferences enable row level security;
alter table public.deviation_signals enable row level security;
alter table public.news_events enable row level security;
alter table public.money_flow_signals enable row level security;
alter table public.undervaluation_signals enable row level security;
alter table public.opportunity_scores enable row level security;
alter table public.risk_signals enable row level security;
alter table public.signals enable row level security;
alter table public.subscriptions enable row level security;
alter table public.signal_performance enable row level security;
alter table public.market_regime_logs enable row level security;
alter table public.api_health_logs enable row level security;

create policy "Users can read own profile"
  on public.users for select
  using (auth.uid() = id or public.is_admin());

create policy "Users can update own profile"
  on public.users for update
  using (auth.uid() = id or public.is_admin())
  with check (auth.uid() = id or public.is_admin());

create policy "Users can manage own watchlist"
  on public.watchlists for all
  using (auth.uid() = user_id or public.is_admin())
  with check (auth.uid() = user_id or public.is_admin());

create policy "Users can manage own alert preferences"
  on public.alert_preferences for all
  using (auth.uid() = user_id or public.is_admin())
  with check (auth.uid() = user_id or public.is_admin());

create policy "Users can read own subscriptions"
  on public.subscriptions for select
  using (auth.uid() = user_id or public.is_admin());

create policy "Admins can manage subscriptions"
  on public.subscriptions for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Authenticated users can read deviation signals"
  on public.deviation_signals for select
  using (auth.role() = 'authenticated');

create policy "Authenticated users can read news events"
  on public.news_events for select
  using (auth.role() = 'authenticated');

create policy "Authenticated users can read money flow signals"
  on public.money_flow_signals for select
  using (auth.role() = 'authenticated');

create policy "Authenticated users can read undervaluation signals"
  on public.undervaluation_signals for select
  using (auth.role() = 'authenticated');

create policy "Authenticated users can read opportunity scores"
  on public.opportunity_scores for select
  using (auth.role() = 'authenticated');

create policy "Authenticated users can read risk signals"
  on public.risk_signals for select
  using (auth.role() = 'authenticated');

create policy "Authenticated users can read signals"
  on public.signals for select
  using (auth.role() = 'authenticated');

create policy "Authenticated users can read signal performance"
  on public.signal_performance for select
  using (auth.role() = 'authenticated');

create policy "Authenticated users can read market regime logs"
  on public.market_regime_logs for select
  using (auth.role() = 'authenticated');

create policy "Admins can manage deviation signals"
  on public.deviation_signals for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins can manage news events"
  on public.news_events for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins can manage money flow signals"
  on public.money_flow_signals for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins can manage undervaluation signals"
  on public.undervaluation_signals for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins can manage opportunity scores"
  on public.opportunity_scores for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins can manage risk signals"
  on public.risk_signals for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins can manage signals"
  on public.signals for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins can manage signal performance"
  on public.signal_performance for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins can manage market regime logs"
  on public.market_regime_logs for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins can read api health logs"
  on public.api_health_logs for select
  using (public.is_admin());

create policy "Admins can manage api health logs"
  on public.api_health_logs for all
  using (public.is_admin())
  with check (public.is_admin());

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.users (id, email, full_name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', '')
  )
  on conflict (id) do update
    set email = excluded.email,
        full_name = coalesce(excluded.full_name, public.users.full_name);

  insert into public.alert_preferences (user_id)
  values (new.id)
  on conflict (user_id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
