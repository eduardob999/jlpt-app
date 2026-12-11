/**
 * The practice in progress, kept in localStorage (`jlpt:session`) so a reload,
 * a phone call or a closed tab does not lose the timer or the typed ranges.
 */
import type { Range } from '../domain/book';

export type Step = 'setup' | 'questions' | 'solutions' | 'score' | 'result';

export interface SessionDraft {
  bookId: string;
  /** The section being practised. */
  n: number;
  step: Step;
  startedAt: number | null;
  answeredAt: number | null;
  /** Answer pages of this section, if he had to enter them. */
  thisA: Range | null;
  nextQ: Range | null;
  nextA: Range | null;
  score: string;
  max: string;
}

const KEY = 'jlpt:session';

export function loadDraft(): SessionDraft | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const d = JSON.parse(raw) as SessionDraft;
    return typeof d.bookId === 'string' && typeof d.n === 'number' ? d : null;
  } catch {
    return null;
  }
}

export function saveDraft(d: SessionDraft | null): void {
  try {
    if (d) localStorage.setItem(KEY, JSON.stringify(d));
    else localStorage.removeItem(KEY);
  } catch {
    /* private mode: the session still works, it just does not survive a reload */
  }
}
