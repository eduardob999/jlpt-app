import { doc, setDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { dojoLabels, loadDojoState } from './dojo';
import { buildEcoSummary, ecoWeak, shouldWriteEco, type EcoMemo, type EcoWriteReason, type JlptEcoSummary } from '../domain/ecoSummary';
import { isEcoSummary, type EcoStudyPlan } from '../eco/contract';

/**
 * Writes `users/{uid}/eco/jlpt` for Nexo (CONTRACT 3.4, 10.2).
 *
 * Never reads the server: the Dojo progress is the local working copy (merged
 * with the account by dojoSync.ts), the plan is in memory from its listener,
 * and when this device last wrote is kept in localStorage. Never throws.
 */
const MEMO_KEY = 'jlpt:eco-summary';

function readMemo(): EcoMemo | null {
  try {
    const raw = localStorage.getItem(MEMO_KEY);
    if (!raw) return null;
    const m = JSON.parse(raw) as EcoMemo;
    return typeof m.at === 'number' ? { at: m.at, last: isEcoSummary(m.last) ? (m.last as JlptEcoSummary) : null } : null;
  } catch {
    return null;
  }
}

function writeMemo(m: EcoMemo): void {
  try {
    localStorage.setItem(MEMO_KEY, JSON.stringify(m));
  } catch {
    // Private mode: the throttle resets per page load, still bounded by the reasons.
  }
}

export function maybeWriteEco(
  uid: string,
  reason: EcoWriteReason,
  plan: EcoStudyPlan | null,
  now = Date.now(),
): JlptEcoSummary | null {
  try {
    const dojo = loadDojoState();
    const memo = readMemo();
    // On the workbook screens the dataset is not loaded: keep the list this device last wrote.
    const labels = dojoLabels();
    const weak = labels ? ecoWeak(dojo, labels) : memo?.last?.weak;
    const summary = buildEcoSummary(dojo, plan, now, __APP_VERSION__, weak);
    if (!isEcoSummary(summary) || !shouldWriteEco(reason, memo, summary, now)) return null;
    writeMemo({ at: now, last: summary });
    void setDoc(doc(db, 'users', uid, 'eco', 'jlpt'), JSON.parse(JSON.stringify(summary))).catch((e: unknown) => {
      console.warn('[eco] Summary write failed; it will be retried on the next trigger.', e);
    });
    return summary;
  } catch (e) {
    console.warn('[eco] Summary not built.', e);
    return null;
  }
}
