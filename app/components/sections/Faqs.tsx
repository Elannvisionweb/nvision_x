import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Accordion from "../ui/Accordion";
import PixelEdge from "../ui/PixelEdge";
import SectionHeader from "../ui/SectionHeader";
import { exhibitorFaqs } from "@/content/copy";

/** Turns the "Contact page" mention in an answer into a link to the Contact section. */
function withContactLink(answer: string): React.ReactNode {
  const token = "Contact page";
  const at = answer.indexOf(token);
  if (at === -1) return answer;
  return (
    <>
      {answer.slice(0, at)}
      <Link href="/#contact" className="text-link text-lime">
        {token}
      </Link>
      {answer.slice(at + token.length)}
    </>
  );
}

export default function Faqs() {
  const items = exhibitorFaqs.items.map((item) => ({ q: item.q, a: withContactLink(item.a) }));

  return (
    <section id="faqs" aria-labelledby="faqs-title" className="theme-iris grain relative bg-iris py-24 text-cloud [--grain:0.09] sm:py-32">
      <PixelEdge color="var(--color-iris)" seed={37} />
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHeader id="faqs-title" index="10" label="FAQs" title={exhibitorFaqs.title} eyebrowClassName="text-lime" />
            <Link href="/#contact" data-reveal="" style={{ "--i": 2 } as React.CSSProperties} className="link-line mt-8 text-cloud">
              Contact the organising team
              <ArrowRight className="link-icon size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="lg:col-span-8">
          <Accordion items={items} defaultOpen={0} tone="dark" />
        </div>
      </div>
    </section>
  );
}
