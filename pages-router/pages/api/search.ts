import type { NextApiRequest, NextApiResponse } from "next";
import { allowRequest } from "@/lib/rate-limit";
import { searchWeb } from "@/lib/web";

// GET /api/search?q=next.js+streaming+route+handlers
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Use GET." });
  }

  const query = typeof req.query.q === "string" ? req.query.q.trim() : "";
  if (query.length < 3 || query.length > 300) {
    return res.status(400).json({ error: "Enter a query between 3 and 300 characters." });
  }

  if (!allowRequest(req, res, "search", 30)) return;

  const data = await searchWeb(query);
  res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
  return res.status(200).json(data);
}
