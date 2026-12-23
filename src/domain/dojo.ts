/**
 * The Dojo's grammar dataset and progress record, pure.
 *
 * The dataset is a Markdown file of pipe tables, one section per `### S<n>`
 * heading (see `src/data/dojo-dataset.md`). `parseDataset` turns it into rows
 * keyed by lower-case header names; `buildDataset` turns the rows into the
 * patterns, confusable groups and drill tables the UI asks questions from.
 * Ported from the N2 Dojo page; the behaviour is kept as it was.
 */
import { tokyoDay } from '../eco/contract.ts';

export type Row = Record<string, string>;
interface Table {
  hd: string[];
  rows: Row[];
}
export type Sections = Record<string, Table[]>;

const NONE = /^(なし|none|n\/a|-|—)$/i;
export const list = (s: unknown): string[] =>
  String(s ?? '')
    .split(/[,、，／;]/)
    .map((x) => x.trim())
    .filter((x) => x && !NONE.test(x));
export const nn = (s: unknown): string => (NONE.test(String(s ?? '').trim()) ? '' : String(s ?? '').trim());
export const norm = (s: unknown): string => String(s ?? '').replace(/[〜~～\s・]/g, '').toLowerCase();
export const uniq = <T>(a: T[]): T[] => [...new Set(a)];

/** Options a second answer could also fill, found while reviewing the dataset. */
const DROP: Record<string, string[]> = {
  g19a: ['n2_wo_towazu'],
  g22a: ['n2_kara_miru_to'],
  g20b: ['n4_node'],
  g04b: ['n3_ni_kimatte_iru'],
};
const ALSO = /^(also|fine but|also possible|also fits|could)/i;

/** Columns that hold explanation prose, where shorthand like V-te is spelled out. */
const PROSE = [
  'nuance', 'trap', 'rule', 'why_others_fail', 'explanation', 'hint', 'tense_note', 'attaches_to',
  'distinction', 'common_trap', 'connection_rule', 'tell', 'trigger_in_sentence', 'top_strategy', 'memory_hook',
];
const SHORT: [RegExp, string][] = [
  [/V[- ]masu[- ]stem/g, 'verb ます-stem'],
  [/V[- ]nai[- ]stem/g, 'verb ない-stem'],
  [/V[- ]dict(ionary)?(?![a-z])/g, 'dictionary-form verb'],
  [/V[- ]te(?![a-z])/g, 'て-form verb'],
  [/V[- ]ta(?![a-z])/g, 'past た-form verb'],
  [/V[- ]nai(?![a-z])/g, 'ない-form verb'],
  [/V[- ]ba(?![a-z])/g, 'ば-form verb'],
  [/V[- ]vol(itional)?(?![a-z])/g, 'volitional (よう) verb'],
  [/V[- ]plain/g, 'plain-form verb'],
  [/na-adj(ective)?s?(?![a-z])/g, 'な-adjective'],
  [/i-adj(ective)?s?(?![a-z])/g, 'い-adjective'],
];
export const plainWords = (t: unknown): string => SHORT.reduce((x, [r, w]) => x.replace(r, w), String(t));

export function normDim(input: unknown): string {
  const s = (String(input ?? '').toLowerCase().split(/[／/,]/)[0] ?? '').trim().replace(/[\s-]+/g, '_');
  if (s.startsWith('main')) return 'main_clause';
  if (s.startsWith('conn')) return 'connection';
  if (s.startsWith('form')) return 'formality';
  if (s.startsWith('pol')) return 'polarity';
  if (s.startsWith('subj')) return 'subject';
  if (s.startsWith('tense')) return 'tense';
  if (s.startsWith('part')) return 'particle';
  if (s.startsWith('mean')) return 'meaning';
  return s || 'meaning';
}

