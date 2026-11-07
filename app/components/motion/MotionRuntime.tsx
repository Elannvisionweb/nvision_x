"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { isMotionEnabled } from "./motion";

/**
 * One lightweight runtime for all declarative motion on the site.
 *
 *  [data-reveal]   → gets [data-inview] once it enters the viewport (CSS animates).
 *  [data-scroll]   → receives `--sp` (0 → 1) while it travels through the viewport;
 *                    CSS turns that into parallax, scrubbed text or progress lines.
 *  [data-count]    → counts up to its value when first seen.
 *  .spotlight      → receives pointer coordinates (`--mx`, `--my`).
 *  :root           → `--page-progress` (0 → 1) for the header progress line.
 *
 * Only transform/opacity are animated, work happens in a single rAF, and
 * nothing runs for elements that are off-screen.
 */
export default function MotionRuntime() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const observed = new WeakSet<Element>();
    const near = new Set<HTMLElement>();
    let frame = 0;

    // ---------- Reveal on enter ----------
    const revealIO = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.inview = "";
            revealIO.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    // ---------- Scroll-linked progress ----------
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const max = document.documentElement.scrollHeight - vh;
      root.style.setProperty("--page-progress", max > 0 ? Math.min(1, window.scrollY / max).toFixed(4) : "0");
      for (const el of near) {
        const rect = el.getBoundingClientRect();
        const progress = (vh - rect.top) / (vh + rect.height);
        el.style.setProperty("--sp", Math.min(1, Math.max(0, progress)).toFixed(4));
      }
    };
    const requestUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const scrollIO = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting) near.add(el);
          else near.delete(el);
        }
        requestUpdate();
      },
      { rootMargin: "25% 0px 25% 0px" },
    );

    // ---------- Counters ----------
    const countIO = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          countIO.unobserve(entry.target);
          runCounter(entry.target as HTMLElement);
        }
      },
      { threshold: 0.6 },
    );

    const scan = () => {
      const motion = isMotionEnabled();
      document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-inview])").forEach((el) => {
        if (observed.has(el)) return;
        observed.add(el);
        if (!motion) el.dataset.inview = "";
        else revealIO.observe(el);
      });
      document.querySelectorAll<HTMLElement>("[data-scroll]").forEach((el) => {
        if (observed.has(el)) return;
        observed.add(el);
        scrollIO.observe(el);
      });
      document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
        if (observed.has(el)) return;
        observed.add(el);
        if (!motion) return;
        const below = el.getBoundingClientRect().top > window.innerHeight;
        if (below) {
          el.textContent = formatCount(0, el);
          countIO.observe(el);
        }
      });
    };

    scan();
    requestUpdate();

    // Catch content mounted later (dialogs, success states, route changes).
    let scanQueued = false;
    const mutation = new MutationObserver(() => {
      if (scanQueued) return;
      scanQueued = true;
      requestAnimationFrame(() => {
        scanQueued = false;
        scan();
      });
    });
    mutation.observe(document.body, { childList: true, subtree: true });

    // ---------- Pointer spotlight ----------
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const target = (event.target as Element | null)?.closest<HTMLElement>(".spotlight");
      if (!target) return;
      const rect = target.getBoundingClientRect();
      target.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      target.style.setProperty("--my", `${event.clientY - rect.top}px`);
    };

    // Reveal everything immediately if motion gets switched off mid-visit.
    const onMotionChange = () => {
      if (!isMotionEnabled()) {
        document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
          el.dataset.inview = "";
        });
        document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
          countIO.unobserve(el);
          el.dataset.counted = "";
          el.textContent = formatCount(Number(el.dataset.count), el);
        });
      }
    };

    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate, { passive: true });
    window.addEventListener("nvx-motion-change", onMotionChange);
    document.addEventListener("pointermove", onPointerMove, { passive: true });
    root.dataset.runtime = "ready";

    return () => {
      revealIO.disconnect();
      scrollIO.disconnect();
      countIO.disconnect();
      mutation.disconnect();
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      window.removeEventListener("nvx-motion-change", onMotionChange);
      document.removeEventListener("pointermove", onPointerMove);
    };
  }, [pathname]);

  return null;
}

function formatCount(value: number, el: HTMLElement): string {
  const plain = el.dataset.format === "plain";
  const rounded = Math.round(value);
  return (plain ? String(rounded) : rounded.toLocaleString("en-IN")) + (el.dataset.suffix ?? "");
}

function runCounter(el: HTMLElement) {
  const target = Number(el.dataset.count);
  if (!Number.isFinite(target)) return;
  const duration = 1600;
  const start = performance.now();
  const tick = (now: number) => {
    if ("counted" in el.dataset) return;
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(2, -10 * t);
    el.textContent = formatCount(t >= 1 ? target : target * eased, el);
    if (t < 1) requestAnimationFrame(tick);
    else el.dataset.counted = "";
  };
  requestAnimationFrame(tick);
}
