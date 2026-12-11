import { doc, onSnapshot, setDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { emptyState, type DojoState } from '../domain/dojo';
import { mergeStates, parseProgress, sameProgress } from '../domain/dojoMerge';
import { loadDojoState, onDojoSaved, replaceDojoState, setDojoSyncStatus } from './dojo';

/**
 * Syncs Dojo progress with `users/{uid}/jlptDojo/progress` (covered by the
 * `users/{uid}/{document=**}` owner rule). The document holds the state as a
 * JSON string, `{ state, t, v }`, the same shape the Dojo used on claude.ai.
 *
 * Both directions merge (src/domain/dojoMerge.ts), never replace. Nothing is
 * written until one snapshot has come from the server, so a device that has
 * not yet seen the account's copy cannot overwrite it. Writes go through the
 * persistent cache, so offline practice is queued and sent later.
 */

const WRITE_DELAY_MS = 4000;

export function startDojoSync(uid: string): () => void {
  const ref = doc(db, 'users', uid, 'jlptDojo', 'progress');
  let remote: DojoState | null = null;
  let timer: number | undefined;
  setDojoSyncStatus('waiting');

  const flush = (): void => {
    window.clearTimeout(timer);
    timer = undefined;
    if (!remote) return;
    const local = loadDojoState();
    const merged = mergeStates(local, remote);
    if (sameProgress(merged, remote)) return;
    remote = merged;
    setDojoSyncStatus('pending');
    setDoc(ref, { state: JSON.stringify(merged), t: Date.now(), v: 1 }).catch(() => {
      setDojoSyncStatus('pending');
    });
  };
  const schedule = (delay = WRITE_DELAY_MS): void => {
    window.clearTimeout(timer);
    timer = window.setTimeout(flush, delay);
  };

  const unsubSnap = onSnapshot(
    ref,
    { includeMetadataChanges: true },
    (snap) => {
      if (snap.metadata.hasPendingWrites) {
        setDojoSyncStatus('pending');
        return;
      }
      // A cache-only "missing" may just mean never cached: wait for the server.
      if (snap.metadata.fromCache && !remote && !snap.exists()) return;
      const data = snap.data();
      remote = (typeof data?.state === 'string' ? parseProgress(data.state) : null) ?? emptyState();
      const local = loadDojoState();
      const merged = mergeStates(local, remote);
      if (!sameProgress(merged, local)) replaceDojoState(merged);
      if (!sameProgress(merged, remote)) schedule(0);
      else if (!snap.metadata.fromCache) setDojoSyncStatus('synced');
    },
    () => {
      setDojoSyncStatus('waiting');
    },
  );
  const unsubSave = onDojoSaved(() => schedule());
  const onHide = (): void => {
    if (document.visibilityState === 'hidden' && timer !== undefined) flush();
  };
  document.addEventListener('visibilitychange', onHide);
  window.addEventListener('pagehide', flush);

  return () => {
    if (timer !== undefined) flush();
    unsubSnap();
    unsubSave();
    document.removeEventListener('visibilitychange', onHide);
    window.removeEventListener('pagehide', flush);
    setDojoSyncStatus('device');
  };
}
