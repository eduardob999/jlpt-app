import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { User } from 'firebase/auth';
import { SignInAbortedError, completeRedirectSignIn, describeAuthError, signInWithGoogle, signOutUser, watchAuthState } from './auth';
import { isFirebaseConfigured } from './firebase';
import { catalog, type JlptBook, type Level } from './domain/book';
import type { EcoStudyPlan } from './eco/contract';
import { saveBook, watchBooks, watchPlan } from './storage/books';
import { setDojoPlan } from './storage/dojo';
import { loadDraft, saveDraft, type SessionDraft } from './storage/draft';
import { maybeWriteEco } from './storage/eco';
import { deletePdf, getPdf, listPdfIds, putPdf, type StoredPdf } from './storage/pdfs';
import { Frame, type Tab } from './ui/Frame';
import { Shell, type SyncState } from './ui/Shell';
import { Today } from './ui/Today';
import { Books } from './ui/Books';
import { Book } from './ui/Book';
import { Session, newDraft } from './ui/Session';
import { useNow } from './ui/bits';
import { useRoute, go } from './ui/route';
import { useScreenMove } from './ui/screenMove';
import { DojoScreen } from './ui/dojo/DojoScreen';

export function App() {
  const route = useRoute();
  useScreenMove(route.name === 'book' ? `books.${route.id}` : route.name === 'session' ? 'today.session' : route.name);
  const [user, setUser] = useState<User | null | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    void completeRedirectSignIn();
    return watchAuthState(setUser);
  }, []);

  // The Dojo needs no account: its data ships with the app and progress lives on the
  // device; signed in, it also merges with the account (storage/dojoSync.ts).
  if (route.name === 'dojo') {
    const account = !isFirebaseConfigured || user === null ? 'out' : user === undefined ? 'loading' : 'in';
    return <DojoScreen uid={isFirebaseConfigured ? user?.uid ?? null : null} account={account} {...(isFirebaseConfigured ? { onSignIn: dojoSignIn } : {})} />;
  }
  const tab: Tab = route.name === 'books' || route.name === 'book' ? 'books' : 'workbooks';
  if (!isFirebaseConfigured) return <NotConfigured tab={tab} />;
  if (user === undefined) {
    return (
      <Frame tab={tab}>
        <main className="gate" aria-busy="true" />
      </Frame>
    );
  }
  if (user === null) {
    return (
      <SignInScreen
        tab={tab}
        error={error}
        onSignIn={() => {
          setError(null);
          signInWithGoogle().catch((e: unknown) => setError(describeAuthError(e)));
        }}
      />
    );
  }
  return <SignedIn user={user} />;
}

/** Sign-in from the Dojo's today strip: stays on the Dojo; a cancelled popup is not an error. */
async function dojoSignIn(): Promise<void> {
  try {
    await signInWithGoogle();
  } catch (e) {
    if (e instanceof SignInAbortedError) return;
    throw new Error(describeAuthError(e));
  }
}

