import RegisterButton from "../registration/RegisterButton";
import PixelEdge from "../ui/PixelEdge";
import { Words } from "../ui/Words";
import BenefitList from "./parts/BenefitList";
import DelegateBadge from "./parts/DelegateBadge";
import { delegate } from "@/content/copy";
import { cta } from "@/content/site";

export default function Delegate() {
  return (
    <section id="delegates" aria-labelledby="delegates-title" className="relative bg-lilac pb-24 pt-20 sm:pb-32 sm:pt-28">
      <PixelEdge color="var(--color-lilac)" seed={3} />
      <div className="shell">
        <div
          data-reveal="scale"
          className="theme-blue grain relative overflow-hidden rounded-[2rem] bg-blue text-cloud [--grain:0.09] sm:rounded-[2.5rem]"
        >
          <div aria-hidden="true" className="tech-grid pointer-events-none absolute inset-0 [--grid-line:rgb(255_255_255/0.07)] [--grid-size:3.5rem]" />

          <div className="relative grid lg:grid-cols-12">
            <div className="px-6 pb-12 pt-10 sm:px-12 sm:pt-14 lg:col-span-7 lg:px-14 lg:pb-14 lg:pt-16">
              <p className="eyebrow text-lime">
                <span className="eyebrow-index">04</span>
                Summit Delegates
              </p>
              <h2 id="delegates-title" data-reveal="words" className="h-section mt-6 max-w-[14ch]">
                <Words text={delegate.title} />
              </h2>
              <p data-reveal="" style={{ "--i": 2 } as React.CSSProperties} className="lead mt-6 max-w-xl text-cloud/90">
                {delegate.body}
              </p>
              <h3 data-reveal="" style={{ "--i": 3 } as React.CSSProperties} className="mt-10 font-mono text-xs uppercase tracking-[0.14em] text-cloud/90">
                {delegate.benefitsTitle}
              </h3>
              <BenefitList tone="blue" reveal className="mt-4 max-w-2xl" />
            </div>

            <div className="relative flex items-end justify-center overflow-hidden px-6 pb-0 pt-32 lg:col-span-5 lg:items-center lg:pb-12 lg:pt-40">
              <div className="w-full translate-y-10 lg:translate-y-0" data-reveal="" style={{ "--i": 3 } as React.CSSProperties}>
                <DelegateBadge />
              </div>
            </div>
          </div>

          {/* CTA band */}
          <div className="relative border-t border-cloud/15 bg-cobalt">
            <div className="flex flex-col gap-6 px-6 py-8 sm:px-12 lg:flex-row lg:items-center lg:justify-between lg:px-14 lg:py-10">
              <div className="max-w-2xl">
                <p className="eyebrow text-lime">{delegate.ctaEyebrow}</p>
                <p className="mt-3 text-[clamp(1.25rem,2vw,1.75rem)] font-medium leading-snug tracking-[-0.025em]">
                  {delegate.ctaText}
                </p>
              </div>
              <RegisterButton kind="delegate" className="btn btn-lime btn-lg flex-none self-start lg:self-auto">
                {cta.delegate}
              </RegisterButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
