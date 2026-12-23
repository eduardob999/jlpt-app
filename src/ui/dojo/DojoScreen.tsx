import { useEffect, useRef, useState } from 'react';
import { DOJO_SYNC_EVENT, dojoSyncStatus, type DojoSyncStatus } from '../../storage/dojo';
import { Frame, type SyncState } from '../Frame';
import { createPortal } from 'react-dom';
import { mountDojo } from './engine';
import { TodayStrip, type DojoAccount } from './TodayStrip';
import './dojo.css';

const SYNC: Record<DojoSyncStatus, SyncState | undefined> = { device: undefined, waiting: 'pending', pending: 'pending', synced: 'ok' };

/**
 * The Dojo: the dataset is a separate precached chunk, loaded once.
 * `view` pins one view, for the preview harness. `account` and `onSignIn` feed
 * the lines under the question (TodayStrip.tsx), rendered into the engine's
 * `#tslot`.
 */
export function DojoScreen({
  view,
  uid,
  account,
  onSignIn,
}: {
  view?: string;
  uid?: string | null;
  account?: DojoAccount;
  onSignIn?: () => Promise<void>;
}) {
  const host = useRef<HTMLDivElement>(null);
  const [slot, setSlot] = useState<HTMLElement | null>(null);
  const [text, setText] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const [sync, setSync] = useState(dojoSyncStatus);
  useEffect(() => {
    const on = () => setSync(dojoSyncStatus());
    window.addEventListener(DOJO_SYNC_EVENT, on);
    return () => window.removeEventListener(DOJO_SYNC_EVENT, on);
  }, []);

  useEffect(() => {
    let live = true;
    import('../../data/dojo-dataset.md?raw')
      .then((m) => live && setText(m.default))
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, []);

  // Signed in: merge progress with the account. Loaded lazily so signed-out
  // and preview runs never touch Firestore.
  useEffect(() => {
    if (!uid) return;
    let stop: (() => void) | null = null;
    let live = true;
    let stopEco: (() => void) | null = null;
    void import('../../storage/dojoSync').then((m) => {
      if (live) stop = m.startDojoSync(uid);
    });
    // Nexo's plan target and the eco/jlpt summary (storage/dojoEco.ts).
    void import('../../storage/dojoEco').then((m) => {
      if (live) stopEco = m.startDojoEco(uid);
    });
    return () => {
      live = false;
      stop?.();
      stopEco?.();
    };
  }, [uid]);

  useEffect(() => {
    if (text === null || !host.current) return;
    const stop = mountDojo(host.current, text, view);
    setSlot(host.current.querySelector<HTMLElement>('#tslot'));
    return () => {
      setSlot(null);
      stop();
    };
  }, [text, view]);

  return (
    <Frame tab="dojo" sync={SYNC[sync]}>
      <main className="dojo" ref={host}>
        {text === null && <p className="empty">{failed ? 'The dataset did not load. Reload to try again.' : 'Loading…'}</p>}
      </main>
      {slot && createPortal(<TodayStrip account={account} onSignIn={onSignIn} />, slot)}
    </Frame>
  );
}
