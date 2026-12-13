"use client";
// v0.7.1 — 2026-12-13 — "valuation" variant (property address + selling timeframe),
// referring report captured from ?from=, accessible labels.
// v0.6 — 2026-12-13 — honeypot + page URL sent with each lead.

import { useState } from "react";

const field =
  "w-full rounded-xl border border-navy/20 bg-white px-4 py-3 text-navy placeholder:text-navy/40 focus:outline-none focus:ring-2 focus:ring-terracotta";

export const TIMEFRAMES = [
  "Within 3 months",
  "3–6 months",
  "6–12 months",
  "12+ months",
  "Just curious about value",
] as const;

export default function LeadForm({
  source = "contact",
  variant = "general",
  submitLabel,
  messagePlaceholder,
}: {
  source?: string;
  variant?: "general" | "valuation";
  submitLabel?: string;
  messagePlaceholder?: string;
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const valuation = variant === "valuation";

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    // Which report or page sent them here (e.g. ?from=traverse-mountain-report).
    const from = new URLSearchParams(window.location.search).get("from");
    const fullSource = from ? `${source}:${from.slice(0, 60)}` : source;

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, source: fullSource, pageUrl: window.location.href }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="rounded-2xl bg-olive/15 border border-olive/30 p-6 text-center">
        <p className="font-display text-xl text-navy">Got it &mdash; thanks!</p>
        <p className="text-sm text-navy/70 mt-1">
          {valuation
            ? "Lance will pull the comps for your address and reach out, usually within one business day."
            : "Lance will be in touch shortly."}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="relative grid gap-4">
      {/* Honeypot: hidden from people, bots fill it and get silently dropped. */}
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />

      {valuation && (
        <label className="grid gap-1">
          <span className="text-sm font-semibold text-navy">Property address</span>
          <input name="address" required autoComplete="street-address" placeholder="1234 W Example Dr, Lehi" className={field} />
        </label>
      )}
      <label className="grid gap-1">
        <span className="sr-only">Full name</span>
        <input name="name" required autoComplete="name" placeholder="Full name" className={field} />
      </label>
      <label className="grid gap-1">
        <span className="sr-only">Email</span>
        <input name="email" type="email" required autoComplete="email" placeholder="Email" className={field} />
      </label>
      <label className="grid gap-1">
        <span className="sr-only">Phone (optional)</span>
        <input name="phone" type="tel" autoComplete="tel" placeholder="Phone (optional)" className={field} />
      </label>
      {valuation && (
        <label className="grid gap-1">
          <span className="text-sm font-semibold text-navy">When might you sell? <span className="font-normal text-navy/50">(optional)</span></span>
          <select name="timeframe" defaultValue="" className={field}>
            <option value="">Choose one</option>
            {TIMEFRAMES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </label>
      )}
      <label className="grid gap-1">
        <span className="sr-only">Message</span>
        <textarea
          name="message"
          rows={valuation ? 3 : 4}
          placeholder={messagePlaceholder ?? (valuation ? "Anything Lance should know? Upgrades, basement, lot, etc. (optional)" : "What can Lance help with?")}
          className={field}
        />
      </label>
      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded-full bg-terracotta text-cream px-6 py-3 text-sm font-semibold hover:bg-navy transition-colors disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : submitLabel ?? (valuation ? "Get my home's value" : "Send to Lance")}
      </button>
      {status === "error" && (
        <p role="alert" className="text-sm text-terracotta">
          Something went wrong &mdash; please call or text Lance at{" "}
          <a href="tel:+18018605225" className="underline">(801) 860-5225</a>.
        </p>
      )}
    </form>
  );
}
