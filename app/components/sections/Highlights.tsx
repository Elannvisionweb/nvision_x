import { ArrowUpRight, FileText } from "lucide-react";
import PixelEdge from "../ui/PixelEdge";
import SectionHeader from "../ui/SectionHeader";
import HighlightCard from "./parts/HighlightCard";
import { highlights } from "@/content/copy";
import { highlightItems, previousBooklet } from "@/content/highlights";

/** The inaugural edition as an archive: one feature frame, two supporting frames. */
export default function Highlights() {
  const [feature, ...rest] = highlightItems;
  const total = highlightItems.length;

  return (
    <section id="highlights" data-nav="about" aria-labelledby="highlights-title" className="theme-dark grain relative bg-ink py-24 text-cloud sm:py-32">
      <PixelEdge color="var(--color-ink)" seed={33} />
      <div className="shell">
        <SectionHeader
          id="highlights-title"
          index="02"
          label="Archive · Inaugural edition"
          title={highlights.title}
          layout="split"
          eyebrowClassName="text-cloud/70"
          intro={<p className="text-cloud/80">{highlights.body}</p>}
        />

        <div className="mt-16 grid gap-x-5 gap-y-12 sm:mt-20 md:grid-cols-12 md:items-start">
          <div className="md:col-span-7">
            <HighlightCard item={feature} index={0} total={total} featured />
          </div>
          <div className="grid gap-10 md:col-span-5 md:pt-16">
            {rest.map((item, i) => (
              <HighlightCard key={item.id} item={item} index={i + 1} total={total} />
            ))}
          </div>
        </div>

        <a
          href={previousBooklet.href}
          target="_blank"
          rel="noopener noreferrer"
          data-reveal=""
          className="group mt-14 flex items-center justify-between gap-6 rounded-[1.5rem] border border-cloud/15 p-5 transition-colors duration-500 hover:border-lime/60 hover:bg-cloud/[0.04] sm:p-6"
        >
          <span className="flex items-center gap-4">
            <span className="grid size-12 flex-none place-items-center rounded-xl rounded-br-[1.5rem] bg-lime text-ink">
              <FileText className="size-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block font-semibold tracking-[-0.015em]">View the {previousBooklet.label}</span>
              <span className="mt-0.5 block font-mono text-xs uppercase tracking-[0.12em] text-cloud/70">{previousBooklet.meta}</span>
            </span>
          </span>
          <ArrowUpRight className="size-5 flex-none transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          <span className="sr-only">(PDF, opens in a new tab)</span>
        </a>
      </div>
    </section>
  );
}
