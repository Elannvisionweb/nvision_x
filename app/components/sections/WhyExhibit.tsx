import {
  BriefcaseBusiness,
  Compass,
  Handshake,
  Megaphone,
  Network,
  Sprout,
  type LucideIcon,
} from "lucide-react";
import RegisterButton from "../registration/RegisterButton";
import SectionHeader from "../ui/SectionHeader";
import { whyExhibit } from "@/content/copy";
import { cta } from "@/content/site";

const icons: LucideIcon[] = [Sprout, Network, Megaphone, BriefcaseBusiness, Handshake, Compass];

const tileTones = [
  "bg-violet text-cloud",
  "bg-blue text-cloud",
  "bg-lime text-ink",
  "bg-ink text-lime",
  "bg-lilac text-ink",
  "bg-cobalt text-cloud",
];

/** An editorial ledger of exhibitor benefits — deliberately not another card grid. */
export default function WhyExhibit() {
  return (
    <section id="why-exhibit" aria-labelledby="why-exhibit-title" className="relative bg-paper py-24 sm:py-32">
      <div className="shell">
        <SectionHeader
          id="why-exhibit-title"
          index="06"
          label="Why exhibit"
          title={whyExhibit.title}
          layout="split"
          eyebrowClassName="text-stone"
          intro={<p className="text-stone">{whyExhibit.intro}</p>}
        />

        <ol className="mt-16 border-t border-ink/15 sm:mt-20">
          {whyExhibit.items.map((item, i) => {
            const Icon = icons[i];
            return (
              <li
                key={item.title}
                data-reveal="row"
                style={{ "--i": i } as React.CSSProperties}
                className="group relative border-b border-ink/15"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-y-2 -inset-x-3 origin-left scale-x-0 rounded-2xl bg-cloud transition-transform duration-700 ease-out-expo group-hover:scale-x-100 sm:-inset-x-5"
                />
                <div className="relative grid gap-5 py-8 md:grid-cols-12 md:items-center md:gap-8 md:py-10">
                  <div className="flex items-center gap-5 md:col-span-5">
                    <span className="w-7 flex-none font-mono text-xs text-stone" aria-hidden="true">
                      0{i + 1}
                    </span>
                    <span
                      className={`grid size-12 flex-none place-items-center rounded-xl rounded-br-[1.5rem] transition-[border-radius,transform] duration-700 ease-out-expo group-hover:-rotate-6 group-hover:rounded-br-xl group-hover:rounded-tl-[1.5rem] ${tileTones[i]}`}
                    >
                      <Icon className="size-5" strokeWidth={1.7} strokeLinecap="square" strokeLinejoin="miter" aria-hidden="true" />
                    </span>
                    <h3 className="text-[clamp(1.375rem,2.1vw,1.875rem)] font-semibold leading-[1.1] tracking-[-0.035em] transition-colors duration-500 group-hover:text-violet">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-stone md:col-span-6 md:col-start-7 md:text-[1.0625rem]">{item.body}</p>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-12 flex flex-col gap-6 rounded-[1.5rem] bg-paper-2/70 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <p data-reveal="" className="max-w-3xl text-sm leading-relaxed text-stone">
            <span className="mr-2 font-mono text-xs uppercase tracking-[0.12em] text-ink">Please note</span>
            {whyExhibit.note}
          </p>
          <div data-reveal="" style={{ "--i": 1 } as React.CSSProperties} className="flex-none">
            <RegisterButton kind="exhibitor" className="btn btn-violet">
              {cta.exhibitor}
            </RegisterButton>
          </div>
        </div>
      </div>
    </section>
  );
}
