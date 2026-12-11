/**
 * The workbook model: one document per book, its sections inside.
 *
 * Pure. No React, no Firebase, `now` passed in. Stored at
 * `users/{uid}/jlptBooks/{bookId}` exactly as `JlptBook` below (see README,
 * "Data").
 *
 * The rules are the old CLI's, kept on purpose:
 * - one practice is one section of one book;
 * - a score of 75% or more moves `currentSection` on by one, anything less
 *   repeats the same section next time;
 * - after each practice the next section's page ranges are recorded, whether
 *   or not the section was passed, so a repeat already knows where to go next.
 */

export const MODALITIES = ['Bunpou', 'Choukai', 'Dokkai', 'Goi', 'Kanji'] as const;
export type Modality = (typeof MODALITIES)[number];

export const MODALITY_JA: Record<Modality, string> = {
  Bunpou: '文法',
  Choukai: '聴解',
  Dokkai: '読解',
  Goi: '語彙',
  Kanji: '漢字',
};

export const MODALITY_EN: Record<Modality, string> = {
  Bunpou: 'Grammar',
  Choukai: 'Listening',
  Dokkai: 'Reading',
  Goi: 'Vocabulary',
  Kanji: 'Kanji',
};

export type Level = 1 | 2 | 3 | 4 | 5;
export const LEVELS: readonly Level[] = [1, 2, 3, 4, 5];

/** A pass moves the book on. Same threshold as the CLI: `percentage >= 75.0`. */
export const PASS_RATIO = 0.75;

export interface Attempt {
  /** Epoch ms when the score was entered. */
  at: number;
  score: number;
  max: number;
  /** Seconds from start to "Done answering", or null when unknown (imported). */
  secs: number | null;
}

export interface Section {
  n: number;
  /** Question pages, inclusive. Null until he enters them. */
  qFrom: number | null;
  qTo: number | null;
  /** Answer pages, inclusive. Null when unknown. */
  aFrom: number | null;
  aTo: number | null;
  /** Oldest first. A repeated section has several. */
  attempts: Attempt[];
}

export interface JlptBook {
  v: 1;
  id: string;
  level: Level;
  modality: Modality;
  /** Editable. Series name by default for N1 to N3, blank otherwise. */
  title: string;
  /** Whether it is in his practice rotation. */
  active: boolean;
  currentSection: number;
  /** Sorted by n. */
  sections: Section[];
  /** Epoch ms of the last write. */
  updatedAt: number;
  /** The CLI's book ID, when imported from it. */
  legacyId?: string;
}

export interface Range {
  from: number;
  to: number;
}

export const bookId = (level: Level, modality: Modality): string => `n${level}-${modality.toLowerCase()}`;

export function parseBookId(id: string): { level: Level; modality: Modality } | null {
  const m = /^n([1-5])-([a-z]+)$/.exec(id);
  if (!m) return null;
  const modality = MODALITIES.find((x) => x.toLowerCase() === m[2]);
  if (!modality) return null;
  return { level: Number(m[1]) as Level, modality };
}

export const defaultTitle = (level: Level): string => (level <= 3 ? '新完全マスター' : '');

/** Active by default: the levels he is studying now. */
export const defaultActive = (level: Level): boolean => level <= 2;

export function emptyBook(level: Level, modality: Modality, now: number): JlptBook {
  return {
    v: 1,
    id: bookId(level, modality),
    level,
    modality,
    title: defaultTitle(level),
    active: defaultActive(level),
    currentSection: 1,
    sections: [],
    updatedAt: now,
  };
}

/** All 25 books, stored ones where they exist and fresh rows for the rest. Ordered N1 first, then by modality. */
export function catalog(stored: readonly JlptBook[], now: number): JlptBook[] {
  const byId = new Map(stored.map((b) => [b.id, b]));
  const out: JlptBook[] = [];
  for (const level of LEVELS) {
    for (const modality of MODALITIES) {
      out.push(byId.get(bookId(level, modality)) ?? emptyBook(level, modality, now));
    }
  }
  return out;
}

