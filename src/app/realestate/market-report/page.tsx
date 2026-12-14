// v0.7.3 — 2026-12-14 — markets and groups come from the pipeline's areas.json.
// v0.6 — 2026-12-13 — added Salt Lake County + Cache Valley groups.
// v0.5 — 2026-10-27 — market report hub; live areas show their latest month and Market Index.
import Link from "next/link";
import type { Metadata } from "next";
import { areaGroup, getMarketAreas, type MarketArea } from "@/lib/marketAreas";
import { getLatestEdition } from "@/lib/marketData";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Market Report",
  description:
    "Monthly hyperlocal housing market reports across Utah — Traverse Mountain, Lehi, Utah County, Salt Lake County, Tooele County, Cache Valley and more — built from MLS sales data.",
  alternates: { canonical: "/realestate/market-report" },
};

export default async function MarketReportIndex() {
  const marketAreas = await getMarketAreas();
  const latest = Object.fromEntries(
    await Promise.all(marketAreas.map(async (a) => [a.slug, await getLatestEdition(a)] as const))
  );
  const groups: { label: string; areas: MarketArea[] }[] = [];
  for (const a of marketAreas) {
    const label = areaGroup(a);
    const g = groups.find((x) => x.label === label);
    if (g) g.areas.push(a);
    else groups.push({ label, areas: [a] });
  }

  return (
    <section className="max-w-5xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
      <h1 className="font-display font-bold text-5xl sm:text-6xl text-navy">Market Report</h1>
      <p className="text-lg text-navy/75 max-w-2xl leading-relaxed mt-4 mb-12">
        Real numbers, by neighborhood, updated the first of every month. Your street, your market, not a
        statewide average.
      </p>

      {groups.map((group) => (
        <div key={group.label} className="mb-12">
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-navy/55 mb-4">{group.label}</h2>
          <div className="grid sm:grid-cols-2 gap-5">
            {group.areas.map((a) => {
                const d = latest[a.slug];
                return (
                  <div
                    key={a.slug}
                    className="group relative rounded-[4px] border border-line p-6 hover:border-navy/30 hover:shadow-md transition-all"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <h3 className="font-display font-bold text-2xl text-navy">
                          <Link href={`/realestate/market-report/${a.slug}`} className="after:absolute after:inset-0">
                            {a.name}
                          </Link>
                        </h3>
                        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-navy/50 mt-1">
                          {a.parent ? `Part of ${marketAreas.find((p) => p.slug === a.parent)?.name ?? a.region}` : a.region}
                        </p>
                      </div>
                      {d && (
                        <div className="text-right shrink-0">
                          <p className="font-display font-bold text-3xl text-terracotta leading-none tabular-nums">{d.index}</p>
                          <p className="text-[11px] text-navy/50 mt-1">Market Index</p>
                        </div>
                      )}
                    </div>
                    <p className="mt-3 text-sm text-navy/70">{a.blurb}</p>
                    <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-semibold">
                      <span className="text-navy group-hover:text-terracotta">
                        {d ? `${d.reportMonth} report →` : "Ask Lance for a read →"}
                      </span>
                      {d && (
                        <Link
                          href={`/realestate/market-report/${a.slug}/past-reports`}
                          className="relative z-10 text-navy/60 hover:text-terracotta"
                        >
                          Past reports
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      ))}

      <p className="text-sm text-navy/55 mb-3">
        Comparing markets side by side?{" "}
        <a
          href="https://lancea141-source.github.io/tm-market-update/compare/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-terracotta hover:text-navy"
        >
          Open the market comparison tool &rarr;
        </a>
      </p>
      <p className="text-sm text-navy/55">
        Want to know how these numbers are built?{" "}
        <Link href="/methodology" className="font-semibold text-terracotta hover:text-navy">
          Read the methodology &rarr;
        </Link>
      </p>
    </section>
  );
}
