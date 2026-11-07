"use client";

import { useEffect, useRef } from "react";
import { useMotionEnabled } from "../../motion/motion";
import { techExpo } from "@/content/copy";

/**
 * Abstract Tech Expo floor plan: four zones of booths around a central
 * meeting point, with visitors flowing through the aisles (SVG SMIL motion,
 * paused off-screen and whenever motion is switched off). Decorative.
 */

const zones = [
  { x: 44, y: 44, label: techExpo.zones[0], accent: "var(--color-violet)" },
  { x: 352, y: 44, label: techExpo.zones[1], accent: "var(--color-blue)" },
  { x: 44, y: 272, label: techExpo.zones[2], accent: "var(--color-ink)" },
  { x: 352, y: 272, label: techExpo.zones[3], accent: "var(--color-violet)" },
];

const routes = [
  { d: "M320 240H610V22H320Z", dur: 14, begin: 0, color: "var(--color-violet)" },
  { d: "M320 240H26V452H320Z", dur: 16, begin: -4, color: "var(--color-blue)" },
  { d: "M320 240V22H26V240Z", dur: 13, begin: -7, color: "var(--color-ink)" },
  { d: "M320 240V452H610V240Z", dur: 15, begin: -2, color: "var(--color-ink)" },
  { d: "M26 240H610Z", dur: 11, begin: -5, color: "var(--color-violet)" },
  { d: "M320 22V452Z", dur: 10, begin: -3, color: "var(--color-blue)" },
  { d: "M610 452H26V22H610Z", dur: 22, begin: -9, color: "var(--color-ink)" },
];

export default function ExpoFloor({ className = "" }: { className?: string }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const motion = useMotionEnabled();

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    if (!motion) {
      svg.pauseAnimations();
      svg.setCurrentTime(3);
      return;
    }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) svg.unpauseAnimations();
      else svg.pauseAnimations();
    });
    io.observe(svg);
    return () => io.disconnect();
  }, [motion]);

  return (
    <svg ref={svgRef} viewBox="0 0 640 480" className={className} aria-hidden="true" focusable="false">
      <defs>
        <pattern id="expo-dots" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="var(--color-ink)" opacity="0.18" />
        </pattern>
      </defs>
      <rect x="10" y="10" width="620" height="460" rx="28" fill="url(#expo-dots)" stroke="var(--color-ink)" strokeWidth="1.5" />

      {/* aisles */}
      <path d="M26 240H610M320 22V452M26 22H610V452H26Z" fill="none" stroke="var(--color-ink)" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="3 6" />

      {zones.map((zone, zi) => (
        <g key={zone.label} className="group/zone">
          <text x={zone.x} y={zone.y - 8} className="fill-ink font-mono text-[11px] uppercase tracking-[0.14em]">
            {zone.label}
          </text>
          {Array.from({ length: 6 }, (_, i) => {
            const col = i % 3;
            const row = Math.floor(i / 3);
            const filled = i === (zi * 2 + 1) % 6;
            return (
              <rect
                key={i}
                x={zone.x + col * 84}
                y={zone.y + row * 80}
                width="72"
                height="64"
                rx="8"
                fill={filled ? zone.accent : "var(--color-ink)"}
                fillOpacity={filled ? 1 : 0.06}
                stroke="var(--color-ink)"
                strokeWidth="1.2"
                className="transition-[fill-opacity] duration-500 group-hover/zone:[fill-opacity:0.9]"
                style={filled ? undefined : { fill: zone.accent }}
              />
            );
          })}
        </g>
      ))}

      {/* central meeting point */}
      <circle cx="320" cy="240" r="30" fill="var(--color-ink)" />
      <path d="M320 216C320 234 326 240 344 240C326 240 320 246 320 264C320 246 314 240 296 240C314 240 320 234 320 216Z" fill="var(--color-lime)" />

      {/* visitors */}
      {routes.map((route, i) => (
        <circle key={i} r="6" fill={route.color} stroke="var(--color-lime)" strokeWidth="2">
          <animateMotion dur={`${route.dur}s`} begin={`${route.begin}s`} repeatCount="indefinite" path={route.d} />
        </circle>
      ))}
    </svg>
  );
}
