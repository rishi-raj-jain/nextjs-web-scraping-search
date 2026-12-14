import type { NextApiRequest, NextApiResponse } from "next";
import { allowRequest } from "@/lib/rate-limit";
import { scrapeToMarkdown } from "@/lib/web";

// GET /api/scrape?url=https://nextjs.org/blog
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Use GET." });
  }

  const raw = typeof req.query.url === "string" ? req.query.url : "";
  let url: URL;
  try {
    url = new URL(raw);
    if (url.protocol !== "https:" && url.protocol !== "http:") throw new Error();
  } catch {
    return res.status(400).json({ error: "Enter a full http or https URL." });
  }

  if (!allowRequest(req, res, "scrape", 20)) return;

  const data = await scrapeToMarkdown(url.toString());
  res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
  return res.status(200).json(data);
}
