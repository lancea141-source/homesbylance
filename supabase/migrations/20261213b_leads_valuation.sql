-- v0.7.1 — 2026-12-13 — home valuation fields. Run once in Supabase → SQL Editor. Safe to re-run.
alter table public.leads add column if not exists property_address text;
alter table public.leads add column if not exists timeframe text;
