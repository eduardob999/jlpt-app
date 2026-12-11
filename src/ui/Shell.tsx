import type { ReactNode } from 'react';
import { BackToNexo } from '../eco/BackToNexo';
import type { Route } from './route';

export type SyncState = 'ok' | 'pending' | 'offline' | 'error';

const SYNC_LABEL: Record<SyncState, string> = {
  ok: 'Synced',
  pending: 'Saving',
  offline: 'Offline',
  error: 'Not synced',
};

export function Shell({
  route,
  sync,
  user,
  onSignOut,
  children,
}: {
  route: Route['name'];
  sync: SyncState;
  user: { name: string };
  onSignOut: () => void;
  children: ReactNode;
}) {
  const tab = route === 'book' ? 'books' : route === 'session' ? 'today' : route;
  return (
    <div className="shell">
      <header className="bar">
        <BackToNexo />
        <a className="brand" href="#/today">
          JLPT
        </a>
        <nav className="tabs" aria-label="Main">
          <a href="#/today">Dojo</a>
          <a href="#/workbooks" aria-current={tab === 'today' ? 'page' : undefined}>
            Workbooks
          </a>
          <a href="#/books" aria-current={tab === 'books' ? 'page' : undefined}>
            Books
          </a>
        </nav>
        <span className="eco-sync" data-state={sync === 'ok' ? undefined : sync} title={SYNC_LABEL[sync]}>
          <span className="sr">{SYNC_LABEL[sync]}</span>
        </span>
      </header>
      <main className="main">{children}</main>
      {route === 'books' && (
        <footer className="foot muted small">
          <span>{user.name}</span>
          <button type="button" className="link" onClick={onSignOut}>
            Sign out
          </button>
          <span className="num">v{__APP_VERSION__}</span>
        </footer>
      )}
    </div>
  );
}
