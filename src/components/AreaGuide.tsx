// v0.7 — 2026-12-13 — neighborhood guide template: Lance's take + live numbers
// from the latest market report + lead form. Used by Traverse Mountain, Lehi, Draper.
import Link from "next/link";
import type { ReactNode } from "react";
import type { MarketArea } from "@/lib/marketAreas";
import type { MarketEdition } from "@/lib/marketData";
import LeadForm from "@/components/LeadForm";

const moneyK = (v: number) =>
  v >= 1_000_000 ? `$${(v / 1_000_000).toFixed(2)}M` : `$${Math.round(v / 1000)}K`;

export type GuideSection = { heading: string; body: ReactNode };

export default function AreaGuide({
  area,
  data,
  kicker,
  title,
  lede,
  sections,
  source,
}: {
  area: MarketArea;
  data: MarketEdition | null;
  kicker: string;
  title: string;
  lede: string;
  sections: GuideSection[];
  source: string;
}) {
  const report = `/realestate/market-report/${area.slug}`;
  return (
    <article>
      <header className="max-w-4xl mx-auto px-5 sm:px-8 pt-14 pb-8">
        <p className="uppercase tracking-[0.2em] text-xs font-semibold text-olive mb-2">{kicker}</p>
        <h1 className="font-display font-bold text-5xl sm:text-6xl text-navy leading-[0.95]">{title}</h1>
        <p className="mt-5 text-lg text-navy/75 leading-relaxed max-w-2xl">{lede}</p>
      </header>

      {data && (
        <section className="border-y border-line bg-navy/[0.03]">
          <div className="max-w-4xl mx-auto px-5 sm:px-8 py-8">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-navy/55">
              Live numbers · {data.reportMonth} report
            </p>
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-6">
              {[
                ["Market Index", `${data.index}/100`],
                ["Median price", moneyK(data.medPrice3)],
                ["Days on market", String(Math.round(data.medDom3))],
                ["Months of supply", data.moi.toFixed(1)],
              ].map(([k, v]) => (
                <div key={k} className="border-t-2 border-navy pt-2">
                  <p className="text-xs uppercase tracking-[0.1em] text-navy/55">{k}</p>
                  <p className="font-display font-bold text-3xl text-navy tabular-nums">{v}</p>
                </div>
              ))}
            </div>
            <Link href={report} className="inline-block mt-5 text-sm font-semibold text-terracotta hover:text-navy">
              Full {area.name}{" "}market report &rarr;
            </Link>
          </div>
        </section>
      )}

      <div className="max-w-3xl mx-auto px-5 sm:px-8 py-12 space-y-10">
        {sections.map((s) => (
          <section key={s.heading}>
            <h2 className="font-display font-bold text-3xl text-navy mb-3">{s.heading}</h2>
            <div className="text-lg text-navy/80 leading-relaxed space-y-4">{s.body}</div>
          </section>
        ))}
      </div>

      <section className="border-t border-line">
        <div className="max-w-2xl mx-auto px-5 sm:px-8 py-12">
          <h2 className="font-display font-bold text-3xl text-navy mb-2">Thinking about {area.name}?</h2>
          <p className="text-navy/70 mb-6">
            Tell Lance what you&apos;re after &mdash; buying, selling, or just want the real numbers for one street.
          </p>
          <LeadForm source={source} />
        </div>
      </section>
    </article>
  );
}
