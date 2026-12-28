# Local with Lance — Product Vision

**Turning Real Estate Information into Better Decisions.**
*The better you understand real estate, the better decisions you'll make.*

Source: Lance's master vision + additional recommendations (developed with ChatGPT), consolidated by Claude 2026-12-14. This is the north star; ROADMAP.md says what gets built when.

---

## 1. The objective
- **Now:** win more listings and give those sellers an exceptional experience.
- **Long term:** a complete real estate intelligence, education, marketing and client-experience platform — for Lance's business first, with the option to become a product for other agents later (no multi-tenant SaaS build now).

The two sentences we're designing for:
> "I've never had anyone explain my home's value, my competition, my options and their marketing strategy like Lance just did."
> "I know exactly what's happening with my home, what Lance is doing, what buyers are saying and what our next move should be."

## 2. Who Lance is
Utah Realtor® (URE/WFRMLS) with Jason Mitchell Real Estate · engineer · numbers guy · entrepreneur · Utah local · Top 500 Realtor in Utah, 3 consecutive years · has helped people buy hundreds of homes.
Buyer-side experience is the edge on the listing side: **"I don't sell houses. I watch your face."**
Focus: Traverse Mountain and Lehi first. Positioning: **Proudly serving buyers, sellers and investors throughout Utah.**

## 3. Business model — FOUND → FOLLOWED → HIRED
| Stage | Means |
|---|---|
| FOUND | Google, Bing, AI search, YouTube, social, market reports, guides, education, community content, property marketing |
| FOLLOWED | Academies, monthly market updates, subscriptions, Lunch with Lance, Living Local, stories, tools |
| HIRED | Home valuations, private CMAs, listing/buyer consultations, investor analysis, seller marketing plans, testimonials, transparent reporting |

Every major public page has an intentional next step. No aggressive pop-ups or forced registration.

