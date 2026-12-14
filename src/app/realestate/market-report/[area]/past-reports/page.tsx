// v0.7.3 — 2026-12-14 — one page per market listing every published report
// (market report + CMA adjustment table for each month), newest first.
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getArea, getMarketAreas } from "@/lib/marketAreas";
import { getLatestEdition, hasMarketData, listEditions, monthLabel } from "@/lib/marketData";
import { sitePath } from "@/lib/reportEmbed";
import { SITE_URL } from "@/lib/site";

export const revalidate = 3600;

export async function generateStaticParams() {
  return (await getMarketAreas()).filter(hasMarketData).map((a) => ({ area: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ area: string }> }): Promise<Metadata> {
  const { area } = await params;
  const item = await getArea(area);
  if (!item) return {};
  return {
    title: `Past ${item.name} Market Reports`,
    description: `Every monthly ${item.name}, ${item.region} housing market report and CMA adjustment table Lance has published, kept online exactly as published.`,
    alternates: { canonical: `/realestate/market-report/${item.slug}/past-reports` },
  };
}

export default async function PastReports({ params }: { params: Promise<{ area: string }> }) {
  const { area } = await params;
  const item = await getArea(area);
  if (!item || !hasMarketData(item)) notFound();
  const latest = await getLatestEdition(item);
  const editions = await listEditions(item, latest?.monthKey);
  const years = [...new Set(editions.map((m) => m.slice(0, 4)))];

  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Market Reports", item: `${SITE_URL}/realestate/market-report` },
      { "@type": "ListItem", position: 2, name: item.name, item: `${SITE_URL}/realestate/market-report/${item.slug}` },
      { "@type": "ListItem", position: 3, name: "Past reports", item: `${SITE_URL}/realestate/market-report/${item.slug}/past-reports` },
    ],
  };

  return (
    <section className="max-w-4xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      <nav className="text-sm text-navy/60" aria-label="Breadcrumb">
        <Link href="/realestate/market-report" className="hover:text-terracotta">Market Reports</Link>
        {" / "}
        <Link href={`/realestate/market-report/${item.slug}`} className="hover:text-terracotta">{item.name}</Link>
        {" / "}
        <span className="text-navy">Past reports</span>
      </nav>
      <h1 className="font-display font-bold text-4xl sm:text-5xl text-navy mt-4">Past {item.name} reports</h1>
      <p className="text-lg text-navy/75 leading-relaxed mt-3 max-w-2xl">
        Every monthly report and CMA adjustment table for {item.name}, {item.region}. Each one stays online exactly
        as published, so you can see how the market has moved.
      </p>
      {latest && (
        <p className="mt-5">
          <Link
            href={`/realestate/market-report/${item.slug}`}
            className="inline-block rounded-[3px] bg-terracotta text-white px-5 py-2.5 text-sm font-semibold hover:bg-navy transition-colors"
          >
            Latest: {latest.reportMonth} &rarr;
          </Link>
        </p>
      )}

      {editions.length ? (
        years.map((y) => (
          <div key={y} className="mt-10">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-navy/55 mb-2">{y}</h2>
            <ul className="divide-y divide-line border-y border-line">
              {editions
                .filter((m) => m.startsWith(y))
                .map((m) => (
                  <li key={m} className="flex flex-wrap items-center justify-between gap-2 py-3">
                    <Link href={sitePath(item, m, "market")} className="font-semibold text-navy hover:text-terracotta">
                      {monthLabel(m)}
                      {m === latest?.monthKey && <span className="ml-2 text-xs font-semibold text-olive">latest</span>}
                    </Link>
                    <span className="flex gap-4 text-sm">
                      <Link href={sitePath(item, m, "market")} className="text-navy/80 hover:text-terracotta">Market report</Link>
                      <Link href={sitePath(item, m, "cma")} className="text-navy/80 hover:text-terracotta">CMA table</Link>
                    </span>
                  </li>
                ))}
            </ul>
          </div>
        ))
      ) : (
        <p className="mt-10 text-navy/60">The first archived edition will appear here next month.</p>
      )}

      <p className="mt-10 text-sm text-navy/60">
        <Link href="/realestate/market-report" className="font-semibold text-terracotta hover:text-navy">
          &larr; All markets
        </Link>
      </p>
    </section>
  );
}
