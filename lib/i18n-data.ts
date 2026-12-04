export const DATA_LOCALES = ["en", "am", "om", "ti"] as const;

export type DataLocale = (typeof DATA_LOCALES)[number];

export type Localized = Record<DataLocale, string>;

export type LocalizedList = Record<DataLocale, string[]>;

export function pick(value: Localized, locale: string): string {
  return value[(locale as DataLocale)] ?? value.en;
}

export function pickList(value: LocalizedList, locale: string): string[] {
  return value[(locale as DataLocale)] ?? value.en;
}

export function pickOptional(value: Localized | null | undefined, locale: string): string | null {
  if (!value) return null;
  return pick(value, locale);
}
