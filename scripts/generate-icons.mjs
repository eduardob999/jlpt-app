/**
 * Draws the PWA icons with headless Chromium: teal ground, "JLPT" in white.
 * Run `npm run icons` after changing the design; the PNGs are committed.
 * Chromium path: CHROME env var, else Playwright's Linux build in ~/.cache.
 */
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = resolve(root, 'public/icons');
mkdirSync(out, { recursive: true });
const executablePath = process.env.CHROME ?? `${homedir()}/.cache/ms-playwright/chromium-1148/chrome-linux/chrome`;

const svg = (size, pad) => `
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 100 100">
  <rect width="100" height="100" fill="#0f6b5c"/>
  <g transform="translate(50 50) scale(${1 - pad}) translate(-50 -50)">
    <text x="50" y="57" text-anchor="middle" font-family="DejaVu Sans, Arial, sans-serif" font-weight="800" font-size="27" letter-spacing="0.5" fill="#ffffff">JLPT</text>
    <rect x="22" y="66" width="56" height="4" rx="2" fill="#5fd1b9"/>
  </g>
</svg>`;

const browser = await chromium.launch({ executablePath, args: ['--no-sandbox', '--disable-gpu'] });
const page = await browser.newPage();
for (const [name, size, pad] of [
  ['icon-192.png', 192, 0],
  ['icon-512.png', 512, 0],
  ['maskable-512.png', 512, 0.2],
  ['apple-touch-icon.png', 180, 0.05],
]) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<body style="margin:0">${svg(size, pad)}</body>`);
  await page.screenshot({ path: resolve(out, name), omitBackground: false });
}
await browser.close();
console.log('icons written to public/icons');
