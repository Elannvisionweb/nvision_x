"use client";

import { useEffect, useRef } from "react";
import { buildXGrid, modulePath, mulberry32, type ModuleKind } from "@/lib/modules";
import { useMotionEnabled } from "./motion";

/**
 * Hero visual: a living "X" assembled from the nVisionX module system.
 * - Modules assemble on load, then a slow signal ripple passes through them.
 * - Hover flips tiles; click/tap sends a ripple from that cell.
 * - Pauses off-screen, when the tab is hidden and when motion is switched off.
 * Decorative only (aria-hidden); rendered on a DPR-aware 2D canvas.
 */

const N = 9;
const GAP = 0.1;

type Cell = {
  r: number;
  c: number;
  inX: boolean;
  kind: ModuleKind;
  color: number;
  rot: number;
  shownRot: number;
  flash: number;
  delay: number;
  hits: number;
};

type Ripple = { r: number; c: number; start: number; id: number };

function buildCells(): Cell[] {
  return buildXGrid(N).map((cell) => ({
    r: cell.r,
    c: cell.c,
    inX: cell.inX,
    kind: cell.kind,
    color: cell.color,
    rot: cell.rot,
    shownRot: cell.rot,
    flash: 0,
    delay: cell.dist * 85 + ((cell.r * 7 + cell.c * 13) % 10) * 14,
    hits: 0,
  }));
}

