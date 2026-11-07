import { moduleField, modulePath, type FieldAnchor, type ModuleKind } from "@/lib/modules";

type Props = {
  cols: number;
  rows: number;
  seed: number;
  colors: readonly (readonly [string, number])[];
  kinds?: readonly (readonly [ModuleKind, number])[];
  density?: number;
  /** Concentrate the pattern in one corner so it dissolves into the layout. */
  anchor?: FieldAnchor;
  gap?: number;
  className?: string;
};

/**
 * Deterministic, server-rendered module pattern (decorative).
 * Colours are CSS values, so tokens like `var(--color-lime)` work.
 */
export default function ModuleArt({ cols, rows, seed, colors, kinds, density, anchor, gap = 0.08, className }: Props) {
  const unit = 100;
  const size = unit * (1 - gap);
  const modules = moduleField({ cols, rows, seed, colors, kinds, density, anchor });
  const paths = new Map<ModuleKind, string>();
  const pathFor = (kind: ModuleKind) => {
    if (!paths.has(kind)) paths.set(kind, modulePath(kind, size));
    return paths.get(kind)!;
  };

  return (
    <svg
      viewBox={`0 0 ${cols * unit} ${rows * unit}`}
      className={className}
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="xMidYMid slice"
    >
      {modules.map((m) => (
        <path
          key={`${m.x}-${m.y}`}
          d={pathFor(m.kind)}
          fill={m.color}
          fillRule="evenodd"
          transform={`translate(${m.x * unit + unit / 2} ${m.y * unit + unit / 2}) rotate(${m.rotation})`}
        />
      ))}
    </svg>
  );
}
