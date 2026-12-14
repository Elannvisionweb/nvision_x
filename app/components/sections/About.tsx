import ModuleArt from "../brand/ModuleArt";
import PixelEdge from "../ui/PixelEdge";
import { Words } from "../ui/Words";
import { about } from "@/content/copy";

const css = (vars: Record<string, string | number>) => vars as React.CSSProperties;

/** About the Summit and this year's theme. (IIT Hyderabad and Elan & nVision now live in Hosts.) */
export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="theme-iris grain relative bg-iris pb-24 pt-20 text-cloud [--grain:0.09] sm:pb-32 sm:pt-24">
      <PixelEdge color="var(--color-iris)" seed={17} />
      <div className="shell">
        {/* About the summit */}
        <div className="grid gap-10 border-t border-cloud/20 pt-10 lg:grid-cols-12 lg:gap-12 lg:pt-14">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p data-reveal="" className="eyebrow text-lime">
                <span className="eyebrow-index">01</span>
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
      </div>
    </section>
  );
}
