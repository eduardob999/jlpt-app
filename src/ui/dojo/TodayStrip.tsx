import { useState } from 'react';
import { QUESTIONS_PER_MINUTE } from '../../domain/dojoToday';
import { useDojoToday } from './useDojoToday';

/** Signed-in state as the Dojo sees it: unknown while auth loads. */
export type DojoAccount = 'loading' | 'out' | 'in';

/**
 * The lines under a question: what today's target is and who set it, and,
 * signed out, a sign-in that does not block practice. The count itself is in
 * the header (ui/Frame.tsx).
 */
export function TodayStrip({ account, onSignIn }: { account?: DojoAccount | undefined; onSignIn?: (() => Promise<void>) | undefined }) {
  const g = useDojoToday();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const minutes = g.plan ? g.plan.minutes : Math.round(g.target / QUESTIONS_PER_MINUTE);
  return (
    <section className="tstrip" aria-label="Today's target">
      <p>
        {g.target > 0
          ? `Today's target: ${g.target} questions, about ${minutes} min${g.plan ? ', planned by Nexo' : ''}.`
          : 'Rest day. Answers still count.'}
      </p>
      {account === 'out' && (
        <div className="tstrip__acct">
          <span>Progress is kept on this device.{onSignIn ? ' Signing in adds it to your account.' : ''}</span>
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
