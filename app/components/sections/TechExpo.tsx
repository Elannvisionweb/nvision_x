import Link from "next/link";
import { ArrowDown } from "lucide-react";
import RegisterButton from "../registration/RegisterButton";
import PixelEdge from "../ui/PixelEdge";
import SectionHeader from "../ui/SectionHeader";
import ExpoFloor from "./parts/ExpoFloor";
import { techExpo } from "@/content/copy";
import { cta } from "@/content/site";

export default function TechExpo() {
  return (
    <section id="tech-expo" aria-labelledby="tech-expo-title" className="theme-lime relative bg-lime py-24 text-ink sm:py-32">
      <PixelEdge color="var(--color-lime)" seed={14} />
      <div className="shell grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-10">
        <div className="lg:col-span-5">
          <SectionHeader
            id="tech-expo-title"
            index="06"
            label="Tech Expo"
            title="The nVisionX Tech Expo"
            titleClassName="max-w-[11ch]"
          />
          <div className="mt-8 grid gap-5 text-lg leading-relaxed text-ink/80">
            {techExpo.body.map((paragraph, i) => (
              <p key={i} data-reveal="" style={{ "--i": i + 2 } as React.CSSProperties}>
                {paragraph}
              </p>
            ))}
          </div>
          <div data-reveal="" style={{ "--i": 4 } as React.CSSProperties} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <RegisterButton kind="exhibitor" className="btn btn-blue btn-lg">
              {cta.exhibitor}
            </RegisterButton>
            <Link href="/#why-exhibit" className="link-line">
              Why exhibit
              <ArrowDown className="link-icon size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div data-reveal="scale" style={{ "--i": 2 } as React.CSSProperties} className="lg:col-span-7">
          <ExpoFloor className="h-auto w-full" />
        </div>
      </div>
    </section>
  );
}
