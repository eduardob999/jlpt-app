import { describe, expect, it } from 'vitest';
import { dueAt, isEcoStudyPlan, isEcoSummary, type EcoStudyPlan } from '../eco/contract';
import { emptyBook, recordPractice, setRanges, type JlptBook } from './book';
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

function n1Dokkai(): JlptBook {
  return setRanges({ ...emptyBook(1, 'Dokkai', NOW), currentSection: 4 }, 4, { from: 30, to: 33 }, { from: 210, to: 211 }, NOW);
}

function practise(b: JlptBook, at: number): JlptBook {
  return recordPractice(b, { score: 4, max: 5, secs: 600, next: { q: null, a: null } }, at).book;
}

const plan = (maxItems: number, minutes = 15): EcoStudyPlan => ({
  v: 1, kind: 'plan', day: '2026-12-11', updatedAt: NOW, minutes: 30,
  apps: { jlpt: { minutes, maxItems, maxNew: 0, slot: null, focus: 'Dokkai', note: '' } },
});

describe('buildEcoSummary', () => {
  it('is a valid summary that Nexo accepts, and not a plan', () => {
    const s = buildEcoSummary([n1Dokkai()], null, NOW, '0.1.0');
    expect(isEcoSummary(s)).toBe(true);
    expect(isEcoStudyPlan(s)).toBe(false);
    expect(s.app).toBe('jlpt');
    expect(s.primary.href).toBe(TODAY_HREF);
    expect(TODAY_HREF).toBe('https://eduardob999.github.io/jlpt-app/?from=nexo#/today');
    expect(s.links.length).toBeLessThanOrEqual(3);
  });

  it('own pacing: one section due until one is done', () => {
    const before = buildEcoSummary([n1Dokkai()], null, NOW, 'v');
    expect(before).toMatchObject({ dueNow: 1, todayTarget: 1, todayDone: 0, planDay: null, doneToday: 0 });
    expect(before.headline).toBe('N1 読解 §4 next · 0 sections this week');

    const after = buildEcoSummary([practise(n1Dokkai(), NOW - 60_000)], null, NOW, 'v');
    expect(after).toMatchObject({ dueNow: 0, todayTarget: 1, todayDone: 1, doneToday: 1, streakDays: 1 });
    expect(after.lastAnswerAt).toBe(NOW - 60_000);
    expect(after.headline).toBe('N1 読解 §5 next · 1 section this week');
  });

  it('follows the plan count and reports the plan day', () => {
    const b = practise(n1Dokkai(), NOW - 60_000);
    expect(buildEcoSummary([b], plan(3), NOW, 'v')).toMatchObject({ dueNow: 2, todayTarget: 3, todayDone: 1, planDay: '2026-12-11' });
    expect(buildEcoSummary([n1Dokkai()], plan(1, 0), NOW, 'v')).toMatchObject({ dueNow: 0, todayTarget: 0 });
  });

  it('schedules one section for tomorrow, so a rest day does not stop the app being due', () => {
    const s = buildEcoSummary([n1Dokkai()], plan(1, 0), NOW, 'v');
    expect(dueAt(s, NOW)).toBe(0);
    expect(dueAt(s, NOW + DAY)).toBe(1);
  });

  it('says so when nothing is active', () => {
    const s = buildEcoSummary([{ ...n1Dokkai(), active: false }], null, NOW, 'v');
    expect(s).toMatchObject({ dueNow: 0, todayTarget: 0, headline: 'No workbook active', dueSchedule: [] });
    expect(isEcoSummary(s)).toBe(true);
  });

  it('keeps the headline within 80 characters and uses no em dash', () => {
    const s = buildEcoSummary([n1Dokkai()], null, NOW, 'v');
    expect(s.headline.length).toBeLessThanOrEqual(80);
    expect(JSON.stringify(s)).not.toContain(String.fromCharCode(0x2014));
  });
});

describe('shouldWriteEco', () => {
  const a = buildEcoSummary([n1Dokkai()], null, NOW, 'v');
  const b = buildEcoSummary([practise(n1Dokkai(), NOW)], null, NOW, 'v');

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
