import { InvertedIndex } from '../src/index/invertedIndex.js';

test('stores term frequency and positions', () => {
  const index = new InvertedIndex();
  index.addDocument('Doc A', 'cat and dog and cat');

  expect(index.getPostings('cat')).toEqual([{ docId: 0, tf: 2, positions: [0, 4] }]);
  expect(index.getPostings('dog')).toEqual([{ docId: 0, tf: 1, positions: [2] }]);
});

test('postings across documents are in docId order', () => {
  const index = new InvertedIndex();
  index.addDocument('A', 'cat dog');
  index.addDocument('B', 'dog bird');

  expect(index.getPostings('dog')).toEqual([
    { docId: 0, tf: 1, positions: [1] },
    { docId: 1, tf: 1, positions: [0] },
  ]);
});

test('unknown term returns an empty list', () => {
  const index = new InvertedIndex();
  index.addDocument('A', 'cat dog');

  expect(index.getPostings('zebra')).toEqual([]);
});

test('tracks corpus statistics', () => {
  const index = new InvertedIndex();
  index.addDocument('A', 'cat dog');
  index.addDocument('B', 'the quick brown fox');

  expect(index.totalDocs).toBe(2);
  expect(index.avgDocLength).toBe(2.5);
  expect(index.vocabularySize).toBe(5);
});

test('handles an empty document', () => {
  const index = new InvertedIndex();
  const id = index.addDocument('Empty', '');

  expect(id).toBe(0);
  expect(index.totalDocs).toBe(1);
  expect(index.avgDocLength).toBe(0);
});