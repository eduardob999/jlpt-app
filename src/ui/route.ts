import { useEffect, useState } from 'react';

/**
 * Hash routes, the deep links Nexo uses (CONTRACT 10.2):
 * `#/today` (the Dojo), `#/books`, `#/book/<id>`, plus `#/session` for the
 * workbook practice in progress and `#/workbooks` for the workbook plan.
 * Dojo views are `#/d/<view>`; an empty or unknown hash is the Dojo.
 */
export type Route =
  | { name: 'dojo'; view: string }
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
  if (head === 'workbooks') return { name: 'today' };
  return { name: 'dojo', view: dojoView(hash) };
}

/** True for every hash the Dojo answers: empty, `#/today`, `#/d/<view>` and unknown ones. */
export function isDojoHash(hash: string): boolean {
  return parseRoute(hash).name === 'dojo';
}

/** The Dojo view a hash names; `mix` when it names none. */
export function dojoView(hash: string): string {
  const m = /^#\/?d\/([a-z]+)/.exec(hash);
  return m?.[1] ?? 'mix';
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
