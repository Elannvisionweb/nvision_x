import Link from "next/link";
import { ArrowDown } from "lucide-react";
import ExhibitorForm from "../registration/ExhibitorForm";
import ModuleArt from "../brand/ModuleArt";
import PixelEdge from "../ui/PixelEdge";
import { Words } from "../ui/Words";
import { exhibitorRegistration } from "@/content/copy";

export default function ExhibitorRegistration() {
  return (
    <section
      id="exhibitor-registration"
      data-nav="why-exhibit"
      aria-labelledby="exhibitor-registration-title"
      className="theme-violet grain relative bg-violet py-24 text-cloud [--grain:0.09] sm:py-32"
    >
      <PixelEdge color="var(--color-violet)" seed={21} />
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <p data-reveal="" className="eyebrow text-lime">
              <span className="eyebrow-index">07</span>
              {exhibitorRegistration.title}
            </p>
            <h2 id="exhibitor-registration-title" data-reveal="words" className="h-section mt-6">
              <Words text={exhibitorRegistration.lead} />
            </h2>
            <p data-reveal="" style={{ "--i": 2 } as React.CSSProperties} className="lead mt-6 text-cloud/90">
              {exhibitorRegistration.body}
            </p>

            <ol data-reveal="" style={{ "--i": 3 } as React.CSSProperties} className="mt-10 grid gap-3">
              {exhibitorRegistration.steps.map((step, i) => (
                <li key={step} className="flex items-start gap-4 rounded-2xl bg-cloud/[0.08] p-4 ring-1 ring-cloud/12">
                  <span className="grid size-8 flex-none place-items-center rounded-full bg-lime font-mono text-xs font-semibold text-ink">
                    {i + 1}
                  </span>
                  <span className="pt-1 text-cloud/90">{step}</span>
                </li>
              ))}
            </ol>

            <Link href="/#faqs" className="link-line mt-8 text-cloud/90 hover:text-cloud" data-reveal="" style={{ "--i": 4 } as React.CSSProperties}>
              Read the exhibitor FAQs
              <ArrowDown className="link-icon size-4" aria-hidden="true" />
            </Link>

            <ModuleArt
              cols={6}
              rows={2}
              seed={5}
              density={0.62}
              anchor="bottom-left"
              className="mt-14 hidden h-24 w-72 lg:block"
              colors={[
                ["var(--color-lime)", 3],
                ["var(--color-lilac)", 2],
                ["var(--color-ink)", 2],
              ]}
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <div data-reveal="" className="rounded-[2rem] bg-cloud p-6 text-ink shadow-[0_40px_80px_-40px_rgb(12_12_16/0.6)] sm:p-10">
            <div className="mb-8 flex items-center justify-between gap-4">
              <h3 className="text-2xl font-semibold tracking-[-0.03em]">Expression of interest</h3>
              <span className="rounded-full bg-paper px-3 py-1.5 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-stone">
                Tech Expo · ’27
              </span>
            </div>
            <ExhibitorForm idPrefix="eoi" />
          </div>
        </div>
      </div>
    </section>
  );
}
