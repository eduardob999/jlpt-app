import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { buildDataset, list, parseDataset } from './dojo';

/* Schema checks on every N1 grammar row (section S15). The rows are generated
   content, so these checks are what keeps a malformed row out of the drills. */

const txt = readFileSync(resolve(import.meta.dirname, '../data/dojo-dataset.md'), 'utf8');
const d = buildDataset(txt);
const rows = (parseDataset(txt)['S15'] ?? []).flatMap((t) => t.rows);

const HEADER =
  'id|pattern|variants|level|cluster|subcluster|meaning_en|connection|particles_in_pattern|formality|spoken_only|polarity|main_clause|subject|tense_note|contrast_ids|nuance|example_jp|answer|example_en|trap';

/** Raw data lines of S15, so the column count is checked before any parsing. */
function rawLines(): string[] {
  const start = txt.search(/^### S15\b/m);
  if (start < 0) return [];
  const rest = txt.slice(start);
  const end = rest.slice(1).search(/^### S\d/m);
  const body = end < 0 ? rest : rest.slice(0, end + 1);
  return body.split(/\r?\n/).filter((l) => /^n1_/.test(l.trim()));
}

const CONNECTION = new Set([
  'N', 'N+の', 'N+である', 'plain-form', 'plain-form(na-adj/N+な)', 'V-dict', 'V-te', 'V-ta', 'V-masu-stem',
  'V-nai', 'V-nai-stem', 'V-vol', 'V-ba', 'V-potential', 'V-causative', 'V-passive', 'V-plain',
  'na-adj', 'na-adj+な', 'na-adj+なら', 'i-adj', 'i-adj-ku', 'i-adj-stem', 'i-adj-ba', 'number',
]);
const MAIN = new Set([
  'any', 'emotion_eval', 'speaker_only', 'will_ok', 'fact_past', 'neg_result', 'third_person_only',
  'surprise', 'pos_result', 'no_will',
]);
const SUBJECT = new Set(['any', 'same', 'diff', 'third_person_only']);
const CLUSTER = new Set([
  'other', 'time', 'extent-limit', 'possibility-judgment', 'intention-will', 'request-permission',
  'standpoint-evaluation', 'cause', 'condition', 'concession', 'obligation', 'tendency-change', 'appearance',
  'conjecture-hearsay', 'addition', 'result', 'topic-regarding', 'adverb', 'emphasis', 'comparison',
  'example-listing', 'giving-receiving', 'contrast', 'keigo', 'purpose', 'emotion',
]);

describe('N1 grammar rows (S15)', () => {
  it('exist and use the N2 header exactly', () => {
    expect(rows.length).toBeGreaterThan(0);
    const start = txt.search(/^### S15\b/m);
    expect(txt.slice(start)).toContain(HEADER);
  });

  it('have 21 columns on every line', () => {
    const lines = rawLines();
    expect(lines.length).toBe(rows.length);
    const bad = lines.filter((l) => l.split('|').length !== 21).map((l) => l.split('|')[0]);
    expect(bad).toEqual([]);
  });

  it('have unique n1_ ids, not shared with any other section', () => {
    const ids = rows.map((r) => r['id'] ?? '');
    expect(ids.filter((id) => !/^n1_[a-z0-9_]+$/.test(id))).toEqual([]);
    expect(ids.length).toBe(new Set(ids).size);
    for (const id of ids) expect(d.byId[id]?.level).toBe('N1');
  });

  it('are level N1 and use the allowed codes in every coded column', () => {
    const bad: string[] = [];
    for (const r of rows) {
      const id = r['id'] ?? '';
      const f = (k: string) => (r[k] ?? '').trim();
      if (f('level') !== 'N1') bad.push(`${id} level`);
      if (!CLUSTER.has(f('cluster'))) bad.push(`${id} cluster ${f('cluster')}`);
      if (!f('subcluster')) bad.push(`${id} subcluster`);
      for (const c of list(r['connection'])) if (!CONNECTION.has(c)) bad.push(`${id} connection ${c}`);
      if (!list(r['connection']).length) bad.push(`${id} connection empty`);
      if (!/^[1-5]$/.test(f('formality'))) bad.push(`${id} formality`);
      if (!/^[YN]$/.test(f('spoken_only'))) bad.push(`${id} spoken_only`);
      if (!/^[0+-]$/.test(f('polarity'))) bad.push(`${id} polarity`);
      for (const m of list(r['main_clause'])) if (!MAIN.has(m)) bad.push(`${id} main_clause ${m}`);
      if (!SUBJECT.has(f('subject'))) bad.push(`${id} subject`);
    }
    expect(bad).toEqual([]);
  });

  it('point contrast_ids at real ids', () => {
    const bad: string[] = [];
    for (const r of rows) {
      const c = list(r['contrast_ids']);
      if (!c.length) bad.push(`${r['id']} none`);
      for (const x of c) if (!d.byId[x] || x === r['id']) bad.push(`${r['id']} -> ${x}`);
    }
    expect(bad).toEqual([]);
  });

  it('carry a blanked example, its answer, a translation and a trap', () => {
    const bad: string[] = [];
    for (const r of rows) {
      const id = r['id'] ?? '';
      const ex = r['example_jp'] ?? '';
      const ans = (r['answer'] ?? '').trim();
      if (!/＿/.test(ex)) bad.push(`${id} no blank`);
      if (!ans || /[＿_]/.test(ans)) bad.push(`${id} answer`);
      for (const k of ['meaning_en', 'nuance', 'example_en', 'trap', 'tense_note', 'pattern']) {
        if (!(r[k] ?? '').trim()) bad.push(`${id} ${k}`);
      }
      if (!d.byId[id]?.full) bad.push(`${id} not drillable`);
    }
    expect(bad).toEqual([]);
  });

  it('use no em dashes', () => {
    expect(rawLines().filter((l) => l.includes('—')).map((l) => l.split('|')[0])).toEqual([]);
  });
});
