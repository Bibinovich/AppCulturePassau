import { test, describe, afterEach } from 'vitest';
import { strictEqual } from 'node:assert';
import { rateLimit } from './errors';

describe('rateLimit', () => {
  const originalDateNow = Date.now;

  afterEach(() => {
    Date.now = originalDateNow;
  });

  test('should allow requests within limit', () => {
    const key = 'test-key-1';
    strictEqual(rateLimit(key, 2, 1000), true);
    strictEqual(rateLimit(key, 2, 1000), true);
  });

  test('should block requests over limit', () => {
    const key = 'test-key-2';
    strictEqual(rateLimit(key, 2, 1000), true);
    strictEqual(rateLimit(key, 2, 1000), true);
    strictEqual(rateLimit(key, 2, 1000), false);
  });

  test('should reset after windowMs', () => {
    const key = 'test-key-3';
    let currentTime = 1000;
    Date.now = () => currentTime;

    // Use up limit
    strictEqual(rateLimit(key, 2, 1000), true);
    strictEqual(rateLimit(key, 2, 1000), true);
    strictEqual(rateLimit(key, 2, 1000), false);

    // Advance time past windowMs
    currentTime += 1001;

    // Should allow again
    strictEqual(rateLimit(key, 2, 1000), true);
  });

  test('should handle different keys independently', () => {
    strictEqual(rateLimit('key-A', 1, 1000), true);
    strictEqual(rateLimit('key-B', 1, 1000), true);

    strictEqual(rateLimit('key-A', 1, 1000), false);
    strictEqual(rateLimit('key-B', 1, 1000), false);
  });

  test('should fallback to default values', () => {
      const key = 'test-key-4';
      // default is maxRequests = 10
      for (let i=0; i<10; i++) {
          strictEqual(rateLimit(key), true);
      }
      strictEqual(rateLimit(key), false);
  });
});
