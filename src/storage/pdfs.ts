/**
 * Workbook PDFs, kept on this device only.
 *
 * IndexedDB database `jlpt-pdfs` (prefixed per CONTRACT 2.2), one store keyed by
 * book id. Nothing here is uploaded: the books are his, the repo is public, and
 * a PDF of a few hundred pages has no business in Firestore.
 */
const DB_NAME = 'jlpt-pdfs';
const STORE = 'files';

export interface StoredPdf {
  bookId: string;
  name: string;
  size: number;
  addedAt: number;
  blob: Blob;
}

function open(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains(STORE)) req.result.createObjectStore(STORE, { keyPath: 'bookId' });
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function tx<T>(mode: IDBTransactionMode, run: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await open();
  try {
    return await new Promise<T>((resolve, reject) => {
      const t = db.transaction(STORE, mode);
      const req = run(t.objectStore(STORE));
      t.oncomplete = () => resolve(req.result);
      t.onerror = () => reject(t.error);
      t.onabort = () => reject(t.error);
    });
  } finally {
    db.close();
  }
}

export async function getPdf(bookId: string): Promise<StoredPdf | null> {
  try {
    return ((await tx('readonly', (s) => s.get(bookId))) as StoredPdf | undefined) ?? null;
  } catch {
    return null;
  }
}

export async function putPdf(bookId: string, file: File, now = Date.now()): Promise<StoredPdf> {
  const rec: StoredPdf = { bookId, name: file.name, size: file.size, addedAt: now, blob: file };
  await tx('readwrite', (s) => s.put(rec));
  try {
    // Ask the browser not to evict it under storage pressure. Best effort.
    await navigator.storage?.persist?.();
  } catch {
    /* ignore */
  }
  return rec;
}

export async function deletePdf(bookId: string): Promise<void> {
  await tx('readwrite', (s) => s.delete(bookId));
}

/** Book ids that have a PDF on this device. */
export async function listPdfIds(): Promise<string[]> {
  try {
    return ((await tx('readonly', (s) => s.getAllKeys())) as IDBValidKey[]).map(String);
  } catch {
    return [];
  }
}
