// Small two-tone clipart per product, keyed by the names used in lines.js (goodFor).
// A product with no icon here falls back to a plain droplet, so renaming one never breaks the page.
// The accent shade comes from the line's own colour (set as --accent on each svg)
const ACCENT = { fillOpacity: 0.4, stroke: "none", style: { fill: "var(--accent)" } };

const ICONS = {
  "Real Fruit Pulp/Chunks": (
    <>
      <circle cx="24" cy="24" r="15" {...ACCENT} />
      <circle cx="24" cy="24" r="15" />
      <circle cx="24" cy="24" r="10.5" />
      <path d="M24 13.5v21M13.5 24h21M16.6 16.6l14.8 14.8M31.4 16.6 16.6 31.4" />
    </>
  ),
  "Nata De Coco": (
    <>
      <rect x="8" y="24" width="14" height="14" rx="3" transform="rotate(-10 15 31)" {...ACCENT} />
      <rect x="8" y="24" width="14" height="14" rx="3" transform="rotate(-10 15 31)" />
      <rect x="26" y="20" width="14" height="14" rx="3" transform="rotate(12 33 27)" {...ACCENT} />
      <rect x="26" y="20" width="14" height="14" rx="3" transform="rotate(12 33 27)" />
      <rect x="17" y="7" width="13" height="13" rx="3" transform="rotate(-6 23.5 13.5)" />
    </>
  ),
  "Protein Water": (
    <>
      <path d="M16 28q4-3 8 0t8 0v10a3 3 0 0 1-3 3H19a3 3 0 0 1-3-3z" {...ACCENT} />
      <path d="M20 6h8v6l4 6v20a3 3 0 0 1-3 3H19a3 3 0 0 1-3-3V18l4-6z" />
      <path d="M16 28q4-3 8 0t8 0" />
    </>
  ),
  "Electrolyte and Vitamin Water": (
    <>
      <path d="M24 6S12 20 12 29a12 12 0 0 0 24 0C36 20 24 6 24 6z" {...ACCENT} />
      <path d="M24 6S12 20 12 29a12 12 0 0 0 24 0C36 20 24 6 24 6z" />
      <path d="M26 22l-6 9h5l-2 7 7-10h-5z" />
    </>
  ),
  "RTD Iced and Herbal Tea": (
    <>
      <path d="M14.5 24h19l-1.5 16H16z" {...ACCENT} />
      <path d="M13 11h22l-3 29H16z" />
      <rect x="19" y="14" width="8" height="8" rx="2" transform="rotate(-12 23 18)" />
      <path d="M20 35c0-6 4-9 10-9 0 6-4 9-10 9zM20 35l7-6" />
    </>
  ),
  "Flavoured Sodas": (
    <>
      <path d="M15.5 22h17l-1.5 18H17z" {...ACCENT} />
      <path d="M13.5 13h21l-3 27h-15z" />
      <path d="M28 13l4-8h6" />
      <circle cx="22" cy="28" r="1.6" />
      <circle cx="27.5" cy="33" r="1.6" />
      <circle cx="25" cy="25" r="1.2" />
    </>
  ),
  "Energy drinks": (
    <>
      <rect x="15" y="8" width="18" height="32" rx="4" {...ACCENT} />
      <rect x="15" y="8" width="18" height="32" rx="4" />
      <path d="M15 14h18M15 34h18" />
      <path d="M25.5 17.5l-5 8h4l-1.5 6.5 6-9h-4z" />
    </>
  ),
  "Tonic Water": (
    <>
      <path d="M15 22h19l-1.5 18h-16z" {...ACCENT} />
      <path d="M13 16h22l-3 24H16z" />
      <circle cx="34" cy="13" r="7" fill="#b6d65a" fillOpacity="0.6" />
      <circle cx="34" cy="13" r="7" />
      <path d="M34 6v14M27 13h14" />
      <circle cx="21" cy="30" r="1.5" />
      <circle cx="26" cy="34" r="1.5" />
    </>
  ),
  "Sparkling Water": (
    <>
      <path d="M17 17h14l-.8 5.5a6.2 6.2 0 0 1-12.4 0z" {...ACCENT} />
      <path d="M16 6h16l-1.2 16a6.8 6.8 0 0 1-13.6 0z" />
      <path d="M24 29v10M17 41h14" />
      <circle cx="22" cy="17" r="1.4" />
      <circle cx="26.5" cy="12" r="1.4" />
      <circle cx="26" cy="20" r="1.1" />
    </>
  ),
  "Prebiotic and Probiotic Sodas": (
    <>
      <rect x="6" y="19" width="24" height="12" rx="6" transform="rotate(-30 18 25)" {...ACCENT} />
      <rect x="6" y="19" width="24" height="12" rx="6" transform="rotate(-30 18 25)" />
      <rect x="26" y="26" width="16" height="9" rx="4.5" transform="rotate(25 34 30.5)" />
      <circle cx="35" cy="14" r="2.5" />
      <circle cx="12" cy="37" r="2" />
      <circle cx="40" cy="22" r="1.4" />
    </>
  ),
};

const FALLBACK = (
  <>
    <path d="M24 6S12 20 12 29a12 12 0 0 0 24 0C36 20 24 6 24 6z" {...ACCENT} />
    <path d="M24 6S12 20 12 29a12 12 0 0 0 24 0C36 20 24 6 24 6z" />
  </>
);

// Sits above "Our trusted manufacturers"; shows what the selected line is suited to
export default function SuitableProducts({ products, accent = "#f2a33a" }) {
  if (!products?.length) return null;

  return (
    <div className="rounded-3xl border border-line bg-white p-7 sm:p-10">
      <h2 className="font-display text-3xl text-ink">Suitable products</h2>
      <p className="mt-3 max-w-2xl leading-relaxed text-muted">
        A few of the drinks this line is built for. Have something different in mind? We can customize it to your needs.
      </p>

      <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {products.map((name) => (
          <li key={name} className="flex flex-col items-center gap-4 rounded-2xl border border-line bg-mist p-5 text-center">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white text-brand-deep">
              <svg
                viewBox="0 0 48 48"
                className="h-14 w-14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ "--accent": accent }}
                aria-hidden="true"
              >
                {ICONS[name] ?? FALLBACK}
              </svg>
            </span>
            <span className="text-[15px] font-semibold leading-snug text-ink">{name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
