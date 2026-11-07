"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import DelegateDialog from "./DelegateDialog";
import ExhibitorDialog from "./ExhibitorDialog";
import RegisterChooser from "./RegisterChooser";

export type RegistrationKind = "delegate" | "exhibitor" | "chooser";

type RegistrationContextValue = {
  /** Open a registration dialog. `delay` lets another overlay finish closing first. */
  open: (kind: RegistrationKind, options?: { delay?: number; trigger?: HTMLElement | null }) => void;
};

const RegistrationContext = createContext<RegistrationContextValue | null>(null);

export function useRegistration() {
  const ctx = useContext(RegistrationContext);
  if (!ctx) throw new Error("useRegistration must be used inside <RegistrationProvider>");
  return ctx;
}

/**
 * Hosts the site-wide registration dialogs so any button — in the header,
 * hero, menu or a section — can open them without duplicating markup.
 * Deep links: /#register-delegate and /#register-exhibitor open the dialogs.
 */
export function RegistrationProvider({ children }: { children: React.ReactNode }) {
  const [active, setActive] = useState<RegistrationKind | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const trigger = useRef<HTMLElement | null>(null);

  const open = useCallback((kind: RegistrationKind, options?: { delay?: number; trigger?: HTMLElement | null }) => {
    window.clearTimeout(timer.current);
    if (options?.trigger !== undefined) trigger.current = options.trigger;
    const delay = options?.delay ?? 0;
    if (delay > 0) {
      timer.current = window.setTimeout(() => setActive(kind), delay);
    } else {
      setActive(kind);
    }
  }, []);

  const close = useCallback(() => setActive(null), []);

  // Switch between dialogs sequentially so focus is restored cleanly.
  const switchTo = useCallback(
    (kind: RegistrationKind) => {
      setActive(null);
      open(kind, { delay: 280 });
    },
    [open],
  );

  useEffect(() => {
    const fromHash = () => {
      const hash = window.location.hash;
      if (hash === "#register-delegate") setActive("delegate");
      if (hash === "#register-exhibitor") setActive("exhibitor");
    };
    const initial = window.setTimeout(fromHash, 0);
    window.addEventListener("hashchange", fromHash);
    return () => {
      window.clearTimeout(initial);
      window.removeEventListener("hashchange", fromHash);
      window.clearTimeout(timer.current);
    };
  }, []);

  const value = useMemo(() => ({ open }), [open]);
  const returnFocus = useCallback(() => trigger.current, []);

  return (
    <RegistrationContext.Provider value={value}>
      {children}
      <DelegateDialog open={active === "delegate"} onClose={close} getReturnFocus={returnFocus} />
      <ExhibitorDialog open={active === "exhibitor"} onClose={close} getReturnFocus={returnFocus} />
      <RegisterChooser open={active === "chooser"} onClose={close} onChoose={switchTo} getReturnFocus={returnFocus} />
    </RegistrationContext.Provider>
  );
}
