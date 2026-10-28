"use client";

import { useState } from "react";
import Bottle from "@/components/illustrations/Bottle";
import { Eyebrow } from "@/components/ui/SectionHeading";

const formatSize = (ml) => (ml >= 1000 ? `${ml / 1000} L` : `${ml} ml`);

// Bottle heights scale with the cube root of volume, like real bottles do
const sizeHeight = (ml, maxMl) => Math.round(170 * Math.cbrt(ml / maxMl));

export default function LineExplorer({ lines }) {
  const [activeId, setActiveId] = useState(lines[0].id);
  const line = lines.find((l) => l.id === activeId);
  const maxMl = Math.max(...line.sizes);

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
              bubbles={line.look.bubbles}
              animate
              onDark
              className="absolute bottom-0 left-1/2 h-[85%] -translate-x-1/2"
            />
          </div>

          <div className="rounded-3xl border border-line bg-white p-7 sm:p-10">
            <Eyebrow>{line.short} line</Eyebrow>
            <h2 className="mt-3 font-display text-4xl leading-tight text-ink">{line.name}</h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{line.summary}</p>

            <p className="mt-8 text-sm font-semibold text-ink">Good for</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {line.goodFor.map((item) => (
                <li key={item} className="rounded-full bg-mist px-4 py-1.5 text-sm font-medium text-ink">
                  {item}
                </li>
              ))}
            </ul>

            <p className="mt-10 text-sm font-semibold text-ink">Pack sizes, drawn to scale</p>
            <ul className="mt-4 flex items-end gap-5 overflow-x-auto pb-1 sm:gap-8">
              {line.sizes.map((ml) => (
                <li key={ml} className="flex shrink-0 flex-col items-center gap-3">
                  <Bottle
                    id={`size-${line.id}-${ml}`}
                    liquid={line.look.liquid}
                    chunkColor={line.look.chunk}
                    chunks={line.look.chunks}
                    style={{ height: sizeHeight(ml, maxMl) }}
                  />
                  <span className="font-code text-sm font-black uppercase text-brand">{formatSize(ml)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Spec plate styled like a machine nameplate */}
        <section aria-labelledby="spec-title" className="relative rounded-3xl bg-brand-deep p-7 text-white sm:p-10">
          {["left-4 top-4", "right-4 top-4", "bottom-4 left-4", "bottom-4 right-4"].map((pos) => (
            <span key={pos} aria-hidden="true" className={`absolute ${pos} h-2.5 w-2.5 rounded-full bg-white/20 ring-1 ring-white/10`} />
          ))}
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h3 id="spec-title" className="font-display text-3xl">Machine specifications</h3>
            <p className="font-code text-sm font-black uppercase tracking-[0.2em] text-juice">Tropicare · {line.short}</p>
          </div>
          <dl className="mt-8 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {line.specs.map((spec) => (
              <div key={spec.label} className="flex items-baseline justify-between gap-4 border-t border-white/10 py-4">
                <dt className="text-sm text-white/65">{spec.label}</dt>
                <dd className="text-right font-code text-lg font-black uppercase text-brand-soft">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="process-title" className="rounded-3xl border border-line bg-white p-7 sm:p-10">
          <h3 id="process-title" className="font-display text-3xl text-ink">How it&apos;s made</h3>
          <p className="mt-2 text-muted">Each bottle moves through these stations, in this order.</p>
          <ol className="mt-10 grid gap-6 lg:grid-flow-col lg:auto-cols-fr lg:gap-x-0">
            {line.process.map((step, i) => {
              const last = i === line.process.length - 1;
              return (
                <li key={step} className="relative flex items-center gap-4 lg:flex-col lg:gap-3 lg:px-2 lg:text-center">
                  {!last && (
                    <span
                      aria-hidden="true"
                      className="belt absolute left-6 top-12 h-[calc(100%-1.5rem)] w-0.5 lg:left-1/2 lg:top-6 lg:h-0.5 lg:w-full"
                    />
                  )}
                  <span
                    className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 font-code text-sm font-black ${
                      last ? "border-juice bg-juice text-white" : "border-brand bg-white text-brand"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-semibold text-ink lg:text-sm">
                    {step}
                    {last && <span className="block text-sm font-normal text-muted">12 lab checks</span>}
                  </span>
                </li>
              );
            })}
          </ol>
        </section>
      </div>
    </div>
  );
}
