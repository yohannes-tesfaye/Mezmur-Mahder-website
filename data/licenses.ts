import type { Localized, LocalizedList } from "@/lib/i18n-data";

export type Course = {
  id: string;
  name: Localized;
  category: Localized;
  forWhom: Localized;
  vehicles: Localized;
  requirements: LocalizedList;
  duration: Localized | null;
  price: number | null;
  classLabel?: string;
  minAge: number | null;
  image: string;
  imageAlt: Localized;
  /** Source brief did not provide price/duration for this course. */
  todoPrice?: boolean;
  todoDuration?: boolean;
};

/**
 * TODO-REVIEW: am / om / ti copy is machine-written and needs a native pass.
 * TODO: prices and durations for Car (Auto), Bike and Scooter are not in the
 * source brief. They intentionally render "Contact us for price" and a
 * "contact us" note instead of a TODO marker.
 */
export const courses: Course[] = [
  {
    id: "car-manual",
    name: {
      en: "Car (Manual)",
      am: "መኪና (ማንዋል)",
      om: "Konkolaataa (harkaan)",
      ti: "መኪና (ብኢድ)",
    },
    category: { en: "Car", am: "መኪና", om: "Konkolaataa", ti: "መኪና" },
    forWhom: {
      en: "Learners who want full manual control for everyday driving.",
      am: "በዕለት ተዕለት ጉዞ ሙሉ የማንዋል ቁጥጥር ለሚፈልጉ ተማሪዎች።",
      om: "Barattoota konkolaachisuu harkaan guutummaatti baruuf fedhan.",
      ti: "ንመዓልታዊ ጉዕዞ ምሉእ ብኢድ ዝጥቀሙ ተምሃሮ።",
    },
    vehicles: {
      en: "Manual training car",
      am: "የማንዋል ስልጠና መኪና",
      om: "Konkolaataa leenjii harkaan",
      ti: "መኪና ልምምድ ብኢድ",
    },
    requirements: { en: [], am: [], om: [], ti: [] },
    duration: { en: "5 days", am: "5 ቀናት", om: "Guyyaa 5", ti: "5 መዓልቲ" },
    price: 18000,
    classLabel: "Public 1",
    minAge: null,
    image: "/images/gallery/gallery-10.jpg",
    imageAlt: {
      en: "White Toyota Corolla training car",
      am: "ነጭ ቶዮታ ኮሮላ የስልጠና መኪና",
      om: "Konkolaataa leenjii Toyota Corolla adii",
      ti: "ጻዕዳ ቶዮታ ኮሮላ መኪና ልምምድ",
    },
  },
  {
    id: "car-auto",
    name: {
      en: "Car (Auto)",
      am: "መኪና (አውቶማቲክ)",
      om: "Konkolaataa (ofumaan)",
      ti: "መኪና (ኣውቶማቲክ)",
    },
    category: {
      en: "Car (Auto)",
      am: "መኪና (አውቶማቲክ)",
      om: "Konkolaataa (ofumaan)",
      ti: "መኪና (ኣውቶማቲክ)",
    },
    forWhom: {
      en: "Learners who want to focus on road awareness with an automatic car.",
      am: "በአውቶማቲክ መኪና በመንገድ ግንዛቤ ላይ ለማተኮር ለሚፈልጉ ተማሪዎች።",
      om: "Barattoota konkolaataa ofumaan irratti xiyyeeffatan.",
      ti: "ብኣውቶማቲክ መኪና ኣብ ፍልጠት መንገዲ ክትኮሩ ዝደልዩ ተምሃሮ።",
    },
    vehicles: {
      en: "Automatic training car",
      am: "የአውቶማቲክ ስልጠና መኪና",
      om: "Konkolaataa leenjii ofumaan",
      ti: "መኪና ልምምድ ኣውቶማቲክ",
    },
    requirements: { en: [], am: [], om: [], ti: [] },
    duration: null,
    price: null,
    minAge: null,
    image: "/images/gallery/gallery-2.jpg",
    imageAlt: {
      en: "Car during a driving lesson",
      am: "በስልጠና ጊዜ መኪና",
      om: "Konkolaataa yeroo leenjii",
      ti: "መኪና ኣብ እዋን ልምምድ",
    },
    todoPrice: true,
    todoDuration: true,
  },
  {
    id: "bike",
    name: { en: "Bike", am: "ሞተር ብስክሌት", om: "Mootoora", ti: "ሞተር ብስክለት" },
    category: { en: "Bike", am: "ሞተር ብስክሌት", om: "Mootoora", ti: "ሞተር ብስክለት" },
    forWhom: {
      en: "Riders who want safe two-wheel mobility.",
      am: "ደህንነቱ የተጠበቀ ባለሁለት ጎማ ጉዞ ለሚፈልጉ።",
      om: "Qondaalaa motooraa haala nagaa barbaadan.",
      ti: "ድሕንነት ዝሓለወ ብኽልተ ጎማ ዝጓዓዙ።",
    },
    vehicles: {
      en: "Learner motorbike",
      am: "የስልጠና ሞተር ብስክሌት",
      om: "Mootoora leenjii",
      ti: "ሞተር ብስክለት ልምምድ",
    },
    requirements: { en: [], am: [], om: [], ti: [] },
    duration: null,
    price: null,
    minAge: null,
    image: "/images/gallery/gallery-11.jpg",
    imageAlt: {
      en: "Sport motorbike used for rider training",
      am: "ለአሽከርካሪ ስልጠና የሚያገለግል ሞተር ብስክሌት",
      om: "Mootoora leenjii qondaalaa",
      ti: "ሞተር ብስክለት ንልምምድ ተወላዲ",
    },
    todoPrice: true,
    todoDuration: true,
  },
  {
    id: "scooter",
    name: { en: "Scooter", am: "ስኩተር", om: "Iskuutarii", ti: "ስኩተር" },
    category: { en: "Scooter", am: "ስኩተር", om: "Iskuutarii", ti: "ስኩተር" },
    forWhom: {
      en: "Short-trip commuters who prefer an automatic scooter.",
      am: "አጭር ጉዞ ለሚያደርጉ አውቶማቲክ ስኩተር ለሚመርጡ።",
      om: "Imaltuu gabaabaa iskuutarii ofumaan filatan.",
      ti: "ንሓጺር ጉዕዞ ኣውቶማቲክ ስኩተር ዝመርጹ።",
    },
    vehicles: {
      en: "Automatic scooter",
      am: "አውቶማቲክ ስኩተር",
      om: "Iskuutarii ofumaan",
      ti: "ኣውቶማቲክ ስኩተር",
    },
    requirements: { en: [], am: [], om: [], ti: [] },
    duration: null,
    price: null,
    minAge: null,
    image: "/images/gallery/gallery-2.jpg",
    imageAlt: {
      en: "Scooter training placeholder photo",
      am: "የስኩተር ስልጠና ጊዜያዊ ፎቶ",
      om: "Suuraa yeroof jiraatu leenjii iskuutarii",
      ti: "ግዜያዊ ፎቶ ልምምድ ስኩተር",
    },
    todoPrice: true,
    todoDuration: true,
  },
];

// Backwards-compatible alias used by older imports.
export const licenses = courses;
