/**
 * Simple in-memory rate limiter.
 *
 * Limitation: On serverless platforms (Vercel), each function invocation
 * may run in a separate instance, so this limiter is per-instance only.
 * For production with high traffic, consider Upstash Redis rate limiting.
 * See DECISIONS.md for details.
 */

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const store = new Map<string, RateLimitEntry>();

// Clean up old entries periodically
setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of store) {
    if (entry.resetAt < now) {
      store.delete(key);
    }
  }
}, 60_000);

export interface RateLimitConfig {
  /** Maximum number of requests in the window */
  max: number;
  /** Window duration in milliseconds */
  windowMs: number;
}

export function rateLimit(
  key: string,
  config: RateLimitConfig
): { success: boolean; remaining: number } {
  const now = Date.now();
  const entry = store.get(key);

  if (!entry || entry.resetAt < now) {
    store.set(key, { count: 1, resetAt: now + config.windowMs });
    return { success: true, remaining: config.max - 1 };
  }

  if (entry.count >= config.max) {
    return { success: false, remaining: 0 };
  }

  entry.count++;
  return { success: true, remaining: config.max - entry.count };
}

/** Rate limit for comment posting: 5 comments per 10 minutes */
export const COMMENT_RATE_LIMIT: RateLimitConfig = {
  max: 5,
  windowMs: 10 * 60 * 1000,
};