export const levelLabel = (level: Level): string => `N${level}`;
export const bookLabel = (b: Pick<JlptBook, 'level' | 'modality'>): string => `N${b.level} ${MODALITY_JA[b.modality]}`;

export function sectionOf(book: JlptBook, n: number): Section | undefined {
  return book.sections.find((s) => s.n === n);
}

export function currentOf(book: JlptBook): Section {
  return sectionOf(book, book.currentSection) ?? blankSection(book.currentSection);
}

export function blankSection(n: number): Section {
  return { n, qFrom: null, qTo: null, aFrom: null, aTo: null, attempts: [] };
}

export function questionRange(s: Section): Range | null {
  return s.qFrom !== null && s.qTo !== null ? { from: s.qFrom, to: s.qTo } : null;
}

export function answerRange(s: Section): Range | null {
  return s.aFrom !== null && s.aTo !== null ? { from: s.aFrom, to: s.aTo } : null;
}

export function isValidRange(r: Range | null): r is Range {
  return !!r && Number.isInteger(r.from) && Number.isInteger(r.to) && r.from >= 1 && r.to >= r.from;
}

export const formatRange = (r: Range | null): string =>
  !r ? 'not set' : r.from === r.to ? `p. ${r.from}` : `pp. ${r.from}–${r.to}`;

/**
 * The ranges to offer for section `n + 1`, given section `n`.
 *
 * Questions: the next page after this section, same length (the CLI's books
 * are laid out that way). Answers: starting on this section's last answer
 * page, same length, because the answer key packs several sections onto one
 * page (in his N2 history the next answers start on the previous last page
 * far more often than on the page after it).
 *
 * If section `n + 1` already has ranges (a repeated section, or one he edited),
 * those are offered instead.
 */
export function proposeNext(book: JlptBook, n: number): { q: Range | null; a: Range | null } {
  const existing = sectionOf(book, n + 1);
  const cur = sectionOf(book, n);
  const exQ = existing ? questionRange(existing) : null;
  const exA = existing ? answerRange(existing) : null;
  let q: Range | null = exQ;
  let a: Range | null = exA;
  if (!q && cur) {
    const r = questionRange(cur);
    if (r) q = { from: r.to + 1, to: r.to + 1 + (r.to - r.from) };
  }
  if (!a && cur) {
    const r = answerRange(cur);
    if (r) a = { from: r.to, to: r.to + (r.to - r.from) };
  }
  return { q, a };
}

function upsertSection(sections: readonly Section[], next: Section): Section[] {
  const rest = sections.filter((s) => s.n !== next.n);
  return [...rest, next].sort((x, y) => x.n - y.n);
}

/** Sets the page ranges of one section, keeping its attempts. */
export function setRanges(book: JlptBook, n: number, q: Range | null, a: Range | null, now: number): JlptBook {
  const prev = sectionOf(book, n) ?? blankSection(n);
  const next: Section = {
    ...prev,
    qFrom: q?.from ?? null,
    qTo: q?.to ?? null,
    aFrom: a?.from ?? null,
    aTo: a?.to ?? null,
  };
  return { ...book, sections: upsertSection(book.sections, next), updatedAt: now };
}

export const ratio = (a: Pick<Attempt, 'score' | 'max'>): number => (a.max > 0 ? a.score / a.max : 0);
export const percent = (a: Pick<Attempt, 'score' | 'max'>): number => Math.round(ratio(a) * 1000) / 10;
export const passed = (a: Pick<Attempt, 'score' | 'max'>): boolean => ratio(a) >= PASS_RATIO - 1e-9;

export function isValidScore(score: number, max: number): boolean {
  return Number.isInteger(score) && Number.isInteger(max) && max > 0 && score >= 0 && score <= max;
}

export interface PracticeResult {
  book: JlptBook;
  attempt: Attempt;
  passed: boolean;
  /** The section the next practice of this book will be. */
  nextSection: number;
}

/**
 * Records one finished practice of the current section.
 *
 * `next` holds the ranges he confirmed for the following section; they are
 * written whatever the score, as the CLI did.
 */
