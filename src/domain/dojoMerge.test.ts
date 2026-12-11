import { describe, expect, it } from 'vitest';
import { emptyState, type DojoState } from './dojo';
import { countProgress, mergeStates, parseProgress, sameProgress } from './dojoMerge';

// Invented fixtures: no real study history lives in this repo.
const st = (o: Partial<DojoState>): DojoState => ({ ...emptyState(), ...o });
const it1 = (s: number, c: number, w = s - c, k = 0, d = 0) => ({ s, c, w, k, d });

describe('mergeStates', () => {
  it('keeps items only one side has', () => {
    const a = st({ items: { 'p:x': it1(2, 2) }, t: 10 });
    const b = st({ items: { 'p:y': it1(1, 0) }, t: 20 });
    const m = mergeStates(a, b);
    expect(Object.keys(m.items).sort()).toEqual(['p:x', 'p:y']);
  });

  it('takes the copy that has seen an item more, never lowering a count', () => {
    const a = st({ items: { 'p:x': it1(5, 3, 2, 1, 1) } });
    const b = st({ items: { 'p:x': it1(3, 3, 0, 3, 0) } });
    expect(mergeStates(a, b).items['p:x']).toEqual(it1(5, 3, 2, 1, 1));
    expect(mergeStates(b, a).items['p:x']).toEqual(it1(5, 3, 2, 1, 1));
  });

  it('is idempotent and order-independent for counters', () => {
    const a = st({ items: { 'p:x': it1(4, 2), 'g:1': it1(1, 1) }, miss: { tense: 2 }, clusters: { time: { s: 3, c: 1 } }, t: 5 });
    const b = st({ items: { 'p:x': it1(2, 2), 'p:z': it1(1, 0) }, miss: { tense: 1, connection: 4 }, clusters: { time: { s: 4, c: 2 } }, t: 6 });
    const ab = mergeStates(a, b);
    expect(sameProgress(mergeStates(ab, b), ab)).toBe(true);
    expect(mergeStates(ab, ab)).toEqual(ab);
    expect(ab.items).toEqual(mergeStates(b, a).items);
    expect(ab.miss).toEqual({ tense: 2, connection: 4 });
    expect(ab.clusters.time).toEqual({ s: 4, c: 2 });
  });

  it('keeps the later day, and the fuller count for the same day', () => {
    const a = st({ day: { d: '2026-1-9', n: 30, c: 20 } });
    const b = st({ day: { d: '2026-1-10', n: 2, c: 1 } });
    expect(mergeStates(a, b).day).toEqual({ d: '2026-1-10', n: 2, c: 1 });
    const c = st({ day: { d: '2026-1-10', n: 7, c: 4 } });
    expect(mergeStates(b, c).day.n).toBe(7);
  });

  it('settings follow the copy saved last', () => {
    const a = st({ prefs: { cap: 3, only: true, miss: false }, t: 100 });
    const b = st({ prefs: { cap: 2, only: false, miss: true }, diff: ['n2_a'], t: 200 });
    const m = mergeStates(a, b);
    expect(m.prefs).toEqual(b.prefs);
    expect(m.diff).toEqual(['n2_a']);
    expect(m.t).toBe(200);
  });

  it('a reset on one copy drops the other copy\'s older counters', () => {
    const old = st({ items: { 'p:x': it1(9, 9) }, t: 100 });
    const reset = st({ items: { 'p:y': it1(1, 1) }, r: 150, t: 160 });
    const m = mergeStates(old, reset);
    expect(Object.keys(m.items)).toEqual(['p:y']);
    expect(m.r).toBe(150);
    // A copy saved after the reset is merged as usual.
    const after = st({ items: { 'p:z': it1(1, 0) }, t: 170 });
    expect(Object.keys(mergeStates(after, reset).items).sort()).toEqual(['p:y', 'p:z']);
  });

  it('merging an empty copy changes nothing', () => {
    const a = st({ items: { 'p:x': it1(2, 1) }, miss: { tense: 1 }, day: { d: '2026-1-1', n: 2, c: 1 }, t: 9 });
    expect(sameProgress(mergeStates(a, emptyState()), a)).toBe(true);
    expect(sameProgress(mergeStates(emptyState(), a), a)).toBe(true);
  });
});

describe('countProgress', () => {
  it('counts items and pattern answers', () => {
    expect(countProgress(st({ items: { 'p:x': it1(3, 2), 'p:y': it1(1, 1), 'g:1': it1(5, 5) } }))).toEqual({ items: 3, answers: 4 });
  });
});

describe('parseProgress', () => {
  const state = { items: { 'p:x': { s: 2, c: 1, w: 1, k: 0, d: 1 } }, miss: {}, clusters: {}, day: {}, prefs: { cap: 2, only: false, miss: false }, diff: [], t: 1 };

  it('reads a bare state object', () => {
    expect(parseProgress(JSON.stringify(state))?.items['p:x']).toEqual({ s: 2, c: 1, w: 1, k: 0, d: 1 });
  });

  it('reads the claude.ai document with state as a JSON string', () => {
    const doc = { state: JSON.stringify(state), t: 1, v: 1 };
    expect(countProgress(parseProgress(JSON.stringify(doc))!).items).toBe(1);
  });

  it('rejects text that is not progress', () => {
    expect(parseProgress('not json')).toBeNull();
    expect(parseProgress('{"a":1}')).toBeNull();
    expect(parseProgress('{"state":"{broken"}')).toBeNull();
    expect(parseProgress('[1,2]')).toBeNull();
  });

  it('cleans malformed item fields to numbers', () => {
    const p = parseProgress(JSON.stringify({ items: { 'p:x': { s: '3', c: null }, bad: 4 } }));
    expect(p?.items).toEqual({ 'p:x': { s: 0, c: 0, w: 0, k: 0, d: 0 } });
  });
});
