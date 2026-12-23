import { describe, expect, it } from 'vitest';
import { emptyState, type DojoState, type ItemStat, type Pattern } from './dojo';
import { drawWeak, missedToday, weakPool, weakSpots, wilsonLower } from './dojoWeak';

const it_ = (s: number, w: number, k = 0): ItemStat => ({ s, c: s - w, w, k, d: w });
const st = (items: Record<string, ItemStat>): DojoState => ({ ...emptyState(), items });
const pat = (id: string, level = 'N3') => ({ id, level }) as Pattern;

describe('wilsonLower', () => {
  it('is 0 with no data, grows with evidence, and stays under the raw rate', () => {
    expect(wilsonLower(0, 0)).toBe(0);
    expect(wilsonLower(0, 10)).toBeCloseTo(0, 10);
    expect(wilsonLower(1, 1)).toBeCloseTo(0.2065, 3);
    expect(wilsonLower(10, 20)).toBeGreaterThan(wilsonLower(2, 4));
    expect(wilsonLower(10, 20)).toBeLessThan(0.5);
  });
});

describe('weakSpots', () => {
  it('never lists a single unlucky miss, however bad its rate', () => {
    const w = weakSpots(st({ 'p:unlucky': it_(1, 1), 'p:real': it_(12, 3) }));
    expect(w.map((x) => x.id)).toEqual(['real']);
  });
  it('puts more evidence above a small perfect-miss sample when the rate is close', () => {
    const w = weakSpots(st({ 'p:two': it_(2, 2), 'p:many': it_(8, 6), 'p:some': it_(10, 3) }));
    expect(w.map((x) => x.id)).toEqual(['many', 'two', 'some']);
  });
  it('drops a pattern answered right twice in a row, and keys that are not patterns', () => {
    expect(weakSpots(st({ 'p:ok': it_(8, 4, 2), 'g:g01': it_(8, 6), 'h:x': it_(5, 5) }))).toEqual([]);
  });
  it('keeps a stable order on ties and honours the limit', () => {
    const s = st({ 'p:b': it_(4, 2), 'p:a': it_(4, 2), 'p:c': it_(4, 2) });
    expect(weakSpots(s, 2).map((x) => x.id)).toEqual(['a', 'b']);
  });
});

describe('weakPool and drawWeak', () => {
  const byId: Record<string, Pattern> = { a: pat('a'), b: pat('b', 'N1'), c: pat('c') };
  const s = st({ 'p:a': it_(6, 4), 'p:b': it_(6, 5), 'p:c': it_(6, 2), 'p:gone': it_(6, 6) });
  it('keeps only known patterns inside the level filter', () => {
    expect(weakPool(s, (id) => byId[id]).map((x) => x.p.id)).toEqual(['a', 'c']);
    expect(weakPool({ ...s, prefs: { cap: 1, only: false, miss: false } }, (id) => byId[id]).map((x) => x.p.id)).toEqual(['b', 'a', 'c']);
  });
  it('does not repeat the last pattern while another is available', () => {
    const pool = weakPool(s, (id) => byId[id]);
    for (const r of [0, 0.3, 0.7, 0.999]) expect(drawWeak(pool, 'a', r)?.id).toBe('c');
    expect(drawWeak(pool.slice(0, 1), 'a', 0.5)?.id).toBe('a');
    expect(drawWeak([], null, 0.5)).toBeNull();
  });
  it('asks the weaker pattern more often', () => {
    const pool = weakPool(s, (id) => byId[id]);
    const n = Array.from({ length: 100 }, (_, i) => drawWeak(pool, null, i / 100)?.id).filter((x) => x === 'a').length;
    expect(n).toBeGreaterThan(60);
  });
});

describe('missedToday', () => {
  it('lists today only, most missed first', () => {
    const s = { day: { d: '2026-12-24', n: 5, c: 2, m: { 'p:a': 1, 'p:b': 2 } } };
    expect(missedToday(s, '2026-12-24').map((x) => x.key)).toEqual(['p:b', 'p:a']);
    expect(missedToday(s, '2026-12-25')).toEqual([]);
    expect(missedToday({ day: { d: '2026-12-24', n: 5, c: 2 } }, '2026-12-24')).toEqual([]);
  });
});
