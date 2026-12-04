import type { Localized } from "@/lib/i18n-data";

/**
 * Driver's Qualification Certification License Proclamation No. 1074/2018 (Ethiopia).
 * TODO-VERIFY: exact rules (minimum age, education, temporary/permanent validity, upgrade prerequisites)
 * should be confirmed against the official proclamation and current school practice.
 */

export type LicenseCategoryId =
  | "motorcycle"
  | "automobile"
  | "taxi-1"
  | "taxi-2"
  | "public-1"
  | "public-2"
  | "dry-cargo-1"
  | "dry-cargo-2"
  | "dry-cargo-3"
  | "liquid-cargo-1"
  | "liquid-cargo-2";

export type LicenseCategory = {
  id: LicenseCategoryId;
  name: Localized;
  shortName: Localized;
  /** Description of vehicles this category covers (translated). */
  vehicleDescription: Localized;
  /** Price range in ETB, display-only guidance from school policy. */
  priceRangeBirr: { min: number; max: number };
  /** Typical duration label (translated). */
  duration: Localized | null;
  /** License IDs this category can upgrade to (from data). */
  upgradeTargets: LicenseCategoryId[];
  /** Optional note keys handled in UI. */
  todoVerify?: boolean;
};

export const LICENSE_GENERAL_RULES = {
  bullets: {
    en: [
      "Higher categories generally require prior driving experience and additional theory and practical training.",
      "Minimum age is typically 18 and at least fourth grade education for motorcycle and automobile (TODO-VERIFY).",
      "Temporary licenses are commonly valid for 2 years and permanent licenses for 4 years (TODO-VERIFY).",
    ],
    am: [
      "TODO-VERIFY: ከፍተኛ ምድቦች ብዙውን ጊዜ ቀድሞ የመንዳት ልምድ እና ተጨማሪ ቲዎሪና ተግባራዊ ስልጠና ይፈልጋሉ።",
      "TODO-VERIFY: ለሞተር ሳይክልና አውቶሞቢል ዝቅተኛ ዕድሜ በተለምዶ 18 እና ቢያንስ የአራተኛ ክፍል ትምህርት ያስፈልጋል።",
      "TODO-VERIFY: ጊዜያዊ ፍቃዶች ብዙውን ጊዜ ለ2 ዓመት፣ ቋሚ ፍቃዶች ለ4 ዓመት ይቆያሉ።",
    ],
    om: [
      "TODO-VERIFY: Kutaan ol aanaan muuxannoo konkolaachisuu duraa fi leenjiin dabalataa gaafatu.",
      "TODO-VERIFY: Umuriin gadi aanaa motooraafi konkolaataa waggaa 18 fi barnoota kutaa 4 yoo xiqqaate.",
      "TODO-VERIFY: Hayyamni yeroo muraasa waggaa 2, hayyamni dhaabbataa waggaa 4 turaa.",
    ],
    ti: [
      "TODO-VERIFY: ናይ ላዕሊ ምድባት ቅድሚ ሕጂ ናይ መሕደር ተመኩሮን ተወሳኺ ትምህርትን የድልዮም።",
      "TODO-VERIFY: ንሞተር ሳይክልን ኣውቶሞቢልን ዝተሓተ ዕድመ 18 ዓመትን እንተወሓደ ትምህርቲ 4ተ ክፍሊን የድሊ።",
      "TODO-VERIFY: ግዝያዊ ፍቓድ 2 ዓመት፣ ቋሚ ፍቓድ 4 ዓመት ይኸውን።",
    ],
  },
} as const;

