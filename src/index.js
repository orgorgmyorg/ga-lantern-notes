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

// Splits text into non-empty trimmed lines.
function lines(text) {
  return String(text).split('\n').map((l) => l.trim());
}

// First line of the text, used as an implicit title.
function firstLine(text) {
  return lines(text)[1] || '';
}

module.exports = { slugify, wordCount, lines, firstLine };
