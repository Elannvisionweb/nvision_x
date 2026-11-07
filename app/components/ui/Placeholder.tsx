import { placeholders, site } from "@/content/site";

type Tone = "current" | "lime" | "ink" | "stone" | "cloud";

const toneClass: Record<Tone, string> = {
  current: "",
  lime: "text-lime",
  ink: "text-ink",
  stone: "text-stone",
  cloud: "text-cloud",
};

/**
 * A deliberately styled slot for information that has not been confirmed yet
 * (dates, times, contacts, links, photos). Screen readers hear "to be announced".
 * Search the codebase for `data-placeholder` to find every remaining slot.
 */
export default function Placeholder({
  children,
  tone = "current",
  wrap = false,
  className = "",
}: {
  children: React.ReactNode;
  tone?: Tone;
  wrap?: boolean;
  className?: string;
}) {
  return (
    <span data-placeholder="" className={`ph ${wrap ? "ph-wrap" : ""} ${toneClass[tone]} ${className}`}>
      <span aria-hidden="true" className="ph-dot" />
      {children}
      <span className="sr-only"> (to be announced)</span>
    </span>
  );
}

/** The official event date once set in content/site.ts, otherwise its placeholder. */
export function EventDate({ tone = "current", className = "" }: { tone?: Tone; className?: string }) {
  if (site.eventDate) return <span className={className}>{site.eventDate}</span>;
  return (
    <Placeholder tone={tone} className={className}>
      {placeholders.eventDate}
    </Placeholder>
  );
}
