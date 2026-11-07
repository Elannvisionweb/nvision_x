"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Wordmark from "../brand/Wordmark";
import RegisterButton from "../registration/RegisterButton";
import MenuDialog from "./MenuDialog";
import { cta, nav } from "@/content/site";

/**
 * Floating header. Transparent over the hero, then condenses into a dark,
 * blurred bar. Both registration CTAs stay visible at every width (on phones
 * a single "Register" button opens a chooser). Scroll-spy marks the section
 * currently in view.
 */
export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuReturnFocus = useCallback(() => menuButtonRef.current, []);
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const initial = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(initial);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!isHome) return;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
    const navIds = new Set(nav.map((item) => item.id));
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          const id = el.dataset.nav ?? el.id;
          setActive(navIds.has(id) ? id : null);
        }
      },
      { rootMargin: "-48% 0px -51% 0px" },
    );
    sections.forEach((section) => io.observe(section));
    return () => io.disconnect();
  }, [isHome]);

  const current = isHome ? active : null;
  const currentItem = current && current !== "top" ? nav.find((item) => item.id === current) : undefined;

  return (
    <>
    <header className="theme-dark pointer-events-none fixed inset-x-0 top-0 z-50 text-cloud">
      <div className="shell">
        <div
          className={`pointer-events-auto relative mt-2 flex h-14 items-center gap-3 rounded-full pl-4 pr-1.5 transition-[background-color,box-shadow,margin,backdrop-filter] duration-500 ease-out-quint sm:mt-3 sm:h-[3.75rem] sm:gap-4 sm:pl-5 sm:pr-2 ${
            scrolled || !isHome
              ? "bg-ink/90 shadow-[0_10px_40px_-12px_rgb(0_0_0/0.5)] ring-1 ring-cloud/10 backdrop-blur-xl backdrop-saturate-150"
              : "bg-transparent"
          }`}
        >
          <Link
            href="/#top"
            className="flex-none rounded-full py-1 text-[1.15rem] leading-none sm:text-[1.3rem]"
            aria-label="nVisionX ’27 — back to top of the home page"
          >
            <Wordmark compactYear />
          </Link>

          {/* Where am I? — compact section readout when the full nav is collapsed. */}
          {currentItem ? (
            <span
              aria-hidden="true"
              key={currentItem.id}
              className="hidden items-center gap-2 border-l border-cloud/15 pl-3 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-cloud/70 [animation:rise-in_0.5s_var(--ease-out-expo)] sm:inline-flex nav:hidden"
            >
              <span className="size-1.5 rounded-full bg-lime" />
              {currentItem.label}
            </span>
          ) : null}

          <nav aria-label="Primary" className="hidden flex-1 justify-center nav:flex">
            <ul className="flex items-center gap-0.5">
              {nav.map((item) => {
                const isCurrent = current === item.id;
                return (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      aria-current={isCurrent ? "location" : undefined}
                      className={`group relative flex items-center whitespace-nowrap rounded-full px-3 py-2 text-[0.8125rem] font-medium transition-colors duration-300 hover:text-cloud ${
                        isCurrent ? "text-cloud" : "text-cloud/65"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute left-0.5 top-1/2 size-1.5 -translate-y-1/2 rounded-full bg-lime transition-transform duration-500 ease-out-expo ${
                          isCurrent ? "scale-100" : "scale-0"
                        }`}
                      />
                      {item.label}
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-3 bottom-1 h-px origin-right scale-x-0 bg-current transition-transform duration-500 ease-out-expo group-hover:origin-left group-hover:scale-x-100"
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-1.5 sm:gap-2 nav:ml-0">
            <RegisterButton kind="delegate" icon={false} className="btn btn-lime btn-sm hidden md:inline-flex">
              {cta.delegate}
            </RegisterButton>
            <RegisterButton kind="exhibitor" icon={false} className="btn btn-ghost-light btn-sm hidden md:inline-flex">
              {cta.exhibitor}
            </RegisterButton>
            <RegisterButton kind="chooser" icon={false} className="btn btn-lime btn-sm md:hidden">
              Register
            </RegisterButton>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              className="group inline-flex h-11 min-w-11 items-center justify-center gap-2.5 rounded-full px-3.5 text-[0.8125rem] font-medium text-cloud transition-colors hover:bg-cloud/10 nav:hidden"
            >
              <span className="hidden sm:inline">Menu</span>
              <span aria-hidden="true" className="flex w-5 flex-col gap-[5px]">
                <span className="h-[1.5px] w-full origin-right bg-current transition-transform duration-500 ease-out-expo group-hover:scale-x-75" />
                <span className="h-[1.5px] w-full bg-current" />
              </span>
              <span className="sr-only sm:hidden">Open menu</span>
            </button>
          </div>

          {/* Page progress */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-6 bottom-0 h-px overflow-hidden rounded-full transition-opacity duration-500 ${
              scrolled ? "opacity-100" : "opacity-0"
            }`}
          >
            <span className="scroll-progress absolute inset-0 bg-lime" />
          </span>
        </div>
      </div>
    </header>
    <MenuDialog open={menuOpen} onClose={() => setMenuOpen(false)} current={current} getReturnFocus={menuReturnFocus} />
    </>
  );
}
