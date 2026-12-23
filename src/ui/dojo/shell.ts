/**
 * The Dojo's static markup: the drill and filter buttons, main column, sheets,
 * and the credits block on its Data view. The app header and the tabs are
 * React's (ui/Frame.tsx).
 */
export { dojoArg, dojoView, isDojoHash } from '../route';

const CHEV = '<svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const sheet = (id: string, label: string): string =>
  `<dialog class="eco-sheet" id="${id}" aria-label="${label}"><div class="eco-sheet__grab" aria-hidden="true"></div><button class="x" data-close aria-label="Close">×</button><div class="body"></div></dialog>`;

export const SKELETON = `<div class="tools"><div>
  <button type="button" class="tool tool--v" id="vbtn" aria-haspopup="dialog"><span id="vname">Mix</span>${CHEV}</button>
  <button type="button" class="tool" id="fbtn" aria-haspopup="dialog" aria-label="Filter"><span id="fsum"></span>${CHEV}</button>
</div></div>
<div class="dmain" id="main"><div class="empty">Loading…</div></div>
<div id="tslot" hidden></div>
${sheet('views', 'Dojo views')}
${sheet('filter', 'Filter')}
<dialog class="eco-sheet" id="ov" aria-label="Pattern"><div class="eco-sheet__grab" aria-hidden="true"></div><button class="x" id="ovx" data-close aria-label="Close">×</button><div class="body" id="ovb"></div></dialog>`;

/** The sheet behind the view button, in three groups. */
const GROUPS: [string, [string, string][]][] = [
  [
    'Practise',
    [
      ['mix', 'Every drill, shuffled'],
      ['weak', 'Your most missed'],
      ['duel', 'Pick the one that fits'],
      ['sieve', 'Name it by its rules'],
      ['connect', 'What comes before'],
      ['sort', 'Group by meaning'],
      ['ladder', 'Casual to formal'],
      ['errors', 'Find the mistake'],
      ['star', '並べ替え sentences'],
      ['vocab', 'Kanji, affixes, 敬語'],
      ['exam', '20 questions, timed'],
    ],
  ],
  [
    'Look up',
    [
      ['map', 'Every pattern'],
      ['diff', 'Side by side'],
      ['rules', 'Quick eliminations'],
      ['tables', 'Reference lists'],
    ],
  ],
  [
    'Progress',
    [
      ['today', 'Right, missed, streak'],
      ['stats', 'Accuracy, mastery'],
      ['panic', 'One page to print'],
      ['data', 'Load, import, reset'],
    ],
  ],
];

/** Views that ask questions: they share the filter, the account line and the narrow column. */
export const DRILLS: string[] = [...GROUPS[0]![1].map(([k]) => k), 'again'];

export function viewSheet(names: Record<string, string>): string {
  return GROUPS.map(
    ([title, views]) =>
      `<h3>${title}</h3><div class="vgrid">${views
        .map(([k, d]) => `<a class="vtile" href="#/d/${k}" data-r="${k}"><b>${names[k]}</b><span>${d}</span></a>`)
        .join('')}</div>`,
  ).join('');
}

export const CREDITS = `<div class="panel credits" style="margin-top:16px"><h3>Data and credits</h3>
<p>The grammar dataset was written for this app and is shared under <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.
Its N5 to N2 pattern coverage was cross-checked against <a href="https://github.com/evanclan/OpenJLPT">OpenJLPT</a> (CC BY-SA 4.0) and the JLPT Sensei grammar lists; no text was copied from either.
Other open lists it names are in Tables, Data sources, with their licences.</p>
<p><b>N1 content is reviewed.</b> The N1 rows were generated for this app. A second reader checked every N1 section on 2026-12-11: error hunt, star ordering, confusable groups, how-to-tell-apart, grammar patterns, homophones, look-alike kanji and affixes.</p></div>`;
