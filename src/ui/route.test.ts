import { describe, expect, it } from 'vitest';
import { parseRoute } from './route';

describe('parseRoute', () => {
  it('reads the deep links Nexo uses', () => {
    expect(parseRoute('#/today')).toEqual({ name: 'today' });
    expect(parseRoute('')).toEqual({ name: 'today' });
    expect(parseRoute('#/books')).toEqual({ name: 'books' });
    expect(parseRoute('#/book/n1-dokkai')).toEqual({ name: 'book', id: 'n1-dokkai' });
    expect(parseRoute('#/session')).toEqual({ name: 'session' });
    expect(parseRoute('#/nonsense')).toEqual({ name: 'today' });
  });
});
