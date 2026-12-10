import { type NextRequest } from "next/server";
import { rateLimit, tooManyRequests } from "@/lib/rate-limit";
import { searchWeb } from "@/lib/web";

// GET /api/search?q=next.js+streaming+route+handlers
export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q")?.trim() ?? "";
  if (query.length < 3 || query.length > 300) {
    return Response.json({ error: "Enter a query between 3 and 300 characters." }, { status: 400 });
  }

  const limit = rateLimit(request, "search", 30);
  if (!limit.ok) return tooManyRequests(limit.retryAfter);

  return Response.json(await searchWeb(query));
}
