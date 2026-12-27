import { ArrowUpRight, AtSign, Share2, UsersRound } from "lucide-react";
import ModuleX from "../brand/ModuleX";
import RegisterButton from "../registration/RegisterButton";
import PixelEdge from "../ui/PixelEdge";
import Placeholder from "../ui/Placeholder";
import SectionHeader from "../ui/SectionHeader";
import { contactCopy, delegate } from "@/content/copy";
import { contact, cta, placeholders, sections } from "@/content/site";

export default function Contact() {
  const blocks = [
    {
      icon: UsersRound,
      label: "Contact persons",
      content:
        contact.persons.length > 0 ? (
          <ul className="grid gap-4">
            {contact.persons.map((person) => (
              <li key={person.phone}>
                <p className="font-semibold">{person.name}</p>
                {person.role ? <p className="text-sm text-cloud/70">{person.role}</p> : null}
                <a href={`tel:${person.phone.replace(/\s/g, "")}`} className="text-link text-sm text-cloud/85">
                  {person.phone}
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <Placeholder tone="lime" wrap>
            {placeholders.contactPersons}
          </Placeholder>
        ),
    },
    {
      icon: AtSign,
      label: "Email",
      content: contact.email ? (
        <a href={`mailto:${contact.email}`} className="text-link break-all text-lg font-semibold">
          {contact.email}
        </a>
      ) : (
        <Placeholder tone="lime" wrap>
          {placeholders.email}
        </Placeholder>
      ),
    },
    {
      icon: Share2,
      label: "Social media",
      content:
        contact.social.length > 0 ? (
          <ul className="flex flex-wrap gap-2">
            {contact.social.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-cloud/25 px-4 text-sm transition-colors hover:border-lime hover:text-lime"
                >
                  {link.label}
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <Placeholder tone="lime" wrap>
            {placeholders.social}
          </Placeholder>
        ),
    },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="theme-dark grain relative bg-ink pb-20 pt-24 text-cloud sm:pt-32">
      <PixelEdge color="var(--color-ink)" seed={41} />
      <div className="shell">
        <SectionHeader
          id="contact-title"
          index={sections.showSchedule ? "12" : "11"}
          label="Get in touch"
          title={contactCopy.title}
          layout="split"
          eyebrowClassName="text-cloud/70"
          intro={<p className="text-cloud/80">{contactCopy.body}</p>}
        />

        {/* One contact sheet rather than three separate cards. */}
        <dl
          data-reveal=""
          className="mt-14 grid divide-y divide-cloud/12 rounded-[1.75rem] bg-ink-2 ring-1 ring-cloud/12 md:grid-cols-3 md:divide-x md:divide-y-0"
        >
          {blocks.map((block) => (
            <div key={block.label} className="flex min-h-[11rem] flex-col p-6 sm:p-8">
              <dt className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] text-cloud/70">
                <block.icon className="size-4 text-lime" strokeWidth={1.8} strokeLinecap="square" strokeLinejoin="miter" aria-hidden="true" />
                {block.label}
              </dt>
              <dd className="mt-auto pt-10">{block.content}</dd>
            </div>
          ))}
        </dl>

        {/* Closing call to action — the X from the hero, assembled once more. */}
        <div
          data-reveal="scale"
          className="theme-lime relative mt-24 grid overflow-hidden rounded-[2rem] bg-lime text-ink sm:mt-32 sm:rounded-[2.5rem] lg:grid-cols-12"
        >
          <div className="relative z-10 p-7 sm:p-12 lg:col-span-7 lg:p-16">
            <p className="eyebrow">nVisionX ’27 · {delegate.ctaEyebrow}</p>
            <p className="mt-14 max-w-[17ch] text-[clamp(2rem,4.6vw,4.25rem)] font-semibold leading-[0.98] tracking-[-0.05em] sm:mt-20">
              {delegate.ctaText}
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <RegisterButton kind="delegate" className="btn btn-ink btn-lg">
                {cta.delegate}
              </RegisterButton>
              <RegisterButton kind="exhibitor" className="btn btn-blue btn-lg">
                {cta.exhibitor}
              </RegisterButton>
            </div>
          </div>
          <div className="relative flex items-center justify-center px-7 pb-10 lg:col-span-5 lg:px-0 lg:pb-0 lg:pr-12">
            <ModuleX
              className="w-full max-w-[18rem] text-ink sm:max-w-sm lg:max-w-none"
              palette={["var(--color-ink)", "var(--color-violet)", "var(--color-blue)", "var(--color-cobalt)", "var(--color-ink)"]}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