export const licenseCategories: LicenseCategory[] = [
  {
    id: "motorcycle",
    name: { en: "Motorcycle", am: "ሞተር ሳይክል", om: "Mootoor saayikil", ti: "ሞተር ሳይክል" },
    shortName: { en: "Motorcycle", am: "ሞተር", om: "Mootoora", ti: "ሞተር" },
    vehicleDescription: {
      en: "Two- and three-wheeled motorized bikes.",
      am: "ባለሁለት እና ባለሶስት ጎማ የሞተር ብስክሌቶች።",
      om: "Baaskiiloota mootoraa giraa lamaafi sadii.",
      ti: "ክልተን ሰለስተን ጎማ ዘለዎም ሞተር ብስክሌት።",
    },
    priceRangeBirr: { min: 20000, max: 25000 },
    duration: null,
    upgradeTargets: ["automobile", "taxi-1", "taxi-2"],
    todoVerify: true,
  },
  {
    id: "automobile",
    name: { en: "Automobile", am: "አውቶሞቢል", om: "Otoomoobil", ti: "ኣውቶሞቢል" },
    shortName: { en: "Automobile", am: "አውቶሞቢል", om: "Otoomoobil", ti: "ኣውቶሞቢል" },
    vehicleDescription: {
      en: "Standard passenger cars and light vehicles.",
      am: "መደበኛ የተሳፋሪ መኪኖች እና ቀላል ተሽከርካሪዎች።",
      om: "Konkolaataa imaltootaa idilee fi meeshaalee salphoo.",
      ti: "መደበኛ መኪናታት ተሳፋሪን ቀሊል ተሽከርካሪታትን።",
    },
    priceRangeBirr: { min: 20000, max: 25000 },
    duration: null,
    upgradeTargets: ["taxi-1", "taxi-2", "public-1"],
    todoVerify: true,
  },
  {
    id: "taxi-1",
    name: { en: "Taxi 1", am: "ታክሲ 1", om: "Taaksii 1", ti: "ታክሲ 1" },
    shortName: { en: "Taxi 1", am: "ታክሲ 1", om: "Taaksii 1", ti: "ታክሲ 1" },
    vehicleDescription: {
      en: "Small passenger transport, tier 1 (per proclamation classification).",
      am: "ትንሽ የተሳፋሪ ማጓጓዣ፣ ደረጃ 1 (በአዋጅ ምደባ)።",
      om: "Geejjiba imaltootaa xiqqaa, sadarkaa 1.",
      ti: "ንእሽቶ ትራንስፖርት ተሳፋሪ፣ ደረጃ 1።",
    },
    priceRangeBirr: { min: 25000, max: 30000 },
    duration: null,
    upgradeTargets: ["taxi-2", "public-1"],
    todoVerify: true,
  },
  {
    id: "taxi-2",
    name: { en: "Taxi 2", am: "ታክሲ 2", om: "Taaksii 2", ti: "ታክሲ 2" },
    shortName: { en: "Taxi 2", am: "ታክሲ 2", om: "Taaksii 2", ti: "ታክሲ 2" },
    vehicleDescription: {
      en: "Small passenger transport, tier 2 (higher capacity tier).",
      am: "ትንሽ የተሳፋሪ ማጓጓዣ፣ ደረጃ 2 (ከፍተኛ አቅም)።",
      om: "Geejjiba imaltootaa xiqqaa, sadarkaa 2.",
      ti: "ንእሽቶ ትራንስፖርት ተሳፋሪ፣ ደረጃ 2።",
    },
    priceRangeBirr: { min: 25000, max: 30000 },
    duration: null,
    upgradeTargets: ["public-1", "public-2"],
    todoVerify: true,
  },
  {
    id: "public-1",
    name: { en: "Public Transport 1", am: "የህዝብ 1", om: "Geejjiba uummataa 1", ti: "ህዝባዊ ትራንስፖርት 1" },
    shortName: { en: "Public 1", am: "ህዝብ 1", om: "Uummataa 1", ti: "ህዝብ 1" },
    vehicleDescription: {
      en: "Buses up to 24 seats.",
      am: "እስከ 24 መቀመጫ ያላቸው አውቶቡሶች።",
      om: "Basiin teessoo hanga 24.",
      ti: "ክሳብ 24 መንበር ዘለዎም ኣውቶቡሳት።",
    },
    priceRangeBirr: { min: 25000, max: 30000 },
    duration: null,
    upgradeTargets: ["public-2"],
    todoVerify: true,
  },
  {
    id: "public-2",
    name: { en: "Public Transport 2", am: "የህዝብ 2", om: "Geejjiba uummataa 2", ti: "ህዝባዊ ትራንስፖርት 2" },
    shortName: { en: "Public 2", am: "ህዝብ 2", om: "Uummataa 2", ti: "ህዝብ 2" },
    vehicleDescription: {
      en: "Buses with more than 24 seats.",
      am: "ከ24 በላይ መቀመጫ ያላቸው አውቶቡሶች።",
      om: "Basiin teessoo 24 ol.",
      ti: "ካብ 24 ብልጫ መንበር ዘለዎም ኣውቶቡሳት።",
    },
    priceRangeBirr: { min: 25000, max: 30000 },
    duration: null,
    upgradeTargets: [],
    todoVerify: true,
  },
  {
    id: "dry-cargo-1",
    name: { en: "Dry Cargo 1", am: "ደረቅ ጭነት 1", om: "Fe'iinsa gogaa 1", ti: "ደረቕ ጭነት 1" },
    shortName: { en: "Dry Cargo 1", am: "ደረቅ 1", om: "Gogaa 1", ti: "ደረቕ 1" },
    vehicleDescription: {
      en: "Freight trucks, grade 1 (by load capacity class).",
      am: "የጭነት መኪኖች፣ ደረጃ 1 (በጭነት አቅም ምድብ)።",
      om: "Konkolaataa fe'aa, sadarkaa 1.",
      ti: "ዓረብታት ጭነት፣ ደረጃ 1።",
    },
    priceRangeBirr: { min: 30000, max: 35000 },
    duration: null,
    upgradeTargets: ["dry-cargo-2"],
    todoVerify: true,
  },
  {
    id: "dry-cargo-2",
    name: { en: "Dry Cargo 2", am: "ደረቅ ጭነት 2", om: "Fe'iinsa gogaa 2", ti: "ደረቕ ጭነት 2" },
    shortName: { en: "Dry Cargo 2", am: "ደረቅ 2", om: "Gogaa 2", ti: "ደረቕ 2" },
    vehicleDescription: {
      en: "Freight trucks, grade 2.",
      am: "የጭነት መኪኖች፣ ደረጃ 2።",
      om: "Konkolaataa fe'aa, sadarkaa 2.",
      ti: "ዓረብታት ጭነት፣ ደረጃ 2።",
    },
    priceRangeBirr: { min: 30000, max: 35000 },
    duration: null,
    upgradeTargets: ["dry-cargo-3"],
    todoVerify: true,
  },
  {
    id: "dry-cargo-3",
    name: { en: "Dry Cargo 3", am: "ደረቅ ጭነት 3", om: "Fe'iinsa gogaa 3", ti: "ደረቕ ጭነት 3" },
    shortName: { en: "Dry Cargo 3", am: "ደረቅ 3", om: "Gogaa 3", ti: "ደረቕ 3" },
    vehicleDescription: {
      en: "Freight trucks, grade 3 (highest dry cargo tier listed).",
      am: "የጭነት መኪኖች፣ ደረጃ 3።",
      om: "Konkolaataa fe'aa, sadarkaa 3.",
      ti: "ዓረብታት ጭነት፣ ደረጃ 3።",
    },
    priceRangeBirr: { min: 30000, max: 35000 },
    duration: null,
    upgradeTargets: [],
    todoVerify: true,
  },
  {
    id: "liquid-cargo-1",
    name: { en: "Liquid Cargo 1", am: "ፈሳሽ ጭነት 1", om: "Fe'iinsa dhangala'aa 1", ti: "ፈሳሲ ጭነት 1" },
    shortName: { en: "Liquid Cargo 1", am: "ፈሳሽ 1", om: "Dhangala'aa 1", ti: "ፈሳሲ 1" },
    vehicleDescription: {
      en: "Tankers, grade 1 (by capacity class).",
      am: "ታንከሮች፣ ደረጃ 1።",
      om: "Taankarii, sadarkaa 1.",
      ti: "ታንከር፣ ደረጃ 1።",
    },
    priceRangeBirr: { min: 30000, max: 35000 },
    duration: null,
    upgradeTargets: ["liquid-cargo-2"],
    todoVerify: true,
  },
  {
    id: "liquid-cargo-2",
    name: { en: "Liquid Cargo 2", am: "ፈሳሽ ጭነት 2", om: "Fe'iinsa dhangala'aa 2", ti: "ፈሳሲ ጭነት 2" },
    shortName: { en: "Liquid Cargo 2", am: "ፈሳሽ 2", om: "Dhangala'aa 2", ti: "ፈሳሲ 2" },
    vehicleDescription: {
      en: "Tankers, grade 2.",
      am: "ታንከሮች፣ ደረጃ 2።",
      om: "Taankarii, sadarkaa 2.",
      ti: "ታንከር፣ ደረጃ 2።",
    },
    priceRangeBirr: { min: 30000, max: 35000 },
    duration: null,
    upgradeTargets: [],
    todoVerify: true,
  },
];

export const licenseCategoriesById = new Map(
  licenseCategories.map((c) => [c.id, c])
);

// Backwards-compatible alias for older imports during transition
export const courses = licenseCategories;
export const licenses = licenseCategories;
