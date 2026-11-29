'use strict';
const _ = require('lodash');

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

// Merges user note settings over defaults (deep).
function withDefaults(settings) {
  return _.defaultsDeep({}, settings, { theme: 'light', font: { size: 14 } });
}

module.exports = { slugify, wordCount, withDefaults };
