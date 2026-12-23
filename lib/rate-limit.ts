// In-memory limiter. Counters reset on restart and are not shared between
// server instances, so also enable rate limiting at the hosting provider.
const hits = new Map<string, number[]>();

export function isRateLimited(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);
  const limited = recent.length >= limit;

  if (!limited) recent.push(now);

  // Keeps memory bounded if someone sends many different keys.
  if (!hits.has(key) && hits.size >= 5000) {
    hits.delete(hits.keys().next().value!);
  }

  hits.set(key, recent);

  return limited;
}
