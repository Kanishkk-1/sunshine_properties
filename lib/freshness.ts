/**
 * "Just listed" freshness — surfaces recently added properties so the daily
 * posting workflow (team adds via the admin panel) feels live without manual
 * tagging. Everything here is derived from a listing's createdAt.
 */

/** A listing stays "fresh" (NEW badge + Just-listed strip) for this many days. */
export const FRESH_DAYS = 14;

function daysSince(iso?: string): number {
  if (!iso) return Infinity;
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return Infinity;
  const ms = Date.now() - then;
  return Math.floor(ms / 86_400_000);
}

export function isFresh(iso?: string): boolean {
  const d = daysSince(iso);
  return d >= 0 && d <= FRESH_DAYS;
}

/** Human "when it was listed", only meant to be shown while still fresh. */
export function listedLabel(iso?: string): string {
  const d = daysSince(iso);
  if (!Number.isFinite(d) || d < 0) return "";
  if (d === 0) return "Listed today";
  if (d === 1) return "Listed yesterday";
  if (d < 7) return `Listed ${d} days ago`;
  const w = Math.floor(d / 7);
  return w <= 1 ? "Listed last week" : `Listed ${w} weeks ago`;
}

/** Newest-first by createdAt (stable for equal dates). */
export function byNewest<T extends { createdAt?: string }>(a: T, b: T): number {
  const ta = a.createdAt ? new Date(a.createdAt).getTime() : 0;
  const tb = b.createdAt ? new Date(b.createdAt).getTime() : 0;
  return tb - ta;
}

/** Count how many listings in a set are currently fresh. */
export function freshCount(items: Array<{ createdAt?: string }>): number {
  return items.reduce((n, p) => (isFresh(p.createdAt) ? n + 1 : n), 0);
}
