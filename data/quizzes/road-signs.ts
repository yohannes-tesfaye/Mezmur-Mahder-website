import type { Localized, LocalizedList } from "@/lib/i18n-data";

export type QuizQuestion = {
  id: string;
  prompt: Localized;
  choices: LocalizedList;
  answerIndex: number;
  explanation?: Localized;
};

export type QuizTopic = {
  id: string;
  title: Localized;
  description: Localized;
  questions: QuizQuestion[];
};

/** TODO-VERIFY: Instructor should review all questions/answers/translations for accuracy. */
export const roadSignsTopic: QuizTopic = {
  id: "road-signs",
  title: { en: "Road Signs", am: "የመንገድ ምልክቶች", om: "Mallattoo Karaa", ti: "ምልክታት መንገዲ" },
  description: {
    en: "Identify common warning, regulatory, and information signs. TODO-VERIFY.",
    am: "የተለመዱ የማስጠንቀቂያ፣ የቁጥጥር እና መረጃ ምልክቶችን ይለዩ። TODO-VERIFY።",
    om: "Mallattoo akeekkachiisaa, bulchiinsaa fi odeeffannoo beekaa. TODO-VERIFY.",
    ti: "ልሙዳት ምልክታት መጠንቀቕታ፣ ምሕደራን ሓበሬታን ፍለጥ። TODO-VERIFY።",
  },
  questions: [
    {
      id: "rs1",
      prompt: { en: "A red circle with a white horizontal bar usually means:", am: "ቀይ ክብ ነጭ አግድም መስመር ያለው ምልክት ብዙውን ጊዜ ምን ያሳያል?", om: "Mallattoon geengoo diimaa kan sarara adii qabu yeroo baay'ee maal agarsiisa?", ti: "ቀያሕ ክቢ ጻዕዳ ኣግዳም መስመር ዘለዎ ምልክት መብዛሕትኡ ግዜ እንታይ የርኢ?" },
      choices: { en: ["No entry", "Stop ahead", "One way only", "Speed limit ends"], am: ["መግቢያ ክልክል", "ወደፊት ማቆም", "አንድ አቅጣጫ ብቻ", "የፍጥነት ገደብ መጨረሻ"], om: ["Seensa dhorkaa", "Fuula dura dhaabbachuu", "Karaa tokko qofa", "Daangaa saffisaa xumura"], ti: ["መእተዊ ክልኩል", "ቀጺሉ ምጽናሕ", "ሓደ ኣንፈት ጥራይ", "ወሰን ፍጥነት መወዳእታ"] },
      answerIndex: 0,
      explanation: { en: "Red circle with white bar means no entry. TODO-VERIFY.", am: "ቀይ ክብ ነጭ መስመር መግባት ክልክል ማለት ነው። TODO-VERIFY።", om: "Geengoo diimaa sarara adaatiin seensa dhorka. TODO-VERIFY.", ti: "ቀያሕ ክቢ ጻዕዳ መስመር መእተዊ ክልኩል ማለት እዩ። TODO-VERIFY።" },
    },
    {
      id: "rs2",
      prompt: { en: "A triangular sign with a red border typically indicates:", am: "ቀይ ጠርዝ ያለው ትሪያንግል ምልክት ብዙውን ጊዜ ምን ያመለክታል?", om: "Mallattoon roga sadii daangaa diimaa qabu maal agarsiisa?", ti: "ቀያሕ ጠርዚ ዘለዎ ሰለስተ ሸነኽ ምልክት እንታይ የመልክት?" },
      choices: { en: ["Information", "A warning", "A mandatory order", "Parking only"], am: ["መረጃ", "ማስጠንቀቂያ", "የግዴታ ትዕዛዝ", "ለፓርኪንግ ብቻ"], om: ["Odeeffannoo", "Akeekkachiisa", "Ajaja dirqamaa", "Paarkii qofa"], ti: ["ሓበሬታ", "መጠንቀቕታ", "ግዴታ ትእዛዝ", "ንፓርኪንግ ጥራይ"] },
      answerIndex: 1,
    },
    {
      id: "rs3",
      prompt: { en: "A blue circular sign commonly shows:", am: "ሰማያዊ ክብ ምልክት ብዙውን ጊዜ ምን ያሳያል?", om: "Mallattoon geengoo cuqulii maal agarsiisa?", ti: "ሰማያዊ ክቢ ምልክት እንታይ የርኢ?" },
      choices: { en: ["A prohibition", "A warning", "A mandatory instruction", "Tourist info"], am: ["እገዳ", "ማስጠንቀቂያ", "የግዴታ መመሪያ", "የቱሪስት መረጃ"], om: ["Dhorkaa", "Akeekkachiisa", "Qajeelfama dirqamaa", "Odeeffannoo turizimii"], ti: ["እገዳ", "መጠንቀቕታ", "ግዴታ መምርሒ", "ሓበሬታ ቱሪስት"] },
      answerIndex: 2,
    },
    {
      id: "rs4",
      prompt: { en: "A stop sign (octagon, red) requires you to:", am: "የማቆሚያ ምልክት (ስምንት ጎን ቀይ) ምን እንዲያደርጉ ይጠይቃል?", om: "Mallattoon dhaabbii (roga saddeet, diimaa) maal gaafata?", ti: "ምልክት ምጽናሕ (ሸሞንተ ጎኒ ቀያሕ) እንታይ ይሓትት?" },
      choices: { en: ["Slow slightly", "Come to a complete stop", "Honk then continue", "Yield only if traffic is visible"], am: ["ቀስ ብለው ማቅለል", "ሙሉ በሙሉ ማቆም", "ሆንክ አድርገው መቀጠል", "ትራፊክ ካለ ብቻ መስጠት"], om: ["Salphaan laafisuu", "Guutummaatti dhaabbachuu", "Horniitii itti fufuu", "Yoo konkolaataan jiraate qofa kennuu"], ti: ["ቁሩብ ምቕናስ", "ምሉእ ብምሉእ ምጽናሕ", "ሆንክ ጌርካ ምቕጻል", "ትራፊክ እንተሎ ጥራይ ምሃብ"] },
      answerIndex: 1,
    },
    {
      id: "rs5",
      prompt: { en: "A yield sign means you should:", am: "የመስጠት ምልክት ምን ማለት ነው?", om: "Mallattoon kennaa maal jechuu dha?", ti: "ምልክት ምሃብ እንታይ ማለት እዩ?" },
      choices: { en: ["Stop always", "Give way to traffic when needed", "Speed up", "Park here"], am: ["ሁልጊዜ ማቆም", "አስፈላጊ ሲሆን ትራፊክን መስጠት", "ፍጥነት መጨመር", "እዚህ መንደር"], om: ["Yeroo hunda dhaabbachuu", "Yeroo barbaachise karaa kennuu", "Saffisa dabalu", "As paarkii gochuu"], ti: ["ወትሩ ምጽናሕ", "ኣብ ዘድሊ ግዜ መንገዲ ምሃብ", "ፍጥነት ምውሳኽ", "ኣብዚ ምጽናሕ"] },
      answerIndex: 1,
    },
    {
      id: "rs6",
      prompt: { en: "A rectangular blue sign often gives:", am: "አራት ማዕዘን ሰማያዊ ምልክት ብዙውን ጊዜ ምን ይሰጣል?", om: "Mallattoon rektangilaa cuqulii yeroo baay'ee maal kenna?", ti: "ኣራት ማዕዘን ሰማያዊ ምልክት መብዛሕትኡ ግዜ እንታይ ይህብ?" },
      choices: { en: ["Warning only", "Information or direction", "Speed limit only", "Stop instruction"], am: ["ማስጠንቀቂያ ብቻ", "መረጃ ወይም አቅጣጫ", "የፍጥነት ገደብ ብቻ", "የማቆም ትዕዛዝ"], om: ["Akeekkachiisa qofa", "Odeeffannoo ykn qajeelfama", "Daangaa saffisaa qofa", "Ajaja dhaabbii"], ti: ["መጠንቀቕታ ጥራይ", "ሓበሬታ ወይ መምርሒ", "ወሰን ፍጥነት ጥራይ", "ትእዛዝ ምጽናሕ"] },
      answerIndex: 1,
    },
    {
      id: "rs7",
      prompt: { en: "A speed limit sign shows:", am: "የፍጥነት ገደብ ምልክት ምን ያሳያል?", om: "Mallattoon daangaa saffisaa maal agarsiisa?", ti: "ምልክት ወሰን ፍጥነት እንታይ የርኢ?" },
      choices: { en: ["Minimum speed only", "Maximum allowed speed", "Recommended speed only", "Average speed"], am: ["ዝቅተኛ ፍጥነት ብቻ", "ከፍተኛ የሚፈቀድ ፍጥነት", "የሚመከር ፍጥነት ብቻ", "አማካይ ፍጥነት"], om: ["Saffisa xiqqaa qofa", "Saffisa ol aanaa hayyamame", "Saffisa gorfame qofa", "Saffisa giddugaleessaa"], ti: ["ዝተሓተ ፍጥነት ጥራይ", "ዝለዓለ ዝፍቀድ ፍጥነት", "ዝመኸረ ፍጥነት ጥራይ", "ገማማያዊ ፍጥነት"] },
      answerIndex: 1,
    },
    {
      id: "rs8",
      prompt: { en: "A pedestrian crossing sign warns drivers to:", am: "የእግረኛ መሻገሪያ ምልክት አሽከርካሪዎችን ምን እንዲያደርጉ ያስጠነቅቃል?", om: "Mallattoon ce'umsa deemtu maal gochuu akka qabaniif akeekkachiisa?", ti: "ምልክት መሻገሪ እግረኛ መራሕቲ እንታይ ክገብሩ የጠንቅቕ?" },
      choices: { en: ["Speed up", "Watch for people crossing", "Honk continuously", "Ignore if no one is there"], am: ["ፍጥነት መጨመር", "ሰዎች እየተሻገሩ መሆኑን መጠበቅ", "በቀጣይነት ሆንክ ማድረግ", "ሰው ከሌለ ችላ ማለት"], om: ["Saffisa dabalu", "Namoota ce'aa jiran ilaaluu", "Yeroo hunda hornitii", "Namni hin jirre yoo ta'e dhiisuu"], ti: ["ፍጥነት ምውሳኽ", "ሰባት ኣብ ምሕላፍ ምጥቃም", "ቀጺሉ ሆንክ ምግባር", "ሰብ እንተዘይሎ ምጥፋእ"] },
      answerIndex: 1,
    },
    {
      id: "rs9",
      prompt: { en: "A 'No Parking' sign means:", am: "የ'መኪና ማቆም ክልክል' ምልክት ምን ማለት ነው?", om: "Mallattoon 'Paarkii hin godhin' maal jechuu dha?", ti: "ምልክት 'ምጽናሕ ክልኩል' እንታይ ማለት እዩ?" },
      choices: { en: ["You may stop briefly to load only if allowed", "Never stop for any reason in that zone as specified", "Parking is free", "Only motorcycles allowed"], am: ["በተፈቀደበት ቦታ በአጭሩ መቆም ይቻላል", "በተገለፀው መሰረት በዚያ ቦታ ምንም ምክንያት መቆም አይቻልም", "መኪና ማቆም ነፃ ነው", "ሞተርሳይክል ብቻ"], om: ["Yeroo murtaa'e dhaabbachuu ni danda'ama", "Naannoo sanatti gonkumaa hin dhaabbatu", "Paarkiin bilisaa dha", "Motorsaayikil qofa"], ti: ["ብተፈቕደ ግዜ ንኽውሰድ ክትጽንሕ ትኽእል", "ኣብዚ ዞባ ብዝተገልጸ መሰረት ፈጺምካ ኣይትጽንሕ", "ምጽናሕ ናጻ እዩ", "ሞተርሳይክል ጥራይ"] },
      answerIndex: 1,
    },
    {
      id: "rs10",
      prompt: { en: "A warning sign for a sharp curve means you should:", am: "ለከባድ ጠመዝማዛ የማስጠንቀቂያ ምልክት ምን ማድረግ አለብዎት?", om: "Mallattoon akeekkachiisaa moggaa cimaa maal gochuu akka qabdu?", ti: "መጠንቀቕታ ብስሒት መዓጹር እንታይ ክትገብር ኣለካ?" },
      choices: { en: ["Accelerate through it", "Reduce speed before the curve", "Honk and keep speed", "Close your eyes briefly"], am: ["በፍጥነት ማለፍ", "ከመጠመዝማዛው በፊት ፍጥነት መቀነስ", "ሆንክ አድርገው ፍጥነት መጠበቅ", "ለጥቂት ጊዜ ዓይኖችዎን መዝጋት"], om: ["Saffisa dabalu", "Utuu hin geenye dura saffisa hir'isuu", "Hornitii saffisa eeguu", "Ijoollee yeroo gabaabaaf cufuu"], ti: ["ፍጥነት ምውሳኽ", "ቅድሚ መዓጹር ፍጥነት ምቕናስ", "ሆንክ ፍጥነት ምሕዛን", "ኣዒንትኻ ቁሩብ ምዕጻው"] },
      answerIndex: 1,
    },
  ],
};
