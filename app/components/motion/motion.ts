"use client";

import { useSyncExternalStore } from "react";

/**
 * Motion preference shared across the site.
 * - Honours the OS `prefers-reduced-motion` setting (always wins).
 * - Adds an in-page toggle persisted in localStorage (`nvx-motion`).
 * The boot script in the root layout applies the stored value before paint.
 */

const EVENT = "nvx-motion-change";
const STORAGE_KEY = "nvx-motion";
const QUERY = "(prefers-reduced-motion: reduce)";

export function systemPrefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia(QUERY).matches;
}

export function isMotionEnabled(): boolean {
  if (typeof window === "undefined") return true;
  if (systemPrefersReducedMotion()) return false;
  return document.documentElement.dataset.motion !== "off";
}

export function setMotionEnabled(enabled: boolean) {
  const root = document.documentElement;
  if (enabled) delete root.dataset.motion;
  else root.dataset.motion = "off";
  try {
    localStorage.setItem(STORAGE_KEY, enabled ? "on" : "off");
  } catch {
    /* storage unavailable — preference applies to this visit only */
  }
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(callback: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", callback);
  window.addEventListener(EVENT, callback);
  return () => {
    mq.removeEventListener("change", callback);
    window.removeEventListener(EVENT, callback);
  };
}

export function useMotionEnabled(): boolean {
  return useSyncExternalStore(subscribe, isMotionEnabled, () => true);
}

export function useSystemReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, systemPrefersReducedMotion, () => false);
}
