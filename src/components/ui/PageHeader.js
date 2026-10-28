import Container from "./Container";
import { Eyebrow } from "./SectionHeading";

// Top band for inner pages: eyebrow, page title (the page's h1) and a short intro
export default function PageHeader({ eyebrow, title, intro }) {
  return (
    <section className="border-b border-line bg-mist">
      <Container className="py-14 sm:py-20">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-4 max-w-3xl text-balance font-display text-5xl leading-[1.04] text-ink sm:text-6xl">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>}
      </Container>
    </section>
  );
}
