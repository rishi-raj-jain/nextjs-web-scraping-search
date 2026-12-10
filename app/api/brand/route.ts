import { type NextRequest } from "next/server";
import { domainFromEmail, getBrand } from "@/lib/brand";
import { rateLimit, tooManyRequests } from "@/lib/rate-limit";

// GET /api/brand?email=jane@stripe.com
export async function GET(request: NextRequest) {
  const email = request.nextUrl.searchParams.get("email") ?? "";
  const domain = domainFromEmail(email);
  if (!domain) {
    return Response.json({ error: "Enter a work email to autofill your company." }, { status: 422 });
  }

  const limit = rateLimit(request, "brand", 10);
  if (!limit.ok) return tooManyRequests(limit.retryAfter);

  const brand = await getBrand(domain);
  if (!brand) {
    return Response.json({ error: `No brand found for ${domain}.` }, { status: 404 });
  }
  return Response.json(brand);
}
