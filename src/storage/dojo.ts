/**
 * Dojo progress and an optional dataset of his own, both in localStorage
 * (`jlpt:dojo`, `jlpt:dojo-data`). localStorage is always the working copy,
 * so drills run signed out and offline; when signed in, dojoSync.ts merges it
 * with `users/{uid}/jlptDojo/progress`.
 */
import { reviveState, type DojoState } from '../domain/dojo';
import type { PatternLabel } from '../domain/ecoSummary';
import type { EcoStudyPlan } from '../eco/contract';

const KEY = 'jlpt:dojo';
const DATA_KEY = 'jlpt:dojo-data';

/** Fired on window after progress changed from outside the Dojo (a sync merge or an import). */
export const DOJO_MERGED_EVENT = 'jlpt:dojo-merged';

/** Where progress is kept: this device only, or merged with the account. */
export type DojoSyncStatus = 'device' | 'waiting' | 'pending' | 'synced';
let syncStatus: DojoSyncStatus = 'device';
export const dojoSyncStatus = (): DojoSyncStatus => syncStatus;
export const DOJO_SYNC_EVENT = 'jlpt:dojo-sync';
export function setDojoSyncStatus(s: DojoSyncStatus): void {
  if (s === syncStatus) return;
  syncStatus = s;
  window.dispatchEvent(new CustomEvent(DOJO_SYNC_EVENT));
}

/** Pattern names from the loaded dataset, for the Nexo summary; null until the Dojo has been opened. */
let labels: PatternLabel | null = null;
export const dojoLabels = (): PatternLabel | null => labels;
export function setDojoLabels(fn: PatternLabel): void {
  labels = fn;
}

/** Nexo's plan doc as last seen (signed in only); the Dojo header shows its target. */
export const DOJO_PLAN_EVENT = 'jlpt:dojo-plan';
let plan: EcoStudyPlan | null = null;
export const dojoPlan = (): EcoStudyPlan | null => plan;
export function setDojoPlan(p: EcoStudyPlan | null): void {
  plan = p;
  window.dispatchEvent(new CustomEvent(DOJO_PLAN_EVENT));
}

type Listener = (s: DojoState) => void;
const listeners = new Set<Listener>();

/** Called after every local save; the sync uses it to schedule a write. */
export function onDojoSaved(fn: Listener): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function loadDojoState(): DojoState {
  try {
    const raw = localStorage.getItem(KEY);
    return reviveState(raw ? JSON.parse(raw) : null);
  } catch {
    return reviveState(null);
  }
}

export function saveDojoState(s: DojoState): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    // storage full or blocked: progress stays in memory for this visit
  }
  for (const fn of listeners) fn(s);
}

/** Stores progress merged from elsewhere and tells the running Dojo to reload it. */
export function replaceDojoState(s: DojoState): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    // as above
  }
  window.dispatchEvent(new CustomEvent(DOJO_MERGED_EVENT));
}

export function loadCustomDataset(): string | null {
  try {
    return localStorage.getItem(DATA_KEY);
  } catch {
    return null;
  }
}

/** False when the browser refused to store it. */
export function saveCustomDataset(text: string): boolean {
  try {
    localStorage.setItem(DATA_KEY, text);
    return true;
  } catch {
    return false;
  }
}

export function clearCustomDataset(): void {
  try {
    localStorage.removeItem(DATA_KEY);
  } catch {
    // nothing stored
  }
}
