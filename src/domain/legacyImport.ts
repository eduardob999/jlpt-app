/**
 * Turns the old CLI's two CSV files into book documents.
 *
 * Pure: takes the CSV texts, returns `{ bookId: JlptBook }`. The CSV data is
 * personal study history and never enters this public repo; the script
 * `scripts/legacy-to-json.mjs` reads it from wherever he keeps it.
 *
 * What the CSVs hold, and how it maps:
 *
 * - `books.csv`: `ID, Level, Description, CurrentSection`. Level `2` and
 *   Description `Dokkai` become book `n2-dokkai`.
 * - `sections.csv`: one row per section number per book (a repeated section
 *   overwrote its score), `InitialPage, FinalPage` the question pages,
 *   `InitialSolution, FinalSolution` the answer pages, `Score, MaxScore` the
 *   last result. A row with a score becomes one attempt.
 * - Rows the CLI seeded as placeholders (section with pages 1 to 1, no answer
 *   pages and no score) are dropped.
 *
 * The CSVs have no dates. The CLI's IDs start with `c` and the base-36
 * nanosecond clock at creation, and the row for section n + 1 was created when
 * section n was scored, so that is used as the attempt time (falling back to
 * the row's own time). Close to the real time, not exact; `secs` is null.
 */
import { MODALITIES, bookId, defaultTitle, type Attempt, type JlptBook, type Level, type Modality, type Section } from './book.ts';

/** Minimal RFC 4180 parser: quoted fields, doubled quotes, CRLF. Returns rows of header-keyed records. */
export function parseCsv(text: string): Record<string, string>[] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let quoted = false;
  const src = text.replace(/^﻿/, '');
  for (let i = 0; i < src.length; i++) {
    const c = src[i]!;
    if (quoted) {
      if (c === '"') {
        if (src[i + 1] === '"') {
          field += '"';
          i++;
        } else quoted = false;
      } else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') {
      row.push(field);
      field = '';
    } else if (c === '\n' || c === '\r') {
      if (c === '\r' && src[i + 1] === '\n') i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else field += c;
  }
  if (field !== '' || row.length) {
    row.push(field);
    rows.push(row);
  }
  const [header, ...body] = rows.filter((r) => r.some((f) => f.trim() !== ''));
  if (!header) return [];
  const keys = header.map((h) => h.trim());
  return body.map((r) => Object.fromEntries(keys.map((k, i) => [k, (r[i] ?? '').trim()])));
}

const EARLIEST = Date.UTC(2020, 0, 1);
const LATEST = Date.UTC(2100, 0, 1);

/** Epoch ms encoded in a CLI ID (`c` + base-36 nanoseconds, 12 digits), or null. */
export function cuidTime(id: string): number | null {
  if (!/^c[0-9a-z]{12}/.test(id)) return null;
  let ns = 0n;
  for (const ch of id.slice(1, 13)) ns = ns * 36n + BigInt(parseInt(ch, 36));
  const ms = Number(ns / 1_000_000n);
  return ms >= EARLIEST && ms < LATEST ? ms : null;
}

function int(x: string | undefined): number | null {
  if (x === undefined || x.trim() === '') return null;
  const n = Number(x);
  return Number.isFinite(n) ? Math.round(n) : null;
}

function asModality(x: string): Modality | null {
  const t = x.trim().toLowerCase();
  return MODALITIES.find((m) => m.toLowerCase() === t) ?? null;
}

export interface LegacyImport {
  books: Record<string, JlptBook>;
  warnings: string[];
}

export function legacyToBooks(booksCsv: string, sectionsCsv: string, now: number): LegacyImport {
  const warnings: string[] = [];
  const bookRows = parseCsv(booksCsv);
  const sectionRows = parseCsv(sectionsCsv);
  const books: Record<string, JlptBook> = {};
  const idFor = new Map<string, string>();

  for (const r of bookRows) {
    const legacyId = r['ID'] ?? '';
    const level = int(r['Level']);
    const modality = asModality(r['Description'] ?? '');
    if (!legacyId || level === null || level < 1 || level > 5 || !modality) {
      warnings.push(`books.csv: skipped row ${JSON.stringify(r)}`);
      continue;
    }
    const id = bookId(level as Level, modality);
    if (books[id]) {
      warnings.push(`books.csv: a second ${id} (${legacyId}) was skipped`);
      continue;
    }
    idFor.set(legacyId, id);
    books[id] = {
      v: 1,
      id,
      level: level as Level,
      modality,
      title: defaultTitle(level as Level),
      active: true,
      currentSection: Math.max(1, int(r['CurrentSection']) ?? 1),
      sections: [],
      updatedAt: now,
      legacyId,
    };
  }

  // Row creation times, per book and section, to date the attempts.
  const created = new Map<string, number>();
  for (const r of sectionRows) {
    const t = cuidTime(r['ID'] ?? '');
    const n = int(r['Section']);
    if (t !== null && n !== null) created.set(`${r['BookID']}#${n}`, t);
  }

  for (const r of sectionRows) {
    const legacyBook = r['BookID'] ?? '';
    const id = idFor.get(legacyBook);
    const n = int(r['Section']);
    if (!id || n === null || n < 1) {
      warnings.push(`sections.csv: skipped row ${r['ID'] ?? '?'} (unknown book or section)`);
      continue;
    }
    const qFrom = int(r['InitialPage']);
    const qTo = int(r['FinalPage']);
    const aFrom = int(r['InitialSolution']);
    const aTo = int(r['FinalSolution']);
    const score = int(r['Score']);
    const max = int(r['MaxScore']);
    const hasScore = score !== null && max !== null && max > 0 && score >= 0 && score <= max;
    if (!hasScore && qFrom === 1 && qTo === 1 && aFrom === null && aTo === null) continue; // CLI placeholder

    const own = created.get(`${legacyBook}#${n}`) ?? null;
    const after = created.get(`${legacyBook}#${n + 1}`) ?? null;
    const at = after !== null && (own === null || after >= own) ? after : (own ?? now);
    const attempts: Attempt[] = hasScore ? [{ at, score: score!, max: max!, secs: null }] : [];
    if (score !== null && !hasScore) warnings.push(`sections.csv: ${id} §${n} score ${score}/${max} ignored`);

    const book = books[id]!;
    const section: Section = {
      n,
      qFrom: qFrom !== null && qTo !== null && qTo >= qFrom && qFrom >= 1 ? qFrom : null,
      qTo: qFrom !== null && qTo !== null && qTo >= qFrom && qFrom >= 1 ? qTo : null,
      aFrom: aFrom !== null && aTo !== null && aTo >= aFrom && aFrom >= 1 ? aFrom : null,
      aTo: aFrom !== null && aTo !== null && aTo >= aFrom && aFrom >= 1 ? aTo : null,
      attempts,
    };
    const existing = book.sections.findIndex((s) => s.n === n);
    if (existing >= 0) {
      warnings.push(`sections.csv: ${id} §${n} appears twice; attempts merged`);
      const prev = book.sections[existing]!;
      book.sections[existing] = { ...section, attempts: [...prev.attempts, ...attempts].sort((x, y) => x.at - y.at) };
    } else book.sections.push(section);
  }

  for (const b of Object.values(books)) b.sections.sort((x, y) => x.n - y.n);
  return { books, warnings };
}
