import Head from "next/head";
import { WebSearch } from "@/components/web-search";

export default function SearchPage() {
  return (
    <div className="max-w-3xl">
      <Head>
        <title>Search route</title>
      </Head>
      <p className="text-sm font-medium text-brand">Step 2</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">A search route backed by the API</h1>
      <p className="mt-4 text-neutral-600">
        <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm">/api/search</code> returns five live results, each with the passages from the page that answer the query, ready to show to a user or hand to a model.
      </p>
      <div className="mt-8">
        <WebSearch />
      </div>
    </div>
  );
}
