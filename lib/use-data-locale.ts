"use client";

import { useLocale } from "next-intl";
import {
  pick,
  pickList,
  type DataLocale,
  type Localized,
  type LocalizedList,
} from "@/lib/i18n-data";

/**
 * Client helper for the per-locale fields stored in `data/*`.
 * Falls back to English when a translation is missing.
 */
export function useDataLocale() {
  const locale = useLocale() as DataLocale;
  return {
    locale,
    t: (value: Localized) => pick(value, locale),
    tl: (value: LocalizedList) => pickList(value, locale),
  };
}
