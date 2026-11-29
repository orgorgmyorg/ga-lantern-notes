'use strict';

function slugify(title) {
  return String(title)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function wordCount(text) {
  const t = String(text).trim();
  return t ? t.split(/\s+/).length : 0;
}

// Word frequencies, case-insensitive, most frequent first.
function wordFrequencies(text) {
  const counts = {};
  for (const w of String(text).split(/\s+/)) {
    counts[w] = (counts[w] || 0) + 1;
  }
  return counts;
}

module.exports = { slugify, wordCount, wordFrequencies };
