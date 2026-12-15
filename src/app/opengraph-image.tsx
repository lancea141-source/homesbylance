// v0.7.6 — 2026-12-15 — statewide share card.
// v0.7 — 2026-12-13 — default share card for every page without its own.
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/ogCard";

export const alt = "Local with Lance — Lance Anderson, Utah Realtor, based in Lehi";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgCard({
    kicker: "Lance Anderson · Utah Realtor®",
    title: "Utah Real Estate",
    subtitle: "Turning Real Estate Information into Better Decisions.",
  });
}
