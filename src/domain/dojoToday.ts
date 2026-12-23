/**
 * Today's Dojo target and progress: the Dojo header and the Nexo summary both
 * read this (CONTRACT 10.3, 10.5). Pure; `now` is passed in, days are Asia/Tokyo.
 *
 * Nexo's plan gives the JLPT app minutes and `maxItems` in questions. Without a
 * plan for today the app keeps its own pace, OWN_QUESTIONS_PER_DAY.
 */
import { planFor, tokyoDay, type EcoAppPlan, type EcoStudyPlan } from '../eco/contract.ts';
import { dayKey, type DojoState } from './dojo.ts';

/** The pace Nexo plans with: three Dojo questions a minute. */
export const QUESTIONS_PER_MINUTE = 3;
/** Own pacing with no plan for today: a 15-minute block. */
export const OWN_QUESTIONS_PER_DAY = 15 * QUESTIONS_PER_MINUTE;

const DAY_MS = 86_400_000;

/** Answers on the Tokyo day of `now`. Progress saved before `hist` existed falls back to the Dojo's own day counter. */
export function dojoDoneOn(s: DojoState, now: number): number {
  const h = s.hist?.[tokyoDay(now)];
  if (typeof h === 'number') return h;
  return s.day.d === dayKey(now) ? s.day.n ?? 0 : 0;
}

/**
 * When an answer counts: the moment it was given, also if he moved on after midnight.
 * Once today's own count has begun (another device), it goes there, so the count is not reset.
 */
export function answerTime(countDay: string | undefined, answeredAt: number | undefined, now: number): number {
  return answeredAt === undefined || countDay === dayKey(now) ? now : answeredAt;
}

/** Consecutive Tokyo days with at least one answer, ending today or yesterday. */
export function dojoStreak(s: DojoState, now: number): number {
  const has = (t: number) => dojoDoneOn(s, t) > 0;
  let i = has(now) ? 0 : has(now - DAY_MS) ? 1 : -1;
  if (i < 0) return 0;
  let n = 0;
  while (has(now - i * DAY_MS)) {
    n++;
    i++;
  }
  return n;
}

/** Answers in the last 7 Tokyo days, today included. */
export function dojoWeek(s: DojoState, now: number): number {
  let n = 0;
  for (let i = 0; i < 7; i++) n += dojoDoneOn(s, now - i * DAY_MS);
  return n;
}

export interface DojoToday {
  target: number;
  done: number;
  /** The plan for today, if Nexo wrote one. */
  plan: EcoAppPlan | null;
  /** Tokyo day of the plan obeyed, or null with own pacing. */
  planDay: string | null;
}

/**
 * Question target from the plan. A plan written before the contract counted
 * questions carried a section count (1) in `maxItems`; fewer questions than
 * minutes is read as that, and the minutes set the target instead.
 */
export function planTarget(p: EcoAppPlan | null): number {
  if (!p) return OWN_QUESTIONS_PER_DAY;
  if (p.minutes <= 0) return 0;
  const n = Math.max(0, Math.floor(p.maxItems));
  return n >= p.minutes ? n : Math.round(p.minutes * QUESTIONS_PER_MINUTE);
}

export function dojoToday(s: DojoState, plan: EcoStudyPlan | null, now: number): DojoToday {
  const p = planFor(plan, 'jlpt', now);
  return { target: planTarget(p), done: dojoDoneOn(s, now), plan: p, planDay: p && plan ? plan.day : null };
}
