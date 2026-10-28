"use client";

import { useState } from "react";
import Bottle from "@/components/illustrations/Bottle";
import { formatSize } from "@/lib/format";

const ALL = "All drinks";
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export default function ProductGrid({ products, categories }) {
  const [active, setActive] = useState(ALL);
  const filters = [ALL, ...categories.map((c) => c.name)];
  const lineFor = Object.fromEntries(categories.map((c) => [c.name, c.line]));
  const shown = active === ALL ? products : products.filter((p) => p.category === active);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={active === f}
              onClick={() => setActive(f)}
              className={`rounded-full px-5 py-2 text-[15px] font-semibold transition-colors ${
                active === f ? "bg-brand text-white" : "bg-mist text-muted hover:text-brand"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="text-sm text-muted">
          Showing {shown.length} {shown.length === 1 ? "drink" : "drinks"}
        </p>
      </div>

      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <li key={p.name} className="overflow-hidden rounded-3xl border border-line bg-white transition-colors hover:border-brand/40">
            <div className="flex h-56 items-end justify-center pt-6 sm:h-72 sm:pt-8" style={{ backgroundColor: p.look.tint }}>
              <Bottle
                id={`product-${slug(p.name)}`}
                liquid={p.look.liquid}
                chunkColor={p.look.chunk}
                chunks={p.look.chunks}
                bubbles={p.look.bubbles}
                className="h-full"
              />
            </div>
            <div className="p-7">
              <p className="font-code text-xs font-black uppercase tracking-[0.2em] text-brand">{lineFor[p.category]}</p>
              <h2 className="mt-2 font-display text-2xl text-ink">{p.name}</h2>
              <p className="mt-2 text-muted">{p.summary}</p>
              <ul aria-label="Pack sizes" className="mt-5 flex flex-wrap gap-2">
                {p.sizes.map((ml) => (
                  <li key={ml} className="rounded-full border border-line px-3 py-1 font-code text-xs font-black uppercase text-ink">
                    {formatSize(ml)}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
