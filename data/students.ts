import type { Localized } from "@/lib/i18n-data";

export type Student = {
  id: string;
  firstName: string;
  license: Localized;
  note: Localized;
  photo: string;
  featured?: boolean;
};

/**
 * TODO: student names, profiles and photos were not supplied in the source brief.
 * The students section is hidden until real, consented profiles exist.
 */
export const students: Student[] = [];
