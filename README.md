# Web scraping and search in a Next.js app

A Next.js 16 app that adds three kinds of live web data with the [Context.dev](https://www.context.dev) API (formerly Brand.dev):

- **Onboarding autofill** (`/onboarding`, `app/api/brand/route.ts`): type a work email and the form fills in the company name, logo, brand colors, and description from the domain.
- **Search route** (`/search`, `app/api/search/route.ts`): five live web results with the passages that answer the query.
- **URL to Markdown** (`/scrape`, `app/api/scrape/route.ts`): any page's main content as clean Markdown, with JavaScript rendering included.

Companion code for the article [Web Data for Next.js 101: Scraping, Search, and Company Autofill](https://www.rishi.app/blog/nextjs-web-scraping-search-and-company-autofill).

## Run it

```bash
git clone https://github.com/rishi-raj-jain/nextjs-web-scraping-search
cd nextjs-web-scraping-search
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

Results are cached with `'use cache'` and `cacheLife`, and each route has a small per-IP rate limit (`lib/rate-limit.ts`) so a public deployment can't drain your credits.

## MCP for your coding agent

The repo includes project MCP configs for the hosted Context.dev server (`https://mcp.context.dev/mcp`):

- Claude Code: `.mcp.json`
- Cursor: `.cursor/mcp.json`
- VS Code: `.vscode/mcp.json`

`web-search` and `web-scrape` work before sign-in. Other tools ask you to sign in with OAuth.

## Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/rishi-raj-jain/nextjs-web-scraping-search&env=CONTEXT_DEV_API_KEY)
