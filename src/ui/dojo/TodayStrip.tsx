import { useEffect, useState } from 'react';
import { dojoToday, QUESTIONS_PER_MINUTE } from '../../domain/dojoToday';
import { DOJO_MERGED_EVENT, DOJO_PLAN_EVENT, dojoPlan, loadDojoState, onDojoSaved } from '../../storage/dojo';

/** Signed-in state as the Dojo sees it: unknown while auth loads. */
export type DojoAccount = 'loading' | 'out' | 'in';

/**
 * The line under the Dojo's filters: today's question target, progress toward
 * it, and, signed out, a sign-in that does not block practice.
 */
export function TodayStrip({ account, onSignIn }: { account?: DojoAccount | undefined; onSignIn?: (() => Promise<void>) | undefined }) {
  const [g, setG] = useState(() => dojoToday(loadDojoState(), dojoPlan(), Date.now()));
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    const refresh = () => setG(dojoToday(loadDojoState(), dojoPlan(), Date.now()));
    const stop = onDojoSaved(refresh);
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

  const minutes = g.plan ? g.plan.minutes : Math.round(g.target / QUESTIONS_PER_MINUTE);
  const met = g.target > 0 && g.done >= g.target;
  const pct = g.target > 0 ? Math.min(100, Math.round((100 * g.done) / g.target)) : 100;
  const status =
    g.target === 0
      ? 'Rest day. Answers still count.'
      : met
        ? 'Done for today. Extra answers still count.'
        : g.done === 0
          ? 'Answer below to start. Next moves on.'
          : `${g.target - g.done} to go.`;

  return (
    <section className="tstrip" aria-label="Today's target">
      <div className="tstrip__row">
        <p className="tstrip__goal">
          {g.target > 0 ? (
            <>
              <b>Today: {g.target} questions</b>
              <span className="mute"> · about {minutes} min</span>
            </>
          ) : (
            <b>Today: no target</b>
          )}
        </p>
        <span className="tstrip__n">
          <b>{g.done}</b>
          {g.target > 0 ? ` / ${g.target}` : ''}
        </span>
      </div>
      <div
        className="tstrip__bar"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={g.target}
        aria-valuenow={Math.min(g.done, g.target)}
        aria-label="Questions answered today"
      >
        <i style={{ width: `${pct}%` }} data-met={met ? '' : undefined} />
      </div>
      <p className="tstrip__status">
        {g.plan && g.target > 0 ? 'Planned by Nexo. ' : ''}
        {status}
      </p>
      {account === 'out' && (
        <div className="tstrip__acct">
          <span>Progress is kept on this phone. Signing in adds it to your account.</span>
          {onSignIn && (
            <button
              type="button"
              className="btn"
              disabled={busy}
              onClick={() => {
                setBusy(true);
                setErr(null);
                onSignIn()
                  .catch((e: unknown) => setErr(e instanceof Error ? e.message : 'Sign-in failed.'))
                  .finally(() => setBusy(false));
              }}
            >
              {busy ? 'Signing in…' : 'Sign in'}
            </button>
          )}
          {err && <p className="tstrip__err">{err}</p>}
        </div>
      )}
    </section>
  );
}