export function recordPractice(
  book: JlptBook,
  input: { score: number; max: number; secs: number | null; next: { q: Range | null; a: Range | null } },
  now: number,
): PracticeResult {
  if (!isValidScore(input.score, input.max)) throw new Error(`Invalid score ${input.score}/${input.max}`);
  const n = book.currentSection;
  const cur = sectionOf(book, n) ?? blankSection(n);
  const attempt: Attempt = { at: now, score: input.score, max: input.max, secs: input.secs };
  let sections = upsertSection(book.sections, { ...cur, attempts: [...cur.attempts, attempt] });
  const nextPrev = sections.find((s) => s.n === n + 1) ?? blankSection(n + 1);
  sections = upsertSection(sections, {
    ...nextPrev,
    qFrom: input.next.q?.from ?? nextPrev.qFrom,
    qTo: input.next.q?.to ?? nextPrev.qTo,
    aFrom: input.next.a?.from ?? nextPrev.aFrom,
    aTo: input.next.a?.to ?? nextPrev.aTo,
  });
  const ok = passed(attempt);
  const nextSection = ok ? n + 1 : n;
  return {
    book: { ...book, sections, currentSection: nextSection, updatedAt: now },
    attempt,
    passed: ok,
    nextSection,
  };
}

export interface ScoredAttempt extends Attempt {
  n: number;
}

/** Every attempt in the book, oldest first. */
export function allAttempts(book: JlptBook): ScoredAttempt[] {
  return book.sections
    .flatMap((s) => s.attempts.map((a) => ({ ...a, n: s.n })))
    .sort((x, y) => x.at - y.at || x.n - y.n);
}

export function lastAttempts(book: JlptBook, k: number): ScoredAttempt[] {
  const all = allAttempts(book);
  return all.slice(Math.max(0, all.length - k));
}

export function lastAttemptAt(book: JlptBook): number | null {
  const all = allAttempts(book);
  return all.length ? all[all.length - 1]!.at : null;
}

/** A likely `max` to prefill: the last attempt's, if any. */
export function suggestedMax(book: JlptBook): number | null {
  const all = allAttempts(book);
  return all.length ? all[all.length - 1]!.max : null;
}

const num = (x: unknown): number | null => (typeof x === 'number' && Number.isFinite(x) ? x : null);

/**
 * A book document read from Firestore, checked and normalised. Returns null for
 * anything that is not a book this app can show; never throws.
 */
export function normalizeBook(id: string, raw: unknown): JlptBook | null {
  const parsed = parseBookId(id);
  if (!parsed || !raw || typeof raw !== 'object') return null;
  const o = raw as Record<string, unknown>;
  const sections: Section[] = [];
  if (Array.isArray(o['sections'])) {
    for (const s of o['sections'] as unknown[]) {
      if (!s || typeof s !== 'object') continue;
      const r = s as Record<string, unknown>;
      const n = num(r['n']);
      if (n === null || n < 1) continue;
      const attempts: Attempt[] = Array.isArray(r['attempts'])
        ? (r['attempts'] as unknown[]).flatMap((a) => {
            if (!a || typeof a !== 'object') return [];
            const x = a as Record<string, unknown>;
            const at = num(x['at']);
            const score = num(x['score']);
            const max = num(x['max']);
            if (at === null || score === null || max === null || !isValidScore(score, max)) return [];
            return [{ at, score, max, secs: num(x['secs']) }];
          })
        : [];
      sections.push({ n, qFrom: num(r['qFrom']), qTo: num(r['qTo']), aFrom: num(r['aFrom']), aTo: num(r['aTo']), attempts });
    }
  }
  sections.sort((x, y) => x.n - y.n);
  const current = num(o['currentSection']);
  const book: JlptBook = {
    v: 1,
    id,
    level: parsed.level,
    modality: parsed.modality,
    title: typeof o['title'] === 'string' ? o['title'] : defaultTitle(parsed.level),
    active: typeof o['active'] === 'boolean' ? o['active'] : defaultActive(parsed.level),
    currentSection: current !== null && current >= 1 ? Math.floor(current) : 1,
    sections,
    updatedAt: num(o['updatedAt']) ?? 0,
  };
  if (typeof o['legacyId'] === 'string') book.legacyId = o['legacyId'];
  return book;
}
