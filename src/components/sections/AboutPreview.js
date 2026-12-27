import Link from "next/link";
import Container from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";

export default function AboutPreview() {
  return (
    <section className="bg-mist py-12 sm:py-14">
      <Container>
        {/* The text stroke thickens the dots; the font is already at its heaviest weight */}
        <Eyebrow className="text-base [-webkit-text-stroke:0.7px]">About us</Eyebrow>
      </Container>
      <Container className="mt-3 grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-20">
        <h2 className="font-display text-4xl leading-[1.05] text-ink sm:text-5xl">
          Your recipe, bottled the way you planned it.
        </h2>
        {/* pt lines the paragraph's first line up with the heading's first line */}
        <div className="space-y-6 text-lg leading-relaxed text-muted lg:pt-1.5">
          <p>
            Tropicare Beverages is a contract manufacturing company. Clients provide the recipe; we fill it for them on our
            <strong className="font-semibold text-ink"> brand-new, high-speed lines</strong>.
          </p>
          <p>
            Our fully automated filling line runs with 
            <strong className="font-semibold text-ink"> minimal human interference</strong>, so fills stay accurate and every batch matches
            your approved sample.
          </p>
          <p>With advanced equipments, we can offer a versatile product portfolio and <strong className="font-semibold text-ink"> customize formulations </strong> to suit your requirements.</p>
          <Link href="/about" className="inline-flex items-center gap-2 font-semibold text-brand hover:gap-3 transition-all">
            More about us <span aria-hidden="true">→</span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
