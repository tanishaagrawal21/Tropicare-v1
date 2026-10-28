import Link from "next/link";
import Container from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { qualityChecks } from "@/data/about";

export default function QualityReport() {
  return (
    <section className="bg-mist py-20 sm:py-28">
      <Container className="grid items-start gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-28">
          <Eyebrow>Quality, step by step</Eyebrow>
          <h2 className="mt-3 font-display text-4xl leading-[1.05] text-ink sm:text-5xl">
            Nothing leaves without a passing report.
          </h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted">
            <p>Quality starts on the line: our machines control filling, sealing and coding for every bottle.</p>
            <p>Then samples from each batch go to the lab for 12 checks. Only a batch that passes all 12 is released.</p>
          </div>
          <Link href="/services" className="mt-8 inline-flex items-center gap-2 font-semibold text-brand transition-all hover:gap-3">
            See how each line works <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* Styled like the batch release report the lab signs off */}
        <article aria-label="Batch release report" className="rounded-3xl border border-line bg-white p-6 shadow-xl shadow-brand-deep/5 sm:p-10">
          <header className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-dashed border-line pb-6">
            <div>
              <p className="font-code text-lg font-black uppercase tracking-widest text-brand">Batch release report</p>
              <p className="mt-1 text-sm text-muted">Tropicare Beverages · Quality lab</p>
            </div>
            <p className="font-code text-sm font-black uppercase tracking-widest text-muted">Every batch</p>
          </header>

          <ol className="divide-y divide-line">
            {qualityChecks.map((check, i) => (
              <li key={check} className="flex items-center gap-4 py-3.5">
                <span className="w-7 font-code text-sm font-black text-muted">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1 font-medium text-ink">{check}</span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1 font-code text-xs font-black uppercase text-brand">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                  Pass
                </span>
              </li>
            ))}
          </ol>

          <footer className="flex flex-wrap items-center justify-between gap-4 border-t-2 border-dashed border-line pt-6">
            <p className="font-code text-base font-black uppercase tracking-widest text-ink">
              Result: <span className="text-brand">Released</span>
            </p>
            <span className="rounded-full bg-brand px-4 py-1.5 font-code text-sm font-black uppercase text-white">
              12/12 passed
            </span>
          </footer>
        </article>
      </Container>
    </section>
  );
}
