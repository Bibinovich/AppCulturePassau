import { test, describe, afterEach, expect } from 'vitest';
import { rateLimit } from './errors';

describe('rateLimit', () => {
  const originalDateNow = Date.now;

  afterEach(() => {
    Date.now = originalDateNow;
  });

  test('should allow requests within limit', () => {
    const key = 'test-key-1';
    expect(rateLimit(key, 2, 1000)).toBe(true);
    expect(rateLimit(key, 2, 1000)).toBe(true);
  });

  test('should block requests over limit', () => {
    const key = 'test-key-2';
    expect(rateLimit(key, 2, 1000)).toBe(true);
    expect(rateLimit(key, 2, 1000)).toBe(true);
    expect(rateLimit(key, 2, 1000)).toBe(false);
  });

  test('should reset after windowMs', () => {
    const key = 'test-key-3';
    let currentTime = 1000;
    Date.now = () => currentTime;

    // Use up limit
    expect(rateLimit(key, 2, 1000)).toBe(true);
    expect(rateLimit(key, 2, 1000)).toBe(true);
    expect(rateLimit(key, 2, 1000)).toBe(false);

    // Advance time past windowMs
    currentTime += 1001;

    // Should allow again
    expect(rateLimit(key, 2, 1000)).toBe(true);
  });

  test('should handle different keys independently', () => {
    expect(rateLimit('key-A', 1, 1000)).toBe(true);
    expect(rateLimit('key-B', 1, 1000)).toBe(true);

    expect(rateLimit('key-A', 1, 1000)).toBe(false);
    expect(rateLimit('key-B', 1, 1000)).toBe(false);
  });

  test('should fallback to default values', () => {
      const key = 'test-key-4';
      // default is maxRequests = 10
      for (let i=0; i<10; i++) {
          expect(rateLimit(key)).toBe(true);
      }
      expect(rateLimit(key)).toBe(false);
  });
});