const cellsOf = (line: string): string[] => {
  let l = line.trim();
  if (l.startsWith('|')) l = l.slice(1);
  if (l.endsWith('|')) l = l.slice(0, -1);
  return l.split('|').map((c) => c.trim());
};
const headerish = (c: string[]): boolean =>
  c.every((x) => /^[A-Za-z0-9_ ()≤<>/.,+\-:'"?=]*$/.test(x)) && c.some((x) => /[a-z]/i.test(x));

/**
 * Splits the file into sections and pipe tables. A section may appear more
 * than once (the supplements); its tables accumulate. A table without a header
 * line continues the previous table of its section.
 */
export function parseDataset(txt: string): Sections {
  const secs: Sections = {};
  const hits = [...txt.matchAll(/^#{1,4}\s*(S\d{1,2})\b[^\n]*$/gim)];
  hits.forEach((m, i) => {
    const key = (m[1] ?? '').toUpperCase();
    const next = hits[i + 1];
    const body = txt.slice((m.index ?? 0) + m[0].length, next ? next.index : txt.length);
    const blocks = [...body.matchAll(/```[^\n]*\n([\s\S]*?)```/g)].map((x) => x[1] ?? '');
    for (const b of blocks.length ? blocks : [body]) {
      for (const ch of b.split(/\n\s*\n/)) {
        const lines = ch
          .split(/\r?\n/)
          .map((l) => l.trim())
          .filter((l) => l.includes('|') && !/^\|?[\s:|-]+\|?$/.test(l));
        const first = lines[0];
        if (first === undefined) continue;
        const arr = secs[key] ?? (secs[key] = []);
        let hd: string[];
        let start = 1;
        const c0 = cellsOf(first);
        const last = arr[arr.length - 1];
        if (headerish(c0)) hd = c0.map((h) => h.toLowerCase().replace(/\(.*?\)/g, '').replace(/[^a-z0-9_]/g, ''));
        else if (last) {
          hd = last.hd;
          start = 0;
        } else continue;
        const rows: Row[] = [];
        for (const l of lines.slice(start)) {
          let c = cellsOf(l);
          if (c.length > hd.length) c = c.slice(0, hd.length - 1).concat(c.slice(hd.length - 1).join(' | '));
          const o: Row = {};
          hd.forEach((h, j) => {
            const v = c[j] ?? '';
            o[h] = PROSE.includes(h) || (h === 'connection' && hd.includes('type')) ? plainWords(v) : v;
          });
          if (Object.values(o).some((v) => v)) rows.push(o);
        }
        if (start === 0 && last) last.rows.push(...rows);
        else arr.push({ hd, rows });
      }
    }
  });
  return secs;
}

export interface Pattern {
  id: string;
  pattern: string;
  variants: string;
  level: string;
  cluster: string;
  sub: string;
  meaning: string;
  conn: string[];
  particles: string;
  form: number;
  spoken: boolean;
  pol: string;
  main: string[];
  subj: string;
  tense: string;
  contrast: string[];
  nuance: string;
  ex: string;
  ans: string;
  en: string;
  trap: string;
  /** Has a full row with a gapped example sentence, so it can be asked as a fill-in. */
  full: boolean;
}

export interface Group {
  gid: string;
  ids: string[];
  dim: string;
  rule: string;
  sentence: string;
  answer: string;
  why: Record<string, string>;
}

export interface Dataset {
  patterns: Pattern[];
  byId: Record<string, Pattern>;
  byPat: Record<string, Pattern>;
  groups: Group[];
  heur: Row[];
  star: Row[];
  errors: Row[];
  affix: Row[];
  homo: Row[];
  look: Row[];
  keigo: Row[];
  kpat: Row[];
  spoken: Row[];
  exam: Row[];
  sources: Row[];
  eq: { meaning: string; ids: string[] }[];
  tell: Record<string, string>;
  raw: Record<string, Row[]>;
  counts: Record<string, number | string>;
  clusters: string[];
  /** Finds a pattern by id, lower-cased id, or its written form. */
  res: (x: string) => Pattern | undefined;
}

export function buildDataset(txt: string): Dataset {
  const secs = parseDataset(txt);
  const T = (k: string): Table[] => secs[k] ?? [];
  const R = (k: string): Row[] => T(k).flatMap((t) => t.rows);
  const has = (t: Table, h: string) => t.hd.includes(h);
  const g = (r: Row, k: string): string => r[k] ?? '';
  const d: Dataset = {
    patterns: [], byId: {}, byPat: {}, groups: [],
    heur: R('S4'), star: R('S5'), errors: R('S6'), affix: R('S7'),
    homo: [], look: [], keigo: [], kpat: [], spoken: R('S10'), exam: R('S0'), sources: R('S12'),
    eq: [], tell: {}, raw: {}, counts: {}, clusters: [],
    res: () => undefined,
  };
  const addP = (r: Row, full: boolean) => {
    const id = g(r, 'id').trim();
    if (!id || d.byId[id]) return;
    const p: Pattern = {
      id,
      pattern: g(r, 'pattern') || id,
      variants: g(r, 'variants'),
      level: g(r, 'level').toUpperCase().trim(),
      cluster: (g(r, 'cluster') || 'other').trim().toLowerCase(),
      sub: g(r, 'subcluster'),
      meaning: g(r, 'meaning_en'),
      conn: list(r['connection']),
      particles: nn(r['particles_in_pattern']),
      form: parseInt(g(r, 'formality'), 10) || 0,
      spoken: /^y/i.test(g(r, 'spoken_only')),
      pol: g(r, 'polarity').trim().replace('−', '-'),
      main: list(r['main_clause']),
      subj: g(r, 'subject').trim(),
      tense: g(r, 'tense_note'),
      contrast: list(r['contrast_ids']),
      nuance: g(r, 'nuance'),
      ex: g(r, 'example_jp'),
      ans: g(r, 'answer'),
      en: g(r, 'example_en'),
      trap: g(r, 'trap'),
      full: false,
    };
    p.full = full && /[＿_]/.test(p.ex);
    d.patterns.push(p);
    d.byId[id] = p;
    const n = norm(p.pattern);
    if (n && !d.byPat[n]) d.byPat[n] = p;
  };
  R('S1').forEach((r) => addP(r, true));
  R('S15').forEach((r) => addP(r, true));
  R('S3').forEach((r) => addP(r, true));
  R('S11').forEach((r) => addP(r, false));
  for (const t of T('S8')) (has(t, 'kanji_set') ? d.look : d.homo).push(...t.rows);
  for (const t of T('S9')) (has(t, 'plain') ? d.keigo : d.kpat).push(...t.rows);
  d.res = (x) => d.byId[x] ?? d.byId[String(x).toLowerCase()] ?? d.byPat[norm(x)];
  d.eq = R('S14').map((r) => ({
    meaning: g(r, 'meaning'),
    ids: g(r, 'ids').split(',').map((x) => x.trim()).filter(Boolean),
  }));
  R('S13').forEach((r) => {
    if (r['a'] && r['b'] && r['tell']) d.tell[[r['a'].trim(), r['b'].trim()].sort().join('|')] = r['tell'];
  });
  d.groups = R('S2')
    .map((r): Group => {
      const why: Record<string, string> = {};
      g(r, 'why_others_fail')
        .split(/[;；]/)
        .forEach((s) => {
          const i = s.search(/[:：]/);
          if (i > 0) {
            const k = s.slice(0, i).trim();
            const v = s.slice(i + 1).trim();
            why[k] = v;
            why[norm(k)] = v;
          }
        });
      const gid = g(r, 'group_id');
      const answer = g(r, 'answer_id').trim();
      const drop = DROP[gid] ?? [];
      const ids = list(r['pattern_ids']).filter((x) => x === answer || (!drop.includes(x) && !ALSO.test(why[x] ?? '')));
      return { gid, ids, dim: normDim(r['dimension_that_differs']), rule: g(r, 'rule'), sentence: g(r, 'test_sentence_jp'), answer, why };
    })
    .filter((x) => x.ids.length > 1 && x.sentence);
  d.raw = {
    'Keigo verbs': d.keigo,
    'Keigo patterns': d.kpat,
    'Spoken forms': d.spoken,
    'Word formation 語形成': d.affix,
    'Homophones 同音異義': d.homo,
    'Look-alike kanji': d.look,
    'Elimination rules': d.heur,
    'Exam format': d.exam,
    'Data sources': d.sources,
  };
  d.counts = {
    'N1 grammar (S15, reviewed)': R('S15').length,
    'N2 grammar (S1)': R('S1').length,
    'N3 grammar (S3)': R('S3').length,
    'N5/N4 grammar (S11)': R('S11').length,
    'Confusable sentences (S2)': d.groups.length,
    'Elimination rules (S4)': d.heur.length,
    '★ ordering (S5)': d.star.length,
    'Error hunt (S6)': d.errors.length,
    'Word formation (S7)': d.affix.length,
    'Homophones (S8A)': d.homo.length,
    'Look-alike kanji (S8B)': d.look.length,
    'Keigo verbs / patterns (S9)': `${d.keigo.length} / ${d.kpat.length}`,
    'Spoken forms (S10)': d.spoken.length,
    'Exam format rows (S0)': d.exam.length,
    'Data sources (S12)': d.sources.length,
  };
  d.clusters = uniq(d.patterns.map((p) => p.cluster)).sort();
  return d;
}

/* ---------- levels and progress ---------- */

const LV: Record<string, number> = { N5: 5, N4: 4, N3: 3, N2: 2, N1: 1 };
export const levelNumber = (l: unknown): number => LV[String(l ?? '').toUpperCase().trim()] ?? 3;

export interface Prefs {
  /** Highest level in range, as a number (2 = up to N2). */
  cap: number;
  only: boolean;
  miss: boolean;
}

/** In range for the level filter: up to `cap`, or exactly `cap` with `only`. */
export function inCap(level: unknown, prefs: Prefs): boolean {
  const n = levelNumber(level);
  return prefs.only ? n === prefs.cap : n >= prefs.cap;
}

/** Per item: seen, correct, wrong, correct-in-a-row streak, wrong without a guess. */
export interface ItemStat {
  s: number;
  c: number;
  w: number;
  k: number;
  d: number;
}

export interface DojoState {
  items: Record<string, ItemStat>;
  /** Misses by the dimension that decided the question. */
  miss: Record<string, number>;
  clusters: Record<string, { s: number; c: number }>;
  /** Answers today; `d` is the local day key. `m` counts today's misses per item key (added 2026-12-24). */
  day: { d?: string; n?: number; c?: number; m?: Record<string, number> };
  prefs: Prefs;
  /** Patterns in the compare tray, at most 4. */
  diff: string[];
  /** Last save, ms. */
  t?: number;
  /** Last reset, ms. */
  r?: number;
  /** Answers per Asia/Tokyo day (`YYYY-MM-DD`), the last HIST_DAYS days. Nexo's counts read it. */
  hist?: Record<string, number>;
  /**
   * Right answers per Asia/Tokyo day, the same keys as `hist`. Added 2026-12-24: a day in
   * `hist` without an entry here was answered before it existed, so its share right is unknown.
   */
  right?: Record<string, number>;
  /** Last answer, ms. */
  la?: number;
}

/** Days of answer history kept in `hist`. */
export const HIST_DAYS = 126;

export function emptyState(): DojoState {
  return { items: {}, miss: {}, clusters: {}, day: {}, prefs: { cap: 2, only: false, miss: false }, diff: [], hist: {}, right: {} };
}

/** An item still counts as missed until it has been answered right twice in a row. */
export function isMissed(state: DojoState, key: string): boolean {
  const it = state.items[key];
  return !!it && it.w > 0 && (it.k || 0) < 2;
}

/** The local calendar day, as the Dojo has always keyed it (`2026-12-11` style, unpadded). */
export function dayKey(now: number): string {
  const d = new Date(now);
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

/**
 * Records one answer against every key it touched, in place. A guessed right
 * answer counts as correct but breaks the streak; a guessed wrong one is not
 * held against the item as a real miss.
 */
export function recordAnswer(
  state: DojoState,
  keys: (string | null | undefined)[],
  ok: boolean,
  o: { guess?: boolean; dim?: string; cluster?: string },
  today: string,
  at?: number,
): void {
  for (const k of keys) {
    if (!k) continue;
    const it = state.items[k] ?? (state.items[k] = { s: 0, c: 0, w: 0, k: 0, d: 0 });
    it.s++;
    if (ok && !o.guess) {
      it.c++;
      it.k++;
    } else if (ok) {
      it.c++;
      it.k = 0;
    } else {
      it.w++;
      it.k = 0;
      if (!o.guess) it.d++;
    }
  }
  if (!ok && o.dim) state.miss[o.dim] = (state.miss[o.dim] ?? 0) + 1;
  if (o.cluster) {
    const c = state.clusters[o.cluster] ?? (state.clusters[o.cluster] = { s: 0, c: 0 });
    c.s++;
    if (ok) c.c++;
  }
  if (state.day.d !== today) state.day = { d: today, n: 0, c: 0 };
  state.day.n = (state.day.n ?? 0) + 1;
  if (ok) state.day.c = (state.day.c ?? 0) + 1;
  else {
    // One key per miss: the pattern when the question is about one, else the item asked.
    const k = keys.find((x) => x?.startsWith('p:')) ?? keys.find((x) => !!x);
    const m = state.day.m ?? (state.day.m = {});
    if (k) m[k] = (m[k] ?? 0) + 1;
  }
  if (at !== undefined) {
    const hist = state.hist ?? (state.hist = {});
    const d = tokyoDay(at);
    const right = state.right ?? (state.right = {});
    // A day that started before `right` existed stays unknown rather than half counted.
    if (right[d] !== undefined || !hist[d]) right[d] = (right[d] ?? 0) + (ok ? 1 : 0);
    hist[d] = (hist[d] ?? 0) + 1;
    const oldest = tokyoDay(at - HIST_DAYS * 86_400_000);
    for (const k of Object.keys(hist)) if (k < oldest) delete hist[k];
    for (const k of Object.keys(right)) if (k < oldest) delete right[k];
    state.la = Math.max(state.la ?? 0, at);
  }
}

/** Fills in anything a stored state is missing, so an old or partial save still loads. */
export function reviveState(raw: unknown): DojoState {
  const base = emptyState();
  if (!raw || typeof raw !== 'object') return base;
  const r = raw as Partial<DojoState>;
  const prefs = { ...base.prefs, ...(r.prefs ?? {}) };
  prefs.cap = Math.min(5, Math.max(1, Number(prefs.cap) || 2));
  return {
    ...base,
    ...r,
    items: r.items ?? {},
    miss: r.miss ?? {},
    clusters: r.clusters ?? {},
    day: r.day ?? {},
    prefs,
    diff: Array.isArray(r.diff) ? r.diff.slice(0, 4) : [],
    hist: r.hist && typeof r.hist === 'object' && !Array.isArray(r.hist) ? { ...r.hist } : {},
    right: r.right && typeof r.right === 'object' && !Array.isArray(r.right) ? { ...r.right } : {},
  };
}
