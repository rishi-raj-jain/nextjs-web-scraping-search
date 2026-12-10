"use client";

import { useState } from "react";

type Scrape = { url: string; title: string | null; markdown: string; credits: number | null };

export function ScrapePage() {
  const [url, setUrl] = useState("");
  const [page, setPage] = useState<Scrape | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  async function scrape(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    const res = await fetch(`/api/scrape?url=${encodeURIComponent(url)}`);
    const data = await res.json();
    setLoading(false);
    if (!res.ok) return setError(data.error);
    setPage(data);
  }

  async function copy() {
    if (!page) return;
    await navigator.clipboard.writeText(page.markdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div>
      <form onSubmit={scrape} className="flex gap-2">
        <input
          type="url"
          required
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://nextjs.org/blog"
          className="flex-1 rounded-lg border border-border px-4 py-2.5 font-mono text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
        />
        <button disabled={loading} className="rounded-lg bg-brand px-5 py-2.5 font-medium text-white disabled:opacity-60">
          {loading ? "Scraping..." : "Scrape"}
        </button>
      </form>

      {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

      {page && (
        <div className="mt-6 overflow-hidden rounded-xl border border-border">
          <div className="flex items-center justify-between gap-4 border-b border-border bg-muted px-4 py-2.5">
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{page.title ?? page.url}</p>
              <p className="font-mono text-xs text-neutral-500">
                {page.markdown.length.toLocaleString()} characters · about {Math.round(page.markdown.length / 4).toLocaleString()} tokens
                {page.credits !== null ? ` · ${page.credits} credit per fresh scrape` : ""}
              </p>
            </div>
            <button onClick={copy} className="shrink-0 rounded-md border border-border bg-white px-3 py-1 text-sm">
              {copied ? "Copied" : "Copy Markdown"}
            </button>
          </div>
          <pre className="markdown-output max-h-[480px] overflow-auto p-4 font-mono text-[13px] leading-relaxed text-neutral-800">{page.markdown}</pre>
        </div>
      )}
    </div>
  );
}
