const INTL_LOCALE: Record<string, string> = {
  en: "en-ET",
  am: "am-ET",
  om: "om-ET",
  ti: "ti-ET",
};

const CURRENCY_LABEL: Record<string, string> = {
  en: "Birr",
  am: "ብር",
  om: "Birr",
  ti: "ብር",
};

function resolveLocale(locale: string): string {
  return INTL_LOCALE[locale] ?? "en-ET";
}

/** The single Intl-backed number formatter used across the site. */
export function formatNumber(value: number, locale: string = "en"): string {
  try {
    return new Intl.NumberFormat(resolveLocale(locale)).format(value);
  } catch {
    return String(value);
  }
}

/** Prices are always rendered through Intl.NumberFormat, then the locale label. */
export function formatPrice(amount: number, locale: string = "en"): string {
  const label = CURRENCY_LABEL[locale] ?? CURRENCY_LABEL.en;
  return `${label} ${formatNumber(amount, locale)}`;
}

/** Backwards-compatible alias. */
export function formatBirr(amount: number, locale: string = "en"): string {
  return formatPrice(amount, locale);
}

export function formatDate(date: Date | string, locale: string = "en"): string {
  const d = typeof date === "string" ? new Date(date) : date;
  if (Number.isNaN(d.getTime())) return "";
  try {
    return new Intl.DateTimeFormat(resolveLocale(locale), {
      year: "numeric",
      month: "short",
      day: "numeric",
    }).format(d);
  } catch {
    return d.toLocaleDateString();
  }
}
