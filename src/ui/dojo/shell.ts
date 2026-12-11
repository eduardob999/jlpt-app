/**
 * The Dojo's static markup: header, filter strip, main column, overlay, and the
 * credits block on its Data view.
 */
export { dojoView, isDojoHash } from '../route';

export function SKELETON(nexoHref: string | null): string {
  const back = nexoHref
    ? `<a class="back" href="${nexoHref}" aria-label="Back to Nexo"><span aria-hidden="true">←</span> Nexo</a>`
    : '';
  return `<header>
  <div class="top">
    ${back}<h1>JLPT Dojo<span class="jp">文法道場</span></h1>
    <span class="grow"></span>
    <span class="pill" id="today"></span>
  </div>
  <nav id="nav"></nav>
</header>
<div class="bar"><div>
  <label>Level <select id="cap"><option value="5">Up to N5</option><option value="4">Up to N4</option><option value="3">Up to N3</option><option value="2" selected>Up to N2</option><option value="1">Up to N1</option></select></label>
  <label><input type="checkbox" id="only"> Only this level</label>
  <label><input type="checkbox" id="miss"> Misses only</label>
  <span class="mute" id="poolinfo"></span>
</div></div>
<main id="main"><div class="empty">Loading…</div></main>
<div class="ov" id="ov" hidden><div class="sheet" role="dialog" aria-modal="true"><button class="x" id="ovx" aria-label="Close">×</button><div id="ovb"></div></div></div>`;
}

export const CREDITS = `<div class="panel credits" style="margin-top:16px"><h3>Data and credits</h3>
<p>The grammar dataset was written for this app and is shared under <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.
Its N5 to N2 pattern coverage was cross-checked against <a href="https://github.com/evanclan/OpenJLPT">OpenJLPT</a> (CC BY-SA 4.0) and the JLPT Sensei grammar lists; no text was copied from either.
Other open lists it names are in Tables, Data sources, with their licences.</p>
<p><b>N1 content is partly reviewed.</b> The N1 rows were generated for this app. A second reader has checked the N1 error hunt, star ordering, confusable groups and how-to-tell-apart rows. The N1 grammar patterns, homophones, look-alike kanji and affixes are not yet checked: treat an answer there that looks wrong as possibly wrong.</p></div>`;
