"use client";

import { useEffect } from "react";

/**
 * Templates re-mount on every navigation, which gives us a page transition.
 * The very first page load is skipped so the hero's own intro is not doubled.
 */
let hasNavigated = false;

export default function Template({ children }: { children: React.ReactNode }) {
  const animate = hasNavigated;

  useEffect(() => {
    hasNavigated = true;
  }, []);

  return <div className={animate ? "page-enter" : undefined}>{children}</div>;
}
