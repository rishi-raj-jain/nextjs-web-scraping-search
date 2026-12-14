import type { NextApiRequest, NextApiResponse } from "next";

// A small fixed-window limiter, per visitor and per route, so a public demo
// can't burn through the account's credits. Each server instance keeps its own
// counts, which is fine for a demo. Use a shared store (Redis, Upstash) in production.
const hits = new Map<string, { count: number; resetAt: number }>();

function clientIp(req: NextApiRequest) {
  const forwarded = req.headers["x-forwarded-for"];
  const first = (Array.isArray(forwarded) ? forwarded[0] : forwarded)?.split(",")[0]?.trim();
  return first || req.socket.remoteAddress || "local";
}

/** Counts this request and returns true, or sends a 429 and returns false. */
export function allowRequest(req: NextApiRequest, res: NextApiResponse, bucket: string, limit: number, windowMs = 60 * 60 * 1000) {
  const key = `${bucket}:${clientIp(req)}`;
  const now = Date.now();
  const entry = hits.get(key);

  if (!entry || entry.resetAt < now) {
    hits.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= limit) {
    res.setHeader("Retry-After", String(Math.ceil((entry.resetAt - now) / 1000)));
    res.status(429).json({ error: "Too many requests. Try again later." });
    return false;
  }
  entry.count += 1;
  return true;
}
