/**
 * Original glyphs for the four competition formats, built from the module
 * system. Each one transforms on card hover/focus (`group` on the card).
 */

const ease = "transition-transform duration-700 ease-out-expo";
const quarter = "M0 60V0A60 60 0 0 1 60 60Z";

function Design() {
  // Four quarter-circles: scattered petals at rest → one whole circle on hover.
  const cells = [
    { x: 0, y: 0, rot: 270 },
    { x: 60, y: 0, rot: 0 },
    { x: 60, y: 60, rot: 90 },
    { x: 0, y: 60, rot: 180 },
  ];
  return (
    <>
      {cells.map((cell) => (
        <g key={`${cell.x}-${cell.y}`} transform={`translate(${cell.x} ${cell.y})`}>
          <g
            className={`${ease} [transform-box:fill-box] [transform-origin:center] [rotate:calc(var(--r)*1deg_+_180deg)] group-hover:[rotate:calc(var(--r)*1deg)] group-focus-within:[rotate:calc(var(--r)*1deg)]`}
            style={{ "--r": cell.rot } as React.CSSProperties}
          >
            <path d={quarter} fill="currentColor" transform="scale(0.94) translate(1.9 1.9)" />
          </g>
        </g>
      ))}
    </>
  );
}

function Poster() {
  return (
    <>
      <rect x="18" y="14" width="64" height="86" rx="6" fill="currentColor" opacity="0.35" className={`${ease} [transform-box:fill-box] [transform-origin:bottom_left] group-hover:-translate-x-2 group-hover:-rotate-6`} />
      <rect x="28" y="20" width="64" height="86" rx="6" fill="currentColor" opacity="0.6" className={`${ease} [transform-box:fill-box] [transform-origin:bottom_center] group-hover:-rotate-1`} />
      <g className={`${ease} [transform-box:fill-box] [transform-origin:bottom_right] group-hover:translate-x-3 group-hover:rotate-6`}>
        <rect x="38" y="26" width="64" height="86" rx="6" fill="currentColor" />
        <rect x="48" y="40" width="30" height="4" rx="2" fill="var(--glyph-ink)" />
        <rect x="48" y="50" width="44" height="4" rx="2" fill="var(--glyph-ink)" opacity="0.6" />
        <path d="M60 64h24v24H60z" fill="var(--glyph-ink)" opacity="0.85" />
      </g>
      <path
        d="M104 4C104 13 107 16 116 16C107 16 104 19 104 28C104 19 101 16 92 16C101 16 104 13 104 4Z"
        fill="currentColor"
        className={`${ease} [transform-box:fill-box] [transform-origin:center] scale-0 group-hover:scale-100 group-hover:rotate-90`}
      />
    </>
  );
}

function CaseStudy() {
  return (
    <>
      <path
        d="M22 60H44M44 60C56 60 56 26 70 26H80M44 60H80M44 60C56 60 56 94 70 94H80M92 26C102 26 102 60 108 60M92 94C102 94 102 60 108 60M92 60H104"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        pathLength={1}
        className="[stroke-dasharray:1] [stroke-dashoffset:0.62] transition-[stroke-dashoffset] duration-1000 ease-out-expo group-hover:[stroke-dashoffset:0]"
      />
      <circle cx="18" cy="60" r="12" fill="currentColor" />
      {[26, 60, 94].map((y) => (
        <rect key={y} x="76" y={y - 10} width="20" height="20" rx="3" fill="currentColor" opacity={y === 60 ? 1 : 0.55} className={`${ease} [transform-box:fill-box] [transform-origin:center] group-hover:rotate-45`} />
      ))}
      <path
        d="M110 46C110 56 112 58 120 60C112 62 110 64 110 74C110 64 108 62 100 60C108 58 110 56 110 46Z"
        fill="currentColor"
        className={`${ease} [transform-box:fill-box] [transform-origin:center] opacity-40 group-hover:scale-125 group-hover:opacity-100`}
      />
    </>
  );
}

function Paper() {
  const lines = [
    { y: 22, w: 58 },
    { y: 34, w: 70 },
    { y: 46, w: 48 },
    { y: 58, w: 64 },
    { y: 70, w: 40 },
  ];
  return (
    <>
      <rect x="8" y="8" width="84" height="104" rx="8" fill="currentColor" opacity="0.2" />
      {lines.map((line, i) => (
        <rect
          key={line.y}
          x="18"
          y={line.y}
          width={line.w}
          height="5"
          rx="2.5"
          fill="currentColor"
          className={`${ease} origin-left [transform-box:fill-box] scale-x-[0.55] group-hover:scale-x-100`}
          style={{ transitionDelay: `${i * 50}ms` }}
        />
      ))}
      <g className={`${ease} [transform-box:fill-box] [transform-origin:center] group-hover:-translate-y-2`}>
        <path d="M64 112A28 28 0 0 1 120 112Z" fill="currentColor" />
        <circle cx="92" cy="96" r="5" fill="var(--glyph-ink)" />
      </g>
    </>
  );
}

const glyphs = {
  "design-challenge": Design,
  "poster-presentations": Poster,
  "case-study": CaseStudy,
  "paper-presentations": Paper,
} as const;

export default function FormatGlyph({ id, className = "" }: { id: string; className?: string }) {
  const Glyph = glyphs[id as keyof typeof glyphs];
  if (!Glyph) return null;
  return (
    <svg viewBox="0 0 120 120" className={`overflow-visible ${className}`} aria-hidden="true" focusable="false">
      <Glyph />
    </svg>
  );
}
