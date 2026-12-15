"use client";
// v0.7.5 — 2026-12-15 — "All About You" web form on /welcome.
import { useState } from "react";
import { QUESTIONS } from "@/lib/aboutYou";

const input =
  "w-full rounded-[3px] border border-line bg-white px-3 py-2.5 text-navy placeholder:text-navy/35 focus:border-terracotta focus:outline-none";

export default function AboutYouForm() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [err, setErr] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const params = new URLSearchParams(window.location.search);
      const r = await fetch("/api/about-you", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          source: params.get("utm_medium") ? `welcome-about-you:${params.get("utm_medium")}` : "welcome-about-you",
          pageUrl: window.location.href,
        }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || "Something went wrong.");
      setState("done");
    } catch (x) {
      setErr(x instanceof Error ? x.message : "Something went wrong.");
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div role="status" className="rounded-[4px] border border-olive/40 bg-white p-6 text-center">
        <p className="font-display font-bold text-2xl text-navy">Thank you!</p>
        <p className="mt-1 text-navy/75">Now I know a little more about you. Talk soon!</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className="grid sm:grid-cols-3 gap-3">
        <label className="block">
          <span className="text-sm font-semibold text-navy">Your name *</span>
          <input name="name" required autoComplete="name" className={`${input} mt-1`} />
        </label>
        <label className="block">
          <span className="text-sm font-semibold text-navy">Email *</span>
          <input name="email" type="email" required autoComplete="email" className={`${input} mt-1`} />
        </label>
        <label className="block">
          <span className="text-sm font-semibold text-navy">Phone</span>
          <input name="phone" type="tel" autoComplete="tel" className={`${input} mt-1`} />
        </label>
      </div>
      {QUESTIONS.map(([k, q], i) => (
        <label key={k} className="block">
          <span className="text-sm font-semibold text-navy">
            <span className="text-olive mr-2">{String(i + 1).padStart(2, "0")}</span>
            {q}
          </span>
          <textarea name={k} rows={2} maxLength={1500} className={`${input} mt-1 resize-y`} />
        </label>
      ))}
      <fieldset>
        <legend className="text-sm font-semibold text-navy">May I share photos of you or tag you on social media?</legend>
        <div className="mt-2 flex flex-wrap gap-x-6 gap-y-2 text-navy/85">
          {[
            ["no", "No, keep them private"],
            ["ask", "Ask me first each time"],
            ["yes", "Yes, that's fine"],
          ].map(([v, l]) => (
            <label key={v} className="flex items-center gap-2">
              <input type="radio" name="photo_permission" value={v} defaultChecked={v === "no"} className="accent-terracotta" />
              {l}
            </label>
          ))}
        </div>
      </fieldset>
      <p className="text-xs text-navy/55">Your answers go only to Lance and are kept private.</p>
      {state === "error" && (
        <p role="alert" className="text-sm text-terracotta">{err}</p>
      )}
      <button
        type="submit"
        disabled={state === "sending"}
        className="rounded-[3px] bg-terracotta text-white px-6 py-3 font-semibold hover:bg-navy transition-colors disabled:opacity-60"
      >
        {state === "sending" ? "Sending…" : "Send to Lance"}
      </button>
    </form>
  );
}
