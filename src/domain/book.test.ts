import { describe, expect, it } from 'vitest';
import {
  bookId,
  catalog,
  currentOf,
  emptyBook,
  formatRange,
  isValidRange,
  isValidScore,
  lastAttempts,
  normalizeBook,
  parseBookId,
  passed,
  percent,
  proposeNext,
  recordPractice,
  setRanges,
  suggestedMax,
  type JlptBook,
} from './book';

const NOW = Date.UTC(2026, 11, 11, 3, 0);

function withSection(): JlptBook {
  return setRanges(emptyBook(2, 'Bunpou', NOW), 1, { from: 10, to: 13 }, { from: 200, to: 201 }, NOW);
}

describe('ids and catalog', () => {
  it('round-trips book ids', () => {
    expect(bookId(1, 'Dokkai')).toBe('n1-dokkai');
    expect(parseBookId('n1-dokkai')).toEqual({ level: 1, modality: 'Dokkai' });
    expect(parseBookId('n6-dokkai')).toBeNull();
    expect(parseBookId('n1-reading')).toBeNull();
  });

  it('lists all 25 books, N1 and N2 active by default, stored docs taking precedence', () => {
    const stored = { ...emptyBook(3, 'Goi', NOW), active: true, title: 'Mine' };
    const all = catalog([stored], NOW);
    expect(all).toHaveLength(25);
    expect(all[0]!.id).toBe('n1-bunpou');
    expect(all.filter((b) => b.active).map((b) => b.id)).toEqual([
      'n1-bunpou', 'n1-choukai', 'n1-dokkai', 'n1-goi', 'n1-kanji',
      'n2-bunpou', 'n2-choukai', 'n2-dokkai', 'n2-goi', 'n2-kanji',
      'n3-goi',
    ]);
    expect(all.find((b) => b.id === 'n3-goi')!.title).toBe('Mine');
    expect(all.find((b) => b.id === 'n3-kanji')!.title).toBe('新完全マスター');
    expect(all.find((b) => b.id === 'n4-kanji')!.title).toBe('');
  });
});

describe('ranges', () => {
  it('validates and formats', () => {
    expect(isValidRange({ from: 3, to: 3 })).toBe(true);
    expect(isValidRange({ from: 4, to: 3 })).toBe(false);
    expect(isValidRange({ from: 0, to: 3 })).toBe(false);
    expect(isValidRange(null)).toBe(false);
    expect(formatRange({ from: 3, to: 3 })).toBe('p. 3');
    expect(formatRange({ from: 3, to: 6 })).toBe('pp. 3–6');
    expect(formatRange(null)).toBe('not set');
  });

  it('proposes the next questions after this section, same length, and answers from the last answer page', () => {
    const b = withSection();
    expect(proposeNext(b, 1)).toEqual({ q: { from: 14, to: 17 }, a: { from: 201, to: 202 } });
  });

  it('offers ranges already stored for the next section instead', () => {
    const b = setRanges(withSection(), 2, { from: 20, to: 21 }, null, NOW);
    expect(proposeNext(b, 1)).toEqual({ q: { from: 20, to: 21 }, a: { from: 201, to: 202 } });
  });

  it('proposes nothing for a book with no ranges', () => {
    expect(proposeNext(emptyBook(1, 'Goi', NOW), 1)).toEqual({ q: null, a: null });
  });

  it('a blank current section when none is stored', () => {
    expect(currentOf(emptyBook(1, 'Goi', NOW))).toEqual({ n: 1, qFrom: null, qTo: null, aFrom: null, aTo: null, attempts: [] });
  });
});

describe('scores', () => {
  it('passes at exactly 75%, like the CLI', () => {
    expect(passed({ score: 3, max: 4 })).toBe(true);
    expect(passed({ score: 74, max: 100 })).toBe(false);
    expect(percent({ score: 2, max: 3 })).toBe(66.7);
    expect(isValidScore(5, 4)).toBe(false);
    expect(isValidScore(0, 0)).toBe(false);
    expect(isValidScore(1.5, 4)).toBe(false);
    expect(isValidScore(0, 4)).toBe(true);
  });
});

describe('recordPractice', () => {
  const next = { q: { from: 14, to: 17 }, a: { from: 201, to: 202 } };

  it('advances on a pass and stores the next ranges', () => {
    const r = recordPractice(withSection(), { score: 20, max: 24, secs: 900, next }, NOW + 1);
    expect(r.passed).toBe(true);
    expect(r.nextSection).toBe(2);
    expect(r.book.currentSection).toBe(2);
    expect(r.book.sections.map((s) => s.n)).toEqual([1, 2]);
    expect(r.book.sections[0]!.attempts).toEqual([{ at: NOW + 1, score: 20, max: 24, secs: 900 }]);
    expect(r.book.sections[1]).toMatchObject({ qFrom: 14, qTo: 17, aFrom: 201, aTo: 202, attempts: [] });
    expect(r.book.updatedAt).toBe(NOW + 1);
  });

  it('repeats on a fail, still storing the next ranges, and keeps every attempt', () => {
    const first = recordPractice(withSection(), { score: 10, max: 24, secs: null, next }, NOW + 1);
    expect(first.passed).toBe(false);
    expect(first.book.currentSection).toBe(1);
    const second = recordPractice(first.book, { score: 22, max: 24, secs: null, next: { q: null, a: null } }, NOW + 2);
    expect(second.book.currentSection).toBe(2);
    expect(second.book.sections[0]!.attempts.map((a) => a.score)).toEqual([10, 22]);
    // A null range keeps what was stored.
    expect(second.book.sections[1]).toMatchObject({ qFrom: 14, qTo: 17 });
    expect(lastAttempts(second.book, 5).map((a) => [a.n, a.score])).toEqual([[1, 10], [1, 22]]);
    expect(suggestedMax(second.book)).toBe(24);
  });

  it('refuses an impossible score', () => {
    expect(() => recordPractice(withSection(), { score: 30, max: 24, secs: null, next }, NOW)).toThrow();
  });

  it('does not mutate the input book', () => {
    const b = withSection();
    const before = JSON.stringify(b);
    recordPractice(b, { score: 20, max: 24, secs: null, next }, NOW);
    expect(JSON.stringify(b)).toBe(before);
  });
});

describe('normalizeBook', () => {
  it('keeps a well-formed document as it is', () => {
    const b = recordPractice(withSection(), { score: 20, max: 24, secs: 5, next: { q: null, a: null } }, NOW).book;
    expect(normalizeBook(b.id, JSON.parse(JSON.stringify(b)))).toEqual(b);
  });

  it('repairs or drops what it cannot use, and rejects unknown ids', () => {
    expect(normalizeBook('n9-goi', {})).toBeNull();
    expect(normalizeBook('n1-goi', null)).toBeNull();
    const b = normalizeBook('n4-goi', {
      currentSection: -3,
      sections: [{ n: 2, attempts: [{ at: 1, score: 9, max: 4 }, { at: 2, score: 1, max: 4 }] }, { n: 'x' }, null],
    })!;
    expect(b).toMatchObject({ level: 4, modality: 'Goi', title: '', active: false, currentSection: 1 });
    expect(b.sections).toEqual([{ n: 2, qFrom: null, qTo: null, aFrom: null, aTo: null, attempts: [{ at: 2, score: 1, max: 4, secs: null }] }]);
  });
});
