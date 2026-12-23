# Working in this repo

JLPT is an offline-first PWA for working through JLPT workbooks section by
section, N5 to N1. One person uses it, on a phone; the repo is public. The shell
is Kanjiba's ([kanji-app](https://github.com/eduardob999/kanji-app)), and it
lives on the same origin and Firebase project as Nexo, Kanjiba and GHAPP. The
integration spec is section 10 of `PM/projects/ecosystem/CONTRACT.md`.

## Checks

```bash
npm test           # vitest, about a second
npm run typecheck  # strict, noUncheckedIndexedAccess, exactOptionalPropertyTypes
npm run build      # typecheck, vite build, service worker precache list
npm run ui         # starts its own dev server, renders every preview screen (14 at once) at
                   # 390x844 and 390x420 (keyboard open), light and dark, into .ui/;
                   # fails on overflow, targets under 44 px, text under 12 px, console errors
```

A layout change is not done until `npm run ui` passes and the PNGs have been looked at.

## Layout

- `src/domain/` is pure: no React, no Firebase, `now` passed in. Every file has a
  `.test.ts` beside it. `book.ts` (model and the CLI's rules), `today.ts` (what
  to practise), `ecoSummary.ts` (the Nexo summary and its write policy),
  `legacyImport.ts` (the CLI's CSVs), `dojo.ts` (Dojo dataset and answer records),
  `dojoMerge.ts` (merging two copies of Dojo progress; never lowers a count),
  `dojoToday.ts` (today's question target from Nexo's plan, answers per Tokyo day),
  `dojoWeak.ts` (what he misses most, by Wilson lower bound; two misses minimum),
  `dojoStats.ts` (heatmap, accuracy, mastery, and the summary's `history`).
- `src/storage/` is the only code that touches Firestore, IndexedDB and localStorage.
  Dojo progress: localStorage `jlpt:dojo` is the working copy (signed out and
  offline work); signed in, `dojoSync.ts` merges it both ways with
  `users/{uid}/jlptDojo/progress` (`{ state: <json string>, t, v }`).
- `src/ui/` screens take data as props, so `src/preview/` can render them from
  fixtures without signing in. `Frame.tsx` is the one header and tab bar around
  every screen; the Dojo's imperative engine draws only what is inside it, with
  its sheets as `<dialog class="eco-sheet">`. The preview is compiled out of production.
- `src/eco/` is shared with the other apps: `contract.ts` is a verbatim copy of
  CONTRACT sections 3.2 and 10.3 (plus `'jlpt'` in `EcoAppId`/`ECO_APPS`/`EcoSummary.app`),
  `tokens.css` is the shared design tokens. Change them in PM and re-copy, never here.
- `scripts/legacy-to-json.mjs` runs `legacyImport.ts` on the CLI's CSVs.

## Rules shared with Kanjiba, Nexo and GHAPP (CONTRACT 2.1, 2.2)

- `firebase` is pinned **exactly** to `ECO_FIREBASE_VERSION` (`12.19.0`); the
  contract test fails otherwise. All apps share one Firestore IndexedDB cache.
- Storage names carry the app prefix: CacheStorage `jlpt-`, localStorage
  `jlpt:`, IndexedDB `jlpt-pdfs`. The service worker deletes only `jlpt-` caches
  and is scoped to `/jlpt-app/`.
- No third-party scripts, no analytics, no CDN. PDF.js is bundled and its data
  files are copied into `public/pdfjs/` at build time.
- The Firestore rules are GHAPP's and published from there. This app needs none
  of its own: everything is under `users/{uid}/`.
- The Nexo summary `users/{uid}/eco/jlpt` counts **Dojo answers only** (the plan's
  `maxItems` is questions; workbook sections are never counted). It is written with
  `setDoc` when the day's target is reached, on first load if older than 6 hours,
  and on hide or after an answer if changed, at most once per 10 minutes otherwise
  (`storage/dojoEco.ts`, `storage/eco.ts`). It never reads the server to do so.
  Its v1.2 fields: `history` holds only days whose right answers were counted
  (from 2026-12-24), `weak` needs the dataset so the workbook screens repeat the
  last one, and there is no `forecast` because the Dojo has no review schedule.
- **Saved Dojo progress only gains fields.** Old and new versions read the same
  `jlpt:dojo`. Added 2026-12-24: `right` (per Tokyo day, beside `hist`) and
  `day.m` (today's misses by item). A day missing from `right` is unknown, not zero.

## What must not change without asking

- **The pass rule**: 75% or more advances, anything less repeats; the next
  section's pages are stored either way. It is the CLI's rule and his history
  was built under it.
- **Book ids** (`n<level>-<modality>`): Nexo links to `#/book/<id>` and the
  import keys on them.
- **No study data in the repo.** His CSVs, the import output and workbook PDFs
  stay out; `.gitignore` covers `*.csv` and `legacy*.json`.
- **House style**: no em dashes in prose or UI copy; UI copy states facts, no
  line of thought.
