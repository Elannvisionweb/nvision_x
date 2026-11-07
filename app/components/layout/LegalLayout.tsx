import Link from "next/link";
import { ArrowRight, FileClock } from "lucide-react";
import ModuleArt from "../brand/ModuleArt";
import Placeholder from "../ui/Placeholder";
import type { LegalDocument } from "@/content/legal";

/**
 * Shared layout for legal documents. Renders approved sections from
 * content/legal.ts, or an honest "not yet published" state while in draft.
 */
export default function LegalLayout({ doc }: { doc: LegalDocument }) {
  const isDraft = doc.status === "draft" || doc.sections.length === 0;

  return (
    <>
      <section className="theme-dark relative overflow-hidden bg-ink pb-16 pt-[calc(var(--header-h)+5rem)] text-cloud sm:pb-20">
        <div aria-hidden="true" className="tech-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <ModuleArt
          cols={6}
          rows={3}
          seed={9}
          density={0.52}
          anchor="top-right"
          className="pointer-events-none absolute -right-6 top-24 hidden h-44 w-96 opacity-80 md:block"
          colors={[
            ["var(--color-lime)", 2],
            ["var(--color-violet)", 2],
            ["var(--color-blue)", 1.5],
          ]}
        />
        <div className="shell relative">
          <p className="intro eyebrow text-cloud/70">Legal · nVisionX ’27</p>
          <h1 className="intro h-display mt-6 max-w-[14ch]" style={{ "--i": 1 } as React.CSSProperties}>
            {doc.title}
          </h1>
          <p className="intro mt-8 flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.12em] text-cloud/70" style={{ "--i": 2 } as React.CSSProperties}>
            <span>Last updated</span>
            {doc.lastUpdated ? <span className="normal-case text-cloud">{doc.lastUpdated}</span> : <Placeholder tone="lime">Pending approval</Placeholder>}
          </p>
        </div>
      </section>

      <div className="bg-paper py-16 sm:py-24">
        <div className="shell">
          {isDraft ? (
            <div className="mx-auto max-w-3xl rounded-[2rem] bg-cloud p-7 ring-1 ring-ink/8 sm:p-12">
              <span className="grid size-14 place-items-center rounded-2xl rounded-br-[1.75rem] bg-violet text-cloud">
                <FileClock className="size-6" aria-hidden="true" />
              </span>
              <h2 className="mt-8 text-[clamp(1.5rem,2.6vw,2.25rem)] font-semibold leading-tight tracking-[-0.035em]">
                The nVisionX ’27 {doc.noun} {doc.noun.endsWith("s") ? "have" : "has"} not been published yet.
              </h2>
              <p className="lead mt-5 text-stone">
                This page is reserved for the approved {doc.noun}. Until it is published, please contact the nVisionX
                organising team with any questions.
              </p>
              <Link href="/#contact" className="link-line mt-8 text-ink">
                Contact the organising team
                <ArrowRight className="link-icon size-4" aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <article className="legal-prose mx-auto max-w-3xl">
              {doc.sections.map((section) => (
                <section key={section.heading}>
                  <h2>{section.heading}</h2>
                  {section.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </section>
              ))}
            </article>
          )}
        </div>
      </div>
    </>
  );
}
