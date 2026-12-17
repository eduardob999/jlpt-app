import { DojoScreen } from '../ui/dojo/DojoScreen';
import { useEffect, useState } from 'react';
import { SignInScreen } from '../App';
import { proposeNext, recordPractice, type JlptBook } from '../domain/book';
import { tokyoDay, type EcoStudyPlan } from '../eco/contract';
import { setDojoPlan } from '../storage/dojo';
import type { SessionDraft, Step } from '../storage/draft';
import { putPdf } from '../storage/pdfs';
import { Book } from '../ui/Book';
import { Books } from '../ui/Books';
import { Session, newDraft } from '../ui/Session';
import { Shell } from '../ui/Shell';
import { Today } from '../ui/Today';
import { NOW, fixtureBooks, fixturePlan, samplePdf } from './fixtures';

/**
 * Renders each screen from fixtures, signed out, for `npm run ui`.
 * Routes: #/preview/<name>, names listed in SCREENS. Dev builds only.
 */
export const SCREENS = [
  'signin',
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
] as const;

function draftAt(book: JlptBook, step: Step, extra: Partial<SessionDraft> = {}): SessionDraft {
  const d = newDraft(book, NOW - 14 * 60_000 - 32_000);
  return { ...d, step, answeredAt: step === 'questions' ? null : NOW - 60_000, ...extra };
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
