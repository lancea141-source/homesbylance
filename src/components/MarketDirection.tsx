// v0.7.3 — 2026-12-14 — Market Direction from pipeline v49 data.json (`direction`).
// Same months, one year apart, resale only — so normal seasonal swings don't read as a shift.
import type { Direction, DirectionMeasure, ReportPeriod } from "@/lib/marketData";
import { monthLabel } from "@/lib/marketData";

const shortMonth = (key: string) => monthLabel(key).replace(/^(\w{3})\w*/, "$1");

const pct = (v: number) => `${Math.abs(v).toFixed(1)}%`;

function underOver(v: number, what: string): string {
  if (Math.abs(v) < 0.05) return `right at ${what}`;
  return `${pct(v)} ${v < 0 ? "under" : "over"} ${what}`;
}

function inTen(share: number): string {
  return `${Math.round(share * 10)} in 10`;
}

/** Plain-English line for one measure; null when there's nothing to say. */
function measureLine(m: DirectionMeasure): string | null {
  if (m.now === null || m.now === undefined) return null;
  const ya = m.yearAgo;
  switch (m.key) {
    case "saleToOriginalList":
      return `Homes sold ${underOver(m.now, "their first asking price")}.${
        ya !== null && ya !== undefined ? ` A year ago: ${underOver(ya, "it")}.` : ""
      }`;
    case "priceCutShare":
      return `${inTen(m.now)} sellers cut their price before selling${
        m.typicalCutPct ? `; the typical cut was ${m.typicalCutPct.toFixed(1)}%` : ""
      }.${ya !== null && ya !== undefined ? ` A year ago: ${inTen(ya)}.` : ""}`;
    case "daysToSell":
      return `The typical home took ${Math.round(m.now)} days to sell.${
        ya !== null && ya !== undefined ? ` A year ago: ${Math.round(ya)}.` : ""
      }`;
    case "vsPriceTrend":
      return `Recent sales closed ${underOver(m.now, "the long-run price trend")}.${
        ya !== null && ya !== undefined ? ` A year ago: ${underOver(ya, "it")}.` : ""
      }`;
    default:
      return null;
  }
}

const TREND: Record<string, { mark: string; label: string; cls: string }> = {
  softer: { mark: "▼", label: "softer", cls: "text-terracotta" },
  stronger: { mark: "▲", label: "stronger", cls: "text-olive" },
  same: { mark: "■", label: "about the same", cls: "text-navy/45" },
};

const VERDICT_CLS: Record<string, string> = {
  softening: "bg-terracotta text-white",
  strengthening: "bg-olive text-white",
};

export default function MarketDirection({
  direction,
  period,
  areaName,
}: {
  direction: Direction;
  period?: ReportPeriod;
  areaName: string;
}) {
  const lines = direction.measures
    .map((m) => ({ m, text: measureLine(m) }))
    .filter((x): x is { m: DirectionMeasure; text: string } => x.text !== null);
  if (!lines.length) return null;

  const w = period?.window3;
  const c = period?.comparison;
  const periodText =
    w && c
      ? `${c.basis ? `${c.basis[0].toUpperCase()}${c.basis.slice(1)}, ` : ""}${shortMonth(w.start)}–${shortMonth(w.end)} compared with ${shortMonth(c.start)}–${shortMonth(c.end)}, so the normal seasonal slowdown isn't counted as a shift.`
      : "Same months compared one year apart, so the normal seasonal slowdown isn't counted as a shift.";
  const n = direction.measures.find((m) => typeof m.n === "number")?.n ?? null;
  const nYa = direction.measures.find((m) => typeof m.nYearAgo === "number")?.nYearAgo ?? null;
  const small = (n !== null && n < 5) || (nYa !== null && nYa < 5);

  return (
    <section id="market-direction" className="max-w-4xl mx-auto px-5 sm:px-8 py-6 scroll-mt-24">
      <h2 className="font-display font-bold text-3xl text-navy">Market direction</h2>
      <p className="mt-1 text-sm text-navy/60">{areaName} vs. the same months a year ago</p>

      <div className="mt-4 rounded-[4px] border border-line overflow-hidden">
        <div className={`px-5 py-4 ${VERDICT_CLS[direction.verdict] ?? "bg-navy text-white"}`}>
          <p className="font-display font-bold text-2xl">{direction.headline}</p>
          {direction.summary && <p className="mt-1 leading-relaxed opacity-90">{direction.summary}</p>}
        </div>
        <ul className="divide-y divide-line">
          {lines.map(({ m, text }) => {
            const t = TREND[m.trend] ?? TREND.same;
            return (
              <li key={m.key} className="flex gap-3 px-5 py-3">
                <span className={`shrink-0 font-semibold ${t.cls}`} aria-label={t.label} title={t.label}>
                  {t.mark}
                </span>
                <span className="text-navy/85 leading-relaxed">{text}</span>
              </li>
            );
          })}
        </ul>
        {(direction.sellers || direction.buyers) && (
          <div className="grid sm:grid-cols-2 gap-px bg-line border-t border-line">
            {direction.sellers && (
              <p className="bg-white px-5 py-3 text-navy/85 leading-relaxed">
                <span className="font-semibold text-terracotta">Sellers: </span>
                {direction.sellers}
              </p>
            )}
            {direction.buyers && (
              <p className="bg-white px-5 py-3 text-navy/85 leading-relaxed">
                <span className="font-semibold text-navy">Buyers: </span>
                {direction.buyers}
              </p>
            )}
          </div>
        )}
      </div>
      <p className="mt-2 text-xs text-navy/55 leading-relaxed">
        {periodText} ▼ softer · ▲ stronger · ■ about the same.
        {n !== null && ` Based on ${n} sales${nYa !== null ? ` (${nYa} a year earlier)` : ""}.`}
        {small && " Small sample — a few sales can swing these numbers."}
      </p>
    </section>
  );
}
