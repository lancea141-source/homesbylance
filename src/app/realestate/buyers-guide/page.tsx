// v0.7.5 — 2026-12-15 — statewide market box (from areas.json); buyer-agent FAQ: usually seller-paid, always negotiable.
// v0.7 — 2026-12-13 — full Utah buyer's guide (replaces the one-paragraph placeholder).
import type { Metadata } from "next";
import Link from "next/link";
import LeadForm from "@/components/LeadForm";
import { getMarketAreas } from "@/lib/marketAreas";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Utah Home Buyer's Guide — How Buying Works in Lehi & Utah County",
  description:
    "Step-by-step guide to buying a home in Utah: buyer agreements, pre-approval, the Utah REPC and its deadlines, due diligence, appraisal, and closing — from Lance Anderson, Realtor.",
  alternates: { canonical: "/realestate/buyers-guide" },
};

const steps: { title: string; body: string }[] = [
  {
    title: "Get clear on budget and get pre-approved",
    body:
      "Talk to a lender before you tour. A pre-approval tells you the price range and monthly payment you're comfortable with, and sellers take an offer more seriously when it comes with one. Ask about rate buydowns and builder or seller credits — in a slower market they can matter more than a lower price.",
  },
  {
    title: "Sign a buyer agreement",
    body:
      "Since August 2024, a written agreement with your agent is required before touring homes. It spells out what your agent does for you and how they're paid. Compensation is negotiable, and it can be paid by you, by the seller as a concession, or by a mix — Lance walks through the options before you sign anything.",
  },
  {
    title: "Pick the right area with real numbers",
    body:
      "Utah is a non-disclosure state: sold prices aren't public record, so online estimates are often guesses. Lance's monthly market reports use actual MLS sales to show where each area stands, how fast homes are selling, and what features are worth.",
  },
  {
    title: "Write the offer (the Utah REPC)",
    body:
      "Utah uses a standard Real Estate Purchase Contract. Beyond price, the key levers are the deadlines, earnest money, seller concessions, and what stays with the house. A well-built offer can beat a higher one.",
  },
  {
    title: "Seller disclosures and due diligence",
    body:
      "After acceptance, the seller provides disclosures and you run your due diligence: home inspection, radon test, sewer scope, HOA documents, insurance quotes, and anything else that matters to you. If something comes up, you can negotiate repairs or credits — or cancel before the Due Diligence Deadline.",
  },
  {
    title: "Financing and appraisal",
    body:
      "Your lender orders the appraisal and finalizes the loan. The Financing & Appraisal Deadline protects you if the home appraises low or the loan falls through. If the appraisal comes in short, the options are renegotiating price, covering the gap, or walking away within the deadline.",
  },
  {
    title: "Settlement and keys",
    body:
      "A title company handles closing (called settlement in Utah). You'll sign, funds are wired, and the deed records. Always confirm wiring instructions by phone with the title company — wire fraud targets home buyers.",
  },
];

const faqs: { q: string; a: string }[] = [
  {
    q: "Do I have to pay my buyer's agent?",
    a: "Usually not out of pocket. My compensation is always negotiable and is set in your buyer agreement. In most of my purchases, I negotiate to have the seller pay it as part of the offer, so my buyers typically don't pay it themselves. If a seller won't, we'll talk through your options before you write an offer (you pay it, it's split, or it's built into the price), so there are no surprises.",
  },
  {
    q: "How much earnest money do I need in Utah?",
    a: "There's no fixed amount — it's negotiated in the REPC and is applied to your purchase at closing. Ask Lance what's typical for the price range and area you're shopping.",
  },
  {
    q: "Can I back out after my offer is accepted?",
    a: "Yes, within the contract's protections — most commonly before the Due Diligence Deadline or the Financing & Appraisal Deadline. Miss a deadline and your earnest money can be at risk, so they matter.",
  },
  {
    q: "Is new construction a better deal than resale?",
    a: "Sometimes. Builders often offer rate buydowns or closing credits, while resale homes come with finished landscaping and established neighborhoods. Lance compares both on total monthly cost, not just price.",
  },
];

export default async function BuyersGuide() {
  const markets = (await getMarketAreas()).filter((a) => a.dataPath !== undefined);
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <header className="max-w-3xl mx-auto px-5 sm:px-8 pt-14 pb-6">
        <p className="uppercase tracking-[0.2em] text-xs font-semibold text-olive mb-2">Buyer&apos;s Guide</p>
        <h1 className="font-display font-bold text-5xl sm:text-6xl text-navy leading-[0.95]">
          How buying a home in Utah actually works
        </h1>
        <p className="mt-5 text-lg text-navy/75 leading-relaxed">
          Seven steps from &ldquo;just looking&rdquo; to keys in hand &mdash; with the Utah-specific details most
          national guides skip.
        </p>
      </header>

      <ol className="max-w-3xl mx-auto px-5 sm:px-8 py-6 space-y-8">
        {steps.map((s, i) => (
          <li key={s.title} className="grid grid-cols-[3rem_1fr] gap-4">
            <span className="font-display font-bold text-4xl text-terracotta tabular-nums leading-none">{i + 1}</span>
            <div>
              <h2 className="font-display font-bold text-2xl text-navy">{s.title}</h2>
              <p className="mt-2 text-lg text-navy/80 leading-relaxed">{s.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <section className="max-w-3xl mx-auto px-5 sm:px-8 py-8">
        <div className="rounded-[4px] bg-navy text-white p-6">
          <p className="font-display font-bold text-2xl">Shopping anywhere in Utah?</p>
          <p className="mt-1 text-white/80">See what homes are actually selling for before you offer.</p>
          <div className="mt-4">
            <Link href="/realestate/market-report" className="inline-block rounded-[3px] bg-terracotta px-5 py-2.5 text-sm font-semibold hover:bg-white hover:text-navy transition-colors">
              Find your market &rarr;
            </Link>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/75">
            {markets.map((a, i) => (
              <span key={a.slug}>
                {i > 0 && <span className="text-camel mx-1.5">&middot;</span>}
                <Link href={`/realestate/market-report/${a.slug}`} className="hover:text-white underline-offset-2 hover:underline">
                  {a.name}
                </Link>
              </span>
            ))}
          </p>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-5 sm:px-8 py-8">
        <h2 className="font-display font-bold text-3xl text-navy mb-4">Common questions</h2>
        <div className="divide-y divide-line border-y border-line">
          {faqs.map((f) => (
            <details key={f.q} className="py-4 group">
              <summary className="cursor-pointer font-semibold text-navy text-lg list-none flex justify-between gap-4">
                {f.q}
                <span className="text-terracotta group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="mt-2 text-navy/80 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="max-w-2xl mx-auto px-5 sm:px-8 py-12">
        <h2 className="font-display font-bold text-3xl text-navy mb-2">Start with a quick conversation</h2>
        <p className="text-navy/70 mb-6">Tell Lance what you&apos;re looking for and your timeline.</p>
        <LeadForm source="buyers-guide" />
      </section>
    </article>
  );
}
