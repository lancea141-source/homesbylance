// v0.7 — 2026-12-13 — default share card for every page without its own.
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/ogCard";

export const alt = "Local with Lance — Lance Anderson, Realtor, Traverse Mountain & Lehi, Utah";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgCard({
    kicker: "Lance Anderson · Realtor",
    title: "Turning real estate information into better decisions",
    subtitle: "Traverse Mountain · Lehi · Utah County",
  });
}
