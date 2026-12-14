// v0.7.1 — 2026-12-13 — brings Lance's full GitHub Pages reports (the Mapleton-style
// design: Market Direction, The Deal, Reading the Two Numbers, $/sqft by segment,
// pricing model, charts) onto localwithlance.com.
//
// The pipeline's published HTML is fetched server-side, its CSS is retargeted so it
// works inside a shadow root (isolated from the site's Tailwind styles), heavy inline
// images are swapped for site assets, and links are rewritten to the website's own
// routes. Output is plain HTML/CSS (the pipeline pages have no scripts).
import { getMarketAreas, type MarketArea } from "@/lib/marketAreas";
import { MARKET_DATA_BASE, MARKET_REVALIDATE_SECONDS } from "@/lib/marketData";

export type ReportKind = "market" | "cma";

export type ReportHtml = {
  /** Retargeted <style> contents + wrapped body markup, ready for a shadow root. */
  html: string;
  /** Plain-text length of the report — sanity check that the fetch wasn't a stub. */
  textLength: number;
  sourceUrl: string;
};

const SITE_REPORT_BASE = "/realestate/market-report";
const VALUATION_URL = "/realestate/sellers-guide";

export function sourceUrl(area: MarketArea, month: string | null, kind: ReportKind): string {
  return `${MARKET_DATA_BASE}/${area.dataPath ?? ""}${month ? `history/${month}/` : ""}${kind === "cma" ? "cma-rates/" : ""}`;
}

export function sitePath(area: MarketArea, month: string | null, kind: ReportKind): string {
  return `${SITE_REPORT_BASE}/${area.slug}${month ? `/${month}` : ""}${kind === "cma" ? "/cma-adjustments" : ""}`;
}

/** CSS written for a full page → CSS for a shadow root. */
function retargetCss(css: string): string {
  return css
    .replace(/:root\b/g, ":host")
    .replace(/(^|[\s,{}>+~(])html\b(?=[\s,{.:#>+~[)])/g, "$1.lwl-doc")
    .replace(/(^|[\s,{}>+~(])body\b(?=[\s,{.:#>+~[)])/g, "$1.lwl-doc");
}

function rewriteLinks(body: string, area: MarketArea, month: string | null, kind: ReportKind, all: MarketArea[]): string {
  const marketHere = sitePath(area, month, "market");
  const cmaHere = sitePath(area, month, "cma");

  return body.replace(/href="([^"]*)"/g, (_m, href: string) => {
    let h = href;
    // Relative links between the two report types.
    if (h === "cma-rates/" || h === "cma-rates/index.html" || h === "./cma-rates/") h = cmaHere;
    else if (kind === "cma" && (h === "../" || h === "../index.html" || h === "./")) h = marketHere;
    // Archive links: "history/" from the latest page, "../" from a monthly page.
    else if (h === "history/" || h === "history/index.html" || (kind === "market" && month && (h === "../" || h === "../index.html")))
      h = `${SITE_REPORT_BASE}/${area.slug}/past-reports`;
    else if (/^https?:\/\/(www\.)?localwithlance\.com/i.test(h)) h = h.replace(/^https?:\/\/(www\.)?localwithlance\.com/i, "") || "/";
    // Absolute GitHub Pages links → website routes for whichever market they point at
    // (longest matching folder wins, so TM at the site root doesn't swallow the others).
    else if (h.startsWith(`${MARKET_DATA_BASE}/`)) {
      const target = all
        .filter((a) => typeof a.dataPath === "string" && h.startsWith(`${MARKET_DATA_BASE}/${a.dataPath}`))
        .sort((a, b) => (b.dataPath ?? "").length - (a.dataPath ?? "").length)[0];
      const rest = target ? h.slice(`${MARKET_DATA_BASE}/${target.dataPath}`.length) : "";
      const isKnown = target && (rest === "" || /^(index\.html|history|cma-rates)/.test(rest));
      if (target && isKnown) {
        const m = rest.match(/^history\/(\d{4}-\d{2})\/(cma-rates\/)?/);
        if (m) h = sitePath(target, m[1], m[2] ? "cma" : "market");
        else if (rest.startsWith("cma-rates")) h = sitePath(target, null, "cma");
        else if (rest.startsWith("history")) h = `${SITE_REPORT_BASE}/${target.slug}/past-reports`;
        else h = sitePath(target, null, "market");
      }
      // anything else on GitHub Pages (e.g. the compare tool) stays external
    }
    // The report's "get your real number" Google Form → the site's valuation form,
    // so every lead lands in the same place (Supabase + email alert).
    else if (/docs\.google\.com\/forms\//.test(h)) h = `${VALUATION_URL}?from=${area.slug}-report#home-value`;
    // Retired channel handle in older editions.
    else if (h.includes("youtube.com/@lance141")) h = "https://www.youtube.com/@LocalwithLance";

    const external = /^https?:\/\//.test(h);
    return external ? `href="${h}" target="_blank" rel="noopener noreferrer"` : `href="${h}"`;
  });
}

function prepare(raw: string, area: MarketArea, month: string | null, kind: ReportKind, all: MarketArea[]): string | null {
  const bodyMatch = raw.match(/<body[^>]*>([\s\S]*)<\/body>/i);
  if (!bodyMatch) return null;
  const styles = [...raw.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => retargetCss(m[1])).join("\n");

  let body = bodyMatch[1]
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/\son[a-z]+="[^"]*"/gi, "")
    // ~280 KB inline headshot on every page → the site's cached image.
    .replace(/src="data:image\/[a-z]+;base64,[^"]{20000,}"/g, 'src="/images/lance-headshot.jpg"');
  body = rewriteLinks(body, area, month, kind, all);

  const hostCss =
    ":host{display:block}.lwl-doc{background:#F4EDE4;color:#2F3E46;font-family:Georgia,'Times New Roman',serif;" +
    "line-height:1.45;padding:24px 12px 32px;-webkit-text-size-adjust:100%}.lwl-doc *{box-sizing:border-box}" +
    ".lwl-doc img{max-width:100%;height:auto}";
  return `<style>${hostCss}\n${styles}</style><div class="lwl-doc">${body}</div>`;
}

export async function getReportHtml(
  area: MarketArea,
  month: string | null,
  kind: ReportKind
): Promise<ReportHtml | null> {
  if (typeof area.dataPath !== "string") return null;
  const url = sourceUrl(area, month, kind);
  try {
    const res = await fetch(url, { next: { revalidate: MARKET_REVALIDATE_SECONDS } });
    if (!res.ok) return null;
    const [raw, all] = await Promise.all([res.text(), getMarketAreas()]);
    const html = prepare(raw, area, month, kind, all.length ? all : [area]);
    if (!html) return null;
    const textLength = raw.replace(/<style[\s\S]*?<\/style>/gi, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").length;
    // A stub/empty page is worse than the fallback view.
    if (textLength < 400) return null;
    return { html, textLength, sourceUrl: url };
  } catch {
    return null;
  }
}
