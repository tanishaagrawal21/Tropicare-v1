import Link from "next/link";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { productionLines } from "@/data/lines";

const ICONS = {
  heat: (
    <>
      <path d="M10 13.5V5a2 2 0 1 1 4 0v8.5a4 4 0 1 1-4 0Z" />
      <path d="M12 9v7M17 6h2M17 9h2" />
    </>
  ),
  fizz: (
    <>
      <circle cx="9" cy="16" r="3.5" />
      <circle cx="15.5" cy="9" r="2.5" />
      <circle cx="10" cy="5" r="1.5" />
      <circle cx="17" cy="16.5" r="1.5" />
    </>
  ),
};

export default function Capabilities() {
  return (
    <section className="bg-mist py-12 sm:py-14">
      <Container>
        <SectionHeading
          eyebrow="Our lines"
          eyebrowClassName="text-base [-webkit-text-stroke:0.7px]"
          title="Choose the line that fits your drink"
          intro="Two dedicated lines, for different product needs."
        />

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {productionLines.map((line) => (
            <article
              key={line.id}
              className="group flex flex-col rounded-3xl border border-line bg-white p-8 transition-colors hover:border-brand/40 sm:p-10"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-soft text-brand">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                  {ICONS[line.icon]}
                </svg>
              </span>
              <h3 className="mt-8 font-display text-3xl text-ink">{line.name}</h3>
              <p className="mt-4 leading-relaxed text-muted">{line.summary}</p>

              <p className="mt-8 font-code text-xs font-black uppercase tracking-[0.2em] text-brand">Good for</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {line.goodFor.map((item) => (
                  <li key={item} className="rounded-full bg-mist px-4 py-1.5 text-sm font-medium text-ink">
                    {item}
                  </li>
                ))}
              </ul>

              <Link
                href="/services"
                className="mt-auto inline-flex items-center gap-2 pt-10 font-semibold text-brand transition-all group-hover:gap-3"
              >
                Sizes and machine specs <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
