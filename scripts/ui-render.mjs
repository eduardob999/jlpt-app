/**
 * Renders every preview screen at a phone size and with the keyboard open, and
 * reports what a screenshot alone hides: horizontal overflow, tap targets under
 * 44 px, text under 12 px, console errors.
 *
 *   npm run ui            # starts its own dev server on 5231, stops it after
 *   UI_WORKERS=4 npm run ui   # pages rendered at once, 14 by default
 *   UI_BASE=http://localhost:5230/jlpt-app/ npm run ui   # use a running one
 *
 * Screens come from src/preview/PreviewApp.tsx (SCREENS). PNGs land in .ui/.
 * "Keyboard open" is a 390x420 viewport: the layout viewport shrinking is
 * what Chrome on Android does with interactive-widget=resizes-content.
 */
import { spawn } from 'node:child_process';
import { mkdirSync, readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = resolve(root, '.ui');
mkdirSync(outDir, { recursive: true });
const executablePath = process.env.CHROME ?? `${homedir()}/.cache/ms-playwright/chromium-1148/chrome-linux/chrome`;

const src = readFileSync(resolve(root, 'src/preview/PreviewApp.tsx'), 'utf8');
const screens = [...src.matchAll(/^\s+'([a-z-]+)',$/gm)].map((m) => m[1]);
const only = process.argv[2];

const viewports = [
  { name: 'phone', width: 390, height: 844 },
  { name: 'kbd', width: 390, height: 420 },
];
const schemes = (process.env.UI_SCHEMES ?? 'light,dark').split(',');

let server = null;
let base = process.env.UI_BASE;
if (!base) {
  server = spawn('npx', ['vite', '--port', '5231', '--strictPort'], { cwd: root, stdio: ['ignore', 'pipe', 'pipe'] });
  base = 'http://localhost:5231/jlpt-app/';
  for (let i = 0; i < 60; i++) {
    try {
      if ((await fetch(base)).ok) break;
    } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
}

const browser = await chromium.launch({ executablePath, args: ['--no-sandbox', '--disable-gpu'] });
let problems = 0;
const jobs = [];
for (const scheme of schemes) for (const vp of viewports) for (const screen of screens) if (!only || screen.includes(only)) jobs.push({ scheme, vp, screen });

async function render({ scheme, vp, screen }) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 2, colorScheme: scheme, hasTouch: true, isMobile: true });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto(`${base}#/preview/${screen}`, { waitUntil: 'load' });
  // Ready when the screen has content and nothing says it is loading; the preview marks scripted screens itself.
  await page.waitForFunction(() => {
    const r = document.getElementById('root');
    return !!r && r.textContent.trim() !== '' && !/Loading…/.test(r.textContent) && !document.documentElement.dataset.previewBusy;
  }, null, { timeout: 30_000 });
  await page.waitForTimeout(screen.includes('pdf') ? 2500 : 400);
  // With the keyboard open, focus the first field as a phone would scroll to it.
  if (vp.name === 'kbd') await page.evaluate(() => document.querySelector('input')?.focus());
  await page.waitForTimeout(100);
  const report = await page.evaluate(() => {
    const out = [];
    if (document.documentElement.scrollWidth > window.innerWidth + 1) out.push(`horizontal overflow ${document.documentElement.scrollWidth}px`);
    for (const el of document.querySelectorAll('button, a, input, [role=button]')) {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || el.closest('[hidden]')) continue;
      if (el.matches('input[type=checkbox], input[type=radio]')) continue;
      if (r.height < 43.5) out.push(`small target ${Math.round(r.height)}px: ${(el.textContent || el.getAttribute('aria-label') || el.tagName).trim().slice(0, 30)}`);
    }
    for (const el of document.querySelectorAll('body *')) {
      if (!el.childNodes.length || ![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
      const fs = parseFloat(getComputedStyle(el).fontSize);
      if (fs < 12) out.push(`small text ${fs}px: ${el.textContent.trim().slice(0, 30)}`);
    }
    return out;
  });
  const all = [...report, ...errors.map((e) => `console: ${e.slice(0, 160)}`)];
  const file = resolve(outDir, `${screen}-${vp.name}-${scheme}.png`);
  await page.screenshot({ path: file, fullPage: vp.name === 'phone' });
  console.log(`${all.length ? 'WARN' : 'ok  '} ${screen} ${vp.name} ${scheme}${all.length ? '\n     ' + all.join('\n     ') : ''}`);
  problems += all.length;
  await ctx.close();
}

try {
  await Promise.all(
    Array.from({ length: Number(process.env.UI_WORKERS ?? 14) }, async () => {
      for (let job; (job = jobs.shift()); ) {
        try {
          await render(job);
        } catch (e) {
          problems++;
          console.log(`FAIL ${job.screen} ${job.vp.name} ${job.scheme}\n     ${String(e).slice(0, 200)}`);
        }
      }
    }),
  );
} finally {
  await browser.close();
  server?.kill();
}
console.log(problems ? `${problems} problem(s); screenshots in .ui/` : 'No problems; screenshots in .ui/');
process.exit(problems ? 1 : 0);
