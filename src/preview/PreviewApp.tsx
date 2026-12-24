import { DojoScreen } from '../ui/dojo/DojoScreen';
import { useEffect, useState } from 'react';
import { NotConfigured, SignInScreen } from '../App';
import { proposeNext, recordPractice, type JlptBook } from '../domain/book';
import { tokyoDay, type EcoStudyPlan } from '../eco/contract';
import { buildDataset } from '../domain/dojo';
import { saveDojoState, setDojoPlan } from '../storage/dojo';
import type { SessionDraft, Step } from '../storage/draft';
import { putPdf } from '../storage/pdfs';
import { Book } from '../ui/Book';
import { Books } from '../ui/Books';
import { Session, newDraft } from '../ui/Session';
import { Shell } from '../ui/Shell';
import { UpdateBar } from '../ui/UpdateBar';
import { Today } from '../ui/Today';
import { NOW, fixtureBooks, fixtureDojo, fixturePlan, samplePdf } from './fixtures';

/**
 * Renders each screen from fixtures, signed out, for `npm run ui`.
 * Routes: #/preview/<name>, names listed in SCREENS. Dev builds only.
 */
export const SCREENS = [
  'signin',
  'workbooks-off',
  'update',
  'today',
  'today-plan',
  'setup',
  'questions',
  'questions-pdf',
  'solutions',
  'score',
  'result-pass',
  'result-repeat',
  'books',
  'book',
  'dojo-mix',
  'dojo-mix-in',
  'dojo-duel',
  'dojo-star',
  'dojo-sort',
  'dojo-vocab',
  'dojo-map',
  'dojo-data',
  'dojo-connect',
  'dojo-sieve',
  'dojo-ladder',
  'dojo-errors',
  'dojo-exam',
  'dojo-diff',
  'dojo-rules',
  'dojo-tables',
  'dojo-panic',
  'dojo-weak',
  'dojo-today',
  'dojo-next',
  'dojo-stats',
  'dojo-start',
  'dojo-right',
  'dojo-wrong',
  'dojo-star-done',
  'dojo-views',
  'dojo-filter',
  'dojo-map-filter',
  'dojo-card',
] as const;

function draftAt(book: JlptBook, step: Step, extra: Partial<SessionDraft> = {}): SessionDraft {
  const d = newDraft(book, NOW - 14 * 60_000 - 32_000);
  return { ...d, step, answeredAt: step === 'questions' ? null : NOW - 60_000, ...extra };
}

/** Screens that need more than their first render: the view, and what is tapped to get there. */
const SCRIPTED: Record<string, { view: string; run: (tap: (sel: string) => Promise<boolean>) => Promise<void> }> = {
  'dojo-start': { view: 'today', run: async () => {} },
  'dojo-next': { view: 'today', run: async () => {} },
  'dojo-right': { view: 'duel', run: (tap) => answerUntil(tap, true) },
  'dojo-wrong': { view: 'duel', run: (tap) => answerUntil(tap, false) },
  'dojo-star-done': {
    view: 'star',
    run: async (tap) => {
      for (let i = 0; i < 4; i++) await tap('[data-ch]:not(:disabled)');
      await tap('#chk');
    },
  },
  'dojo-views': { view: 'mix', run: async (tap) => void (await tap('#vbtn')) },
  'dojo-filter': { view: 'mix', run: async (tap) => void (await tap('#fbtn')) },
  'dojo-map-filter': { view: 'map', run: async (tap) => void (await tap('#fbtn')) },
  'dojo-card': { view: 'today', run: async (tap) => void (await tap('.mrow[data-open]')) },
};

async function answerUntil(tap: (sel: string) => Promise<boolean>, right: boolean): Promise<void> {
  for (let i = 0; i < 30; i++) {
    await tap('.opt');
    if (!document.querySelector('.opt.bad') === right) return;
    await tap('#nxt');
  }
}

/** A Dojo view over invented progress, tapped into the state the name asks for. */
function DojoPreview({ name }: { name: string }) {
  const script = SCRIPTED[name];
  const [ready, setReady] = useState(false);
  useEffect(() => {
    document.documentElement.dataset.previewBusy = '1';
    // The same questions every time, so two renders can be compared.
    let seed = 7;
    Math.random = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
    void import('../data/dojo-dataset.md?raw').then(({ default: text }) => {
      const ps = buildDataset(text).patterns.filter((p) => p.level !== 'N1' && p.full);
      if (name === 'dojo-next') setDojoPlan({ ...fixturePlan(), day: tokyoDay(Date.now()), apps: { ...fixturePlan().apps, kanjiba: { minutes: 15, maxItems: 90, maxNew: 0, slot: null, focus: null, note: '' } } });
      saveDojoState(fixtureDojo(ps, name === 'dojo-start' ? 0 : name === 'dojo-weak' ? 21 : 45));
      setReady(true);
    });
  }, [name]);
  useEffect(() => {
    if (!ready) return;
    const tap = async (sel: string) => {
      for (let i = 0; i < 60; i++) {
        const el = document.querySelector<HTMLElement>(sel);
        if (el) {
          el.click();
          await new Promise((r) => setTimeout(r, 20));
          return true;
        }
        await new Promise((r) => setTimeout(r, 50));
      }
      return false;
    };
    void (script?.run(tap) ?? Promise.resolve()).then(() => delete document.documentElement.dataset.previewBusy);
  }, [ready, script]);
  return ready ? <DojoScreen view={script?.view ?? name.slice(5)} account="in" /> : null;
}

