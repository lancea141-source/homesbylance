// v0.7.1 — 2026-12-13 — website frame around Lance's full GitHub Pages reports.
// Order: breadcrumb + title → report/CMA tabs → data flags → video → Lance's Take →
// Market Read → the full report (Mapleton-style design) → past reports → next step.
import Link from "next/link";
import type { MarketArea } from "@/lib/marketAreas";
import { editionVideoId, monthLabel, type MarketEdition } from "@/lib/marketData";
import { marketRead } from "@/lib/marketRead";
import MarketDirection from "@/components/MarketDirection";
import { indexBand } from "@/lib/marketLabels";
import { sitePath, type ReportHtml, type ReportKind } from "@/lib/reportEmbed";
import { getCommentary } from "@/content/commentary";
import ReportEmbed from "@/components/ReportEmbed";
import MarketReport from "@/components/MarketReport";
import { SITE_URL } from "@/lib/site";

export default function ReportShell({
  area,
  data,
  month,
  kind,
  embed,
  editions,
}: {
  area: MarketArea;
  data: MarketEdition | null;
  /** null = latest edition */
  month: string | null;
  kind: ReportKind;
  embed: ReportHtml | null;
  editions: string[];
}) {
  const monthKey = data?.monthKey ?? month ?? "";
  const reportMonth = data?.reportMonth ?? (month ? monthLabel(month) : "");
  const videoId = data && kind === "market" ? editionVideoId(area, data) : null;
  const take = monthKey ? getCommentary(area.slug, monthKey) : null;
  const read = data && kind === "market" && !take?.replaceAutoRead ? marketRead(area.name, data) : null;
  const flags = data ? marketRead(area.name, data).flags : [];
  const band = data ? indexBand(data.index) : null;
  const isLatest = month === null;

  const [vy, vm] = monthKey ? monthKey.split("-").map(Number) : [0, 0];
  const videoLd =
    videoId && data
      ? {
          "@context": "https://schema.org",
          "@type": "VideoObject",
          name: `${area.name} Market Report, ${data.reportMonth}`,
          description: `Lance Anderson walks through the ${data.reportMonth} housing numbers for ${area.name}, ${area.region}.`,
          thumbnailUrl: [`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`],
          uploadDate: new Date(Date.UTC(vy, vm, 1)).toISOString().slice(0, 10),
          embedUrl: `https://www.youtube.com/embed/${videoId}`,
          contentUrl: `https://www.youtube.com/watch?v=${videoId}`,
          publisher: { "@type": "RealEstateAgent", name: "Lance Anderson", url: SITE_URL },
        }
      : null;

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Market Reports", item: `${SITE_URL}/realestate/market-report` },
      { "@type": "ListItem", position: 2, name: area.name, item: `${SITE_URL}${sitePath(area, null, "market")}` },
      ...(month
        ? [{ "@type": "ListItem", position: 3, name: reportMonth, item: `${SITE_URL}${sitePath(area, month, "market")}` }]
        : []),
      ...(kind === "cma"
        ? [{ "@type": "ListItem", position: month ? 4 : 3, name: "CMA Adjustments", item: `${SITE_URL}${sitePath(area, month, "cma")}` }]
        : []),
    ],
  };

  const tab = (k: ReportKind, label: string) => (
    <Link
      href={sitePath(area, month, k)}
      aria-current={kind === k ? "page" : undefined}
      className={`px-4 py-2 text-sm font-semibold rounded-[3px] transition-colors ${
        kind === k ? "bg-navy text-white" : "text-navy/70 hover:text-terracotta"
      }`}
    >
      {label}
    </Link>
  );

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      {videoLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(videoLd) }} />}

      <header className="max-w-4xl mx-auto px-5 sm:px-8 pt-8 pb-4">
        <nav aria-label="Breadcrumb" className="text-xs text-navy/55 mb-3">
          <Link href="/realestate/market-report" className="hover:text-terracotta">Market Reports</Link>
          <span className="mx-1.5">/</span>
          <Link href={sitePath(area, null, "market")} className="hover:text-terracotta">{area.name}</Link>
          {month && (
            <>
              <span className="mx-1.5">/</span>
              <span>{reportMonth}</span>
            </>
          )}
        </nav>
        <h1 className="font-display font-bold text-4xl sm:text-5xl text-navy leading-[0.95]">
          {area.name} {kind === "cma" ? "CMA Adjustment Table" : "Market Report"}
          {reportMonth && <span className="block text-2xl sm:text-3xl text-terracotta mt-1">{reportMonth}</span>}
        </h1>
        <p className="mt-2 text-sm text-navy/60">
          {area.region} · aggregate MLS data (WFRMLS){data ? ` · data through ${data.reportMonth}` : ""}
          {band && kind === "market" ? ` · Market Index ${data!.index} (${band.label})` : ""}
          {!isLatest && " · archived edition"}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {tab("market", "Market report")}
          {tab("cma", "CMA adjustments")}
          <Link href={`/realestate/market-report/${area.slug}/past-reports`} className="ml-auto text-sm font-semibold text-terracotta hover:text-navy">Past reports &rarr;</Link>
        </div>
      </header>

      {flags.length > 0 && (
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          {flags.map((f) => (
            <p
              key={f.text}
              className={`mb-2 rounded-[4px] px-4 py-3 text-sm ${
                f.level === "caution" ? "bg-terracotta/10 text-navy border-l-4 border-terracotta" : "bg-navy/5 text-navy/80 border-l-4 border-navy/30"
              }`}
            >
              {f.text}
            </p>
          ))}
        </div>
      )}

      {videoId && (
        <section id="video" className="max-w-4xl mx-auto px-5 sm:px-8 py-6 scroll-mt-24">
          <div className="aspect-video rounded-[4px] overflow-hidden bg-navy">
            <iframe
              className="w-full h-full"
              src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0`}
              title={`${area.name} market report video, ${reportMonth}`}
              loading="lazy"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </section>
      )}

      {take && kind === "market" && (
        <section className="max-w-4xl mx-auto px-5 sm:px-8 py-4">
          <div className="rounded-[4px] border-l-4 border-olive bg-olive/10 px-5 py-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-olive">Lance&apos;s take</p>
            <p className="mt-1 text-lg text-navy leading-relaxed whitespace-pre-line">{take.take}</p>
            <p className="mt-1 text-xs text-navy/50">Updated {take.updated}</p>
          </div>
        </section>
      )}

      {data?.direction && kind === "market" && (
        <MarketDirection direction={data.direction} period={data.period} areaName={area.name} />
      )}

      {read && (
        <section id="market-read" className="max-w-4xl mx-auto px-5 sm:px-8 py-6 scroll-mt-24">
          <h2 className="font-display font-bold text-3xl text-navy">Market read</h2>
          <div className="mt-4 grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-navy/55">What&apos;s happening</h3>
              {read.happening.map((p) => (
                <p key={p} className="mt-2 text-navy/85 leading-relaxed">{p}</p>
              ))}
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-navy/55">What&apos;s behind it</h3>
              {read.behind.map((p) => (
                <p key={p} className="mt-2 text-navy/85 leading-relaxed">{p}</p>
              ))}
            </div>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-[4px] bg-navy text-white px-5 py-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-camel">For buyers</p>
              <p className="mt-1 leading-relaxed">{read.buyers}</p>
            </div>
            <div className="rounded-[4px] bg-terracotta text-white px-5 py-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/80">For sellers</p>
              <p className="mt-1 leading-relaxed">{read.sellers}</p>
            </div>
          </div>
        </section>
      )}

      <section aria-label="Full report" className="mt-4">
        {embed ? (
          <ReportEmbed key={embed.sourceUrl} html={embed.html} label={`${area.name} ${kind === "cma" ? "CMA adjustment table" : "market report"}, ${reportMonth}`} />
        ) : kind === "market" && data ? (
          <MarketReport area={area} data={data} editions={editions} isLatest={isLatest} />
        ) : (
          <p className="max-w-4xl mx-auto px-5 sm:px-8 py-10 text-navy/70">
            This report isn&apos;t available right now. Call or text Lance at{" "}
            <a href="tel:+18018605225" className="text-terracotta font-semibold">(801) 860-5225</a> for the current numbers.
          </p>
        )}
      </section>

      <section id="past-reports" className="max-w-4xl mx-auto px-5 sm:px-8 py-10 scroll-mt-24">
        <h2 className="font-display font-bold text-3xl text-navy mb-1">Recent {area.name} reports</h2>
        <p className="text-sm text-navy/60 mb-4">Every edition stays online exactly as published.</p>
        {editions.length ? (
          <ul className="divide-y divide-line border-y border-line">
            {editions.slice(0, 6).map((m) => (
              <li key={m} className="flex flex-wrap items-center justify-between gap-2 py-3">
                <span className={`font-semibold ${m === monthKey ? "text-terracotta" : "text-navy"}`}>
                  {monthLabel(m)}
                  {m === monthKey && " · viewing"}
                </span>
                <span className="flex gap-4 text-sm">
                  <Link href={sitePath(area, m, "market")} className="text-navy/80 hover:text-terracotta">Market report</Link>
                  <Link href={sitePath(area, m, "cma")} className="text-navy/80 hover:text-terracotta">CMA table</Link>
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-navy/60">The first archived edition will appear here next month.</p>
        )}
        {editions.length > 0 && (
          <p className="mt-4">
            <Link href={`/realestate/market-report/${area.slug}/past-reports`} className="text-sm font-semibold text-terracotta hover:text-navy">
              All {editions.length} past {area.name} reports &rarr;
            </Link>
          </p>
        )}
      </section>

      <section className="max-w-4xl mx-auto px-5 sm:px-8 pb-14">
        <div className="rounded-[4px] bg-navy text-white p-6 sm:flex sm:items-center sm:justify-between gap-6">
          <div>
            <p className="font-display font-bold text-2xl">What does this mean for your home?</p>
            <p className="text-white/75 mt-1">Get a real number for your address, not an algorithm&apos;s guess.</p>
          </div>
          <Link
            href={`/realestate/sellers-guide?from=${area.slug}-report#home-value`}
            className="mt-4 sm:mt-0 inline-block shrink-0 rounded-[3px] bg-terracotta px-5 py-3 text-sm font-semibold hover:bg-white hover:text-navy transition-colors"
          >
            What&apos;s my home worth?
          </Link>
        </div>
      </section>
    </article>
  );
}
