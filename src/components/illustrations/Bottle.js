// Bottle silhouette echoing the bottle in the logo's "I"; optional fruit chunks and bubbles
const BOTTLE =
  "M84 52 L84 92 C84 126 44 156 44 212 L44 296 C44 318 54 326 54 344 C54 362 44 370 44 392 L44 440 Q44 462 66 462 L134 462 Q156 462 156 440 L156 392 C156 370 146 362 146 344 C146 326 156 318 156 296 L156 212 C156 156 116 126 116 92 L116 52 Z";

const CHUNKS = [
  { x: 62, y: 430, s: 20, r: 18 },
  { x: 104, y: 438, s: 16, r: -12 },
  { x: 128, y: 418, s: 18, r: 30 },
  { x: 80, y: 396, s: 14, r: -25 },
  { x: 116, y: 372, s: 15, r: 8 },
  { x: 66, y: 352, s: 13, r: 40 },
  { x: 134, y: 336, s: 12, r: -18 },
  { x: 92, y: 320, s: 14, r: 22 },
  // above the label
  { x: 70, y: 220, s: 13, r: -15 },
  { x: 124, y: 210, s: 14, r: 20 },
  { x: 96, y: 190, s: 12, r: 38 },
  { x: 116, y: 164, s: 10, r: -28 },
  { x: 97, y: 128, s: 9, r: 24 },
];

// bubbles={true}: a few bubbles (home page hero)
const BUBBLES = [
  { x: 60, r: 3, d: 2.2 },
  { x: 76, r: 2, d: 3.4 },
  { x: 98, r: 3.5, d: 2.8 },
  { x: 118, r: 2.5, d: 4.1 },
  { x: 138, r: 3, d: 2.5 },
  { x: 88, r: 2, d: 4.8 },
];

// bubbles="fizzy": many small bubbles of mixed sizes, spread across the width, starting at staggered times
const FIZZY_SIZES = [1.6, 2.4, 3.2, 2, 3.8, 2.8];
const FIZZY_BUBBLES = Array.from({ length: 26 }, (_, i) => ({
  x: 52 + ((i * 37) % 96),
  r: FIZZY_SIZES[i % FIZZY_SIZES.length],
  d: Number(((i * 0.47) % 4.5).toFixed(2)),
}));

export default function Bottle({
  id,
  liquid,
  chunkColor,
  chunks = false,
  bubbles = false,
  animate = false,
  onDark = false,
  className = "",
  style,
}) {
  const clip = `bottle-${id}`;
  const outline = onDark ? "#e3efe8" : "#0b5943";

  return (
    <svg viewBox="0 0 200 480" className={className} style={style} aria-hidden="true">
      <defs>
        <clipPath id={clip}>
          <path d={BOTTLE} />
        </clipPath>
      </defs>

      <path d={BOTTLE} fill={onDark ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.7)"} />

      <g clipPath={`url(#${clip})`}>
        <g className={animate ? "animate-fill" : undefined}>
          <rect x="40" y="102" width="120" height="368" fill={liquid} />
          <path d="M40 106 Q70 96 100 106 T160 106 V114 H40 Z" fill="#ffffff" opacity="0.25" />
        </g>

        {chunks &&
          CHUNKS.map((c, i) => (
            <g
              key={i}
              className={animate ? "animate-chunk" : undefined}
              style={animate ? { animationDelay: `${1.7 + i * 0.12}s` } : undefined}
            >
              <rect
                x={c.x - c.s / 2}
                y={c.y - c.s / 2}
                width={c.s}
                height={c.s}
                rx={c.s / 4}
                fill={i % 2 ? chunkColor : "#ffffff"}
                opacity={i % 2 ? 0.9 : 0.45}
                transform={`rotate(${c.r} ${c.x} ${c.y})`}
              />
            </g>
          ))}

        {bubbles &&
          (bubbles === "fizzy" ? FIZZY_BUBBLES : BUBBLES).map((b, i) =>
            animate ? (
              <circle key={i} cx={b.x} cy="448" r={b.r} fill="#ffffff" className="animate-bubble" style={{ animationDelay: `${b.d}s` }} />
            ) : (
              <circle
                key={i}
                cx={b.x}
                cy={bubbles === "fizzy" ? 130 + ((i * 53) % 310) : 250 + ((i * 47) % 190)}
                r={b.r}
                fill="#ffffff"
                opacity="0.6"
              />
            )
          )}

        <rect x="40" y="234" width="120" height="54" fill="#ffffff" opacity="0.94" />
        <text x="100" y="266" textAnchor="middle" fontSize="16" letterSpacing="1" fill="#0b5943" style={{ fontFamily: "var(--font-rozha)" }}>
          TROPICARE
        </text>
        <text x="100" y="279" textAnchor="middle" fontSize="6" letterSpacing="2.5" fontWeight="700" fill="#0b5943">
          BEVERAGES
        </text>

        <rect x="54" y="300" width="7" height="140" rx="3.5" fill="#ffffff" opacity="0.3" />
      </g>

      <path d={BOTTLE} fill="none" stroke={outline} strokeWidth="3" strokeLinejoin="round" />
      <rect x="80" y="54" width="40" height="7" rx="3.5" fill={outline} />
      <rect x="78" y="22" width="44" height="32" rx="6" fill={outline} />
      {[88, 96, 104, 112].map((x) => (
        <line key={x} x1={x} y1="27" x2={x} y2="49" stroke={onDark ? "#063a2b" : "#ffffff"} strokeWidth="2" opacity="0.5" />
      ))}
    </svg>
  );
}
