// v0.7.1 — 2026-12-13 — property_address + timeframe (home valuation form).
// v0.6.1 — 2026-12-13 — env keys trimmed; key-prefix sanity logging.
// v0.6 — 2026-12-13 — lead capture: Supabase (system of record) + Resend email alert.
//
// Env vars (Vercel → Settings → Environment Variables, Production + Preview):
//   SUPABASE_URL            https://<project-ref>.supabase.co
//   SUPABASE_SECRET_KEY     sb_secret_... (or legacy service_role JWT). Server-only, never NEXT_PUBLIC.
//   RESEND_API_KEY          re_...
//   LEAD_ALERT_EMAILS       comma-separated inboxes that get the alert
//   LEAD_FROM_EMAIL         optional, default "Local with Lance <leads@localwithlance.com>"
//   LEAD_WEBHOOK_URL        optional legacy forward (Apps Script / Zapier), still honored
//
// Delivery rule: the lead counts as captured if ANY channel succeeds. If every
// configured channel fails, the visitor gets an error and is told to call/email,
// so a lead is never silently dropped.
import { NextRequest, NextResponse } from "next/server";
import { SITE_HOST } from "@/lib/site";

const SUPABASE_URL = process.env.SUPABASE_URL?.trim().replace(/\/+$/, "");
// v0.6.1: trim — a pasted key with a trailing space/newline is rejected as "invalid".
const SUPABASE_KEY = (process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY)?.trim();
const RESEND_API_KEY = process.env.RESEND_API_KEY?.trim();
const LEAD_ALERT_EMAILS = (process.env.LEAD_ALERT_EMAILS ?? "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);
const LEAD_FROM_EMAIL = process.env.LEAD_FROM_EMAIL || "Local with Lance <leads@localwithlance.com>";
const LEAD_WEBHOOK_URL = process.env.LEAD_WEBHOOK_URL;

// Multi-tenant foundation: every row carries agent/org from day one.
const AGENT_ID = process.env.LEAD_AGENT_ID || "lance";
const ORG_ID = process.env.LEAD_ORG_ID || "local-with-lance";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Lead = {
  name: string;
  email: string;
  phone: string;
  property_address: string;
  timeframe: string;
  message: string;
  source: string;
  page_url: string;
  user_agent: string;
  submitted_at: string;
};

const clip = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

async function saveToSupabase(lead: Lead): Promise<void> {
  const headers: Record<string, string> = {
    apikey: SUPABASE_KEY!,
    "Content-Type": "application/json",
    Prefer: "return=minimal",
  };
  // Legacy service_role keys are JWTs and also go in Authorization;
  // new sb_secret_ keys only go in the apikey header.
  if (SUPABASE_KEY!.startsWith("eyJ")) headers.Authorization = `Bearer ${SUPABASE_KEY}`;

  const res = await fetch(`${SUPABASE_URL}/rest/v1/leads`, {
    method: "POST",
    headers,
    body: JSON.stringify({ ...lead, agent_id: AGENT_ID, org_id: ORG_ID }),
  });
  if (!res.ok) throw new Error(`Supabase ${res.status}: ${await res.text()}`);
}

async function sendAlert(lead: Lead): Promise<void> {
  const rows: [string, string][] = [
    ["Name", lead.name],
    ["Email", lead.email],
    ["Phone", lead.phone || "—"],
    ...(lead.property_address ? ([["Property", lead.property_address]] as [string, string][]) : []),
    ...(lead.timeframe ? ([["Timeframe", lead.timeframe]] as [string, string][]) : []),
    ["Source", lead.source],
    ["Page", lead.page_url || "—"],
    ["Message", lead.message || "—"],
  ];
  const phoneDigits = lead.phone.replace(/[^\d+]/g, "");
  const html = `
<div style="font-family:Arial,sans-serif;color:#2F3E46;max-width:560px">
  <h2 style="margin:0 0 4px;color:#C0652A">New website lead</h2>
  <p style="margin:0 0 16px;font-size:13px;color:#6B7A3A">${esc(SITE_HOST)} · ${esc(lead.submitted_at)}</p>
  <table style="border-collapse:collapse;width:100%;font-size:14px">
    ${rows
      .map(
        ([k, v]) =>
          `<tr><td style="padding:6px 10px 6px 0;font-weight:bold;vertical-align:top;white-space:nowrap">${k}</td><td style="padding:6px 0;white-space:pre-wrap">${esc(v)}</td></tr>`
      )
      .join("")}
  </table>
  <p style="margin-top:18px">
    ${phoneDigits ? `<a href="tel:${esc(phoneDigits)}" style="background:#C0652A;color:#fff;padding:10px 16px;text-decoration:none;border-radius:3px;margin-right:8px">Call</a><a href="sms:${esc(phoneDigits)}" style="background:#2F3E46;color:#fff;padding:10px 16px;text-decoration:none;border-radius:3px;margin-right:8px">Text</a>` : ""}
    <a href="mailto:${esc(lead.email)}" style="background:#6B7A3A;color:#fff;padding:10px 16px;text-decoration:none;border-radius:3px">Email</a>
  </p>
</div>`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: LEAD_FROM_EMAIL,
      to: LEAD_ALERT_EMAILS,
      reply_to: lead.email,
      subject: lead.property_address
        ? `Home value request: ${lead.property_address} (${lead.name})`
        : `New lead: ${lead.name} (${lead.source})`,
      html,
      text,
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}

async function forwardWebhook(lead: Lead): Promise<void> {
  const res = await fetch(LEAD_WEBHOOK_URL!, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(lead),
  });
  if (!res.ok) throw new Error(`Webhook ${res.status}`);
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never fill the hidden "company" field. Pretend success.
  if (clip(body.company, 200)) return NextResponse.json({ ok: true });

  const lead: Lead = {
    name: clip(body.name, 120),
    email: clip(body.email, 200).toLowerCase(),
    phone: clip(body.phone, 40),
    property_address: clip(body.address, 200),
    timeframe: clip(body.timeframe, 60),
    message: clip(body.message, 4000),
    source: clip(body.source, 80) || "website",
    page_url: clip(body.pageUrl, 500),
    user_agent: clip(req.headers.get("user-agent"), 300),
    submitted_at: new Date().toISOString(),
  };

  if (!lead.name || !EMAIL_RE.test(lead.email)) {
    return NextResponse.json({ error: "Name and a valid email are required." }, { status: 400 });
  }

  const channels: { name: string; run: () => Promise<void> }[] = [];
  if (SUPABASE_URL && SUPABASE_KEY) channels.push({ name: "supabase", run: () => saveToSupabase(lead) });
  if (RESEND_API_KEY && LEAD_ALERT_EMAILS.length) channels.push({ name: "email", run: () => sendAlert(lead) });
  if (LEAD_WEBHOOK_URL) channels.push({ name: "webhook", run: () => forwardWebhook(lead) });

  if (channels.length === 0) {
    // Nothing configured: keep the lead in Vercel function logs and flag loudly.
    console.error("LEAD NOT DELIVERED — no lead channels configured:", JSON.stringify(lead));
    return NextResponse.json({ ok: true });
  }

  if (SUPABASE_KEY && !/^(sb_secret_|eyJ)/.test(SUPABASE_KEY))
    console.error("SUPABASE_SECRET_KEY looks wrong: expected sb_secret_… (did a publishable or masked key get pasted?)");
  if (RESEND_API_KEY && !RESEND_API_KEY.startsWith("re_"))
    console.error("RESEND_API_KEY looks wrong: expected re_…");

  const results = await Promise.allSettled(channels.map((c) => c.run()));
  results.forEach((r, i) => {
    if (r.status === "rejected") console.error(`Lead channel "${channels[i].name}" failed:`, r.reason);
  });

  if (results.some((r) => r.status === "fulfilled")) return NextResponse.json({ ok: true });

  console.error("LEAD NOT DELIVERED — all channels failed:", JSON.stringify(lead));
  return NextResponse.json({ error: "Something went wrong." }, { status: 502 });
}
