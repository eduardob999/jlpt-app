import { useState } from 'react';
import {
  MODALITY_EN,
  answerRange,
  bookLabel,
  currentOf,
  formatRange,
  isValidScore,
  lastAttempts,
  percent,
  proposeNext,
  questionRange,
  recordPractice,
  sectionOf,
  setRanges,
  suggestedMax,
  type JlptBook,
  type Range,
} from '../domain/book';
import type { SessionDraft } from '../storage/draft';
import { PdfPages } from './PdfPages';
import { RangeField, ScoreChips, Sparkline, formatClock, useNow } from './bits';

export function newDraft(book: JlptBook, now: number): SessionDraft {
  const cur = currentOf(book);
  const ready = questionRange(cur) !== null;
  return {
    bookId: book.id,
    n: book.currentSection,
    step: ready ? 'questions' : 'setup',
    startedAt: ready ? now : null,
    answeredAt: null,
    thisA: null,
    nextQ: null,
    nextA: null,
    score: '',
    max: '',
  };
}

interface Props {
  book: JlptBook;
  draft: SessionDraft;
  onDraft: (d: SessionDraft | null) => void;
  /** Persist a changed book. `finished` is true for the write that records the score. */
  onSave: (book: JlptBook, finished: boolean) => void;
  onExit: (to: 'today' | 'book') => void;
  fixedNow?: number;
}

export function Session({ book, draft, onDraft, onSave, onExit, fixedNow }: Props) {
  const now = useNow(1000, fixedNow);
  const sec = sectionOf(book, draft.n) ?? currentOf(book);
  const q = questionRange(sec);
  const a = answerRange(sec) ?? draft.thisA;
  const set = (patch: Partial<SessionDraft>) => onDraft({ ...draft, ...patch });
  const elapsed = draft.startedAt ? ((draft.answeredAt ?? now) - draft.startedAt) / 1000 : 0;
  const stop = () => {
    if (draft.step === 'result' || window.confirm('Stop this practice? Nothing is saved.')) {
      onDraft(null);
      onExit('today');
    }
  };

  return (
    <section className="screen session" aria-labelledby="session-title">
      <header className="session__head">
        <p className="kicker">
          {MODALITY_EN[book.modality]} · {book.title || 'Workbook'}
        </p>
        <h1 id="session-title" className="title">
          {bookLabel(book)} <span className="title__sec">§{draft.n}</span>
        </h1>
        <ol className="eco-rail steps" aria-label="Steps">
          {(['questions', 'solutions', 'score', 'result'] as const).map((s, i, all) => {
            const at = all.indexOf(draft.step === 'setup' ? 'questions' : draft.step);
            return <i key={s} data-done={i < at ? '' : undefined} data-current={i === at ? '' : undefined} />;
          })}
        </ol>
      </header>

      {draft.step === 'setup' && <Setup book={book} draft={draft} onSave={onSave} set={set} now={now} />}

      {draft.step === 'questions' && q && (
        <>
          <div className="card card--focus">
            <p className="label">Questions</p>
            <p className="big">{formatRange(q)}</p>
            <p className="timer" aria-live="off">
              <span className="num">{formatClock(elapsed)}</span>
            </p>
          </div>
          <PdfPages bookId={book.id} range={q} label="Question pages" />
          <div className="actions">
            <button type="button" className="btn btn--primary" onClick={() => set({ step: 'solutions', answeredAt: now })}>
              Done answering
            </button>
            <button type="button" className="btn btn--quiet" onClick={stop}>
              Stop
            </button>
          </div>
        </>
      )}

      {draft.step === 'solutions' && (
        <Solutions book={book} draft={draft} answer={a} elapsed={elapsed} set={set} stop={stop} />
      )}

      {draft.step === 'score' && (
        <ScoreStep book={book} draft={draft} set={set} onSave={onSave} now={now} stop={stop} />
      )}

      {draft.step === 'result' && <Result book={book} draft={draft} onDraft={onDraft} onExit={onExit} />}
    </section>
  );
}

