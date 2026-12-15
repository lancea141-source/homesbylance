# Architecture — Local with Lance

Last updated 2026-12-14. Current site version v0.7.2. Status words: Planned · In progress · Implemented · Tested · Deployed · Verified.

## 1. Today (verified 2026-12-13)
```
WFRMLS export (CSV, manual monthly)
   │
Google Sheets + Apps Script pipeline v48.2.5  (one sheet per market; Tooele County = one pull → 4 reports)
   │  publishes HTML + data.json + cma-rates + history/YYYY-MM
   ▼
GitHub: lancea141-source/tm-market-update  (GitHub Pages)
   │  seo-sync Action: canonical → localwithlance.com, videoUrl → data.json, ping site
   ▼
Next.js 16 on Vercel (repo homesbylance)  — localwithlance.com
   ├─ report pages embed the published report (style-isolated) + Market Read from data.json
   ├─ /api/lead → Supabase `leads` + Resend email alert
   └─ /api/reports-published → page refresh + IndexNow
Search: Google Search Console, Bing Webmaster Tools, IndexNow
```
Strengths: cheap, no lock-in, every report is a permanent public URL, the data pipeline already does the hard statistics.
Gaps vs the vision: no login, no admin, no property/client records, comps not in a queryable store, no attribution on leads.

## 2. Target (keep the stack, add layers)
**One Next.js app, one Supabase project.** No new frameworks or paid services until a decision calls for one.

| Area | Route | Access |
|---|---|---|
| Public site | `/`, `/realestate/*`, `/blog`, Academies, calculators | Public, indexed |
| Property marketing sites | `/homes/<address-slug>` | Public, indexed (approved public fields only) |
| Client pages (CMA, pre-listing) | `/client/<address>-<random code>` | **Unlisted link, no login** (Lance, 2026-12-15): shareable like the MLS PDF; unguessable, noindex, not in sitemap, revocable/resettable, view log, one link per CMA version. No seller-private data on these pages. |
| Client portal (confidential) | `/portal` → offers, transaction, seller financials | Login required, per-property permission, noindex |
| Admin | `/admin/...` | Lance only (single user for now; Tasha uses Lance's account — decision 2026-12-14) |

### Data flow (target)
```
Pipeline v49 ──► tm-market-update (public aggregates: data.json, areas.json)
           └──► market-data (PRIVATE: comps.csv per market)
                     │ import job after each run (server-side, GitHub token scoped to that repo)
                     ▼
Supabase Postgres: mls_listings, market_snapshots  ◄── admin edits (properties, contacts, CMAs, listings)
                     │
          ┌──────────┼──────────────────┐
      public pages   client portal       admin
   (aggregates only) (RLS: own property) (owner role)
```
Rule: the website never reads comps.csv from GitHub at request time. Comps are imported into Supabase, so private data is queried server-side with row-level security.

## 3. Authentication and authorization
- **Supabase Auth**, email magic links (no client passwords). Admin adds a second factor.
- Roles: `owner` (Lance), `client`. Future: `staff`.
- **Row-level security** on every private table; clients reach rows only through `access_grants` (contact × property × scope, revocable, expiry optional).
- All private pages render on the server; no private data in static builds, client bundles, public repos, sitemaps or llms.txt. `noindex` + `X-Robots-Tag` as a second layer, never the only one.
- `access_log` records portal views ("seller opened v2 on Dec 16"), visible to Lance; `audit_log` records admin changes.
- Client pages: no third-party analytics or pixels. MLS photos are never stored in a repo.
- **A JavaScript password check on a static page is not private.** CMA data never lives on GitHub Pages or in any public repo.
- Seller inputs (payoff, liens, motivation) live only in the private client record (`seller_financials`). Net sheets reference them; any CMA copy shared beyond the seller excludes them.
- Private files (questionnaires, offers, photos) in private Supabase Storage with expiring signed URLs.

## 4. Decisions made early (cheap now, expensive later)
| Decision | Status |
|---|---|
| Supabase is the system of record for private data | Agreed |
| Properties and contacts are separate, joined by role | Agreed |
| Stable IDs: UUID + parcel/Tax ID on properties; MLS # on listings | Agreed |
| CMAs are versioned and frozen (comps, adjustments, market snapshot copied in) | Agreed |
| Every metric stores source, period and as-of date | Agreed |
| Public vs private field flags on property and listing data | Agreed |
| `org_id` on private tables (future product option, single org now) | Agreed |
| areas.json manifest drives communities (no per-area code) | Requested in pipeline v49 |
| Lead attribution (UTM, referrer, landing page) on every lead | Agreed — next build |
| Shared calculation library used by public tools, CMA and PDFs | Agreed. One TypeScript module on the website. Until v1.0 generates PDFs from the website, the CMA chat's Python builder follows `docs/net-sheet-spec.md` and must match its shared test cases to the dollar. |
| Upgrade Vercel Pro + Supabase Pro before the first real private CMA | Deferred by Lance until v0.9 |

## 5. Hosting and environments
- Vercel project `homesbylance` (team lance141). Production = `main`. Preview per branch; Preview has no secret keys (forms can't save there).
- Supabase project `local-with-lance` (`qelenpobkevevsvlftzm`, us-west-2).
- Resend domain localwithlance.com; sender `leads@localwithlance.com`.
- Secrets live only in Vercel env vars; Lance pastes them; never committed.
- Backups: Supabase Pro daily backups once client data exists (required before v0.9).

## 6. Reuse map
| Exists | Reused for |
|---|---|
| Report data (data.json, cma-rates, history) | CMA "Your Market", adjustments, dashboard market section, homepage market section, subscriptions |
| Report embed + brand components | CMA and property-site look |
| LeadForm + /api/lead | Intake for every CTA; becomes contact creation |
| Schema.org, sitemap, IndexNow, seo-sync | Property sites, Academy lessons, question pages |
| Market Read logic + labels (`marketLabels.ts`) | CMA narrative, dashboard commentary drafts |
