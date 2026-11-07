import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Accordion from "../ui/Accordion";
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
      <Link href="/#contact" className="text-link text-ink">
        {token}
      </Link>
      {answer.slice(at + token.length)}
    </>
  );
}

export default function Faqs() {
  const items = exhibitorFaqs.items.map((item) => ({ q: item.q, a: withContactLink(item.a) }));

  return (
    <section id="faqs" aria-labelledby="faqs-title" className="relative bg-cloud py-24 sm:py-32">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHeader id="faqs-title" index="08" label="FAQs" title={exhibitorFaqs.title} eyebrowClassName="text-stone" />
            <Link href="/#contact" data-reveal="" style={{ "--i": 2 } as React.CSSProperties} className="link-line mt-8 text-ink">
              Contact the organising team
              <ArrowRight className="link-icon size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="lg:col-span-8">
          <Accordion items={items} defaultOpen={0} />
        </div>
      </div>
    </section>
  );
}
