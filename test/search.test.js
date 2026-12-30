import { InvertedIndex } from '../src/index/invertedIndex.js';
import { search } from '../src/search/search.js';

function buildIndex() {
  const index = new InvertedIndex();
  index.addDocument('Doc 0', 'cat sat on the mat');
  index.addDocument('Doc 1', 'dog saw the cat');
  index.addDocument('Doc 2', 'dog and bird');
  return index;
}

const ids = (results) => results.map((r) => r.docId).sort();

test('finds every document containing a single term', () => {
  expect(ids(search(buildIndex(), 'cat'))).toEqual([0, 1]);
});

test('the query is cleaned like documents (cats finds cat)', () => {
  expect(ids(search(buildIndex(), 'Cats'))).toEqual([0, 1]);
});

test('AND mode (default) needs every term', () => {
  expect(ids(search(buildIndex(), 'dog cat'))).toEqual([1]);
});

test('OR mode returns any match, best first', () => {
  const results = search(buildIndex(), 'dog cat', { mode: 'or' });
  expect(ids(results)).toEqual([0, 1, 2]);
  expect(results[0].docId).toBe(1);
  expect(results[0].title).toBe('Doc 1');
});

test('a document repeating the term ranks higher', () => {
  const index = new InvertedIndex();
  index.addDocument('A', 'cat dog');
  index.addDocument('B', 'cat cat cat');
  expect(search(index, 'cat')[0].docId).toBe(1);
});

test('a rare term outweighs a common one', () => {
  const index = new InvertedIndex();
  index.addDocument('A', 'apple');
  index.addDocument('B', 'apple');
  index.addDocument('C', 'apple');
  index.addDocument('D', 'zebra');
  expect(search(index, 'apple zebra', { mode: 'or' })[0].docId).toBe(3);
});

test('k limits the number of results', () => {
  const results = search(buildIndex(), 'dog cat', { mode: 'or', k: 2 });
  expect(results).toHaveLength(2);
});

test('empty, stop-word-only and invalid queries return nothing', () => {
  const index = buildIndex();
  expect(search(index, '')).toEqual([]);
  expect(search(index, 'the')).toEqual([]);
  expect(search(index, null)).toEqual([]);
});

test('an unknown term in AND mode returns nothing', () => {
  expect(search(buildIndex(), 'cat zebra')).toEqual([]);
});

test('repeating a query term does not change the results', () => {
  const index = buildIndex();
  expect(search(index, 'cat cat')).toEqual(search(index, 'cat'));
});