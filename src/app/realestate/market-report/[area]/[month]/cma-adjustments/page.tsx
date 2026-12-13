// v0.7.1 — 2026-12-13 — archived CMA adjustment table for one month (frozen as published).
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { marketAreas } from "@/lib/marketAreas";
import { getEdition, getLatestEdition, hasMarketData, isMonthKey, listEditions, monthLabel } from "@/lib/marketData";
import { getReportHtml } from "@/lib/reportEmbed";
import ReportShell from "@/components/ReportShell";

export const revalidate = 86400;
export const dynamicParams = true;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ area: string; month: string }>;
}): Promise<Metadata> {
  const { area, month } = await params;
  const item = marketAreas.find((a) => a.slug === area);
  if (!item || !isMonthKey(month)) return {};
  return {
    title: `${item.name} CMA Adjustment Table, ${monthLabel(month)}`,
    description: `The ${monthLabel(month)} CMA adjustments for ${item.name}, ${item.region}, as published.`,
    alternates: { canonical: `/realestate/market-report/${item.slug}/${month}/cma-adjustments` },
  };
}

export default async function CmaEdition({ params }: { params: Promise<{ area: string; month: string }> }) {
  const { area, month } = await params;
  const item = marketAreas.find((a) => a.slug === area);
  if (!item || !hasMarketData(item) || !isMonthKey(month)) notFound();
  const latest = await getLatestEdition(item);
  if (latest && month > latest.monthKey) notFound();
  const [data, embed, editions] = await Promise.all([
    getEdition(item, month),
    getReportHtml(item, month, "cma"),
    listEditions(item, latest?.monthKey ?? month),
  ]);
  if (!embed) notFound();
  return <ReportShell area={item} data={data} month={month} kind="cma" embed={embed} editions={editions} />;
}
