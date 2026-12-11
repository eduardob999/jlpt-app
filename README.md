# JLPT

Offline-first PWA for JLPT practice. The opening screen is the **Dojo**: grammar,
vocabulary and keigo drills from N5 to N2 (twin duels, sieve, connection, cluster
sort, formality ladder, error hunt, ★ ordering, exam sim), with a map, diff and
radar of what you miss. It needs no account; progress stays on the device for now.
The **Workbooks** tab tracks paper workbooks, N5 to N1, one section at a time.
Live at <https://eduardob999.github.io/jlpt-app/>. It replaces the
`japanese-grammar` command-line tool and keeps its rules: pick a book, answer a
section on paper, check it against the answer pages, enter the score. 75% or
more moves the book to the next section; less repeats it.

## What it does

- **Today** (`#/today`): the section to do now. If Nexo wrote a plan for today
  (`users/{uid}/eco/plan`), its focus part (for example Dokkai) comes first and
  its count sets how many sections are due; otherwise the active book with the
  lowest current section, one section a day.
- **A practice**: question pages and a timer, then "Done answering", then the
  answer pages and the proposed pages for the next section (next question page
  after this section, same length; answers from this section's last answer
  page), which he confirms or corrects, then the score. Then the percentage and
  the book's last five scores.
- **Books** (`#/books`): the 25 books (N5 to N1, five parts each), each level
  turned on or off. N1 and N2 are on by default. **Book** (`#/book/<id>`):
  title, current section and its pages, the full history, and an optional PDF.
- **PDF, optional**: a workbook PDF can be attached per book. It is stored in
  IndexedDB `jlpt-pdfs` on that device only, never uploaded, and rendered with
  PDF.js at the section's pages, offline. Without one the app shows page numbers.
- Signed in with Google; works offline through Firestore's persistent cache and
  a service worker. Opened from Nexo with `?from=nexo`, it shows a chip back.

## Data

`users/{uid}/jlptBooks/{bookId}`, one document per book, written whole:

```ts
{
  v: 1,
  id: 'n1-dokkai',            // n<level>-<modality, lower case>
  level: 1,                   // 1..5
  modality: 'Dokkai',         // Bunpou | Choukai | Dokkai | Goi | Kanji
  title: '新完全マスター',      // editable
  active: true,
  currentSection: 4,
  sections: [                 // sorted by n
    { n: 4, qFrom: 30, qTo: 33, aFrom: 210, aTo: 211,   // pages, null when unknown
      attempts: [{ at: 1765432100000, score: 4, max: 5, secs: 840 }] },
  ],
  updatedAt: 1765432100000,
  legacyId: 'cdekn1...'       // only on books imported from the CLI
}
```

A book with no document is shown from defaults; the document is created the
first time it is changed. `users/{uid}/eco/jlpt` is the summary Nexo reads
(`EcoSummary` plus `todayTarget`, `todayDone`, `planDay`;
`src/domain/ecoSummary.ts`). Both paths fall under the existing
`users/{uid}/{document=**}` rule, so no rules change was needed.

## Dojo dataset and credits

`src/data/dojo-dataset.md` holds the Dojo's patterns, confusable groups and drill
tables as Markdown pipe tables (`src/domain/dojo.ts` parses it). It was written
for this app and is shared under
[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Its N5 to N2
pattern coverage was cross-checked against
[OpenJLPT](https://github.com/evanclan/OpenJLPT) (CC BY-SA 4.0) and the JLPT
Sensei grammar lists; no text was copied from either. Section S12 of the file
lists further open JLPT lists (kanji-data, MIT; open-anki-jlpt-decks, MIT;
yomitan-jlpt-vocab, CC BY-SA 4.0; Gokan, CC BY-SA 4.0) with their licences;
none of their rows are included.

## Importing the CLI's history

```bash
node scripts/legacy-to-json.mjs path/to/books.csv path/to/sections.csv > legacy-books.json
```

Prints `{ "<bookId>": <book document> }`; warnings go to stderr. It writes
nothing anywhere. Attempt dates are read from the CLI's row IDs (they encode the
creation time) and are approximate. Keep the CSVs and the JSON out of this repo.

## Development

```bash
npm install
npm run dev        # http://localhost:5230/jlpt-app/
npm test
npm run build
npm run ui         # renders every screen to .ui/
```

Firebase project `ghapp-a530d`, shared with GHAPP, Kanjiba and Nexo on purpose
(one sign-in, one cache). Its web config is public by design; the Firestore
rules protect the data.
