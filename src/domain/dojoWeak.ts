/**
 * What he misses most, pure. Used by the Weak spots drill, the day's recap,
 * the Stats view and the Nexo summary.
 *
 * Ranking is the Wilson lower bound of the miss rate: 4 wrong of 6 outranks
 * 2 of 2, and 1 of 1 can never lead because a pattern needs two misses to
 * count at all. Two right answers in a row clear a pattern, the same rule as
 * "Misses only" (`isMissed`).
 */
import { inCap, isMissed, type DojoState, type Pattern } from './dojo.ts';

/** Misses before a pattern can be called weak: one is bad luck. */
export const WEAK_MIN_MISSES = 2;

/** Lower end of the 95% Wilson interval for `k` of `n`; 0 when nothing was seen. */
export function wilsonLower(k: number, n: number, z = 1.96): number {
  if (n <= 0) return 0;
  const p = Math.min(1, Math.max(0, k / n));
  const z2 = z * z;
  return Math.max(0, (p + z2 / (2 * n) - z * Math.sqrt((p * (1 - p) + z2 / (4 * n)) / n)) / (1 + z2 / n));
}

export interface WeakSpot {
  /** Pattern id, without the `p:` prefix. */
  id: string;
  wrong: number;
  seen: number;
  score: number;
}

/** Patterns still being missed, weakest first. Ties go to more misses, then to the id, so the order is stable. */
export function weakSpots(state: Pick<DojoState, 'items'>, limit = Infinity): WeakSpot[] {
  const out: WeakSpot[] = [];
  for (const [k, v] of Object.entries(state.items)) {
    if (!k.startsWith('p:') || !(v.w >= WEAK_MIN_MISSES) || !isMissed(state as DojoState, k)) continue;
    const seen = Math.max(v.s, v.w);
    out.push({ id: k.slice(2), wrong: v.w, seen, score: wilsonLower(v.w, seen) });
  }
  out.sort((a, b) => b.score - a.score || b.wrong - a.wrong || (a.id < b.id ? -1 : 1));
  return out.slice(0, limit);
}

/** The weak patterns the drill may ask: known to the dataset and inside the level filter. */
export function weakPool(
  state: Pick<DojoState, 'items' | 'prefs'>,
  resolve: (id: string) => Pattern | undefined,
  limit = 30,
): { p: Pattern; weight: number }[] {
  const out: { p: Pattern; weight: number }[] = [];
  for (const w of weakSpots(state)) {
    const p = resolve(w.id);
    if (p && p.id === w.id && inCap(p.level, state.prefs)) out.push({ p, weight: w.score });
    if (out.length >= limit) break;
  }
  return out;
}

/** Draws by weight, not repeating `last` while there is anything else to ask. `r` is a number in [0, 1). */
export function drawWeak(pool: { p: Pattern; weight: number }[], last: string | null, r: number): Pattern | null {
  const a = pool.length > 1 ? pool.filter((x) => x.p.id !== last) : pool;
  let t = r * a.reduce((s, x) => s + x.weight, 0);
  for (const x of a) {
    t -= x.weight;
    if (t < 0) return x.p;
  }
  return a[a.length - 1]?.p ?? null;
}

/** Today's misses, most missed first; empty once the day has changed. */
export function missedToday(state: Pick<DojoState, 'day'>, today: string): { key: string; n: number }[] {
  if (state.day.d !== today) return [];
  return Object.entries(state.day.m ?? {})
    .filter(([, n]) => typeof n === 'number' && n > 0)
    .map(([key, n]) => ({ key, n }))
    .sort((a, b) => b.n - a.n);
}
