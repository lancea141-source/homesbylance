// v0.7.3 — 2026-12-14 — the market list now comes from the pipeline's areas.json,
// so a market Lance adds or updates in the Market Reports project appears here
// automatically (within an hour, or immediately after the publish ping).
// Local extras (blurbs, regions, videos) live in AREA_EXTRAS below.
// v0.6 — 2026-12-13 — added Draper, Herriman, Logan + per-edition video embeds.

export type MarketArea = {
  slug: string;
  name: string;
  region: string;
  blurb: string;
  /**
   * Folder of this area inside the tm-market-update GitHub Pages site
   * ("" = site root). Set for every published market.
   */
  dataPath?: string;
  county?: string;
  /** Slug of the county report this market belongs to (e.g. tooele-county). */
  parent?: string;
  /** YYYY-MM of the newest published month. */
  latestMonth?: string;
  /** Every published month (YYYY-MM), from areas.json. */
  months?: string[];
  /** Pipeline status for this market. */
  status?: "live" | "stale" | string;
  /** YouTube playlist for this area's report videos. */
  videoUrl?: string;
  /**
   * The YouTube video for each monthly edition, keyed YYYY-MM.
   * data.json's videoUrl (filled by the seo-sync Action) wins over this.
   */
  videos?: Record<string, string>;
};

type AreasJsonEntry = {
  slug?: string;
  name?: string;
  path?: string;
  county?: string | null;
  parent?: string | null;
  latestMonth?: string | null;
  months?: string[];
  status?: string;
  hasVideo?: boolean;
};

const PLAYLIST = "https://www.youtube.com/playlist?list=PLK8tY-dftL7g";

/** Website-only details the pipeline doesn't publish. Optional per market. */
const AREA_EXTRAS: Record<string, Partial<MarketArea>> = {
  "traverse-mountain": {
    region: "Lehi, UT",
    blurb: "Lance's home turf — the tightest, most detailed data on the mountain.",
    videoUrl: PLAYLIST,
  },
  lehi: { blurb: "Silicon Slopes growth, new construction, and established neighborhoods.", videoUrl: PLAYLIST },
  "eagle-mountain": { blurb: "Fast-growing, price-competitive alternative just west of Lehi." },
  "saratoga-springs": { blurb: "Lakeside living and new-build inventory on Utah Lake's west shore." },
  mapleton: { blurb: "Larger lots and a small-town feel at the foot of the mountains in south Utah County." },
  draper: { blurb: "Point of the Mountain neighbor — foothill estates, Suncrest, and SoJo commuter value." },
  herriman: { blurb: "Master-planned growth on the southwest bench — newer builds and family neighborhoods." },
  logan: { blurb: "Cache Valley's hub — USU, established neighborhoods, and more house for the money." },
  "tooele-county": { blurb: "The whole county in one report — Tooele City, Grantsville, Stansbury Park, Lake Point and more." },
  "tooele-city": { blurb: "Value and space within commuting range of the Salt Lake Valley." },
  grantsville: { blurb: "Room to spread out — acreage, horse property and a small-town pace." },
  "stansbury-park": { blurb: "Golf-course community with a tight-knit, established resale market, plus Lake Point." },
};

/** Display order: Lance's home markets first, then by county, then by name. */
const ORDER = ["traverse-mountain", "lehi", "saratoga-springs", "eagle-mountain", "mapleton"];

/** Used only if areas.json can't be read (keeps every existing page working). */
const FALLBACK: AreasJsonEntry[] = [
  { slug: "traverse-mountain", name: "Traverse Mountain", path: "", county: "Utah" },
  { slug: "lehi", name: "Lehi", path: "lehi/", county: "Utah" },
  { slug: "saratoga-springs", name: "Saratoga Springs", path: "saratoga-springs/", county: "Utah" },
  { slug: "draper", name: "Draper", path: "draper/", county: "Salt Lake" },
  { slug: "herriman", name: "Herriman", path: "herriman/", county: "Salt Lake" },
  { slug: "logan", name: "Logan", path: "logan/", county: "Cache" },
];

const MARKET_DATA_BASE = (
  process.env.MARKET_DATA_BASE || "https://lancea141-source.github.io/tm-market-update"
).replace(/\/+$/, "");

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const MONTH = /^\d{4}-(0[1-9]|1[0-2])$/;

function toArea(e: AreasJsonEntry): MarketArea | null {
  if (!e.slug || !SLUG.test(e.slug) || !e.name || typeof e.path !== "string") return null;
  if (e.status && e.status !== "live" && e.status !== "stale") return null; // e.g. the compare tool
  const extras = AREA_EXTRAS[e.slug] ?? {};
  const county = e.county ?? undefined;
  return {
    slug: e.slug,
    name: e.name,
    region: extras.region ?? (county ? `${county} County, UT` : "Utah"),
    blurb: extras.blurb ?? `Monthly housing market numbers for ${e.name}, Utah.`,
    dataPath: e.path,
    county,
    parent: e.parent ?? undefined,
    latestMonth: e.latestMonth && MONTH.test(e.latestMonth) ? e.latestMonth : undefined,
    months: Array.isArray(e.months) ? e.months.filter((m) => MONTH.test(m)).sort() : undefined,
    status: e.status ?? "live",
    videoUrl: extras.videoUrl,
    videos: extras.videos,
  };
}

function sortAreas(list: MarketArea[]): MarketArea[] {
  const rank = (a: MarketArea) => {
    const i = ORDER.indexOf(a.slug);
    return i === -1 ? ORDER.length : i;
  };
  return list.sort(
    (a, b) =>
      rank(a) - rank(b) ||
      (a.county ?? "").localeCompare(b.county ?? "") ||
      Number(!!a.parent) - Number(!!b.parent) ||
      a.name.localeCompare(b.name)
  );
}

/** Every published market, from the pipeline's areas.json (refreshed hourly). */
export async function getMarketAreas(): Promise<MarketArea[]> {
  let entries: AreasJsonEntry[] = FALLBACK;
  try {
    const res = await fetch(`${MARKET_DATA_BASE}/areas.json`, { next: { revalidate: 3600, tags: ["areas"] } });
    if (res.ok) {
      const json = (await res.json()) as unknown;
      const list = Array.isArray(json) ? json : (json as { areas?: unknown })?.areas;
      if (Array.isArray(list) && list.length) entries = list as AreasJsonEntry[];
    }
  } catch {
    // keep the fallback list
  }
  const seen = new Set<string>();
  return sortAreas(
    entries
      .map(toArea)
      .filter((a): a is MarketArea => a !== null && !seen.has(a.slug) && (seen.add(a.slug), true))
  );
}

export async function getArea(slug: string): Promise<MarketArea | undefined> {
  return (await getMarketAreas()).find((a) => a.slug === slug);
}

/** County label for grouping on the hub page. */
export function areaGroup(a: MarketArea): string {
  if (a.slug === "traverse-mountain" || a.slug === "lehi") return "Primary market";
  return a.county ? `${a.county} County` : "More of Utah";
}
