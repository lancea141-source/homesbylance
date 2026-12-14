# Data model — Local with Lance

Planned (not built) except `leads`. Postgres (Supabase). Every private table has `id uuid`, `org_id uuid`, `created_at`, `updated_at`, `created_by`, and RLS enabled.

## Existing
**leads** (live): name, email, phone, message, source (`<form>[:<from>]`), page_url, property_address, timeframe, status (new | contacted | nurturing | client | closed | junk).
Next change: add `utm_source, utm_medium, utm_campaign, utm_content, referrer, landing_page, first_seen_at`; link to `contacts` once it exists (lead → contact on first touch).

## People and properties
| Table | Key fields |
|---|---|
| contacts | first/last name, emails[], phones[], preferred_contact, source, attribution fields, tags, notes_private |
| properties | address parts, address_slug, parcel_id / tax_id, lat, lon, geo_source, subdivision, area_slug, county, style, type, year_built, sqft by level, basement type/sqft/finished, beds, baths, garage, lot_acres, hoa, features jsonb, public_fields jsonb |
| property_contacts | property_id, contact_id, role (owner, co-owner, buyer, tenant, prospect), start/end dates |
| access_grants | contact_id, property_id, scope (prelisting, cma, dashboard, offers, transaction), expires_at, revoked_at |

## Market data
| Table | Key fields |
|---|---|
| market_areas | slug, name, path, county, parent_slug, status (from areas.json) |
| market_snapshots | area_slug, month, data jsonb (data.json as published), schema_version, pipeline_version, imported_at |
| cma_rates | area_slug, month, rates jsonb |
| mls_listings | mls_number, tax_id, status, dates (list, contract, close, off-market), original/final list, close price, concessions, net price, DOM, CDOM, price_changes, property facts, lat, lon, geo_match, flag, flag_reason, source_file, imported_at — **private, never public** |

## CMA
| Table | Key fields |
|---|---|
| cmas | property_id, version, status, confidence (high/medium/low), confidence_reason, data_through, pipeline_version, summary jsonb (range, recommended price), (draft, presented, superseded, archived), parent_cma_id, market_snapshot_id, effective_date, value_low/high, recommended_strategy, recommendation_text, video_url, presented_at, pdf_path |
| cma_comps | cma_id, mls_listing snapshot jsonb (frozen copy), role (sold, active, pending, expired, withdrawn, new-construction), included, weight, similarity_score, distance_mi, lance_note |
| cma_adjustments | cma_comp_id, feature, amount, basis (statistical \| professional), source_rate, explanation |
| pricing_scenarios | cma_id, label, list_price, assumptions jsonb (concessions, carrying costs, days hypothetical flag), net_result jsonb |
| net_sheets | cma_id, scenario (conservative/recommended/optimistic), price, listing_comp, buyer_comp, concessions, title_policy, settlement_half, tax_proration, hoa_items, repairs, other, carrying_costs, result jsonb, is_estimate true |
| seller_financials | property_id, contact_id, mortgage payoffs, liens, motivation notes — **most private table; never copied into a CMA snapshot** |

## Listing lifecycle
| Table | Key fields |
|---|---|
| questionnaires | property_id, contact_id, kind (seller, property, relocation), answers jsonb, submitted_at |
| listings | property_id, mls_number, list_date, list_price history jsonb, status, public_site_enabled, site_slug |
| listing_metrics | listing_id, metric (mls_views, zillow_views, zillow_saves, site_visitors, showing_requests, showings, oh_visitors, offers), value, period (day/week/cumulative), period_start, period_end, source (manual, ga4, mls…), as_of |
| marketing_items | listing_id, channel, title, url, status, scheduled_at, published_at |
| tasks | property_id or listing_id or project, title, priority, owner, due, status, photos[], notes |
| owner_notes | listing_id, text, location_in_home, approved_public, print_ready |
| showings / feedback | listing_id, when, agent, feedback text, interest level |
| offers | listing_id, buyer side summary, price, earnest, financing, down payment, concessions, fees, due-diligence/financing/appraisal terms, close/possession dates, other terms, net_estimate, status — **private** |
| transactions | listing_id or buyer deal, milestones jsonb, key dates |
| seller_updates | listing_id, period, written text, video_url, published_to_client_at |

## Content and business
| Table | Key fields |
|---|---|
| lessons | academy, slug, order, title, video ids, article, takeaways, lance_take, faqs, downloads, status, updated |
| subscriptions | contact_id, topics (area, type, price range, new construction, investing), consent_at, unsubscribed_at |
| content_items | type (video, short, post), script, links, schedule, status, metrics |
| project_tasks | the admin tracker: idea → approved → planned → in development → implemented → tested → deployed → verified |
| audit_log / access_log | who, what, when, before/after (admin); who viewed which portal page (clients) |

## Rules
- A presented CMA is never edited; "update" creates version n+1 linked by `parent_cma_id`.
- Frozen copies: CMA comps and market numbers are copied into the CMA, so new pipeline runs don't change it.
- Every metric and imported row records its source and as-of time.
- Public pages read only fields flagged public.
