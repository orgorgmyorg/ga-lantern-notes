'use strict';
const assert = require('assert');
const { slugify, wordCount, wordFrequencies } = require('../src');
const { deepEqual } = require('./vendor/deep-equal.min.js');

assert.strictEqual(slugify('Hello World'), 'hello-world');
assert.strictEqual(slugify('  A -- B  '), 'a-b');
assert.strictEqual(wordCount(''), 0);
assert.strictEqual(wordCount('one two  three'), 3);
assert.ok(deepEqual(wordFrequencies('a b a'), { a: 2, b: 1 }));
console.log('all tests passed');
