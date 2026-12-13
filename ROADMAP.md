# Roadmap — Local with Lance

Framework: **FOUND → FOLLOWED → HIRED.** Every major page should ATTRACT, CONNECT, TEACH, POSITION or INVITE — and always offer a next step (no pop-ups, no forced registration).

Status: Planned · In progress · Implemented · Tested · Deployed · Verified in production · Blocked

## Now — stabilize (v0.7.x)
| Item | Status |
|---|---|
| v0.7 SEO + automation | Deployed — verifying in production |
| v0.7.1 full report design, CMA pages, labels, Market Read, valuation form, docs | Implemented — preview |
| Form tests on every lead form | In progress |

## Next — Option B: pipeline publishes full report data (v0.8)
Lance updates the Apps Script in the Market Reports project per `docs/pipeline-data-spec.md`; the site then renders Direction, The Deal, concessions and data-quality flags natively and uses them in the Market Read, homepage and guides. Embed stays as fallback.

## Phase 5 — Homepage + neighborhoods (proposal first, no redesign without review)
- Live market intelligence block (TM + Lehi Index, latest report links).
- Testimonials: individual client quotes (needs Lance's approved quotes).
- Academies entry points; "why work with Lance" (engineer, numbers, Top 500 × 3).
- Guides progressively add: videos, amenities, verified schools, parks/trails, builders, restaurants + Lunch with Lance, FAQs, valuation CTA, reciprocal report links.
- Goal: #1 resource and listing agent for Traverse Mountain.

## Phase 6 — Academies (architecture only; content from Lance + ChatGPT)
- Routes: `/buyers-academy/[lesson]`, `/sellers-academy/[lesson]`, `/investors-academy/[lesson]` (permanent URLs for QR codes).
- Lesson schema: id, title, academy, order, description, videoId, thumbnail, article, key takeaways, Lance's Take, FAQs, downloads, related, prev/next, CTA, status, updated, SEO.
- Content stored as files in the repo (MDX or JSON) first; CMS only if volume demands it.
- Companion publications: BEFORE YOU BUY / SELL / INVEST.

## Phase 7 — Seller experience ("Marketing gets people to look. Pricing gets people to buy.")
- Public seller resources (pricing strategy, marketing, staging, first 7 days, offers, net proceeds).
- Pre-listing package; private CMA page per seller (unlisted + noindex + access link/password).
- Seller dashboard: manual entry first; MLS data under the WFRMLS vendor agreement; Zillow has no public listing-stats API — confirm licensing before building.

## Phase 8 — Marketing
FOUND · FOLLOWED · HIRED content plan; every page gets an appropriate next step.

## Phase 9 — Private admin (/admin)
Project tracker, content production, business metrics (GSC, Bing, YouTube, leads). After the Academies; must not delay production work.
