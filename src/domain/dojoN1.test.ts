import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { buildDataset, list, normDim, parseDataset } from './dojo';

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

/* N1 drill rows (M5): confusable groups, how-to-tell-apart, star ordering and
   error hunt. Generated content, so every row is checked here. */

const secs = parseDataset(txt);
const sec = (k: string) => (secs[k] ?? []).flatMap((t) => t.rows);
const ALSO_RE = /^(also|fine but|also possible|also fits|could)/i;

describe('N1 confusable groups (S2, n1g)', () => {
  const gr = sec('S2').filter((r) => /^n1g/.test(r['group_id'] ?? ''));

  it('exist with unique ids', () => {
    expect(gr.length).toBeGreaterThan(0);
    const ids = gr.map((r) => r['group_id']);
    expect(ids.length).toBe(new Set(ids).size);
  });

  it('resolve every id, include the answer, explain every wrong option, and keep all options', () => {
    const bad: string[] = [];
    for (const r of gr) {
      const gid = r['group_id'] ?? '';
      const ids = list(r['pattern_ids']);
      const ans = (r['answer_id'] ?? '').trim();
      if (ids.length < 2) bad.push(`${gid} too few`);
      if (new Set(ids).size !== ids.length) bad.push(`${gid} duplicate id`);
      for (const x of ids) if (!d.byId[x]) bad.push(`${gid} unknown ${x}`);
      if (!ids.includes(ans)) bad.push(`${gid} answer not among options`);
      if (d.byId[ans]?.level !== 'N1') bad.push(`${gid} answer not N1`);
      const g = d.groups.find((x) => x.gid === gid);
      if (!g) bad.push(`${gid} dropped`);
      else if (g.ids.length !== ids.length) bad.push(`${gid} lost options`);
      for (const x of ids) {
        if (x === ans) continue;
        const w = g?.why[x];
        if (!w) bad.push(`${gid} no why for ${x}`);
        else if (ALSO_RE.test(w)) bad.push(`${gid} ${x} marked as also fitting`);
      }
      if (((r['test_sentence_jp'] ?? '').match(/＿＿＿/g) ?? []).length !== 1) bad.push(`${gid} blanks`);
      if (!(r['rule'] ?? '').trim()) bad.push(`${gid} rule`);
      if (/—/.test(Object.values(r).join(''))) bad.push(`${gid} em dash`);
    }
    expect(bad).toEqual([]);
  });
});

describe('N1 how-to-tell-apart rows (S13)', () => {
  const tr = sec('S13').filter((r) => /^n1_/.test(r['a'] ?? '') || /^n1_/.test(r['b'] ?? ''));

  it('exist, resolve both ids, differ, and are not duplicated', () => {
    expect(tr.length).toBeGreaterThan(0);
    const bad: string[] = [];
    const keys = new Set<string>();
    for (const r of tr) {
      const a = (r['a'] ?? '').trim();
      const b = (r['b'] ?? '').trim();
      const k = [a, b].sort().join('|');
      if (!d.byId[a] || !d.byId[b]) bad.push(`${k} unknown id`);
      if (a === b) bad.push(`${k} same id`);
      if (keys.has(k)) bad.push(`${k} duplicate`);
      keys.add(k);
      if ((r['tell'] ?? '').trim().length < 20) bad.push(`${k} tell too short`);
      if (/—/.test(r['tell'] ?? '')) bad.push(`${k} em dash`);
      if (d.tell[k] !== r['tell']) bad.push(`${k} not loaded`);
    }
    expect(bad).toEqual([]);
  });
});

describe('N1 star ordering items (S5, n1s)', () => {
  const st = sec('S5').filter((r) => /^n1s/.test(r['item_id'] ?? ''));

  it('exist with unique ids', () => {
    expect(st.length).toBeGreaterThan(0);
    const ids = st.map((r) => r['item_id']);
    expect(ids.length).toBe(new Set(ids).size);
  });

  it('have four slots and one star, a permutation order, and the star answer at the star slot', () => {
    const bad: string[] = [];
    for (const r of st) {
      const id = r['item_id'] ?? '';
      const s = r['sentence_with_4_slots'] ?? '';
      const slots: string[] = [...(s.match(/＿[1-4]＿|★/g) ?? [])];
      if (slots.length !== 4 || slots.filter((x) => x === '★').length !== 1) bad.push(`${id} slots`);
      const starSlot = slots.indexOf('★');
      const nums = slots.filter((x) => x !== '★').map((x) => Number(x.replace(/＿/g, '')));
      if (nums.join() !== [1, 2, 3, 4].filter((n) => n !== starSlot + 1).join()) bad.push(`${id} slot numbers`);
      const ord = (r['correct_order'] ?? '').split('-');
      if ([...ord].sort().join('') !== 'ABCD') bad.push(`${id} order not a permutation`);
      if (ord[starSlot] !== (r['star_answer'] ?? '').trim()) bad.push(`${id} star answer`);
      for (const k of ['chunk_a', 'chunk_b', 'chunk_c', 'chunk_d', 'hint']) if (!(r[k] ?? '').trim()) bad.push(`${id} ${k}`);
      const chunks = ['a', 'b', 'c', 'd'].map((k) => r['chunk_' + k]);
      if (new Set(chunks).size !== 4) bad.push(`${id} duplicate chunk`);
      if (d.byId[(r['key_pattern_id'] ?? '').trim()]?.level !== 'N1') bad.push(`${id} key pattern`);
      if (/—/.test(Object.values(r).join(''))) bad.push(`${id} em dash`);
    }
    expect(bad).toEqual([]);
  });
});

describe('N1 error hunt items (S6, n1e)', () => {
  const er = sec('S6').filter((r) => /^n1e/.test(r['item_id'] ?? ''));
  const DIMS = ['connection', 'formality', 'polarity', 'main_clause', 'subject', 'tense', 'particle'];

  it('exist with unique ids', () => {
    expect(er.length).toBeGreaterThan(0);
    const ids = er.map((r) => r['item_id']);
    expect(ids.length).toBe(new Set(ids).size);
  });

  it('contain the wrong part exactly once, fix it with a different part, and name a known dimension and pattern', () => {
    const bad: string[] = [];
    for (const r of er) {
      const id = r['item_id'] ?? '';
      const s = r['wrong_sentence'] ?? '';
      const w = r['wrong_part'] ?? '';
      const c = r['corrected_part'] ?? '';
      if (!w || s.split(w).length !== 2) bad.push(`${id} wrong part not found once`);
      if (!c || c === w) bad.push(`${id} corrected part`);
      if (!DIMS.includes(normDim(r['violated_dimension']))) bad.push(`${id} dimension`);
      if (d.byId[(r['pattern_id'] ?? '').trim()]?.level !== 'N1') bad.push(`${id} pattern`);
      if (!(r['explanation'] ?? '').trim()) bad.push(`${id} explanation`);
      if (/—/.test(Object.values(r).join(''))) bad.push(`${id} em dash`);
    }
    expect(bad).toEqual([]);
  });
});
