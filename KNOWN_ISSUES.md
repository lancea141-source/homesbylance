# Known issues — Local with Lance

Last updated 2026-12-14 (v0.7.2).

| # | Issue | Status | Owner | Notes |
|---|---|---|---|---|
| 1 | Draper latest report is **September 2026** | Open — data | Lance (pipeline) | Site shows the real period + a "most recent available" flag. |
| 2 | Eagle Mountain, Stansbury Park, Tooele City/County latest is **July 2026**, older format | Open — data | Lance (pipeline) | Kept off the site until refreshed; area pages offer "Ask Lance". |
| 3 | Herriman history missing 2026-09 and 2026-10; Saratoga history only 2026-09/10 | Open — data | Lance (pipeline) | Missing months simply don't appear in Past reports. |
| 4 | Preview deployments can't save leads (secret keys are Production-only) | Open | Lance | Add `SUPABASE_SECRET_KEY` + `RESEND_API_KEY` to Preview in Vercel if you want preview form tests. |
| 5 | Market Read can't use Direction / The Deal / concessions (not in data.json) | Planned — fix is "Option B" | Lance (pipeline) + Claude | Spec: `docs/pipeline-data-spec.md`. |
| 6 | Embedded report sections can't be rearranged or validated by the site | Known limitation of "Option A" | — | Goes away with Option B. |
| 7 | Videos exist only for Traverse Mountain and Lehi | By design | Lance | Pages without a video show no video box. Paste a link in the sheet's 🎥 cell to add one. |
| 8 | Repo copy of `pipeline.gs` is v34; live Apps Script is v48.2.5 | Open | Lance | Copy the live script into the Market Reports project/repo when convenient. |
| 9 | Market Index thresholds in old editions (e.g. Draper Sep 2026) use pre-v48 bands inside the embedded report | Known | — | Site labels always use v48 bands; the embedded page shows what was published. |
| 11 | Free Vercel (Hobby) plan is non-commercial; Supabase free has no backups | Open — deferred | Lance | Upgrade both before the first private CMA (v0.9). |
| 12 | Leads have no source attribution (UTM/referrer) | Planned v0.8 | Claude | Small change; worth doing early. |
| 13 | MLS display rules for private online CMA | **Resolved 2026-12-15** | Lance | The MLS's own CMA tool gives clients the same detail (photos, all statuses); private CMAs may show it with the ©UtahRealEstate.com notice. |
| 10 | Google Search Console shows discovered ≠ indexed | Expected | — | Indexing takes days–weeks; track in GSC → Pages. |
