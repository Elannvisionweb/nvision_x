import { buildXGrid, modulePath, type ModuleKind } from "@/lib/modules";

const UNIT = 100;
const GAP = 0.1;

type Props = {
  className?: string;
  /** Palette in index order: lime, violet, blue, lilac, paper. */
  palette?: readonly [string, string, string, string, string];
  /** Colour for the grid marks between modules. */
  markColor?: string;
};

/**
 * Static, server-rendered nVisionX X — the same construction as the hero
 * canvas. Modules assemble from the centre outwards when an ancestor (or the
 * SVG itself) receives `data-inview` from the reveal runtime.
 */
export default function ModuleX({
  className = "",
  palette = ["var(--color-lime)", "var(--color-violet)", "var(--color-blue)", "var(--color-lilac)", "var(--color-paper)"],
  markColor = "currentColor",
}: Props) {
  const n = 9;
  const cells = buildXGrid(n);
  const paths = new Map<ModuleKind, string>();
  const pathFor = (kind: ModuleKind) => {
    if (!paths.has(kind)) paths.set(kind, modulePath(kind, UNIT * (1 - GAP)));
    return paths.get(kind)!;
  };
  const arm = 9;

  return (
    <svg viewBox={`0 0 ${n * UNIT} ${n * UNIT}`} className={`module-x ${className}`} aria-hidden="true" focusable="false">
      {cells.map((cell) => {
        const cx = cell.c * UNIT + UNIT / 2;
        const cy = cell.r * UNIT + UNIT / 2;
        if (!cell.inX) {
          return (
            <path
              key={`${cell.r}-${cell.c}`}
              d={`M${cx - arm} ${cy}H${cx + arm}M${cx} ${cy - arm}V${cy + arm}`}
              stroke={markColor}
              strokeOpacity="0.28"
              strokeWidth="2"
            />
          );
        }
        return (
          <g key={`${cell.r}-${cell.c}`} transform={`translate(${cx} ${cy}) rotate(${cell.rot * 90})`}>
            <path
              data-m=""
              d={pathFor(cell.kind)}
              fill={palette[cell.color]}
              fillRule="evenodd"
              style={{ "--d": Math.round(cell.dist * 90) } as React.CSSProperties}
            />
          </g>
        );
      })}
    </svg>
  );
}
