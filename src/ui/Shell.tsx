import type { ReactNode } from 'react';
import { Frame, type SyncState } from './Frame';
import type { Route } from './route';

export type { SyncState };

/** The workbook screens inside the shared frame. */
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
  return (
    <Frame tab={route === 'books' || route === 'book' ? 'books' : 'workbooks'} sync={sync}>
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
    </Frame>
  );
}
