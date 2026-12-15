// v0.7.5 — 2026-12-15 — "All About You" form (/welcome) → private Supabase table + email to Lance.
// Same env vars and delivery rule as /api/lead: saved if ANY channel succeeds.
import { NextRequest, NextResponse } from "next/server";
import { QUESTIONS } from "@/lib/aboutYou";

const SUPABASE_URL = process.env.SUPABASE_URL?.trim().replace(/\/+$/, "");
const SUPABASE_KEY = (process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY)?.trim();
const RESEND_API_KEY = process.env.RESEND_API_KEY?.trim();
const ALERT_TO = (process.env.LEAD_ALERT_EMAILS ?? "").split(",").map((s) => s.trim()).filter(Boolean);
const FROM = process.env.LEAD_FROM_EMAIL || "Local with Lance <leads@localwithlance.com>";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


const PHOTO_LABEL: Record<string, string> = { no: "No, keep photos private", yes: "Yes, OK to share / tag", ask: "Ask me first each time" };

const clip = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: NextRequest) {
  let b: Record<string, unknown>;
  try {
    b = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  if (clip(b.company, 200)) return NextResponse.json({ ok: true }); // honeypot

  const row: Record<string, string> = {
    name: clip(b.name, 120),
    email: clip(b.email, 200).toLowerCase(),
    phone: clip(b.phone, 40),
    photo_permission: ["no", "yes", "ask"].includes(String(b.photo_permission)) ? String(b.photo_permission) : "no",
    source: clip(b.source, 80) || "welcome-about-you",
    page_url: clip(b.pageUrl, 500),
    user_agent: clip(req.headers.get("user-agent"), 300),
  };
  for (const [k] of QUESTIONS) row[k] = clip(b[k], 1500);
  if (!row.name || !EMAIL_RE.test(row.email)) {
    return NextResponse.json({ error: "Please add your name and a valid email." }, { status: 400 });
  }

  const tasks: Promise<void>[] = [];
  if (SUPABASE_URL && SUPABASE_KEY) {
    tasks.push(
      (async () => {
        const headers: Record<string, string> = { apikey: SUPABASE_KEY, "Content-Type": "application/json", Prefer: "return=minimal" };
        if (SUPABASE_KEY.startsWith("eyJ")) headers.Authorization = `Bearer ${SUPABASE_KEY}`;
        const r = await fetch(`${SUPABASE_URL}/rest/v1/client_profiles`, { method: "POST", headers, body: JSON.stringify(row) });
        if (!r.ok) throw new Error(`Supabase ${r.status}: ${await r.text()}`);
      })()
    );
  }
  if (RESEND_API_KEY && ALERT_TO.length) {
    const lines: [string, string][] = [
      ["Name", row.name],
      ["Email", row.email],
      ["Phone", row.phone || "—"],
      ...QUESTIONS.map(([k, q]) => [q, row[k] || "—"] as [string, string]),
      ["Photos / social", PHOTO_LABEL[row.photo_permission]],
    ];
    const html = `<div style="font-family:Arial,sans-serif;color:#2F3E46;max-width:600px">
<h2 style="margin:0 0 4px;color:#C0652A">All About You: ${esc(row.preferred_name || row.name)}</h2>
<p style="margin:0 0 16px;font-size:13px;color:#6B7A3A">From localwithlance.com/welcome · private, don't forward</p>
${lines.map(([q, a]) => `<p style="margin:0 0 12px"><b>${esc(q)}</b><br><span style="white-space:pre-wrap">${esc(a)}</span></p>`).join("")}</div>`;
    tasks.push(
      (async () => {
        const r = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
          body: JSON.stringify({
            from: FROM,
            to: ALERT_TO,
            reply_to: row.email,
            subject: `All About You: ${row.name}`,
            html,
            text: lines.map(([q, a]) => `${q}\n${a}`).join("\n\n"),
          }),
        });
        if (!r.ok) throw new Error(`Resend ${r.status}: ${await r.text()}`);
      })()
    );
  }
  if (!tasks.length) {
    console.error("[about-you] no delivery channel configured");
    return NextResponse.json({ error: "Couldn't save right now. Please text Lance at 801-860-5225." }, { status: 503 });
  }
  const results = await Promise.allSettled(tasks);
  results.forEach((r) => r.status === "rejected" && console.error("[about-you]", r.reason));
  if (results.some((r) => r.status === "fulfilled")) return NextResponse.json({ ok: true });
  return NextResponse.json({ error: "Couldn't save right now. Please text Lance at 801-860-5225." }, { status: 502 });
}
