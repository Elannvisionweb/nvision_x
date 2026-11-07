/**
 * Previous edition highlights (inaugural edition, nVisionX ’26).
 *
 * Add APPROVED event photographs to `photos` (place files in /public/highlights).
 * Until a category has photos, it shows an intentional placeholder tile.
 * When photos exist, the tile opens an accessible gallery dialog.
 */

export type HighlightPhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

export type Highlight = {
  id: string;
  title: string;
  body: string;
  tone: "violet" | "blue" | "lime";
  photos: HighlightPhoto[];
};

export const highlightItems: Highlight[] = [
  {
    id: "keynotes",
    title: "Keynotes and Panel Discussions",
    body: "Sessions featuring perspectives from academia, industry and government explored sustainability and emerging technologies.",
    tone: "violet",
    photos: [],
  },
  {
    id: "challenges",
    title: "Innovation Challenges",
    body: "The Design Challenge and Case Study formats encouraged participants to develop scalable, sustainability-driven approaches to real-world problems.",
    tone: "lime",
    photos: [],
  },
  {
    id: "research",
    title: "Research and Exhibitions",
    body: "Poster presentations and exhibitions brought forward ideas, research and next-generation solutions in sustainability and clean energy.",
    tone: "blue",
    photos: [],
  },
];

/** The official nVisionX ’26 summit booklet, already part of the project. */
export const previousBooklet = {
  href: "/summit-booklet.pdf",
  label: "nVisionX ’26 summit booklet",
  meta: "PDF · 4.8 MB",
};
