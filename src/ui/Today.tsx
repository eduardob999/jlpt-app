import {
  MODALITY_EN,
  answerRange,
  bookLabel,
  currentOf,
  formatRange,
  lastAttempts,
  questionRange,
  type JlptBook,
} from '../domain/book';
import { todayPlan } from '../domain/today';
import type { EcoStudyPlan } from '../eco/contract';
import type { SessionDraft } from '../storage/draft';
import { ScoreChips, Sparkline } from './bits';

interface Props {
  books: JlptBook[];
  plan: EcoStudyPlan | null;
  draft: SessionDraft | null;
  now: number;
  onStart: (book: JlptBook) => void;
  onResume: () => void;
}

export function Today({ books, plan, draft, now, onStart, onResume }: Props) {
  const t = todayPlan(books, plan, now);
  const draftBook = draft ? books.find((b) => b.id === draft.bookId) : undefined;
  const met = t.target > 0 && t.done >= t.target;

  return (
    <section className="screen" aria-labelledby="today-title">
      <header className="screen__head">
        <h1 id="today-title" className="title">
          Today
        </h1>
        <p className="lede num">
          {t.target === 0 && t.plan ? 'Rest day in the plan' : `${t.done} of ${t.target} section${t.target === 1 ? '' : 's'} done`}
        </p>
        {t.target > 0 && (
          <div className="eco-rail" aria-hidden="true">
            {Array.from({ length: Math.max(t.target, t.done) }, (_, i) => (
              <i key={i} data-current={i < t.done ? '' : undefined} />
            ))}
          </div>
        )}
        {t.plan?.note && <p className="note">{t.plan.note}</p>}
      </header>

      {draft && draftBook && draft.step !== 'result' && (
        <button type="button" className="card resume" onClick={onResume}>
          <span className="label">In progress</span>
          <span className="resume__what">
            {bookLabel(draftBook)} §{draft.n}
          </span>
          <span className="resume__go">Resume</span>
        </button>
      )}

      {t.focus ? (
        <FocusCard book={t.focus} reason={t.reason} met={met} onStart={onStart} />
      ) : (
        <div className="card">
          <p>No workbook is active.</p>
          <a className="btn btn--primary" href="#/books">
            Choose levels
          </a>
        </div>
      )}

      {t.others.length > 0 && (
        <section aria-labelledby="others-title" className="others">
          <h2 id="others-title" className="h2">
            Other books
          </h2>
          <ul className="list">
            {t.others.map((b) => (
              <li key={b.id}>
                <button type="button" className="row-btn" onClick={() => onStart(b)}>
                  <span className="row-btn__name">
                    <span className="ja">{bookLabel(b)}</span>
                    <span className="muted small">{MODALITY_EN[b.modality]}</span>
                  </span>
                  <span className="row-btn__sec num">§{b.currentSection}</span>
                  <Sparkline attempts={lastAttempts(b, 5)} width={56} height={20} />
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </section>
  );
}

function FocusCard({
  book,
  reason,
  met,
  onStart,
}: {
  book: JlptBook;
  reason: 'plan' | 'lowest';
  met: boolean;
  onStart: (b: JlptBook) => void;
}) {
  const cur = currentOf(book);
  const q = questionRange(cur);
  const a = answerRange(cur);
  const recent = lastAttempts(book, 5);
  return (
    <article className="card card--focus focus" aria-labelledby="focus-title">
      <p className="kicker">{reason === 'plan' ? 'Planned by Nexo' : met ? 'Done for today. One more?' : 'Next'}</p>
      <h2 id="focus-title" className="claim">
        <span className="ja">{bookLabel(book)}</span> <span className="focus__sec num">§{book.currentSection}</span>
      </h2>
      <p className="muted">
        {MODALITY_EN[book.modality]}
        {book.title ? ` · ${book.title}` : ''}
      </p>
      <dl className="pages">
        <div>
          <dt>Questions</dt>
          <dd className="num">{formatRange(q)}</dd>
        </div>
        <div>
          <dt>Answers</dt>
          <dd className="num">{formatRange(a)}</dd>
        </div>
      </dl>
      {recent.length > 0 && (
        <div className="row">
          <Sparkline attempts={recent} />
          <ScoreChips attempts={recent} />
        </div>
      )}
      <button type="button" className="btn btn--primary btn--wide" onClick={() => onStart(book)}>
        Start section {book.currentSection}
      </button>
    </article>
  );
}
