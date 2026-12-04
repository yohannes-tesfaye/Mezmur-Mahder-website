import { getRequestConfig } from "next-intl/server";
import { routing } from "./routing";
import en from "../messages/en.json";

const isDev = process.env.NODE_ENV !== "production";

type Messages = { [key: string]: string | Messages };

function deepMerge(base: Messages, override: Messages, path = ""): Messages {
  const result: Messages = { ...base };
  for (const [key, value] of Object.entries(override)) {
    const current = result[key];
    if (
      value &&
      typeof value === "object" &&
      current &&
      typeof current === "object"
    ) {
      result[key] = deepMerge(current, value as Messages, `${path}.${key}`);
    } else {
      result[key] = value;
    }
  }
  return result;
}

function warnMissing(base: Messages, override: Messages, locale: string, path = "") {
  for (const [key, value] of Object.entries(base)) {
    const full = path ? `${path}.${key}` : key;
    const translated = override[key];
    if (value && typeof value === "object") {
      if (!translated || typeof translated !== "object") {
        console.warn(`[i18n] ${locale}: missing namespace "${full}" — falling back to English.`);
      } else {
        warnMissing(value as Messages, translated as Messages, locale, full);
      }
    } else if (translated === undefined) {
      console.warn(`[i18n] ${locale}: missing key "${full}" — falling back to English.`);
    }
  }
}

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;
  if (!locale || !routing.locales.includes(locale as (typeof routing.locales)[number])) {
    locale = routing.defaultLocale;
  }

  const localMessages =
    locale === "en" ? en : ((await import(`../messages/${locale}.json`)).default as Messages);

  if (isDev && locale !== "en") {
    warnMissing(en as Messages, localMessages as Messages, locale);
  }

  return {
    locale,
    messages: locale === "en" ? en : deepMerge(en as Messages, localMessages as Messages),
    getMessageFallback({ namespace, key }) {
      return [namespace, key].filter(Boolean).join(".");
    },
    onError(error) {
      if (isDev) console.error("[i18n]", error);
    },
  };
});
