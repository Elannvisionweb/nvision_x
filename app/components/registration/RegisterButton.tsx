"use client";

import { ArrowRight } from "lucide-react";
import { useRegistration, type RegistrationKind } from "./RegistrationProvider";

type Props = {
  kind: RegistrationKind;
  className?: string;
  children: React.ReactNode;
  icon?: boolean;
  delay?: number;
  onOpen?: () => void;
};

/** Button that opens a site-wide registration dialog. Safe to use in server components. */
export default function RegisterButton({ kind, className = "btn btn-lime", children, icon = true, delay, onOpen }: Props) {
  const { open } = useRegistration();
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      className={className}
      onClick={(event) => {
        onOpen?.();
        // A button inside another dialog (e.g. the menu) disappears with it, so
        // let the browser restore focus instead of pointing at a hidden element.
        const inDialog = event.currentTarget.closest("dialog") !== null;
        open(kind, { delay, trigger: inDialog ? null : event.currentTarget });
      }}
    >
      <span>{children}</span>
      {icon ? <ArrowRight className="btn-icon size-[1.1em]" aria-hidden="true" /> : null}
    </button>
  );
}
