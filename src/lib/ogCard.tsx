// v0.7 — 2026-12-13 — branded 1200x630 share card (Facebook, iMessage, LinkedIn, X).
// Palette: Terracotta #C0652A · Olive #6B7A3A · Navy #2F3E46 · Camel #C2A178 · Cream #F4EDE4
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

let headshot: string | null | undefined;
async function headshotDataUrl(): Promise<string | null> {
  if (headshot !== undefined) return headshot;
  try {
    const buf = await readFile(join(process.cwd(), "src/assets/og-headshot.jpg"));
    headshot = `data:image/jpeg;base64,${buf.toString("base64")}`;
  } catch {
    headshot = null;
  }
  return headshot;
}

export type OgCard = {
  kicker: string;
  title: string;
  subtitle?: string;
  stat?: string;
  statLabel?: string;
  statNote?: string;
};

export async function renderOgCard(card: OgCard) {
  const photo = await headshotDataUrl();
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#F4EDE4", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1, padding: "56px 56px 48px 64px" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 26, fontWeight: 700, letterSpacing: 3, color: "#6B7A3A", textTransform: "uppercase" }}>
              {card.kicker}
            </div>
            <div style={{ display: "flex", fontSize: card.title.length > 28 ? 62 : 76, fontWeight: 800, color: "#2F3E46", lineHeight: 1.02, marginTop: 18 }}>
              {card.title}
            </div>
            {card.subtitle && (
              <div style={{ display: "flex", fontSize: 38, fontWeight: 700, color: "#C0652A", marginTop: 14 }}>{card.subtitle}</div>
            )}
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
            {card.stat ? (
              <div style={{ display: "flex", flexDirection: "column", background: "#2F3E46", color: "#F4EDE4", padding: "18px 28px", borderRadius: 6 }}>
                <div style={{ display: "flex", fontSize: 20, letterSpacing: 2, textTransform: "uppercase", color: "#C2A178" }}>{card.statLabel}</div>
                <div style={{ display: "flex", alignItems: "baseline" }}>
                  <div style={{ display: "flex", fontSize: 84, fontWeight: 800, lineHeight: 1 }}>{card.stat}</div>
                  {card.statNote && <div style={{ display: "flex", fontSize: 26, marginLeft: 14, color: "#C2A178" }}>{card.statNote}</div>}
                </div>
              </div>
            ) : (
              <div style={{ display: "flex" }} />
            )}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
              <div style={{ display: "flex", fontSize: 30, fontWeight: 800, color: "#2F3E46" }}>Local with Lance</div>
              <div style={{ display: "flex", fontSize: 20, color: "#2F3E46", opacity: 0.7 }}>localwithlance.com · (801) 860-5225</div>
            </div>
          </div>
        </div>
        {photo && (
          <div style={{ display: "flex", width: 360, height: "100%", borderLeft: "10px solid #C0652A" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photo} width={360} height={630} style={{ objectFit: "cover", width: 360, height: 630 }} alt="" />
          </div>
        )}
      </div>
    ),
    { ...OG_SIZE }
  );
}
