import Image from "next/image";

// Shows a real photo when src is set, otherwise a labelled placeholder frame
export default function PhotoSlot({ src, caption, sizes = "(min-width: 1024px) 33vw, 100vw", className = "" }) {
  return (
    <figure className={`relative overflow-hidden rounded-3xl ${className}`}>
      {src ? (
        <Image src={src} alt={caption} fill sizes={sizes} className="object-cover" />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 border-2 border-dashed border-line bg-mist text-muted">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <circle cx="9" cy="10" r="1.6" />
            <path d="m21 16-5-5-9 8" />
          </svg>
          <span className="text-sm">Photo coming soon</span>
        </div>
      )}
      <figcaption className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 font-code text-xs font-black uppercase tracking-widest text-brand">
        {caption}
      </figcaption>
    </figure>
  );
}
