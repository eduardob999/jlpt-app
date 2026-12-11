import { useEffect, useRef, useState } from 'react';
import { mountDojo } from './engine';
import './dojo.css';

/** The Dojo: the dataset is a separate precached chunk, loaded once. */
export function DojoScreen() {
  const host = useRef<HTMLDivElement>(null);
  const [text, setText] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let live = true;
    import('../../data/dojo-dataset.md?raw')
      .then((m) => live && setText(m.default))
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, []);

  useEffect(() => {
    if (text === null || !host.current) return;
    return mountDojo(host.current, text);
  }, [text]);

  return (
    <div className="dojo" ref={host}>
      {text === null && <p className="empty">{failed ? 'The dataset did not load. Reload to try again.' : 'Loading…'}</p>}
    </div>
  );
}
