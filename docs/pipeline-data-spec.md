# Pipeline data spec — "Option B" (for the Market Reports project)

**Version:** spec v1.0 · 2026-12-13 · target pipeline **v49.0**
**Who:** Lance implements in the Market Reports Apps Script project. The website (localwithlance.com) reads these fields.
**Rule:** only ADD fields to `data.json` (latest) and `history/YYYY-MM/data.json`. Don't rename or remove existing fields. The site uses each new block when it's present and falls back to the embedded report when it isn't, so this can ship one block at a time.

Everything below is already computed for the HTML report — this just writes the same numbers into `data.json`.

## 1. `period` — label every statistic (required first)
```json
"period": {
  "reportMonth": "2026-11",
  "window3": { "start": "2026-09", "end": "2026-11" },
  "window12": { "start": "2025-12", "end": "2026-11" },
  "comparison": { "start": "2025-09", "end": "2025-11", "basis": "resale only" }
}
```

## 2. `labels` — the pipeline's own classifications (single source of truth)
```json
"labels": {
  "indexBands": { "buyers": 35, "leaningBuyers": 45, "balancedMax": 55, "leaningSellers": 65 },
  "indexLabel": "Balanced",
  "supplyLabel": "Buyer's Market",
  "bottomLine": "Near equilibrium — read both numbers together."
}
```
Validation the pipeline should do before publishing: `indexLabel` must match `index` under `indexBands`; `supplyLabel` must match `moi` (<4 / 4–6 / >6).

## 3. `direction` — Market Direction vs. the same months a year ago (resale only)
```json
"direction": {
  "verdict": "softening",              // "softening" | "steady" | "strengthening"
  "headline": "Market softening",
  "summary": "2 of 3 measures point to a softer market than a year ago, and none point the other way.",
  "measures": [
    { "key": "saleToOriginalList", "now": -6.6, "yearAgo": -5.3, "unit": "pct", "trend": "softer" },
    { "key": "priceCutShare",      "now": 0.8,  "yearAgo": 0.5,  "unit": "share", "typicalCutPct": 6, "trend": "softer" },
    { "key": "daysToSell",         "now": 71,   "yearAgo": 60,   "unit": "days", "trend": "same" },
    { "key": "vsPriceTrend",       "now": -5.2, "yearAgo": -2.1, "unit": "pct", "trend": "softer" }
  ],
  "sellers": "Price to the last 90 days of sales, not last spring ...",
  "buyers": "You have more room to negotiate than a year ago ..."
}
```

## 4. `supply` — the math behind months of supply
```json
"supply": { "active": 67, "salesPerMonth3": 10, "moi3": 6.7, "salesPerMonth12": 26, "moi12": 2.5 }
```

## 5. `deal` — The Deal, last 3 months
```json
"deal": {
  "listToContractDays": 46.5,
  "contractToCloseDays": 31,
  "concessionShare": 0.53,
  "typicalConcession": 15000,
  "typicalConcessionPct": 1.4
}
```

## 6. `ppsfBySegment` — price per sq ft by segment (12 months)
```json
"ppsfBySegment": [ { "label": "Resale — Single Family", "type": "resale", "style": "single-family", "ppsf": 223, "n": 113 } ]
```
`type` = resale | new-construction; `style` = single-family | townhome | condo. (Distinguishes new construction from resale and single-family from townhome.)

## 7. `monthly` — sales by month (already in `trend`; add type split)
```json
"monthly": [ { "month": "2026-11", "n": 3, "resale": 2, "newConstruction": 1 } ]
```

## 8. `quality` — data-quality flags (pipeline decides, site displays)
```json
"quality": {
  "smallSampleMonth": true,          // reportMonth sales < 5
  "smallSample3": false,             // 3-month sales < 5
  "unusualChanges": [ { "metric": "medPrice3", "changePct": 18.2, "note": "vs prior edition" } ],
  "complete": true                   // false = partial/mid-month run
}
```
Guard: if `complete` is false, **don't overwrite** the latest `data.json` / `index.html` — publish to a draft path instead. Never overwrite an existing `history/YYYY-MM/` folder unless `complete` is true.

## 9. `videoUrl` — the month's YouTube link (yellow 🎥 cell)
`"videoUrl": "https://youtu.be/RDnnkQIqtOc"` (the seo-sync GitHub Action fills this in today if missing).

## 10. Manual commentary
Keep it in the website repo (`src/content/commentary.ts`) so pipeline runs never overwrite it. No pipeline change needed.

## After Lance ships v49
Tell Claude "pipeline v49 is live" — the site will render Direction, The Deal, supply math and quality flags natively, and the Market Read will use them.
