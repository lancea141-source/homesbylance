// v0.7 — 2026-12-13 — real lastModified dates so Google can tell what changed.
// (v0.6 stamped every URL with "now", which search engines learn to ignore.)
import type { MetadataRoute } from "next";
import { series } from "@/lib/series";
import { getMarketAreas } from "@/lib/marketAreas";
import { getLatestEdition, hasMarketData, listEditions } from "@/lib/marketData";
import { SITE_BUILD_DATE, SITE_URL } from "@/lib/site";

const base = SITE_URL;
export const revalidate = 3600;

/** First day of the month after a report month — when that edition is published. */
const publishedOn = (monthKey: string) => {
  const [y, m] = monthKey.split("-").map(Number);
  const d = new Date(Date.UTC(y, m, 1));
  const now = new Date();
  return d > now ? now : d; // never claim a future date
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const built = new Date(`${SITE_BUILD_DATE}T00:00:00Z`);

  const latestByArea = Object.fromEntries(
    await Promise.all((await getMarketAreas()).map(async (a) => [a.slug, await getLatestEdition(a)] as const))
  );
  const newestReport = Object.values(latestByArea)
    .filter((d) => d !== null)
    .map((d) => publishedOn(d!.monthKey))
    .sort((a, b) => b.getTime() - a.getTime())[0];
  const reportsTouched = newestReport && newestReport > built ? newestReport : built;

  const staticRoutes: MetadataRoute.Sitemap = [
    { path: "", priority: 1 },
    { path: "/realestate", priority: 0.9 },
    { path: "/realestate/market-report", priority: 0.9, lastModified: reportsTouched },
    { path: "/realestate/traverse-mountain", priority: 0.9, lastModified: reportsTouched },
    { path: "/realestate/lehi", priority: 0.8, lastModified: reportsTouched },
    { path: "/realestate/draper", priority: 0.7, lastModified: reportsTouched },
    { path: "/realestate/buyers-guide", priority: 0.8 },
    { path: "/realestate/sellers-guide", priority: 0.8 },
    { path: "/realestate/homes", priority: 0.6 },
    { path: "/realestate/contact", priority: 0.6 },
    { path: "/methodology", priority: 0.6 },
    { path: "/testimonials", priority: 0.5 },
    { path: "/blog", priority: 0.6, lastModified: reportsTouched },
    { path: "/series", priority: 0.5 },
  ].map(({ path, priority, lastModified }) => ({
    url: `${base}${path}`,
    lastModified: lastModified ?? built,
    priority,
  }));

  const seriesRoutes = series.map((s) => ({
    url: `${base}/series/${s.slug}`,
    lastModified: built,
    priority: 0.4,
  }));

  const marketRoutes = (await getMarketAreas()).map((a) => {
    const d = latestByArea[a.slug];
    return {
      url: `${base}/realestate/market-report/${a.slug}`,
      lastModified: d ? publishedOn(d.monthKey) : built,
      changeFrequency: "monthly" as const,
      priority: d ? 0.9 : 0.4,
    };
  });

  const pastReportRoutes = (await getMarketAreas())
    .filter((a) => hasMarketData(a) && latestByArea[a.slug])
    .map((a) => ({
      url: `${base}/realestate/market-report/${a.slug}/past-reports`,
      lastModified: publishedOn(latestByArea[a.slug]!.monthKey),
      priority: 0.5,
    }));

  const editionRoutes = (
    await Promise.all(
      (await getMarketAreas()).filter(hasMarketData).map(async (a) =>
        (await listEditions(a, latestByArea[a.slug]?.monthKey)).map((month) => ({
          url: `${base}/realestate/market-report/${a.slug}/${month}`,
          lastModified: publishedOn(month),
          priority: 0.6,
        }))
      )
    )
  ).flat();

  return [...staticRoutes, ...seriesRoutes, ...marketRoutes, ...pastReportRoutes, ...editionRoutes];
}
