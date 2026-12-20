import Link from "next/link";
import Container from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";

export default function AboutPreview() {
  return (
    <section className="bg-mist py-20 sm:py-28">
      <Container>
        <Eyebrow>About us</Eyebrow>
      </Container>
      <Container className="mt-3 grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-20">
        <h2 className="font-display text-4xl leading-[1.05] text-ink sm:text-5xl">
          Your recipe, bottled the way you planned it.
        </h2>
        {/* pt lines the paragraph's first line up with the heading's first line */}
        <div className="space-y-6 text-lg leading-relaxed text-muted lg:pt-1.5">
          <p>
            Tropicare Beverages is a contract manufacturing partner for other brands. Clients provide the recipe and the
            label; we manufacture the product on our own hot-fill and carbonated lines, covering fruit-chunk juices and
            soft drinks.
          </p>
          <p>Every batch is lab tested before release, so what reaches your customers matches what you approved.</p>
          <Link href="/about" className="inline-flex items-center gap-2 font-semibold text-brand hover:gap-3 transition-all">
            More about us <span aria-hidden="true">→</span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