const easeOutBack = (t: number) => {
  const c1 = 1.5;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

export default function ImpactGrid({ className = "" }: { className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const motion = useMotionEnabled();

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const styles = getComputedStyle(document.documentElement);
    const token = (name: string, fallback: string) => styles.getPropertyValue(name).trim() || fallback;
    const palette = [
      token("--color-lime", "#d4ff3a"),
      token("--color-violet", "#7b3df0"),
      token("--color-blue", "#2a34f5"),
      token("--color-lilac", "#c3aaff"),
      "#f3f2ee",
    ];

    const cells = buildCells();
    const xCells = cells.filter((cell) => cell.inX);
    const rand = mulberry32(7);
    let ripples: Ripple[] = [];
    let rippleId = 0;
    let size = 0;
    let cell = 0;
    let dpr = 1;
    let paths = new Map<ModuleKind, Path2D>();
    let raf = 0;
    let visible = true;
    let start = performance.now();
    let last = start;
    let lastRipple = start + 900;
    let hovered = -1;
    const ghostGlow = new Float32Array(cells.length);

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      size = Math.max(1, Math.floor(rect.width));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(size * dpr);
      canvas.height = Math.round(size * dpr);
      cell = size / N;
      paths = new Map();
      for (const kind of ["square", "quarter", "circle", "leaf", "spark", "half", "ring"] as ModuleKind[]) {
        paths.set(kind, new Path2D(modulePath(kind, cell * (1 - GAP))));
      }
      if (!motion) draw(performance.now());
    };

    const draw = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      const elapsed = now - start;
      const lerp = motion ? 1 - Math.exp((-dt * 11) / 1000) : 1;
      const decay = Math.exp((-dt * 2.6) / 1000);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);

      // Ripples: advance and trigger modules as the ring passes them.
      if (motion) {
        const speed = 6.5; // cells per second
        ripples = ripples.filter((ripple) => {
          const radius = ((now - ripple.start) / 1000) * speed;
          for (const target of xCells) {
            if (target.hits === ripple.id) continue;
            const d = Math.hypot(target.r - ripple.r, target.c - ripple.c);
            if (d <= radius) {
              target.hits = ripple.id;
              target.rot += 1;
              target.color = (target.color + 1) % palette.length;
              target.flash = 1;
            }
          }
          return radius < N * 1.6;
        });
      }

      for (let i = 0; i < cells.length; i++) {
        const m = cells[i];
        const x = m.c * cell + cell / 2;
        const y = m.r * cell + cell / 2;

        if (!m.inX) {
          ghostGlow[i] *= decay;
          const alpha = 0.16 + ghostGlow[i] * 0.6;
          const arm = cell * (0.08 + ghostGlow[i] * 0.06);
          ctx.strokeStyle = `rgba(243, 242, 238, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(x - arm, y);
          ctx.lineTo(x + arm, y);
          ctx.moveTo(x, y - arm);
          ctx.lineTo(x, y + arm);
          ctx.stroke();
          continue;
        }

        const appear = motion ? Math.min(1, Math.max(0, (elapsed - m.delay) / 760)) : 1;
        if (appear <= 0) continue;
        m.shownRot += (m.rot - m.shownRot) * lerp;
        m.flash *= decay;

        const scale = (motion ? easeOutBack(appear) : 1) * (1 + m.flash * 0.07);
        const path = paths.get(m.kind);
        if (!path) continue;

        ctx.save();
        ctx.translate(x, y);
        ctx.rotate((m.shownRot * Math.PI) / 2);
        ctx.scale(scale, scale);
        ctx.globalAlpha = Math.min(1, appear * 1.4);
        ctx.fillStyle = palette[m.color];
        ctx.fill(path, "evenodd");
        if (m.flash > 0.02) {
          ctx.globalAlpha = m.flash * 0.45;
          ctx.fillStyle = "#ffffff";
          ctx.fill(path, "evenodd");
        }
        ctx.restore();
      }
    };

    const loop = (now: number) => {
      if (now - lastRipple > 2600 && xCells.length) {
        const origin = xCells[Math.floor(rand() * xCells.length)];
        ripples.push({ r: origin.r, c: origin.c, start: now, id: ++rippleId });
        lastRipple = now;
      }
      draw(now);
      raf = requestAnimationFrame(loop);
    };

    const play = () => {
      if (!motion || raf || !visible || document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };
    const pause = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    const cellAt = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const c = Math.floor(((event.clientX - rect.left) / rect.width) * N);
      const r = Math.floor(((event.clientY - rect.top) / rect.height) * N);
      if (c < 0 || r < 0 || c >= N || r >= N) return -1;
      return r * N + c;
    };

    const onMove = (event: PointerEvent) => {
      const index = cellAt(event);
      if (index === hovered || index < 0) {
        hovered = index;
        return;
      }
      hovered = index;
      const target = cells[index];
      if (target.inX) {
        target.rot += 1;
        target.flash = 1;
      } else {
        ghostGlow[index] = 1;
      }
      // Wake the neighbouring grid marks for a subtle "field" response.
      for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const rr = target.r + dr;
        const cc = target.c + dc;
        if (rr >= 0 && cc >= 0 && rr < N && cc < N) ghostGlow[rr * N + cc] = Math.max(ghostGlow[rr * N + cc], 0.6);
      }
      if (!motion) draw(performance.now());
    };

    const onLeave = () => {
      hovered = -1;
    };

    const onDown = (event: PointerEvent) => {
      const index = cellAt(event);
      if (index < 0) return;
      const target = cells[index];
      if (motion) {
        ripples.push({ r: target.r, c: target.c, start: performance.now(), id: ++rippleId });
        lastRipple = performance.now();
      } else {
        target.rot += 1;
        draw(performance.now());
      }
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) play();
      else pause();
    });
    const ro = new ResizeObserver(resize);
    const onVisibility = () => (document.hidden ? pause() : play());

    resize();
    io.observe(wrap);
    ro.observe(wrap);
    document.addEventListener("visibilitychange", onVisibility);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("pointerdown", onDown);

    start = performance.now();
    if (motion) play();
    else draw(performance.now());
    wrap.dataset.ready = "";

    return () => {
      pause();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("pointerdown", onDown);
    };
  }, [motion]);

  return (
    <div
      ref={wrapRef}
      className={`group/grid relative aspect-square opacity-0 transition-opacity duration-700 data-[ready]:opacity-100 ${className}`}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full cursor-crosshair touch-pan-y" />
    </div>
  );
}
