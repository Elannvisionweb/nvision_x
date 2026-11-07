"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Dialog from "../ui/Dialog";
import Wordmark from "../brand/Wordmark";
import RegisterButton from "../registration/RegisterButton";
import MotionToggle from "../motion/MotionToggle";
import { EventDate } from "../ui/Placeholder";
import { cta, nav, site } from "@/content/site";

type Props = {
  open: boolean;
  onClose: () => void;
  current: string | null;
  getReturnFocus?: () => HTMLElement | null;
};

/** Full-screen navigation (tablet & mobile). Native <dialog>: focus contained, Esc closes. */
export default function MenuDialog({ open, onClose, current, getReturnFocus }: Props) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      getReturnFocus={getReturnFocus}
      variant="sheet"
      labelledBy="site-menu-title"
      panelClassName="theme-dark tech-grid bg-ink text-cloud"
      closeLabel="Close menu"
      closePositionClassName="mt-4 mr-[var(--gutter)] sm:mt-5"
    >
      <div id="site-menu" className="shell flex min-h-full flex-col pb-8 pt-4 sm:pt-5">
        <div className="flex h-12 items-center">
          <h2 id="site-menu-title" className="sr-only">
            Site menu
          </h2>
          <Link href="/#top" onClick={onClose} className="text-xl" aria-label="nVisionX ’27 — home">
            <Wordmark compactYear />
          </Link>
        </div>

        <div className="mt-10 grid flex-1 gap-12 lg:grid-cols-12">
          <nav aria-label="Menu" className="lg:col-span-7">
            <ul className="border-t border-cloud/10">
              {nav.map((item, i) => {
                const isCurrent = current === item.id;
                return (
                  <li key={item.id} className="menu-item border-b border-cloud/10" style={{ "--i": i } as React.CSSProperties}>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      aria-current={isCurrent ? "location" : undefined}
                      className="group flex items-baseline gap-5 py-3.5 sm:py-4"
                    >
                      <span className="w-7 font-mono text-xs text-cloud/60">0{i + 1}</span>
                      <span
                        className={`text-[clamp(1.75rem,5.2vw,3rem)] font-semibold leading-none tracking-[-0.04em] transition-[color,transform] duration-500 ease-out-expo group-hover:translate-x-2 group-hover:text-lime ${
                          isCurrent ? "text-lime" : ""
                        }`}
                      >
                        {item.label}
                      </span>
                      <ArrowUpRight
                        className="ml-auto size-6 -translate-x-2 self-center opacity-0 transition-all duration-500 ease-out-expo group-hover:translate-x-0 group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="menu-item flex flex-col gap-8 lg:col-span-4 lg:col-start-9" style={{ "--i": nav.length } as React.CSSProperties}>
            <div>
              <p className="eyebrow text-cloud/70">Register</p>
              <div className="mt-4 grid gap-3">
                <RegisterButton kind="delegate" className="btn btn-lime btn-lg w-full justify-between" onOpen={onClose} delay={300}>
                  {cta.delegate}
                </RegisterButton>
                <RegisterButton kind="exhibitor" className="btn btn-ghost-light btn-lg w-full justify-between" onOpen={onClose} delay={300}>
                  {cta.exhibitor}
                </RegisterButton>
              </div>
            </div>
            <dl className="grid gap-4 text-sm">
              <div>
                <dt className="eyebrow text-cloud/70">Summit</dt>
                <dd className="mt-2 text-cloud/85">
                  {site.summit} · {site.theme}
                </dd>
              </div>
              <div>
                <dt className="eyebrow text-cloud/70">Where &amp; when</dt>
                <dd className="mt-2 text-cloud/85">
                  {site.institutionShort} · <EventDate tone="lime" />
                </dd>
              </div>
            </dl>
            <MotionToggle className="mt-auto self-start text-cloud/75" />
          </div>
        </div>
      </div>
    </Dialog>
  );
}
