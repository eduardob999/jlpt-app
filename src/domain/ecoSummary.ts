/**
 * The summary Nexo reads at `users/{uid}/eco/jlpt` (CONTRACT 3.2, 3.4, 10.2).
 *
 * Pure: built from the Dojo progress, the plan doc and the clock. Every count
 * is Dojo answers (questions); workbook attempts are not counted, so a section
 * practised in Workbooks never makes the Dojo look done or pending.
 *
 * - `dueNow`: questions still to do today (target minus done, never negative).
 * - `dueSchedule`: a day's own-pace target at the next Tokyo midnight. Without
 *   it a rest day in the plan would write `dueNow: 0`, Nexo would plan nothing
 *   for tomorrow from that, and the app would never be due again.
 */
import {
  ECO_JLPT,
  type EcoStudyPlan,
  type EcoSummary,
  type EcoSummaryExtras,
  type EcoSummaryInsight,
} from '../eco/contract.ts';
import type { DojoState } from './dojo.ts';
import { accuracy30, ecoHistory } from './dojoStats.ts';
import { weakSpots } from './dojoWeak.ts';
import { OWN_QUESTIONS_PER_DAY, dojoStreak, dojoToday, dojoWeek } from './dojoToday.ts';
import { nextTokyoMidnight } from './today.ts';

export type JlptEcoSummary = EcoSummary & EcoSummaryExtras & EcoSummaryInsight;

/** Pattern text and meaning by id; the dataset loads with the Dojo, so a summary can be built without it. */
export type PatternLabel = (id: string) => { pattern: string; meaning: string } | undefined;

export const TODAY_HREF = `${ECO_JLPT.base}?from=nexo#/today`;
export const BOOKS_HREF = `${ECO_JLPT.base}?from=nexo#/books`;
export const WORKBOOKS_HREF = `${ECO_JLPT.base}?from=nexo#/workbooks`;

/** Opens one pattern's card. */
export const patternHref = (id: string): string => `${ECO_JLPT.base}?from=nexo#/d/map/${encodeURIComponent(id)}`;

/** The v1.2 `weak` list: up to 5 patterns he misses most, each linking to its card. */
export function ecoWeak(dojo: DojoState, label: PatternLabel): NonNullable<EcoSummaryInsight['weak']> {
  const out: NonNullable<EcoSummaryInsight['weak']> = [];
  for (const w of weakSpots(dojo)) {
    const p = label(w.id);
    if (!p) continue;
    out.push({ label: p.pattern, note: `${p.meaning} · missed ${w.wrong} of ${w.seen}`, href: patternHref(w.id) });
    if (out.length === 5) break;
  }
  return out;
}

/**
 * `weak` is passed in because it needs the dataset; left out when unknown.
 * No `forecast`: the Dojo has no review schedule, so nothing falls due on a date.
 */
export function buildEcoSummary(
  dojo: DojoState,
  plan: EcoStudyPlan | null,
  now: number,
  appVersion: string,
  weak?: EcoSummaryInsight['weak'],
): JlptEcoSummary {
  const t = dojoToday(dojo, plan, now);
  const dueNow = Math.max(0, t.target - t.done);
  const week = dojoWeek(dojo, now);
  const today = t.target > 0 ? `${t.done}/${t.target} questions today` : `${t.done} questions today, rest day`;
  const headline = `Dojo ${today} · ${week} this week`;

  return {
    v: 1,
    app: 'jlpt',
    updatedAt: now,
    appVersion,
    dueNow,
    dueSchedule: [{ at: nextTokyoMidnight(now), n: OWN_QUESTIONS_PER_DAY }],
    newToday: 0,
    doneToday: t.done,
    streakDays: dojoStreak(dojo, now),
    lastAnswerAt: dojo.la ?? null,
    headline: headline.slice(0, 80),
    primary: { label: dueNow > 0 ? `Practise Dojo, ${dueNow} to go` : 'Open Dojo', href: TODAY_HREF },
    links: [
      { label: 'Workbooks', href: WORKBOOKS_HREF },
      { label: 'Books', href: BOOKS_HREF },
    ],
    todayTarget: t.target,
    todayDone: t.done,
    planDay: t.planDay,
    history: ecoHistory(dojo, now),
    accuracy30: accuracy30(dojo, now),
    ...(weak ? { weak } : {}),
  };
}

/** Equal for write purposes: everything but the write time. */
export function sameSummary(a: JlptEcoSummary, b: JlptEcoSummary): boolean {
  const strip = (s: JlptEcoSummary) => JSON.stringify({ ...s, updatedAt: 0 });
  return strip(a) === strip(b);
}

export type EcoWriteReason = 'round-end' | 'open' | 'hidden';
export const ECO_THROTTLE_MS = 10 * 60_000;
export const ECO_STALE_OPEN_MS = 6 * 3_600_000;

export interface EcoMemo {
  at: number;
  last: JlptEcoSummary | null;
}

/** Whether to write, given what this device last wrote (CONTRACT 3.4). Same policy as Kanjiba. */
export function shouldWriteEco(reason: EcoWriteReason, memo: EcoMemo | null, next: JlptEcoSummary, now: number): boolean {
  const changed = !memo?.last || !sameSummary(memo.last, next);
  if (!changed) return reason === 'open' && (!memo || now - memo.at > ECO_STALE_OPEN_MS);
  if (reason === 'round-end') return true;
  const since = memo ? now - memo.at : Infinity;
  if (since < ECO_THROTTLE_MS) return false;
  if (reason === 'open') return since > ECO_STALE_OPEN_MS || !memo;
  return true;
}
