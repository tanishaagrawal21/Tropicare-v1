import Image from "next/image";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { allPartners } from "@/data/partners";

// Home page band: the four equipment makers behind our lines
export default function PartnersBand() {
  return (
    <section className="py-12 sm:py-14">
      <Container>
        <SectionHeading
          eyebrow="Our trusted manufacturers"
          eyebrowClassName="text-base [-webkit-text-stroke:0.7px]"
          title="Top-grade machinery, from India's leading makers."
          intro="Our lines run on equipment from trusted manufacturers, so every batch is filled with precision."
        />

        <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {allPartners.map((partner) => (
            <li key={partner.name} className="rounded-2xl border border-line bg-white p-4 sm:p-5">
              <div className="relative h-20 sm:h-24">
                {partner.logo ? (
                  <Image
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    fill
                    sizes="(min-width: 1024px) 16rem, 45vw"
                    className="object-contain"
                  />
                ) : null}
              </div>
              <p className="mt-4 border-t border-line pt-3 text-center font-code text-sm font-black uppercase tracking-[0.15em] text-brand">
                {partner.service}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
