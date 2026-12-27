import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import RegisterButton from "../registration/RegisterButton";
import MotionToggle from "../motion/MotionToggle";
import { cta, nav, site } from "@/content/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="theme-dark grain relative overflow-hidden bg-ink text-cloud">
      <div className="shell border-t border-cloud/10 pt-16 sm:pt-20">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-cloud/70">
              <span className="size-2 rounded-[2px] bg-lime" aria-hidden="true" />
              {site.name}
            </p>
            <p className="mt-6 max-w-sm text-lg leading-relaxed text-cloud/85">
              {site.summit} on {site.theme}. Organised by {site.organiser} at the {site.institution}.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <RegisterButton kind="delegate" className="btn btn-lime btn-sm">
                {cta.delegate}
              </RegisterButton>
              <RegisterButton kind="exhibitor" className="btn btn-blue btn-sm">
                {cta.exhibitor}
              </RegisterButton>
            </div>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-10 gap-y-12 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h2 className="eyebrow text-cloud/70">Navigate</h2>
              <ul className="mt-4">
                {nav.map((item) => (
                  <li key={item.id}>
                    <Link href={item.href} className="link-line text-sm font-medium text-cloud/85 hover:text-cloud">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="eyebrow text-cloud/70">Organised by</h2>
              <a
                href={site.links.elan}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-5 block w-fit rounded-lg transition-opacity hover:opacity-85"
              >
                <Image src="/elan_logo1.svg" alt="Elan & nVision, IIT Hyderabad" width={583} height={283} className="h-auto w-36" />
                <span className="mt-3 inline-flex items-center gap-1 text-xs text-cloud/70 group-hover:text-cloud">
                  elannvision.org <ArrowUpRight className="size-3" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </span>
              </a>
              <a
                href={site.links.iith}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-6 block w-fit transition-opacity hover:opacity-85"
              >
                <span className="block w-fit rounded-xl bg-cloud px-3 py-2.5">
                  <Image src="/iith_logo.png" alt="Indian Institute of Technology Hyderabad" width={2000} height={517} sizes="160px" className="h-auto w-40" />
                </span>
                <span className="mt-2.5 inline-flex items-center gap-1 text-xs text-cloud/70 group-hover:text-cloud">
                  iith.ac.in <ArrowUpRight className="size-3" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </span>
              </a>
            </div>
            <div>
              <h2 className="eyebrow text-cloud/70">Legal</h2>
              <ul className="mt-4">
                <li>
                  <Link href="/terms" className="link-line text-sm font-medium text-cloud/85 hover:text-cloud">
                    Terms &amp; Conditions
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="link-line text-sm font-medium text-cloud/85 hover:text-cloud">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-cloud/10 py-5 text-xs text-cloud/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.brand} · {site.organiser}, {site.institutionShort}
          </p>
          <div className="flex items-center gap-6">
            <MotionToggle className="text-cloud/70" />
            <Link href="/#top" className="group inline-flex min-h-11 items-center gap-2 font-mono uppercase tracking-[0.14em] hover:text-cloud">
              Back to top
              <ArrowUp className="size-3.5 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bookend: the wordmark from the hero. */}
      <div aria-hidden="true" className="pointer-events-none select-none overflow-hidden px-4 pb-6 pt-2 sm:pb-8">
        <p
          className="whitespace-nowrap text-center font-display text-[clamp(2.5rem,12.2vw,11.5rem)] font-semibold leading-[0.95] tracking-[-0.06em]"
        >
          nVision<span className="text-lime">X</span>
          <span className="ml-[0.16em]">’27</span>
        </p>
      </div>
    </footer>
  );
}
