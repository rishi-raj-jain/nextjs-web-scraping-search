import type { AppProps } from "next/app";
import { Geist, Geist_Mono } from "next/font/google";
import Head from "next/head";
import Link from "next/link";
import "@/styles/globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const NAV = [
  { href: "/onboarding", label: "Onboarding autofill" },
  { href: "/search", label: "Search" },
  { href: "/scrape", label: "Scrape" },
];

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={`${geistSans.variable} ${geistMono.variable} flex min-h-screen flex-col font-sans antialiased`}>
      <Head>
        <title>Web scraping and search in Next.js (Pages Router)</title>
        <meta name="description" content="Onboarding autofill from a company domain, a web search route, and URL to Markdown, built on the Context.dev API with the Pages Router." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-6 px-6 py-4">
          <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
            <span className="inline-block size-2.5 rounded-full bg-brand" />
            Live web data
            <span className="rounded-full border border-border px-2 py-0.5 text-xs font-normal text-neutral-500">Pages Router</span>
          </Link>
          <nav className="flex items-center gap-1 text-sm">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} className="rounded-md px-3 py-1.5 text-neutral-600 hover:bg-muted hover:text-foreground">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-10">
        <Component {...pageProps} />
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-6 py-5 text-sm text-neutral-500">
          <span>
            Built with Next.js and the{" "}
            <a href="https://www.context.dev" className="text-brand hover:underline">
              Context.dev
            </a>{" "}
            API
          </span>
          <a href="https://github.com/rishi-raj-jain/nextjs-web-scraping-search" className="hover:text-foreground">
            Source on GitHub
          </a>
        </div>
      </footer>
    </div>
  );
}
