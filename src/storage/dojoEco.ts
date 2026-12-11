import { dojoDoneOn, dojoToday } from '../domain/dojoToday';
import { watchPlan } from './books';
import { DOJO_MERGED_EVENT, onDojoSaved, setDojoPlan } from './dojo';
import { maybeWriteEco } from './eco';
import type { EcoStudyPlan } from '../eco/contract';

/**
 * Signed in on the Dojo: follows Nexo's plan (so the header shows its target)
 * and keeps `users/{uid}/eco/jlpt` current from Dojo answers (CONTRACT 3.4).
 * The write that reaches the target is immediate; other answers are throttled
 * to one write per ten minutes, plus one when the page is hidden.
 */
export function startDojoEco(uid: string): () => void {
  let plan: EcoStudyPlan | null = null;
  let opened = false;
  let openTimer: number | undefined;
  const unsubPlan = watchPlan(uid, (p) => {
    plan = p;
    setDojoPlan(p);
    if (!opened) {
      opened = true;
      openTimer = window.setTimeout(() => maybeWriteEco(uid, 'open', plan), 3000);
    }
  });
  const unsubSave = onDojoSaved((s) => {
    const now = Date.now();
    const t = dojoToday(s, plan, now);
    maybeWriteEco(uid, t.target > 0 && dojoDoneOn(s, now) === t.target ? 'round-end' : 'hidden', plan, now);
  });
  const onMerged = (): void => {
    if (opened) maybeWriteEco(uid, 'hidden', plan);
  };
  const onHide = (): void => {
    if (document.visibilityState === 'hidden' && opened) maybeWriteEco(uid, 'hidden', plan);
  };
  window.addEventListener(DOJO_MERGED_EVENT, onMerged);
  document.addEventListener('visibilitychange', onHide);
  return () => {
    window.clearTimeout(openTimer);
    unsubPlan();
    unsubSave();
    window.removeEventListener(DOJO_MERGED_EVENT, onMerged);
    document.removeEventListener('visibilitychange', onHide);
    setDojoPlan(null);
  };
}
