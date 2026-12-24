import { expect, it } from 'vitest';
import { groupName } from './groupName';

it('names a meaning group in plain words and leaves anything else alone', () => {
  expect(groupName('example-listing')).toBe('Example listing');
  expect(groupName('time')).toBe('Time');
  expect(groupName('て-form')).toBe('て-form');
  expect(groupName('')).toBe('');
});