function Setup({
  book,
  draft,
  onSave,
  set,
  now,
}: {
  book: JlptBook;
  draft: SessionDraft;
  onSave: Props['onSave'];
  set: (p: Partial<SessionDraft>) => void;
  now: number;
}) {
  const cur = sectionOf(book, draft.n);
  const [qr, setQr] = useState<Range | null | 'invalid'>(cur ? questionRange(cur) : null);
  const [ar, setAr] = useState<Range | null | 'invalid'>(cur ? answerRange(cur) : null);
  const ok = qr !== null && qr !== 'invalid' && ar !== 'invalid';
  return (
    <form
      className="card form"
      onSubmit={(e) => {
        e.preventDefault();
        if (!ok) return;
        onSave(setRanges(book, draft.n, qr, ar, now), false);
        set({ step: 'questions', startedAt: now });
      }}
    >
      <p>Pages for section {draft.n} are not set yet. Enter them from the book’s contents.</p>
      <RangeField label="Question pages" value={qr === 'invalid' ? null : qr} onChange={setQr} required />
      <RangeField label="Answer pages (optional)" value={ar === 'invalid' ? null : ar} onChange={setAr} />
      <div className="actions">
        <button type="submit" className="btn btn--primary" disabled={!ok}>
          Start
        </button>
      </div>
    </form>
  );
}

function Solutions({
  book,
  draft,
  answer,
  elapsed,
  set,
  stop,
}: {
  book: JlptBook;
  draft: SessionDraft;
  answer: Range | null;
  elapsed: number;
  set: (p: Partial<SessionDraft>) => void;
  stop: () => void;
}) {
  const proposal = proposeNext(book, draft.n);
  const [thisA, setThisA] = useState<Range | null | 'invalid'>(answer);
  const [nq, setNq] = useState<Range | null | 'invalid'>(draft.nextQ ?? proposal.q);
  const [na, setNa] = useState<Range | null | 'invalid'>(draft.nextA ?? proposal.a);
  const knownAnswer = answerRange(sectionOf(book, draft.n) ?? currentOf(book));
  const shown = knownAnswer ?? (thisA !== 'invalid' ? thisA : null);
  const ok = thisA !== 'invalid' && nq !== 'invalid' && na !== 'invalid';
  return (
    <>
      <div className="card">
        <p className="label">Answers</p>
        {knownAnswer ? (
          <p className="big">{formatRange(knownAnswer)}</p>
        ) : (
          <RangeField label="Answer pages for this section" value={null} onChange={setThisA} />
        )}
        <p className="muted small">Answered in {formatClock(elapsed)}</p>
      </div>
      {shown && <PdfPages bookId={book.id} range={shown} label="Answer pages" />}
      <form
        className="card form"
        onSubmit={(e) => {
          e.preventDefault();
          if (!ok) return;
          set({
            step: 'score',
            thisA: knownAnswer ? null : (thisA as Range | null),
            nextQ: nq as Range | null,
            nextA: na as Range | null,
          });
        }}
      >
        <p className="label">Section {draft.n + 1}, for next time</p>
        <RangeField label="Question pages" value={nq === 'invalid' ? null : nq} onChange={setNq} />
        <RangeField label="Answer pages" value={na === 'invalid' ? null : na} onChange={setNa} />
        <p className="muted small">Check these against the book and correct them if they differ.</p>
        <div className="actions">
          <button type="submit" className="btn btn--primary" disabled={!ok}>
            Enter score
          </button>
          <button type="button" className="btn btn--quiet" onClick={stop}>
            Stop
          </button>
        </div>
      </form>
    </>
  );
}

