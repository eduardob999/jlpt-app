import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  buildDataset,
  dayKey,
  emptyState,
  inCap,
  isMissed,
  list,
  normDim,
  parseDataset,
  recordAnswer,
  reviveState,
} from './dojo';

const MINI = `### S1 GRAMMAR_N2
\`\`\`
id|pattern|variants|level|cluster|subcluster|meaning_en|connection|particles_in_pattern|formality|spoken_only|polarity|main_clause|subject|tense_note|contrast_ids|nuance|example_jp|answer|example_en|trap
n2_a|〜たとたん(に)|とたん|N2|time|x|the moment|V-ta|と|2|N|0|fact_past|diff|Always past|n2_b|Sudden.|開けた＿＿＿、出た。|とたん|The moment|trap
n2_b|〜次第|次第|N2|Time|y|as soon as|V-masu-stem|なし|3|N|−|will_ok|same|Future|n2_a|Polite V-te stuff.|着き＿＿＿、連絡します。|次第|As soon as|trap
\`\`\`

### S2 CONFUSABLE_GROUPS
\`\`\`
group_id|pattern_ids|dimension_that_differs|rule|test_sentence_jp|answer_id|why_others_fail
g01|n2_a,n2_b|Main clause / will|rule text|文＿＿＿|n2_a|n2_b: needs future
g02|n2_a|meaning|single|文|n2_a|
\`\`\`

### S11 GRAMMAR_N4_N5_COMPACT
\`\`\`
id|pattern|level|cluster|meaning_en
n5_c|〜ね|N5|other|right?
n2_a|duplicate id is ignored|N5|other|x
\`\`\`
`;

describe('parseDataset', () => {
  it('reads pipe tables per section with lower-case headers', () => {
    const s = parseDataset(MINI);
    expect(Object.keys(s).sort()).toEqual(['S1', 'S11', 'S2']);
    expect(s['S1']?.[0]?.rows).toHaveLength(2);
    expect(s['S1']?.[0]?.rows[0]?.['pattern']).toBe('〜たとたん(に)');
  });

  it('spells out shorthand only in prose columns', () => {
    const row = parseDataset(MINI)['S1']?.[0]?.rows[1];
    expect(row?.['nuance']).toBe('Polite て-form verb stuff.');
    expect(row?.['connection']).toBe('V-masu-stem');
  });

  it('continues a headerless table with the previous header', () => {
    const txt = '### S4 X\n```\na|b\nx|y\n```\n\n### S4 X\n```\nｚ|ｗ\n```\n';
    const rows = parseDataset(txt)['S4']?.flatMap((t) => t.rows);
    expect(rows).toEqual([{ a: 'x', b: 'y' }, { a: 'ｚ', b: 'ｗ' }]);
  });
});

describe('buildDataset', () => {
  const d = buildDataset(MINI);

  it('builds patterns, keeping the first row for an id', () => {
    expect(d.patterns.map((p) => p.id)).toEqual(['n2_a', 'n2_b', 'n5_c']);
    expect(d.byId['n2_b']?.pol).toBe('-');
    expect(d.byId['n2_b']?.cluster).toBe('time');
    expect(d.byId['n2_b']?.particles).toBe('');
    expect(d.byId['n2_a']?.full).toBe(true);
    expect(d.byId['n5_c']?.full).toBe(false);
  });

  it('resolves by id or written form', () => {
    expect(d.res('n2_a')?.id).toBe('n2_a');
    expect(d.res('たとたん(に)')?.id).toBe('n2_a');
    expect(d.res('nothing')).toBeUndefined();
  });

  it('keeps only confusable groups with two or more options and a sentence', () => {
    expect(d.groups.map((g) => g.gid)).toEqual(['g01']);
    expect(d.groups[0]?.dim).toBe('main_clause');
    expect(d.groups[0]?.why['n2_b']).toBe('needs future');
  });
});

