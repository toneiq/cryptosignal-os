alter table public.users
  add column if not exists stripe_subscription_id text,
  add column if not exists subscription_current_period_end timestamptz,
  add column if not exists subscription_cancel_at_period_end boolean default false;

alter table public.users
  alter column subscription_status set default 'inactive',
  alter column subscription_plan set default 'free',
  alter column subscription_cancel_at_period_end set default false;

create index if not exists users_stripe_customer_id_idx on public.users(stripe_customer_id);
create index if not exists users_stripe_subscription_id_idx on public.users(stripe_subscription_id);
create index if not exists users_subscription_access_idx on public.users(subscription_status, subscription_plan);

alter table public.subscriptions
  add column if not exists cancel_at_period_end boolean default false;

create index if not exists subscriptions_stripe_customer_id_idx on public.subscriptions(stripe_customer_id);
create index if not exists subscriptions_status_plan_idx on public.subscriptions(status, plan_name);
