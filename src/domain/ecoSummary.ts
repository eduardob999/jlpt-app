/**
 * The summary Nexo reads at `users/{uid}/eco/jlpt` (CONTRACT 3.2, 3.4, 10.2).
 *
 * Pure: built from the books already in memory, the plan doc and the clock.
 *
 * - `dueNow`: sections still to do today (target minus done, never negative).
 *   With his own pacing that is 1 until a section is done, then 0.
 * - `dueSchedule`: one section at the next Tokyo midnight while any book is
 *   active. Without it a rest day in the plan would write `dueNow: 0`, Nexo
 *   would plan 0 sections for tomorrow from that, and the app would never be
 *   due again.
 */
import {
  ECO_JLPT,
  type EcoStudyPlan,
  type EcoSummary,
  type EcoSummaryExtras,
} from '../eco/contract.ts';
import { allAttempts, bookLabel, currentOf, questionRange, formatRange, type JlptBook } from './book.ts';
import { doneThisWeek, nextTokyoMidnight, streakDays, todayPlan, OWN_SECTIONS_PER_DAY } from './today.ts';

export type JlptEcoSummary = EcoSummary & EcoSummaryExtras;

export const TODAY_HREF = `${ECO_JLPT.base}?from=nexo#/today`;
export const BOOKS_HREF = `${ECO_JLPT.base}?from=nexo#/books`;

export function buildEcoSummary(
  books: readonly JlptBook[],
  plan: EcoStudyPlan | null,
  now: number,
  appVersion: string,
): JlptEcoSummary {
  const t = todayPlan(books, plan, now);
  const anyActive = books.some((b) => b.active);
  const dueNow = Math.max(0, t.target - t.done);
  const week = doneThisWeek(books, now);
  const last = books
    .flatMap((b) => allAttempts(b).map((a) => a.at))
    .reduce<number | null>((m, at) => (m === null || at > m ? at : m), null);

  let headline: string;
  if (!t.focus) headline = 'No workbook active';
  else {
    const sec = `${bookLabel(t.focus)} §${t.focus.currentSection} next`;
    headline = `${sec} · ${week} section${week === 1 ? '' : 's'} this week`;
  }

  const links = t.focus
    ? [
        { label: 'Books', href: BOOKS_HREF },
        {
          label: `${bookLabel(t.focus)} ${formatRange(questionRange(currentOf(t.focus)))}`.slice(0, 60),
          href: `${ECO_JLPT.base}?from=nexo#/book/${t.focus.id}`,
        },
      ]
    : [{ label: 'Books', href: BOOKS_HREF }];

  return {
    v: 1,
    app: 'jlpt',
    updatedAt: now,
    appVersion,
    dueNow,
    dueSchedule: anyActive ? [{ at: nextTokyoMidnight(now), n: OWN_SECTIONS_PER_DAY }] : [],
    newToday: 0,
    doneToday: t.done,
    streakDays: streakDays(books, now),
    lastAnswerAt: last,
    headline: headline.slice(0, 80),
    primary: { label: t.focus ? `Practise ${bookLabel(t.focus)}` : 'Open JLPT', href: TODAY_HREF },
    links,
    todayTarget: t.target,
    todayDone: t.done,
    planDay: t.planDay,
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
