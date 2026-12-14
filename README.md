# Web scraping and search in a Next.js app

A Next.js 16 app that adds three kinds of live web data with the [Context.dev](https://www.context.dev) API (formerly Brand.dev), built twice: once with the App Router (the repo root) and once with the Pages Router (`pages-router/`).

- **Onboarding autofill** (`/onboarding`): type a work email and the form fills in the company name, logo, brand colors, and description from the domain.
- **Search route** (`/search`): five live web results with the passages that answer the query.
- **URL to Markdown** (`/scrape`): any page's main content as clean Markdown, with JavaScript rendering included.

| | App Router (repo root) | Pages Router (`pages-router/`) |
| --- | --- | --- |
| Server routes | Route handlers in `app/api/*/route.ts` | API routes in `pages/api/*.ts` |
| Caching | `'use cache'` with `cacheLife` in `lib/brand.ts` and `lib/web.ts` | An in-memory cache keyed by domain, query, or URL (`lib/cache.ts`), plus `Cache-Control` headers for a CDN |
| Keeping the key on the server | `import "server-only"` in `lib/context.ts` | Only `pages/api` imports `lib/context.ts`, and API routes never ship to the browser |

Companion code for the article [Web Data for Next.js 101: Scraping, Search, and Company Autofill](https://www.rishi.app/blog/nextjs-web-scraping-search-and-company-autofill).

## Run it

```bash
git clone https://github.com/rishi-raj-jain/nextjs-web-scraping-search
cd nextjs-web-scraping-search
npm install
cp .env.example .env.local   # add your CONTEXT_DEV_API_KEY
npm run dev
```

For the Pages Router version, run the same steps in its folder:

```bash
cd pages-router
npm install
cp .env.example .env.local   # add your CONTEXT_DEV_API_KEY
npm run dev
```

Get a key at [context.dev/signup](https://www.context.dev/signup). The free plan includes 1,000 credits a month and needs no card.

## What each call costs

| Route | Context.dev call | Credits |
| --- | --- | --- |
| `/api/brand` | `brand.retrieve({ type: "by_domain" })` | 10 per lookup, cached by domain for a week |
| `/api/search` | `web.search({ numResults: 5, highlightsOptions })` | 2 (1 per 10 results, 1 per 10 results for highlights) |
| `/api/scrape` | `web.scrape({ formats: { markdown: true } })` | 1 per page |

Results are cached (with `'use cache'` and `cacheLife` in the App Router, and `lib/cache.ts` in the Pages Router), and each route has a small per-IP rate limit (`lib/rate-limit.ts`) so a public deployment can't drain your credits.

## MCP for your coding agent

The repo includes project MCP configs for the hosted Context.dev server (`https://mcp.context.dev/mcp`):

- Claude Code: `.mcp.json`
- Cursor: `.cursor/mcp.json`
- VS Code: `.vscode/mcp.json`

`web-search` and `web-scrape` work before sign-in. Other tools ask you to sign in with OAuth.

## Deploy

App Router:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/rishi-raj-jain/nextjs-web-scraping-search&env=CONTEXT_DEV_API_KEY)

Pages Router (sets the project's root directory to `pages-router`):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/rishi-raj-jain/nextjs-web-scraping-search&root-directory=pages-router&env=CONTEXT_DEV_API_KEY)