export function PreviewApp() {
  const name = window.location.hash.replace('#/preview/', '');
  const [books, setBooks] = useState(fixtureBooks);
  const [ready, setReady] = useState(name !== 'questions-pdf');
  const plan: EcoStudyPlan | null = name === 'today-plan' ? fixturePlan() : null;
  const find = (id: string) => books.find((b) => b.id === id)!;
  const save = (b: JlptBook) => setBooks((all) => all.map((x) => (x.id === b.id ? b : x)));

  const n2goi = find('n2-goi');
  const n1dok = find('n1-dokkai');
  const n1goi = find('n1-goi');

  // Signed in, Nexo's plan for today reaches the Dojo through storage/dojoEco.ts.
  useEffect(() => {
    if (name === 'dojo-mix-in') setDojoPlan({ ...fixturePlan(), day: tokyoDay(Date.now()) });
  }, [name]);

  useEffect(() => {
    if (name === 'questions-pdf') void putPdf('n1-dokkai', new File([samplePdf(60)], 'sample.pdf'), NOW).then(() => setReady(true));
  }, [name]);

  const [draft, setDraft] = useState<SessionDraft | null>(() => {
    switch (name) {
      case 'setup':
        return draftAt(n1goi, 'setup');
      case 'questions':
      case 'questions-pdf':
        return draftAt(n1dok, 'questions');
      case 'solutions':
        return draftAt(n2goi, 'solutions');
      case 'score':
        return draftAt(n2goi, 'score', { score: '', max: '' });
      default:
        return null;
    }
  });

  // The result screens record a real attempt through the domain, then show it.
  useEffect(() => {
    if (name !== 'result-pass' && name !== 'result-repeat') return;
    void Promise.resolve().then(() => {
      const b = find('n2-goi');
      const r = recordPractice(
        b,
        { score: name === 'result-pass' ? 38 : 29, max: 44, secs: 840, next: proposeNext(b, b.currentSection) },
        NOW,
      );
      save(r.book);
      setDraft({ ...draftAt(b, 'result') });
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [name]);

  if (!ready) return null;
  if (name === 'signin') return <SignInScreen onSignIn={() => {}} error={null} />;
  if (name === 'dojo-mix') return <DojoScreen view="mix" account="out" onSignIn={() => Promise.resolve()} />;
  if (name === 'dojo-mix-in') return <DojoScreen view="mix" account="in" />;
  if (name === 'update')
    return (
      <>
        <NotConfigured tab="workbooks" />
        <UpdateBar preview />
      </>
    );
  if (name === 'workbooks-off') return <NotConfigured tab="workbooks" />;
  if (name in SCRIPTED || ['dojo-weak', 'dojo-today', 'dojo-stats', 'dojo-map', 'dojo-panic'].includes(name)) return <DojoPreview name={name} />;
  if (name.startsWith('dojo-')) return <DojoScreen view={name.slice(5)} />;

  const route = name.startsWith('book') ? (name === 'books' ? 'books' : 'book') : name.startsWith('today') ? 'today' : 'session';
  let body;
  if (name === 'today' || name === 'today-plan') {
    body = <Today books={books} plan={plan} draft={null} now={NOW} onStart={() => {}} onResume={() => {}} />;
  } else if (name === 'books') {
    body = <Books books={books} pdfIds={new Set(['n1-dokkai'])} onToggleLevel={() => {}} />;
  } else if (name === 'book') {
    body = (
      <Book book={find('n2-bunpou')} pdf={{ name: 'N2-Bunpou.pdf', size: 48_211_000 }} now={NOW} onSave={save} onStart={() => {}} onAttach={() => {}} onDetach={() => {}} />
    );
  } else if (draft) {
    body = <Session book={find(draft.bookId)} draft={draft} onDraft={(d) => d && setDraft(d)} onSave={save} onExit={() => {}} fixedNow={NOW} />;
  } else body = <p>Unknown preview: {name}</p>;

  return (
    <Shell route={route} sync="ok" user={{ name: 'Preview' }} onSignOut={() => {}}>
      {body}
    </Shell>
  );
}
