import type { Localized, LocalizedList } from "@/lib/i18n-data";

export type Transmission = "manual" | "automatic" | "motorbike" | "other";

export type Vehicle = {
  id: string;
  name: string;
  transmission: Transmission;
  courseSlug: string;
  engine: string;
  seats: number;
  description: Localized;
  tagline: Localized;
  images: string[];
  imageAlt: Localized;
  tags: LocalizedList;
};

/**
 * TODO-REVIEW: am / om / ti copy is machine-written and needs a native pass.
 * TODO: source brief did not include a real fleet list. These are the existing
 * demo vehicles, re-pointed at downloaded MM Driving School photos.
 */
export const vehicles: Vehicle[] = [
  {
    id: "toyota-corolla",
    name: "Toyota Corolla",
    transmission: "manual",
    courseSlug: "car-manual",
    engine: "1.6L",
    seats: 5,
    description: {
      en: "Balanced manual training car for everyday city driving and exam routes.",
      am: "ለዕለት ተዕለት የከተማ ጉዞ እና የፈተና መንገዶች የተመጣጠነ የማንዋል ስልጠና መኪና።",
      om: "Konkolaataa leenjii harkaan kan magaalaa fi daandii qormaataaf mijatu.",
      ti: "ሚዛናዊ መኪና ልምምድ ብኢድ ንመዓልታዊ ጉዕዞ ከተማን መንገዲ ፈተናን።",
    },
    tagline: {
      en: "The exam-day classic",
      am: "የፈተና ቀን ጥንታዊው ምርጫ",
      om: "Filannoo guyyaa qormaataa",
      ti: "ምርጫ መዓልቲ ፈተና",
    },
    images: ["/images/gallery/gallery-10.jpg"],
    imageAlt: {
      en: "White Toyota Corolla training car",
      am: "ነጭ ቶዮታ ኮሮላ የስልጠና መኪና",
      om: "Konkolaataa leenjii Toyota Corolla adii",
      ti: "ጻዕዳ ቶዮታ ኮሮላ መኪና ልምምድ",
    },
    tags: {
      en: ["city", "exam", "beginner"],
      am: ["ከተማ", "ፈተና", "ጀማሪ"],
      om: ["magaalaa", "qormaata", "jalqabaa"],
      ti: ["ከተማ", "ፈተና", "ጀማሪ"],
    },
  },
  {
    id: "hyundai-accent",
    name: "Hyundai Accent",
    transmission: "automatic",
    courseSlug: "car-auto",
    engine: "1.4L",
    seats: 5,
    description: {
      en: "Smooth automatic for learners who want to focus on road awareness first.",
      am: "በመንገድ ግንዛቤ ላይ መጀመሪያ ለማተኮር ለሚፈልጉ ለስላሳ አውቶማቲክ።",
      om: "Konkolaataa ofumaan salphaa xiyyeeffannaa karaa jalqabsiisuuf.",
      ti: "ቀሊል ኣውቶማቲክ ንፍልጠት መንገዲ ቅድሚ ዅሉ ንዝተኸተሉ።",
    },
    tagline: {
      en: "Effortless automatic",
      am: "ቀላል አውቶማቲክ",
      om: "Ofumaan salphaa",
      ti: "ቀሊል ኣውቶማቲክ",
    },
    images: ["/images/gallery/gallery-2.jpg"],
    imageAlt: {
      en: "Car during a driving lesson",
      am: "በስልጠና ጊዜ መኪና",
      om: "Konkolaataa yeroo leenjii",
      ti: "መኪና ኣብ እዋን ልምምድ",
    },
    tags: {
      en: ["automatic", "comfort"],
      am: ["አውቶማቲክ", "ምቾት"],
      om: ["ofumaan", "jajjabina"],
      ti: ["ኣውቶማቲክ", "ምቾት"],
    },
  },
  {
    id: "suzuki-swift",
    name: "Suzuki Swift",
    transmission: "manual",
    courseSlug: "car-manual",
    engine: "1.2L",
    seats: 5,
    description: {
      en: "Light and responsive — ideal for mastering clutch control.",
      am: "ቀላል እና ፈጣን ምላሽ — የክላች ቁጥጥርን ለመለማመድ ተስማሚ።",
      om: "Salphaa fi saffisaa — to'annoo kilaachii baruuf mijataa.",
      ti: "ቀሊልን ቅልጡፍን — ቁጽጽር ክላች ንምልማድ ዝሰማማዕ።",
    },
    tagline: {
      en: "Clutch confidence",
      am: "የክላች በራስ መተማመን",
      om: "Amantaa kilaachii",
      ti: "ትብዓት ክላች",
    },
    images: ["/images/gallery/gallery-12.jpg"],
    imageAlt: {
      en: "Learner vehicle on a training route",
      am: "በስልጠና መንገድ ላይ ያለ የተማሪ መኪና",
      om: "Konkolaataa barataa daandii leenjii irratti",
      ti: "መኪና ተምሃራይ ኣብ መንገዲ ልምምድ",
    },
    tags: {
      en: ["manual", "agile"],
      am: ["ማንዋል", "ቀልጣፋ"],
      om: ["harkaan", "saffisaa"],
      ti: ["ብኢድ", "ቅልጡፍ"],
    },
  },
  {
    id: "honda-cb",
    name: "Honda CB150",
    transmission: "motorbike",
    courseSlug: "bike",
    engine: "150cc",
    seats: 2,
    description: {
      en: "Stable learner bike for urban riding and road-sign awareness.",
      am: "ለከተማ ጉዞ እና የመንገድ ምልክት ግንዛቤ የተረጋጋ የተማሪ ሞተር ብስክሌት።",
      om: "Mootoora barataa kan magaalaa fi mallattoo karaa barsiisu.",
      ti: "ርጉእ ሞተር ብስክለት ተምሃራይ ንከተማን ፍልጠት ምልክት መንገድን።",
    },
    tagline: {
      en: "Two-wheel mastery",
      am: "የሁለት ጎማ ክህሎት",
      om: "Ogummaa gommaa lamaa",
      ti: "ክእለት ክልተ ጎማ",
    },
    images: ["/images/gallery/gallery-11.jpg"],
    imageAlt: {
      en: "Sport motorbike used for rider training",
      am: "ለአሽከርካሪ ስልጠና የሚያገለግል ሞተር ብስክሌት",
      om: "Mootoora leenjii qondaalaa",
      ti: "ሞተር ብስክለት ንልምምድ ተወላዲ",
    },
    tags: {
      en: ["bike", "urban"],
      am: ["ሞተር", "ከተማ"],
      om: ["mootoora", "magaalaa"],
      ti: ["ሞተር", "ከተማ"],
    },
  },
  {
    id: "yamaha-nmax",
    name: "Yamaha NMAX",
    transmission: "other",
    courseSlug: "scooter",
    engine: "155cc",
    seats: 2,
    description: {
      en: "Automatic scooter training for confident short-trip commuting.",
      am: "ለበራስ መተማመን አጭር ጉዞ የአውቶማቲክ ስኩተር ስልጠና።",
      om: "Leenjii iskuutarii ofumaan imala gabaabaaf.",
      ti: "ልምምድ ስኩተር ኣውቶማቲክ ንሓጺር ጉዕዞ።",
    },
    tagline: {
      en: "City scooter ready",
      am: "ለከተማ ዝግጁ ስኩተር",
      om: "Iskuutarii magaalaaf qophaa'e",
      ti: "ስኩተር ንከተማ ዝተዳለወ",
    },
    images: ["/images/gallery/gallery-11.jpg"],
    imageAlt: {
      en: "Scooter training placeholder photo",
      am: "የስኩተር ስልጠና ጊዜያዊ ፎቶ",
      om: "Suuraa yeroof jiraatu leenjii iskuutarii",
      ti: "ግዜያዊ ፎቶ ልምምድ ስኩተር",
    },
    tags: {
      en: ["scooter", "commute"],
      am: ["ስኩተር", "ጉዞ"],
      om: ["iskuutarii", "imala"],
      ti: ["ስኩተር", "ጉዕዞ"],
    },
  },
  {
    id: "isuzu-nqr",
    name: "Isuzu NQR",
    transmission: "manual",
    courseSlug: "car-manual",
    engine: "5.2L Diesel",
    seats: 3,
    description: {
      en: "Larger vehicle practice for drivers who want extra confidence.",
      am: "ተጨማሪ በራስ መተማመን ለሚፈልጉ አሽከርካሪዎች የትልቅ ተሽከርካሪ ልምምድ።",
      om: "Leenjii konkolaataa guddaa qondaaltoota amantaa dabalataa barbaadaniif.",
      ti: "ልምምድ ዓቢ መኪና ንመራሕቲ ተወሳኺ ትብዓት ዝደልዩ።",
    },
    tagline: {
      en: "Big-vehicle practice",
      am: "የትልቅ ተሽከርካሪ ልምምድ",
      om: "Leenjii konkolaataa guddaa",
      ti: "ልምምድ ዓቢ መኪና",
    },
    images: ["/images/gallery/gallery-12.jpg"],
    imageAlt: {
      en: "Learner van on a training route",
      am: "በስልጠና መንገድ ላይ ያለ የተማሪ ቫን",
      om: "Konkolaataa barataa daandii leenjii irratti",
      ti: "ቫን ተምሃራይ ኣብ መንገዲ ልምምድ",
    },
    tags: {
      en: ["van", "extra practice"],
      am: ["ቫን", "ተጨማሪ ልምምድ"],
      om: ["vaanii", "leenjii dabalataa"],
      ti: ["ቫን", "ተወሳኺ ልምምድ"],
    },
  },
];
