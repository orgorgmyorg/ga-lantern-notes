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

// Average word length, rounded to one decimal place.
function avgWordLength(text) {
  const words = String(text).trim().split(/\s+/);
  const total = words.reduce((n, w) => n + w.length, 0);
  return Math.round((total / words.length) * 10) / 10;
}

module.exports = { slugify, wordCount, avgWordLength };
