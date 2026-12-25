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

test('stems words to their root form', () => {
  expect(analyze('The cats are running')).toEqual([
    { term: 'cat', position: 1 },
    { term: 'run', position: 3 },
  ]);
});

test('different forms of a word become the same term', () => {
  expect(analyze('connected connection connecting')).toEqual([
    { term: 'connect', position: 0 },
    { term: 'connect', position: 1 },
    { term: 'connect', position: 2 },
  ]);
});