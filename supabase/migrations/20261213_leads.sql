-- v0.6 — 2026-12-13 — website leads table.
-- Run once in Supabase → SQL Editor. Safe to re-run.
-- agent_id / org_id are on every row from day one (multi-tenant brokerage foundation).

create table if not exists public.leads (
  id            uuid primary key default gen_random_uuid(),
  created_at    timestamptz not null default now(),
  agent_id      text not null default 'lance',
  org_id        text not null default 'local-with-lance',
  name          text not null,
  email         text not null,
  phone         text,
  message       text,
  source        text,
  page_url      text,
  user_agent    text,
  submitted_at  timestamptz,
  status        text not null default 'new'   -- new | contacted | nurturing | client | closed | junk
);

create index if not exists leads_org_agent_created_idx on public.leads (org_id, agent_id, created_at desc);
create index if not exists leads_email_idx on public.leads (lower(email));

-- RLS on with no policies: anon/public keys can't read or write.
-- The website writes with the server-only secret key, which bypasses RLS.
alter table public.leads enable row level security;

-- Projects created with "Grant API access to new tables automatically" OFF
-- need an explicit grant so the server-side secret key can insert via the Data API.
grant usage on schema public to service_role;
grant select, insert, update on public.leads to service_role;
