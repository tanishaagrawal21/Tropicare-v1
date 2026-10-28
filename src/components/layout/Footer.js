import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";

export default function Footer() {
  const { phones = [], email, address } = siteConfig.contact;
  const hasContact = phones.length > 0 || email || address;

  return (
    <footer className="bg-brand-deep text-white">
      <Container className="grid gap-12 py-16 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Image src="/logo-white.png" alt="Tropicare Beverages" width={1151} height={205} className="h-9 w-auto" />
          <p className="mt-6 max-w-sm leading-relaxed text-white/70">{siteConfig.description}</p>
        </div>

        <div>
          <Eyebrow tone="light">Pages</Eyebrow>
          <ul className="mt-5 space-y-3">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-white/80 hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <Eyebrow tone="light">Contact</Eyebrow>
          <ul className="mt-5 space-y-3 text-white/80">
            {phones.map((phone) => (
              <li key={phone}>
                <a href={`tel:${phone.replace(/\s/g, "")}`} className="hover:text-white">{phone}</a>
              </li>
            ))}
            {email && (
              <li>
                <a href={`mailto:${email}`} className="hover:text-white">{email}</a>
              </li>
            )}
            {address && <li className="leading-relaxed">{address}</li>}
            {!hasContact && (
              <li>
                <Link href="/contact" className="hover:text-white">Send us an enquiry →</Link>
              </li>
            )}
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="py-6 text-sm text-white/50">© Tropicare Beverages. All rights reserved.</Container>
      </div>
    </footer>
  );
}
