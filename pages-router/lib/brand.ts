import { APIError } from "context.dev";
import { cached, WEEK } from "./cache";
import { contextDev } from "./context";

export type BrandProfile = {
  domain: string;
  name: string;
  description: string;
  logo: string | null;
  icon: string | null;
  colors: { hex: string; name: string }[];
  industry: string | null;
};

// Personal inboxes have no company behind them, so there is nothing to autofill.
// Checking first avoids spending 10 credits on a lookup for gmail.com.
const PERSONAL_DOMAINS = new Set([
  "gmail.com",
  "googlemail.com",
  "yahoo.com",
  "outlook.com",
  "hotmail.com",
  "live.com",
  "icloud.com",
  "me.com",
  "aol.com",
  "proton.me",
  "protonmail.com",
  "hey.com",
]);

/** The company domain behind a work email, or null for a personal or malformed address. */
export function domainFromEmail(email: string): string | null {
  const domain = email.trim().toLowerCase().split("@")[1];
  if (!domain || !domain.includes(".")) return null;
  return PERSONAL_DOMAINS.has(domain) ? null : domain;
}

/**
 * Logo, colors, and description for a company domain. Cached by domain for a week,
 * so every teammate who signs up from the same company reuses one lookup.
 */
export function getBrand(domain: string): Promise<BrandProfile | null> {
  return cached(`brand:${domain}`, WEEK, async () => {
    try {
      const { brand } = await contextDev.brand.retrieve({ type: "by_domain", domain });
      if (!brand) return null;

      const logo = brand.logos?.find((l) => l.type === "logo" && l.mode !== "dark");
      const icon = brand.logos?.find((l) => l.type === "icon");

      return {
        domain: brand.domain ?? domain,
        name: brand.title ?? domain,
        description: brand.description ?? "",
        logo: logo?.url ?? null,
        icon: icon?.url ?? null,
        colors: (brand.colors ?? []).flatMap((c) => (c.hex ? [{ hex: c.hex, name: c.name ?? c.hex }] : [])),
        industry: brand.industries?.eic?.[0]?.subindustry ?? null,
      };
    } catch (error) {
      // An unknown domain is an answer, not an outage: cache it as "no brand".
      if (error instanceof APIError && (error.status === 404 || error.status === 422)) return null;
      throw error;
    }
  });
}
