export const NAV_ITEMS = [
  { key: "home", href: "/" },
  { key: "about", href: "/about" },
  { key: "licenses", href: "/licenses" },
  { key: "vehicles", href: "/vehicles" },
  { key: "pricing", href: "/pricing" },
  { key: "quiz", href: "/quiz" },
  { key: "readOnline", href: "/read-online" },
  { key: "classroom", href: "/classroom" },
  { key: "gallery", href: "/gallery" },
  { key: "reviews", href: "/reviews" },
  { key: "blogs", href: "/blogs" },
  { key: "contact", href: "/contact" },
] as const;

export const NAV_MORE_KEYS = ["readOnline", "classroom", "gallery", "reviews", "blogs", "contact"] as const;

export const FOOTER_LINKS = [
  { key: "home", href: "/" },
  { key: "about", href: "/about" },
  { key: "courses", href: "/licenses" },
  { key: "enrollNow", href: "/booking" },
  { key: "contact", href: "/contact" },
  { key: "blogs", href: "/blogs" },
  { key: "privacy", href: "/privacy" },
  { key: "terms", href: "/terms" },
  { key: "refund", href: "/refund" },
] as const;

export const LANGUAGE_LABELS: Record<string, string> = {
  en: "English",
  am: "አማርኛ",
  om: "Afaan Oromoo",
  ti: "ትግርኛ",
};

export const ETHIOPIC_LOCALES = new Set(["am", "ti"]);

export const QUIZ_STORAGE_KEY = "mmdriving-quiz-results";
export const LANG_STORAGE_KEY = "mmdriving-locale";
export const INTRO_STORAGE_KEY = "mmdriving-intro-seen";

export const SCHOOL_COORDS = {
  lat: 8.54,
  lng: 39.27,
  label: "MM Driving School — Adama",
} as const;
