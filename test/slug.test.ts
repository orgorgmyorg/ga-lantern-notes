import { describe, it, expect } from 'vitest';
import { slug, seq } from '../src/slug';

describe('slug', () => {
  it('lowercases and joins words', () => {
    expect(slug('Hello World')).toBe('hello-world');
  });
  it('pads sequence numbers', () => {
    expect(seq(7)).toBe('007');
  });
});
