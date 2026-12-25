const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const MAX_TRACKED_KEYS = 5000;

const hits = new Map<string, number[]>();

/**
 * Sliding-window limiter kept in memory. Each serverless instance has its own
 * map, so this slows down casual abuse; it is not a global quota.
 */
export function isRateLimited(key: string, now = Date.now()): boolean {
    if (hits.size > MAX_TRACKED_KEYS) hits.clear();

    const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
    if (recent.length >= MAX_REQUESTS) {
        hits.set(key, recent);
        return true;
    }

    hits.set(key, [...recent, now]);
    return false;
}
