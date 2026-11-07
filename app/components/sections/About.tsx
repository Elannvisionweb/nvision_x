import Image from "next/image";
import ModuleArt from "../brand/ModuleArt";
import { Words } from "../ui/Words";
import { about } from "@/content/copy";
import { site } from "@/content/site";
import { isMediaReady, media } from "@/content/media";

const css = (vars: Record<string, string | number>) => vars as React.CSSProperties;

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative bg-paper pb-24 pt-8 sm:pb-32">
      <div className="shell">
        {/* About the summit */}
        <div className="grid gap-10 border-t border-ink/12 pt-10 lg:grid-cols-12 lg:gap-12 lg:pt-14">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p data-reveal="" className="eyebrow text-stone">
                <span className="eyebrow-index text-ink">02</span>
                About
              </p>
              <h2 id="about-title" data-reveal="words" className="h-section mt-6">
                <Words text={about.summitTitle} />
              </h2>
            </div>
          </div>
          <div className="lg:col-span-8">
            <p
              data-reveal=""
              className="text-[clamp(1.5rem,2.6vw,2.5rem)] font-medium leading-[1.18] tracking-[-0.035em]"
            >
              {about.summit}
            </p>

            {/* Theme statement */}
            <div data-reveal="" style={css({ "--i": 1 })} className="relative mt-14 overflow-hidden rounded-[2rem] bg-ink p-7 text-cloud sm:p-10 lg:mt-20">
              <ModuleArt
                cols={8}
                rows={3}
                seed={42}
                density={0.46}
                anchor="top-right"
                className="pointer-events-none absolute -right-4 -top-3 h-28 w-[17.5rem] opacity-90 sm:h-36 sm:w-[24rem]"
                colors={[
                  ["var(--color-lime)", 3],
                  ["var(--color-violet)", 3],
                  ["var(--color-blue)", 2],
                ]}
              />
              <p className="eyebrow relative text-cloud/60">This year’s theme</p>
              <p className="relative mt-20 font-display text-[clamp(1.9rem,4.4vw,3.75rem)] font-semibold leading-[0.98] tracking-[-0.055em] sm:mt-28">
                <span className="block">Sustainability</span>
                <span className="block text-cloud/60">
                  and <span className="text-lime">Impacts of AI</span>
                </span>
              </p>
              <p className="relative mt-8 max-w-2xl text-cloud/80">{about.theme}</p>
            </div>
          </div>
        </div>

        {/* Elan & nVision + IIT Hyderabad */}
        <div className="mt-20 grid gap-5 lg:mt-28 lg:grid-cols-2">
          <article
            data-reveal=""
            aria-labelledby="about-elan"
            className="theme-dark tech-grid relative flex flex-col overflow-hidden rounded-[2rem] bg-ink p-7 text-cloud [--grid-size:3rem] sm:p-10"
          >
            <div className="flex items-start justify-between gap-6">
              <h3 id="about-elan" className="h-card text-[clamp(1.5rem,2.2vw,2rem)]">
                {about.elanTitle}
              </h3>
              <Image src="/elan_logo1.svg" alt="Elan & nVision logo" width={583} height={283} className="h-auto w-28 flex-none sm:w-32" unoptimized />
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

          <article
            data-reveal=""
            style={css({ "--i": 1 })}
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
                <h3 id="about-iith" className="h-card text-[clamp(1.5rem,2.2vw,2rem)]">
                  {about.iithTitle}
                </h3>
                <p className="flex-none text-right">
                  <span className="numeral block text-[clamp(1.6rem,3vw,2.5rem)] leading-none text-violet">{about.iithStat.value}</span>
                  <span className="mt-1 block font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-stone">{about.iithStat.label}</span>
                </p>
              </div>
              <p className="mt-6 max-w-xl text-stone">{about.iith}</p>
              <div className="mt-8 w-fit">
                <Image src="/iith_logo.png" alt="Indian Institute of Technology Hyderabad logo" width={2000} height={517} sizes="208px" className="h-auto w-52" />
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
