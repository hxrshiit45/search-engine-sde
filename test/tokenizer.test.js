import { tokenize } from '../src/analysis/tokenizer.js';

test('lowercases and removes punctuation', () => {
  expect(tokenize('Hello, World!')).toEqual(['hello', 'world']);
});

test('removes accents', () => {
  expect(tokenize('Café')).toEqual(['cafe']);
});

test('joins apostrophes, splits hyphens', () => {
  expect(tokenize("don't state-of-the-art")).toEqual(['dont', 'state', 'of', 'the', 'art']);
});

test('handles empty or invalid input', () => {
  expect(tokenize('')).toEqual([]);
  expect(tokenize(null)).toEqual([]);
});