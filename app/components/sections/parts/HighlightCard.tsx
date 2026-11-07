"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import ModuleArt from "../../brand/ModuleArt";
import Dialog from "../../ui/Dialog";
import Placeholder from "../../ui/Placeholder";
import type { Highlight } from "@/content/highlights";
import { placeholders } from "@/content/site";

const toneColors = {
  violet: { bg: "bg-violet", art: [["var(--color-lilac)", 2], ["var(--color-ink)", 2], ["var(--color-lime)", 1]] as const },
  lime: { bg: "bg-lime", art: [["var(--color-ink)", 3], ["var(--color-violet)", 1.5], ["var(--color-blue)", 1]] as const },
  blue: { bg: "bg-blue", art: [["var(--color-lime)", 2], ["var(--color-cobalt)", 2], ["var(--color-lilac)", 1]] as const },
};

/**
 * An archive frame for one highlight category. With approved photos it opens
 * an accessible gallery dialog (arrow keys navigate); without, it shows a
 * designed placeholder frame.
 */
export default function HighlightCard({
  item,
  index,
  total,
  featured = false,
}: {
  item: Highlight;
  index: number;
  total: number;
  featured?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(0);
  const tone = toneColors[item.tone];
  const hasPhotos = item.photos.length > 0;
  const cover = item.photos[0];
  const titleId = `highlight-${item.id}-title`;

  const media = (
    <div
      data-reveal="wipe"
      style={{ "--wipe": "var(--color-ink-2)", "--i": index } as React.CSSProperties}
      className={`relative overflow-hidden rounded-[1.25rem] ${tone.bg} ${featured ? "aspect-[4/3] md:aspect-[5/4]" : "aspect-[16/10]"}`}
    >
      {cover ? (
        <Image
          src={cover.src}
          alt={cover.alt}
          fill
          sizes={featured ? "(min-width: 768px) 55vw, 100vw" : "(min-width: 768px) 40vw, 100vw"}
          className="object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-[1.04]"
        />
      ) : (
        <ModuleArt
          cols={featured ? 10 : 8}
          rows={featured ? 8 : 5}
          seed={60 + index * 7}
          density={0.5}
          colors={tone.art}
          className="absolute inset-0 h-full w-full transition-transform duration-1000 ease-out-expo group-hover:scale-[1.05]"
        />
      )}
      <div aria-hidden="true" className="crop-marks pointer-events-none absolute inset-3 text-ink/60 [--cm:0.9rem]" />
      <span
        aria-hidden="true"
        className="absolute right-4 top-4 rounded-full bg-ink/80 px-2.5 py-1 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-cloud backdrop-blur"
      >
        Fr 0{index + 1} / 0{total}
      </span>
      {cover ? (
        <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-ink/80 px-3 py-1.5 font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-cloud backdrop-blur">
          <Expand className="size-3.5" aria-hidden="true" />
          {item.photos.length} photos
        </span>
      ) : (
        <span className="absolute bottom-4 left-4 rounded-lg bg-ink/85 p-1 text-[0.6875rem] text-cloud backdrop-blur">
          <Placeholder>{placeholders.photo}</Placeholder>
        </span>
      )}
    </div>
  );

  const text = (
    <div className={featured ? "pt-6 md:max-w-xl" : "pt-5"}>
      <h3
        id={titleId}
        className={`font-semibold leading-tight tracking-[-0.03em] ${featured ? "text-[clamp(1.5rem,2.4vw,2.125rem)]" : "text-[1.375rem]"}`}
      >
        {item.title}
      </h3>
      <p className="mt-3 text-cloud/75">{item.body}</p>
    </div>
  );

  if (!hasPhotos) {
    return (
      <article aria-labelledby={titleId} className="group flex h-full flex-col">
        {media}
        {text}
      </article>
    );
  }

  const photo = item.photos[current];
  const go = (delta: number) => setCurrent((c) => (c + delta + item.photos.length) % item.photos.length);

  return (
    <article aria-labelledby={titleId} className="group flex h-full flex-col">
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => {
          setCurrent(0);
          setOpen(true);
        }}
        className="block w-full rounded-[1.25rem] text-left"
      >
        {media}
        <span className="sr-only">Open the {item.title} gallery</span>
      </button>
      {text}
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        labelledBy={`${item.id}-gallery-title`}
        className="max-w-[min(72rem,calc(100vw-1.5rem))]"
        panelClassName="theme-dark bg-ink text-cloud"
        closeLabel="Close gallery"
      >
        <div
          className="p-4 pt-16 sm:p-6 sm:pt-16"
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") go(1);
            if (event.key === "ArrowLeft") go(-1);
          }}
        >
          <h2 id={`${item.id}-gallery-title`} className="absolute left-6 top-6 text-lg font-semibold tracking-[-0.02em]">
            {item.title}
          </h2>
          <figure>
            <div className="relative aspect-[3/2] overflow-hidden rounded-xl bg-ink-2">
              <Image src={photo.src} alt={photo.alt} fill sizes="90vw" className="object-contain" />
            </div>
            <figcaption className="mt-4 flex items-center justify-between gap-4 text-sm text-cloud/75">
              <span>{photo.caption ?? photo.alt}</span>
              <span className="font-mono text-xs" aria-live="polite">
                {current + 1} / {item.photos.length}
              </span>
            </figcaption>
          </figure>
          {item.photos.length > 1 ? (
            <div className="mt-4 flex gap-2">
              <button type="button" onClick={() => go(-1)} className="btn btn-ghost-light btn-sm" aria-label="Previous photo">
                <ChevronLeft className="size-4" aria-hidden="true" />
              </button>
              <button type="button" onClick={() => go(1)} className="btn btn-ghost-light btn-sm" aria-label="Next photo">
                <ChevronRight className="size-4" aria-hidden="true" />
              </button>
            </div>
          ) : null}
        </div>
      </Dialog>
    </article>
  );
}
