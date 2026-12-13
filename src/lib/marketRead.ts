// v0.7.1 — 2026-12-13 — Market Read: What's happening · What's behind it · What it means.
// Written deterministically from one edition's own numbers. Rules:
//  - every figure names its reporting period (single month vs 3 vs 12 months)
//  - "why" only cites what the data shows (pace, supply, price cuts) — no invented causes
//  - small samples and stale data are flagged, never hidden
// Labels come from marketLabels.ts so the read can't contradict the rest of the page.
import type { MarketEdition } from "@/lib/marketData";
import { indexBand, readingsDiffer, supplyBand } from "@/lib/marketLabels";

const usd = (v: number) => "$" + Math.round(v).toLocaleString("en-US");

export type DataFlag = { level: "info" | "caution"; text: string };

export type MarketReadOut = {
  happening: string[];
  behind: string[];
  buyers: string;
  sellers: string;
  flags: DataFlag[];
};

/** Months between a report month and today (0 = current month). */
function monthsOld(monthKey: string, now = new Date()): number {
  const [y, m] = monthKey.split("-").map(Number);
  return (now.getUTCFullYear() - y) * 12 + (now.getUTCMonth() + 1 - m);
}

export function dataFlags(d: MarketEdition, now = new Date()): DataFlag[] {
  const flags: DataFlag[] = [];
  if (monthsOld(d.monthKey, now) >= 3) {
    flags.push({
      level: "caution",
      text: `This is the most recent report available: ${d.reportMonth}. Newer data hasn't been published for this area yet.`,
    });
  }
  const month = d.trend.find((t) => t.month === d.monthKey);
  if (month && month.n < 5) {
    flags.push({
      level: "info",
      text: `Only ${month.n} home${month.n === 1 ? "" : "s"} closed in ${d.reportMonth} alone. One month that small can swing a lot, so this report leans on the 3-month window (${d.sales3} sales).`,
    });
  }
  if (d.sales3 < 5) {
    flags.push({
      level: "caution",
      text: `Small sample: ${d.sales3} sales in the last 3 months. Treat medians as directional, not precise.`,
    });
  }
  return flags;
}

export function marketRead(areaName: string, d: MarketEdition): MarketReadOut {
  const idx = indexBand(d.index);
  const sup = supplyBand(d.moi);
  const dom = Math.round(d.medDom3);
  const stl = d.stl3;
  const win3 = `3 months ending ${d.reportMonth}`;
  const win12 = `12 months ending ${d.reportMonth}`;

  const happening: string[] = [
    `${areaName}'s Market Index is ${d.index} out of 100 — ${idx.phrase}. ` +
      `Inventory alone reads ${sup.label.toLowerCase()}: about ${d.moi.toFixed(1)} months of supply at the current sales pace.`,
    `In the ${win3}, ${d.sales3} homes sold at a median of ${usd(d.medPrice3)} (${usd(d.medPpsf3)}/sq ft). ` +
      `The typical home took ${dom} day${dom === 1 ? "" : "s"} to go under contract and sold for ${stl.toFixed(1)}% of list price. ` +
      `Over the ${win12}: ${d.sales12} sales.`,
  ];

  const behind: string[] = [];
  if (readingsDiffer(d.index, d.moi)) {
    behind.push(
      `The two numbers disagree, and that's informative: months of supply only counts inventory, while the Index also weighs sales pace, price momentum and how much negotiating is happening. ` +
        (sup.lean === "buyers"
          ? "Plenty of homes are listed, but the ones that sell are still holding their price reasonably well."
          : "Inventory is tight, but buyers are pushing back on pace or price.")
    );
  }
  if (stl < 97) behind.push(`Sellers are giving up about ${(100 - stl).toFixed(1)}% off list on average — buyers are negotiating.`);
  else if (stl >= 100) behind.push("Homes are selling at or above list price — buyers aren't getting much room to negotiate.");
  if (dom >= 60) behind.push(`At ${dom} days, homes are taking a while to find buyers, which usually means pricing matters more than presentation right now.`);
  else if (dom <= 20) behind.push(`At ${dom} days, well-priced homes are moving fast.`);
  if (!behind.length) behind.push("Pace, pricing and supply are all in normal ranges — no single signal is driving this market right now.");

  const seg = [...d.segments].sort((a, b) => b.n - a.n)[0];
  if (seg && seg.n >= 5) {
    behind.push(
      `Mix matters: over the ${win12}, the busiest segment was ${seg.label.toLowerCase()} (${seg.n} sales, median ${usd(seg.medPrice)}). ` +
        `New construction and resale, and townhomes and single-family homes, each trade on their own curve — compare like with like.`
    );
  }

  const soft = idx.lean === "buyers" || idx.lean === "leaning-buyers" || sup.lean === "buyers" || dom >= 60;
  const hot = idx.lean === "sellers" || idx.lean === "leaning-sellers" || (sup.lean === "sellers" && dom <= 30);

  const buyers = hot
    ? "Get pre-approved before you tour and be ready to write a clean offer on the right home. Use the adjustment table to know what a fair price is so you don't overpay in a bidding situation."
    : soft
      ? "You have leverage. Ask for concessions or a rate buydown, write in your repair requests, and use days on market to decide how hard to push on price."
      : "Expect fair, normal negotiations. Price is negotiable on homes that have sat; well-priced homes still get attention.";

  const sellers = hot
    ? "Price to the adjusted comps, not above them — demand is there, and a sharp price usually draws the strongest offer in the first week."
    : soft
      ? "Price to today's comps rather than last year's highs, and plan for concessions. The first two weeks matter most; an overpriced home gets passed over."
      : "Pricing right matters more than timing. Prepare the home well, price to the adjusted comps, and expect a normal timeline.";

  return { happening, behind, buyers, sellers, flags: dataFlags(d) };
}
