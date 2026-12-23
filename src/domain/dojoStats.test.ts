import { describe, expect, it } from 'vitest';
import { readInsight } from '../eco/contract';
import { emptyState, recordAnswer, reviveState, type ItemStat, type Pattern } from './dojo';
import { mergeStates, sameProgress } from './dojoMerge';
import { accuracy30, byKind, byLevel, clusterMastery, ecoHistory, heatWeeks } from './dojoStats';
import { buildEcoSummary, ecoWeak } from './ecoSummary';

const NOW = Date.UTC(2026, 11, 24, 3, 0); // Thu 24 Dec 2026, 12:00 Tokyo
const DAY = 86_400_000;
const it_ = (s: number, c: number, k = 0): ItemStat => ({ s, c, w: s - c, k, d: 0 });

/** Exactly what the version before 2026-12-24 stored: no `right`, no `day.m`. Invented counts. */
const OLD = {
  items: { 'p:a': it_(6, 2), 'p:b': it_(3, 3, 3), 'g:g01': it_(4, 1) },
  miss: { connection: 4 },
  clusters: { time: { s: 9, c: 5 } },
  day: { d: '2026-12-24', n: 12, c: 7 },
  prefs: { cap: 2, only: false, miss: false },
  diff: ['a'],
  t: NOW - 1000,
  hist: { '2026-12-22': 45, '2026-12-23': 30, '2026-12-24': 12 },
  la: NOW - 1000,
};

describe('progress saved before the day counts existed', () => {
  it('loads with every old field untouched', () => {
    const { right, ...rest } = reviveState(structuredClone(OLD));
    expect(rest).toEqual(OLD);
    expect(right).toEqual({});
  });
  it('keeps old days unknown, including the day of the upgrade, and counts from the next', () => {
    const s = reviveState(structuredClone(OLD));
    recordAnswer(s, ['p:a'], false, {}, '2026-12-24', NOW);
    expect(s.hist?.['2026-12-24']).toBe(13);
    expect(s.right).toEqual({});
    recordAnswer(s, ['p:a'], true, {}, '2026-12-25', NOW + DAY);
    recordAnswer(s, ['p:a'], false, {}, '2026-12-25', NOW + DAY);
    expect(s.right).toEqual({ '2026-12-25': 1 });
    expect(ecoHistory(s, NOW + DAY)).toEqual([{ day: '2026-12-25', n: 2, right: 1 }]);
  });
  it('leaves what the old version reads in the shape it expects', () => {
    const s = reviveState(structuredClone(OLD));
    recordAnswer(s, ['g:g01', 'p:a'], false, { dim: 'tense', cluster: 'time' }, '2026-12-24', NOW);
    const saved = JSON.parse(JSON.stringify(s));
    expect(saved.day).toMatchObject({ d: '2026-12-24', n: 13, c: 7 });
    expect(saved.day.m).toEqual({ 'p:a': 1 });
    expect(saved.items['p:a']).toEqual({ s: 7, c: 2, w: 5, k: 0, d: 1 });
    expect(Object.values(saved.hist).every((n) => typeof n === 'number')).toBe(true);
    // A copy that went through the old version comes back without `right`; merging restores it.
    const { right: _r, ...stripped } = saved;
    expect(mergeStates(s, stripped).right).toEqual(s.right);
  });
});

describe('merging right answers per day', () => {
  it('takes them from the copy whose day count is kept', () => {
    const a = { ...emptyState(), t: 1, hist: { d1: 10, d2: 5, d3: 4 }, right: { d1: 9, d2: 1, d3: 2 } };
    const b = { ...emptyState(), t: 2, hist: { d1: 8, d2: 7, d3: 4 }, right: { d1: 8, d2: 6, d3: 3 } };
    const m = mergeStates(a, b);
    expect(m.right).toEqual({ d1: 9, d2: 6, d3: 3 });
    expect(sameProgress(mergeStates(m, b), m)).toBe(true);
  });
  it('a reset clears them', () => {
    const a = { ...emptyState(), t: 1, hist: { d1: 10 }, right: { d1: 9 } };
    expect(mergeStates(a, { ...emptyState(), t: 5, r: 5 }).right).toEqual({});
  });
});

