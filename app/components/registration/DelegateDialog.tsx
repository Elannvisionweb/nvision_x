"use client";

import { ArrowUpRight, Link2 } from "lucide-react";
import Dialog from "../ui/Dialog";
import ModuleArt from "../brand/ModuleArt";
import Placeholder, { EventDate } from "../ui/Placeholder";
import BenefitList from "../sections/parts/BenefitList";
import { delegate } from "@/content/copy";
import { cta, placeholders, registration, site } from "@/content/site";

const css = (vars: Record<string, string | number>) => vars as React.CSSProperties;

export default function DelegateDialog({
  open,
  onClose,
  getReturnFocus,
}: {
  open: boolean;
  onClose: () => void;
  getReturnFocus?: () => HTMLElement | null;
}) {
  const links = registration.delegateLinks.filter((item) => item.href.length > 0);
  const hasSingleLink = links.length === 0 && registration.delegateUrl.length > 0;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      getReturnFocus={getReturnFocus}
      labelledBy="delegate-dialog-title"
      describedBy="delegate-dialog-desc"
      panelClassName="theme-blue bg-blue text-cloud"
      closeLabel="Close delegate registration"
    >
      <div className="relative h-24 overflow-hidden rounded-t-[1.75rem] bg-cobalt sm:h-28">
        <ModuleArt
          cols={16}
          rows={3}
          seed={11}
          density={0.6}
          className="absolute inset-0 h-full w-full opacity-90"
          colors={[
            ["var(--color-lime)", 3],
            ["var(--color-violet)", 2],
            ["var(--color-blue)", 3],
            ["var(--color-lilac)", 1],
          ]}
        />
      </div>
      <div className="dialog-stagger px-6 pb-8 pt-7 sm:px-10 sm:pb-10">
        <p className="eyebrow text-lime" style={css({ "--i": 0 })}>
          Summit Delegates
        </p>
        <h2
          id="delegate-dialog-title"
          className="mt-3 text-[clamp(1.75rem,4vw,2.5rem)] font-semibold leading-[1.02] tracking-[-0.04em]"
          style={css({ "--i": 1 })}
        >
          {delegate.title}
        </h2>
        <p id="delegate-dialog-desc" className="mt-4 max-w-prose text-cloud/90" style={css({ "--i": 2 })}>
          {delegate.body}
        </p>

        <h3 className="mt-8 font-mono text-xs uppercase tracking-[0.14em] text-cloud/85" style={css({ "--i": 3 })}>
          {delegate.benefitsTitle}
        </h3>
        <div style={css({ "--i": 4 })}>
          <BenefitList tone="blue" className="mt-4" />
        </div>

        <div className="mt-8 rounded-2xl border border-cloud/20 bg-cobalt/60 p-5 sm:p-6" style={css({ "--i": 5 })}>
          <p className="text-sm text-cloud/90">{delegate.ctaText}</p>
          {links.length > 0 ? (
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {links.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full items-center justify-between gap-3 rounded-xl bg-lime px-4 py-3.5 text-ink transition-[transform,background-color] duration-300 hover:-translate-y-0.5 hover:bg-cloud active:scale-[0.98]"
                  >
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold leading-snug tracking-[-0.015em]">
                        {item.label}
                      </span>
                      {item.description ? (
                        <span className="mt-0.5 block text-xs text-ink/75">{item.description}</span>
                      ) : null}
                    </span>
                    <ArrowUpRight
                      className="size-4 flex-none transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          ) : hasSingleLink ? (
            <a href={registration.delegateUrl} target="_blank" rel="noopener noreferrer" className="btn btn-lime mt-5">
              <span>{cta.delegate}</span>
              <ArrowUpRight className="btn-icon btn-icon-diag size-[1.1em]" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ) : (
            <div className="mt-5 flex flex-col gap-3 rounded-xl border border-dashed border-lime/60 p-4 sm:flex-row sm:items-center sm:justify-between">
              <span className="flex items-center gap-3 text-sm font-semibold">
                <Link2 className="size-4 flex-none text-lime" aria-hidden="true" />
                Registration link
              </span>
              <Placeholder tone="lime" wrap className="text-sm">
                {placeholders.delegateLink}
              </Placeholder>
            </div>
          )}
        </div>

        <p className="mt-6 flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-cloud/85" style={css({ "--i": 6 })}>
          {site.institutionShort} · <EventDate tone="lime" />
        </p>
      </div>
    </Dialog>
  );
}
