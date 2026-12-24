import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { EcoAppPlan, EcoStudyPlan } from './contract';
import { nextStudyStep } from './nextStep';
import { noteToday } from './today';

const now = Date.parse('2026-12-02T09:00:00+09:00');
const app = (minutes: number, maxItems: number): EcoAppPlan => ({ minutes, maxItems, maxNew: 0, slot: null, focus: null, note: '' });
const plan = (minutes: number, day = '2026-12-02'): EcoStudyPlan => ({ v: 1, kind: 'plan', day, updatedAt: now, minutes: 30, apps: { kanjiba: app(minutes, minutes * 6), jlpt: app(15, 45) } });

describe('after the JLPT questions', () => {
  beforeEach(() => {
    const m = new Map<string, string>();
    vi.stubGlobal('localStorage', { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) });
  });
  afterEach(() => vi.unstubAllGlobals());

  it('leads on to Kanjiba with what is left there', () => {
    expect(nextStudyStep(true, plan(15), now)).toEqual({ label: 'Next: Kanjiba · 90 questions', href: 'https://eduardob999.github.io/kanji-app/?from=nexo#/study.practice' });
    noteToday('kanjiba', 34, 90, now);
    expect(nextStudyStep(true, plan(15), now)?.label).toBe('Next: Kanjiba · 56 questions');
  });

  it('says nothing before the target, without a plan for it, or when Kanjiba is done', () => {
    expect(nextStudyStep(false, plan(15), now)).toBeNull();
    expect(nextStudyStep(true, plan(0), now)).toBeNull();
    expect(nextStudyStep(true, plan(15, '2026-12-01'), now)).toBeNull();
    expect(nextStudyStep(true, null, now)).toBeNull();
    noteToday('kanjiba', 90, 90, now);
    expect(nextStudyStep(true, plan(15), now)).toBeNull();
  });
});
