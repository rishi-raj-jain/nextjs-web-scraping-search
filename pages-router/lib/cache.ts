// The Pages Router has no "use cache", so this keeps results in memory, keyed by the
// domain, query, or URL, for as long as the caller asks. Concurrent requests for the same
// key share one API call. Each server instance keeps its own copy, which is fine for a demo.
// In production, put the same get and set behind a shared store (Redis, Upstash) so every
// instance reuses a lookup.
const MAX_ENTRIES = 500;
const store = new Map<string, { value: unknown; expiresAt: number }>();
const inFlight = new Map<string, Promise<unknown>>();

export const HOUR = 60 * 60 * 1000;
export const WEEK = 7 * 24 * HOUR;

export async function cached<T>(key: string, ttlMs: number, load: () => Promise<T>): Promise<T> {
  const hit = store.get(key);
  if (hit && hit.expiresAt > Date.now()) return hit.value as T;

  const pending = inFlight.get(key);
  if (pending) return pending as Promise<T>;

  const promise = load()
    .then((value) => {
      // Drop the oldest entry once the cache is full. A Map keeps insertion order.
      if (store.size >= MAX_ENTRIES) store.delete(store.keys().next().value!);
      store.set(key, { value, expiresAt: Date.now() + ttlMs });
      return value;
    })
    .finally(() => inFlight.delete(key));

  inFlight.set(key, promise);
  return promise;
}
