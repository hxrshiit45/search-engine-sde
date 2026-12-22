export function tokenize(text) {
  // 1. Stop early if the input is not text
  if (typeof text !== 'string') {
    return [];
  }

  // 2. Split accented letters into letter + accent
  const normalized = text.normalize('NFKD');

  // 3. Delete the accents
  const withoutAccents = normalized.replace(/[\u0300-\u036f]/g, '');

  // 4. Make everything lowercase
  const lowercased = withoutAccents.toLowerCase();

  // 5. Delete apostrophes
  const withoutApostrophes = lowercased.replace(/['’]/g, '');

  // 6. Pick out the words, or return an empty list if there are none
  return withoutApostrophes.match(/[\p{L}\p{M}\p{N}]+/gu) || [];
}