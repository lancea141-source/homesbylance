// v0.6 — 2026-12-13 — only released episodes render; otherwise a YouTube subscribe card.
import { series, type Episode } from "@/lib/series";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

export function generateStaticParams() {
  return series.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = series.find((s) => s.slug === slug);
  if (!item) return {};
  return {
    title: item.title,
    description: item.blurb,
    alternates: { canonical: `/series/${slug}` },
  };
}

function EpisodeCard({ ep }: { ep: Episode }) {
  if (ep.youtubeId) {
    return (
      <div className="rounded-2xl overflow-hidden border border-navy/10 bg-white/60">
        <div className="aspect-video">
          <iframe
            className="w-full h-full"
            src={`https://www.youtube.com/embed/${ep.youtubeId}`}
            title={ep.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
        <div className="p-4">
          <p className="text-xs uppercase tracking-wide text-camel font-semibold">{ep.description}</p>
          <h3 className="font-display text-lg text-navy mt-1">{ep.title}</h3>
        </div>
      </div>
    );
  }

  return null;
}

const YOUTUBE_CHANNEL = "https://www.youtube.com/@LocalwithLance";

function SubscribeCard({ title }: { title: string }) {
  return (
    <a
      href={`${YOUTUBE_CHANNEL}?sub_confirmation=1`}
      target="_blank"
      rel="noopener noreferrer"
      className="group block rounded-2xl border border-navy/10 p-6 bg-white/60 hover:border-navy/30 transition-colors sm:col-span-2"
    >
      <p className="text-xs uppercase tracking-wide text-camel font-semibold">&#9654; YouTube</p>
      <h3 className="font-display text-xl text-navy mt-1">{title} episodes post on YouTube first</h3>
      <p className="text-sm text-navy/65 mt-1">Subscribe to Local with Lance so you catch the next one.</p>
      <span className="inline-block mt-3 text-sm font-semibold text-terracotta group-hover:text-navy">Subscribe &rarr;</span>
    </a>
  );
}

function EpisodeGrid({ eps, title }: { eps: Episode[]; title: string }) {
  const released = eps.filter((e) => e.youtubeId);
  return (
    <div className="grid sm:grid-cols-2 gap-5">
      {released.length ? released.map((ep) => <EpisodeCard key={ep.title} ep={ep} />) : <SubscribeCard title={title} />}
    </div>
  );
}

export default async function SeriesPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = series.find((s) => s.slug === slug);
  if (!item) notFound();

  const isAcademy = slug === "academy";
  const buyerEps = item.episodes.filter((e) => e.track === "buyer");
  const sellerEps = item.episodes.filter((e) => e.track === "seller");

  return (
    <section className="max-w-4xl mx-auto px-5 sm:px-8 py-16">
      <Link href="/#series" className="text-sm text-terracotta font-semibold">&larr; All Series</Link>
      <span className="text-5xl block mt-6">{item.emoji}</span>
      <h1 className="font-display text-4xl mt-4 text-navy">{item.title}</h1>
      <p className="mt-4 text-lg text-navy/75 leading-relaxed max-w-2xl">{item.blurb}</p>
      <p className="mt-6 text-xs uppercase tracking-wide text-camel font-semibold">
        {item.channels.join(" \u00B7 ")}
      </p>

      {isAcademy ? (
        <>
          <div className="mt-14">
            <h2 className="font-display text-2xl text-navy mb-5">Buyer&apos;s Academy</h2>
            <EpisodeGrid eps={buyerEps} title={"Buyer\u2019s Academy"} />
            <Link
              href="/realestate/buyers-guide"
              className="inline-block mt-5 text-sm font-semibold text-terracotta"
            >
              Full Buyer&apos;s Guide &rarr;
            </Link>
          </div>
          <div className="mt-14">
            <h2 className="font-display text-2xl text-navy mb-5">Seller&apos;s Academy</h2>
            <EpisodeGrid eps={sellerEps} title={"Seller\u2019s Academy"} />
            <Link
              href="/realestate/sellers-guide"
              className="inline-block mt-5 text-sm font-semibold text-terracotta"
            >
              Get My Free Home Valuation &rarr;
            </Link>
          </div>
        </>
      ) : (
        <div className="mt-14">
          <EpisodeGrid eps={item.episodes} title={item.title} />
        </div>
      )}

      {slug === "market" ? (
        <div className="mt-14 rounded-2xl bg-camel/25 border border-camel/40 p-8 text-center">
          <p className="text-navy/80 mb-4">See the live numbers behind these updates.</p>
          <Link
            href="/realestate/market-report"
            className="inline-block rounded-full bg-terracotta text-cream px-6 py-3 text-sm font-semibold hover:bg-navy transition-colors"
          >
            View Market Report &rarr;
          </Link>
        </div>
      ) : null}

      {slug === "cap-rate" ? (
        <div className="mt-14 rounded-2xl bg-camel/25 border border-camel/40 p-8 text-center">
          <p className="text-navy/80 mb-4">Talk investment strategy directly with Lance.</p>
          <Link
            href="/realestate/contact"
            className="inline-block rounded-full bg-terracotta text-cream px-6 py-3 text-sm font-semibold hover:bg-navy transition-colors"
          >
            Talk to Lance &rarr;
          </Link>
        </div>
      ) : null}

      {slug === "neighborhoods" ? (
        <div className="mt-14 rounded-2xl bg-camel/25 border border-camel/40 p-8 text-center">
          <p className="text-navy/80 mb-4">Want the real numbers for your street right now?</p>
          <Link
            href="/realestate/sellers-guide"
            className="inline-block rounded-full bg-terracotta text-cream px-6 py-3 text-sm font-semibold hover:bg-navy transition-colors"
          >
            Get My Free Home Valuation &rarr;
          </Link>
        </div>
      ) : null}
    </section>
  );
}
