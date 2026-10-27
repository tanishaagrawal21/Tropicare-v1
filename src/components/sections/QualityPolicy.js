import Container from "@/components/ui/Container";
import SectionHeading, { Eyebrow } from "@/components/ui/SectionHeading";

const CHECKS = Array.from({ length: 12 }, (_, i) => i + 1);

export default function QualityPolicy() {
  return (
    <section className="bg-brand-deep py-20 text-white sm:py-28">
      <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading
            tone="light"
            eyebrow="Excellence in every drop"
            title="Our quality policy"
            intro="Every batch is lab tested before it is released. Twelve checks, every time. If a batch misses one, it does not leave the plant."
          />
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:p-10">
          <div className="flex items-baseline justify-between gap-4">
            <Eyebrow tone="light">Before every batch</Eyebrow>
            <p className="font-code text-3xl font-black text-juice">12/12</p>
          </div>
          <ol className="mt-8 grid grid-cols-4 gap-3 sm:grid-cols-6">
            {CHECKS.map((n) => (
              <li
                key={n}
                className="flex aspect-square flex-col items-center justify-center gap-1 rounded-2xl bg-brand text-brand-soft"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                <span className="font-code text-xs font-black">
                  <span className="sr-only">Check </span>
                  {String(n).padStart(2, "0")}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
