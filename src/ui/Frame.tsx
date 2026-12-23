import type { ReactNode } from 'react';
import { BackToNexo } from '../eco/BackToNexo';
import { useDojoToday } from './dojo/useDojoToday';

export type SyncState = 'ok' | 'pending' | 'offline' | 'error';

const SYNC_LABEL: Record<SyncState, string> = {
  ok: 'Synced',
  pending: 'Saving',
  offline: 'Offline',
  error: 'Not synced',
};

export type Tab = 'dojo' | 'workbooks' | 'books';

const icon = (d: ReactNode) => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d}
  </svg>
);

const TABS: { id: Tab; href: string; label: string; icon: ReactNode }[] = [
  // A torii: the Dojo.
  { id: 'dojo', href: '#/today', label: 'Dojo', icon: icon(<path d="M3 5.5c6 1.6 12 1.6 18 0M5 10h14M7.5 6.6V20M16.5 6.6V20M12 7v3" />) },
  { id: 'workbooks', href: '#/workbooks', label: 'Workbooks', icon: icon(<path d="M5 4h9l5 5v11H5zM14 4v5h5M8.5 13.5l2 2 4-4" />) },
  { id: 'books', href: '#/books', label: 'Books', icon: icon(<path d="M4 5h4v15H4zM8 5h4v15H8zM13.5 5.8l3.8-1 3.7 14.4-3.8 1z" />) },
];

/** Today's Dojo count, on every screen; it opens the day's recap. */
function TodayPill() {
  const g = useDojoToday();
  const met = g.target > 0 && g.done >= g.target;
  const f = g.target > 0 ? Math.min(1, g.done / g.target) : 1;
  const c = 2 * Math.PI * 8;
  return (
    <a className="today" href="#/d/today" data-met={met ? '' : undefined} aria-label={g.target > 0 ? `Dojo today: ${g.done} of ${g.target} questions` : `Dojo today: ${g.done} questions, rest day`}>
      <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
        <circle cx="10" cy="10" r="8" className="today__track" />
        <circle cx="10" cy="10" r="8" className="today__fill" strokeDasharray={`${(f * c).toFixed(2)} ${c.toFixed(2)}`} transform="rotate(-90 10 10)" />
        {met && <path d="M6.6 10.3l2.3 2.3 4.4-4.8" className="today__tick" />}
      </svg>
      <span className="num">
        <b>{g.done}</b>
        {g.target > 0 ? `/${g.target}` : ''}
      </span>
    </a>
  );
}

/** The one frame every screen sits in: header, the three tabs, and the screen. */
export function Frame({ tab, sync, children }: { tab: Tab; sync?: SyncState | undefined; children: ReactNode }) {
  return (
    <div className="shell">
      <header className="bar">
        <BackToNexo />
        <a className="brand" href="#/today">
          JLPT
        </a>
        <span className="bar__gap" />
        <TodayPill />
        {sync && (
          <span className="eco-sync" data-state={sync === 'ok' ? undefined : sync} title={SYNC_LABEL[sync]}>
            <span className={sync === 'ok' ? 'sr' : 'eco-sync__t'}>{SYNC_LABEL[sync]}</span>
          </span>
        )}
      </header>
      {children}
      <nav className="tabbar" aria-label="Main">
        {TABS.map((t) => (
          <a key={t.id} href={t.href} aria-current={t.id === tab ? 'page' : undefined}>
            {t.icon}
            <span>{t.label}</span>
          </a>
        ))}
      </nav>
    </div>
  );
}
