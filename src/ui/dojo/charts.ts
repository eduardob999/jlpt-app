/**
 * The Stats view's charts as markup strings, for the engine. One hue for
 * magnitude (the brand, light to dark), values in text beside every mark, and
 * a table behind the heatmap. Numbers come from domain/dojoStats.ts.
 */
import { groupName } from '../../domain/groupName';
import type { ClusterMastery, HeatCell } from '../../domain/dojoStats';

const esc = (s: unknown): string =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export function tiles(rows: [string, string | number][]): string {
  return `<dl class="tiles">${rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;
}

const fmt = (day: string, o: Intl.DateTimeFormatOptions): string =>
  new Date(`${day}T00:00:00Z`).toLocaleDateString('en-GB', { ...o, timeZone: 'UTC' });
const cellText = (c: HeatCell): string =>
  `${fmt(c.day, { weekday: 'short', day: 'numeric', month: 'short' })}: ${c.n ? `${c.n} answered${c.right === null ? '' : `, ${c.right} right`}` : 'no answers'}`;

/** Answer days, a column per week, Monday at the top. */
export function heatmap(weeks: (HeatCell | null)[][]): string {
  const S = 16;
  const G = 3;
  const L = 26;
  const T = 16;
  const W = L + weeks.length * (S + G) - G;
  const H = T + 7 * (S + G) - G;
  const cells: string[] = [];
  const months: string[] = [];
  let shown = '';
  let lastX = -99;
  weeks.forEach((w, i) => {
    const x = L + i * (S + G);
    const first = w[0];
    if (first) {
      const m = first.day.slice(0, 7);
      if (m !== shown && x - lastX > 30 && x < W - 18) {
        months.push(`<text x="${x}" y="11">${fmt(first.day, { month: 'short' })}</text>`);
        lastX = x;
      }
      shown = m;
    }
    w.forEach((c, d) => {
      if (c) cells.push(`<rect class="h${c.step}" x="${x}" y="${T + d * (S + G)}" width="${S}" height="${S}" rx="3" data-t="${esc(cellText(c))}"/>`);
    });
  });
  const days = weeks.flat().filter((c): c is HeatCell => !!c && c.n > 0);
  const total = days.reduce((a, c) => a + c.n, 0);
  const label = `Answers per day over ${weeks.length} weeks: ${total} answers on ${days.length} days.`;
  const wd = [0, 2, 4].map((d) => `<text x="0" y="${T + d * (S + G) + 12}">${['Mon', '', 'Wed', '', 'Fri'][d]}</text>`).join('');
  return `<svg class="heat" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">${months.join('')}${wd}${cells.join('')}</svg>
  <div class="heatfoot"><span id="heatout" class="small" role="status">${total} answers on ${days.length} day${days.length === 1 ? '' : 's'}</span><span class="hkey" aria-hidden="true">Fewer ${[0, 1, 2, 3, 4].map((n) => `<i class="h${n}"></i>`).join('')} More</span></div>
  ${days.length ? `<details class="more"><summary>Show as a table</summary><table><thead><tr><th>Day</th><th>Answered</th><th>Right</th></tr></thead><tbody>${[...days].reverse().map((c) => `<tr><td>${fmt(c.day, { weekday: 'short', day: 'numeric', month: 'short' })}</td><td class="num">${c.n}</td><td class="num">${c.right ?? '–'}</td></tr>`).join('')}</tbody></table></details>` : ''}`;
}

/** Horizontal bars on a 0 to 100% track; the value and its base are text. */
export function bars(rows: { label: string; value: number; text: string; note: string }[], unit: string): string {
  return `<div class="bars">${rows
    .map(
      (r) =>
        `<div class="barrow"><span class="bl">${esc(r.label)}</span><span class="bv"><b>${esc(r.text)}</b>${r.note ? ` <span class="mute">of ${esc(r.note)}${unit ? ` ${unit}` : ''}</span>` : ''}</span><svg class="hbar" viewBox="0 0 100 8" preserveAspectRatio="none" aria-hidden="true"><rect class="tr" width="100" height="8"/><rect class="fi" width="${Math.max(0.8, 100 * r.value).toFixed(1)}" height="8"/></svg></div>`,
    )
    .join('')}</div>`;
}

/** One stacked bar: mastered, learning, not answered. */
function masteryBar(m: ClusterMastery): string {
  const a = (100 * m.mastered) / m.total;
  const b = (100 * m.learning) / m.total;
  return `<svg class="hbar" viewBox="0 0 100 8" preserveAspectRatio="none" role="img" aria-label="${m.mastered} mastered, ${m.learning} learning, ${m.total - m.mastered - m.learning} not answered"><rect class="tr" width="100" height="8"/>${m.learning ? `<rect class="le" x="${a.toFixed(1)}" width="${b.toFixed(1)}" height="8"/>` : ''}${m.mastered ? `<rect class="fi" width="${a.toFixed(1)}" height="8"/>` : ''}${m.mastered && m.learning ? `<rect class="gap" x="${(a - 0.4).toFixed(1)}" width="0.8" height="8"/>` : ''}</svg>`;
}
const LEGEND =
  '<span class="mkey"><i class="fi"></i>Mastered</span> <span class="mkey"><i class="le"></i>Learning</span> <span class="mkey"><i class="tr"></i>Not answered</span>';

function rows(ms: ClusterMastery[]): string {
  const row = (m: ClusterMastery): string =>
    `<button type="button" class="barrow" data-cluster="${esc(m.cluster)}"><span class="bl">${esc(groupName(m.cluster))}</span><span class="bv"><b>${m.mastered}</b> <span class="mute">of ${m.total}${m.learning ? ` · ${m.learning} learning` : ''}</span></span>${masteryBar(m)}</button>`;
  const more = ms.slice(8);
  return `<p class="small mkeys">${LEGEND}</p><div class="bars">${ms.slice(0, 8).map(row).join('')}</div>${more.length ? `<details class="more"><summary>${more.length} more</summary><div class="bars">${more.map(row).join('')}</div></details>` : ''}`;
}
export const masteryRows = Object.assign(rows, { bar: masteryBar, legend: LEGEND });
