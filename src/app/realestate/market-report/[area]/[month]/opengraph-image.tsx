// v0.7 — 2026-12-13 — share card for a frozen monthly edition.
import { marketAreas } from "@/lib/marketAreas";
import { getEdition, isMonthKey, monthLabel } from "@/lib/marketData";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/ogCard";

export const alt = "Local with Lance monthly market report";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const revalidate = 86400;

export default async function Image({ params }: { params: Promise<{ area: string; month: string }> }) {
  const { area, month } = await params;
  const item = marketAreas.find((a) => a.slug === area);
  const d = item && isMonthKey(month) ? await getEdition(item, month) : null;
  return renderOgCard({
    kicker: "Market Report",
    title: item?.name ?? "Utah Market Report",
    subtitle: d?.reportMonth ?? (isMonthKey(month) ? monthLabel(month) : undefined),
    stat: d ? String(d.index) : undefined,
    statLabel: "Market Index",
    statNote: "/100",
  });
}
