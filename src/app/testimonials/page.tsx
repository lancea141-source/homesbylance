import type { Metadata } from "next";
import Link from "next/link";
import { GOOGLE_RATING, GOOGLE_REVIEW_COUNT, GOOGLE_REVIEWS_URL, testimonials } from "@/lib/testimonials";
import TestimonialCard from "@/components/TestimonialCard";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "Hear directly from Lance Anderson's buyers and sellers in Traverse Mountain and Lehi, UT.",
  alternates: { canonical: "/testimonials" },
};

export default function Testimonials() {
  return (
    <section className="max-w-6xl mx-auto px-5 sm:px-8 py-16">
      <p className="uppercase tracking-[0.2em] text-xs font-semibold text-olive mb-2">
        I Let You Do The Talking
      </p>
      <h1 className="font-display text-4xl sm:text-5xl text-navy mb-6">Testimonials</h1>
      <p className="text-lg text-navy/75 max-w-2xl leading-relaxed mb-14">
        Real buyers, sellers, and investors on what it&apos;s actually like working with Lance.
      </p>

      {/* v0.6: Google Reviews is the source of truth; curated cards appear once added. */}
      <a
        href={GOOGLE_REVIEWS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex flex-col sm:flex-row sm:items-center gap-6 rounded-[4px] border border-line p-8 hover:border-navy/30 transition-colors"
      >
        <div className="shrink-0">
          <p className="font-display font-bold text-7xl leading-none text-navy tabular-nums">{GOOGLE_RATING}</p>
          <p aria-hidden="true" className="text-camel text-2xl tracking-tight mt-1">&#9733;&#9733;&#9733;&#9733;&#9733;</p>
        </div>
        <div>
          <p className="font-display font-bold text-2xl text-navy">{GOOGLE_REVIEW_COUNT} Google Reviews</p>
          <p className="text-navy/70 mt-1">Every review is from a real client, unedited, on Google.</p>
          <span className="inline-block mt-3 text-sm font-semibold text-terracotta group-hover:text-navy">
            Read them on Google &rarr;
          </span>
        </div>
      </a>

      {testimonials.length > 0 && (
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <TestimonialCard key={t.name} t={t} />
          ))}
        </div>
      )}

      <div className="mt-16 rounded-2xl bg-camel/25 border border-camel/40 p-8 text-center">
        <p className="text-navy/80 mb-4">Ready to write your own success story?</p>
        <Link
          href="/realestate/contact"
          className="inline-block rounded-full bg-terracotta text-cream px-6 py-3 text-sm font-semibold hover:bg-navy transition-colors"
        >
          Talk to Lance
        </Link>
      </div>
    </section>
  );
}
