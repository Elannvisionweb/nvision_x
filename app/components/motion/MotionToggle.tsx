"use client";

import { setMotionEnabled, useMotionEnabled, useSystemReducedMotion } from "./motion";

/**
 * Site-wide animation switch (WCAG 2.2.2 — pause, stop, hide).
 * Persists in localStorage; when the device asks for reduced motion, that
 * setting always wins and the switch is shown as locked.
 */
export default function MotionToggle({ className = "" }: { className?: string }) {
  const enabled = useMotionEnabled();
  const systemReduced = useSystemReducedMotion();

  return (
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      aria-label={systemReduced ? "Motion — reduced by your device settings" : "Motion"}
      disabled={systemReduced}
      onClick={() => setMotionEnabled(!enabled)}
      className={`group inline-flex min-h-11 items-center gap-2.5 rounded-full font-mono text-[0.6875rem] uppercase tracking-[0.14em] disabled:cursor-default ${className}`}
    >
      <span aria-hidden="true" className="relative inline-flex h-4 w-7 items-center rounded-full border border-current/50 px-0.5">
        <span
          className={`size-2.5 rounded-full transition-transform duration-300 ease-out-expo ${
            enabled ? "translate-x-3 bg-lime" : "translate-x-0 bg-current"
          }`}
        />
      </span>
      <span aria-hidden="true">{systemReduced ? "Motion reduced" : enabled ? "Motion on" : "Motion off"}</span>
    </button>
  );
}
