# Seller net sheet — shared spec (website + CMA PDF)

Version 1.0 · 2026-12-14. One formula, two implementations until the website generates the PDFs (v1.0).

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
| Property-tax proration | Prior-year annual bill × (days Jan 1 → close ÷ 365), seller credit to buyer. Note: "Utah property taxes are billed annually in arrears, due Nov 30." |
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
- Shared test cases (to add): TM single-family, Lehi townhome, Grantsville acreage. Both implementations must match them to the dollar.
