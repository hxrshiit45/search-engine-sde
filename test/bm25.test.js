import { bm25, createBm25 } from '../src/ranking/bm25.js';
import { InvertedIndex } from '../src/index/invertedIndex.js';
import { search } from '../src/search/search.js';

const base = { tf: 3, df: 5, totalDocs: 100, docLength: 50, avgDocLength: 50 };

test('matches a hand calculation', () => {
  // tf=2, df=2, N=10, average-length document:
  // idf = ln(1 + 8.5/2.5) = ln(4.4) = 1.4816
  // fraction = (2 * 2.2) / (2 + 1.2) = 1.375
  // score = 1.4816 * 1.375 = 2.037
  const score = bm25({ tf: 2, df: 2, totalDocs: 10, docLength: 10, avgDocLength: 10 });
  expect(score).toBeCloseTo(2.037, 2);
});

test('a rarer term scores higher', () => {
  expect(bm25({ ...base, df: 1 })).toBeGreaterThan(bm25({ ...base, df: 50 }));
});

test('a longer document scores lower than a shorter one', () => {
  const short = bm25({ ...base, docLength: 10 });
  const long = bm25({ ...base, docLength: 1000 });
  expect(short).toBeGreaterThan(long);
});

test('with b = 0, document length is ignored', () => {
  const noLength = createBm25({ b: 0 });
  const short = noLength({ ...base, docLength: 10 });
  const long = noLength({ ...base, docLength: 1000 });
  expect(short).toBeCloseTo(long, 10);
});

test('extra mentions give diminishing returns', () => {
  const early = bm25({ ...base, tf: 2 }) - bm25({ ...base, tf: 1 });
  const late = bm25({ ...base, tf: 51 }) - bm25({ ...base, tf: 50 });
  expect(early).toBeGreaterThan(late);
});

test('score never passes the ceiling idf * (k1 + 1)', () => {
  const idf = Math.log(1 + (100 - 5 + 0.5) / (5 + 0.5));
  expect(bm25({ ...base, tf: 1000000 })).toBeLessThan(idf * 2.2);
});

test('a term in every document still scores above zero', () => {
  expect(bm25({ ...base, df: 100 })).toBeGreaterThan(0);
});

test('k1 can be changed', () => {
  const stricter = createBm25({ k1: 2 });
  expect(stricter(base)).not.toBeCloseTo(bm25(base), 3);
});

function buildLengthIndex() {
  const index = new InvertedIndex();
  index.addDocument('Short', 'cat bird');
  index.addDocument(
    'Long',
    'cat apple banana cherry grape lemon mango melon peach plum berry'
  );
  return index;
}

test('BM25 ranks the short focused document first', () => {
  const results = search(buildLengthIndex(), 'cat', { scorer: bm25 });
  expect(results[0].docId).toBe(0);
});

test('TF-IDF cannot tell the two apart', () => {
  const results = search(buildLengthIndex(), 'cat');
  expect(results[0].score).toBeCloseTo(results[1].score, 10);
});