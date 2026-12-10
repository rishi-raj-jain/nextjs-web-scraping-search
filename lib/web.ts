import "server-only";
import { cacheLife } from "next/cache";
import { contextDev } from "./context";

export type SearchResult = {
  url: string;
  title: string;
  description: string;
  highlights: string[];
};

/**
 * Five web results with the passages that answer the query. Five results plus
 * highlights cost 2 credits: 1 per 10 results, and 1 per 10 results for highlights.
 */
export async function searchWeb(query: string) {
  "use cache";
  cacheLife("hours");

  const response = await contextDev.web.search({
    query,
    numResults: 5,
    highlightsOptions: { enabled: true, maxCharacters: 800 },
  });

  const results: SearchResult[] = response.results.map((r) => ({
    url: r.url,
    title: r.title,
    description: r.description,
    highlights: r.highlights.highlights ?? [],
  }));

  return { results, credits: response.key_metadata?.credits_consumed ?? null };
}

/**
 * A page as clean Markdown, with navigation, headers, and footers removed.
 * One credit per page, with JavaScript rendering and proxies included.
 */
export async function scrapeToMarkdown(url: string) {
  "use cache";
  cacheLife("hours");

  const response = await contextDev.web.scrape({
    url,
    formats: { markdown: true },
    sharedParams: { mainContentOnly: true },
  });

  return {
    url: response.url,
    title: response.metadata?.title ?? null,
    markdown: response.markdown.data ?? "",
    credits: response.key_metadata?.credits_consumed ?? null,
  };
}
