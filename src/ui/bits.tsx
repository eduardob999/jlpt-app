import { useEffect, useId, useRef, useState } from 'react';
import { percent, type Range, type ScoredAttempt } from '../domain/book';

/** Re-renders every `ms` while mounted; returns the current time. */
export function useNow(ms: number, fixed?: number): number {
  const [now, setNow] = useState(() => fixed ?? Date.now());
  useEffect(() => {
    if (fixed !== undefined) return;
    const t = window.setInterval(() => setNow(Date.now()), ms);
    return () => window.clearInterval(t);
  }, [ms, fixed]);
  return fixed ?? now;
}

export function formatClock(secs: number): string {
  const s = Math.max(0, Math.floor(secs));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = String(s % 60).padStart(2, '0');
  return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${ss}` : `${m}:${ss}`;
}

export function formatDay(ms: number): string {
  return new Date(ms).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: '2-digit', timeZone: 'Asia/Tokyo' });
}

/**
 * The last few scores as a tiny line, with the 75% pass line dashed. Reads as
 * "above or below the bar" at a glance; the numbers sit beside it in text.
 */
export function Sparkline({ attempts, width = 72, height = 24 }: { attempts: ScoredAttempt[]; width?: number; height?: number }) {
  if (attempts.length === 0) return <span className="spark spark--empty" aria-hidden="true" />;
  const pad = 3;
  const xs = (i: number) => (attempts.length === 1 ? width / 2 : pad + (i * (width - 2 * pad)) / (attempts.length - 1));
  const ys = (p: number) => pad + ((100 - p) * (height - 2 * pad)) / 100;
  const pts = attempts.map((a, i) => `${xs(i).toFixed(1)},${ys(percent(a)).toFixed(1)}`).join(' ');
  const label = `Last ${attempts.length}: ${attempts.map((a) => `${Math.round(percent(a))}%`).join(', ')}`;
  return (
    <svg className="spark" width={width} height={height} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label}>
      <line x1={0} x2={width} y1={ys(75)} y2={ys(75)} className="spark__bar" />
      {attempts.length > 1 && <polyline points={pts} className="spark__line" />}
      {attempts.map((a, i) => (
        <circle key={i} cx={xs(i)} cy={ys(percent(a))} r={2.6} className={percent(a) >= 75 ? 'spark__dot' : 'spark__dot spark__dot--low'} />
      ))}
    </svg>
  );
}

export function ScoreChips({ attempts }: { attempts: ScoredAttempt[] }) {
  return (
    <span className="chips">
      {attempts.map((a, i) => (
        <span key={i} className={percent(a) >= 75 ? 'chip chip--ok' : 'chip chip--low'} title={`§${a.n} ${a.score}/${a.max}`}>
          {Math.round(percent(a))}
        </span>
      ))}
    </span>
  );
}

type RangeValue = Range | null | 'invalid';

function toStr(r: Range | null, k: 'from' | 'to'): string {
  return r ? String(r[k]) : '';
}

/**
 * Two page numbers, "from" and "to". Emits a Range, null when both are blank,
 * or 'invalid'. Typing only "from" means a single page.
 */
export function RangeField({
  label,
  value,
  onChange,
  required = false,
}: {
  label: string;
  value: Range | null;
  onChange: (v: RangeValue) => void;
  required?: boolean;
}) {
  const id = useId();
  const [from, setFrom] = useState(toStr(value, 'from'));
  const [to, setTo] = useState(toStr(value, 'to'));
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const f = from.trim();
    const t = to.trim();
    if (!f && !t) return onChange(null);
    const a = Number(f || t);
    const b = Number(t || f);
    onChange(Number.isInteger(a) && Number.isInteger(b) && a >= 1 && b >= a ? { from: a, to: b } : 'invalid');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [from, to]);
  const bad = (() => {
    const f = from.trim();
    const t = to.trim();
    if (!f && !t) return required;
    const a = Number(f || t);
    const b = Number(t || f);
    return !(Number.isInteger(a) && Number.isInteger(b) && a >= 1 && b >= a);
  })();
  return (
    <fieldset className="range" data-bad={bad && (from !== '' || to !== '') ? '' : undefined}>
      <legend>{label}</legend>
      <label htmlFor={`${id}-f`} className="sr">
        {label}, first page
      </label>
      <input id={`${id}-f`} inputMode="numeric" pattern="[0-9]*" placeholder="from" value={from} onChange={(e) => setFrom(e.target.value)} />
      <span aria-hidden="true">to</span>
      <label htmlFor={`${id}-t`} className="sr">
        {label}, last page
      </label>
      <input id={`${id}-t`} inputMode="numeric" pattern="[0-9]*" placeholder="to" value={to} onChange={(e) => setTo(e.target.value)} />
    </fieldset>
  );
}
