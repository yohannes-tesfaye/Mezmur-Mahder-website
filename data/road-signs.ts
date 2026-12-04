import type { Localized } from "@/lib/i18n-data";

export type RoadSignGroup = "warning" | "regulatory" | "information";

export type RoadSignEntry = {
  id: string;
  group: RoadSignGroup;
  /** Path under public, e.g. /images/signs/stop.svg */
  imagePath: string;
  name: Localized;
  meaning: Localized;
};

/** TODO-VERIFY: Replace placeholder SVGs in public/images/signs with accurate/localized-approved assets. */
export const roadSigns: RoadSignEntry[] = [
  {
    id: "stop",
    group: "regulatory",
    imagePath: "/images/signs/stop.svg",
    name: { en: "Stop", am: "ማቆም", om: "Dhaabbii", ti: "ምጽናሕ" },
    meaning: { en: "Come to a complete stop and proceed when safe.", am: "ሙሉ በሙሉ ይቁሙ እና ደህንነቱ ሲጠበቅ ይቀጥሉ።", om: "Guutummaatti dhaabi, nageenyaan booda itti fufi.", ti: "ምሉእ ብምሉእ ጽናሕ፣ ምስ ድሕንነት ቀጽል።" },
  },
  {
    id: "yield",
    group: "regulatory",
    imagePath: "/images/signs/yield.svg",
    name: { en: "Yield", am: "መስጠት", om: "Kennaa", ti: "ምሃብ" },
    meaning: { en: "Give way to other road users when required.", am: "አስፈላጊ ሲሆን ለሌሎች መንገድ ይስጡ።", om: "Yeroo barbaachise karaa kennuu.", ti: "ኣብ ዘድሊ ግዜ መንገዲ ሃብ።" },
  },
  {
    id: "no-entry",
    group: "regulatory",
    imagePath: "/images/signs/no-entry.svg",
    name: { en: "No entry", am: "መግቢያ ክልክል", om: "Seensa dhorkaa", ti: "መእተዊ ክልኩል" },
    meaning: { en: "Do not enter this road or area.", am: "ወደዚህ መንገድ ወይም አካባቢ አይግቡ።", om: "Karaa ykn naannoo kana hin seenin.", ti: "ናብዚ መንገዲ ወይ ከባቢ ኣይትእቶ።" },
  },
  {
    id: "speed-limit-50",
    group: "regulatory",
    imagePath: "/images/signs/speed-50.svg",
    name: { en: "Speed limit 50", am: "ፍጥነት ገደብ 50", om: "Daangaa saffisaa 50", ti: "ወሰን ፍጥነት 50" },
    meaning: { en: "Maximum speed allowed is 50 (units per local rules). TODO-VERIFY.", am: "ከፍተኛ የሚፈቀድ ፍጥነት 50 ነው። TODO-VERIFY።", om: "Saffisiin ol aanaa hayyamame 50 dha. TODO-VERIFY.", ti: "ዝለዓለ ዝፍቀድ ፍጥነት 50 እዩ። TODO-VERIFY።" },
  },
  {
    id: "curve-ahead",
    group: "warning",
    imagePath: "/images/signs/curve.svg",
    name: { en: "Curve ahead", am: "ወደፊት ጠመዝማዛ", om: "Moggaa fuuldura", ti: "ቅድሚ መዓጹር" },
    meaning: { en: "Road curves ahead; reduce speed.", am: "ወደፊት መንገድ ይጠመዝማል፤ ፍጥነት ይቀንሱ።", om: "Karaan fuuldura moggaa; saffisa hir'isuu.", ti: "መንገዲ ይዓጽር፤ ፍጥነት ቐንስ።" },
  },
  {
    id: "pedestrian-crossing",
    group: "warning",
    imagePath: "/images/signs/pedestrian.svg",
    name: { en: "Pedestrian crossing", am: "የእግረኛ መሻገሪያ", om: "Ce'umsa deemtu", ti: "መሻገሪ እግረኛ" },
    meaning: { en: "Watch for pedestrians crossing the road.", am: "እግረኞች መንገድ ሲያቋርጡ ይጠንቀቁ።", om: "Deemtota karaa ce'aa jiran eegi.", ti: "እግረኛታት ኣብ ምሕላፍ ተጠንቀቕ።" },
  },
  {
    id: "children",
    group: "warning",
    imagePath: "/images/signs/children.svg",
    name: { en: "Children crossing", am: "ልጆች መሻገሪያ", om: "Ijoollee ce'aa", ti: "ህጻናት መሻገሪ" },
    meaning: { en: "School or children area; drive carefully.", am: "የትምህርት ቤት ወይም የልጆች አካባቢ፤ በጥንቃቄ ይንዱ።", om: "Naannoo mana barumsaa/ijoollee; of eeggannoodhaan oofuu.", ti: "ቦታ ቤት ትምህርቲ/ህጻናት፤ ብጥንቃቄ ምምራሕ።" },
  },
  {
    id: "info-parking",
    group: "information",
    imagePath: "/images/signs/parking.svg",
    name: { en: "Parking", am: "ፓርኪንግ", om: "Paarkii", ti: "ፓርኪንግ" },
    meaning: { en: "Parking area or parking information.", am: "የመኪና ማቆሚያ ቦታ ወይም መረጃ።", om: "Bakka paarkii ykn odeeffannoo.", ti: "ቦታ ምጽናሕ ወይ ሓበሬታ።" },
  },
  {
    id: "info-hospital",
    group: "information",
    imagePath: "/images/signs/hospital.svg",
    name: { en: "Hospital", am: "ሆስፒታል", om: "Hospitaala", ti: "ሆስፒታል" },
    meaning: { en: "Nearby hospital or medical facility.", am: "አጠገብ ያለ ሆስፒታል ወይም የጤና ተቋም።", om: "Hospitaala ykn dhaabbata fayyaa dhihoo.", ti: "ኣብ ጥቓ ሆስፒታል ወይ ትካል ጥዕና።" },
  },
  {
    id: "info-fuel",
    group: "information",
    imagePath: "/images/signs/fuel.svg",
    name: { en: "Fuel station", am: "ነዳጅ ማደያ", om: "Buufata boba'aa", ti: "ባእሲ መዓስክ" },
    meaning: { en: "Fuel/gas station nearby.", am: "አጠገብ ያለ ነዳጅ ማደያ።", om: "Buufanni boba'aa dhihoo jira.", ti: "ኣብ ጥቓ ባእሲ መዓስክ ኣሎ።" },
  },
];

export const roadSignGroups: { key: RoadSignGroup; labelKey: string }[] = [
  { key: "warning", labelKey: "warning" },
  { key: "regulatory", labelKey: "regulatory" },
  { key: "information", labelKey: "information" },
];
