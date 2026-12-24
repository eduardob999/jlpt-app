import { ECO_APPS, planFor, type EcoStudyPlan } from './contract.ts';
import { leftToday } from './today.ts';

export interface NextStep {
  label: string;
  href: string;
}

/**
 * One study session across the two apps (CONTRACT 10.5): with today's JLPT questions done, on to Kanjiba when Nexo
 * planned it and this device has not seen it finished. Kanjiba does the same the other way round.
 */
export function nextStudyStep(met: boolean, plan: EcoStudyPlan | null, now: number): NextStep | null {
  const k = planFor(plan, 'kanjiba', now);
  if (!met || !k || k.minutes <= 0) return null;
  const left = leftToday('kanjiba', k.maxItems, now);
  if (left === 0) return null;
  return { label: `Next: Kanjiba · ${left} ${left === 1 ? 'question' : 'questions'}`, href: `${ECO_APPS.kanjiba.base}?from=nexo#/study.practice` };
}
