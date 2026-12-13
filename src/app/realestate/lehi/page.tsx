// v0.7 — 2026-12-13 — Lehi neighborhood guide with live market numbers.
import type { Metadata } from "next";
import Link from "next/link";
import AreaGuide from "@/components/AreaGuide";
import { marketAreas } from "@/lib/marketAreas";
import { getLatestEdition } from "@/lib/marketData";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Living in Lehi, UT — Neighborhoods, Schools & Home Prices",
  description:
    "A local Realtor's guide to Lehi, Utah: Silicon Slopes, Traverse Mountain, commute options, the 2027 school district change, and live home-price data updated monthly.",
  alternates: { canonical: "/realestate/lehi" },
};

export default async function LehiGuide() {
  const area = marketAreas.find((a) => a.slug === "lehi")!;
  const data = await getLatestEdition(area);
  return (
    <AreaGuide
      area={area}
      data={data}
      source="lehi-guide"
      kicker="Neighborhood Guide · Utah County"
      title="Living in Lehi"
      lede="Lehi sits at the Point of the Mountain between Salt Lake and Utah counties — the heart of Silicon Slopes, with everything from 1990s ramblers to brand-new townhomes and hillside custom builds. Here's how Lance thinks about it, plus the live numbers."
      sections={[
        {
          heading: "Why people move here",
          body: (
            <>
              <p>
                Lehi is where much of Utah&apos;s tech job growth landed. Big employers along the I-15 corridor and the
                Thanksgiving Point area mean a lot of buyers here are optimizing for commute first, then schools and
                space.
              </p>
              <p>
                It&apos;s also central: Salt Lake City to the north, Provo and Orem to the south, and the mountains on
                both sides. FrontRunner commuter rail stops in Lehi, and I-15 and Mountain View Corridor run through
                the city.
              </p>
            </>
          ),
        },
        {
          heading: "The main pockets",
          body: (
            <>
              <p>
                <strong>Traverse Mountain</strong>{" "}— hillside neighborhoods on the north end with views, trails and
                some of the area&apos;s newest construction. It&apos;s Lance&apos;s home turf;{" "}
                <Link href="/realestate/traverse-mountain" className="text-terracotta font-semibold">see the Traverse Mountain guide</Link>.
              </p>
              <p>
                <strong>Old Lehi / downtown</strong> — older homes, bigger lots and the most character per dollar.
              </p>
              <p>
                <strong>West Lehi and the newer master-planned areas</strong> — lots of townhomes and newer
                single-family, often with HOAs and community amenities. Pricing here moves with builder incentives, so
                resale sellers compete with new construction.
              </p>
            </>
          ),
        },
        {
          heading: "Schools: a change coming in 2027",
          body: (
            <p>
              Lehi is in Alpine School District today. Voters approved splitting Alpine into three districts, and Lehi
              moves to the new <strong>Aspen Peaks School District</strong> (with American Fork, Alpine, Cedar Hills,
              Highland and part of Draper) when it starts operating on July 1, 2027. School assignments for a specific
              address can change, so always confirm boundaries with the district before you write an offer.
            </p>
          ),
        },
        {
          heading: "How to read the Lehi numbers",
          body: (
            <p>
              Lehi is a big, mixed market, so a citywide median hides a lot. Townhomes, older ramblers and new
              hillside homes each trade on their own curve. That&apos;s why the{" "}
              <Link href="/realestate/market-report/lehi" className="text-terracotta font-semibold">Lehi report</Link>{" "}
              breaks sales into segments and publishes a CMA adjustment table, and why Lance prices homes street by
              street rather than off a single number.
            </p>
          ),
        },
      ]}
    />
  );
}
