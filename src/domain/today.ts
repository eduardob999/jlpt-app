/**
 * What to practise now: the Today screen and the Nexo summary both read this.
 *
 * Pure. `now` is passed in; days are Asia/Tokyo days (CONTRACT 10.3 `tokyoDay`).
 */
import { planFor, tokyoDay, type EcoAppPlan, type EcoStudyPlan } from '../eco/contract.ts';
import { MODALITIES, allAttempts, lastAttemptAt, type JlptBook, type Modality } from './book.ts';

/** Own pacing when no plan for today exists: one section a day. */
export const OWN_SECTIONS_PER_DAY = 1;

export const DAY_MS = 86_400_000;

/** Epoch ms of the next Tokyo midnight after `now`. */
export function nextTokyoMidnight(now: number): number {
  const shifted = now + 9 * 3600_000;
  return Math.floor(shifted / DAY_MS) * DAY_MS + DAY_MS - 9 * 3600_000;
}

export function asModality(x: string | null | undefined): Modality | null {
  if (!x) return null;
  const t = x.trim().toLowerCase();
  return MODALITIES.find((m) => m.toLowerCase() === t) ?? null;
}

/**
 * Orders active books for practice: lowest current section first (the CLI's
 * "random" choice), then the one practised longest ago, then the higher level
 * (N1 before N2). Deterministic, so Today and the summary agree.
 */
export function rankBooks(books: readonly JlptBook[]): JlptBook[] {
  return books
    .filter((b) => b.active)
    .slice()
    .sort((x, y) => {
      if (x.currentSection !== y.currentSection) return x.currentSection - y.currentSection;
      const lx = lastAttemptAt(x) ?? -1;
      const ly = lastAttemptAt(y) ?? -1;
      if (lx !== ly) return lx - ly;
      if (x.level !== y.level) return x.level - y.level;
      return MODALITIES.indexOf(x.modality) - MODALITIES.indexOf(y.modality);
    });
}

export interface TodayPlan {
  /** The book to practise first, or null when nothing is active. */
  focus: JlptBook | null;
  /** Why it is first. */
  reason: 'plan' | 'lowest';
  /** The other active books, in rank order. */
  others: JlptBook[];
  /** Sections to do today, and how many are done. */
  target: number;
  done: number;
  /** The plan for today, if Nexo wrote one. */
  plan: EcoAppPlan | null;
  /** Tokyo day of the plan obeyed, or null. */
  planDay: string | null;
}

/** Number of attempts recorded on the Tokyo day of `now`. */
export function doneOn(books: readonly JlptBook[], now: number): number {
  const day = tokyoDay(now);
  return books.reduce((t, b) => t + allAttempts(b).filter((a) => tokyoDay(a.at) === day).length, 0);
}

export function todayPlan(books: readonly JlptBook[], plan: EcoStudyPlan | null, now: number): TodayPlan {
  const p = planFor(plan, 'jlpt', now);
  const ranked = rankBooks(books);
  const focusModality = asModality(p?.focus);
  let focus: JlptBook | null = null;
  let reason: TodayPlan['reason'] = 'lowest';
  if (focusModality) {
    focus = ranked.find((b) => b.modality === focusModality) ?? null;
    if (focus) reason = 'plan';
  }
  focus ??= ranked[0] ?? null;
  // The plan's count is Dojo questions (dojoToday.ts); workbooks keep their own pace, steered only by `focus`.
  const target = OWN_SECTIONS_PER_DAY;
  return {
    focus,
    reason,
    others: ranked.filter((b) => b !== focus),
    target: ranked.length ? target : 0,
    done: doneOn(books, now),
    plan: p,
    planDay: p && plan ? plan.day : null,
  };
}

/** Attempts in the last 7 Tokyo days, today included. */
export function doneThisWeek(books: readonly JlptBook[], now: number): number {
  const days = new Set<string>();
  for (let i = 0; i < 7; i++) days.add(tokyoDay(now - i * DAY_MS));
  return books.reduce((t, b) => t + allAttempts(b).filter((a) => days.has(tokyoDay(a.at))).length, 0);
}

/** Consecutive Tokyo days with at least one attempt, ending today or yesterday. */
export function streakDays(books: readonly JlptBook[], now: number): number {
  const days = new Set<string>();
  for (const b of books) for (const a of allAttempts(b)) days.add(tokyoDay(a.at));
  let start = 0;
  if (!days.has(tokyoDay(now))) {
    if (!days.has(tokyoDay(now - DAY_MS))) return 0;
    start = 1;
  }
  let n = 0;
  for (let i = start; days.has(tokyoDay(now - i * DAY_MS)); i++) n++;
  return n;
}
