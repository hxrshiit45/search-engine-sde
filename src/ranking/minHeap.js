export class MinHeap {
  constructor() {
    this.items = [];
  }

  get size() {
    return this.items.length;
  }

  peek() {
    return this.items[0];
  }

  push(item) {
    this.items.push(item);
    this.siftUp(this.items.length - 1);
  }

  pop() {
    if (this.items.length === 0) {
      return undefined;
    }
    const smallest = this.items[0];
    const last = this.items.pop();
    if (this.items.length > 0) {
      this.items[0] = last;
      this.siftDown(0);
    }
    return smallest;
  }

  // Move the item at index i UP while it is smaller than its parent
  siftUp(i) {
    while (i > 0) {
      const parent = Math.floor((i - 1) / 2);
      if (this.items[parent].score <= this.items[i].score) {
        break;
      }
      this.swap(parent, i);
      i = parent;
    }
  }

  // Move the item at index i DOWN while it is bigger than a child
  siftDown(i) {
    const n = this.items.length;
    while (true) {
      const left = 2 * i + 1;
      const right = 2 * i + 2;
      let smallest = i;

      if (left < n && this.items[left].score < this.items[smallest].score) {
        smallest = left;
      }
      if (right < n && this.items[right].score < this.items[smallest].score) {
        smallest = right;
      }
      if (smallest === i) {
        break;
      }
      this.swap(i, smallest);
      i = smallest;
    }
  }

  swap(a, b) {
    [this.items[a], this.items[b]] = [this.items[b], this.items[a]];
  }
}

export function topK(items, k) {
  if (k <= 0) {
    return [];
  }

  const heap = new MinHeap();
  for (const item of items) {
    if (heap.size < k) {
      heap.push(item);
    } else if (item.score > heap.peek().score) {
      heap.pop();
      heap.push(item);
    }
  }

  const result = [];
  while (heap.size > 0) {
    result.push(heap.pop());
  }
  return result.reverse();
}