import { useEffect, useState } from 'react';

/**
 * Hash routes, the deep links Nexo uses (CONTRACT 10.2):
 * `#/today`, `#/books`, `#/book/<id>`, plus `#/session` for the practice in progress.
 */
export type Route =
  | { name: 'today' }
  | { name: 'books' }
  | { name: 'book'; id: string }
  | { name: 'session' };

export function parseRoute(hash: string): Route {
  const h = hash.replace(/^#\/?/, '');
  const [head, arg] = h.split('/');
  if (head === 'books') return { name: 'books' };
  if (head === 'book' && arg) return { name: 'book', id: decodeURIComponent(arg) };
  if (head === 'session') return { name: 'session' };
  return { name: 'today' };
}

export function useRoute(): Route {
  const [route, setRoute] = useState(() => parseRoute(window.location.hash));
  useEffect(() => {
    const on = () => {
      setRoute(parseRoute(window.location.hash));
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
}

export function go(hash: string): void {
  if (window.location.hash !== hash) window.location.hash = hash;
}
