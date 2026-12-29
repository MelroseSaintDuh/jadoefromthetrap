/** In-memory fixed-window rate limiter (per server instance). */
export function createMemoryLimiter() {
  const windows = new Map<string, { start: number; count: number }>();
  return function hit(
    key: string,
    limit: number,
    windowMs: number,
    now = Date.now(),
  ): { allowed: boolean; remaining: number; retryAfterSeconds: number } {
    const cur = windows.get(key);
    let entry = cur;
    if (!entry || now - entry.start >= windowMs) {
      entry = { start: now, count: 0 };
      windows.set(key, entry);
    }
    entry.count += 1;
    const allowed = entry.count <= limit;
    return {
      allowed,
      remaining: Math.max(0, limit - entry.count),
      retryAfterSeconds: allowed ? 0 : Math.max(1, Math.ceil((entry.start + windowMs - now) / 1000)),
    };
  };
}

const limiter = createMemoryLimiter();

/** Allows 5 contact submissions per IP every 10 minutes. */
export function hitContactRateLimit(ip: string) {
  return limiter(ip || "unknown", 5, 10 * 60 * 1000);
}
