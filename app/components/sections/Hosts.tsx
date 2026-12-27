import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import ModuleArt from "../brand/ModuleArt";
import PixelEdge from "../ui/PixelEdge";
import { about } from "@/content/copy";
import { site } from "@/content/site";
import { isMediaReady, media } from "@/content/media";

const css = (vars: Record<string, string | number>) => vars as React.CSSProperties;

/** About IIT Hyderabad, then About Elan & nVision — the host and the organiser. */
export default function Hosts() {
  return (
    <section id="hosts" aria-label="About IIT Hyderabad and Elan & nVision" className="theme-violet grain relative bg-violet py-24 [--grain:0.09] sm:py-32">
      <PixelEdge color="var(--color-violet)" seed={43} />
      <div className="shell">
        <div className="grid gap-5 lg:grid-cols-2">
          <article
            id="about-iit-hyderabad"
            data-reveal=""
            aria-labelledby="about-iith"
            className="relative flex flex-col overflow-hidden rounded-[2rem] bg-cloud ring-1 ring-ink/8"
          >
            <div className="relative aspect-[16/9] overflow-hidden bg-cobalt">
              {isMediaReady(media.campus) ? (
                <div data-scroll="" data-parallax="" className="absolute inset-x-0 -inset-y-[12%] [--pr:90px]">
                  <Image src={media.campus.src} alt={media.campus.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
                </div>
              ) : (
                <>
                  {/* Designed panel until an approved campus photograph is supplied. */}
                  <div aria-hidden="true" className="tech-grid absolute inset-0 [--grid-line:rgb(255_255_255/0.09)] [--grid-size:2.5rem]" />
                  <ModuleArt
                    cols={8}
                    rows={4}
                    seed={2008}
                    density={0.42}
                    className="absolute inset-0 h-full w-full"
                    colors={[
                      ["var(--color-blue)", 3],
                      ["var(--color-violet)", 2],
                      ["var(--color-lilac)", 1.2],
                      ["var(--color-lime)", 0.8],
                    ]}
                  />
                  <p aria-hidden="true" className="numeral absolute bottom-4 right-5 text-[clamp(3rem,7vw,5.5rem)] leading-none text-cloud/90">
                    {about.iithStat.value}
                  </p>
                </>
              )}
              <span className="absolute bottom-4 left-4 rounded-full bg-ink/75 px-3 py-1.5 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-cloud backdrop-blur">
                {site.institutionShort}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-7 sm:p-10">
              <div className="flex items-start justify-between gap-6">
                <h2 id="about-iith" className="h-card text-[clamp(1.5rem,2.2vw,2rem)]">
                  {about.iithTitle}
                </h2>
                <p className="flex-none text-right">
                  <span className="numeral block text-[clamp(1.6rem,3vw,2.5rem)] leading-none text-violet">{about.iithStat.value}</span>
                  <span className="mt-1 block font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-stone">{about.iithStat.label}</span>
                </p>
              </div>
              <p className="mt-6 max-w-xl text-stone">{about.iith}</p>
              <a
                href={site.links.iith}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-8 inline-flex w-fit flex-col gap-3 rounded-xl transition-opacity hover:opacity-85"
              >
                <Image src="/iith_logo.png" alt="Indian Institute of Technology Hyderabad logo" width={2000} height={517} sizes="208px" className="h-auto w-52" />
                <span className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.12em] text-ink/75 group-hover:text-violet">
                  iith.ac.in <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </span>
              </a>
            </div>
          </article>

          <article
            id="about-elan-nvision"
            data-reveal=""
            style={css({ "--i": 1 })}
            aria-labelledby="about-elan"
            className="theme-dark tech-grid relative flex flex-col overflow-hidden rounded-[2rem] bg-ink p-7 text-cloud [--grid-size:3rem] sm:p-10"
          >
            <div className="flex items-start justify-between gap-6">
              <h2 id="about-elan" className="h-card text-[clamp(1.5rem,2.2vw,2rem)]">
                {about.elanTitle}
              </h2>
              <a
                href={site.links.elan}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-none flex-col items-end gap-2 rounded-lg transition-opacity hover:opacity-85"
              >
                <Image src="/elan_logo1.svg" alt="Elan & nVision logo" width={583} height={283} className="h-auto w-28 flex-none sm:w-32" unoptimized />
                <span className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.12em] text-cloud/70 group-hover:text-lime">
                  elannvision.org <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </span>
              </a>
            </div>
            <p className="mb-10 mt-6 max-w-xl text-cloud/80">{about.elan}</p>
            <dl className="mt-auto grid grid-cols-[1fr_0.8fr_1.6fr] gap-4 border-t border-cloud/12 pt-8">
              {about.elanStats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span
                      className="numeral block whitespace-nowrap text-[clamp(1.6rem,3.3vw,3.25rem)] leading-none text-lime"
                      data-count={stat.value}
                      data-suffix={stat.suffix}
                    >
                      {stat.value.toLocaleString("en-IN")}
                      {stat.suffix}
                    </span>
                    <span aria-hidden="true" className="mt-3 block text-xs leading-snug text-cloud/60 sm:text-sm">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </article>
        </div>
      </div>
    </section>
  );
}
