import type { Localized, LocalizedList } from "@/lib/i18n-data";

export type PricingCategory = "car-manual" | "car-auto" | "bike" | "scooter";

export type PricingPackage = {
  id: string;
  category: PricingCategory;
  name: Localized;
  price: number | null;
  duration: Localized | null;
  features: LocalizedList;
  todoPrice?: boolean;
  todoDuration?: boolean;
};

/**
 * TODO-REVIEW: am / om / ti copy is machine-written and needs a native pass.
 * TODO: only the Car (Manual) price and duration were supplied.
 */
export const pricingPackages: PricingPackage[] = [
  {
    id: "car-manual",
    category: "car-manual",
    name: { en: "Car (Manual)", am: "መኪና (ማንዋል)", om: "Konkolaataa (harkaan)", ti: "መኪና (ብኢድ)" },
    price: 18000,
    duration: { en: "5 days", am: "5 ቀናት", om: "Guyyaa 5", ti: "5 መዓልቲ" },
    features: {
      en: ["Practical lessons", "Theory support", "Exam preparation"],
      am: ["የተግባር ትምህርት", "የቲዎሪ ድጋፍ", "የፈተና ዝግጅት"],
      om: ["Barnoota hojii", "Deeggarsa theerii", "Qophii qormaataa"],
      ti: ["ተግባራዊ ትምህርቲ", "ደገፍ ቲዎሪ", "ዝግጅት ፈተና"],
    },
  },
  {
    id: "car-auto",
    category: "car-auto",
    name: { en: "Car (Auto)", am: "መኪና (አውቶማቲክ)", om: "Konkolaataa (ofumaan)", ti: "መኪና (ኣውቶማቲክ)" },
    price: null,
    duration: null,
    features: {
      en: ["Practical lessons", "Theory support", "Exam preparation"],
      am: ["የተግባር ትምህርት", "የቲዎሪ ድጋፍ", "የፈተና ዝግጅት"],
      om: ["Barnoota hojii", "Deeggarsa theerii", "Qophii qormaataa"],
      ti: ["ተግባራዊ ትምህርቲ", "ደገፍ ቲዎሪ", "ዝግጅት ፈተና"],
    },
    todoPrice: true,
    todoDuration: true,
  },
  {
    id: "bike",
    category: "bike",
    name: { en: "Bike", am: "ሞተር ብስክሌት", om: "Mootoora", ti: "ሞተር ብስክለት" },
    price: null,
    duration: null,
    features: {
      en: ["Practical lessons", "Safety briefing", "Exam preparation"],
      am: ["የተግባር ትምህርት", "የደህንነት ማብራሪያ", "የፈተና ዝግጅት"],
      om: ["Barnoota hojii", "Ibsa nageenyaa", "Qophii qormaataa"],
      ti: ["ተግባራዊ ትምህርቲ", "መምርሒ ድሕንነት", "ዝግጅት ፈተና"],
    },
    todoPrice: true,
    todoDuration: true,
  },
  {
    id: "scooter",
    category: "scooter",
    name: { en: "Scooter", am: "ስኩተር", om: "Iskuutarii", ti: "ስኩተር" },
    price: null,
    duration: null,
    features: {
      en: ["Practical lessons", "Safety briefing", "Exam preparation"],
      am: ["የተግባር ትምህርት", "የደህንነት ማብራሪያ", "የፈተና ዝግጅት"],
      om: ["Barnoota hojii", "Ibsa nageenyaa", "Qophii qormaataa"],
      ti: ["ተግባራዊ ትምህርቲ", "መምርሒ ድሕንነት", "ዝግጅት ፈተና"],
    },
    todoPrice: true,
    todoDuration: true,
  },
];
