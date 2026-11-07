import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import ImpactGrid from "../motion/ImpactGrid";
import MotionToggle from "../motion/MotionToggle";
import RegisterButton from "../registration/RegisterButton";
import { EventDate } from "../ui/Placeholder";
import { ScrubWords } from "../ui/Words";
import { hero } from "@/content/copy";
import { cta, site } from "@/content/site";

const css = (vars: Record<string, string | number>) => vars as React.CSSProperties;

/**
 * Opening sequence (≈1.8s, pure CSS so it plays before hydration):
 * copy rises in → the living X assembles → a lime bar sweeps across the
 * wordmark and uncovers it. On the first scroll the X sinks back, the copy
 * lifts away and the wordmark drifts, handing over to the summit statement.
 */
export default function Hero() {
  return (
    <section id="top" data-nav="top" aria-labelledby="hero-title" className="theme-dark grain relative isolate overflow-hidden bg-ink text-cloud">
      {/* Technical grid + light fields */}
      <div aria-hidden="true" className="tech-grid pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black_55%,transparent)]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[20%] top-[-10%] -z-10 size-[70vmax] rounded-full bg-[radial-gradient(circle,rgb(123_61_240/0.32),transparent_62%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[25%] bottom-[-30%] -z-10 size-[60vmax] rounded-full bg-[radial-gradient(circle,rgb(42_52_245/0.22),transparent_60%)] blur-2xl"
      />

      <div
        data-scroll=""
        className="hero-stage shell relative flex min-h-[100svh] flex-col pb-6 pt-[calc(var(--header-h)+2rem)] lg:pt-[calc(var(--header-h)+1rem)]"
      >
        <span className="crosshair left-[var(--gutter)] top-[calc(var(--header-h)+1rem)] hidden text-cloud/30 sm:block" aria-hidden="true" />
        <span className="crosshair right-[var(--gutter)] top-[calc(var(--header-h)+1rem)] hidden text-cloud/30 sm:block" aria-hidden="true" />

        <div className="grid flex-1 items-center gap-8 lg:grid-cols-12 lg:gap-6">
          {/* Intro copy */}
          <div className="hero-copy order-2 lg:order-1 lg:col-span-7 xl:col-span-6">
            <p className="intro eyebrow text-cloud/75" style={css({ "--i": 1 })}>
              <span className="size-2 rounded-[2px] bg-lime" aria-hidden="true" />
              {site.organiser} · {site.institutionShort}
            </p>

            <h1 id="hero-title" className="mt-6">
              <span className="sr-only">{site.name}: </span>
              <span className="intro block font-mono text-sm uppercase tracking-[0.16em] text-cloud/75" style={css({ "--i": 2 })}>
                {hero.summitLine}
              </span>
              <span
                className="intro mt-3 block text-[clamp(2.5rem,5.6vw,5.25rem)] font-semibold leading-[0.95] tracking-[-0.05em]"
                style={css({ "--i": 3 })}
              >
                Sustainability <span className="font-normal text-cloud/60">and</span>{" "}
                <span className="whitespace-nowrap text-lime">Impacts of AI</span>
              </span>
            </h1>

            <p
              className="intro mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-sm text-cloud/85"
              style={css({ "--i": 4 })}
            >
              <span>{site.institutionShort}</span>
              <span aria-hidden="true" className="h-3 w-px bg-cloud/30" />
              <EventDate tone="lime" />
            </p>

            <p className="intro mt-6 max-w-xl text-lg leading-relaxed text-cloud/85 sm:text-xl" style={css({ "--i": 5 })}>
              {hero.valueProposition}
            </p>

            <div className="intro mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap" style={css({ "--i": 6 })}>
              <RegisterButton kind="delegate" className="btn btn-lime btn-lg">
                {cta.delegate}
              </RegisterButton>
              <RegisterButton kind="exhibitor" className="btn btn-ghost-light btn-lg">
                {cta.exhibitor}
              </RegisterButton>
            </div>

            <div className="intro mt-5 flex flex-wrap gap-x-8 gap-y-1 text-sm" style={css({ "--i": 7 })}>
              <Link href="/#about" className="link-line text-cloud/85 hover:text-cloud">
                {cta.explore}
                <ArrowDown className="link-icon size-4" aria-hidden="true" />
              </Link>
              <Link href="/#competitions" className="link-line text-cloud/85 hover:text-cloud">
                {cta.competitions}
                <ArrowRight className="link-icon size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Living X */}
          <div className="hero-art order-1 lg:order-2 lg:col-span-5 xl:col-span-5 xl:col-start-8">
            <div className="intro-fade mx-auto w-full max-w-[13.5rem] sm:max-w-sm lg:max-w-none" style={css({ "--i": 2 })}>
              <ImpactGrid className="w-full" />
            </div>
          </div>
        </div>

        {/* Wordmark band */}
        <div className="mt-10 lg:mt-8">
          <p
            className="hero-mark font-display text-[clamp(3rem,11.2vw,11.75rem)] font-semibold leading-[0.8] tracking-[-0.06em]"
            aria-hidden="true"
          >
            <span className="wm-reveal">
              <span className="wm-text whitespace-nowrap">
                nVision<span className="text-lime">X</span>
                <span className="ml-[0.16em]">’27</span>
              </span>
            </span>
          </p>
          <div className="mt-6 flex flex-col gap-3 border-t border-cloud/15 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-xs uppercase leading-relaxed tracking-[0.14em] text-cloud/70">
              {site.summit} · Second edition · {site.organiser}, {site.institution}
            </p>
            <div className="flex items-center gap-6">
              <MotionToggle className="text-cloud/70" />
              <span aria-hidden="true" className="hidden items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] text-cloud/70 sm:inline-flex">
                Scroll
                <span className="relative h-8 w-px overflow-hidden bg-cloud/15">
                  <span className="absolute inset-0 bg-lime [animation:scroll-cue_2.4s_var(--ease-in-out-quart)_infinite]" />
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Supporting statement — words light up as you scroll */}
      <div className="shell relative pb-32 pt-24 sm:pb-40 sm:pt-32">
        <p className="eyebrow text-cloud/60" data-reveal="">
          <span className="eyebrow-index">00</span>
          The summit
        </p>
        <p
          data-scroll=""
          data-scrub=""
          className="mt-8 max-w-[22ch] text-[clamp(1.75rem,4.2vw,4rem)] font-medium leading-[1.08] tracking-[-0.04em] sm:max-w-[26ch]"
        >
          <ScrubWords text={hero.supporting} />
        </p>
      </div>
    </section>
  );
}
