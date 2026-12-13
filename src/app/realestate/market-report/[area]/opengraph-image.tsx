// v0.7.1 — 2026-12-13 — label from marketLabels. v0.7 — — share card for an area's latest market report.
import { marketAreas } from "@/lib/marketAreas";
import { getLatestEdition } from "@/lib/marketData";
import { indexBand } from "@/lib/marketLabels";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/ogCard";

export const alt = "Local with Lance market report";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const revalidate = 3600;

export default async function Image({ params }: { params: Promise<{ area: string }> }) {
  const { area } = await params;
  const item = marketAreas.find((a) => a.slug === area);
  const d = item ? await getLatestEdition(item) : null;
  return renderOgCard({
    kicker: "Market Report",
    title: item?.name ?? "Utah Market Report",
    subtitle: d?.reportMonth ?? item?.region,
    stat: d ? String(d.index) : undefined,
    statLabel: d ? `Market Index · ${indexBand(d.index).label}` : "Market Index",
    statNote: "/100",
  });
}
