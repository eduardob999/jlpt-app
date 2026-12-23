import { describe, expect, it } from 'vitest';
import { dojoArg, dojoView, isDojoHash, parseRoute } from './route';

describe('parseRoute', () => {
  it('reads the deep links Nexo uses', () => {
    expect(parseRoute('#/today')).toEqual({ name: 'dojo', view: 'mix' });
    expect(parseRoute('')).toEqual({ name: 'dojo', view: 'mix' });
    expect(parseRoute('#/workbooks')).toEqual({ name: 'today' });
    expect(parseRoute('#/books')).toEqual({ name: 'books' });
    expect(parseRoute('#/book/n1-dokkai')).toEqual({ name: 'book', id: 'n1-dokkai' });
    expect(parseRoute('#/session')).toEqual({ name: 'session' });
    expect(parseRoute('#/nonsense')).toEqual({ name: 'dojo', view: 'mix' });
  });

  it('reads Dojo views', () => {
    expect(parseRoute('#/d/duel')).toEqual({ name: 'dojo', view: 'duel' });
    expect(isDojoHash('#/d/data')).toBe(true);
    expect(isDojoHash('#/books')).toBe(false);
    expect(isDojoHash('#/session')).toBe(false);
    expect(dojoView('#/d/star')).toBe('star');
    expect(dojoView('#/today')).toBe('mix');
  });

  it('reads the pattern a map link opens', () => {
    expect(parseRoute('#/d/map/n2_ni_shitemo')).toEqual({ name: 'dojo', view: 'map' });
    expect(dojoArg('#/d/map/n2_ni_shitemo')).toBe('n2_ni_shitemo');
    expect(dojoArg('#/d/map/%E3%81%AB')).toBe('に');
    expect(dojoArg('#/d/map/%E3%8')).toBeNull();
    expect(dojoArg('#/d/map')).toBeNull();
    expect(dojoArg('#/today')).toBeNull();
  });
});
