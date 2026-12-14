import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import PixelEdge from "../ui/PixelEdge";
import SectionHeader from "../ui/SectionHeader";
import { previousSponsors as copy } from "@/content/copy";
import { previousSponsors, type Sponsor } from "@/content/sponsors";

/**
 * Logos are sized by optical area rather than by width or height, so a wide
 * wordmark and a square crest carry similar visual weight on the wall.
 */
function opticalWidth(sponsor: Sponsor): number {
  const aspect = sponsor.width / sponsor.height;
  const area = sponsor.featured ? 52000 : 9200;
  return Math.round(Math.sqrt(area * aspect));
}

export default function PreviousSponsors() {
  return (
    <section id="previous-sponsors" aria-labelledby="previous-sponsors-title" className="relative bg-lilac py-24 sm:py-32">
      <PixelEdge color="var(--color-lilac)" seed={29} />
      <div className="shell">
        <SectionHeader
          id="previous-sponsors-title"
          index="09"
          label="Inaugural edition · nVisionX ’26"
          title={copy.title}
          layout="split"
          eyebrowClassName="text-ink/70"
          intro={<p className="text-ink/75">{copy.body}</p>}
        />

        <ul className="mt-16 grid grid-cols-2 gap-3 sm:mt-20 md:grid-cols-4 md:grid-rows-3">
          {previousSponsors.map((sponsor, i) => {
            const tile = (
              <>
                <div className={`relative flex flex-1 items-center justify-center ${sponsor.featured ? "p-6 sm:p-12" : "p-5 sm:p-7"}`}>
                  <Image
                    src={sponsor.logo}
                    alt={`${sponsor.name} logo`}
                    width={sponsor.width}
                    height={sponsor.height}
                    sizes={sponsor.featured ? "(min-width: 768px) 280px, 60vw" : "(min-width: 768px) 200px, 40vw"}
                    style={{ width: `min(${opticalWidth(sponsor)}px, ${sponsor.featured ? 70 : 80}%)` }}
                    className="h-auto object-contain transition-transform duration-700 ease-out-expo group-hover:scale-[1.05]"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-ink/8 px-4 py-3">
                  <span aria-hidden="true" className="truncate font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-stone transition-colors group-hover:text-ink">
                    {sponsor.name}
                  </span>
                  {sponsor.url ? <ArrowUpRight className="size-3.5 flex-none text-stone group-hover:text-ink" aria-hidden="true" /> : null}
                </div>
              </>
            );
            const tileClass =
              "group flex h-full flex-col overflow-hidden rounded-[1.25rem] bg-cloud ring-1 ring-ink/8 transition-[box-shadow,transform] duration-500 ease-out-expo hover:-translate-y-0.5 hover:shadow-[0_24px_50px_-30px_rgb(12_12_16/0.35)] hover:ring-ink/20";
            return (
              <li
                key={sponsor.name}
                data-reveal="pop"
                style={{ "--i": Math.min(i, 8) * 0.6 } as React.CSSProperties}
                className={`${sponsor.featured ? "col-span-2 md:row-span-2" : ""} min-h-[9.5rem] sm:min-h-[11rem]`}
              >
                {sponsor.url ? (
                  <a href={sponsor.url} target="_blank" rel="noopener noreferrer" className={tileClass}>
                    {tile}
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                ) : (
                  <div className={tileClass}>{tile}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
