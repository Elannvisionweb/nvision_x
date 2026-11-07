/**
 * Previous sponsors & collaborators (inaugural edition, nVisionX ’26).
 *
 * Names and logos are taken from the "Our Sponsors" page of the official
 * nVisionX ’26 summit booklet (public/summit-booklet.pdf). Logo files were
 * extracted from that booklet without modification other than trimming.
 *
 * `url` is intentionally left empty: add each organisation's official website
 * once it has been verified/approved, and the logo tile becomes a link.
 *
 * Do NOT add current-year (’27) sponsors here until they are confirmed.
 */

export type Sponsor = {
  name: string;
  logo: string;
  width: number;
  height: number;
  url?: string;
  /** Visual weight in the logo wall. */
  featured?: boolean;
};

export const previousSponsors: Sponsor[] = [
  { name: "Sonoco", logo: "/sponsors/sonoco.png", width: 372, height: 389, featured: true },
  { name: "Greenko", logo: "/sponsors/greenko.png", width: 640, height: 193 },
  { name: "Deutsche Börse Group", logo: "/sponsors/deutsche-boerse.png", width: 640, height: 117 },
  { name: "TGGENCO", logo: "/sponsors/tggenco.png", width: 477, height: 476 },
  { name: "Re Sustainability", logo: "/sponsors/re-sustainability.png", width: 640, height: 489 },
  { name: "Hindustan Petroleum (HPCL)", logo: "/sponsors/hpcl.png", width: 502, height: 627 },
  { name: "Amara Raja", logo: "/sponsors/amara-raja.png", width: 237, height: 213 },
  { name: "NLC India", logo: "/sponsors/nlc-india.png", width: 180, height: 181 },
  { name: "GHMC", logo: "/sponsors/ghmc.png", width: 640, height: 369 },
];
