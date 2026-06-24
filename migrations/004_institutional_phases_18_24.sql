alter table public.signal_attribution_logs
  add column if not exists sample_size int,
  add column if not exists last_30d_accuracy int,
  add column if not exists direction text check (direction in ('positive','negative','mixed')),
  add column if not exists recommended_action text;

alter table public.calibration_events
  add column if not exists model_area text;

alter table public.cio_briefs
  add column if not exists market_posture text check (market_posture in ('risk-on','risk-off','neutral')),
  add column if not exists risk_posture text check (risk_posture in ('low','medium','high','extreme')),
  add column if not exists opportunity_count int,
  add column if not exists narrative_focus text[],
  add column if not exists watch_items text[],
  add column if not exists risk_controls text[],
  add column if not exists source_attribution text[];

create table if not exists public.model_evaluations (
  id uuid primary key default gen_random_uuid(),
  model_name text not null,
  signal_family text,
  precision int,
  recall int,
  false_positive_rate int,
  calibration_error int,
  sample_size int,
  lookback_window text,
  current_weight int,
  recommended_weight int,
  recommendation text,
  last_evaluated_at timestamptz,
  created_at timestamptz default now()
);

create table if not exists public.data_provider_health (
  id uuid primary key default gen_random_uuid(),
  provider_name text not null,
  category text check (category in ('market','on-chain','news','ai','payments','alerts')),
  primary_provider boolean default false,
  status text check (status in ('healthy','degraded','fallback','offline','mock')),
  latency_ms int,
  freshness_seconds int,
  reliability_score int,
  fallback_provider text,
  last_success_at timestamptz,
  notes text,
  created_at timestamptz default now()
);

create table if not exists public.compliance_controls (
  id uuid primary key default gen_random_uuid(),
  control_name text not null,
  category text check (category in ('legal copy','subscription','data rights','privacy','security','risk disclosure')),
  status text check (status in ('passing','needs review','blocked')),
  severity text check (severity in ('low','medium','high')),
  owner text,
  evidence text,
  last_reviewed_at timestamptz,
  next_review_due timestamptz,
  created_at timestamptz default now()
);

create table if not exists public.resilience_scenarios (
  id uuid primary key default gen_random_uuid(),
  scenario_name text not null,
  layer text check (layer in ('api','data','ai','alerts','billing','cron')),
  status text check (status in ('passed','warning','failed')),
  p95_latency_ms int,
  error_rate numeric,
  recovery_time_seconds int,
  tested_load text,
  failure_mode text,
  recovery_plan text,
  last_tested_at timestamptz,
  created_at timestamptz default now()
);

create index if not exists model_evaluations_created_idx
  on public.model_evaluations(last_evaluated_at desc, created_at desc);

create index if not exists data_provider_health_status_idx
  on public.data_provider_health(status, created_at desc);

create index if not exists compliance_controls_status_idx
  on public.compliance_controls(status, severity, created_at desc);

create index if not exists resilience_scenarios_status_idx
  on public.resilience_scenarios(status, layer, created_at desc);

alter table public.model_evaluations enable row level security;
alter table public.data_provider_health enable row level security;
alter table public.compliance_controls enable row level security;
alter table public.resilience_scenarios enable row level security;

create policy "Authenticated users can read model evaluations"
  on public.model_evaluations for select using (auth.role() = 'authenticated');

create policy "Authenticated users can read data provider health"
  on public.data_provider_health for select using (auth.role() = 'authenticated');

create policy "Admins can read compliance controls"
  on public.compliance_controls for select using (public.is_admin());

create policy "Admins can read resilience scenarios"
  on public.resilience_scenarios for select using (public.is_admin());

create policy "Admins can manage model evaluations"
  on public.model_evaluations for all using (public.is_admin()) with check (public.is_admin());

create policy "Admins can manage data provider health"
  on public.data_provider_health for all using (public.is_admin()) with check (public.is_admin());

create policy "Admins can manage compliance controls"
  on public.compliance_controls for all using (public.is_admin()) with check (public.is_admin());

create policy "Admins can manage resilience scenarios"
  on public.resilience_scenarios for all using (public.is_admin()) with check (public.is_admin());
