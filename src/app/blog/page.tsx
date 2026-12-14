// v0.6 — 2026-12-13 — Journal: latest market report editions + series, until written posts exist.
import Link from "next/link";
import type { Metadata } from "next";
import { getMarketAreas } from "@/lib/marketAreas";
import { getLatestEdition } from "@/lib/marketData";
import { series } from "@/lib/series";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Journal",
  description:
    "The latest from Local with Lance: monthly market reports for Traverse Mountain, Lehi and Utah County, plus local video series.",
  alternates: { canonical: "/blog" },
};

export default async function Blog() {
  const editions = (
    await Promise.all((await getMarketAreas()).map(async (a) => ({ area: a, d: await getLatestEdition(a) })))
  ).filter((e) => e.d !== null);

  return (
    <section className="max-w-4xl mx-auto px-5 sm:px-8 py-16">
      <p className="uppercase tracking-[0.2em] text-xs font-semibold text-olive mb-2">Journal</p>
      <h1 className="font-display text-4xl sm:text-5xl text-navy mb-6">Local Insight</h1>
      <p className="text-lg text-navy/75 leading-relaxed max-w-2xl">
        The newest market reads and local videos, all in one place. Market reports update the first of every month.
      </p>

      {editions.length > 0 && (
        <div className="mt-12">
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-navy/55 mb-4">Latest market reports</h2>
          <ul className="divide-y divide-line border-y border-line">
            {editions.map(({ area, d }) => (
              <li key={area.slug}>
                <Link
                  href={`/realestate/market-report/${area.slug}/${d!.monthKey}`}
                  className="group flex items-center justify-between gap-4 py-4"
                >
                  <div className="min-w-0">
                    <p className="font-display font-bold text-xl text-navy group-hover:text-terracotta">
                      {area.name} Market Report, {d!.reportMonth}
                    </p>
                    <p className="text-sm text-navy/60">
                      Market Index {d!.index}/100 &middot; {d!.moi.toFixed(1)} months of supply
                    </p>
                  </div>
                  <span className="shrink-0 text-sm font-semibold text-terracotta">Read &rarr;</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-12">
        <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-navy/55 mb-4">Video series</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {series.map((s) => (
            <Link
              key={s.slug}
              href={`/series/${s.slug}`}
              className="group block rounded-[4px] border border-line p-5 hover:border-navy/30 transition-colors"
            >
              <p className="font-display font-bold text-lg text-navy group-hover:text-terracotta">
                <span aria-hidden="true">{s.emoji}</span> {s.title}
              </p>
              <p className="text-sm text-navy/65 mt-1">{s.blurb}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
