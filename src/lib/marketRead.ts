// v0.7 — 2026-12-13 — plain-English "Market Read" for each monthly report,
// written deterministically from the edition's own numbers (no AI, no guessing),
// so every report page has real prose for search engines and readers.
import type { MarketEdition } from "@/lib/marketData";

const usd = (v: number) => "$" + Math.round(v).toLocaleString("en-US");
const pct1 = (v: number) => `${Math.abs(v).toFixed(1)}%`; // used for sale-to-list gap

function indexPhrase(i: number) {
  if (i >= 60) return "a strong seller's market";
  if (i >= 50) return "a market leaning toward sellers";
  if (i >= 40) return "a market leaning toward buyers";
  return "a buyer's market";
}

function supplyPhrase(moi: number) {
  if (moi < 3) return "tight inventory";
  if (moi < 5) return "fairly balanced inventory";
  if (moi < 7) return "inventory building toward balance";
  return "plenty of inventory to choose from";
}

export function marketRead(areaName: string, d: MarketEdition): string[] {
  const out: string[] = [];

  out.push(
    `${areaName} closed out ${d.reportMonth} as ${indexPhrase(d.index)}, with a Market Index of ${d.index} out of 100. ` +
      `At the current sales pace there are about ${d.moi.toFixed(1)} months of supply — ${supplyPhrase(d.moi)}.`
  );

  const dom = Math.round(d.medDom3);
  const stl = d.stl3;
  const stlText =
    stl >= 100
      ? `at or above list price (${stl.toFixed(1)}% sale-to-list)`
      : `about ${pct1(100 - stl)} under list price (${stl.toFixed(1)}% sale-to-list)`;
  out.push(
    `Over the last three months, ${d.sales3} homes sold with a median price of ${usd(d.medPrice3)} ` +
      `(${usd(d.medPpsf3)} per square foot). The typical home went under contract in ${dom} day${dom === 1 ? "" : "s"} and sold ${stlText}. ` +
      `That's ${d.sales12} sales over the past twelve months.`
  );

  // Segments are trailing-12-month counts (see the segment table note).
  const seg = [...d.segments].sort((a, b) => b.n - a.n)[0];
  const parts: string[] = [];
  if (seg && seg.n >= 5) {
    parts.push(
      `Over the past year the most active segment was ${seg.label.toLowerCase()}: ${seg.n} sales at a median of ${usd(seg.medPrice)}, typically ${Math.round(seg.medDom)} days on market.`
    );
  }
  // Advice follows what buyers and sellers actually feel: pace and supply.
  if (d.moi < 4 && dom <= 30) {
    parts.push("Well-priced homes are going quickly; buyers should be ready to move, and sellers who price to the adjusted comps below are in a strong spot.");
  } else if (d.moi >= 6 || dom >= 60) {
    parts.push("Homes are taking longer to sell, which gives buyers room to negotiate on price, repairs and concessions. Sellers should price to the adjusted comps below rather than last year's highs.");
  } else {
    parts.push("It's a fairly balanced market: pricing right matters more than timing. The CMA adjustment table below shows what features are actually worth here.");
  }
  out.push(parts.join(" "));

  return out;
}