describe('heatWeeks', () => {
  it('ends with this week, Monday first, and leaves the days after today empty', () => {
    const w = heatWeeks({ hist: { '2026-12-24': 45, '2026-12-21': 10, '2026-12-22': 20, '2026-12-23': 90 }, right: { '2026-12-24': 30 } }, NOW, 45);
    expect(w).toHaveLength(18);
    const last = w[17]!;
    expect(last.map((c) => c?.day ?? null)).toEqual(['2026-12-21', '2026-12-22', '2026-12-23', '2026-12-24', null, null, null]);
    expect(last.slice(0, 4).map((c) => c?.step)).toEqual([1, 2, 4, 3]);
    expect(last[3]?.right).toBe(30);
    expect(last[0]?.right).toBeNull();
  });
});

describe('accuracy', () => {
  it('needs 20 answers with a known result in the last 30 days', () => {
    const s = { hist: { '2026-12-24': 19, '2026-11-01': 100 }, right: { '2026-12-24': 10, '2026-11-01': 100 } };
    expect(accuracy30(s, NOW)).toBeNull();
    expect(accuracy30({ hist: { ...s.hist, '2026-12-23': 21 }, right: { ...s.right, '2026-12-23': 20 } }, NOW)).toBe(0.75);
    expect(accuracy30({ hist: { '2026-12-23': 500 }, right: {} }, NOW)).toBeNull();
  });
  it('splits by drill from the item keys and by level from the patterns', () => {
    const items = { 'g:1': it_(4, 1), 's:a': it_(2, 2), 'h:x': it_(3, 1), 'kg:y': it_(1, 1), 'p:a': it_(6, 3), 'p:zz': it_(9, 9) };
    expect(byKind({ items })).toEqual([
      { label: 'Twin duel', seen: 4, right: 1 },
      { label: 'Sieve', seen: 2, right: 2 },
      { label: 'Vocab & keigo', seen: 4, right: 2 },
    ]);
    expect(byLevel({ items }, [{ id: 'a', level: 'N3' } as Pattern])).toEqual([{ label: 'N3', seen: 6, right: 3 }]);
  });
});

describe('clusterMastery', () => {
  it('counts mastered, learning and total', () => {
    const p = (id: string, cluster: string) => ({ id, cluster }) as Pattern;
    const m = clusterMastery({ items: { 'p:a': it_(3, 3, 2), 'p:b': it_(1, 1, 1) } }, [p('x', 'cause'), p('a', 'time'), p('b', 'time'), p('c', 'time')]);
    expect(m).toEqual([
      { cluster: 'time', total: 3, mastered: 1, learning: 1 },
      { cluster: 'cause', total: 1, mastered: 0, learning: 0 },
    ]);
  });
});

describe('the summary for Nexo (contract v1.2)', () => {
  it('carries history, accuracy and weak patterns that readInsight keeps whole, and no forecast', () => {
    const s = emptyState();
    for (let i = 0; i < 24; i++) recordAnswer(s, ['p:a'], i % 4 === 0, {}, '2026-12-24', NOW);
    const weak = ecoWeak(s, (id) => (id === 'a' ? { pattern: '〜あ', meaning: 'invented' } : undefined));
    const eco = buildEcoSummary(s, null, NOW, 'v', weak);
    expect(eco.forecast).toBeUndefined();
    const r = readInsight(JSON.parse(JSON.stringify(eco)));
    expect(r.history).toEqual([{ day: '2026-12-24', n: 24, right: 6 }]);
    expect(r.accuracy30).toBe(0.25);
    expect(r.weak).toEqual([
      { label: '〜あ', note: 'invented · missed 18 of 24', href: 'https://eduardob999.github.io/jlpt-app/?from=nexo#/d/map/a' },
    ]);
  });
  it('leaves weak out when the dataset is not loaded', () => {
    expect('weak' in buildEcoSummary(emptyState(), null, NOW, 'v')).toBe(false);
  });
});
