# Changelog — Local with Lance (localwithlance.com)

Status words used across these docs: **Planned · In progress · Implemented · Tested · Deployed · Verified in production · Blocked**.
"Implemented" means the code exists. It is not "Verified in production" until someone has checked the live site.

## Docs — 2026-12-28b (no code changes)
- Direction recorded: "Lance OS" (own contacts, texting, homeowner digest, automations), staged v0.8 → v1.x in ROADMAP.

## Docs — 2026-12-28 (no code changes)
- Search & AI visibility (SEO · AEO · GEO) made a CORE requirement: PRODUCT_VISION §10, ROADMAP core section, new docs/visibility-checklist.md (release block, page checklist, profile identity table, monthly AI prompts). About Lance page approved for v0.8.

## v0.7.7 — 2026-12-15
- Site description is now Lance's: "Buying, selling or investing in Utah real estate? I'll help you understand the market, see your options clearly and make the best decision for YOU."
- Docs: MLS display question resolved; CMA pages shared by unlisted link (no login); net sheet off by default, payoff box blank and never saved.

## v0.7.6 — 2026-12-15
- Statewide brand, Lehi-based (GPT proposal, approved): site title "Local with Lance | Lance Anderson, Utah Realtor®"; description "Based in Lehi, helping buyers, sellers and investors throughout Utah…"; default share image "Utah Real Estate"; homepage line "Based in Lehi. Helping buyers and sellers throughout Utah."
- Structured data areaServed adds Mapleton, Logan, Tooele, Grantsville, Stansbury Park and Tooele, Cache counties + Utah. Contact page and llms.txt updated.
- Short link: /about-you → All About You form.

