alter table public.narrative_momentum
  add column if not exists narrative_name text,
  add column if not exists narrative_category text,
  add column if not exists top_assets text[],
  add column if not exists rising_assets text[],
  add column if not exists weakening_assets text[],
  add column if not exists narrative_momentum_score int,
  add column if not exists capital_rotation_score int,
  add column if not exists social_attention_score int,
  add column if not exists news_velocity_score int,
  add column if not exists volume_expansion_score int,
  add column if not exists relative_strength_score int,
  add column if not exists money_flow_confirmation text,
  add column if not exists risk_level text check (risk_level in ('low','medium','high','extreme')),
  add column if not exists state text check (state in ('Dormant','Early Rotation','Accelerating','Crowded','Exhausted','Reversing')),
  add column if not exists ai_explanation text;

create index if not exists narrative_momentum_score_idx
  on public.narrative_momentum(narrative_momentum_score desc, created_at desc);

create index if not exists narrative_momentum_state_idx
  on public.narrative_momentum(state, created_at desc);
