import Link from "next/link";
import Bottle from "@/components/illustrations/Bottle";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { productRange } from "@/data/products";

export default function Collection() {
  return (
    <section className="bg-mist py-20 sm:py-28">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Our collection" title="Premium beverage range" />
          <Link href="/products" className="inline-flex items-center gap-2 font-semibold text-brand transition-all hover:gap-3">
            See all products <span aria-hidden="true">→</span>
          </Link>
        </div>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {productRange.map((item, i) => (
            <li key={item.name} className="overflow-hidden rounded-3xl bg-white">
              <div className="flex h-80 items-end justify-center pt-8" style={{ backgroundColor: item.tint }}>
                <Bottle
                  id={`range-${i}`}
                  liquid={item.liquid}
                  chunkColor={item.chunk}
                  chunks={item.chunks}
                  bubbles={item.bubbles}
                  className="h-full"
                />
              </div>
              <div className="p-7">
                <p className="font-code text-xs font-black uppercase tracking-[0.2em] text-brand">{item.line}</p>
                <h3 className="mt-2 font-display text-2xl text-ink">{item.name}</h3>
                <p className="mt-2 text-muted">{item.summary}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
