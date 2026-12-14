"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import PixelEdge from "../ui/PixelEdge";
import { Words } from "../ui/Words";
import { whyAttend } from "@/content/copy";
import { isMediaReady, media } from "@/content/media";

const tones = [
  { bg: "bg-violet", fg: "text-lime" },
  { bg: "bg-blue", fg: "text-lime" },
  { bg: "bg-lime", fg: "text-ink" },
  { bg: "bg-lilac", fg: "text-ink" },
];

function Motif({ index, className = "" }: { index: number; className?: string }) {
  const common = { viewBox: "0 0 100 100", className, "aria-hidden": true, focusable: false } as const;
  switch (index) {
    case 0: // perspectives — concentric arcs
      return (
        <svg {...common}>
          {[80, 58, 36].map((r, i) => (
            <path key={r} d={`M10 90V${90 - r}A${r} ${r} 0 0 1 ${10 + r} 90Z`} fill="currentColor" opacity={1 - i * 0.28} />
          ))}
        </svg>
      );
    case 1: // emerging technology — spark
      return (
        <svg {...common}>
          <path d="M50 8C50 38 62 50 92 50C62 50 50 62 50 92C50 62 38 50 8 50C38 50 50 38 50 8Z" fill="currentColor" />
        </svg>
      );
    case 2: // connect — overlapping circles
      return (
        <svg {...common}>
          <circle cx="36" cy="50" r="28" fill="currentColor" opacity="0.55" />
          <circle cx="64" cy="50" r="28" fill="currentColor" />
        </svg>
      );
    default: // conversation — facing half-discs
      return (
        <svg {...common}>
          <path d="M14 46A36 36 0 0 1 86 46Z" fill="currentColor" />
          <path d="M14 56A36 36 0 0 0 86 56Z" fill="currentColor" opacity="0.5" />
        </svg>
      );
  }
}

/**
 * Pinned storytelling with native scrolling (CSS sticky, no scroll-jacking):
 * the sticky 2×2 visual highlights the reason currently in view.
 */
export default function WhyAttend() {
  const [active, setActive] = useState(0);
  const itemsRef = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    itemsRef.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="why-attend" aria-labelledby="why-attend-title" className="theme-dark grain relative bg-ink py-24 text-cloud sm:py-32">
      <PixelEdge color="var(--color-ink)" seed={5} />
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p data-reveal="" className="eyebrow text-cloud/70">
                <span className="eyebrow-index text-cloud">05</span>
                nVisionX ’27
              </p>
              <h2 id="why-attend-title" data-reveal="words" className="h-section mt-6 max-w-[12ch]">
                <Words text={whyAttend.title} />
              </h2>

              <div className="mt-12 hidden lg:block" aria-hidden="true">
                <div className="grid max-w-[26rem] grid-cols-2 gap-3">
                  {whyAttend.items.map((item, i) => {
                    const on = i === active;
                    return (
                      <div
                        key={item.title}
                        className={`grid aspect-square place-items-center rounded-[1.5rem] transition-all duration-700 ease-out-expo ${
                          on ? `${tones[i].bg} scale-100` : "scale-[0.94] bg-cloud/[0.06]"
                        } ${i === 1 || i === 2 ? "rounded-tr-[4rem]" : "rounded-bl-[4rem]"}`}
                      >
                        <Motif
                          index={i}
                          className={`size-1/2 transition-all duration-700 ease-out-expo ${
                            on ? `${tones[i].fg} rotate-0 scale-100` : "-rotate-12 scale-90 text-cloud/20"
                          }`}
                        />
                      </div>
                    );
                  })}
                </div>
                <p className="mt-6 font-mono text-xs uppercase tracking-[0.14em] text-cloud/60">
                  <span className="text-lime">0{active + 1}</span> / 0{whyAttend.items.length}
                </p>
              </div>
            </div>
          </div>

          <ol className="lg:col-span-6 lg:col-start-7">
            {whyAttend.items.map((item, i) => (
              <li
                key={item.title}
                ref={(el) => {
                  itemsRef.current[i] = el;
                }}
                data-index={i}
                className="flex border-t border-cloud/12 py-10 lg:min-h-[52vh] lg:items-center lg:py-16"
              >
                <div data-reveal="" className="grid gap-6 sm:grid-cols-[auto_1fr] sm:gap-8">
                  <div
                    className={`grid size-16 place-items-center rounded-2xl lg:hidden ${tones[i].bg}`}
                    aria-hidden="true"
                  >
                    <Motif index={i} className={`size-8 ${tones[i].fg}`} />
                  </div>
                  <span
                    aria-hidden="true"
                    className={`numeral hidden text-[4.5rem] leading-[0.8] transition-colors duration-500 lg:block ${
                      i === active ? "text-lime" : "text-cloud/15"
                    }`}
                  >
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="text-[clamp(1.5rem,2.4vw,2.25rem)] font-semibold leading-[1.08] tracking-[-0.035em]">
                      {item.title}
                    </h3>
                    <p className="lead mt-4 max-w-xl text-cloud/75">{item.body}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Atmosphere photograph — only rendered once approved in content/media.ts. */}
        {isMediaReady(media.atmosphere) ? (
          <div data-reveal="mask" className="mt-16 lg:mt-24">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem] bg-ink sm:aspect-[21/9]">
              <div data-scroll="" data-parallax="" className="absolute inset-x-0 -inset-y-[14%] [--pr:120px]">
                <Image src={media.atmosphere.src} alt={media.atmosphere.alt} fill sizes="(min-width: 1440px) 1328px, 100vw" className="object-cover" />
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
