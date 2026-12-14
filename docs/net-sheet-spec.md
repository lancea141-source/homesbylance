# Seller net sheet — shared spec (website + CMA PDF)

Version 1.1 · 2026-12-14. One formula, two implementations until the website generates the PDFs (v1.0).

**Status:** Verified — the CMA chat's PDF builder matches all 3 test cases to the dollar (2026-12-14). Next: v1.2 when a title company rate card replaces the placeholders.

## Inputs (all editable; defaults shown)
| Line | Default |
|---|---|
| Sale price | Scenario price (Conservative / Recommended / Optimistic) |
| Listing-side compensation | % of price; can be 0 |
| Buyer-side compensation | % or $; can be 0 |
| Buyer concessions (seller-paid) | $0 |
| Mortgage payoff(s) | From the private seller record |
| Other liens | $0 |
| Owner's title policy | Utah rate estimate by price |
| Settlement/escrow fee | ½ of the title company's fee |
| Property-tax proration | Estimated annual tax × days ÷ 365, where days = close date − Jan 1 (Jun 25 = 175), seller credit to buyer. Note: "Utah property taxes are billed annually in arrears, due Nov 30." |
| HOA | Dues proration + payoff-letter fee + transfer/reinvestment fee (who pays varies) |
| Repairs / credits | $0 |
| Other | $0 |
| Carrying costs to close | Optional: (mortgage interest + taxes + insurance + HOA + utilities + maintenance) per month × months |

## Formula
net = price − listing_comp − buyer_comp − concessions − payoffs − liens − title_policy − settlement_half − tax_proration − hoa_items − repairs − other − carrying_costs

## Rules
- Every output is labeled **ESTIMATE — not a settlement statement**.
- Principal paid while waiting is equity, not a cost. Only interest goes in carrying costs.
- Display rounded to the nearest $100.
- Shared test cases below: both implementations must match the exact net to the dollar.
- Rounding: prorations rounded to the whole dollar per line; compensation rounded to the whole dollar; net summed from rounded lines.

## Worked examples (test cases)
Sale price, concessions, close date, estimated tax and HOA come from 3 real 2026 closed sales (no seller identities).
**Made up:** payoffs and liens. **Placeholders** (replace when a title rate card is available): owner's title policy, ½ settlement fee, HOA fees.
Compensation of 3.0% / 2.5% is illustrative only; both are negotiable and editable.
HOA dues proration is assumed $0 (dues paid through the closing month).

### 1. Traverse Mountain single-family — closed Jun 25, 2026
| Line | Amount |
|---|---:|
| Sale price | $740,000 |
| Listing-side compensation (3.0%) | −$22,200 |
| Buyer-side compensation (2.5%) | −$18,500 |
| Buyer concessions | −$3,150 |
| Mortgage payoff (made up) | −$400,000 |
| Other liens (made up) | $0 |
| Owner's title policy (placeholder) | −$1,900 |
| ½ settlement fee (placeholder) | −$450 |
| Tax proration: $3,291 × 175/365 | −$1,578 |
| HOA payoff letter $50 + transfer fee $300 (placeholders) | −$350 |
| Repairs / other / carrying | $0 |
| **Estimated net (exact)** | **$291,872** |
| Displayed (nearest $100) | $291,900 |

### 2. Lehi townhome — closed Oct 16, 2026
| Line | Amount |
|---|---:|
| Sale price | $405,000 |
| Listing-side compensation (3.0%) | −$12,150 |
| Buyer-side compensation (2.5%) | −$10,125 |
| Buyer concessions | −$4,700 |
| Mortgage payoff (made up) | −$250,000 |
| Other liens (made up) | $0 |
| Owner's title policy (placeholder) | −$1,300 |
| ½ settlement fee (placeholder) | −$450 |
| Tax proration: $1,786 × 288/365 | −$1,409 |
| HOA payoff letter $50 + transfer fee $300 (placeholders) | −$350 |
| Repairs / other / carrying | $0 |
| **Estimated net (exact)** | **$124,516** |
| Displayed (nearest $100) | $124,500 |

### 3. Grantsville acreage — closed Nov 4, 2026
| Line | Amount |
|---|---:|
| Sale price | $885,000 |
| Listing-side compensation (3.0%) | −$26,550 |
| Buyer-side compensation (2.5%) | −$22,125 |
| Buyer concessions | −$17,700 |
| Mortgage payoff (made up) | −$450,000 |
| Other liens (made up) | −$10,000 |
| Owner's title policy (placeholder) | −$2,200 |
| ½ settlement fee (placeholder) | −$450 |
| Tax proration: $7,382 × 307/365 | −$6,209 |
| HOA (none) | $0 |
| Repairs / other / carrying | $0 |
| **Estimated net (exact)** | **$349,766** |
| Displayed (nearest $100) | $349,800 |

