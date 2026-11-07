"use client";

import { ArrowRight } from "lucide-react";
import Dialog from "../ui/Dialog";
import { cta } from "@/content/site";
import type { RegistrationKind } from "./RegistrationProvider";

type Props = {
  open: boolean;
  onClose: () => void;
  onChoose: (kind: RegistrationKind) => void;
  getReturnFocus?: () => HTMLElement | null;
};

const options = [
  {
    kind: "delegate" as const,
    label: cta.delegate,
    note: "Participate in the summit as an attendee.",
    className: "bg-blue text-cloud",
  },
  {
    kind: "exhibitor" as const,
    label: cta.exhibitor,
    note: "Showcase your organisation at the Tech Expo.",
    className: "bg-violet text-cloud",
  },
];

/** Compact chooser used by the mobile header's single "Register" button. */
export default function RegisterChooser({ open, onClose, onChoose, getReturnFocus }: Props) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      getReturnFocus={getReturnFocus}
      labelledBy="chooser-title"
      className="dialog-bottom sm:max-w-[min(30rem,calc(100vw-1.5rem))]"
      panelClassName="bg-paper text-ink"
      closeLabel="Close registration options"
    >
      <div className="dialog-stagger p-6 pt-7 sm:p-8">
        <span aria-hidden="true" className="mx-auto -mt-3 mb-5 block h-1 w-10 rounded-full bg-ink/15 sm:hidden" />
        <p className="eyebrow text-stone">nVisionX ’27 · Register</p>
        <h2 id="chooser-title" className="mt-2 pr-12 text-2xl font-semibold tracking-[-0.03em]">
          How would you like to take part?
        </h2>
        <ul className="mt-6 grid gap-3" style={{ "--i": 2 } as React.CSSProperties}>
          {options.map((option) => (
            <li key={option.kind}>
              <button
                type="button"
                onClick={() => onChoose(option.kind)}
                className={`group flex min-h-20 w-full items-center justify-between gap-4 rounded-2xl p-5 text-left transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.98] ${option.className}`}
              >
                <span>
                  <span className="block text-lg font-semibold tracking-[-0.02em]">{option.label}</span>
                  <span className="mt-1 block text-sm opacity-90">{option.note}</span>
                </span>
                <ArrowRight className="size-5 flex-none transition-transform duration-500 group-hover:translate-x-1" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </Dialog>
  );
}
