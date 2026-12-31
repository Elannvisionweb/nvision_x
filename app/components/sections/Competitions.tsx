import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import PixelEdge from "../ui/PixelEdge";
import SectionHeader from "../ui/SectionHeader";
import { competitions } from "@/content/copy";

/**
 * `accent` floods the card on hover; `text` is a lighter tint of it that keeps
 * AA contrast on the dark card surface.
 */
const accents: Record<string, { accent: string; text: string; on: string; glyphInk: string }> = {
  "greenko-sustainability-challenge": { accent: "var(--color-lime)", text: "var(--color-lime)", on: "var(--color-ink)", glyphInk: "var(--color-ink)" },
  "case-study": { accent: "var(--color-blue)", text: "#8f97ff", on: "var(--color-cloud)", glyphInk: "var(--color-ink)" },
  "poster-presentation": { accent: "var(--color-violet)", text: "#b796ff", on: "var(--color-cloud)", glyphInk: "var(--color-ink)" },
};

export default function Competitions() {
  return (
    <section id="competitions" aria-labelledby="competitions-title" className="theme-dark grain relative bg-ink py-24 text-cloud sm:py-32">
      <PixelEdge color="var(--color-ink)" seed={8} />
      <div className="shell">
        <SectionHeader
          id="competitions-title"
          index="03"
          label="Competitions"
          title={competitions.title}
          layout="split"
          eyebrowClassName="text-cloud/70"
          intro={<p className="text-cloud/80">{competitions.intro}</p>}
        />

        <ul className="mt-16 grid gap-4 sm:mt-20 md:grid-cols-3 md:items-start">
          {competitions.items.map((item, i) => {
            const tone = accents[item.id];
            return (
              <li
                key={item.id}
                data-reveal="tilt"
                style={{ "--i": i } as React.CSSProperties}
                className="h-full md:h-auto md:even:mt-16"
              >
                <article
                  aria-labelledby={`${item.id}-title`}
                  className="spotlight group relative flex h-full min-h-[27rem] flex-col xl:min-h-[30rem] overflow-hidden rounded-[1.75rem] bg-ink-2 p-6 ring-1 ring-cloud/10 transition-[box-shadow,transform] duration-500 ease-out-expo hover:-translate-y-1 sm:p-7"
                  style={
                    {
                      "--accent": tone.accent,
                      "--accent-text": tone.text,
                      "--on-accent": tone.on,
                      "--glyph-ink": tone.glyphInk,
                    } as React.CSSProperties
                  }
                >
                  {/* Colour flood from the pointer */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-[var(--accent)] transition-[clip-path] duration-700 ease-out-expo [clip-path:circle(0%_at_var(--mx)_var(--my))] group-hover:[clip-path:circle(150%_at_var(--mx)_var(--my))]"
                  />
                  <div className="relative flex h-full flex-col transition-colors duration-500 group-hover:text-[var(--on-accent)]">
                    <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.14em] opacity-70">
                      <span>0{i + 1}</span>
                      <span>Format</span>
                    </div>
                    <div className="mt-5 relative aspect-video w-full overflow-hidden rounded-2xl bg-ink/40 ring-1 ring-cloud/15">
                      <Image
                        src={item.image.src}
                        alt={item.image.alt}
                        fill
                        sizes="(min-width: 768px) 30vw, 100vw"
                        className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
                      />
                    </div>
                    <h3 id={`${item.id}-title`} className="mt-6 text-[1.625rem] font-semibold leading-tight tracking-[-0.035em]">
                      {item.title}
                    </h3>
                    <p className="mt-4 text-[0.9375rem] leading-relaxed opacity-80">{item.body}</p>
                    <div className="mt-auto pt-8">
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-fit items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--on-accent)] transition-colors duration-500 group-hover:bg-[var(--on-accent)] group-hover:text-[var(--accent)]"
                      >
                        Register on Unstop
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                        <span className="sr-only">for {item.title} (opens in a new tab)</span>
                      </a>
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
