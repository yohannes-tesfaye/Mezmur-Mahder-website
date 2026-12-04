import type { Localized } from "@/lib/i18n-data";

export type Review = {
  id: string;
  name: string;
  rating: number;
  text: Localized;
  role?: Localized;
};

/**
 * TODO: testimonials were not supplied in the source brief.
 * The reviews section is hidden until real student reviews exist.
 */
export const reviews: Review[] = [];
