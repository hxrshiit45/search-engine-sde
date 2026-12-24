import { analyze } from '../src/analysis/analyzer.js';

test('removes stop words and keeps original positions', () => {
  expect(analyze('The cat and the hat')).toEqual([
    { term: 'cat', position: 1 },
    { term: 'hat', position: 4 },
  ]);
});

test('leaves a gap where stop words were removed', () => {
  expect(analyze('state of the art')).toEqual([
    { term: 'state', position: 0 },
    { term: 'art', position: 3 },
  ]);
});

test('returns empty list for empty or all-stop-word text', () => {
  expect(analyze('')).toEqual([]);
  expect(analyze('to be or not to be')).toEqual([]);
});

test('handles invalid input', () => {
  expect(analyze(null)).toEqual([]);
});