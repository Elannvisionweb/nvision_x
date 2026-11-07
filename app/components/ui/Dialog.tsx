"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";

type DialogProps = {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  describedBy?: string;
  variant?: "modal" | "sheet";
  className?: string;
  panelClassName?: string;
  closeLabel?: string;
  closeClassName?: string;
  closePositionClassName?: string;
  /**
   * Element to focus after closing. Browsers restore focus themselves, but
   * Safari does not focus buttons on click, so the opener is passed explicitly.
   */
  getReturnFocus?: () => HTMLElement | null | undefined;
  children: React.ReactNode;
};

/**
 * Accessible modal built on the native <dialog> element: the page behind is
 * inert, focus starts on the close button and returns to the opener, Esc and
 * the backdrop close it, scrolling is locked, and open/close are animated
 * (CSS) unless motion is off.
 */
export default function Dialog({
  open,
  onClose,
  labelledBy,
  describedBy,
  variant = "modal",
  className = "",
  panelClassName = "",
  closeLabel = "Close dialog",
  closeClassName = "",
  closePositionClassName = "mr-4 mt-4 sm:mr-5 sm:mt-5",
  getReturnFocus,
  children,
}: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  const openRef = useRef(open);
  const returnFocusRef = useRef(getReturnFocus);

  useEffect(() => {
    onCloseRef.current = onClose;
    openRef.current = open;
    returnFocusRef.current = getReturnFocus;
  });

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      delete dialog.dataset.closing;
      dialog.showModal();
      // Start on the close button rather than the scrollable panel.
      closeRef.current?.focus();
      return;
    }
    if (!open && dialog.open) {
      dialog.dataset.closing = "";
      const finish = () => {
        delete dialog.dataset.closing;
        const target = returnFocusRef.current?.();
        if (dialog.open) dialog.close();
        if (target?.isConnected) target.focus({ preventScroll: true });
      };
      const reduce =
        document.documentElement.dataset.motion === "off" ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        finish();
        return;
      }
      const timer = window.setTimeout(finish, 320);
      return () => window.clearTimeout(timer);
    }
  }, [open]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const onCancel = (event: Event) => {
      event.preventDefault();
      onCloseRef.current();
    };
    const onNativeClose = () => {
      if (openRef.current) onCloseRef.current();
    };
    const onClick = (event: MouseEvent) => {
      if (event.target === dialog) onCloseRef.current();
    };
    dialog.addEventListener("cancel", onCancel);
    dialog.addEventListener("close", onNativeClose);
    dialog.addEventListener("click", onClick);
    return () => {
      dialog.removeEventListener("cancel", onCancel);
      dialog.removeEventListener("close", onNativeClose);
      dialog.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      aria-describedby={describedBy}
      className={`dialog ${variant === "sheet" ? "dialog-sheet" : ""} ${className}`}
    >
      <div className={`dialog-panel ${panelClassName}`}>
        {/* Zero-height sticky rail keeps the close control visible while long dialogs scroll. */}
        <div className="pointer-events-none sticky top-0 z-20 flex h-0 justify-end">
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className={`group pointer-events-auto grid size-11 flex-none place-items-center rounded-full border border-cloud/25 bg-ink/65 text-cloud shadow-[0_8px_24px_-12px_rgb(0_0_0/0.6)] backdrop-blur-md transition-colors hover:bg-ink ${closePositionClassName} ${closeClassName}`}
          >
            <X className="size-5 transition-transform duration-500 ease-out-expo group-hover:rotate-90" aria-hidden="true" />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
