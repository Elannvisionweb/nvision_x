/**
 * nVisionX '27 — site configuration.
 *
 * Everything that is still awaiting official confirmation lives here so the
 * organising team can update it in one place. Anything left empty renders as
 * a clearly marked placeholder on the website (see `placeholders`).
 *
 * Source of truth: "nVisionX '27 Website Content — Final Tone" document.
 */

export const site = {
  name: "nVisionX ’27",
  brand: "nVisionX",
  edition: "’27",
  summit: "Annual Tech Summit",
  theme: "Sustainability and Impacts of AI",
  organiser: "Elan & nVision",
  institution: "Indian Institute of Technology Hyderabad",
  institutionShort: "IIT Hyderabad",
  description:
    "nVisionX ’27 — the Annual Tech Summit on Sustainability and Impacts of AI, organised by Elan & nVision at the Indian Institute of Technology Hyderabad.",
  /** Official event date. Leave `null` until it is officially finalised. */
  eventDate: "9 January 2027" as string | null,
  links: {
    elan: "https://elannvision.org",
    iith: "https://www.iith.ac.in",
  },
} as const;

export const sections = {
  /** Set to `true` to show the "Flow of the Day" schedule section once timings are ready. */
  showSchedule: false,
} as const;

/** Visible placeholder labels for information that is not yet confirmed. */
export const placeholders = {
  eventDate: "[Event Date]",
  time: "[Time]",
  contactPersons: "[Add contact names and phone numbers]",
  email: "[Add official nVisionX email]",
  social: "[Add official links]",
  delegateLink: "[Add delegate registration link]",
  delegateName: "[Delegate Name]",
  photo: "[Approved event photograph]",
} as const;

/**
 * Structured data (schema.org Event) for search engines. Nothing is emitted
 * until `startDate` is set — never publish guessed dates.
 */
export const eventSchema = {
  /** ISO 8601 date or date-time with offset (e.g. "2027-01-09" or "2027-01-09T09:00:00+05:30"). */
  startDate: "2027-01-09" as string | null,
  endDate: null as string | null,
  locationName: "Indian Institute of Technology Hyderabad",
  addressRegion: "Telangana",
  addressCountry: "IN",
};

export type RegistrationLink = {
  label: string;
  description?: string;
  href: string;
};

export const registration = {
  /**
   * Approved Summit Delegate registration URL (external form or ticketing page).
   * Used as a fallback when `delegateLinks` is empty.
   */
  delegateUrl: "",
  /** Approved Unstop registration links shown in the Summit Delegate dialog. */
  delegateLinks: [
    {
      label: "nVisionX ’27 Tech Summit",
      description: "Main summit registration",
      href: "https://unstop.com/p/nvisionx-27-tech-summit-elan-nvision-2027-elan-nvision-1870291",
    },
    {
      label: "Greenko Sustainability Challenge",
      description: "Competition registration",
      href: "https://unstop.com/p/nvisionx27-greenko-sustainability-challenge-elan-nvision-2027-iit-hyderabad-1870228",
    },
    {
      label: "Case Study",
      description: "Competition registration",
      href: "https://unstop.com/p/nvisionx27-case-study-elan-nvision-2027-elan-nvision-1870224",
    },
    {
      label: "Poster Presentation",
      description: "Competition registration",
      href: "https://unstop.com/p/nvisionx27-poster-presentation-elan-nvision-2027-elan-nvision-1870230",
    },
  ] as RegistrationLink[],
} as const;

export type ContactPerson = { name: string; role?: string; phone: string };
export type SocialLink = { label: string; href: string };

export const contact = {
  /** Add confirmed contact persons, e.g. { name: "…", phone: "+91 …" }. */
  persons: [
    { name: "Akhil", phone: "+91 97049 60508" },
  ] as ContactPerson[],
  /** Official nVisionX email address. */
  email: "elan.nvision.events@sa.iith.ac.in",
  /** Official social media links, e.g. { label: "Instagram", href: "https://…" }. */
  social: [
    { label: "Instagram", href: "https://www.instagram.com/nvisionx_iith/" },
  ] as SocialLink[],
};

export type NavItem = { label: string; href: string; id: string };

/** Primary navigation — order and labels follow the content document. */
export const nav: NavItem[] = [
  { label: "Home", href: "/#top", id: "top" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Competitions", href: "/#competitions", id: "competitions" },
  { label: "Tech Expo", href: "/#tech-expo", id: "tech-expo" },
  { label: "Why Exhibit", href: "/#why-exhibit", id: "why-exhibit" },
  { label: "Previous Sponsors", href: "/#previous-sponsors", id: "previous-sponsors" },
  { label: "FAQs", href: "/#faqs", id: "faqs" },
  { label: "Contact", href: "/#contact", id: "contact" },
];

export const cta = {
  delegate: "Register as Summit Delegate",
  exhibitor: "Register as an Exhibitor",
  explore: "Explore the Summit",
  competitions: "View Competitions",
} as const;
