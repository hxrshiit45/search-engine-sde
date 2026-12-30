import { tfidf } from '../src/ranking/tfidf.js';

test('a rarer term scores higher', () => {
  const rare = tfidf({ tf: 1, df: 1, totalDocs: 100 });
  const common = tfidf({ tf: 1, df: 50, totalDocs: 100 });
  expect(rare).toBeGreaterThan(common);
});

test('more occurrences score higher', () => {
  const once = tfidf({ tf: 1, df: 5, totalDocs: 100 });
  const many = tfidf({ tf: 5, df: 5, totalDocs: 100 });
  expect(many).toBeGreaterThan(once);
});

test('a term in every document still scores above zero', () => {
  expect(tfidf({ tf: 1, df: 10, totalDocs: 10 })).toBeGreaterThan(0);
});

test('matches a hand calculation', () => {
  // tf = 2, df = 2, N = 10: (1 + ln 2) * (ln 5 + 1) = 1.6931 * 2.6094 = 4.418
  expect(tfidf({ tf: 2, df: 2, totalDocs: 10 })).toBeCloseTo(4.418, 2);
});