import { NextRequest } from 'next/server';

interface RateLimitBucket {
  timestamps: number[];
}

const globalRateStore = globalThis as unknown as {
  __adimireRateLimits?: Map<string, RateLimitBucket>;
};

const store =
  globalRateStore.__adimireRateLimits ||
  new Map<string, RateLimitBucket>();

if (!globalRateStore.__adimireRateLimits) {
  globalRateStore.__adimireRateLimits = store;
}

export function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  const realIp = req.headers.get('x-real-ip');
  if (realIp) return realIp.trim();
  return '127.0.0.1';
}

export function checkRateLimit(
  req: NextRequest,
  scope: string,
  maxRequests = 10,
  windowMs = 60_000
): { allowed: boolean; retryAfterSec: number } {
  const ip = getClientIp(req);
  const key = `${scope}:${ip}`;
  const now = Date.now();
  const cutoff = now - windowMs;

  const existing = store.get(key) || { timestamps: [] };
  existing.timestamps = existing.timestamps.filter((ts) => ts > cutoff);

  if (existing.timestamps.length >= maxRequests) {
    const oldest = existing.timestamps[0];
    const retryAfterMs = Math.max(1000, oldest + windowMs - now);
    store.set(key, existing);
    return { allowed: false, retryAfterSec: Math.ceil(retryAfterMs / 1000) };
  }

  existing.timestamps.push(now);
  store.set(key, existing);

  if (store.size > 2000) {
    store.forEach((bucket, bucketKey) => {
      const fresh = bucket.timestamps.filter((ts) => ts > cutoff);
      if (fresh.length === 0) store.delete(bucketKey);
    });
  }

  return { allowed: true, retryAfterSec: 0 };
}
