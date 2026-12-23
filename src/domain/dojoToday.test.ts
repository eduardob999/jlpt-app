import { describe, expect, it } from 'vitest';
import type { EcoStudyPlan } from '../eco/contract';
import { dayKey, emptyState, recordAnswer } from './dojo';
import { mergeStates } from './dojoMerge';
import { OWN_QUESTIONS_PER_DAY, answerTime, dojoDoneOn, dojoStreak, dojoToday, dojoWeek, planTarget } from './dojoToday';

const NOW = Date.UTC(2026, 11, 11, 3, 0); // 12:00 Tokyo
const DAY = 86_400_000;
const app = (minutes: number, maxItems: number) => ({ minutes, maxItems, maxNew: 0, slot: null, focus: null, note: '' });
const plan = (minutes: number, maxItems: number, day = '2026-12-11'): EcoStudyPlan => ({
  v: 1, kind: 'plan', day, updatedAt: NOW, minutes: 30, apps: { jlpt: app(minutes, maxItems) },
});

describe('answerTime', () => {
  const before = Date.UTC(2026, 11, 31, 14, 59); // 23:59 Tokyo
  const after = before + 2 * 60_000;
  it('keeps an answer on the day it was given when he moves on after midnight', () => {
    expect(answerTime(dayKey(before), before, after)).toBe(before);
  });
  it('does not reset a count that already began today', () => {
    expect(answerTime(dayKey(after), before, after)).toBe(after);
    expect(answerTime(dayKey(before), undefined, after)).toBe(after);
  });
});

describe('planTarget', () => {
  it('reads maxItems as questions, own pace without a plan, zero on a rest day', () => {
    expect(planTarget(null)).toBe(OWN_QUESTIONS_PER_DAY);
    expect(planTarget(app(15, 45))).toBe(45);
    expect(planTarget(app(0, 45))).toBe(0);
  });
  it('reads a plan written in sections (maxItems 1) by its minutes', () => {
    expect(planTarget(app(15, 1))).toBe(45);
  });
});

describe('dojoToday', () => {
  it('counts answers on the Tokyo day and obeys only a plan for today', () => {
    const s = emptyState();
    recordAnswer(s, ['p:a'], true, {}, dayKey(NOW), NOW - 1000);
    recordAnswer(s, ['p:a'], false, {}, dayKey(NOW), NOW - 500);
    expect(dojoToday(s, plan(15, 30), NOW)).toMatchObject({ target: 30, done: 2, planDay: '2026-12-11' });
    expect(dojoToday(s, plan(15, 30, '2026-12-10'), NOW)).toMatchObject({ target: 45, done: 2, planDay: null });
    expect(s.la).toBe(NOW - 500);
  });

  it('splits days at Tokyo midnight', () => {
    const s = emptyState();
    const midnight = Date.UTC(2026, 11, 10, 15, 0); // 00:00 Tokyo on the 11th
    recordAnswer(s, ['p:a'], true, {}, 'x', midnight - 1);
    recordAnswer(s, ['p:a'], true, {}, 'x', midnight + 1);
    expect(s.hist).toEqual({ '2026-12-10': 1, '2026-12-11': 1 });
  });

  it('falls back to the day counter for progress saved before the history existed', () => {
    const s = { ...emptyState(), hist: {}, day: { d: dayKey(NOW), n: 7, c: 5 } };
    expect(dojoDoneOn(s, NOW)).toBe(7);
    expect(dojoDoneOn(s, NOW + 2 * DAY)).toBe(0);
  });

  it('streak runs back from today or yesterday; week sums seven days', () => {
    const s = emptyState();
    for (const d of [1, 2, 3, 5]) recordAnswer(s, ['p:a'], true, {}, 'x', NOW - d * DAY);
    expect(dojoStreak(s, NOW)).toBe(3);
    expect(dojoStreak(s, NOW + 2 * DAY)).toBe(0);
    expect(dojoWeek(s, NOW)).toBe(4);
  });

  it('keeps the larger count per day when two copies merge', () => {
    const a = { ...emptyState(), hist: { '2026-12-10': 4, '2026-12-11': 2 }, la: 5 };
    const b = { ...emptyState(), hist: { '2026-12-11': 9 }, la: 9 };
    const m = mergeStates(a, b);
    expect(m.hist).toEqual({ '2026-12-10': 4, '2026-12-11': 9 });
    expect(m.la).toBe(9);
    expect(mergeStates(m, m)).toEqual(m);
  });
});
