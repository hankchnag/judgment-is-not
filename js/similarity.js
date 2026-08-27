/**
 * similarity.js
 * Client-side text similarity calculation using character n-grams and term overlap.
 * Transparent, deterministic, and works seamlessly for both EN and ZH-Hant.
 */

(function (window) {
  'use strict';

  const stopWordsEn = new Set([
    'a', 'an', 'the', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'with',
    'by', 'of', 'from', 'as', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
    'have', 'has', 'had', 'do', 'does', 'did', 'that', 'this', 'these', 'those',
    'it', 'its', 'they', 'them', 'their', 'we', 'our', 'you', 'your'
  ]);

  const stopWordsZh = new Set([
    '的', '了', '和', '是', '在', '也', '有', '就', '不', '人', '都', '一', '個',
    '上', '也', '很', '到', '說', '要', '去', '你', '會', '著', '沒有', '看',
    '好', '自己', '這', '那', '為', '與', '或', '將', '以', '及'
  ]);

  /**
   * Tokenizes and creates n-grams (bigrams & trigrams)
   */
  function extractNGrams(text, n = 3) {
    if (!text) return new Set();
    const clean = text
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s]/gu, '') // Keep letters, numbers, unicode Han
      .replace(/\s+/g, ' ')
      .trim();

    const ngrams = new Set();
    // Character-level ngrams (effective for both Chinese and English stems)
    for (let i = 0; i <= clean.length - n; i++) {
      ngrams.add(clean.substring(i, i + n));
    }
    // Also include word tokens
    const words = clean.split(/\s+/).filter(w => !stopWordsEn.has(w) && !stopWordsZh.has(w));
    for (const w of words) {
      if (w.length > 2) ngrams.add(w);
    }
    return ngrams;
  }

  /**
   * Computes Jaccard similarity over n-gram sets
   * Returns a float between 0.00 and 1.00
   */
  function computeSimilarity(textA, textB) {
    const setA = extractNGrams(textA, 3);
    const setB = extractNGrams(textB, 3);

    if (setA.size === 0 || setB.size === 0) return 0;

    let intersection = 0;
    for (const item of setA) {
      if (setB.has(item)) {
        intersection++;
      }
    }

    const union = setA.size + setB.size - intersection;
    return union === 0 ? 0 : intersection / union;
  }

  /**
   * Maps a set of concepts into 2D display coordinates relative to a central cluster
   * Produces reproducible positions in SVG viewBox coordinates
   */
  function computeClusterCoordinates(concepts, centerX = 200, centerY = 150, radiusX = 85, radiusY = 48) {
    return concepts.map((concept, idx) => {
      // Golden angle distribution with slight pseudo-random variation based on text hash
      const hash = hashString(concept.title + concept.desc);
      const angle = (idx * 2.39996) + (hash % 100) / 200; // Golden angle dispersion
      const distanceRatio = Math.sqrt((idx + 1) / (concepts.length + 2)) * 0.85;

      const x = centerX + Math.cos(angle) * (radiusX * distanceRatio);
      const y = centerY + Math.sin(angle) * (radiusY * distanceRatio);

      return {
        id: idx,
        x: Math.round(x * 10) / 10,
        y: Math.round(y * 10) / 10,
        title: concept.title,
        desc: concept.desc
      };
    });
  }

  function hashString(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = ((hash << 5) - hash) + str.charCodeAt(i);
      hash |= 0;
    }
    return Math.abs(hash);
  }

  window.SimilarityEngine = {
    computeSimilarity,
    computeClusterCoordinates
  };
})(window);
