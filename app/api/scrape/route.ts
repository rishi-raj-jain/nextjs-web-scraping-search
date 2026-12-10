import { type NextRequest } from "next/server";
import { rateLimit, tooManyRequests } from "@/lib/rate-limit";
import { scrapeToMarkdown } from "@/lib/web";

// GET /api/scrape?url=https://nextjs.org/blog
export async function GET(request: NextRequest) {
  const raw = request.nextUrl.searchParams.get("url") ?? "";
  let url: URL;
  try {
    url = new URL(raw);
    if (url.protocol !== "https:" && url.protocol !== "http:") throw new Error();
  } catch {
    return Response.json({ error: "Enter a full http or https URL." }, { status: 400 });
  }

  const limit = rateLimit(request, "scrape", 20);
  if (!limit.ok) return tooManyRequests(limit.retryAfter);

  return Response.json(await scrapeToMarkdown(url.toString()));
}
