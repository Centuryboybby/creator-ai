type Bucket = {
  tokens: number;
  last: number;
};

const buckets = new Map<string, Bucket>();

export function rateLimit(key = "global", limit = 60, windowMs = 60_000) {
  const now = Date.now();
  const bucket = buckets.get(key) || { tokens: limit, last: now };

  const elapsed = now - bucket.last;

  // Refill tokens linearly
  const refill = Math.floor((elapsed / windowMs) * limit);

  if (refill > 0) {
    bucket.tokens = Math.min(limit, bucket.tokens + refill);
    bucket.last = now;
  }

  if (bucket.tokens <= 0) {
    buckets.set(key, bucket);
    return { ok: false, remaining: 0 };
  }

  bucket.tokens -= 1;
  buckets.set(key, bucket);

  return { ok: true, remaining: bucket.tokens };
}