describe('helpers', () => {
  it('splits lists and drops placeholders', () => {
    expect(list('a, b、c／なし')).toEqual(['a', 'b', 'c']);
    expect(list('-')).toEqual([]);
  });
  it('normalises dimension names', () => {
    expect(normDim('Connection / form')).toBe('connection');
    expect(normDim('')).toBe('meaning');
    expect(normDim('tense note')).toBe('tense');
  });
  it('filters by level cap', () => {
    const prefs = { cap: 3, only: false, miss: false };
    expect(inCap('N5', prefs)).toBe(true);
    expect(inCap('N2', prefs)).toBe(false);
    expect(inCap('N4', { ...prefs, only: true })).toBe(false);
    expect(inCap('N3', { ...prefs, only: true })).toBe(true);
  });
  it('keys the day without padding, as stored progress expects', () => {
    expect(dayKey(new Date(2026, 0, 5, 12).getTime())).toBe('2026-1-5');
  });
});

describe('recordAnswer', () => {
  it('counts right, wrong and guessed answers', () => {
    const s = emptyState();
    recordAnswer(s, ['p:a'], false, { dim: 'connection', cluster: 'time' }, '2026-12-11');
    expect(isMissed(s, 'p:a')).toBe(true);
    recordAnswer(s, ['p:a'], true, {}, '2026-12-11');
    expect(isMissed(s, 'p:a')).toBe(true);
    recordAnswer(s, ['p:a', null], true, {}, '2026-12-11');
    expect(isMissed(s, 'p:a')).toBe(false);
    recordAnswer(s, ['p:a'], true, { guess: true }, '2026-12-11');
    expect(s.items['p:a']).toEqual({ s: 4, c: 3, w: 1, k: 0, d: 1 });
    expect(s.miss).toEqual({ connection: 1 });
    expect(s.clusters['time']).toEqual({ s: 1, c: 0 });
    expect(s.day).toEqual({ d: '2026-12-11', n: 4, c: 3, m: { 'p:a': 1 } });
  });
  it('starts a new day count on a new day', () => {
    const s = emptyState();
    recordAnswer(s, ['x'], true, {}, '2026-12-11');
    recordAnswer(s, ['x'], false, { guess: true }, '2026-12-12');
    expect(s.day).toEqual({ d: '2026-12-12', n: 1, c: 0, m: { x: 1 } });
    expect(s.items['x']?.d).toBe(0);
  });
});

describe('reviveState', () => {
  it('fills a partial or broken save', () => {
    expect(reviveState(null)).toEqual(emptyState());
    const r = reviveState({ items: { a: { s: 1, c: 1, w: 0, k: 1, d: 0 } }, prefs: { cap: 9 } });
    expect(r.items['a']?.s).toBe(1);
    expect(r.prefs).toEqual({ cap: 5, only: false, miss: false });
    expect(r.diff).toEqual([]);
  });
});

describe('the shipped dataset', () => {
  const txt = readFileSync(resolve(import.meta.dirname, '../data/dojo-dataset.md'), 'utf8');
  const d = buildDataset(txt);

  it('loads every section the drills use', () => {
    expect(d.patterns.length).toBeGreaterThan(300);
    for (const lv of ['N5', 'N4', 'N3', 'N2']) expect(d.patterns.some((p) => p.level === lv)).toBe(true);
    expect(d.groups.length).toBeGreaterThan(50);
    for (const t of [d.star, d.errors, d.affix, d.homo, d.look, d.keigo, d.spoken, d.exam, d.sources]) {
      expect(t.length).toBeGreaterThan(0);
    }
  });

  it('has N1 rows, all in S15', () => {
    expect(d.patterns.some((p) => p.level === 'N1')).toBe(true);
    expect(d.patterns.filter((p) => p.level === 'N1').every((p) => p.id.startsWith('n1_'))).toBe(true);
  });

  it('names a listed option as the answer of every confusable group', () => {
    const bad = d.groups.filter((g) => !g.ids.includes(g.answer));
    expect(bad.map((g) => g.gid)).toEqual([]);
  });

  it('holds no e-mail addresses or phone numbers', () => {
    expect(txt).not.toMatch(/[\w.+-]+@[\w-]+\.[\w.]+/);
    expect(txt).not.toMatch(/\b0\d{1,3}-\d{2,4}-\d{4}\b/);
  });
});
