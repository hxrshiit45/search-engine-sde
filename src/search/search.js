import { analyze } from '../analysis/analyzer.js';
import { tfidf } from '../ranking/tfidf.js';
import { topK } from '../ranking/minHeap.js';

export function search(index, query, { k = 10, mode = 'and', scorer = tfidf } = {}) {
  // 1. Clean the query exactly like documents, and remove repeated terms
  const terms = [...new Set(analyze(query).map((t) => t.term))];
  if (terms.length === 0) {
    return [];
  }

  // 2. Walk each term's postings, adding up scores per document
  const scores = new Map();
  const matched = new Map();

  for (const term of terms) {
    const postings = index.getPostings(term);
    const df = postings.length;

    for (const { docId, tf } of postings) {
      const score = scorer({
        tf,
        df,
        totalDocs: index.totalDocs,
        docLength: index.docs[docId].length,
        avgDocLength: index.avgDocLength,
      });
      scores.set(docId, (scores.get(docId) || 0) + score);
      matched.set(docId, (matched.get(docId) || 0) + 1);
    }
  }

  // 3. In AND mode, keep only documents that matched every term
  const candidates = [];
  for (const [docId, score] of scores) {
    if (mode === 'and' && matched.get(docId) < terms.length) {
      continue;
    }
    candidates.push({ docId, score });
  }

  // 4. Pick the best k and add titles
  return topK(candidates, k).map(({ docId, score }) => ({
    docId,
    title: index.docs[docId].title,
    score,
  }));
}