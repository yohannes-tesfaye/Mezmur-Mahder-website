import type { Localized } from "@/lib/i18n-data";

export type Instructor = {
  id: string;
  name: string;
  role: Localized;
  years: number;
  licenses: Localized;
  photo: string;
  lead?: boolean;
};

/**
 * TODO: instructor names, photos and bios were not supplied in the source brief.
 * The team section is hidden until real data exists instead of inventing people.
 */
export const instructors: Instructor[] = [];