## v0.7.5 — 2026-12-15
- /welcome: **"What You Can Expect From Me"** (Lance's 4 commitments, client first, then the numbers) replaces "How I work".
- /welcome: **"All About You" web form** (Lance's 8 questions + photo-sharing permission) → private Supabase table `client_profiles` (RLS, server-only) + email to Lance. Fillable PDF linked for paper.
- Welcome graphic **v1.1 style A**: white background that blends with the photo, no mountains; email version has a "Get Started" button (no QR); print insert keeps the QR (Bitly QR to come).
- Buyer's Guide: statewide "Shopping anywhere in Utah?" box listing every market (from areas.json); buyer-agent FAQ now says usually seller-paid, always negotiable.

## v0.7.4 — 2026-12-14
- New **/welcome** page (new-client front door): welcome note, "How I work", step-by-step "What happens next" for buyers and sellers, helpful links, how to reach Lance, portal teaser. Not indexed, not in the sitemap.
- **Welcome graphic v1.0** in Lance's palette with his usual headshot, the logo, an original Wasatch ridgeline, and a QR code: email PNG (1200×630, also the link-preview image), 2× PNG, and a Letter print insert PDF. Files in `/welcome/`.
- QR codes and links carry `utm_*` tags (print vs email) for v0.8 lead attribution.
- `docs/welcome-email.md`: Gmail welcome email template. `scripts/welcome-graphic/`: rebuild script.

## Docs — 2026-12-14e (no code changes)
- Client journey front doors recorded: /, /before-we-meet, /welcome, /portal.

## v0.7.3 — 2026-12-14
- Market list now comes from the pipeline's `areas.json`: all 12 published markets are live (adds Mapleton, Eagle Mountain, Tooele County, Tooele City, Grantsville, Stansbury Park); new or updated markets appear automatically. Hub groups by county; county sub-markets show "Part of …".
- **Market direction** (pipeline v49 `direction`) shown on each report: verdict, the four measures vs. the same months a year ago, seller/buyer lines, period + sample size.
- New **Past reports** page per market (`/realestate/market-report/<market>/past-reports`), linked from the hub cards, the report header and the report body; report pages show the 6 most recent.
- Archive links inside embedded reports point to the Past reports page; links to other markets resolve to the right market.
- `/api/reports-published` refreshes the market list and CMA pages too.
- Old `/realestate/market-report/tooele` redirects to Tooele City.
- seo-sync v1.1 (tm-market-update): reads areas.json; canonicals for CMA and history pages point at the new website pages.

## Docs — 2026-12-14d (no code changes)
- Option B recorded (no small-sample suppression); mailbox repo lwl-handoffs noted.

## Docs — 2026-12-14c (no code changes)
- docs/net-sheet-spec.md v1.1: 3 worked examples (TM, Lehi TH, Grantsville) from real 2026 closings; proration day count defined (close − Jan 1).
- Website work reading data.json segments waits for "pipeline v49 is live".

## Docs — 2026-12-14b (no code changes)
- Folded in CMA chat feedback: summary card, confidence rule, version stamps, view log, seller_financials table, Utah net-sheet spec (docs/net-sheet-spec.md), client-page privacy rules.
- Open decision logged: under-5 suppression on public reports.

## Docs — 2026-12-14 (no code changes)
- New: PRODUCT_VISION.md, ARCHITECTURE.md, DATA_MODEL.md, INTEGRATIONS.md.
- ROADMAP.md rewritten: Lance's 6 decisions, sized sequence (CMA after minimal admin), content tracks, manual-first table.
- PROJECT_STATUS.md and KNOWN_ISSUES.md updated.

## v0.7.2 — 2026-12-13
- Canonical tags on the 9 older pages that lacked them (series, blog, methodology, testimonials, real estate hub, homes, contact, market-report hub, each series page).
- PROJECT_STATUS.md with the homepage proposal.

## v0.7.1 — 2026-12-13 (PR #14) — Verified in production
- Reports on the website now show Lance's full GitHub Pages report design (Market Direction, The Deal, Reading the Two Numbers, $/sqft by segment, pricing model, charts) via a style-isolated embed. Native view kept as automatic fallback.
- New pages: `/realestate/market-report/{area}/cma-adjustments` and `/{area}/{YYYY-MM}/cma-adjustments` — the CMA adjustment table for every area and every archived month.
- Report links rewritten to website routes; the report's Google Form "real number" link now goes to the site's valuation form (one lead destination).
- Market Index labels unified in `src/lib/marketLabels.ts` using the pipeline v48 bands (Balanced = 45–55). Fixes "50 = Leaning sellers".
- Pipeline version removed from the consumer-facing report header.
- Market Read rewritten: What's happening · What's behind it · For buyers · For sellers. Every figure names its period; no invented causes.
- Data flags: stale data (≥3 months old), single-month sales < 5, 3-month sales < 5.
- "Lance's Take" manual commentary per report (`src/content/commentary.ts`) — survives pipeline updates; can replace the auto read.
- Breadcrumb structured data on report pages.
- Home valuation form: property address + selling timeframe; leads table gained `property_address`, `timeframe`; alert email subject shows the address.
- Project docs: PROJECT_STATUS, ROADMAP, CHANGELOG, KNOWN_ISSUES, docs/pipeline-data-spec.md.

## v0.7 — 2026-12-13 (PR #13) — Deployed
- IndexNow + `/api/reports-published` (page refresh + search-engine ping after each publish).
- Sitemap with real last-modified dates.
- RealEstateAgent schema (service areas, Google Business Profile), branded share images, VideoObject markup.
- Lehi and Draper guides; Traverse Mountain guide upgraded; full Utah Buyer's Guide.
- GitHub automation in `tm-market-update` (PR #1, seo-sync v1.0): canonical tags → website, video links → data.json, site ping.

## v0.6.1 — 2026-12-13 (PR #12) — Verified in production
- Lead env keys trimmed; migration grants service_role.

## v0.6 — 2026-12-13 (PR #11) — Verified in production
- Launched on localwithlance.com (homesbylance.com 308 → localwithlance.com).
- Lead capture: Supabase + Resend email alert (verified with a live test lead).
- Fixed site-wide canonical bug (every page pointed at the homepage).
- Draper, Herriman, Logan reports; placeholder cleanup.

## v0.5 — 2026-10-27 (PR #10)
- Native market reports from pipeline data.json with monthly archive.

## v0.4 / v0.4.1 — 2026-10-27
- White redesign, Barlow type, YouTube playlist links.
