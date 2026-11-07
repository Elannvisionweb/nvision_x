"use client";

import { useRef } from "react";
import ModuleArt from "../../brand/ModuleArt";
import Wordmark from "../../brand/Wordmark";
import Placeholder, { EventDate } from "../../ui/Placeholder";
import { placeholders, site } from "@/content/site";
import { isMotionEnabled } from "../../motion/motion";

/**
 * Original delegate pass illustration (decorative). Tilts toward the pointer
 * with a light sheen; static for touch, keyboard and reduced-motion users.
 */
export default function DelegateBadge() {
  const cardRef = useRef<HTMLDivElement>(null);

  const onMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || !isMotionEnabled()) return;
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.setProperty("--rx", `${(-y * 10).toFixed(2)}deg`);
    card.style.setProperty("--ry", `${(x * 12).toFixed(2)}deg`);
    card.style.setProperty("--gx", `${((x + 0.5) * 100).toFixed(1)}%`);
    card.style.setProperty("--gy", `${((y + 0.5) * 100).toFixed(1)}%`);
  };

  const onLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
  };

  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-[19rem] [perspective:1200px]" onPointerMove={onMove} onPointerLeave={onLeave}>
      {/* Lanyard */}
      <div className="absolute bottom-[calc(100%-1.25rem)] left-1/2 h-[60vh] w-9 -translate-x-1/2 overflow-hidden bg-violet">
        <div className="flex h-full flex-col items-center gap-6 py-4 font-mono text-[0.625rem] font-medium uppercase tracking-[0.2em] text-cloud/85 [writing-mode:vertical-rl]">
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i}>nVisionX ’27 ✦</span>
          ))}
        </div>
      </div>
      <div className="absolute bottom-[calc(100%-1.6rem)] left-1/2 z-10 h-6 w-14 -translate-x-1/2 rounded-md bg-[#d9d9de] shadow-[inset_0_-2px_0_rgb(0_0_0/0.15)]" />

      <div
        ref={cardRef}
        className="relative overflow-hidden rounded-[1.75rem] bg-ink text-cloud shadow-[0_40px_80px_-30px_rgb(5_8_60/0.75)] origin-top transition-transform duration-500 ease-out-quint [transform:rotate(-2.5deg)_rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] [transform-style:preserve-3d]"
      >
        <div className="mx-auto mt-4 h-2.5 w-16 rounded-full bg-cobalt/80" />
        <div className="px-6 pb-6 pt-5">
          <div className="flex items-center justify-between">
            <span className="text-lg leading-none">
              <Wordmark compactYear />
            </span>
            <span className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-cloud/60">Pass</span>
          </div>
          <div className="mt-5 aspect-[4/3] overflow-hidden rounded-2xl bg-cobalt">
            <ModuleArt
              cols={6}
              rows={5}
              seed={27}
              density={0.72}
              className="h-full w-full"
              colors={[
                ["var(--color-lime)", 3],
                ["var(--color-violet)", 2.4],
                ["var(--color-blue)", 2],
                ["var(--color-lilac)", 1.2],
                ["var(--color-paper)", 0.8],
              ]}
            />
          </div>
          <p className="mt-5 font-display text-[1.35rem] font-semibold leading-none tracking-[-0.04em] text-lime">
            Summit
            <br />
            Delegate
          </p>
          <p className="mt-3 text-sm text-cloud/60">
            <Placeholder>{placeholders.delegateName}</Placeholder>
          </p>
          <div className="mt-5 flex items-end justify-between border-t border-cloud/12 pt-4 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-cloud/60">
            <span>{site.institutionShort}</span>
            <EventDate />
          </div>
        </div>
        <div
          className="pointer-events-none absolute inset-0 opacity-60 mix-blend-soft-light [background:radial-gradient(circle_at_var(--gx,30%)_var(--gy,20%),rgb(255_255_255/0.55),transparent_45%)]"
        />
      </div>
    </div>
  );
}
