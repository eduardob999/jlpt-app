import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Served from https://eduardob999.github.io/jlpt-app/. Absolute base, so the
 * service worker's scope is exactly /jlpt-app/ and never the origin root that
 * Nexo and Kanjiba share (CONTRACT 2.2).
 */
const base = process.env['VITE_BASE_PATH'] ?? '/jlpt-app/';

/** App-shell files in public/ that are not part of the JS bundle. */
const SHELL_ASSETS = [
  'index.html',
  'manifest.webmanifest',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/maskable-512.png',
  'icons/apple-touch-icon.png',
];

/** PDF.js data copied into public/pdfjs by scripts/copy-pdfjs.mjs, precached whole. */
function listPdfjsAssets(root: string): string[] {
  const dir = resolve(root, 'public', 'pdfjs');
  if (!existsSync(dir)) return [];
  const out: string[] = [];
  const walk = (d: string) => {
    for (const name of readdirSync(d)) {
      const p = join(d, name);
      if (statSync(p).isDirectory()) walk(p);
      else out.push(relative(resolve(root, 'public'), p).split('\\').join('/'));
    }
  };
  walk(dir);
  return out;
}

/**
 * Rewrites the worker's BUILD_MANIFEST line after the bundle is emitted, with
 * the fingerprinted filenames and a version that changes with them (Kanjiba's
 * approach, kept as is).
 */
function serviceWorkerManifest(): Plugin {
  let outDir = 'dist';
  let root = process.cwd();
  let bundledAssets: string[] = [];
  return {
    name: 'jlpt:service-worker-manifest',
    apply: 'build',
    configResolved(config) {
      root = config.root;
      outDir = resolve(config.root, config.build.outDir);
    },
    writeBundle(_options, bundle) {
      bundledAssets = Object.keys(bundle).filter((file) => /\.(m?js|css)$/.test(file));
    },
    closeBundle() {
      const swPath = resolve(outDir, 'service-worker.js');
      if (!existsSync(swPath)) {
        this.warn('service-worker.js not found in the build output; precaching is disabled.');
        return;
      }
      const precache = [...SHELL_ASSETS, ...listPdfjsAssets(root), ...bundledAssets].sort();
      // Files under assets/ have their contents in their name. The rest get a hash of theirs, so a change to one of them is
      // a new version too, and an update downloads only what changed.
      const hashes = Object.fromEntries(precache.filter((p) => !p.startsWith('assets/') && existsSync(resolve(outDir, p)))
        .map((p) => [p, createHash('sha256').update(readFileSync(resolve(outDir, p))).digest('hex').slice(0, 10)]));
      const version = createHash('sha256').update(JSON.stringify([precache, hashes])).digest('hex').slice(0, 12);
      const source = readFileSync(swPath, 'utf8');
      const injected = source.replace(
        /const BUILD_MANIFEST = .*?; \/\/ __BUILD_MANIFEST__/,
        `const BUILD_MANIFEST = ${JSON.stringify({ version, precache, hashes })};`,
      );
      if (injected === source) {
        this.warn('Could not find the BUILD_MANIFEST marker in service-worker.js.');
        return;
      }
      writeFileSync(swPath, injected);
    },
  };
}

const version = JSON.parse(readFileSync(resolve(import.meta.dirname, 'package.json'), 'utf8')).version;

export default defineConfig({
  base,
  define: { __APP_VERSION__: JSON.stringify(version) },
  plugins: [react(), serviceWorkerManifest()],
  // A regex engine Firestore bundles for queries this app never writes: see src/shims/re2js.ts.
  resolve: { alias: { re2js: resolve(import.meta.dirname, 'src/shims/re2js.ts') } },
  build: { target: 'es2022', sourcemap: true },
  server: { port: 5230 },
});
