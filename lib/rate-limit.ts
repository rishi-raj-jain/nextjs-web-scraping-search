import "server-only";

// A small fixed-window limiter, per visitor and per route, so a public demo
// can't burn through the account's credits. Each server instance keeps its own
// counts, which is fine for a demo. Use a shared store (Redis, Upstash) in production.
const hits = new Map<string, { count: number; resetAt: number }>();

export function rateLimit(request: Request, bucket: string, limit: number, windowMs = 60 * 60 * 1000) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const key = `${bucket}:${ip}`;
  const now = Date.now();
  const entry = hits.get(key);

  if (!entry || entry.resetAt < now) {
    hits.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true as const };
  }
  if (entry.count >= limit) {
    return { ok: false as const, retryAfter: Math.ceil((entry.resetAt - now) / 1000) };
  }
  entry.count += 1;
  return { ok: true as const };
}

export function tooManyRequests(retryAfter: number) {
  return Response.json(
    { error: "Too many requests. Try again later." },
    { status: 429, headers: { "Retry-After": String(retryAfter) } },
  );
}
