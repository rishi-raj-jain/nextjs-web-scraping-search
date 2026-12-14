import Link from "next/link";

const DEMOS = [
  {
    href: "/onboarding",
    title: "Onboarding autofill",
    body: "Type a work email. The form fills in the company name, logo, brand colors, and description from the domain.",
    cost: "10 credits per new domain",
  },
  {
    href: "/search",
    title: "Search route",
    body: "A /api/search route that returns five live results with the passages that answer the query.",
    cost: "2 credits per search",
  },
  {
    href: "/scrape",
    title: "URL to Markdown",
    body: "Paste any URL and get the main content back as clean Markdown, with JavaScript rendering included.",
    cost: "1 credit per page",
  },
];

export default function Home() {
  return (
    <div>
      <p className="text-sm font-medium text-brand">Next.js Pages Router + Context.dev</p>
      <h1 className="mt-2 max-w-2xl text-4xl font-semibold tracking-tight">Add web scraping and search to a Next.js app</h1>
      <p className="mt-4 max-w-2xl text-lg text-neutral-600">
        Three API routes, one API key, no headless browser to run. Each demo below calls a Next.js API route in <code className="font-mono text-base">pages/api</code> that calls the
        Context.dev API.
      </p>
      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {DEMOS.map((demo) => (
          <Link key={demo.href} href={demo.href} className="group rounded-xl border border-border p-5 transition hover:border-brand hover:shadow-sm">
            <h2 className="font-semibold group-hover:text-brand">{demo.title}</h2>
            <p className="mt-2 text-sm text-neutral-600">{demo.body}</p>
            <p className="mt-4 font-mono text-xs text-neutral-500">{demo.cost}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
