"use client";

import { useState } from "react";
import Bottle from "@/components/illustrations/Bottle";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { partnersByLine } from "@/data/partners";
import { formatSize } from "@/lib/format";
import AssociatedPartners from "./AssociatedPartners";
import SuitableProducts from "./SuitableProducts";

// Largest pack we can customize to, shown next to the sizes drawn below
const MAX_CUSTOM_ML = 2000;

// Bottle heights scale with the cube root of volume, like real bottles do
const sizeHeight = (ml, maxMl) => Math.round(170 * Math.cbrt(ml / maxMl));

export default function LineExplorer({ lines }) {
  const [activeId, setActiveId] = useState(lines[0].id);
  const line = lines.find((l) => l.id === activeId);
  const maxMl = Math.max(...line.sizes);
  const minMl = Math.min(...line.sizes);

  // Arrow keys move between tabs, as screen-reader users expect
  const onKeyDown = (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const i = lines.findIndex((l) => l.id === activeId);
    const next = lines[(i + (e.key === "ArrowRight" ? 1 : lines.length - 1)) % lines.length];
    setActiveId(next.id);
    document.getElementById(`tab-${next.id}`)?.focus();
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="Production lines"
        onKeyDown={onKeyDown}
        className="inline-flex flex-wrap gap-1 rounded-full border border-line bg-mist p-1.5"
      >
        {lines.map((l) => {
          const selected = l.id === activeId;
          return (
            <button
              key={l.id}
              id={`tab-${l.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="line-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveId(l.id)}
              className={`rounded-full px-5 py-2.5 text-[15px] font-semibold transition-colors sm:px-7 ${
                selected ? "bg-brand text-white shadow-md shadow-brand/20" : "text-muted hover:text-brand"
              }`}
            >
              {l.short}
            </button>
          );
        })}
      </div>

      <div id="line-panel" role="tabpanel" aria-labelledby={`tab-${line.id}`} className="mt-10 space-y-6">
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="relative min-h-80 overflow-hidden rounded-3xl bg-brand-deep lg:rounded-t-full">
            <div className="absolute -right-8 top-10 h-32 w-32 rounded-full border border-white/10" />
            {/* key replays the fill animation each time the line changes */}
            <Bottle
              key={line.id}
              id={`explorer-${line.id}`}
              liquid={line.look.liquid}
              chunkColor={line.look.chunk}
              chunks={line.look.chunks}
              bubbles={line.look.bubbles ? "fizzy" : false}
              animate
              onDark
              className="absolute bottom-0 left-1/2 h-[85%] -translate-x-1/2"
            />
          </div>

          <div className="rounded-3xl border border-line bg-white p-7 sm:p-10">
            <Eyebrow className="text-lg!">{line.short} line</Eyebrow>

            {/* Spec plate styled like a machine nameplate */}
            <section aria-labelledby="spec-title" className="relative mt-5 rounded-2xl bg-brand-deep p-6 text-white sm:p-8">
              {["left-3 top-3", "right-3 top-3", "bottom-3 left-3", "bottom-3 right-3"].map((pos) => (
                <span key={pos} aria-hidden="true" className={`absolute ${pos} h-2 w-2 rounded-full bg-white/20 ring-1 ring-white/10`} />
              ))}
              <h3 id="spec-title" className="font-display text-2xl">Machine specifications</h3>
              <dl className="mt-6 grid gap-x-10 sm:grid-cols-2">
                {line.specs.map((spec) => (
                  <div key={spec.label} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-white/10 py-3.5">
                    <dt className="text-sm text-white/65">{spec.label}</dt>
                    <dd className="ml-auto whitespace-nowrap text-right font-code text-lg font-black uppercase text-brand-soft">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <p className="mt-8 text-base font-semibold text-ink">
              Pack size
              <span className="font-normal text-muted">
                {" "}· customizable from {formatSize(minMl)} up to {formatSize(MAX_CUSTOM_ML)}
              </span>
            </p>
            <ul className="mt-4 flex items-end gap-5 overflow-x-auto pb-1 sm:gap-8">
              {line.sizes.map((ml) => (
                <li key={ml} className="flex shrink-0 flex-col items-center gap-3">
                  <Bottle
                    id={`size-${line.id}-${ml}`}
                    liquid={line.look.liquid}
                    chunkColor={line.look.chunk}
                    chunks={line.look.chunks}
                    bubbles={line.look.bubbles ? "fizzy" : false}
                    style={{ height: sizeHeight(ml, maxMl) }}
                  />
                  <span className="font-code text-sm font-black uppercase text-brand">{formatSize(ml)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <SuitableProducts products={line.goodFor} accent={line.look.liquid} />

        <AssociatedPartners partners={partnersByLine[line.id]} />
      </div>
    </div>
  );
}
