"use client";

import { useState } from "react";
import type { SearchResult } from "@/lib/web";

/**
 * Highlights are Markdown passages, each led by a "[Page title > Section]" breadcrumb.
 * For display, keep the first passage as plain text, trimmed to a readable length.
 */
function cleanHighlight(text: string) {
  // Prefer a prose passage: skip breadcrumb-only fragments and Markdown tables.
  const isProse = (part: string) => part.replace(/\[[^\]]*\]/g, "").trim().length > 40 && (part.match(/\|/g) ?? []).length < 4;
  const first = text.split(/\s(?:…|\.\.\.)\s/).find(isProse) ?? text;
  const body = first
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/\[[^\]]*>[^\]]*\]/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/```[a-z]*/g, " ")
    .replace(/\*\*|`|\\/g, "")
    .replace(/&#x20;|&nbsp;/g, " ")
    .replace(/^[\s.…\-–]+/, "")
    .replace(/^\[[^\]]*\]\s*/, "")
    .replace(/\s+/g, " ")
    .trim();
  return body.length > 320 ? `${body.slice(0, 320).trimEnd()}...` : body;
}

export function WebSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[] | null>(null);
  const [meta, setMeta] = useState<{ credits: number | null; ms: number } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function search(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    const started = performance.now();
    const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
    const data = await res.json();
    setLoading(false);
    if (!res.ok) return setError(data.error);
    setResults(data.results);
    setMeta({ credits: data.credits, ms: Math.round(performance.now() - started) });
  }

  return (
    <div>
      <form onSubmit={search} className="flex gap-2">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="What changed in the latest Next.js release?"
          className="flex-1 rounded-lg border border-border px-4 py-2.5 outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
        />
        <button disabled={loading} className="rounded-lg bg-brand px-5 py-2.5 font-medium text-white disabled:opacity-60">
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

      {meta && results && (
        <p className="mt-4 font-mono text-xs text-neutral-500">
          {results.length} results in {meta.ms} ms{meta.credits !== null ? ` · ${meta.credits} credits per fresh search, 0 when cached` : ""}
        </p>
      )}

      <ol className="mt-4 grid gap-3">
        {results?.map((r) => (
          <li key={r.url} className="min-w-0 overflow-hidden rounded-xl border border-border p-4">
            <a href={r.url} target="_blank" rel="noreferrer" className="font-medium text-brand hover:underline">
              {r.title}
            </a>
            <p className="mt-0.5 truncate font-mono text-xs text-neutral-500">{r.url}</p>
            <p className="mt-2 text-sm leading-relaxed text-neutral-700">{cleanHighlight(r.highlights[0] ?? r.description)}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
