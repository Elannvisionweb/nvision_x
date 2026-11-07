/**
 * Legal pages for nVisionX ’27.
 *
 * The previous edition’s (’26) Terms and Privacy text referred to last year’s
 * passes, prices, partners and platforms, so it has been withdrawn. Paste the
 * approved ’27 text below as sections, set `status: "approved"` and add the
 * `lastUpdated` date. While a page is a draft it is not indexed by search engines.
 */

export type LegalSection = {
  heading: string;
  /** Each string is a paragraph. */
  paragraphs: string[];
};

export type LegalDocument = {
  title: string;
  /** Lower-case name used in sentences, e.g. "privacy policy". */
  noun: string;
  status: "draft" | "approved";
  lastUpdated: string | null;
  summary: string;
  sections: LegalSection[];
};

export const legal: Record<"terms" | "privacy", LegalDocument> = {
  terms: {
    title: "Terms & Conditions",
    noun: "terms and conditions",
    status: "draft",
    lastUpdated: null,
    summary: "Terms and conditions for registering for and attending nVisionX ’27.",
    sections: [],
  },
  privacy: {
    title: "Privacy Policy",
    noun: "privacy policy",
    status: "draft",
    lastUpdated: null,
    summary: "How nVisionX ’27 handles personal information shared through this website.",
    sections: [],
  },
};
