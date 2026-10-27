import Bottle from "@/components/illustrations/Bottle";
import ButtonLink from "@/components/ui/ButtonLink";
import Container from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";

const BATCH = [
  { label: "Hot-fill", value: "Done", delay: "2.6s" },
  { label: "Lab checks", value: "12/12", delay: "3.1s" },
  { label: "Status", value: "Released", delay: "3.6s" },
];

export default function Hero() {
  return (
    <section className="overflow-hidden">
      <Container className="grid items-center gap-16 py-14 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:py-24">
        <div>
          <Eyebrow>Beverage co-packing · India</Eyebrow>
          {/* U+2011 non-breaking hyphens keep "chunk‑based" and "co‑packers" on one line */}
          <h1 className="mt-5 text-balance font-display text-[2.6rem] leading-[1.04] text-ink sm:text-6xl xl:text-7xl">
            One of the earliest <span className="text-brand">chunk‑based</span> co‑packers in India.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            We fill fruit-chunk drinks, juices and carbonated soft drinks for beverage brands. Every batch passes 12 lab
            checks before it leaves our plant.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/contact">Get a quote</ButtonLink>
            <ButtonLink href="/services" variant="outline">
              See our production lines
            </ButtonLink>
          </div>
        </div>

        <div className="relative mx-auto mb-28 w-full max-w-sm lg:mb-0 lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-full bg-brand-deep">
            <div className="absolute -right-10 top-16 h-40 w-40 rounded-full border border-white/10" />
            <div className="absolute -left-6 top-1/2 h-24 w-24 rounded-full border border-white/10" />
            <Bottle
              id="hero"
              liquid="#f2a33a"
              chunkColor="#d9822b"
              chunks
              bubbles
              animate
              onDark
              className="absolute bottom-0 left-1/2 h-[88%] -translate-x-1/2"
            />
          </div>

          {/* Hangs below the arch on small screens, overlaps its corner on desktop */}
          <div className="absolute bottom-0 left-4 w-60 translate-y-3/4 rounded-2xl border border-line bg-white p-5 shadow-xl shadow-brand-deep/10 lg:-bottom-8 lg:-left-10 lg:translate-y-0">
            <p className="font-code text-base font-black uppercase tracking-widest text-brand">Batch record</p>
            <dl className="mt-3 space-y-2 font-code text-sm font-bold uppercase tracking-wider text-ink">
              {BATCH.map((row) => (
                <div key={row.label} className="animate-print flex items-baseline gap-2" style={{ animationDelay: row.delay }}>
                  <dt>{row.label}</dt>
                  <span className="flex-1 border-b-2 border-dotted border-line" />
                  <dd className="text-brand">{row.value}</dd>
                </div>
              ))}
            </dl>
            <div className="absolute -right-5 -top-5 rotate-[-10deg]">
              <span
                className="animate-stamp flex h-16 w-16 items-center justify-center rounded-full border-2 border-juice bg-white font-code text-xs font-black uppercase text-juice"
                style={{ animationDelay: "4.1s" }}
              >
                Passed
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
