alter table public.expectancy_metrics
  add column if not exists sample_size int,
  add column if not exists false_positive_rate numeric,
  add column if not exists average_drawdown numeric,
  add column if not exists median_time_to_peak text,
  add column if not exists best_horizon text;

create table if not exists public.expectancy_by_horizon (
  id uuid primary key default gen_random_uuid(),
  signal_type text,
  horizon text check (horizon in ('1h','4h','24h','3-7 day')),
  sample_size int,
  win_rate numeric,
  average_win numeric,
  average_loss numeric,
  expectancy numeric,
  false_positive_rate numeric,
  created_at timestamptz default now()
);

create table if not exists public.signal_outcome_audits (
  id uuid primary key default gen_random_uuid(),
  signal_id uuid references public.signals(id) on delete set null,
  asset_symbol text,
  signal_type text,
  signal_price numeric,
  price_1h numeric,
  price_4h numeric,
  price_24h numeric,
  max_upside_percent numeric,
  max_drawdown_percent numeric,
  invalidation_hit boolean,
  result text check (result in ('win','loss','neutral')),
  primary_factor text,
  attribution_summary text,
  learned_adjustment text,
  created_at timestamptz default now()
);

create table if not exists public.calibration_rules (
  id uuid primary key default gen_random_uuid(),
  rule_name text not null,
  model_area text,
  current_weight int,
  proposed_weight int,
  status text check (status in ('monitoring','approved','applied','rejected')),
  evidence text,
  expected_effect text,
  guardrail text,
  created_at timestamptz default now()
);

create index if not exists expectancy_by_horizon_type_idx
  on public.expectancy_by_horizon(signal_type, horizon, created_at desc);

create index if not exists signal_outcome_audits_signal_idx
  on public.signal_outcome_audits(signal_id, asset_symbol, created_at desc);

create index if not exists signal_outcome_audits_result_idx
  on public.signal_outcome_audits(result, created_at desc);

create index if not exists calibration_rules_status_idx
  on public.calibration_rules(status, model_area, created_at desc);

alter table public.expectancy_by_horizon enable row level security;
alter table public.signal_outcome_audits enable row level security;
alter table public.calibration_rules enable row level security;

create policy "Authenticated users can read expectancy by horizon"
  on public.expectancy_by_horizon for select using (auth.role() = 'authenticated');

create policy "Authenticated users can read signal outcome audits"
  on public.signal_outcome_audits for select using (auth.role() = 'authenticated');

create policy "Authenticated users can read calibration rules"
  on public.calibration_rules for select using (auth.role() = 'authenticated');

create policy "Admins can manage expectancy by horizon"
  on public.expectancy_by_horizon for all using (public.is_admin()) with check (public.is_admin());

create policy "Admins can manage signal outcome audits"
  on public.signal_outcome_audits for all using (public.is_admin()) with check (public.is_admin());

create policy "Admins can manage calibration rules"
  on public.calibration_rules for all using (public.is_admin()) with check (public.is_admin());
