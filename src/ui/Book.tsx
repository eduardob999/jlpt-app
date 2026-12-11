import { useEffect, useRef, useState } from 'react';
import {
  MODALITY_EN,
  answerRange,
  bookLabel,
  currentOf,
  formatRange,
  percent,
  questionRange,
  setRanges,
  type JlptBook,
  type Range,
} from '../domain/book';
import type { StoredPdf } from '../storage/pdfs';
import { RangeField, formatDay } from './bits';

interface Props {
  book: JlptBook;
  pdf: Pick<StoredPdf, 'name' | 'size'> | null;
  now: number;
  onSave: (b: JlptBook) => void;
  onStart: (b: JlptBook) => void;
  onAttach: (file: File) => void;
  onDetach: () => void;
}

export function Book({ book, pdf, now, onSave, onStart, onAttach, onDetach }: Props) {
  const [title, setTitle] = useState(book.title);
  const [editing, setEditing] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const history = [...book.sections].filter((s) => s.attempts.length > 0).reverse();

  return (
    <section className="screen" aria-labelledby="book-title">
      <header className="screen__head">
        <p className="kicker">
          <a href="#/books">Books</a> / N{book.level}
        </p>
        <h1 id="book-title" className="title">
          <span className="ja">{bookLabel(book)}</span>
        </h1>
        <p className="lede">{MODALITY_EN[book.modality]}</p>
      </header>

      <div className="card form">
        <label className="field">
          <span className="label">Book title</span>
          <input
            value={title}
            placeholder="Series name"
            onChange={(e) => setTitle(e.target.value)}
            onBlur={() => title.trim() !== book.title && onSave({ ...book, title: title.trim(), updatedAt: now })}
          />
        </label>
        <label className="switch">
          <input type="checkbox" checked={book.active} onChange={(e) => onSave({ ...book, active: e.target.checked, updatedAt: now })} />
          <span>In my practice rotation</span>
        </label>
      </div>

      <div className="card">
        <p className="label">Next: section {book.currentSection}</p>
        {editing ? (
          <CurrentEditor book={book} now={now} onSave={(b) => (onSave(b), setEditing(false))} onCancel={() => setEditing(false)} />
        ) : (
          <>
            <dl className="pages">
              <div>
                <dt>Questions</dt>
                <dd className="num">{formatRange(questionRange(currentOf(book)))}</dd>
              </div>
              <div>
                <dt>Answers</dt>
                <dd className="num">{formatRange(answerRange(currentOf(book)))}</dd>
              </div>
            </dl>
            <div className="actions">
              <button type="button" className="btn btn--primary" onClick={() => onStart(book)}>
                Start section {book.currentSection}
              </button>
              <button type="button" className="btn btn--quiet" onClick={() => setEditing(true)}>
                Edit
              </button>
            </div>
          </>
        )}
      </div>

      <div className="card">
        <p className="label">PDF on this device</p>
        {pdf ? (
          <>
            <p className="small">
              {pdf.name} · {(pdf.size / 1_048_576).toFixed(1)} MB
            </p>
            <p className="muted small">Shown during practice at the section’s pages. Never uploaded.</p>
            <button type="button" className="btn btn--quiet" onClick={onDetach}>
              Remove PDF
            </button>
          </>
        ) : (
          <>
            <p className="muted small">Attach the workbook PDF to see the pages during practice. It stays on this device.</p>
            <input
              ref={fileRef}
              type="file"
              accept="application/pdf,.pdf"
              hidden
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) onAttach(f);
                e.target.value = '';
              }}
            />
            <button type="button" className="btn" onClick={() => fileRef.current?.click()}>
              Attach PDF
            </button>
          </>
        )}
      </div>

      <section aria-labelledby="hist-title">
        <h2 id="hist-title" className="h2">
          History
        </h2>
        {history.length === 0 ? (
          <p className="muted">No practice recorded yet.</p>
        ) : (
          <ol className="history">
            {history.map((s) => (
              <li key={s.n}>
                <span className="history__n num">§{s.n}</span>
                <span className="history__pages muted small num">{formatRange(questionRange(s))}</span>
                <span className="history__tries">
                  {s.attempts.map((a, i) => (
                    <span key={i} className={percent(a) >= 75 ? 'try ok' : 'try low'}>
                      <span className="num">{Math.round(percent(a))}%</span>
                      <span className="muted small num">
                        {a.score}/{a.max} · {formatDay(a.at)}
                      </span>
                    </span>
                  ))}
                </span>
              </li>
            ))}
          </ol>
        )}
      </section>
    </section>
  );
}

function CurrentEditor({
  book,
  now,
  onSave,
  onCancel,
}: {
  book: JlptBook;
  now: number;
  onSave: (b: JlptBook) => void;
  onCancel: () => void;
}) {
  const [n, setN] = useState(String(book.currentSection));
  const num = Number(n);
  const target = Number.isInteger(num) && num >= 1 ? num : null;
  const sec = target ? (book.sections.find((s) => s.n === target) ?? null) : null;
  const [q, setQ] = useState<Range | null | 'invalid'>(sec ? questionRange(sec) : questionRange(currentOf(book)));
  const [a, setA] = useState<Range | null | 'invalid'>(sec ? answerRange(sec) : answerRange(currentOf(book)));
  // Moving to another section number shows that section's stored pages, if any.
  useEffect(() => {
    if (target === null || target === book.currentSection) return;
    const s = book.sections.find((x) => x.n === target);
    setQ(s ? questionRange(s) : null);
    setA(s ? answerRange(s) : null);
  }, [target, book]);
  const ok = target !== null && q !== 'invalid' && a !== 'invalid';
  return (
    <form
      className="form"
      onSubmit={(e) => {
        e.preventDefault();
        if (!ok || target === null) return;
        const moved = { ...book, currentSection: target };
        onSave(setRanges(moved, target, q as Range | null, a as Range | null, now));
      }}
    >
      <label className="field">
        <span className="label">Section number</span>
        <input inputMode="numeric" pattern="[0-9]*" value={n} onChange={(e) => setN(e.target.value)} />
      </label>
      <RangeField key={`q${target}`} label="Question pages" value={q === 'invalid' ? null : q} onChange={setQ} />
      <RangeField key={`a${target}`} label="Answer pages" value={a === 'invalid' ? null : a} onChange={setA} />
      <div className="actions">
        <button type="submit" className="btn btn--primary" disabled={!ok}>
          Save
        </button>
        <button type="button" className="btn btn--quiet" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}
