// v0.7.3 — 2026-12-14 — also refreshes the market list (areas.json) and CMA pages, so a
//   brand-new market appears right after its first publish.
// v0.7 — 2026-12-13 — called by the Apps Script pipeline right after a publish.
//   GET/POST /api/reports-published?area=traverse-mountain&month=2026-12
// 1. Refreshes the cached report pages so the new month shows immediately
//    (instead of waiting up to an hour for ISR).
// 2. Submits the affected URLs to IndexNow (Bing, Yandex, Seznam, Naver —
//    Bing powers ChatGPT search and Copilot), so they're crawled within hours.
// Only this site's own URLs can ever be submitted, so it needs no secret:
// the worst a stranger can do is ask search engines to recrawl our pages.
import { NextRequest, NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { getMarketAreas } from "@/lib/marketAreas";
import { isMonthKey } from "@/lib/marketData";
import { INDEXNOW_KEY, SITE_HOST, SITE_URL } from "@/lib/site";

async function handle(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const areaParam = sp.get("area")?.trim().toLowerCase() || "";
  const month = sp.get("month")?.trim() || "";

  // Refresh the market list first, so a new market in areas.json is known below.
  revalidateTag("areas", { expire: 0 });

  // "all" (or no area) = every area with live data.
  const areas = areaParam && areaParam !== "all"
    ? (await getMarketAreas()).filter((a) => a.slug === areaParam)
    : (await getMarketAreas()).filter((a) => typeof a.dataPath === "string");
  if (!areas.length) return NextResponse.json({ error: "Unknown area." }, { status: 400 });
  if (month && !isMonthKey(month)) return NextResponse.json({ error: "month must be YYYY-MM." }, { status: 400 });

  const paths = new Set<string>(["/realestate/market-report", "/blog", "/sitemap.xml"]);
  for (const a of areas) {
    paths.add(`/realestate/market-report/${a.slug}`);
    paths.add(`/realestate/market-report/${a.slug}/cma-adjustments`);
    if (month) {
      paths.add(`/realestate/market-report/${a.slug}/${month}`);
      paths.add(`/realestate/market-report/${a.slug}/${month}/cma-adjustments`);
    }
  }
  if (areas.some((a) => a.slug === "lehi")) paths.add("/realestate/lehi");
  if (areas.some((a) => a.slug === "draper")) paths.add("/realestate/draper");
  if (areas.some((a) => a.slug === "traverse-mountain")) paths.add("/realestate/traverse-mountain");

  for (const p of paths) revalidatePath(p);

  const urlList = [...paths].map((p) => `${SITE_URL}${p}`);
  let indexNow: { status: number } | { error: string };
  try {
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host: SITE_HOST,
        key: INDEXNOW_KEY,
        keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
        urlList,
      }),
    });
    indexNow = { status: res.status }; // 200/202 = accepted
  } catch (err) {
    indexNow = { error: String(err) };
  }

  console.log("reports-published:", JSON.stringify({ areas: areas.map((a) => a.slug), month, indexNow }));
  return NextResponse.json({ ok: true, revalidated: [...paths], indexNow });
}

export const GET = handle;
export const POST = handle;
