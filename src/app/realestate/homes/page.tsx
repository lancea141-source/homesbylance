import type { Metadata } from "next";
import LeadForm from "@/components/LeadForm";

export const metadata: Metadata = {
  title: "Search Homes",
  description: "Search homes for sale in Traverse Mountain and Lehi, UT.",
  alternates: { canonical: "/realestate/homes" },
};

export default function Homes() {
  return (
    <section className="max-w-3xl mx-auto px-5 sm:px-8 py-16">
      <p className="uppercase tracking-[0.2em] text-xs font-semibold text-olive mb-2">Search Homes</p>
      <h1 className="font-display text-4xl sm:text-5xl text-navy mb-6">Find Your Home</h1>
      <p className="text-lg text-navy/75 leading-relaxed mb-8">
        Search every live listing on UtahRealEstate.com, the official URE / WFRMLS feed. Want
        new Traverse Mountain or Lehi listings sent to you before they get picked over? Tell Lance below.
      </p>
      <a
        href="https://www.utahrealestate.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block rounded-full bg-terracotta text-cream px-6 py-3 text-sm font-semibold hover:bg-navy transition-colors"
      >
        Search on UtahRealEstate.com &rarr;
      </a>
      <div className="mt-14">
        <h2 className="font-display text-2xl text-navy mb-5">Get new listings first</h2>
        <LeadForm source="homes-alerts" />
      </div>
    </section>
  );
}
