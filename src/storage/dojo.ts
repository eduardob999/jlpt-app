/**
 * Dojo progress and an optional dataset of his own, both in localStorage
 * (`jlpt:dojo`, `jlpt:dojo-data`). Firestore sync is milestone M2.
 */
import { reviveState, type DojoState } from '../domain/dojo';

const KEY = 'jlpt:dojo';
const DATA_KEY = 'jlpt:dojo-data';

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
