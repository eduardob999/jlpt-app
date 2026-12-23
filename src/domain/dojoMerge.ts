/**
 * Merging two copies of Dojo progress: this device's and the account's, or an
 * imported file's. Pure. Merging never lowers a count, and merging the same
 * copy twice changes nothing, so a sync that runs again is harmless.
 *
 * Counters cannot be summed: two copies usually share most of their history,
 * and adding them would double it. So per item the copy that has seen the item
 * more often wins whole. When both devices practised the same item offline,
 * the smaller side's answers for that one item are not added; nothing is lost
 * for items only one side practised.
 */
import { reviveState, type DojoState, type ItemStat } from './dojo';

const num = (x: unknown): number => (typeof x === 'number' && Number.isFinite(x) ? x : 0);

function betterItem(a: ItemStat, b: ItemStat): ItemStat {
  if (a.s !== b.s) return a.s > b.s ? { ...a } : { ...b };
  return { s: a.s, c: Math.max(a.c, b.c), w: Math.max(a.w, b.w), k: Math.max(a.k, b.k), d: Math.max(a.d, b.d) };
}

/** `2026-12-6` style day keys, as numbers that sort by date. */
function dayOrd(d: string | undefined): number {
  const m = /^(\d+)-(\d+)-(\d+)$/.exec(d ?? '');
  return m ? Number(m[1]) * 10000 + Number(m[2]) * 100 + Number(m[3]) : -1;
}

/** True when `x`'s counters predate a reset made on the other copy. */
const wipedBy = (x: DojoState, other: DojoState): boolean => num(other.r) > 0 && num(other.r) > num(x.t);

export function mergeStates(aIn: DojoState, bIn: DojoState): DojoState {
  const a = reviveState(aIn);
  const b = reviveState(bIn);
  const aOut = wipedBy(a, b);
  const bOut = wipedBy(b, a);
  const A = aOut ? { ...a, items: {}, miss: {}, clusters: {}, day: {}, hist: {}, right: {} } : a;
  const B = bOut ? { ...b, items: {}, miss: {}, clusters: {}, day: {}, hist: {}, right: {} } : b;

  const items: Record<string, ItemStat> = {};
  for (const [k, v] of Object.entries(A.items)) items[k] = { ...v };
  for (const [k, v] of Object.entries(B.items)) items[k] = items[k] ? betterItem(items[k], v) : { ...v };

  const miss: Record<string, number> = { ...A.miss };
  for (const [k, v] of Object.entries(B.miss)) miss[k] = Math.max(num(miss[k]), num(v));

  const clusters: Record<string, { s: number; c: number }> = {};
  for (const [k, v] of Object.entries(A.clusters)) clusters[k] = { ...v };
  for (const [k, v] of Object.entries(B.clusters)) {
    const o = clusters[k];
    clusters[k] = !o ? { ...v } : o.s !== v.s ? (o.s > v.s ? o : { ...v }) : { s: o.s, c: Math.max(o.c, v.c) };
  }

  let day = { ...A.day };
  const da = dayOrd(A.day.d);
  const db = dayOrd(B.day.d);
  if (db > da) day = { ...B.day };
  else if (db === da && db >= 0 && num(B.day.n) > num(A.day.n)) day = { ...B.day };

  // Answers per day: the larger count for each day (the copies share most of their history).
  const hist: Record<string, number> = { ...(A.hist ?? {}) };
  for (const [k, v] of Object.entries(B.hist ?? {})) hist[k] = Math.max(num(hist[k]), num(v));

  // Right answers follow the copy whose count for that day was kept, so the pair stays consistent.
  const right: Record<string, number> = {};
  for (const k of Object.keys(hist)) {
    const an = num(A.hist?.[k]);
    const bn = num(B.hist?.[k]);
    const ar = A.right?.[k];
    const br = B.right?.[k];
    const v = an > bn ? ar : bn > an ? br : ar === undefined ? br : br === undefined ? ar : Math.max(num(ar), num(br));
    if (v !== undefined) right[k] = num(v);
  }

  // Settings follow whichever copy was saved last; on a tie, the first.
  const newer = num(b.t) > num(a.t) ? b : a;
  const out: DojoState = {
    items,
    miss,
    clusters,
    day,
    prefs: { ...newer.prefs },
    diff: [...newer.diff],
    hist,
    right,
  };
  const t = Math.max(num(a.t), num(b.t));
  const r = Math.max(num(a.r), num(b.r));
  if (t) out.t = t;
  if (r) out.r = r;
  const la = Math.max(aOut ? 0 : num(a.la), bOut ? 0 : num(b.la));
  if (la) out.la = la;
  return out;
}

/** Counts shown before and after an import. */
export interface ProgressCount {
  items: number;
  answers: number;
}

/** Items tracked, and answers recorded against patterns (`p:` keys), the Dojo's main unit. */
export function countProgress(s: DojoState): ProgressCount {
  let answers = 0;
  for (const [k, v] of Object.entries(s.items)) if (k.startsWith('p:')) answers += num(v.s);
  return { items: Object.keys(s.items).length, answers };
}

/** Same progress, compared by content: used to skip writes that change nothing. */
export function sameProgress(a: DojoState, b: DojoState): boolean {
  return JSON.stringify(canon(a)) === JSON.stringify(canon(b));
}

function canon(s: DojoState): unknown {
  const sort = <T,>(o: Record<string, T>): [string, T][] => Object.entries(o).sort(([x], [y]) => (x < y ? -1 : x > y ? 1 : 0));
  return [sort(s.items), sort(s.miss), sort(s.clusters), s.day, s.prefs, s.diff, s.r ?? 0, sort(s.hist ?? {}), s.la ?? 0, sort(s.right ?? {})];
}

/**
 * Reads progress from text: the Dojo's own state object, or the claude.ai
 * document it was stored in (`{ state: "<json>" }`). Null when it is neither.
 */
export function parseProgress(text: string): DojoState | null {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return null;
  }
  if (raw && typeof raw === 'object' && typeof (raw as { state?: unknown }).state === 'string') {
    try {
      raw = JSON.parse((raw as { state: string }).state);
    } catch {
      return null;
    }
  }
  if (!raw || typeof raw !== 'object') return null;
  const items = (raw as { items?: unknown }).items;
  if (!items || typeof items !== 'object' || Array.isArray(items)) return null;
  const clean: Record<string, ItemStat> = {};
  for (const [k, v] of Object.entries(items as Record<string, unknown>)) {
    if (!v || typeof v !== 'object') continue;
    const o = v as Record<string, unknown>;
    clean[k] = { s: num(o.s), c: num(o.c), w: num(o.w), k: num(o.k), d: num(o.d) };
  }
  return reviveState({ ...(raw as object), items: clean });
}
