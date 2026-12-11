/**
 * Invented study data for the preview harness. Not his history: that never
 * enters this public repo.
 */
import { catalog, emptyBook, recordPractice, setRanges, type JlptBook, type Level, type Modality } from '../domain/book';
import type { EcoStudyPlan } from '../eco/contract';

// Thu 2026-12-10 19:30 Tokyo.
export const NOW = Date.UTC(2026, 11, 10, 10, 30);
const DAY = 86_400_000;

function grown(level: Level, modality: Modality, perSection: number, scores: [number, number][], startAt: number): JlptBook {
  let b = emptyBook(level, modality, NOW);
  let q = 10;
  let a = 200;
  b = setRanges(b, 1, { from: q, to: q + perSection - 1 }, { from: a, to: a }, NOW);
  scores.forEach(([s, m], i) => {
    q += perSection;
    if (i % 2 === 1) a += 1;
    b = recordPractice(
      b,
      { score: s, max: m, secs: 900 + i * 13, next: { q: { from: q, to: q + perSection - 1 }, a: { from: a, to: a + (i % 3 === 0 ? 1 : 0) } } },
      startAt + i * 2 * DAY,
    ).book;
  });
  return b;
}

export function fixtureBooks(): JlptBook[] {
  const t0 = NOW - 60 * DAY;
  const stored: JlptBook[] = [
    grown(2, 'Bunpou', 4, [[21, 25], [23, 25], [31, 39], [17, 24], [21, 23], [22, 24]], t0),
    grown(2, 'Choukai', 3, [[19, 22], [5, 7], [3, 3], [5, 6]], t0 + DAY),
    grown(2, 'Dokkai', 6, [[3, 3], [3, 4], [2, 4], [3, 4], [6, 8]], t0 + 2 * DAY),
    grown(2, 'Goi', 4, [[39, 44], [35, 44], [29, 44], [42, 45]], t0 + 3 * DAY),
    grown(2, 'Kanji', 1, [[66, 84], [57, 65], [68, 80]], t0 + 4 * DAY),
    grown(1, 'Dokkai', 5, [[4, 6], [5, 6]], NOW - 3 * DAY),
    { ...emptyBook(1, 'Goi', NOW), title: '新完全マスター 語彙' },
  ];
  return catalog(stored, NOW);
}

export function fixturePlan(): EcoStudyPlan {
  return {
    v: 1,
    kind: 'plan',
    day: '2026-12-10',
    updatedAt: NOW - 3_600_000,
    minutes: 30,
    apps: {
      jlpt: { minutes: 15, maxItems: 1, maxNew: 0, slot: null, focus: 'Dokkai', note: 'One reading section after dinner.' },
    },
  };
}

/** A small valid PDF with numbered pages, built by hand so the harness needs no file. */
export function samplePdf(pages: number): Blob {
  const objs: string[] = [];
  const kids: number[] = [];
  // 1: catalog, 2: pages, 3: font, then page/content pairs.
  objs[1] = '<< /Type /Catalog /Pages 2 0 R >>';
  objs[3] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>';
  for (let i = 0; i < pages; i++) {
    const pageId = 4 + i * 2;
    const contentId = pageId + 1;
    kids.push(pageId);
    const lines = [`BT /F1 28 Tf 60 760 Td (Page ${i + 1}) Tj ET`];
    for (let k = 0; k < 9; k++) lines.push(`BT /F1 14 Tf 60 ${700 - k * 50} Td (Question ${i * 9 + k + 1}.  ( 1 )  ( 2 )  ( 3 )  ( 4 )) Tj ET`);
    lines.push('0.6 G 40 40 515 762 re S');
    const stream = lines.join('\n');
    objs[pageId] = `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R >> >> /Contents ${contentId} 0 R >>`;
    objs[contentId] = `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`;
  }
  objs[2] = `<< /Type /Pages /Kids [${kids.map((k) => `${k} 0 R`).join(' ')}] /Count ${pages} >>`;
  let out = '%PDF-1.4\n';
  const offsets: number[] = [];
  for (let id = 1; id < objs.length; id++) {
    offsets[id] = out.length;
    out += `${id} 0 obj\n${objs[id]}\nendobj\n`;
  }
  const xref = out.length;
  out += `xref\n0 ${objs.length}\n0000000000 65535 f \n`;
  for (let id = 1; id < objs.length; id++) out += `${String(offsets[id]).padStart(10, '0')} 00000 n \n`;
  out += `trailer\n<< /Size ${objs.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return new Blob([out], { type: 'application/pdf' });
}
