/**
 * Converts the old `japanese-grammar` CLI's CSVs into JLPT book documents.
 *
 *   node scripts/legacy-to-json.mjs <books.csv> <sections.csv> > books.json
 *
 * Prints `{ "<bookId>": <JlptBook>, ... }` on stdout, ready to be written to
 * `users/{uid}/jlptBooks/{bookId}` with the Admin SDK. Warnings go to stderr.
 * Writes nothing and contacts nothing. The CSVs are personal study data: keep
 * them and the output out of this repo.
 *
 * Needs Node 22.18+ (TypeScript type stripping, on by default since Node 23.6),
 * because it runs the same pure function the app's tests cover.
 */
import { readFileSync } from 'node:fs';
import { legacyToBooks } from '../src/domain/legacyImport.ts';

const [booksPath, sectionsPath] = process.argv.slice(2);
if (!booksPath || !sectionsPath) {
  console.error('Usage: node scripts/legacy-to-json.mjs <books.csv> <sections.csv>');
  process.exit(2);
}

const { books, warnings } = legacyToBooks(
  readFileSync(booksPath, 'utf8'),
  readFileSync(sectionsPath, 'utf8'),
  Date.now(),
);
for (const w of warnings) console.error(`warning: ${w}`);
process.stdout.write(JSON.stringify(books, null, 2) + '\n');
