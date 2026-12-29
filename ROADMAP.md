# Roadmap — Local with Lance

Last updated 2026-12-14. Vision: PRODUCT_VISION.md · Architecture: ARCHITECTURE.md · Data: DATA_MODEL.md · Integrations: INTEGRATIONS.md
Status: Idea · Approved · Planned · In development · Implemented · Tested · Deployed · Verified
Size: S (≤1 session) · M (2–3) · L (a week of sessions) · XL (multi-week)
Immediate business objective: **win more listings and serve those sellers exceptionally.**

## Decisions (2026-12-14)
1. Palette stays Terracotta/Olive/Navy/Camel/Cream.
2. Vercel Pro + Supabase Pro: wait — **required before the first real private CMA (v0.9)**.
3. MLS display in private CMA: **settled 2026-12-15**. The MLS's own CMA tool already gives clients full detail, so private CMAs may too (with the ©UtahRealEstate.com notice). Shared by **unlisted link, no login**; net sheet off by default, payoff box blank and never saved.
4. Build order: CMA right after a minimal admin/records foundation. **Approved.**
5. Tasha: no separate login yet (uses Lance's).
6. Client portal URL: `localwithlance.com/client/<address>`.

## Direction: "Lance OS", our own client system (Lance, 2026-12-28)
Our own Follow Up Boss / GoHighLevel-style system, connected to market reports, CMAs and client records. Details: lwl-handoffs DECISIONS.md.
| Ver | Lance OS piece | Size | Notes |
|---|---|---|---|
| v0.8 | Monthly "Your home & your market" email to past clients/sphere + review requests | M | GPT writes voice; Lance supplies client list (private) |
| v0.9 | Admin: contacts, timeline, tasks, smart lists | L | **Start Twilio account + A2P 10DLC registration** (Lance's own brand, new local number) |
| v0.9.x | Own two-way texting (threads, templates, consent, STOP) | M–L | Keep reseller GoHighLevel until approved |
| v1.0 | Private CMA linked to client records | L–XL | |
| v1.1 | Homeowner digest (Homebot-style): market movement + equity from Lance's last value; value only on request, Lance-reviewed | M | No public automated values |
| v1.x | Automations: follow-up plans, anniversaries, went-quiet alerts | L | Lance approves client-facing messages |

## CORE: Search & AI visibility (SEO · AEO · GEO), every release
Not a phase; it runs through every version. Checklist and monthly AI-visibility log: `docs/visibility-checklist.md`. Every release report ends with an "SEO · AEO · GEO" block.
| Item | Owner | When | Status |
|---|---|---|---|
| About Lance page (story, Top 500 × 3, credentials, Person markup, links to all profiles) | Claude builds; GPT + Lance write | **v0.8** | Approved |
| Author + dates + methodology on reports, guides, Academy | Claude | v0.8, then every page | Planned |
| Profile identity check (GBP, Zillow, Realtor.com, LinkedIn, socials) | Lance (checklist §3) | Now | Open |
| Monthly AI-visibility check (10 prompts × 6 tools) | Lance or a scheduled reminder | First week monthly, from Jan 2027 | Open |
| Third-party mentions + reviews plan | GPT + Lance | Ongoing | Open |

## Client journey — front doors (Lance, 2026-12-14)
| When | Send them to | What it is | Status |
|---|---|---|---|
| Someone wants to learn about Lance | `localwithlance.com` | Public site | Live |
| Someone schedules a listing appointment | `localwithlance.com/before-we-meet` | Pre-listing page (generic now; personalized version = pre-listing package, v1.1) | Planned |
| Someone becomes a client | `localwithlance.com/welcome` | Welcome page (buyers + sellers), welcome graphic + QR + email template | **Next: v0.7.4** (approved scope; waiting on "go") |
| Someone wants to monitor their transaction | `localwithlance.com/portal` | Login front door → their private `/client/<address>` pages (CMA, dashboard, offers, transaction) | Planned (v0.9+) |

Every printed piece, email and QR code points to one of these four. They are easy to say out loud and stay the same forever.

## Sequence
| Ver | Goal | Items | Size | Depends on | Status |
|---|---|---|---|---|---|
| v0.7.x | Stabilize | SEO, reports, forms, docs | — | — | **Verified** |
| Pipeline v49 | Data for everything | 9 data.json blocks + segments, areas.json, GPS, private comps.csv, backfill guard | L (pipeline chat) | — | Approved, awaiting "go" in Market Reports chat |
| **v0.8** | Quick wins (no login needed) | Lead attribution (UTM/referrer/landing) **S** · Author page /about with Person schema **S** · Homepage "What's happening in your market?" selector **S** · areas.json-driven communities + seo-sync reads manifest **S** · render v49 blocks natively (Direction, Deal, supply, flags) **M** · Academy route + lesson template **S** · public seller net-sheet calculator (shared calc lib) **M** | M | Native blocks + segments wait for "pipeline v49 is live" | Planned |
| **v0.9** | Admin + records foundation | Supabase Auth (magic link + 2FA) · `/admin` shell · contacts, properties, property_contacts, access_grants, audit/access logs · comps import → `mls_listings` · market_snapshots import | L | Pro upgrades; v49 comps.csv | Planned |
| **v1.0** | **Private CMA first version** | `/client/<address>/cma`: summary card + confidence + version stamp · Your Home (editable facts), Your Market, comps auto-picked by v49 rules → Lance approves/swaps/adjusts (statistical vs judgment labeled), value range, net sheet, recommendation + video, versioning, PDF from same version | L–XL | v0.9; MLS confirmation recommended | Approved |
| v1.1 | Pre-listing package | Welcome page, video, appointment, seller + property questionnaires → feed CMA | M | v1.0 portal | Approved |
| v1.2 | Property marketing sites | `/homes/<address>`: photos, video, map, highlights, Owners' notes, open houses, brochure, showing request, QR, schema | M | v0.9 records | Approved |
| v1.3 | Prep + marketing management | Prep tasks w/ photos, Notes from the Owners + printable cards, marketing checklist, PICK YOUR NEIGHBOR materials | M | v1.2 | Planned |
| v1.4 | Seller dashboard | Manual metrics (source/period/as-of), marketing activity, competition changes, Lance's assessment, first-7-days review, weekly report email | L | v1.3 | Planned |
| v1.5 | Pricing simulator + competition | Scenario slider, carrying costs vs equity, buyer-alternatives view w/ payment comparison, price-positioning chart | L | v1.0 | Planned |
| v1.6 | Offers + transaction | Offer comparison + printable, milestones | M | v1.4 | Planned |
| v1.7 | Subscriptions | Topic subscriptions, consent, monthly email from market data | M | v0.9 | Idea → Approved |
| v1.8 | Integrations | GA4/GSC panels, YouTube pull, HeyGen drafts, MLS API pull | M each | Licensing per INTEGRATIONS.md | Idea |
| v2.0 | Business platform | Content production, project tracker in admin, attribution dashboards, homeowner portal | XL | — | Idea |

## Parallel content tracks (Lance supplies content; Claude builds pages)
| Item | Size | Notes |
|---|---|---|
| Academies — Buyers/Sellers/Investors lessons | S per lesson | Permanent URLs for QR codes |
| Question-based pages | S each | e.g., "What is my finished basement worth?" |
| Public "What makes your home worth more?" demo | M | Uses published cma-rates; illustrative |
| Guides for more communities | S each | Only with real data + content (no thin pages) |
| Relocation Center | L | Later |
| Cost-of-overpricing research | XL | Needs price-change history (v49 comps) |

## Manual before automation
| Need | Manual now | Automate later |
|---|---|---|
| Comps | v49 comps.csv | WFRMLS API |
| Zillow/MLS listing stats | Enter weekly in admin | Only if an API becomes available |
| Showing feedback | Enter in admin | Parse emails |
| Videos | Paste link in sheet 🎥 cell | YouTube API |
| Seller updates | Write in admin | Drafted from metrics, Lance approves |

## Decided 2026-12-14
- **Small samples (Option B):** public reports keep showing price stats when a month or segment has fewer than 5 sales, with the small-sample warning. No suppression. v49 `segments` carry `n` and `smallSample: true` when n < 5.
- Cross-chat mailbox: `lancea141-source/lwl-handoffs` (private). DECISIONS.md there is the shared decision log.

## Highest immediate business value
1. Private CMA first version (v1.0) · 2. Lead attribution + author page (v0.8) · 3. Homepage market section (v0.8) · 4. Pre-listing package (v1.1) · 5. Property sites (v1.2)
