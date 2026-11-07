/**
 * The nVisionX ’27 module system.
 *
 * Every graphic on the site is built from a small set of geometric modules —
 * squares, quarter-circles, leaves (sustainability), sparks (AI), half-discs,
 * discs and rings — placed on a square grid. Paths are centred on the origin
 * so the same data drives SVG (server-rendered) and Canvas (via Path2D).
 */

export type ModuleKind = "square" | "quarter" | "circle" | "leaf" | "spark" | "half" | "ring";

export const MODULE_KINDS: ModuleKind[] = ["square", "quarter", "circle", "leaf", "spark", "half", "ring"];

/** Small, fast, deterministic PRNG so server and client render identically. */
export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function pickWeighted<T>(rand: () => number, items: readonly (readonly [T, number])[]): T {
  const total = items.reduce((sum, [, w]) => sum + w, 0);
  let roll = rand() * total;
  for (const [item, weight] of items) {
    roll -= weight;
    if (roll <= 0) return item;
  }
  return items[items.length - 1][0];
}

const r = (n: number) => Math.round(n * 100) / 100;

/** SVG path data for a module of side `size`, centred at (0, 0). */
export function modulePath(kind: ModuleKind, size: number): string {
  const h = size / 2;
  switch (kind) {
    case "square":
      return `M${r(-h)} ${r(-h)}H${r(h)}V${r(h)}H${r(-h)}Z`;
    case "quarter":
      return `M${r(-h)} ${r(h)}V${r(-h)}A${r(size)} ${r(size)} 0 0 1 ${r(h)} ${r(h)}Z`;
    case "circle":
      return `M${r(-h)} 0A${r(h)} ${r(h)} 0 1 0 ${r(h)} 0A${r(h)} ${r(h)} 0 1 0 ${r(-h)} 0Z`;
    case "leaf":
      return `M${r(-h)} ${r(h)}A${r(size)} ${r(size)} 0 0 1 ${r(h)} ${r(-h)}A${r(size)} ${r(size)} 0 0 1 ${r(-h)} ${r(h)}Z`;
    case "spark": {
      const k = h * 0.16;
      return `M0 ${r(-h)}C0 ${r(-k)} ${r(k)} 0 ${r(h)} 0C${r(k)} 0 0 ${r(k)} 0 ${r(h)}C0 ${r(k)} ${r(-k)} 0 ${r(-h)} 0C${r(-k)} 0 0 ${r(-k)} 0 ${r(-h)}Z`;
    }
    case "half":
      return `M${r(-h)} ${r(h)}A${r(h)} ${r(h)} 0 0 1 ${r(h)} ${r(h)}Z`;
    case "ring": {
      const i = h * 0.52;
      return `M${r(-h)} 0A${r(h)} ${r(h)} 0 1 0 ${r(h)} 0A${r(h)} ${r(h)} 0 1 0 ${r(-h)} 0ZM${r(-i)} 0A${r(i)} ${r(i)} 0 1 1 ${r(i)} 0A${r(i)} ${r(i)} 0 1 1 ${r(-i)} 0Z`;
    }
  }
}

export type PlacedModule = {
  x: number;
  y: number;
  kind: ModuleKind;
  rotation: number;
  color: string;
};

export type FieldAnchor = "top-left" | "top-right" | "bottom-left" | "bottom-right";

/**
 * Generates a deterministic field of modules for decorative SVG art.
 * `density` is the chance (0–1) that a grid cell carries a module.
 * `anchor` concentrates the modules in one corner and lets them thin out
 * across the field, so a decoration settles into the layout instead of
 * reading as a hard-edged block. Without it the output is unchanged.
 */
