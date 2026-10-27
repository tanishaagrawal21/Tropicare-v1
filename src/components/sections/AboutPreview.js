import Link from "next/link";
import Container from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";

export default function AboutPreview() {
  return (
    <section className="bg-mist py-20 sm:py-28">
      <Container className="grid gap-10 lg:grid-cols-2 lg:gap-20">
        <div>
          <Eyebrow>About us</Eyebrow>
          <h2 className="mt-3 font-display text-4xl leading-[1.05] text-ink sm:text-5xl">
            Your recipe, bottled the way you planned it.
          </h2>
        </div>
        <div className="space-y-6 text-lg leading-relaxed text-muted lg:pt-10">
          <p>
            Tropicare Beverages manufactures drinks for other brands. You bring the recipe and the brand; we run
            production on our own lines, from hot-filling fruit-chunk juices to carbonating soft drinks.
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
