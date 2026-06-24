create table if not exists public.ingestion_pipelines (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text check (category in ('market','news','on-chain','ai','billing','alerts')),
  primary_provider text,
  fallback_provider text,
  cadence_seconds int,
  freshness_sla_seconds int,
  last_success_at timestamptz,
  last_attempt_at timestamptz,
  latency_ms int,
  status text check (status in ('fresh','delayed','stale','failed','mock')),
  records_ingested int,
  error_rate numeric,
  source_attribution text[],
  notes text,
  created_at timestamptz default now()
);

create table if not exists public.ingestion_freshness_metrics (
  id uuid primary key default gen_random_uuid(),
  data_domain text not null,
  latest_timestamp timestamptz,
  age_seconds int,
  sla_seconds int,
  status text check (status in ('fresh','delayed','stale','failed','mock')),
  stale_data_action text,
  created_at timestamptz default now()
);

create table if not exists public.provider_failover_events (
  id uuid primary key default gen_random_uuid(),
  provider_name text not null,
  fallback_provider text,
  trigger text,
  status text check (status in ('resolved','active','monitoring')),
  impact text,
  resolved_at timestamptz,
  created_at timestamptz default now()
);

create index if not exists ingestion_pipelines_status_idx
  on public.ingestion_pipelines(status, category, created_at desc);

create index if not exists ingestion_freshness_status_idx
  on public.ingestion_freshness_metrics(status, data_domain, created_at desc);

create index if not exists provider_failover_events_status_idx
  on public.provider_failover_events(status, provider_name, created_at desc);

alter table public.ingestion_pipelines enable row level security;
alter table public.ingestion_freshness_metrics enable row level security;
alter table public.provider_failover_events enable row level security;

create policy "Authenticated users can read ingestion pipelines"
  on public.ingestion_pipelines for select using (auth.role() = 'authenticated');

create policy "Authenticated users can read ingestion freshness"
  on public.ingestion_freshness_metrics for select using (auth.role() = 'authenticated');

create policy "Authenticated users can read provider failovers"
  on public.provider_failover_events for select using (auth.role() = 'authenticated');

create policy "Admins can manage ingestion pipelines"
  on public.ingestion_pipelines for all using (public.is_admin()) with check (public.is_admin());

create policy "Admins can manage ingestion freshness"
  on public.ingestion_freshness_metrics for all using (public.is_admin()) with check (public.is_admin());

create policy "Admins can manage provider failovers"
  on public.provider_failover_events for all using (public.is_admin()) with check (public.is_admin());
