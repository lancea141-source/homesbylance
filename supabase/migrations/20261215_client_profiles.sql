-- v0.7.5 — 2026-12-15 — "All About You" answers from /welcome (private; server writes only).
create table if not exists public.client_profiles (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  org_id text not null default 'local-with-lance',
  agent_id text not null default 'lance',
  name text not null,
  email text not null,
  phone text,
  preferred_name text,
  people text,
  contact_prefs text,
  lunch text,
  treats text,
  saturday text,
  dates text,
  make_it_easier text,
  photo_permission text check (photo_permission in ('no','yes','ask')) default 'no',
  source text,
  page_url text,
  user_agent text
);
alter table public.client_profiles enable row level security;
-- No policies: anon/authenticated can't read or write. Only the server (service_role) can.
grant all on public.client_profiles to service_role;
