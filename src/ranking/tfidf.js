export function tfidf({ tf, df, totalDocs }) {
  const tfWeight = 1 + Math.log(tf);
  const idf = Math.log(totalDocs / df) + 1;
  return tfWeight * idf;
}