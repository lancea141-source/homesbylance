// v0.7 — 2026-12-13 — Traverse Mountain guide now uses AreaGuide (live numbers + lead form).
import type { Metadata } from "next";
import Link from "next/link";
import AreaGuide from "@/components/AreaGuide";
import { marketAreas } from "@/lib/marketAreas";
import { getLatestEdition } from "@/lib/marketData";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Traverse Mountain Real Estate — Lehi, UT Neighborhood Guide",
  description:
    "Street-by-street guide to Traverse Mountain in Lehi, UT from the Realtor who lives there — live Market Index, home prices, days on market and what your home is worth.",
  alternates: { canonical: "/realestate/traverse-mountain" },
};

export default async function TraverseMountain() {
  const area = marketAreas.find((a) => a.slug === "traverse-mountain")!;
  const data = await getLatestEdition(area);
  return (
    <AreaGuide
      area={area}
      data={data}
      source="traverse-mountain-guide"
      kicker="Neighborhood Guide · Lehi, UT"
      title="Traverse Mountain"
      lede="Lance's home turf. Street-level knowledge of every pocket of the mountain — which streets trade fast, which builders are active, and what your home is actually worth right now."
      sections={[
        {
          heading: "What makes the mountain different",
          body: (
            <>
              <p>
                Traverse Mountain sits on the north end of Lehi, on the slopes above the Point of the Mountain. Homes
                range from townhomes near the bottom to custom builds with valley views up top, so two homes a few
                streets apart can trade at very different prices per square foot.
              </p>
              <p>
                That&apos;s why Lance builds a separate Traverse Mountain report every month instead of leaning on
                Lehi-wide numbers, and publishes the CMA adjustments he uses so you can check the math yourself.
              </p>
            </>
          ),
        },
        {
          heading: "Use the data",
          body: (
            <>
              <p>
                The{" "}
                <Link href="/realestate/market-report/traverse-mountain" className="text-terracotta font-semibold">
                  Traverse Mountain market report
                </Link>{" "}
                updates on the first of each month: Market Index, sales by segment, a 12-month price trend and the
                adjustment table (what a garage bay, a finished basement or an extra bath is actually worth here).
              </p>
              <p>
                Want to see the streets?{" "}
                <Link href="/series/neighborhoods" className="text-terracotta font-semibold">Watch the neighborhood walkthroughs</Link>.
              </p>
            </>
          ),
        },
        {
          heading: "Schools: a change coming in 2027",
          body: (
            <p>
              Traverse Mountain is in Lehi, which moves from Alpine School District to the new{" "}
              <strong>Aspen Peaks School District</strong> on July 1, 2027. Confirm assigned schools for a specific
              address with the district before you write an offer.
            </p>
          ),
        },
      ]}
    />
  );
}
