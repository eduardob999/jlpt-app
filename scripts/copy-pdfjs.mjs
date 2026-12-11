/**
 * Copies PDF.js's data files into public/pdfjs/ so they are served, and
 * precached, from this app's own path: character maps (Japanese PDFs with
 * non-embedded fonts need them), the standard fonts, and the image decoders
 * (JPEG 2000 and JBIG2, common in scanned books). No CDN: CONTRACT 2.2 allows
 * no third-party scripts on the origin, and the viewer must work offline.
 * Runs before `dev` and `build`; the output is gitignored.
 */
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const src = resolve(root, 'node_modules/pdfjs-dist');
const out = resolve(root, 'public/pdfjs');

if (!existsSync(src)) {
  console.error('pdfjs-dist is not installed; run npm install.');
  process.exit(1);
}
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(resolve(src, 'cmaps'), resolve(out, 'cmaps'), { recursive: true });
cpSync(resolve(src, 'standard_fonts'), resolve(out, 'standard_fonts'), { recursive: true });
mkdirSync(resolve(out, 'wasm'));
for (const f of readdirSync(resolve(src, 'wasm'))) {
  if (/^(openjpeg|jbig2|qcms)/.test(f)) cpSync(resolve(src, 'wasm', f), resolve(out, 'wasm', f));
}
