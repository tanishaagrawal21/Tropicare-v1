import ButtonLink from "@/components/ui/ButtonLink";
import Container from "@/components/ui/Container";

export default function QuoteCta() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="grid items-center gap-8 rounded-[2.5rem] bg-brand px-7 py-14 text-white sm:px-14 lg:grid-cols-[1.4fr_1fr]">
          <h2 className="font-display text-4xl leading-[1.05] sm:text-5xl">Have a drink in mind? Let&apos;s bottle it.</h2>
          <div className="space-y-6">
            <p className="text-lg leading-relaxed text-white/80">
              Tell us about your product, pack size and volumes, and we&apos;ll get back to you with a quote.
            </p>
            <ButtonLink href="/contact" variant="light">
              Get a quote
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
