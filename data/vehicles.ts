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
 * Demo fleet: real site photos mapped per vehicle category. Replace with the
 * school's confirmed fleet photos when supplied.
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
    images: ["/images/vehicle/car-4.jpg"],
    imageAlt: {
      en: "Silver Toyota training car used for manual driving lessons",
      am: "ለማንዋል የመንዳት ትምህርት የሚያገለግል ብርሃን ቀለም የቶዮታ ስልጠና መኪና",
      om: "Konkolaataa leenjii Toyota halluu meetii barnoota konkolaachisummaa harkaaniif",
      ti: "ብሩር ሕብሪ ቶዮታ መኪና ልምምድ ንትምህርቲ ምዝዋር ብኢድ",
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
    images: ["/images/vehicle/car_EV1.jpg"],
    imageAlt: {
      en: "Compact automatic training car parked for a driving lesson",
      am: "ለመንዳት ትምህርት የተቆመ አነስተኛ አውቶማቲክ የስልጠና መኪና",
      om: "Konkolaataa leenjii ofumaan xiqqaa barnoota konkolaachisuuf dhaabate",
      ti: "ንትምህርቲ ምዝዋር ዝተደውበ ንእሽቶ ኣውቶማቲክ መኪና ልምምድ",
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
    images: ["/images/vehicle/car-2.jpg"],
    imageAlt: {
      en: "Blue Suzuki training car used for clutch and city driving practice",
      am: "ለክላች እና ለከተማ መንዳት ልምምድ የሚያገለግል ሰማያዊ ሱዙኪ ስልጠና መኪና",
      om: "Konkolaataa leenjii Suzuki cuquliisa shaakala kilaachii fi magaalaa",
      ti: "ሰማያዊ ሱዙኪ መኪና ልምምድ ንክላችን ምዝዋር ከተማን",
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
      en: "Training motorbike used for rider lessons",
      am: "ለአሽከርካሪ ስልጠና የሚያገለግል ሞተር ብስክሌት",
      om: "Mootoora leenjii barattoota mootooraaf",
      ti: "ሞተር ብስክለት ልምምድ ንትምህርቲ መንደቕቲ",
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
    images: ["/images/vehicle/car-3.jpg"],
    imageAlt: {
      en: "Training vehicle used for scooter-course practice sessions",
      am: "ለስኩተር ኮርስ ልምምድ የሚያገለግል የስልጠና ተሽከርካሪ",
      om: "Konkolaataa leenjii shaakala koorsii iskuutarii",
      ti: "መኪና ልምምድ ንክፍለ-ግዜ ልምምድ ኮርስ ስኩተር",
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
    images: ["/images/vehicle/gallery-12.jpg"],
    imageAlt: {
      en: "Training van used for larger-vehicle driving practice",
      am: "ለትልቅ ተሽከርካሪ የመንዳት ልምምድ የሚያገለግል የስልጠና ቫን",
      om: "Konkolaataa gargaaraa guddaa leenjii konkolaachisummaa",
      ti: "ቫን ልምምድ ንልምምድ ምዝዋር ዓበይቲ ተሽከርካሪታት",
    },
    tags: {
      en: ["van", "extra practice"],
      am: ["ቫን", "ተጨማሪ ልምምድ"],
      om: ["vaanii", "leenjii dabalataa"],
      ti: ["ቫን", "ተወሳኺ ልምምድ"],
    },
  },
];