function ScoreStep({
  book,
  draft,
  set,
  onSave,
  now,
  stop,
}: {
  book: JlptBook;
  draft: SessionDraft;
  set: (p: Partial<SessionDraft>) => void;
  onSave: Props['onSave'];
  now: number;
  stop: () => void;
}) {
  const maxDefault = draft.max || String(suggestedMax(book) ?? '');
  const [score, setScore] = useState(draft.score);
  const [max, setMax] = useState(maxDefault);
  const s = Number(score);
  const m = Number(max);
  const valid = score.trim() !== '' && max.trim() !== '' && isValidScore(s, m);
  const pct = valid ? percent({ score: s, max: m }) : null;
  return (
    <form
      className="card form"
      onSubmit={(e) => {
        e.preventDefault();
        if (!valid) return;
        let b = book;
        // The section being scored is the book's current one unless it moved meanwhile on another device.
        if (b.currentSection !== draft.n) b = { ...b, currentSection: draft.n };
        if (draft.thisA) {
          const cur = sectionOf(b, draft.n) ?? currentOf(b);
          b = setRanges(b, draft.n, questionRange(cur), draft.thisA, now);
        }
        const secs = draft.startedAt && draft.answeredAt ? Math.round((draft.answeredAt - draft.startedAt) / 1000) : null;
        const r = recordPractice(b, { score: s, max: m, secs, next: { q: draft.nextQ, a: draft.nextA } }, now);
        onSave(r.book, true);
        set({ step: 'result', score, max });
      }}
    >
      <p className="label">Score for section {draft.n}</p>
      <div className="score">
        <label>
          <span className="sr">Correct</span>
          <input inputMode="numeric" pattern="[0-9]*" placeholder="0" value={score} onChange={(e) => setScore(e.target.value)} autoFocus />
        </label>
        <span className="score__of" aria-hidden="true">
          /
        </span>
        <label>
          <span className="sr">Out of</span>
          <input inputMode="numeric" pattern="[0-9]*" placeholder="max" value={max} onChange={(e) => setMax(e.target.value)} />
        </label>
        <output className={pct === null ? 'score__pct' : pct >= 75 ? 'score__pct ok' : 'score__pct low'}>
          {pct === null ? '–' : `${pct}%`}
        </output>
      </div>
      <p className="muted small">75% or more moves on to section {draft.n + 1}.</p>
      <div className="actions">
        <button type="submit" className="btn btn--primary" disabled={!valid}>
          Save
        </button>
        <button type="button" className="btn btn--quiet" onClick={stop}>
          Stop
        </button>
      </div>
    </form>
  );
}

function Result({
  book,
  draft,
  onDraft,
  onExit,
}: {
  book: JlptBook;
  draft: SessionDraft;
  onDraft: (d: SessionDraft | null) => void;
  onExit: Props['onExit'];
}) {
  const sec = sectionOf(book, draft.n);
  const last = sec?.attempts[sec.attempts.length - 1];
  const pct = last ? percent(last) : null;
  const ok = pct !== null && pct >= 75;
  const recent = lastAttempts(book, 5);
  const close = (to: 'today' | 'book') => {
    onDraft(null);
    onExit(to);
  };
  return (
    <>
      <div className={ok ? 'card result result--ok' : 'card result result--low'}>
        <p className="big num">{pct === null ? '–' : `${pct}%`}</p>
        <p className="result__line">
          {last ? `${last.score} of ${last.max}. ` : ''}
          {ok ? `Next time: section ${draft.n + 1}.` : `Below 75%. Section ${draft.n} comes again next time.`}
        </p>
      </div>
      <div className="card history-line">
        <p className="label">{bookLabel(book)}, last {recent.length}</p>
        <div className="row">
          <Sparkline attempts={recent} width={120} height={32} />
          <ScoreChips attempts={recent} />
        </div>
      </div>
      <div className="actions">
        <button type="button" className="btn btn--primary" onClick={() => close('today')}>
          Back to Today
        </button>
        <button type="button" className="btn btn--quiet" onClick={() => close('book')}>
          Book history
        </button>
      </div>
    </>
  );
}
