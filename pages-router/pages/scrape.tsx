import Head from "next/head";
import { ScrapePage } from "@/components/scrape-page";

export default function ScrapeRoute() {
  return (
    <div className="max-w-3xl">
      <Head>
        <title>URL to Markdown</title>
      </Head>
      <p className="text-sm font-medium text-brand">Step 3</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">Scrape any URL to Markdown</h1>
      <p className="mt-4 text-neutral-600">
        <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm">/api/scrape</code> renders the page, strips navigation and footers, and returns the main content as Markdown. No Chromium in your bundle.
      </p>
      <div className="mt-8">
        <ScrapePage />
      </div>
    </div>
  );
}
