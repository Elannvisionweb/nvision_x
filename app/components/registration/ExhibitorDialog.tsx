"use client";

import Dialog from "../ui/Dialog";
import ExhibitorForm from "./ExhibitorForm";
import { exhibitorRegistration } from "@/content/copy";

export default function ExhibitorDialog({
  open,
  onClose,
  getReturnFocus,
}: {
  open: boolean;
  onClose: () => void;
  getReturnFocus?: () => HTMLElement | null;
}) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      getReturnFocus={getReturnFocus}
      labelledBy="exhibitor-dialog-title"
      describedBy="exhibitor-dialog-desc"
      className="max-w-[min(52rem,calc(100vw-1.5rem))]"
      panelClassName="bg-cloud text-ink"
      closeLabel="Close exhibitor registration"
    >
      <div className="theme-violet rounded-t-[1.75rem] bg-violet px-6 pb-8 pt-7 text-cloud sm:px-10 sm:pt-9">
        <p className="eyebrow text-lime">Tech Expo · Expression of interest</p>
        <h2 id="exhibitor-dialog-title" className="mt-3 pr-12 text-[clamp(1.75rem,4vw,2.5rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
          Register as an Exhibitor
        </h2>
        <p id="exhibitor-dialog-desc" className="mt-4 max-w-prose text-cloud/90">
          {exhibitorRegistration.body}
        </p>
      </div>
      <div className="px-6 pb-8 pt-8 sm:px-10 sm:pb-10">
        <ExhibitorForm idPrefix="dlg" />
      </div>
    </Dialog>
  );
}
