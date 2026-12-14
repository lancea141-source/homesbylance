# Integrations — Local with Lance

Rule: never build a dependency on unverified API access. Manual entry, CSV imports and approved exports first; automate later without rebuilding. Last reviewed 2026-12-14 (from current knowledge — verify terms before building each one).

| Integration | Available / API | Authorized data & licensing | Cost | Limitations | Automate | Manual first |
|---|---|---|---|---|---|---|
| **WFRMLS / UtahRealEstate.com** | CSV export today; RESO Web API under Lance's vendor agreement | Display rules for a private online CMA (solds, expired/withdrawn, photos, attribution) — **email sent for written confirmation** (reminder set 2026-12-14). Lance's position: private one-on-one CMA may show all. | Included in vendor agreement / dues | Export CAPTCHA; API parked | Nightly pull of listings → `mls_listings` | Monthly CSV → pipeline v49 → comps.csv → import |
| **Pipeline (Apps Script v48.2.5 → v49)** | Live | Lance's MLS data; public output = aggregates only | Free | Apps Script quotas, manual export step | Already publishes + seo-sync Action | — |
| **GitHub** | Live | Public repo tm-market-update; private repo market-data (v49) | Free | Pages only for public repo | Action triggers site refresh | — |
| **Supabase** | Live (free) | System of record | Free → Pro $25/mo before v0.9 | Free tier: no backups, pauses when idle | — | — |
| **Vercel** | Live | Hosting | Hobby → Pro $20/mo (commercial use) before v0.9 | Hobby is non-commercial | — | — |
| **Resend** | Live | Lead alerts; later subscriber email (Broadcasts) | Free ≤3k/mo | Consent + unsubscribe required for marketing email | Alerts, weekly seller reports | — |
| **Zillow / Showcase** | **No public listing-stats API** | Agent dashboard only | Showcase per listing | Views/saves not pullable | — | Weekly manual entry in admin |
| **Showing service** (ShowingTime or brokerage tool) | Usually export or email | Brokerage account | Brokerage | Varies | Parse feedback emails later | Manual entry |
| **Google Analytics 4** | API | Site traffic | Free | Consent banner if expanded tracking | Property-site visitors → dashboard | — |
| **Google Search Console** | API | Verified | Free | 2–3 day lag | Admin SEO panel | — |
| **Bing Webmaster / IndexNow** | API | Verified / live | Free | — | Already pinging | — |
| **YouTube Data API** | API | Lance's channel | Free (quota) | Quota limits | Pull video list + stats | Paste link in sheet 🎥 cell (works today) |
| **HeyGen** | API | Lance's account | Existing plan; API extra | Credits | Lesson/report video drafts | Manual export |
| **Canva** | Connect API (limited) | Lance's account | Existing plan | Template-based | Branded card generation later | Manual |
| **Google Drive / Calendar** | API | Lance's account | Free | OAuth setup | Appointment info, document storage | Manual links |
| **CRM / transaction management** | Depends on brokerage tools | Brokerage | Varies | Unknown | Later | Supabase contacts + manual |
| **Utah parcel service (UGRC)** | Public API | Public parcel data | Free | Coverage gaps | Lat/lon in pipeline v49 | — |
| **Maps** (MapLibre/Mapbox) | API | — | Free at current volume | Usage tiers | CMA + property maps | — |

Expected new monthly spend once client data is live: **~$45/mo** (Vercel Pro + Supabase Pro). Nothing else paid without Lance's approval.
