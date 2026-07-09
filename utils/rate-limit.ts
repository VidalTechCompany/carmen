const requestStore = new Map<string, { count: number; resetAt: number }>();

export function basicRateLimit(key: string, limit = 20, windowMs = 60_000) {
  const now = Date.now();
  const current = requestStore.get(key);

  if (!current || current.resetAt < now) {
    requestStore.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true };
  }

  if (current.count >= limit) {
    return { allowed: false, retryAfter: Math.ceil((current.resetAt - now) / 1000) };
  }

  current.count += 1;
  requestStore.set(key, current);
  return { allowed: true };
}
