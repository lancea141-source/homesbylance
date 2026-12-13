// v0.7.1 — 2026-12-13 — Lance's manual commentary ("Lance's Take") per report.
// Lives in the website repo, so pipeline re-publishes never overwrite it.
// Key: "<area-slug>/<YYYY-MM>". Add an entry, commit, and it appears on that report.
//
//   "traverse-mountain/2026-11": {
//     take: "Builders are leaning hard on rate buydowns ...",
//     updated: "2026-12-14",
//     replaceAutoRead: false, // true = hide the auto-written Market Read for this month
//   },

export type Commentary = { take: string; updated: string; replaceAutoRead?: boolean };

export const commentary: Record<string, Commentary> = {};

export function getCommentary(areaSlug: string, monthKey: string): Commentary | null {
  return commentary[`${areaSlug}/${monthKey}`] ?? null;
}
