import { IdCard, Package, ScrollText, type LucideIcon } from "lucide-react";
import { delegate } from "@/content/copy";

const icons: LucideIcon[] = [IdCard, ScrollText, Package];

/** The delegate registration benefits, each in a modular tile. */
export default function BenefitList({
  tone = "blue",
  className = "",
  reveal = false,
}: {
  tone?: "blue" | "paper";
  className?: string;
  reveal?: boolean;
}) {
  const tile =
    tone === "blue"
      ? "border-cloud/15 bg-cloud/[0.07] text-cloud hover:bg-cloud/[0.12]"
      : "border-ink/10 bg-cloud text-ink hover:border-ink/25";
  const iconWrap = tone === "blue" ? "bg-lime text-ink" : "bg-blue text-cloud";

  return (
    <ul className={`grid gap-3 sm:grid-cols-2 ${className}`}>
      {delegate.benefits.map((benefit, i) => {
        const Icon = icons[i % icons.length];
        return (
          <li
            key={benefit}
            {...(reveal ? { "data-reveal": "", style: { "--i": i + 2 } as React.CSSProperties } : {})}
            className={`group flex items-center gap-4 rounded-2xl border p-3 pr-5 transition-colors duration-300 last:odd:sm:col-span-2 ${tile}`}
          >
            <span
              className={`grid size-12 flex-none place-items-center rounded-xl rounded-br-[1.5rem] transition-[border-radius] duration-500 ease-out-expo group-hover:rounded-br-xl group-hover:rounded-tl-[1.5rem] ${iconWrap}`}
            >
              <Icon className="size-5" strokeWidth={1.7} strokeLinecap="square" strokeLinejoin="miter" aria-hidden="true" />
            </span>
            <span className="flex min-w-0 flex-1 items-baseline justify-between gap-3">
              <span className="font-semibold tracking-[-0.015em]">{benefit}</span>
              <span className="font-mono text-[0.6875rem] opacity-80" aria-hidden="true">
                0{i + 1}
              </span>
            </span>
          </li>
        );
      })}
    </ul>
  );
}
