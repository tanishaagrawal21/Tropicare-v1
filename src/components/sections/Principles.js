import Container from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { principles } from "@/data/about";

export default function Principles() {
  return (
    <section className="bg-brand-deep py-12 text-white sm:py-14">
      <Container>
        <Eyebrow tone="light">What drives us</Eyebrow>
        <dl className="mt-10 grid gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-white/10">
          {principles.map((item) => (
            <div key={item.label} className="md:px-10 md:first:pl-0 md:last:pr-0">
              <dt className="font-code text-sm font-black uppercase tracking-[0.2em] text-juice">{item.label}</dt>
              <dd className="mt-4 text-xl leading-relaxed text-white/90">{item.text}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
