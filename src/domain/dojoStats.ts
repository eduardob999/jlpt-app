/**
 * The Stats view's numbers, pure: answer days, accuracy by drill and by level,
 * mastery by cluster. Everything comes from the saved progress; nothing is
 * estimated. Days are Asia/Tokyo.
 */
import { tokyoDay, type EcoDay } from '../eco/contract.ts';
import { HIST_DAYS, type DojoState, type ItemStat, type Pattern } from './dojo.ts';

const DAY_MS = 86_400_000;
const num = (x: unknown): number => (typeof x === 'number' && Number.isFinite(x) ? x : 0);

export interface HeatCell {
  day: string;
  n: number;
  /** Right answers, or null when the day predates the count. */
  right: number | null;
  /** 0 = none, 1 to 4 = up to a third, two thirds, the whole, and more than the day's target. */
  step: 0 | 1 | 2 | 3 | 4;
}

/** Weeks of Monday-to-Sunday cells ending with the week of `now`; days after today are null. */
export function heatWeeks(s: Pick<DojoState, 'hist' | 'right'>, now: number, target: number, weeks = 18): (HeatCell | null)[][] {
  const dow = (new Date(now + 9 * 3_600_000).getUTCDay() + 6) % 7;
  const monday = now - (dow + 7 * (weeks - 1)) * DAY_MS;
  const goal = Math.max(1, target);
  return Array.from({ length: weeks }, (_, w) =>
    Array.from({ length: 7 }, (_, d) => {
      const at = monday + (w * 7 + d) * DAY_MS;
      if (at > now) return null;
      const day = tokyoDay(at);
      const n = num(s.hist?.[day]);
      const r = s.right?.[day];
      const step = n === 0 ? 0 : n < goal / 3 ? 1 : n < goal ? 2 : n < goal * 1.5 ? 3 : 4;
      return { day, n, right: r === undefined ? null : num(r), step };
    }),
  );
}

/** Days whose right answers were counted, oldest first: the summary's `history`. */
export function ecoHistory(s: Pick<DojoState, 'hist' | 'right'>, now: number): EcoDay[] {
  const oldest = tokyoDay(now - (HIST_DAYS - 1) * DAY_MS);
  return Object.entries(s.hist ?? {})
    .filter(([day, n]) => day >= oldest && num(n) > 0 && s.right?.[day] !== undefined)
    .map(([day, n]) => ({ day, n: num(n), right: Math.min(num(n), num(s.right?.[day])) }))
    .sort((a, b) => (a.day < b.day ? -1 : 1));
}

/** Share right over the last 30 days, or null under 20 answers with a known result. */
export function accuracy30(s: Pick<DojoState, 'hist' | 'right'>, now: number): number | null {
  const from = tokyoDay(now - 29 * DAY_MS);
  const days = ecoHistory(s, now).filter((d) => d.day >= from);
  const n = days.reduce((t, d) => t + d.n, 0);
  if (n < 20) return null;
  return Math.round((1000 * days.reduce((t, d) => t + d.right, 0)) / n) / 1000;
}

export interface Share {
  label: string;
  seen: number;
  right: number;
}

/** Item key prefix to the drill that records it. Cluster sort shares the pattern key, so it has no row. */
const KIND: [string, string][] = [
  ['g', 'Twin duel'],
  ['s', 'Sieve'],
  ['c', 'Connection'],
  ['e', 'Error hunt'],
  ['st', '★ Order'],
  ['eq', 'Formality ladder'],
  ['h', 'Vocab & keigo'],
  ['k', 'Vocab & keigo'],
  ['a', 'Vocab & keigo'],
  ['kg', 'Vocab & keigo'],
  ['sp', 'Vocab & keigo'],
];

function tally(rows: [string, ItemStat][], labels: string[]): Share[] {
  const by = new Map<string, Share>(labels.map((l) => [l, { label: l, seen: 0, right: 0 }]));
  for (const [l, v] of rows) {
    const o = by.get(l);
    if (!o) continue;
    o.seen += num(v.s);
    o.right += num(v.c);
  }
  return [...by.values()].filter((x) => x.seen > 0);
}

/** Accuracy per drill type, from the keys only that drill writes. */
export function byKind(s: Pick<DojoState, 'items'>): Share[] {
  const kind = new Map(KIND);
  return tally(
    Object.entries(s.items).map(([k, v]) => [kind.get(k.slice(0, k.indexOf(':'))) ?? '', v]),
    [...new Set(KIND.map((k) => k[1]))],
  );
}

/** Accuracy on grammar patterns per JLPT level, N5 first. */
export function byLevel(s: Pick<DojoState, 'items'>, patterns: Pattern[]): Share[] {
  const lv = new Map(patterns.map((p) => ['p:' + p.id, p.level]));
  return tally(Object.entries(s.items).map(([k, v]) => [lv.get(k) ?? '', v]), ['N5', 'N4', 'N3', 'N2', 'N1']);
}

export interface ClusterMastery {
  cluster: string;
  total: number;
  /** Right at least twice in a row on the last answers. */
  mastered: number;
  /** Answered, not yet mastered. */
  learning: number;
}

/** Mastery of the given patterns by meaning cluster, the most practised first. */
export function clusterMastery(s: Pick<DojoState, 'items'>, patterns: Pattern[]): ClusterMastery[] {
  const by = new Map<string, ClusterMastery>();
  for (const p of patterns) {
    const o = by.get(p.cluster) ?? { cluster: p.cluster, total: 0, mastered: 0, learning: 0 };
    by.set(p.cluster, o);
    o.total++;
    const it = s.items['p:' + p.id];
    if (!it || !it.s) continue;
    if (it.k >= 2) o.mastered++;
    else o.learning++;
  }
  return [...by.values()].sort(
    (a, b) => b.mastered + b.learning - (a.mastered + a.learning) || b.total - a.total || (a.cluster < b.cluster ? -1 : 1),
  );
}
