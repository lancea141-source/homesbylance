# Project status — Local with Lance (localwithlance.com)

**Current version:** v0.7.3 · 2026-12-14
**Repo:** lancea141-source/homesbylance · **Host:** Vercel `homesbylance` · **Data:** lancea141-source/tm-market-update (GitHub Pages, pipeline v48.2.5)

## What's live (verified in production 2026-12-13)
| Area | Status |
|---|---|
| localwithlance.com (homesbylance.com + www → 308) | Verified in production |
| Search Console (domain property, sitemap 64→68 URLs) · Bing (imported, sitemap) | Verified |
| IndexNow (key file + publish ping, 200/202 responses) | Verified |
| seo-sync GitHub Action: 57 report pages canonical → localwithlance.com, TM video → data.json, site refresh | Verified (run 49149204120) |
| Reports in Lance's full design: 6 areas, every archived month, market + CMA tables | Verified |
| v48 Market Index labels; pipeline version hidden; Market Read with labeled periods + data flags | Verified |
| Lead capture: 7 forms (contact, buyer's guide, homes alerts, Lehi/Draper/TM guides, home value with address + timeframe) → Supabase + email to both inboxes | Verified; test rows deleted |
| Internal links: 68 sitemap pages + 116 linked paths, 0 broken | Verified |
| Canonical on every page | Verified (v0.7.2) |
| TM video + VideoObject on the TM report | Verified |
| 12 markets from areas.json, Market direction, Past reports pages (v0.7.3) | Verified |

## Most recent change
v0.7.3 — market list comes from the pipeline's areas.json (12 markets live; new ones appear automatically), Market direction on v49 reports, Past reports page per market. seo-sync v1.1 reads areas.json. All verified in production 2026-12-14.

## Product docs (2026-12-14)
PRODUCT_VISION.md (north star) · ARCHITECTURE.md · DATA_MODEL.md · INTEGRATIONS.md · ROADMAP.md (sequence, sizes, decisions).

## Where things stand
- **Exists & verified:** see table above.
- **Needs correction:** stale pipeline areas (KNOWN_ISSUES #1–3); repo pipeline.gs is v34.
- **Agreed to build:** pipeline v49 → v0.8 quick wins → v0.9 admin/records → v1.0 private CMA (ROADMAP.md).
- **Future possibilities:** subscriptions, simulator, offers, Relocation, content system, product for other agents.

## Queued next
1. **Pipeline v49** (Market Reports chat) — data.json blocks, areas.json, GPS, private comps.csv.
2. **v0.8 quick wins** — lead attribution, author page, homepage market section, native v49 blocks, net-sheet calculator.
3. **v0.9 → v1.0** — admin/records, then the private CMA.

## Homepage proposal (Phase 5) — for review, not built
Order, top to bottom:
1. **Hero:** "Traverse Mountain & Lehi real estate, run by the numbers." Headshot, one line on the engineer background, two buttons: *What's my home worth?* · *Latest market report*.
2. **Live market strip:** TM + Lehi Market Index (v48 band), months of supply, median price, "data through" month. Auto-updates from the pipeline.
3. **This month's video** (TM or Lehi, whichever is newest).
4. **Proof:** Top 500 × 3, review count + 3 individual client quotes (needs Lance's approved quotes), Google Business link.
5. **Learn:** Buyer's / Seller's / Investor's Academy cards (once Phase 6 exists; until then, the guides).
6. **Neighborhoods:** TM, Lehi, Saratoga Springs, Draper, Herriman cards → guide + report.
7. **Contact:** call/text + short form. No pop-ups.
Open questions: which testimonials to use; is "The Series" (jerky, peaches, etc.) still on the homepage or moved to a lifestyle section?

## Needs Lance
- Send the MLS display-rules email (reminder set for Dec 14, 10:30 AM).
- Upgrade Vercel Pro + Supabase Pro before v0.9.
- Add `SUPABASE_SECRET_KEY` + `RESEND_API_KEY` to the **Preview** environment in Vercel (optional; enables form tests on previews).
- Delete `NEXT_PUBLIC_BUILD_MODE` in Production when ready to hide the build banner.
- Refresh pipeline data: Draper (Sep), Herriman (Sep/Oct history), Eagle Mountain / Stansbury / Tooele (July).
- Pipeline v49 (Option B) in the Market Reports project.
- Approve homepage proposal; supply testimonials.
