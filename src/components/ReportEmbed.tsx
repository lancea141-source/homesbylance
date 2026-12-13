"use client";
// v0.7.1 — 2026-12-13 — renders a prepared GitHub Pages report inside a shadow root.
// Server HTML uses a declarative shadow root (<template shadowrootmode>), so the report
// is in the initial page for readers and crawlers. After client-side navigation the
// browser leaves the template inert, so we attach it by hand.
import { useEffect, useRef } from "react";

export default function ReportEmbed({ html, label }: { html: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = ref.current;
    if (!host || host.shadowRoot) return;
    const tpl = host.querySelector("template");
    if (!tpl) return;
    const root = host.attachShadow({ mode: "open" });
    root.appendChild(tpl.content.cloneNode(true));
    tpl.remove();
  }, [html]);

  return (
    <div
      ref={ref}
      role="region"
      aria-label={label}
      className="lwl-report"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: `<template shadowrootmode="open">${html}</template>` }}
    />
  );
}
