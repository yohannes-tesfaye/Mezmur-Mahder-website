import { getRequestConfig } from "next-intl/server";
import { routing } from "./routing";
import en from "../messages/en.json";
import { siteConfig } from "../lib/site-config";

const isDev = process.env.NODE_ENV !== "production";

type Messages = { [key: string]: string | Messages };

function injectSchool(value: unknown): unknown {
  if (typeof value === "string") return value.replaceAll("{school}", siteConfig.name);
  if (Array.isArray(value)) return value.map(injectSchool);
  if (value && typeof value === "object") {
    const out: Messages = {};
    for (const [k, v] of Object.entries(value as Messages)) out[k] = injectSchool(v) as Messages[string];
    return out;
  }
  return value;
}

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

  const merged = locale === "en" ? (en as Messages) : deepMerge(en as Messages, localMessages as Messages);

  return {
    locale,
    messages: injectSchool(merged) as Messages,
    getMessageFallback({ namespace, key }) {
      return [namespace, key].filter(Boolean).join(".");
    },
    onError(error) {
      if (isDev) console.error("[i18n]", error);
    },
  };
});
