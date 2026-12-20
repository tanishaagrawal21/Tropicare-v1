import Bottle from "@/components/illustrations/Bottle";
import ButtonLink from "@/components/ui/ButtonLink";
import Container from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";

const BATCH = [
  { label: "Hygiene", value: "tick", delay: "2.6s" },
  { label: "On time", value: "tick", delay: "3.1s" },
  { label: "Lab checks", value: "12/12", delay: "3.6s" },
];

// Small checked checkbox used instead of text for passed checks
function Tick() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] overflow-visible" role="img" aria-label="Passed">
      {/* Rounded box, open at the top-right so the tick can break out of it */}
      <path d="M13 3.5H6.5a3 3 0 0 0-3 3v11a3 3 0 0 0 3 3h11a3 3 0 0 0 3-3V13" fill="none" stroke="#0b5943" strokeWidth="2.4" strokeLinecap="round" />
      {/* Solid brush-style tick, larger than the box */}
      <path d="M6 11.6C7.4 10.5 9.4 10.8 10.6 12.6L11.3 13.7C14.2 8.4 18.2 4 23.4 1.2C19 6 15.6 11.6 11.9 19.2C11.5 20 10.6 20 10.2 19.2C9 16.4 7.6 13.6 6 11.6Z" fill="#0b5943" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="overflow-hidden">
      <Container className="grid items-center gap-16 py-10 sm:py-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10 lg:py-14">
        <div>
          <Eyebrow>Beverage co-packing</Eyebrow>
          {/* U+2011 non-breaking hyphens keep "chunk‑based" and "co‑packers" on one line */}
          <h1 className="mt-5 text-balance font-display text-[2.6rem] leading-[1.04] text-ink sm:text-6xl lg:text-5xl xl:text-[3.5rem]">
            One of the earliest <span className="text-brand">chunk‑based</span> co‑packers in India.
          </h1>
          <div className="mt-12 flex flex-wrap gap-3">
            <ButtonLink href="/contact">Get a quote</ButtonLink>
            <ButtonLink href="/services" variant="outline">
              See our production lines
            </ButtonLink>
          </div>
        </div>

        <div className="mx-auto mb-28 w-full max-w-sm lg:mb-0 lg:flex lg:max-w-none lg:justify-center">
         <div className="relative w-full lg:w-auto">
          {/* On desktop the arch height follows the screen height, so the whole bottle fits and the next section peeks in */}
          <div className="relative aspect-[4/5] rounded-t-full bg-brand-deep lg:h-[clamp(24rem,calc(100svh-12rem),46rem)] lg:w-auto">
            {/* Decorative circles stay clipped to the arch; the bottle is outside this layer so it can pop out of the top */}
            <div className="absolute inset-0 overflow-hidden rounded-t-full">
              <div className="absolute -right-10 top-16 h-40 w-40 rounded-full border border-white/10" />
              <div className="absolute -left-6 top-1/2 h-24 w-24 rounded-full border border-white/10" />
            </div>
            <Bottle
              id="hero"
              liquid="#f2a33a"
              chunkColor="#d9822b"
              chunks
              bubbles
              animate
              onDark
              className="absolute -bottom-[2%] left-1/2 h-[113%] -translate-x-1/2"
            />
          </div>

          {/* Hangs below the arch on small screens, overlaps its corner on desktop */}
          <div className="absolute bottom-0 left-4 w-60 translate-y-3/4 rounded-xl border border-line bg-white p-4 shadow-xl shadow-brand-deep/10 lg:-bottom-8 lg:-left-[6.25rem] lg:translate-y-0">
            <p className="font-code text-[0.95rem] font-black uppercase tracking-widest text-brand">Batch record</p>
            <dl className="mt-2 font-code text-[0.8rem] font-bold uppercase tracking-wider text-ink">
              {BATCH.map((row) => (
                <div key={row.label} className="animate-print flex h-7 items-center gap-2" style={{ animationDelay: row.delay }}>
                  <dt>{row.label}</dt>
                  <span className="mt-2 flex-1 border-b-2 border-dotted border-line" />
                  <dd className="text-brand">{row.value === "tick" ? <Tick /> : row.value}</dd>
                </div>
              ))}
            </dl>
            <div className="absolute -right-4 -top-4 rotate-[-10deg]">
              <span
                className="animate-stamp flex h-14 w-14 items-center justify-center rounded-full border-2 border-juice bg-white font-code text-[10px] font-black uppercase text-juice"
                style={{ animationDelay: "4.1s" }}
              >
                Passed
              </span>
            </div>
          </div>
         </div>
        </div>
      </Container>
    </section>
  );
}
