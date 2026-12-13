// v0.7 — 2026-12-13 — Draper neighborhood guide with live market numbers.
import type { Metadata } from "next";
import Link from "next/link";
import AreaGuide from "@/components/AreaGuide";
import { marketAreas } from "@/lib/marketAreas";
import { getLatestEdition } from "@/lib/marketData";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Living in Draper, UT — Neighborhoods, Schools & Home Prices",
  description:
    "A local Realtor's guide to Draper, Utah: SunCrest, the foothills, TRAX and FrontRunner access, school districts, and live home-price data updated monthly.",
  alternates: { canonical: "/realestate/draper" },
};

export default async function DraperGuide() {
  const area = marketAreas.find((a) => a.slug === "draper")!;
  const data = await getLatestEdition(area);
  return (
    <AreaGuide
      area={area}
      data={data}
      source="draper-guide"
      kicker="Neighborhood Guide · Salt Lake County"
      title="Living in Draper"
      lede="Draper is Traverse Mountain's neighbor across the Point of the Mountain — foothill trails, larger lots, the SunCrest ridge, and quick access to both Salt Lake and Silicon Slopes. Here's the lay of the land, plus the live numbers."
      sections={[
        {
          heading: "Why people move here",
          body: (
            <>
              <p>
                Draper splits the difference between Salt Lake City and Utah County jobs. Many buyers comparing
                Traverse Mountain also look at Draper: similar commute, more established neighborhoods, and a
                different school district.
              </p>
              <p>
                Transit is a real option here. TRAX Blue Line stations include Kimballs Lane and Draper Town Center,
                and the Draper FrontRunner station sits on the west side near I-15.
              </p>
            </>
          ),
        },
        {
          heading: "The main pockets",
          body: (
            <>
              <p>
                <strong>East bench and foothills</strong> — established neighborhoods, bigger lots and trail access
                along the Corner Canyon area.
              </p>
              <p>
                <strong>SunCrest</strong> — the ridge-top community that straddles Salt Lake and Utah counties. Views
                and space; winter driving is part of the deal.
              </p>
              <p>
                <strong>West Draper / South Mountain</strong> — newer construction, townhomes and quick freeway
                access toward Lehi.
              </p>
            </>
          ),
        },
        {
          heading: "Schools: check which county you're in",
          body: (
            <p>
              Most of Draper is in Salt Lake County and served by Canyons School District. The Utah County portion
              (part of SunCrest) is in Alpine School District today and moves to the new{" "}
              <strong>Aspen Peaks School District</strong> on July 1, 2027. Always confirm the assigned schools for a
              specific address with the district.
            </p>
          ),
        },
        {
          heading: "Draper vs. Traverse Mountain",
          body: (
            <p>
              Lance tracks both. Compare the{" "}
              <Link href="/realestate/market-report/draper" className="text-terracotta font-semibold">Draper report</Link>{" "}
              with the{" "}
              <Link href="/realestate/market-report/traverse-mountain" className="text-terracotta font-semibold">Traverse Mountain report</Link>{" "}
              — Market Index, price per square foot and days on market — to see which side of the mountain gives you
              more house for the money right now.
            </p>
          ),
        },
      ]}
    />
  );
}
