import type { Localized } from "@/lib/i18n-data";

export type LibraryItem = {
  id: string;
  title: Localized;
  description: Localized;
  cover: string;
  pdf: string;
};

/**
 * TODO-REVIEW: am / om / ti copy is machine-written and needs a native pass.
 * TODO: replace the placeholder cover images and placeholder PDFs with the
 * school's real materials when supplied.
 */
export const libraryItems: LibraryItem[] = [
  {
    id: "highway-code",
    title: {
      en: "Highway Code Essentials",
      am: "የመንገድ ህግ መሰረታዊ ነገሮች",
      om: "Seera Karaa Bu'uuraa",
      ti: "መሰረታዊ ሕጊ መንገዲ",
    },
    description: {
      en: "Core rules of the road for Ethiopian learners — right of way, speed, and safety.",
      am: "ለኢትዮጵያ ተማሪዎች ዋና የመንገድ ህጎች — የመብት መንገድ፣ ፍጥነት እና ደህንነት።",
      om: "Seerota karaa ijoo barattoota Itoophiyaaf — mirga karaa, saffisa, nageenya.",
      ti: "ቀንዲ ሕግታት መንገዲ ንተምሃሮ ኢትዮጵያ — መሰል መንገዲ፣ ፍጥነትን ድሕንነትን።",
    },
    cover: "/images/gallery/gallery-4.jpg",
    pdf: "/pdfs/highway-code.pdf",
  },
  {
    id: "road-signs",
    title: {
      en: "Road Signs Guide",
      am: "የመንገድ ምልክቶች መመሪያ",
      om: "Qajeelfama Mallattoo Karaa",
      ti: "መምርሒ ምልክት መንገዲ",
    },
    description: {
      en: "Warning, regulatory, and information signs with clear visual examples.",
      am: "የማስጠንቀቂያ፣ የቁጥጥር እና የመረጃ ምልክቶች ከግልጽ ምስሎች ጋር።",
      om: "Mallattoo akeekkachiisaa, bulchiinsaa fi odeeffannoo fakkeenyaan.",
      ti: "ምልክታት መጠንቀቕታ፣ ምሕደራን ሓበሬታን ምስ ንጹር ምስልታት።",
    },
    cover: "/images/gallery/gallery-4.jpg",
    pdf: "/pdfs/road-signs.pdf",
  },
  {
    id: "theory",
    title: {
      en: "Driving Theory Primer",
      am: "የማሽከርከር ቲዎሪ መግቢያ",
      om: "Seensa Theerii Konkolaachisuu",
      ti: "መእተዊ ቲዎሪ ምምራሕ",
    },
    description: {
      en: "Theory checklist covering mirrors, junctions, parking, and exam day habits.",
      am: "መስተዋቶች፣ መጋጠሚያዎች፣ ፓርኪንግ እና የፈተና ቀን ልምዶችን የሚሸፍን የቲዎሪ ዝርዝር።",
      om: "Galmee theerii fuula, moggaa, paarkii fi amala guyyaa qormaataa.",
      ti: "ቲዎሪ ዝሽፍን መስተዋት፣ መምጣጫ፣ ፓርኪንግን ልምድታት መዓልቲ ፈተናን።",
    },
    cover: "/images/gallery/gallery-8.jpg",
    pdf: "/pdfs/driving-theory.pdf",
  },
];
