import { collection, doc, onSnapshot, setDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { normalizeBook, type JlptBook } from '../domain/book';
import { isEcoStudyPlan, type EcoStudyPlan } from '../eco/contract';

/**
 * Firestore access for the workbooks and the plan.
 *
 * `users/{uid}/jlptBooks/{bookId}`: one document per workbook (at most 25),
 * written whole with `setDoc`. `users/{uid}/eco/plan`: written by Nexo only,
 * read here. Both are covered by the `users/{uid}/{document=**}` owner rule, so
 * no rules change is involved. The persistent cache (firebase.ts) serves both
 * offline and queues writes.
 */

export function watchBooks(
  uid: string,
  onBooks: (books: JlptBook[], fromCache: boolean, pending: boolean) => void,
  onError: (e: unknown) => void,
): () => void {
  return onSnapshot(
    collection(db, 'users', uid, 'jlptBooks'),
    { includeMetadataChanges: true },
    (snap) => {
      const books = snap.docs.flatMap((d) => {
        const b = normalizeBook(d.id, d.data());
        return b ? [b] : [];
      });
      onBooks(books, snap.metadata.fromCache, snap.metadata.hasPendingWrites);
    },
    onError,
  );
}

export function watchPlan(uid: string, onPlan: (plan: EcoStudyPlan | null) => void): () => void {
  return onSnapshot(
    doc(db, 'users', uid, 'eco', 'plan'),
    (snap) => {
      const data = snap.data();
      onPlan(isEcoStudyPlan(data) ? data : null);
    },
    () => onPlan(null),
  );
}

/** Firestore rejects `undefined`; a JSON round trip drops it. */
const plain = <T,>(x: T): T => JSON.parse(JSON.stringify(x)) as T;

export function saveBook(uid: string, book: JlptBook): Promise<void> {
  // Not awaited by callers that must not block: offline, it settles only when
  // the server acknowledges, while the cache already has the write.
  return setDoc(doc(db, 'users', uid, 'jlptBooks', book.id), plain(book));
}
