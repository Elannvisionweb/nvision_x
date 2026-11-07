type Props = {
  className?: string;
  /** Colour of the "X". Lime reads on dark surfaces, violet on light ones. */
  accent?: "lime" | "violet";
  /** Render the year as a smaller superscript tag (compact lockups). */
  compactYear?: boolean;
};

/**
 * Typographic nVisionX ’27 wordmark.
 * No official ’27 logo was supplied, so the brand is set in type: the "X"
 * carries the accent colour, continuing the nVisionX identity.
 * Swap this component for the official logo file when one is approved.
 */
export default function Wordmark({ className = "", accent = "lime", compactYear = false }: Props) {
  const accentClass = accent === "lime" ? "text-lime" : "text-violet";
  return (
    <span className={`inline-flex items-baseline font-display font-semibold tracking-[-0.055em] ${className}`}>
      <span>nVision</span>
      <span className={accentClass}>X</span>
      {compactYear ? (
        <span className="ml-1 self-start font-mono text-[0.42em] font-medium tracking-normal opacity-80">’27</span>
      ) : (
        <span className="ml-[0.18em]">’27</span>
      )}
    </span>
  );
}
