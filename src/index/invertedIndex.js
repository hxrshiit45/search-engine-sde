import { analyze } from '../analysis/analyzer.js';

export class InvertedIndex {
  constructor() {
    this.postings = new Map(); // term -> list of { docId, tf, positions }
    this.docs = [];            // docs[docId] = { title, length }
    this.totalLength = 0;      // sum of all document lengths
  }

  addDocument(title, text) {
    const docId = this.docs.length;
    const terms = analyze(text);

    // 1. Group this document's positions by term
    const positionsByTerm = new Map();
    for (const { term, position } of terms) {
      if (!positionsByTerm.has(term)) {
        positionsByTerm.set(term, []);
      }
      positionsByTerm.get(term).push(position);
    }

    // 2. Add one entry per term to that term's postings list
    for (const [term, positions] of positionsByTerm) {
      if (!this.postings.has(term)) {
        this.postings.set(term, []);
      }
      this.postings.get(term).push({ docId, tf: positions.length, positions });
    }

    // 3. Remember the document's details
    this.docs.push({ title, length: terms.length });
    this.totalLength += terms.length;

    return docId;
  }

  getPostings(term) {
    return this.postings.get(term) || [];
  }

  get totalDocs() {
    return this.docs.length;
  }

  get avgDocLength() {
    return this.totalDocs === 0 ? 0 : this.totalLength / this.totalDocs;
  }

  get vocabularySize() {
    return this.postings.size;
  }
}