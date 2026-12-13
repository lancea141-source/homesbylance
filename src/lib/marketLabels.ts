// v0.7.1 — 2026-12-13 — the ONLY place classification labels are defined.
// Bands match the pipeline's v48 reports ("50 = neutral"):
//   Market Index: Buyer's < 35 · Leaning buyers 35–44 · Balanced 45–55 · Leaning sellers 56–64 · Seller's 65+
//   Months of supply (industry standard): Seller's < 4 · Balanced 4–6 · Buyer's > 6
// The two can disagree on purpose: supply counts only inventory; the Index also
// weighs sales pace, price momentum and negotiation signals.

export type Lean = "buyers" | "leaning-buyers" | "balanced" | "leaning-sellers" | "sellers";

export function indexBand(index: number): { lean: Lean; label: string; phrase: string } {
  if (index < 35) return { lean: "buyers", label: "Buyer's market", phrase: "a buyer's market" };
  if (index < 45) return { lean: "leaning-buyers", label: "Leaning buyers", phrase: "a market leaning toward buyers" };
  if (index <= 55) return { lean: "balanced", label: "Balanced", phrase: "a balanced market" };
  if (index < 65) return { lean: "leaning-sellers", label: "Leaning sellers", phrase: "a market leaning toward sellers" };
  return { lean: "sellers", label: "Seller's market", phrase: "a seller's market" };
}

export function supplyBand(moi: number): { lean: "buyers" | "balanced" | "sellers"; label: string } {
  if (moi < 4) return { lean: "sellers", label: "Seller's market" };
  if (moi <= 6) return { lean: "balanced", label: "Balanced" };
  return { lean: "buyers", label: "Buyer's market" };
}

/** Do the two readings point in opposite-ish directions? */
export function readingsDiffer(index: number, moi: number): boolean {
  const i = indexBand(index).lean;
  const s = supplyBand(moi).lean;
  if (s === "balanced") return i === "buyers" || i === "sellers";
  if (s === "buyers") return i !== "buyers" && i !== "leaning-buyers";
  return i !== "sellers" && i !== "leaning-sellers";
}
