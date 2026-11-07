"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";

type Item = { q: string; a: React.ReactNode };

/**
 * Disclosure accordion (WAI-ARIA pattern): real buttons with aria-expanded,
 * panels animate height via grid-rows (no layout jank, GPU-friendly).
 */
export default function Accordion({ items, defaultOpen = 0 }: { items: Item[]; defaultOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const base = useId();

  return (
    <div className="border-t border-ink/12">
      {items.map((item, i) => {
        const isOpen = open === i;
        const buttonId = `${base}-btn-${i}`;
        const panelId = `${base}-panel-${i}`;
        return (
          <div key={item.q} className="border-b border-ink/12" data-reveal="" style={{ "--i": i } as React.CSSProperties}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-center gap-5 py-6 text-left sm:py-7"
              >
                <span className="w-8 flex-none font-mono text-xs text-stone">0{i + 1}</span>
                <span
                  className={`flex-1 text-[clamp(1.125rem,1.7vw,1.5rem)] font-semibold leading-snug tracking-[-0.025em] transition-colors duration-300 ${
                    isOpen ? "text-violet" : "group-hover:text-violet"
                  }`}
                >
                  {item.q}
                </span>
                <span
                  aria-hidden="true"
                  className={`grid size-10 flex-none place-items-center rounded-full border transition-all duration-500 ease-out-expo ${
                    isOpen ? "rotate-45 border-violet bg-violet text-cloud" : "border-ink/20 group-hover:border-ink"
                  }`}
                >
                  <Plus className="size-4" />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-[grid-template-rows] duration-500 ease-out-expo ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
              inert={!isOpen}
            >
              <div className="overflow-hidden">
                <p className="max-w-2xl pb-7 pl-[3.25rem] pr-14 text-stone">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
