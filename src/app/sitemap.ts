import type { MetadataRoute } from "next";
import { series } from "@/lib/series";
import { marketAreas } from "@/lib/marketAreas";
import { hasMarketData, listEditions } from "@/lib/marketData";

import { SITE_URL } from "@/lib/site";

const base = SITE_URL;

// v0.6 — 2026-12-13 — canonical domain from lib/site + every monthly edition.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    "",
    "/series",
    "/realestate",
    "/realestate/homes",
    "/realestate/traverse-mountain",
    "/realestate/market-report",
    "/realestate/buyers-guide",
    "/realestate/sellers-guide",
    "/realestate/contact",
    "/methodology",
    "/testimonials",
    "/blog",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
  }));

  const seriesRoutes = series.map((s) => ({
    url: `${base}/series/${s.slug}`,
    lastModified: new Date(),
  }));

  const marketRoutes = marketAreas.map((a) => ({
    url: `${base}/realestate/market-report/${a.slug}`,
    lastModified: new Date(),
  }));

  const editionRoutes = (
    await Promise.all(
      marketAreas.filter(hasMarketData).map(async (a) =>
        (await listEditions(a)).map((month) => ({
          url: `${base}/realestate/market-report/${a.slug}/${month}`,
          lastModified: new Date(`${month}-28T00:00:00Z`),
        }))
      )
    )
  ).flat();

  return [...staticRoutes, ...seriesRoutes, ...marketRoutes, ...editionRoutes];
}
