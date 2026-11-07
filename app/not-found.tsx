import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ModuleArt from "./components/brand/ModuleArt";

export default function NotFound() {
  return (
    <section className="theme-dark relative flex min-h-[80svh] items-center overflow-hidden bg-ink pb-20 pt-[calc(var(--header-h)+4rem)] text-cloud">
      <div aria-hidden="true" className="tech-grid pointer-events-none absolute inset-0" />
      <div className="shell relative grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="eyebrow text-lime">Error 404</p>
          <h1 className="h-display mt-6 max-w-[12ch]">This page isn’t on the programme.</h1>
          <p className="lead mt-6 max-w-lg text-cloud/75">The link may be outdated, or the page may have moved.</p>
          <Link href="/" className="btn btn-lime btn-lg mt-10">
            <ArrowLeft className="size-5" aria-hidden="true" />
            <span>Back to nVisionX ’27</span>
          </Link>
        </div>
        <ModuleArt
          cols={4}
          rows={4}
          seed={404}
          density={0.7}
          className="mx-auto w-full max-w-sm lg:col-span-4 lg:col-start-9"
          colors={[
            ["var(--color-lime)", 3],
            ["var(--color-violet)", 2],
            ["var(--color-blue)", 2],
          ]}
        />
      </div>
    </section>
  );
}
