"use client";

import { useState } from "react";
import type { BrandProfile } from "@/lib/brand";

type Status = { state: "idle" | "loading" | "filled" | "manual"; message?: string };

/** The first color that reads as a brand color, skipping near-white and near-black. */
function pickAccent(colors: BrandProfile["colors"]) {
  const usable = colors.find(({ hex }) => {
    const l = luminance(hex);
    return l > 0.03 && l < 0.85;
  });
  return usable?.hex ?? colors[0]?.hex ?? "#2563eb";
}

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const lin = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

export function OnboardingForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [brand, setBrand] = useState<BrandProfile | null>(null);
  const [name, setName] = useState("");
  const [website, setWebsite] = useState("");
  const [description, setDescription] = useState("");
  const [accent, setAccent] = useState("#2563eb");

  async function autofill(event: React.FormEvent) {
    event.preventDefault();
    setStatus({ state: "loading" });
    const res = await fetch(`/api/brand?email=${encodeURIComponent(email)}`);
    const data = await res.json();

    if (!res.ok) {
      // Never block signup on enrichment: fall back to an empty form.
      setBrand(null);
      setStatus({ state: "manual", message: data.error });
      return;
    }

    const profile = data as BrandProfile;
    setBrand(profile);
    setName(profile.name);
    setWebsite(`https://${profile.domain}`);
    setDescription(profile.description);
    setAccent(pickAccent(profile.colors));
    setStatus({ state: "filled" });
  }

  const showFields = status.state === "filled" || status.state === "manual";
  const mark = brand?.icon ?? brand?.logo ?? null;
  const onAccent = luminance(accent) > 0.45 ? "#0a0a0a" : "#ffffff";

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm" style={{ "--accent": accent } as React.CSSProperties}>
      <div className="h-1.5 bg-[var(--accent)] transition-colors" />
      <div className="p-6 sm:p-8">
        <div className="flex items-center gap-4">
          {brand && mark ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={mark} alt={`${brand.name} logo`} className="size-12 rounded-xl border border-border object-contain p-1" />
          ) : (
            <div className="grid size-12 place-items-center rounded-xl bg-muted text-lg font-semibold text-neutral-400">{name ? name[0] : "?"}</div>
          )}
          <div>
            <h2 className="text-xl font-semibold tracking-tight">Create your workspace</h2>
            <p className="text-sm text-neutral-500">Start with your work email. We will fill in the rest.</p>
          </div>
        </div>

        <form onSubmit={autofill} className="mt-6 flex gap-2">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="jane@yourcompany.com"
            className="flex-1 rounded-lg border border-border px-3 py-2 outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20"
          />
          <button
            type="submit"
            disabled={status.state === "loading"}
            className="rounded-lg px-4 py-2 font-medium transition disabled:opacity-60"
            style={{ background: accent, color: onAccent }}
          >
            {status.state === "loading" ? "Looking up..." : "Continue"}
          </button>
        </form>

        {status.state === "loading" && (
          <div className="mt-6 space-y-3" aria-hidden>
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-10 animate-pulse rounded-lg bg-muted" />
            ))}
          </div>
        )}

        {status.state === "manual" && <p className="mt-4 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-800">{status.message} You can fill the fields in yourself.</p>}

        {showFields && (
          <div className="mt-6 grid gap-4">
            {status.state === "filled" && (
              <p className="text-sm text-neutral-500">
                Autofilled from <span className="font-medium text-foreground">{brand?.domain}</span>. Edit anything that looks off.
              </p>
            )}
            <label className="grid gap-1.5 text-sm font-medium">
              Company name
              <input value={name} onChange={(e) => setName(e.target.value)} className="rounded-lg border border-border px-3 py-2 font-normal outline-none focus:border-[var(--accent)]" />
            </label>
            <label className="grid gap-1.5 text-sm font-medium">
              Website
              <input value={website} onChange={(e) => setWebsite(e.target.value)} className="rounded-lg border border-border px-3 py-2 font-normal outline-none focus:border-[var(--accent)]" />
            </label>
            <label className="grid gap-1.5 text-sm font-medium">
              What does your company do?
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={4} className="rounded-lg border border-border px-3 py-2 font-normal leading-relaxed outline-none focus:border-[var(--accent)]" />
            </label>
            <div className="grid gap-1.5 text-sm font-medium">
              Brand color
              <div className="flex flex-wrap items-center gap-2">
                {(brand?.colors.length ? brand.colors : [{ hex: accent, name: "Default" }]).map((c) => (
                  <button
                    key={c.hex}
                    type="button"
                    title={`${c.name} ${c.hex}`}
                    onClick={() => setAccent(c.hex)}
                    className={`size-8 rounded-full border border-black/10 ${c.hex === accent ? "ring-2 ring-offset-2 ring-[var(--accent)]" : ""}`}
                    style={{ background: c.hex }}
                  />
                ))}
                <span className="ml-1 font-mono text-xs font-normal text-neutral-500">{accent}</span>
              </div>
            </div>
            {brand?.industry && <p className="text-sm text-neutral-500">Industry: {brand.industry}</p>}
            <button type="button" className="mt-2 rounded-lg px-4 py-2.5 font-medium" style={{ background: accent, color: onAccent }}>
              Create workspace
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
