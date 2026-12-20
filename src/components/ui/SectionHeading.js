// Dot-matrix eyebrow (like a printed batch code) over a display-serif title
export function Eyebrow({ tone = "brand", className = "", children }) {
  const color = tone === "light" ? "text-brand-soft" : "text-brand";
  return (
    <p className={`font-code text-sm font-black uppercase tracking-[0.2em] ${color} ${className}`}>{children}</p>
  );
}

export default function SectionHeading({ eyebrow, eyebrowClassName = "", title, intro, tone = "brand", className = "" }) {
  const titleColor = tone === "light" ? "text-white" : "text-ink";
  const introColor = tone === "light" ? "text-white/75" : "text-muted";
  return (
    <div className={`max-w-2xl ${className}`}>
      {eyebrow && (
        <Eyebrow tone={tone} className={eyebrowClassName}>
          {eyebrow}
        </Eyebrow>
      )}
      <h2 className={`mt-3 font-display text-4xl leading-[1.05] sm:text-5xl ${titleColor}`}>{title}</h2>
      {intro && <p className={`mt-5 text-lg leading-relaxed ${introColor}`}>{intro}</p>}
    </div>
  );
}
