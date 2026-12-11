/**
 * PDF.js, loaded only when a page is shown (a dynamic import keeps it out of
 * the first paint). The legacy build, because the modern one needs
 * `Uint8Array.prototype.toHex` and friends (Chrome 140, Safari 18.2) and a
 * phone a year behind would show nothing. Bundled, never from a CDN; data files are served from
 * ./pdfjs/ (scripts/copy-pdfjs.mjs) and precached by the service worker.
 */
import * as pdfjs from 'pdfjs-dist/legacy/build/pdf.mjs';
import workerUrl from 'pdfjs-dist/legacy/build/pdf.worker.min.mjs?url';

pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;

const base = new URL(`${import.meta.env.BASE_URL}pdfjs/`, location.href).toString();

export type PdfDoc = pdfjs.PDFDocumentProxy;

export async function openPdf(blob: Blob): Promise<PdfDoc> {
  const data = new Uint8Array(await blob.arrayBuffer());
  return pdfjs.getDocument({
    data,
    cMapUrl: `${base}cmaps/`,
    cMapPacked: true,
    standardFontDataUrl: `${base}standard_fonts/`,
    wasmUrl: `${base}wasm/`,
  }).promise;
}

/** Draws page `n` (1-based) to fit `cssWidth`, sharp on high-density screens. */
export async function renderPage(doc: PdfDoc, n: number, canvas: HTMLCanvasElement, cssWidth: number): Promise<void> {
  const page = await doc.getPage(n);
  const unscaled = page.getViewport({ scale: 1 });
  const dpr = Math.min(window.devicePixelRatio || 1, 3);
  const scale = (cssWidth / unscaled.width) * dpr;
  const viewport = page.getViewport({ scale });
  canvas.width = Math.floor(viewport.width);
  canvas.height = Math.floor(viewport.height);
  canvas.style.width = `${cssWidth}px`;
  canvas.style.height = `${Math.floor(viewport.height / dpr)}px`;
  await page.render({ canvas, viewport }).promise;
  page.cleanup();
}
