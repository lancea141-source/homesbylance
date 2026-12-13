// v0.7 — 2026-12-13 — plain-English "Market Read" for each monthly report,
// written deterministically from the edition's own numbers (no AI, no guessing),
// so every report page has real prose for search engines and readers.
import type { MarketEdition } from "@/lib/marketData";
import { monthLabel } from "@/lib/marketData";

const usd = (v: number) => "$" + Math.round(v).toLocaleString("en-US");
const pct1 = (v: number) => `${Math.abs(v).toFixed(1)}%`;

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

/** Year-over-year change in the monthly median, using the trend series (>= 3 sales per month). */
function priceTrend(d: MarketEdition): { change: number; from: string; to: string } | null {
  const pts = d.trend.filter((t) => t.medPrice > 0 && t.n >= 3);
  if (pts.length < 6) return null;
  const first = pts[0];
  const last = pts[pts.length - 1];
  if (first.month === last.month) return null;
  return { change: ((last.medPrice - first.medPrice) / first.medPrice) * 100, from: first.month, to: last.month };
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

  const t = priceTrend(d);
  const seg = [...d.segments].sort((a, b) => b.n - a.n)[0];
  const parts: string[] = [];
  if (t) {
    const dir = t.change >= 0.5 ? "up" : t.change <= -0.5 ? "down" : "roughly flat";
    parts.push(
      dir === "roughly flat"
        ? `The monthly median has held roughly flat from ${monthLabel(t.from)} to ${monthLabel(t.to)}.`
        : `The monthly median is ${dir} ${pct1(t.change)} from ${monthLabel(t.from)} to ${monthLabel(t.to)}.`
    );
  }
  if (seg && seg.n >= 3) {
    parts.push(
      `The most active segment was ${seg.label.toLowerCase()} (${seg.n} sales, median ${usd(seg.medPrice)}, ${Math.round(seg.medDom)} days on market).`
    );
  }
  if (d.index >= 50) {
    parts.push("Sellers who price to the adjusted comps below are still selling quickly; buyers should expect competition on well-priced homes.");
  } else {
    parts.push("Buyers have more room to negotiate on price, repairs and concessions; sellers should price to the adjusted comps below rather than last year's highs.");
  }
  out.push(parts.join(" "));

  return out;
}
