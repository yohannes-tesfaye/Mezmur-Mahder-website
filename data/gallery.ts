import type { Localized } from "@/lib/i18n-data";

export type GalleryCategory = "students" | "vehicles" | "classroom" | "exams";

export type GalleryItem = {
  id: string;
  src: string;
  alt: Localized;
  category: GalleryCategory;
};

/**
 * Demo gallery using real school photos. TODO: replace with confirmed,
 * consented school photography before launch. Alt text in am/om/ti needs a
 * native review.
 */
export const galleryItems: GalleryItem[] = [
  {
    id: "g-classroom-1",
    src: "/images/teaching-2.jpg",
    category: "classroom",
    alt: {
      en: "Instructor teaching driving theory in a classroom",
      am: "አስተማሪ በክፍል ውስጥ የመንዳት ቲዎሪ ሲያስተምር",
      om: "Leenjisaan kutaa keessatti tiyoorii konkolaachisummaa barsiisaa",
      ti: "ኣሰልጣኒ ኣብ ክፍሊ ቲዎሪ ምዝዋር ይምህር",
    },
  },
  {
    id: "g-student-1",
    src: "/images/girl-smiling.jpg",
    category: "students",
    alt: {
      en: "Happy student driver after a successful driving lesson",
      am: "ከተሳካ የመንዳት ትምህርት በኋላ ደስተኛ ተማሪ አሽከርካሪ",
      om: "Barattuu konkolaachisummaa barnoota milkaa'aa booda gammachuu",
      ti: "ሓጎስተኛ ተመሃራይ ድሕሪ ዕዉት ትምህርቲ ምዝዋር",
    },
  },
  {
    id: "g-vehicle-1",
    src: "/images/vehicle/many-cars.jpg",
    category: "vehicles",
    alt: {
      en: "Training cars lined up at the driving school",
      am: "በመንዳት ትምህርት ቤት የተሰለፉ የስልጠና መኪኖች",
      om: "Konkolaataawwan leenjii mana barumsaa konkolaachisummaa keessatti tarreeffaman",
      ti: "መካይን ልምምድ ኣብ ቤት ትምህርቲ ምዝዋር ዝተሰርዑ",
    },
  },
  {
    id: "g-student-2",
    src: "/images/girl-driving.jpg",
    category: "students",
    alt: {
      en: "Student practicing driving in a training car",
      am: "ተማሪ በስልጠና መኪና ውስጥ መንዳት ስትለማመድ",
      om: "Barattuun konkolaataa leenjii keessatti konkolaachisummaa shaakaltu",
      ti: "ተመሃራይ ኣብ መኪና ልምምድ ምዝዋር እናለማመደት",
    },
  },
  {
    id: "g-vehicle-2",
    src: "/images/ketkt-car.jpg",
    category: "vehicles",
    alt: {
      en: "Driving school training car ready for a lesson",
      am: "ለትምህርት ዝግጁ የሆነ የመንዳት ትምህርት ቤት ስልጠና መኪና",
      om: "Konkolaataa leenjii mana barumsaa barnootaaf qophaa'e",
      ti: "መኪና ልምምድ ቤት ትምህርቲ ምዝዋር ንትምህርቲ ድሉው",
    },
  },
  {
    id: "g-classroom-2",
    src: "/images/teacher-3.jpg",
    category: "classroom",
    alt: {
      en: "Driving instructor explaining road safety rules",
      am: "የመንዳት አስተማሪ የመንገድ ደህንነት ህጎችን ሲያብራራ",
      om: "Leenjisaan seerota nageenya karaa ibsaa",
      ti: "ኣሰልጣኒ ምዝዋር ሕግታት ድሕንነት መንገዲ ይገልጽ",
    },
  },
  {
    id: "g-exam-1",
    src: "/images/driving-1.jpg",
    category: "exams",
    alt: {
      en: "Practical driving exam practice on the road",
      am: "በመንገድ ላይ የተግባር የመንዳት ፈተና ልምምድ",
      om: "Shaakala qormaata konkolaachisummaa daandii irratti",
      ti: "ልምምድ ተግባራዊ ፈተና ምዝዋር ኣብ መንገዲ",
    },
  },
  {
    id: "g-vehicle-3",
    src: "/images/vehicle/car-5.jpg",
    category: "vehicles",
    alt: {
      en: "Compact training car used for city driving lessons",
      am: "ለከተማ መንዳት ትምህርት የሚያገለግል አነስተኛ የስልጠና መኪና",
      om: "Konkolaataa leenjii xiqqaa barnoota magaalaa",
      ti: "ንእሽቶ መኪና ልምምድ ንትምህርቲ ምዝዋር ከተማ",
    },
  },
  {
    id: "g-exam-2",
    src: "/images/driving-licence-demo.png",
    category: "exams",
    alt: {
      en: "Sample Ethiopian driving license document",
      am: "የኢትዮጵያ የመንጃ ፈቃድ ሰነድ ናሙና",
      om: "Fakkeenya sanadaa hayyama konkolaachisummaa Itoophiyaa",
      ti: "ናሙና ሰነድ ፍቓድ ምዝዋር ኢትዮጵያ",
    },
  },
  {
    id: "g-instructor-1",
    src: "/images/instructor-car-2.jpg",
    category: "classroom",
    alt: {
      en: "Driving instructor standing by a training car",
      am: "የመንዳት አስተማሪ ከስልጠና መኪና አጠገብ ቆሞ",
      om: "Leenjisaan konkolaachisummaa konkolaataa leenjii bira dhaabatee",
      ti: "ኣሰልጣኒ ምዝዋር ኣብ ጎኒ መኪና ልምምድ ደው ኢሉ",
    },
  },
];
