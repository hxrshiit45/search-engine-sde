import { MinHeap, topK } from '../src/ranking/minHeap.js';

const make = (docId, score) => ({ docId, score });

test('pop returns items from smallest score to largest', () => {
  const heap = new MinHeap();
  [5, 1, 4, 2, 3].forEach((s, i) => heap.push(make(i, s)));

  const scores = [];
  while (heap.size > 0) {
    scores.push(heap.pop().score);
  }
  expect(scores).toEqual([1, 2, 3, 4, 5]);
});

test('peek shows the smallest without removing it', () => {
  const heap = new MinHeap();
  heap.push(make(0, 8));
  heap.push(make(1, 3));

  expect(heap.peek().score).toBe(3);
  expect(heap.size).toBe(2);
});

test('pop on an empty heap returns undefined', () => {
  const heap = new MinHeap();
  expect(heap.pop()).toBeUndefined();
});

test('handles equal scores', () => {
  const heap = new MinHeap();
  heap.push(make(0, 2));
  heap.push(make(1, 2));
  heap.push(make(2, 2));

  expect(heap.pop().score).toBe(2);
  expect(heap.pop().score).toBe(2);
  expect(heap.pop().score).toBe(2);
  expect(heap.size).toBe(0);
});

test('topK returns the best k items, highest score first', () => {
  const items = [3, 9, 1, 7, 5, 8].map((s, i) => make(i, s));
  const best = topK(items, 3);

  expect(best.map((x) => x.score)).toEqual([9, 8, 7]);
});

test('topK with k larger than the list returns everything, sorted', () => {
  const items = [2, 6, 4].map((s, i) => make(i, s));

  expect(topK(items, 10).map((x) => x.score)).toEqual([6, 4, 2]);
});

test('topK with k of 0 returns an empty list', () => {
  expect(topK([make(0, 5)], 0)).toEqual([]);
});