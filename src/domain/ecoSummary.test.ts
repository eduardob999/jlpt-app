import { describe, expect, it } from 'vitest';
import { dueAt, isEcoStudyPlan, isEcoSummary, type EcoStudyPlan } from '../eco/contract';
import { emptyState, recordAnswer, type DojoState } from './dojo';
import {
  ECO_STALE_OPEN_MS,
  ECO_THROTTLE_MS,
  TODAY_HREF,
  buildEcoSummary,
  sameSummary,
  shouldWriteEco,
} from './ecoSummary';

const NOW = Date.UTC(2026, 11, 11, 3, 0); // 12:00 Tokyo
const DAY = 86_400_000;

/** Invented progress: `n` answers at `at`. */
function answered(n: number, at: number, s: DojoState = emptyState()): DojoState {
  for (let i = 0; i < n; i++) recordAnswer(s, ['p:x'], i % 2 === 0, {}, 'x', at);
  return s;
}

const plan = (maxItems: number, minutes = 15): EcoStudyPlan => ({
  v: 1, kind: 'plan', day: '2026-12-11', updatedAt: NOW, minutes: 30,
  apps: { jlpt: { minutes, maxItems, maxNew: 0, slot: null, focus: null, note: '' } },
});

describe('buildEcoSummary', () => {
  it('is a valid summary that Nexo accepts, and not a plan', () => {
    const s = buildEcoSummary(emptyState(), null, NOW, '0.1.0');
    expect(isEcoSummary(s)).toBe(true);
    expect(isEcoStudyPlan(s)).toBe(false);
    expect(s.app).toBe('jlpt');
    expect(s.primary.href).toBe(TODAY_HREF);
    expect(TODAY_HREF).toBe('https://eduardob999.github.io/jlpt-app/?from=nexo#/today');
    expect(s.links.length).toBeLessThanOrEqual(3);
  });

  it('own pacing: 45 questions, counted from Dojo answers', () => {
    const before = buildEcoSummary(emptyState(), null, NOW, 'v');
    expect(before).toMatchObject({ dueNow: 45, todayTarget: 45, todayDone: 0, doneToday: 0, planDay: null, streakDays: 0 });
    expect(before.headline).toBe('Dojo 0/45 questions today · 0 this week');

    const after = buildEcoSummary(answered(12, NOW - 60_000), null, NOW, 'v');
    expect(after).toMatchObject({ dueNow: 33, todayTarget: 45, todayDone: 12, doneToday: 12, streakDays: 1 });
    expect(after.lastAnswerAt).toBe(NOW - 60_000);
    expect(after.primary.label).toBe('Practise Dojo, 33 to go');
  });

  it('follows the plan question count and reports the plan day', () => {
    const s = buildEcoSummary(answered(30, NOW - 60_000), plan(30), NOW, 'v');
    expect(s).toMatchObject({ dueNow: 0, todayTarget: 30, todayDone: 30, planDay: '2026-12-11' });
    expect(buildEcoSummary(emptyState(), plan(45, 0), NOW, 'v')).toMatchObject({ dueNow: 0, todayTarget: 0 });
  });

  it('counts yesterday for the streak and the week, not for today', () => {
    const s = answered(5, NOW, answered(20, NOW - DAY));
    expect(buildEcoSummary(s, null, NOW, 'v')).toMatchObject({ todayDone: 5, streakDays: 2 });
    expect(buildEcoSummary(s, null, NOW, 'v').headline).toBe('Dojo 5/45 questions today · 25 this week');
  });

  it('schedules a day of questions for tomorrow, so a rest day does not stop the app being due', () => {
    const s = buildEcoSummary(emptyState(), plan(45, 0), NOW, 'v');
    expect(dueAt(s, NOW)).toBe(0);
    expect(dueAt(s, NOW + DAY)).toBe(45);
  });

  it('keeps the headline within 80 characters and uses no em dash', () => {
    const s = buildEcoSummary(answered(3, NOW), plan(45, 0), NOW, 'v');
    expect(s.headline.length).toBeLessThanOrEqual(80);
    expect(JSON.stringify(s)).not.toContain(String.fromCharCode(0x2014));
  });
});

describe('shouldWriteEco', () => {
  const a = buildEcoSummary(emptyState(), null, NOW, 'v');
  const b = buildEcoSummary(answered(1, NOW), null, NOW, 'v');

  it('ignores the write time when comparing', () => {
    expect(sameSummary(a, { ...a, updatedAt: NOW + 5 })).toBe(true);
    expect(sameSummary(a, b)).toBe(false);
  });

  it('writes at the end of a practice whenever something changed', () => {
    expect(shouldWriteEco('round-end', { at: NOW - 1000, last: a }, b, NOW)).toBe(true);
    expect(shouldWriteEco('round-end', { at: NOW - 1000, last: b }, b, NOW)).toBe(false);
  });

  it('throttles other writes to one per ten minutes', () => {
    expect(shouldWriteEco('hidden', { at: NOW - 1000, last: a }, b, NOW)).toBe(false);
    expect(shouldWriteEco('hidden', { at: NOW - ECO_THROTTLE_MS - 1, last: a }, b, NOW)).toBe(true);
  });

  it('on open, writes when never written or older than six hours', () => {
    expect(shouldWriteEco('open', null, a, NOW)).toBe(true);
    expect(shouldWriteEco('open', { at: NOW - ECO_STALE_OPEN_MS - 1, last: a }, a, NOW)).toBe(true);
    expect(shouldWriteEco('open', { at: NOW - 3_600_000, last: a }, a, NOW)).toBe(false);
  });
});
