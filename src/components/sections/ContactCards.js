import { Eyebrow } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";

const ICONS = {
  pin: (
    <>
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 1 1 14 0C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  phone: <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
};

const linkClass = "font-semibold text-ink hover:text-brand";

export default function ContactCards() {
  const { address, phones = [], email, hours = [] } = siteConfig.contact;

  const cards = [
    address && {
      icon: "pin",
      label: "Factory address",
      body: (
        <>
          <p className="leading-relaxed text-ink">{address}</p>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand hover:gap-2 transition-all"
          >
            Open in Google Maps <span aria-hidden="true">→</span>
          </a>
        </>
      ),
    },
    phones.length > 0 && {
      icon: "phone",
      label: "Call us",
      body: phones.map((p) => (
        <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className={`block ${linkClass}`}>
          {p}
        </a>
      )),
    },
    email && {
      icon: "mail",
      label: "Email us",
      body: (
        <a href={`mailto:${email}`} className={`break-all ${linkClass}`}>
          {email}
        </a>
      ),
    },
    hours.length > 0 && {
      icon: "clock",
      label: "Working hours",
      body: hours.map((h) => (
        <p key={h} className="text-ink">
          {h}
        </p>
      )),
    },
  ].filter(Boolean);

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        // Icon beside the text on small screens, stacked on desktop
        <li
          key={card.label}
          className="group flex items-start gap-5 rounded-3xl border border-line bg-white p-5 shadow-lg shadow-brand-deep/5 transition-colors hover:border-brand/40 sm:p-7 lg:block"
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-soft text-brand transition-colors group-hover:bg-brand group-hover:text-white">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {ICONS[card.icon]}
            </svg>
          </span>
          <div className="min-w-0 lg:mt-6">
            <Eyebrow>{card.label}</Eyebrow>
            <div className="mt-3 space-y-1">{card.body}</div>
          </div>
        </li>
      ))}
    </ul>
  );
}
