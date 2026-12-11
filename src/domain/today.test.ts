import { describe, expect, it } from 'vitest';
import type { EcoStudyPlan } from '../eco/contract';
import { emptyBook, recordPractice, setRanges, type JlptBook, type Level, type Modality } from './book';
import { asModality, doneOn, doneThisWeek, nextTokyoMidnight, rankBooks, streakDays, todayPlan } from './today';

// 2026-12-11 12:00 Tokyo.
const NOW = Date.UTC(2026, 11, 11, 3, 0);
const DAY = 86_400_000;

function book(level: Level, modality: Modality, current: number, active = true): JlptBook {
  return { ...emptyBook(level, modality, NOW), currentSection: current, active };
}

function practised(b: JlptBook, at: number, score = 9, max = 10): JlptBook {
  const withRange = setRanges(b, b.currentSection, { from: 1, to: 2 }, null, at);
  return recordPractice(withRange, { score, max, secs: null, next: { q: null, a: null } }, at).book;
}

function plan(over: Partial<EcoStudyPlan['apps']['jlpt']> = {}, day = '2026-12-11'): EcoStudyPlan {
  return {
    v: 1, kind: 'plan', day, updatedAt: NOW, minutes: 30,
    apps: { jlpt: { minutes: 15, maxItems: 1, maxNew: 0, slot: null, focus: null, note: '', ...over } },
  };
}

describe('time helpers', () => {
  it('finds the next Tokyo midnight', () => {
    expect(nextTokyoMidnight(NOW)).toBe(Date.UTC(2026, 11, 11, 15, 0));
    // 23:59 Tokyo is still the same day.
    expect(nextTokyoMidnight(Date.UTC(2026, 11, 11, 14, 59))).toBe(Date.UTC(2026, 11, 11, 15, 0));
    expect(nextTokyoMidnight(Date.UTC(2026, 11, 11, 15, 0))).toBe(Date.UTC(2026, 11, 12, 15, 0));
  });

  it('reads a modality name loosely', () => {
    expect(asModality('dokkai')).toBe('Dokkai');
    expect(asModality(' Kanji ')).toBe('Kanji');
    expect(asModality('N3')).toBeNull();
    expect(asModality(null)).toBeNull();
  });
});

describe('rankBooks', () => {
  it('puts the lowest current section first and skips inactive books', () => {
    const r = rankBooks([book(2, 'Bunpou', 23), book(2, 'Goi', 22), book(3, 'Kanji', 1, false)]);
    expect(r.map((b) => b.id)).toEqual(['n2-goi', 'n2-bunpou']);
  });

  it('breaks ties by the least recently practised, then N1 before N2', () => {
    const recent = practised(book(2, 'Kanji', 21), NOW - DAY); // now at 22
    const older = practised(book(2, 'Dokkai', 21), NOW - 5 * DAY); // now at 22
    const never = book(1, 'Dokkai', 22);
    const never2 = book(2, 'Choukai', 22);
    expect(rankBooks([recent, older, never2, never]).map((b) => b.id)).toEqual([
      'n1-dokkai', 'n2-choukai', 'n2-dokkai', 'n2-kanji',
    ]);
  });
});

describe('todayPlan', () => {
  const books = [book(2, 'Bunpou', 23), book(2, 'Dokkai', 22), book(1, 'Dokkai', 4)];

  it('without a plan: lowest section first, one section a day', () => {
    const t = todayPlan(books, null, NOW);
    expect(t.focus!.id).toBe('n1-dokkai');
    expect(t.reason).toBe('lowest');
    expect(t.target).toBe(1);
    expect(t.done).toBe(0);
    expect(t.planDay).toBeNull();
    expect(t.others.map((b) => b.id)).toEqual(['n2-dokkai', 'n2-bunpou']);
  });

  it('obeys the plan focus and its section count', () => {
    const t = todayPlan(books, plan({ focus: 'Bunpou', maxItems: 2 }), NOW);
    expect(t.focus!.id).toBe('n2-bunpou');
    expect(t.reason).toBe('plan');
    expect(t.target).toBe(2);
    expect(t.planDay).toBe('2026-12-11');
  });

  it('within the focus modality picks the lowest section', () => {
    expect(todayPlan(books, plan({ focus: 'Dokkai' }), NOW).focus!.id).toBe('n1-dokkai');
  });

  it('falls back when the focus modality has no active book', () => {
    const t = todayPlan(books, plan({ focus: 'Choukai' }), NOW);
    expect(t.focus!.id).toBe('n1-dokkai');
    expect(t.reason).toBe('lowest');
  });

  it('treats a rest day as a target of zero', () => {
    expect(todayPlan(books, plan({ minutes: 0, maxItems: 1 }), NOW).target).toBe(0);
  });

  it('ignores a plan for another day', () => {
    const t = todayPlan(books, plan({ focus: 'Bunpou', maxItems: 3 }, '2026-12-10'), NOW);
    expect(t.focus!.id).toBe('n1-dokkai');
    expect(t.target).toBe(1);
    expect(t.plan).toBeNull();
  });

  it('has nothing to do when no book is active', () => {
    const t = todayPlan([book(3, 'Goi', 1, false)], null, NOW);
    expect(t.focus).toBeNull();
    expect(t.target).toBe(0);
  });
});

describe('counts', () => {
  it('counts today, the week and the streak on Tokyo days', () => {
    let b = book(2, 'Goi', 1);
    b = practised(b, NOW - 2 * DAY);
    b = practised(b, NOW - DAY);
    b = practised(b, NOW - 60_000);
    // 00:30 Tokyo on the 11th is today; 23:30 Tokyo on the 10th is not.
    b = practised(b, Date.UTC(2026, 11, 10, 15, 30));
    expect(doneOn([b], NOW)).toBe(2);
    expect(doneThisWeek([b], NOW)).toBe(4);
    expect(doneThisWeek([b], NOW + 7 * DAY)).toBe(0);
    expect(streakDays([b], NOW)).toBe(3);
    expect(streakDays([b], NOW + DAY)).toBe(3);
    expect(streakDays([b], NOW + 2 * DAY)).toBe(0);
  });
});