Content objectives for every piece: **ATTRACT** (Only 3 Homes Sold?!) · **CONNECT** (Lunch with Lance) · **TEACH** (months of inventory) · **POSITION** (how I value your home) · **INVITE** (let's analyze your home).

## 4. Platform components
| Component | Purpose |
|---|---|
| Public website | Discovery, credibility, lead generation |
| Market intelligence | MLS-based reports, Market Index, CMA adjustments, archives |
| Academies | Buyers / Sellers / Investors (+ Relocation) education |
| Private client portals | Pre-listing package, private CMA, seller dashboard, offers, transaction |
| Property marketing websites | One site per listing |
| Admin dashboard | Run the business and the platform |

Information is entered once and reused.

## 5. Pricing philosophy (core of the brand)
**Marketing gets people to look. Pricing gets people to buy.**
*A beautiful house overpriced is ugly. An ugly house priced right is beautiful.*
Technology should support informed, collaborative pricing conversations — never decide the price. Statistical models support Lance's judgment; they never set a final list price without his review.

## 5b. Four front doors
`/` (learn about Lance) · `/before-we-meet` (listing appointment scheduled) · `/welcome` (new client) · `/portal` (monitor the transaction). Details and status: ROADMAP.md → Client journey.

## 6. The seller journey
Inquiry → Personalized pre-listing package → Seller questionnaire → Property preview → **Private interactive CMA** → Listing consultation → Preparation & staging → Marketing launch → **Live seller dashboard** → Pricing/strategy reviews → **Offer comparison** → Under contract → Closing → Ongoing homeowner relationship.

### 6.1 Pre-listing package
Personalized welcome page ("John and Mary, let's talk about selling your home"): address, photo, welcome message, personal video, appointment info, Lance's approach, Sellers Academy links, seller questionnaire (why/where/when, ideal outcome, concerns, past experience, expectations, communication), property questionnaire (upgrades, systems, features, views, favorite things, what buyers might overlook). Generated from the admin in a few clicks. Answers feed the CMA, marketing plan and property site where approved.

### 6.2 Private interactive CMA (highest priority product)
1. **Your Home** — facts by level, basement finished/unfinished, beds, baths, garage, lot, year, condition, improvements; Lance corrects data, homeowner can suggest corrections.
2. **Your Market** — Market Index, supply, DOM, sales trends, concessions, new construction, the month's video.
3. **Your Competition** — actives, pending, sold, expired, withdrawn, new construction + builder incentives; map, cards, photos; Lance's commentary. *"If I were representing a buyer today, which homes would I show them instead of yours?"* — includes monthly-payment comparisons and a price-positioning chart.
4. **Adjusting the comparables** — each comp: original price, each adjustment + explanation, adjusted value, confidence, relevance, Lance's assessment. Adjustments are labeled **statistical** (from cma-rates) or **professional judgment**. Lance controls selection, adjustments, weighting, conclusions.
5. **Understanding your value** — range with evidence, confidence and limitations. No false precision.
6. **Pricing strategy / simulator** — scenarios (aggressive / competitive / upper range) with a slider: competing homes, buyer search brackets, carrying costs (interest, taxes, insurance, HOA, utilities, maintenance — separate from principal that builds equity), concessions, potential reductions, net proceeds. Days-to-sell or probabilities only when the data supports them; otherwise clearly labeled hypothetical.
7. **What you'll walk away with** — editable net sheet, side-by-side scenarios, printable; estimates clearly distinguished from settlement figures.
8. **My recommendation** — written and/or video.

A printed CMA is generated from the same approved version. Every CMA is versioned and reproducible.

**Agreed with the CMA chat (2026-12-14):**
- **Summary card first:** value range, recommended list price, confidence, version + date. Sections 1–8 follow.
- **Confidence = High / Medium / Low** from: number of passing solds (≥4 = no penalty), average similarity, spread of adjusted values, any "loose match". The reason is shown in one line.
- **Version stamp on every page and the PDF:** "CMA v2 · Dec 14, 2026 · data through Nov 2026". Older versions are visible to Lance only.
- **Utah net sheet:** see docs/net-sheet-spec.md. Scenarios = Conservative / Recommended / Optimistic, so the net sheet and the pricing trio always match.
- **"Your Market" uses the subject's segment** (price band + type) with a sample count on every stat; segments under 5 sales are shown with a small-sample warning (Option B, decided 2026-12-14).

### 6.3 Preparing the home
Property-specific task list (declutter, clean, repairs, landscaping, staging, lighting, photo prep, showings, disclosures) with photos, notes, priority, owner, due date, status. Tasha previews homes and gives staging recommendations.
**Notes from the Owners** — "If you could walk a buyer through your home, what would you want them to know?" → printable framed cards ("Sit down. Make yourself comfortable. Fall in love with our home like we did.") and, if approved, property-site content.

### 6.4 Property marketing website
`localwithlance.com/homes/<address>`: photos, video, virtual tour, floor plans, details, map, neighborhood, highlights, Notes from the Owners, open houses, brochure, showing request, QR, structured data. Never contains private seller information.

### 6.5 Marketing system — "a machine gun of silver bullets"
Preparation (pricing, staging, photo/video, floor plans, copy, site, social, print, QR) · Launch (MLS, Zillow Showcase where available, site, YouTube, Facebook, Instagram, TikTok, KSL, email, paid, agent outreach, neighborhood, open house) · **PICK YOUR NEIGHBOR** campaign · open-house experience with registration, feedback, follow-up, seller reporting · launch sequencing (pre-launch statuses only as MLS/brokerage rules allow — never assumed).

### 6.6 Live seller dashboard — "Sellers should be able to see the numbers."
Performance (views, saves, site visitors, showing requests/completed, open-house visitors, offers) with **source, period (weekly vs cumulative) and last-updated on every metric**; marketing activity; buyer engagement and feedback; competitive activity; Lance's written/video assessment.
**First 7 days** diagnostics (high views/few showings → price, presentation or perceived value, etc.) prompt investigation — never an automatic "reduce the price." Reporting: daily internal week 1, 72-hour review, day-7 strategy review, weekly seller report, event alerts, pricing milestones.

### 6.7 Offers, contract, after closing
Side-by-side offer comparison with net proceeds and risks ("the highest offer may not be the best"), printable. Transaction milestones from verified information, complementing the brokerage's systems. After closing: annual reviews, value updates, neighborhood updates, maintenance, providers, events, referrals.

## 7. Market intelligence (competitive advantage)
Monthly + historical reports, Market Index, supply, velocity, momentum, sale-to-list, DOM, concessions, inventory, pending, new vs resale, property types, price ranges, seasonality, statistical adjustments, written market read, monthly video. Levels over time: state → county → city → community → subdivision → neighborhood → property type → price range → property.
One validated source feeds everything: website reports, written read, video script → YouTube → shorts, search notifications, subscriber updates, guides, seller dashboards, CMAs. Human review for interpretation and anything published externally.
Future research: **cost of overpricing** — relationships between initial price, reductions, time on market and net proceeds, with statistical observations kept separate from causal claims.

## 8. Education
Buyers / Sellers / Investors Academies with companion guides **BEFORE YOU BUY / SELL / INVEST**, plus a future Relocation Center. Each lesson: permanent URL, HeyGen + YouTube video, article, printable, QR, FAQs, related lessons, next step. Lessons surface at the moment they matter (reviewing a CMA → "How is my home valued?"; considering an offer → "Why the highest offer may not be best").
Question-based pages from real client questions ("What is my finished basement actually worth?", "Why isn't my house selling?", "How much will I walk away with?").
Public demo: **"What actually makes your home worth more?"** using published local adjustment data, ending in an invitation for a personalized analysis.
Calculators (public and private, same formulas): seller net, cost of waiting, cost of overpricing, reductions, concessions, offers; payment, affordability, rent vs buy, buydowns, new-construction incentives, cash to close; cap rate, cash flow, cash-on-cash, ROE, appreciation, break-even, sensitivity. Editable assumptions, visible formulas, disclosures.

## 9. Relationship and subscriptions
Subscribe by neighborhood, city, property type, price range, new construction, investing, homeownership; eventually a personalized property update. Opt-in consent and one-click unsubscribe.

## 10. Search and AI visibility: SEO · AEO · GEO (CORE requirement, 2026-12-28)
**SEO:** Google shows the site. **AEO:** AI answers questions with Lance's content. **GEO:** AI knows and recommends Lance by name. Built into every page and release, not added later. Checklist: docs/visibility-checklist.md.

Clear authorship and author profile, consistent business identity, structured data, original research, permanent historical archives, published methodology, accurate dates, transcripts, internal linking, canonicals, sitemaps, IndexNow, GSC, Bing, AI-crawler access, AI-citation monitoring. **No thin, auto-generated community pages** — a community page ships only with real data and real content.

## 11. Measuring success
Discovery → engagement → outcome, with UTM/lead-source attribution: traffic, search/AI visibility, report readership, Academy and video engagement, inquiries, valuation requests, CMAs created, appointments, signed listings and conversion rate, showings, offers, contracts, closings, referrals, repeat clients, revenue.

## 12. Privacy
Private: seller identities, contact info, finances, payoffs, motivations, circumstances, questionnaires, CMAs, showing feedback, offers, transaction details, internal notes. Requires authentication, server-side authorization, per-property permissions, revocable access, private storage, access logging, retention rules, and exclusion from search. **A hidden URL or noindex alone is not protection.** Nothing private in public repos or static builds.

## 13. Design
Professional, personal, approachable, sophisticated, clean, analytical, mobile-first. Charts, maps, photos, comparison tables, calculators, plain English.
**Brand palette (confirmed by Lance 2026-12-14):** Terracotta `#C0652A` · Olive `#6B7A3A` · Navy `#2F3E46` · Camel `#C2A178` · Cream `#F4EDE4`. (The GPT draft listed forest green/charcoal/sage/gold — not used.)

## 14. Product principles — every feature must do at least one
1. Help people make better real estate decisions.
2. Establish Lance's expertise and credibility.
3. Help people discover Lance.
4. Convert interest into meaningful conversations.
5. Improve the client experience.
6. Reduce repetitive administrative work.
7. Produce measurable business value.

Prefer reusable infrastructure, validated data, simple workflows. Manual first, automate later without rebuilding. Don't build features just because the technology makes them possible.
