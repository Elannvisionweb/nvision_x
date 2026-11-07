/**
 * Photography slots used on the site.
 *
 * The two photographs below were found in the project folder but have NOT
 * been confirmed as approved nVisionX media, and their subject/location has
 * not been verified. Until `approved` is set to true (and accurate `alt` text
 * is written), the site shows designed placeholder art instead.
 *
 * To use a different photo: drop it in /public and update `src`, `width`,
 * `height` and `alt`. To remove one entirely: leave `approved: false`.
 */

export type MediaSlot = {
  src: string;
  width: number;
  height: number;
  /** Describe what is actually in the photo once it has been verified. */
  alt: string;
  approved: boolean;
};

export const media = {
  /** Shown in the "About IIT Hyderabad" card. File: public/tp-mid.jpg (aerial view). */
  campus: {
    src: "/tp-mid.jpg",
    width: 960,
    height: 640,
    alt: "",
    approved: false,
  },
  /** Wide band after "Why Attend". File: public/tp-ends.jpg (audience in a hall). */
  atmosphere: {
    src: "/tp-ends.jpg",
    width: 1280,
    height: 853,
    alt: "",
    approved: false,
  },
} satisfies Record<string, MediaSlot>;

export const isMediaReady = (slot: MediaSlot) => slot.approved && slot.alt.trim().length > 0;
