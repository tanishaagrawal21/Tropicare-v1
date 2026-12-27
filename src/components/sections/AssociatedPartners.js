import Image from "next/image";

// Shown under the line card; the partners change with the selected production line
export default function AssociatedPartners({ partners }) {
  if (!partners?.length) return null;

  return (
    <div className="rounded-3xl border border-line bg-white p-7 sm:p-10">
      <h2 className="font-display text-3xl text-ink">Our trusted manufacturers</h2>

      {/* One partner per row, stacked vertically */}
      <ul className="mt-8 space-y-4">
        {partners.map((partner) => (
          <li
            key={partner.name}
            className="flex flex-col gap-5 rounded-2xl border border-line bg-mist p-5 sm:flex-row sm:items-center sm:gap-8 sm:p-6"
          >
            <div className="relative flex h-24 w-full shrink-0 items-center justify-center rounded-xl bg-white sm:w-56">
              {partner.logo ? (
                <Image
                  src={partner.logo}
                  alt={`${partner.name} logo`}
                  fill
                  sizes="(min-width: 640px) 14rem, 90vw"
                  className="object-contain p-4"
                />
              ) : (
                <span className="text-center font-code text-xs font-black uppercase tracking-widest text-muted/70">
                  Logo coming soon
                </span>
              )}
            </div>

            <div>
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <p className="font-display text-2xl text-ink">{partner.name}</p>
                <p className="font-code text-sm font-black uppercase tracking-[0.15em] text-brand">{partner.service}</p>
              </div>
              <p className="mt-2 max-w-2xl leading-relaxed text-muted">{partner.praise}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
