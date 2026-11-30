interface RateLimitEntry {
  timestamps: number[];
}

const store = new Map<string, RateLimitEntry>();
let lastPruneAt = 0;

export interface RateLimitOptions {
  /** Unieke naam van het endpoint (bijv. "contact" of "word-lid"). */
  bucket: string;
  /** Maximaal aantal verzoeken binnen het tijdvenster. */
  limit: number;
  /** Tijdvenster in milliseconden. */
  windowMs: number;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "unknown";
}

function pruneExpired(now: number, maxWindowMs: number) {
  if (now - lastPruneAt < 60_000) return;
  lastPruneAt = now;
  for (const [key, entry] of store.entries()) {
    const fresh = entry.timestamps.filter((ts) => now - ts < maxWindowMs);
    if (fresh.length === 0) {
      store.delete(key);
    } else {
      entry.timestamps = fresh;
    }
  }
}

/**
 * Eenvoudige sliding-window rate-limiter in geheugen ter bescherming van formulieren tegen spam.
 */
export function checkRateLimit(
  request: Request,
  options: RateLimitOptions
): RateLimitResult {
  const now = Date.now();
  pruneExpired(now, Math.max(options.windowMs, 10 * 60_000));

  const ip = getClientIp(request);
  const key = `${options.bucket}:${ip}`;
  const existing = store.get(key);
  const recent = existing
    ? existing.timestamps.filter((ts) => now - ts < options.windowMs)
    : [];

  if (recent.length >= options.limit) {
    const oldest = recent[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + options.windowMs - now) / 1000)
    );
    store.set(key, { timestamps: recent });
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds,
    };
  }

  recent.push(now);
  store.set(key, { timestamps: recent });

  return {
    allowed: true,
    remaining: Math.max(0, options.limit - recent.length),
    retryAfterSeconds: 0,
  };
}
