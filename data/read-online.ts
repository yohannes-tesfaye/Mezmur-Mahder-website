import type { Localized } from "@/lib/i18n-data";

export type ReadOnlineItem = {
  id: string;
  title: Localized;
  description: Localized;
  cover: string;
  pdf: string;
  pages: number;
  /** When true, the card shares a demo PDF until a dedicated file is supplied. */
  samplePdf?: boolean;
};

/**
 * Demo reading materials. Only one real PDF is currently available in
 * public/pdf/, so cards share it until dedicated files are added.
 * TODO-REVIEW: am / om / ti copy is machine-written and needs a native pass.
 */
const SHARED_PDF = "/pdf/drivers-manual-amharic.pdf";

export const readOnlineItems: ReadOnlineItem[] = [
  {
    id: "road-signs",
    title: {
      en: "Road Signs",
      am: "የመንገድ ምልክቶች",
      om: "Mallattoolee Daandii",
      ti: "ምልክታት መንገዲ",
    },
    description: {
      en: "Learn common warning, regulatory, and guide signs you will see on the road.",
      am: "በመንገድ ላይ የሚያዩዋቸውን የማስጠንቀቂያ፣ የቁጥጥር እና የመመሪያ ምልክቶችን ይወቁ።",
      om: "Mallattoolee akeekkachiisaa, seeraa fi qajeelfama daandii irratti argaman baradhu.",
      ti: "ኣብ መንገዲ ዝርከቡ ምልክታት መጠንቀቕታ፣ ሕጊን መምርሒን ተማሃር።",
    },
    cover: "/images/gallery/gallery-4.jpg",
    pdf: SHARED_PDF,
    pages: 24,
  },
  {
    id: "traffic-rules",
    title: {
      en: "Traffic Rules",
      am: "የትራፊክ ህጎች",
      om: "Seerota Tiraafikaa",
      ti: "ሕግታት ትራፊክ",
    },
    description: {
      en: "Understand right of way, speed limits, and everyday rules for safe driving.",
      am: "የመብት ቅድሚያ፣ የፍጥነት ገደቦች እና የዕለት ተዕለት ደህንነቱ የተጠበቀ የመንዳት ህጎችን ይረዱ።",
      om: "Mirga dursa, daangaa saffisaa fi seerota guyyaa guyyaa konkolaachisummaa nageenyaa hubadhu.",
      ti: "ቀዳምነት መብት፣ ደረት ፍጥነትን መዓልታዊ ሕግታት ውሑስ ምዝዋርን ርዳእ።",
    },
    cover: "/images/gallery/gallery-2.jpg",
    pdf: SHARED_PDF,
    pages: 32,
    samplePdf: true,
  },
  {
    id: "safe-driving",
    title: {
      en: "Safe Driving Techniques",
      am: "ደህንነቱ የተጠበቀ የመንዳት ቴክኒኮች",
      om: "Tooftaalee Konkolaachisummaa Nageenyaa",
      ti: "ቴክኒካት ውሑስ ምዝዋር",
    },
    description: {
      en: "Practical tips for defensive driving, smooth control, and staying safe in traffic.",
      am: "ለመከላከያ መንዳት፣ ለለስላሳ ቁጥጥር እና በትራፊክ ውስጥ ደህንነትን ለመጠበቅ ተግባራዊ ምክሮች።",
      om: "Gorsa hojiirra oolu konkolaachisummaa of-eeggannoo, to'annoo sirrii fi nageenya tiraafikaa.",
      ti: "ተግባራዊ ምኽርታት ንመከላኸሊ ምዝዋር፣ ለስላሳ ቁጽጽርን ኣብ ትራፊክ ድሕንነት ንምጽናሕን።",
    },
    cover: "/images/gallery/gallery-5.jpg",
    pdf: SHARED_PDF,
    pages: 18,
    samplePdf: true,
  },
  {
    id: "vehicle-basics",
    title: {
      en: "Vehicle Basics",
      am: "የተሽከርካሪ መሰረታዊ ነገሮች",
      om: "Bu'uura Konkolaataa",
      ti: "መሰረታዊ ነገራት ተሽከርካሪ",
    },
    description: {
      en: "Get to know vehicle controls, checks, and simple maintenance before you drive.",
      am: "ከመንዳትዎ በፊት የተሽከርካሪ መቆጣጠሪያዎችን፣ ምርመራዎችን እና ቀላል ጥገናን ይወቁ።",
      om: "Osoo hin oofin dura to'annoo konkolaataa, sakatta'iinsa fi suphaa salphaa baradhu.",
      ti: "ቅድሚ ምዝዋርካ ቁጽጽር ተሽከርካሪ፣ ምርመራታትን ቀሊል ጽገናን ፍለጥ።",
    },
    cover: "/images/gallery/gallery-6.jpg",
    pdf: SHARED_PDF,
    pages: 20,
    samplePdf: true,
  },
  {
    id: "exam-preparation",
    title: {
      en: "Exam Preparation",
      am: "የፈተና ዝግጅት",
      om: "Qophii Qormaataa",
      ti: "ዝግጅት ፈተና",
    },
    description: {
      en: "Review key topics and practice questions to feel ready for your driving exam.",
      am: "ለመንዳት ፈተናዎ ዝግጁ እንዲሆኑ ዋና ዋና ርዕሶችን እና የልምምድ ጥያቄዎችን ይገምግሙ።",
      om: "Mata dureewwan ijoo fi gaaffilee shaakalaa irra deebi'ii qormaataaf qophaa'i.",
      ti: "ንፈተና ምዝዋርካ ድሉው ንኽትከውን ቀንዲ ርእስታትን ልምምድ ሕቶታትን ግምገም።",
    },
    cover: "/images/gallery/gallery-3.jpg",
    pdf: SHARED_PDF,
    pages: 16,
    samplePdf: true,
  },
];
