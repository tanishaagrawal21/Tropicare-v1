import ContactForm from "@/components/forms/ContactForm";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";

export const metadata = {
  title: "Contact Us",
  description: "Get a quote from Tropicare Beverages for co-packing fruit-chunk drinks, juices and carbonated soft drinks.",
};

const INCLUDE = [
  "The drink you want to make",
  "Pack type and size",
  "Expected monthly volume",
  "When you'd like to start",
];

export default function ContactPage() {
  const { phone, email, address } = siteConfig.contact;

  return (
    <main>
      <PageHeader
        eyebrow="Contact us"
        title="Let's talk about your drink."
        intro="Send us a few details and we'll get back to you with next steps and a quote."
      />

      <Container className="grid gap-12 py-16 sm:py-20 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
        <aside className="space-y-12">
          <div>
            <Eyebrow>Helpful to include</Eyebrow>
            <ul className="mt-5 space-y-4">
              {INCLUDE.map((item) => (
                <li key={item} className="flex items-start gap-3 text-ink">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {(phone || email || address) && (
            <div>
              <Eyebrow>Or reach us directly</Eyebrow>
              <ul className="mt-5 space-y-3 text-ink">
                {phone && <li><a href={`tel:${phone.replace(/\s/g, "")}`} className="font-semibold text-brand hover:underline">{phone}</a></li>}
                {email && <li><a href={`mailto:${email}`} className="font-semibold text-brand hover:underline">{email}</a></li>}
                {address && <li className="leading-relaxed text-muted">{address}</li>}
              </ul>
            </div>
          )}
        </aside>

        <div className="rounded-3xl border border-line bg-white p-6 shadow-xl shadow-brand-deep/5 sm:p-10">
          <h2 className="font-display text-3xl text-ink">Send an enquiry</h2>
          <p className="mt-2 text-muted">All fields are required unless marked optional.</p>
          <div className="mt-8">
            <ContactForm />
          </div>
        </div>
      </Container>
    </main>
  );
}
