import { useEffect, useState } from 'react';
import { onServiceWorkerUpdate } from '../pwa/registerServiceWorker';

/** Offers a new version once its files are on the device. An answer on screen is saved before the reload. */
export function UpdateBar({ preview = false }: { preview?: boolean }) {
  const [apply, setApply] = useState<(() => void) | null>(preview ? () => () => {} : null);
  useEffect(() => (preview ? undefined : onServiceWorkerUpdate((fn) => setApply(() => fn))), [preview]);
  if (!apply) return null;
  return (
    <div className="update" role="status">
      <span>A new version is ready</span>
      <button type="button" className="btn btn--primary btn--sm" onClick={apply}>
        Update
      </button>
      <button type="button" className="btn btn--quiet btn--sm" onClick={() => setApply(null)}>
        Later
      </button>
    </div>
  );
}
