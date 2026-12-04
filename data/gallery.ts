import type { Localized } from "@/lib/i18n-data";

export type GalleryCategory = "students" | "vehicles" | "classroom" | "exams";

export type GalleryItem = {
  id: string;
  src: string;
  alt: Localized;
  category: GalleryCategory;
};

/**
 * TODO-REVIEW: am / om / ti alt text is machine-written and needs a native pass.
 * TODO: several files are default/source placeholders — replace with real
 * school photography. Student photos were not supplied, so that filter has an
 * empty state on purpose.
 *
 * Source: https://mm.tewostechsolutions.com/assets/frontend/img/gallery/
 * Downloaded into public/images/gallery (not hotlinked).
 */
export const galleryItems: GalleryItem[] = [
  {
    id: "g1",
    src: "/images/gallery/gallery-1.jpg",
    category: "vehicles",
    alt: {
      en: "Driver safety lesson inside a car",
      am: "በመኪና ውስጥ የአሽከርካሪ ደህንነት ትምህርት",
      om: "Barnoota nageenya qondaalaa konkolaataa keessatti",
      ti: "ትምህርቲ ድሕንነት መራሒ ኣብ ውሽጢ መኪና",
    },
  },
  {
    id: "g2",
    src: "/images/gallery/gallery-2.jpg",
    category: "vehicles",
    alt: {
      en: "Training car on the road",
      am: "በመንገድ ላይ የስልጠና መኪና",
      om: "Konkolaataa leenjii daandii irratti",
      ti: "መኪና ልምምድ ኣብ መንገዲ",
    },
  },
  {
    id: "g3",
    src: "/images/gallery/gallery-3.jpg",
    category: "vehicles",
    alt: {
      en: "Pedal control training illustration",
      am: "የፔዳል ቁጥጥር ስልጠና ምስል",
      om: "Fakkii leenjii to'annoo pedalii",
      ti: "ምስሊ ልምምድ ቁጽጽር ፔዳል",
    },
  },
  {
    id: "g10",
    src: "/images/gallery/gallery-10.jpg",
    category: "vehicles",
    alt: {
      en: "White Toyota Corolla training car",
      am: "ነጭ ቶዮታ ኮሮላ የስልጠና መኪና",
      om: "Konkolaataa leenjii Toyota Corolla adii",
      ti: "ጻዕዳ ቶዮታ ኮሮላ መኪና ልምምድ",
    },
  },
  {
    id: "g11",
    src: "/images/gallery/gallery-11.jpg",
    category: "vehicles",
    alt: {
      en: "Sport motorbike used for rider training",
      am: "ለአሽከርካሪ ስልጠና የሚያገለግል ሞተር ብስክሌት",
      om: "Mootoora leenjii qondaalaa",
      ti: "ሞተር ብስክለት ንልምምድ ተወላዲ",
    },
  },
  {
    id: "g12",
    src: "/images/gallery/gallery-12.jpg",
    category: "vehicles",
    alt: {
      en: "Learner van on a training route",
      am: "በስልጠና መንገድ ላይ ያለ የተማሪ ቫን",
      om: "Konkolaataa barataa daandii leenjii irratti",
      ti: "ቫን ተምሃራይ ኣብ መንገዲ ልምምድ",
    },
  },
  {
    id: "g4",
    src: "/images/gallery/gallery-4.jpg",
    category: "exams",
    alt: {
      en: "Road-sign study sheet for exam preparation",
      am: "ለፈተና ዝግጅት የመንገድ ምልክት ማጠቃለያ",
      om: "Waraqaa mallattoo karaa qophii qormaataaf",
      ti: "ቅጥዒ ምልክት መንገዲ ንዝግጅት ፈተና",
    },
  },
  {
    id: "g5",
    src: "/images/gallery/gallery-5.jpg",
    category: "exams",
    alt: {
      en: "Seatbelt and safety exam illustration",
      am: "የደህንነት ቀበቶ እና የፈተና ምስል",
      om: "Fakkii qormaata nageenyaa fi qabatoo",
      ti: "ምስሊ ፈተና ድሕንነትን ቀበቶን",
    },
  },
  {
    id: "g6",
    src: "/images/gallery/gallery-6.jpg",
    category: "exams",
    alt: {
      en: "Wheel balancing equipment used in vehicle checks",
      am: "በተሽከርካሪ ምርመራ የሚያገለግል የጎማ ማስተካከያ መሳሪያ",
      om: "Meeshaa walqixxeessaa gommaa",
      ti: "መሳሪያ ምዕራፍ ጎማ",
    },
  },
  {
    id: "g8",
    src: "/images/gallery/gallery-8.jpg",
    category: "classroom",
    alt: {
      en: "Classroom with desks ready for a theory lesson",
      am: "ለቲዎሪ ትምህርት የተዘጋጀ የመማሪያ ክፍል",
      om: "Kutaa barnootaa theerii",
      ti: "ክፍሊ ትምህርቲ ቲዎሪ",
    },
  },
  {
    id: "g9",
    src: "/images/gallery/gallery-9.jpg",
    category: "classroom",
    alt: {
      en: "Instructor guiding a learner during a driving lesson",
      am: "አሰልጣኝ በስልጠና ጊዜ ተማሪውን ሲመራ",
      om: "Leenjisaa barataa yeroo leenjii qajeelcha",
      ti: "ኣሰልጣኒ ተምሃራይ ኣብ እዋን ልምምድ ይመርሕ",
    },
  },
];
