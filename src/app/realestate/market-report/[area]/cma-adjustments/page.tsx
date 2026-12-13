// v0.7.1 — 2026-12-13 — latest CMA adjustment table for an area (Lance's full design).
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { marketAreas } from "@/lib/marketAreas";
import { getLatestEdition, hasMarketData, listEditions } from "@/lib/marketData";
import { getReportHtml } from "@/lib/reportEmbed";
import ReportShell from "@/components/ReportShell";

export const revalidate = 3600;

export function generateStaticParams() {
  return marketAreas.filter(hasMarketData).map((a) => ({ area: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ area: string }> }): Promise<Metadata> {
  const { area } = await params;
  const item = marketAreas.find((a) => a.slug === area);
  if (!item) return {};
  const latest = await getLatestEdition(item);
  return {
    title: `${item.name} CMA Adjustment Table${latest ? `, ${latest.reportMonth}` : ""}`,
    description: `What features are actually worth in ${item.name}, ${item.region}: the CMA adjustments Lance Anderson uses (garage bays, finished basement, baths, lot size), with confidence for each, refit monthly from MLS sales.`,
    alternates: { canonical: `/realestate/market-report/${item.slug}/cma-adjustments` },
  };
}

export default async function CmaLatest({ params }: { params: Promise<{ area: string }> }) {
  const { area } = await params;
  const item = marketAreas.find((a) => a.slug === area);
  if (!item || !hasMarketData(item)) notFound();
  const latest = await getLatestEdition(item);
  const [editions, embed] = await Promise.all([
    latest ? listEditions(item, latest.monthKey) : Promise.resolve([] as string[]),
    getReportHtml(item, null, "cma"),
  ]);
  if (!embed && !latest) notFound();
  return <ReportShell area={item} data={latest} month={null} kind="cma" embed={embed} editions={editions} />;
}