export function moduleField(options: {
  cols: number;
  rows: number;
  seed: number;
  colors: readonly (readonly [string, number])[];
  kinds?: readonly (readonly [ModuleKind, number])[];
  density?: number;
  anchor?: FieldAnchor;
}): PlacedModule[] {
  const {
    cols,
    rows,
    seed,
    colors,
    density = 0.55,
    kinds = [
      ["square", 3],
      ["quarter", 4],
      ["circle", 2],
      ["leaf", 2],
      ["spark", 1.5],
      ["half", 1.5],
      ["ring", 1],
    ] as const,
    anchor,
  } = options;
  const rand = mulberry32(seed);
  const out: PlacedModule[] = [];
  const weight = (x: number, y: number) => {
    if (!anchor) return 1;
    const fx = cols > 1 ? x / (cols - 1) : 0;
    const fy = rows > 1 ? y / (rows - 1) : 0;
    const dx = anchor.endsWith("right") ? 1 - fx : fx;
    const dy = anchor.startsWith("bottom") ? 1 - fy : fy;
    const d = Math.min(1, Math.hypot(dx, dy * 0.8) / 1.15);
    return 1.25 - d * 1.05;
  };
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      if (rand() > density * weight(x, y)) continue;
      out.push({
        x,
        y,
        kind: pickWeighted(rand, kinds),
        rotation: Math.floor(rand() * 4) * 90,
        color: pickWeighted(rand, colors),
      });
    }
  }
  return out;
}

export type XCell = {
  r: number;
  c: number;
  /** True when the cell is part of the X; false cells are grid marks. */
  inX: boolean;
  kind: ModuleKind;
  /** Index into the palette: 0 lime, 1 violet, 2 blue, 3 lilac, 4 paper. */
  color: number;
  /** Quarter turns (0–3). */
  rot: number;
  /** Distance from the centre, in cells — used for staggered assembly. */
  dist: number;
};

/**
 * The nVisionX X: an n×n grid where cells near either diagonal carry a
 * module. Shared by the hero canvas and the static SVG version, so both
 * always draw the same mark.
 */
export function buildXGrid(n = 9, seed = 2027): XCell[] {
  const rand = mulberry32(seed);
  const mid = (n - 1) / 2;
  const cells: XCell[] = [];
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      const d1 = Math.abs(r - c) / Math.SQRT2;
      const d2 = Math.abs(r + c - (n - 1)) / Math.SQRT2;
      const kind = pickWeighted<ModuleKind>(rand, [
        ["quarter", 5],
        ["square", 3],
        ["leaf", 2.5],
        ["circle", 2],
        ["spark", 1.6],
        ["half", 1.4],
        ["ring", 1],
      ]);
      const color = pickWeighted(rand, [
        [0, 4],
        [1, 3],
        [2, 2.4],
        [3, 1.4],
        [4, 1],
      ] as const);
      const rot = Math.floor(rand() * 4);
      cells.push({ r, c, inX: Math.min(d1, d2) < 0.75, kind, color, rot, dist: Math.hypot(r - mid, c - mid) });
      rand(); // keep the sequence aligned with the canvas jitter draw
    }
  }
  return cells;
}

/** The X as a standalone SVG string (used for generated social images). */
export function xGridSvg(palette: readonly string[], options: { size?: number; mark?: string } = {}): string {
  const n = 9;
  const unit = 100;
  const { size = 900, mark = "rgba(243,242,238,0.22)" } = options;
  const parts: string[] = [];
  for (const cell of buildXGrid(n)) {
    const cx = cell.c * unit + unit / 2;
    const cy = cell.r * unit + unit / 2;
    if (!cell.inX) {
      parts.push(`<path d="M${cx - 9} ${cy}H${cx + 9}M${cx} ${cy - 9}V${cy + 9}" stroke="${mark}" stroke-width="2"/>`);
      continue;
    }
    parts.push(
      `<path d="${modulePath(cell.kind, unit * 0.9)}" fill="${palette[cell.color]}" fill-rule="evenodd" transform="translate(${cx} ${cy}) rotate(${cell.rot * 90})"/>`,
    );
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${n * unit} ${n * unit}">${parts.join("")}</svg>`;
}
