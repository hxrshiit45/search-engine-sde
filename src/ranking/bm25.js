export function createBm25({ k1 = 1.2, b = 0.75 } = {}) {
  return function bm25({ tf, df, totalDocs, docLength, avgDocLength }) {
    const idf = Math.log(1 + (totalDocs - df + 0.5) / (df + 0.5));

    const lengthAdjustment =
      avgDocLength > 0 ? 1 - b + b * (docLength / avgDocLength) : 1;

    const matchStrength = (tf * (k1 + 1)) / (tf + k1 * lengthAdjustment);

    return idf * matchStrength;
  };
}

export const bm25 = createBm25();