import { describe, expect, it } from 'vitest';
import { cuidTime, legacyToBooks, parseCsv } from './legacyImport';

// Synthetic data in the CLI's format. His real CSVs never enter this repo.
const cuid = (ms: number, tail = 'x1y2z3') => `c${(BigInt(ms) * 1_000_000n).toString(36)}${tail}`;
const T0 = Date.UTC(2025, 7, 10, 14, 0);
const H = 3_600_000;

const BOOKS = [
  'ID,Level,Description,CurrentSection',
  'bookgoi,2,Goi,3',
  'bookdok,1,Dokkai,1',
  'bad,9,Goi,1',
].join('\n');

const SECTIONS = [
  'ID,BookID,Section,InitialPage,FinalPage,InitialSolution,FinalSolution,Score,MaxScore,Percentage',
  `${cuid(T0)},bookgoi,1,1,1,,,,,`, // placeholder
  `${cuid(T0 + 1 * H)},bookgoi,2,18,21,216,216,39,44,88.64`,
  `${cuid(T0 + 2 * H)},bookgoi,3,22,25,216,217,,,`,
  `${cuid(T0 + 3 * H)},bookdok,1,1,1,219,221,,,`,
  `${cuid(T0 + 4 * H)},nobook,1,1,2,,,,,`,
].join('\r\n');

describe('parseCsv', () => {
  it('handles quotes, doubled quotes, CRLF and a BOM', () => {
    expect(parseCsv('﻿a,b\r\n"x, y","he said ""hi"""\r\n')).toEqual([{ a: 'x, y', b: 'he said "hi"' }]);
    expect(parseCsv('a,b\n1,2')).toEqual([{ a: '1', b: '2' }]);
    expect(parseCsv('')).toEqual([]);
  });
});

describe('cuidTime', () => {
  it('reads the creation time from a CLI id', () => {
    expect(cuidTime(cuid(T0))).toBe(T0);
    expect(cuidTime('not-an-id')).toBeNull();
    expect(cuidTime('c000000000000abc')).toBeNull(); // 1970: out of range
  });
});

describe('legacyToBooks', () => {
  const { books, warnings } = legacyToBooks(BOOKS, SECTIONS, T0 + 99 * H);

  it('maps CLI books onto level-modality ids', () => {
    expect(Object.keys(books).sort()).toEqual(['n1-dokkai', 'n2-goi']);
    expect(books['n2-goi']).toMatchObject({
      v: 1, level: 2, modality: 'Goi', currentSection: 3, active: true, title: '新完全マスター', legacyId: 'bookgoi',
    });
  });

  it('drops placeholders, keeps ranges, and dates an attempt by the next row', () => {
    const goi = books['n2-goi']!;
    expect(goi.sections.map((s) => s.n)).toEqual([2, 3]);
    expect(goi.sections[0]).toEqual({
      n: 2, qFrom: 18, qTo: 21, aFrom: 216, aTo: 216,
      attempts: [{ at: T0 + 2 * H, score: 39, max: 44, secs: null }],
    });
    expect(goi.sections[1]).toMatchObject({ n: 3, qFrom: 22, qTo: 25, aFrom: 216, aTo: 217, attempts: [] });
  });

  it('keeps a pending section that has answer pages, as for a book just begun', () => {
    expect(books['n1-dokkai']!.sections).toEqual([
      { n: 1, qFrom: 1, qTo: 1, aFrom: 219, aTo: 221, attempts: [] },
    ]);
  });

  it('reports what it skipped', () => {
    expect(warnings.some((w) => w.includes('bad'))).toBe(true);
    expect(warnings.some((w) => w.includes('unknown book'))).toBe(true);
  });

  it('dates an attempt by its own row when there is no next row', () => {
    const one = legacyToBooks(
      'ID,Level,Description,CurrentSection\nb,3,Kanji,2',
      `ID,BookID,Section,InitialPage,FinalPage,InitialSolution,FinalSolution,Score,MaxScore\n${cuid(T0)},b,1,5,6,100,100,3,4`,
      T0 + 99 * H,
    );
    expect(one.books['n3-kanji']!.sections[0]!.attempts[0]!.at).toBe(T0);
  });
});
