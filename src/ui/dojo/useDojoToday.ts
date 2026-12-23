import { useEffect, useState } from 'react';
import { dojoToday, type DojoToday } from '../../domain/dojoToday';
import { DOJO_MERGED_EVENT, DOJO_PLAN_EVENT, dojoPlan, loadDojoState, onDojoSaved } from '../../storage/dojo';

const read = (): DojoToday => dojoToday(loadDojoState(), dojoPlan(), Date.now());

/** Today's Dojo target and count, kept current as answers are saved, merged or planned. */
export function useDojoToday(): DojoToday {
  const [g, setG] = useState(read);
  useEffect(() => {
    const refresh = () => setG(read());
    refresh();
    const stop = onDojoSaved((s) => setG(dojoToday(s, dojoPlan(), Date.now())));
    window.addEventListener(DOJO_MERGED_EVENT, refresh);
    window.addEventListener(DOJO_PLAN_EVENT, refresh);
    const t = window.setInterval(refresh, 60_000);
    return () => {
      stop();
      window.removeEventListener(DOJO_MERGED_EVENT, refresh);
      window.removeEventListener(DOJO_PLAN_EVENT, refresh);
      window.clearInterval(t);
    };
  }, []);
  return g;
}
