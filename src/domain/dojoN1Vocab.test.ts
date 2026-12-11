import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { buildDataset, inCap, list } from './dojo';

/* Schema checks on the N1 vocabulary rows (S7 word formation, S8 homophones and
   look-alike kanji). Generated content, reviewed in M7 on 2026-12-11; these checks keep
   a malformed row out of the drills. */

const txt = readFileSync(resolve(import.meta.dirname, '../data/dojo-dataset.md'), 'utf8');
const d = buildDataset(txt);
const n1 = (rows: Record<string, string>[]) => rows.filter((r) => (r.level ?? '').trim() === 'N1');
const KANA = /^[ぁ-ゖー]+$/;
const up1 = { cap: 1, only: false, miss: false };
const up2 = { cap: 2, only: false, miss: false };

it('every N1 line in S7 and S8 has the column count of its header', () => {
  const bad: string[] = [];
  let sec = '';
  let hd = 0;
  for (const l of txt.split(/\r?\n/)) {
    const m = /^### (S\d+)/.exec(l);
    if (m) sec = m[1]!;
    else if (sec !== 'S7' && sec !== 'S8') continue;
    else if (/^(reading|kanji_set|affix)\|/.test(l)) hd = l.split('|').length;
    else if (/\|N1$/.test(l) && l.split('|').length !== hd) bad.push(l);
  }
  expect(bad).toEqual([]);
});

describe('N1 homophones (S8A)', () => {
  const rows = n1(d.homo);
  it('has rows', () => expect(rows.length).toBeGreaterThanOrEqual(30));
  it('readings are unique across all levels', () => {
    const all = d.homo.map((r) => r.reading);
    expect(new Set(all).size).toBe(all.length);
  });
  it.each(rows.map((r) => [r.reading, r]))('%s is well formed', (_, r) => {
    expect(r.reading).toMatch(KANA);
    const ws = [1, 2, 3].map((i) => [r[`word${i}`] ?? '', r[`meaning${i}`] ?? '']).filter((w) => w[0]);
    expect(ws.length).toBeGreaterThanOrEqual(2);
    for (const [w, m] of ws) expect(w && m).toBeTruthy();
    expect(new Set(ws.map((w) => w[0])).size).toBe(ws.length);
    expect(new Set(ws.map((w) => w[1])).size).toBe(ws.length);
    expect(r.example_jp_for_word1).toContain(r.word1);
  });
  it('follow the level filter', () => {
    expect(rows.every((r) => inCap(r.level, up1))).toBe(true);
    expect(rows.some((r) => inCap(r.level, up2))).toBe(false);
  });
});

describe('N1 look-alike kanji (S8B)', () => {
  const rows = n1(d.look);
  it.each(rows.map((r) => [r.kanji_set, r]))('%s is well formed', (_, r) => {
    const ks = [...(r.kanji_set ?? '')];
    const ws = list(r.common_word_each);
    expect(ks.length).toBeGreaterThanOrEqual(2);
    expect(ws.length).toBe(ks.length);
    ks.forEach((k, i) => {
      expect(ws[i]).toContain(k);
      expect(r.readings).toContain(`${k}=`);
      expect(r.meanings).toContain(`${k}=`);
      // the word for one kanji must not also be completed by a sibling
      ks.filter((o) => o !== k).forEach((o) => expect(ws[i]).not.toContain(o));
    });
  });
  it('kanji sets are unique', () => {
    const all = d.look.map((r) => r.kanji_set);
    expect(new Set(all).size).toBe(all.length);
  });
});

describe('N1 word formation (S7)', () => {
  const rows = n1(d.affix);
  it.each(rows.map((r) => [r.affix, r]))('%s is well formed', (_, r) => {
    expect(['prefix', 'suffix']).toContain(r.position);
    expect(r.reading && r.meaning_en && r.attaches_to).toBeTruthy();
    const a = (r.affix ?? '').replace(/^[〜~～]|[〜~～]$/g, '');
    for (const ex of [r.ex1 ?? '', r.ex2 ?? '', r.ex3 ?? '']) {
      expect(ex).toContain(a);
      if (r.position === 'prefix') expect(ex.startsWith(a)).toBe(true);
      else expect(ex.endsWith(a)).toBe(true);
    }
  });
  it('N1 affixes do not repeat any affix', () => {
    const all = d.affix.map((r) => r.affix);
    for (const r of rows) expect(all.filter((a) => a === r.affix).length).toBe(1);
  });
});
