import { mulberry32 } from "@/lib/modules";

/**
 * Stepped "pixel" boundary that grows up from the top of a coloured section.
 * Cells rise in a left-to-right wave (bottom row first), so each colour change
 * reads as a deliberate transition rather than a hard cut.
 * Deterministic (seeded) so server and client markup match.
 */
export default function PixelEdge({ color, seed = 1, cols = 24 }: { color: string; seed?: number; cols?: number }) {
  const rand = mulberry32(seed);
  const bottom = Array.from({ length: cols }, () => rand() < 0.62);
  const top = bottom.map((on) => on && rand() < 0.32);
  const wave = (col: number, row: 0 | 1) => Math.round((col / cols) * 520 + rand() * 90 + (row === 0 ? 110 : 0));
  const cells = [
    ...top.map((on, col) => ({ on, delay: wave(col, 0) })),
    ...bottom.map((on, col) => ({ on, delay: wave(col, 1) })),
  ];

  return (
    <div
      aria-hidden="true"
      data-reveal=""
      className="pixel-edge"
      style={{ "--edge-color": color, "--cols": cols } as React.CSSProperties}
    >
      {cells.map((cell, i) => (
        <span key={i} data-off={cell.on ? undefined : ""} style={{ "--d": cell.delay } as React.CSSProperties} />
      ))}
    </div>
  );
}
