import type { NextApiRequest, NextApiResponse } from "next";
import { domainFromEmail, getBrand } from "@/lib/brand";
import { allowRequest } from "@/lib/rate-limit";

// GET /api/brand?email=jane@stripe.com
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Use GET." });
  }

  const email = typeof req.query.email === "string" ? req.query.email : "";
  const domain = domainFromEmail(email);
  if (!domain) {
    return res.status(422).json({ error: "Enter a work email to autofill your company." });
  }

  if (!allowRequest(req, res, "brand", 10)) return;

  const brand = await getBrand(domain);
  if (!brand) {
    return res.status(404).json({ error: `No brand found for ${domain}.` });
  }

  // A CDN in front of the app (Vercel, Cloudflare) can serve repeat requests for a week.
  res.setHeader("Cache-Control", "public, s-maxage=604800, stale-while-revalidate=86400");
  return res.status(200).json(brand);
}
