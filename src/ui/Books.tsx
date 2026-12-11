import { LEVELS, MODALITY_EN, MODALITY_JA, lastAttempts, percent, type JlptBook, type Level } from '../domain/book';
import { Sparkline } from './bits';

interface Props {
  books: JlptBook[];
  pdfIds: ReadonlySet<string>;
  onToggleLevel: (level: Level, active: boolean) => void;
}

export function Books({ books, pdfIds, onToggleLevel }: Props) {
  return (
    <section className="screen" aria-labelledby="books-title">
      <header className="screen__head">
        <h1 id="books-title" className="title">
          Books
        </h1>
        <p className="lede">One workbook per level and part. Turn on the levels you are studying.</p>
      </header>
      {LEVELS.map((level) => {
        const rows = books.filter((b) => b.level === level);
        const on = rows.filter((b) => b.active).length;
        const allOn = on === rows.length;
        return (
          <section key={level} className="level" aria-labelledby={`lv-${level}`} data-on={on > 0 ? '' : undefined}>
            <header className="level__head">
              <h2 id={`lv-${level}`} className="h2">
                N{level}
              </h2>
              <span className="muted small">{on === 0 ? 'Not studying' : `${on} of 5 active`}</span>
              <button type="button" className={allOn ? 'btn btn--quiet btn--sm' : 'btn btn--sm'} onClick={() => onToggleLevel(level, !allOn)}>
                {allOn ? 'Turn off' : 'Turn on'}
              </button>
            </header>
            {on > 0 && (
              <ul className="list">
                {rows.map((b) => {
                  const recent = lastAttempts(b, 5);
                  const last = recent[recent.length - 1];
                  return (
                    <li key={b.id}>
                      <a className="row-btn" href={`#/book/${b.id}`} data-off={b.active ? undefined : ''}>
                        <span className="row-btn__name">
                          <span className="ja">{MODALITY_JA[b.modality]}</span>
                          <span className="muted small">
                            {MODALITY_EN[b.modality]}
                            {pdfIds.has(b.id) ? ' · PDF' : ''}
                            {b.active ? '' : ' · off'}
                          </span>
                        </span>
                        <span className="row-btn__sec num">§{b.currentSection}</span>
                        <Sparkline attempts={recent} width={56} height={20} />
                        <span className={last ? (percent(last) >= 75 ? 'pct ok num' : 'pct low num') : 'pct muted'}>
                          {last ? `${Math.round(percent(last))}%` : '–'}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        );
      })}
    </section>
  );
}