function SignedIn({ user }: { user: User }) {
  const route = useRoute();
  const now = useNow(30_000);
  const [stored, setStored] = useState<JlptBook[]>([]);
  const [loaded, setLoaded] = useState<'no' | 'cache' | 'server'>('no');
  const [pending, setPending] = useState(false);
  const [online, setOnline] = useState(() => navigator.onLine);
  const [plan, setPlan] = useState<EcoStudyPlan | null>(null);
  const [draft, setDraftState] = useState<SessionDraft | null>(() => loadDraft());
  const [pdfIds, setPdfIds] = useState<Set<string>>(new Set());
  const [syncError, setSyncError] = useState(false);

  useEffect(
    () =>
      watchBooks(
        user.uid,
        (b, fromCache, hasPending) => {
          setStored(b);
          setPending(hasPending);
          setLoaded((l) => (fromCache ? (l === 'server' ? l : 'cache') : 'server'));
        },
        () => setSyncError(true),
      ),
    [user.uid],
  );
  useEffect(
    () =>
      watchPlan(user.uid, (p) => {
        setPlan(p);
        setDojoPlan(p); // the header's Dojo count uses the same target here
      }),
    [user.uid],
  );
  useEffect(() => {
    void listPdfIds().then((ids) => setPdfIds(new Set(ids)));
    const on = () => setOnline(navigator.onLine);
    window.addEventListener('online', on);
    window.addEventListener('offline', on);
    return () => {
      window.removeEventListener('online', on);
      window.removeEventListener('offline', on);
    };
  }, []);

  const books = useMemo(() => catalog(stored, now), [stored, now]);
  const latest = useRef({ books, plan });
  latest.current = { books, plan };

  // Nexo summary: first render with real data, and when the page is hidden (CONTRACT 3.4).
  const opened = useRef(false);
  useEffect(() => {
    if (opened.current || loaded === 'no') return;
    if (loaded === 'cache' && stored.length === 0) return; // a cold cache would publish nothing studied
    opened.current = true;
    const t = window.setTimeout(() => maybeWriteEco(user.uid, 'open', latest.current.plan), 3000);
    return () => window.clearTimeout(t);
  }, [loaded, stored.length, user.uid]);
  useEffect(() => {
    const onHide = () => {
      if (document.visibilityState === 'hidden' && opened.current) {
        maybeWriteEco(user.uid, 'hidden', latest.current.plan);
      }
    };
    document.addEventListener('visibilitychange', onHide);
    return () => document.removeEventListener('visibilitychange', onHide);
  }, [user.uid]);

  const setDraft = useCallback((d: SessionDraft | null) => {
    setDraftState(d);
    saveDraft(d);
  }, []);

  const save = useCallback(
    (book: JlptBook, finished = false) => {
      void saveBook(user.uid, book).catch((e: unknown) => {
        console.warn('[books] write failed', e);
        setSyncError(true);
      });
      // The summary counts Dojo answers only; this refreshes it (a new day, say) and writes only if it changed.
      if (finished) maybeWriteEco(user.uid, 'round-end', latest.current.plan);
    },
    [user.uid],
  );

  const start = useCallback(
    (book: JlptBook) => {
      if (!draft || draft.bookId !== book.id || draft.step === 'result') setDraft(newDraft(book, Date.now()));
      go('#/session');
    },
    [draft, setDraft],
  );

  const toggleLevel = (level: Level, active: boolean) => {
    for (const b of books) if (b.level === level && b.active !== active) save({ ...b, active, updatedAt: Date.now() });
  };

  const sync: SyncState = syncError ? 'error' : !online ? 'offline' : pending ? 'pending' : 'ok';

  let body: ReactNode;
  if (route.name === 'books') {
    body = <Books books={books} pdfIds={pdfIds} onToggleLevel={toggleLevel} />;
  } else if (route.name === 'book') {
    const book = books.find((b) => b.id === route.id);
    body = book ? (
      <BookContainer
        book={book}
        hasPdf={pdfIds.has(book.id)}
        now={now}
        onSave={(b) => save(b)}
        onStart={start}
        onPdfChange={() => void listPdfIds().then((ids) => setPdfIds(new Set(ids)))}
      />
    ) : (
      <NotFound />
    );
  } else if (route.name === 'session') {
    const book = draft ? books.find((b) => b.id === draft.bookId) : undefined;
    body =
      draft && book ? (
        <Session
          book={book}
          draft={draft}
          onDraft={setDraft}
          onSave={save}
          onExit={(to) => go(to === 'book' ? `#/book/${book.id}` : '#/workbooks')}
        />
      ) : (
        <NotFound />
      );
  } else {
    body = (
      <Today books={books} plan={plan} draft={draft} now={now} onStart={start} onResume={() => go('#/session')} />
    );
  }

  return (
    <Shell route={route.name} sync={sync} user={{ name: user.displayName ?? user.email ?? 'Signed in' }} onSignOut={() => void signOutUser()}>
      {loaded === 'no' ? <p className="muted">Loading…</p> : body}
    </Shell>
  );
}

function BookContainer({
  book,
  hasPdf,
  now,
  onSave,
  onStart,
  onPdfChange,
}: {
  book: JlptBook;
  hasPdf: boolean;
  now: number;
  onSave: (b: JlptBook) => void;
  onStart: (b: JlptBook) => void;
  onPdfChange: () => void;
}) {
  const [pdf, setPdf] = useState<StoredPdf | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  useEffect(() => {
    let alive = true;
    void getPdf(book.id).then((p) => alive && setPdf(p));
    return () => {
      alive = false;
    };
  }, [book.id, hasPdf]);
  return (
    <>
      <Book
        book={book}
        pdf={pdf}
        now={now}
        onSave={onSave}
        onStart={onStart}
        onAttach={(file) => {
          setMsg(null);
          putPdf(book.id, file)
            .then(onPdfChange)
            .catch(() => setMsg('The PDF could not be stored on this device. It may be too large for the browser’s storage.'));
        }}
        onDetach={() => void deletePdf(book.id).then(onPdfChange)}
      />
      {msg && <p className="warn small">{msg}</p>}
    </>
  );
}

function NotFound() {
  return (
    <section className="screen">
      <p>Nothing here.</p>
      <a className="btn" href="#/workbooks">
        Workbooks
      </a>
    </section>
  );
}

export function NotConfigured({ tab }: { tab: Tab }) {
  return (
    <Frame tab={tab}>
      <main className="gate">
        <div className="gate__card">
          <h1 className="title">Sign-in is not set up yet</h1>
          <p className="lede">Workbooks and Books are kept in your account, and this build has no Firebase key. The Dojo works without it.</p>
          <a className="btn btn--primary btn--wide" href="#/today">
            Practise in the Dojo
          </a>
        </div>
      </main>
    </Frame>
  );
}

export function SignInScreen({ onSignIn, error, tab = 'workbooks' }: { onSignIn: () => void; error: string | null; tab?: Tab }) {
  return (
    <Frame tab={tab}>
      <main className="gate">
        <div className="gate__card">
          <h1 className="title">Workbook practice</h1>
          <p className="lede">One section at a time, N5 to N1. Sign in to keep your books in sync.</p>
          <button type="button" className="btn btn--primary btn--wide" onClick={onSignIn}>
            Sign in with Google
          </button>
          {error && <p className="warn small">{error}</p>}
          <p className="muted small">The Dojo works without an account.</p>
        </div>
      </main>
    </Frame>
  );
}
