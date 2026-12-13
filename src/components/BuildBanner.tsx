"use client";

import { useEffect, useState } from "react";
import { SITE_BUILD_DATE, SITE_VERSION } from "@/lib/site";

// v0.6: version comes from lib/site.ts. Bump there on every release.
const BUILD_VERSION = `${SITE_VERSION} · ${SITE_BUILD_DATE}`;

export default function BuildBanner() {
  const [loadedAt, setLoadedAt] = useState<string | null>(null);

  useEffect(() => {
    // Client-only timestamp: intentionally set after mount to avoid a
    // server/client hydration mismatch (server has no "current time" to render).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoadedAt(new Date().toLocaleString());
  }, []);

  // v0.6: never on production, even if NEXT_PUBLIC_BUILD_MODE is left on.
  // Still shows on Vercel preview deploys and locally when BUILD_MODE=true.
  if (process.env.NEXT_PUBLIC_BUILD_MODE !== "true") return null;
  if (process.env.NEXT_PUBLIC_VERCEL_ENV === "production") return null;

  return (
    <div className="w-full bg-navy text-white text-center text-[11px] font-semibold uppercase tracking-wide py-1.5">
      BUILD MODE &middot; {BUILD_VERSION}
      {loadedAt ? <> &middot; loaded {loadedAt}</> : null}
    </div>
  );
}
