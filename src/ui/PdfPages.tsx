import { useEffect, useRef, useState } from 'react';
import type { Range } from '../domain/book';
import { getPdf } from '../storage/pdfs';
import type { PdfDoc } from './pdf';

/**
 * Shows pages `range.from` to `range.to` of the book's PDF stored on this
 * device, plus any extra pages he asks for. Page numbers are the PDF's own
 * (1-based), as the CLI used them. Renders nothing when no PDF is attached.
 */
export function PdfPages({ bookId, range, label }: { bookId: string; range: Range; label: string }) {
  const [doc, setDoc] = useState<PdfDoc | null>(null);
  const [state, setState] = useState<'loading' | 'none' | 'ready' | 'error'>('loading');
  const [extra, setExtra] = useState(0);

  useEffect(() => {
    let alive = true;
    let opened: PdfDoc | null = null;
    setState('loading');
    void (async () => {
      const rec = await getPdf(bookId);
      if (!alive) return;
      if (!rec) return setState('none');
      try {
        const { openPdf } = await import('./pdf');
        opened = await openPdf(rec.blob);
        if (!alive) return void opened.loadingTask.destroy();
        setDoc(opened);
        setState('ready');
      } catch (e) {
        console.warn('[pdf] could not open', e, (e as Error)?.message);
        if (alive) setState('error');
      }
    })();
    return () => {
      alive = false;
      void opened?.loadingTask.destroy();
    };
  }, [bookId]);

  useEffect(() => setExtra(0), [range.from, range.to]);

  if (state === 'none') return null;
  if (state === 'loading') return <p className="muted small">Opening the PDF…</p>;
  if (state === 'error' || !doc) return <p className="warn small">This PDF could not be opened. Use the page numbers above.</p>;

  const last = Math.min(doc.numPages, range.to + extra);
  const pages: number[] = [];
  for (let p = Math.max(1, range.from); p <= last; p++) pages.push(p);
  if (pages.length === 0) return <p className="warn small">The PDF has {doc.numPages} pages; {label.toLowerCase()} are beyond it.</p>;

  return (
    <div className="pdf" aria-label={label}>
      {pages.map((p) => (
        <PdfPage key={p} doc={doc} n={p} />
      ))}
      {last < doc.numPages && (
        <button type="button" className="btn btn--quiet" onClick={() => setExtra((x) => x + 1)}>
          Show page {last + 1}
        </button>
      )}
    </div>
  );
}

function PdfPage({ doc, n }: { doc: PdfDoc; n: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const wrap = box.current;
    if (!canvas || !wrap) return;
    let cancelled = false;
    void import('./pdf').then(({ renderPage }) => {
      if (cancelled) return;
      return renderPage(doc, n, canvas, wrap.clientWidth).catch((e: unknown) => console.warn('[pdf] page', n, e));
    });
    return () => {
      cancelled = true;
    };
  }, [doc, n]);
  return (
    <figure className="pdf__page" ref={box}>
      <canvas ref={ref} />
      <figcaption>p. {n}</figcaption>
    </figure>
  );
}
