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

/**
 * TODO-REVIEW: am / om / ti quiz copy is machine-written and needs a native pass.
 */
export const quizTopics: QuizTopic[] = [
  {
    id: "road-signs",
    title: { en: "Road Signs", am: "የመንገድ ምልክቶች", om: "Mallattoo Karaa", ti: "ምልክታት መንገዲ" },
    description: {
      en: "Identify common warning and regulatory signs.",
      am: "የተለመዱ የማስጠንቀቂያ እና የቁጥጥር ምልክቶችን ይለዩ።",
      om: "Mallattoo akeekkachiisaa fi bulchiinsaa beekaa.",
      ti: "ልሙዳት ምልክታት መጠንቀቕታን ምሕደራን ፍለጥ።",
    },
    questions: [
      {
        id: "rs1",
        prompt: {
          en: "A red circle with a white horizontal bar usually means:",
          am: "ቀይ ክብ ነጭ አግድም መስመር ያለው ምልክት ብዙውን ጊዜ ምን ያሳያል?",
          om: "Mallattoon geengoo diimaa kan sarara adii qabu yeroo baay'ee maal agarsiisa?",
          ti: "ቀያሕ ክቢ ጻዕዳ ኣግዳም መስመር ዘለዎ ምልክት መብዛሕትኡ ግዜ እንታይ የርኢ?",
        },
        choices: {
          en: ["No entry", "Stop ahead", "One way only", "Speed limit ends"],
          am: ["መግቢያ ክልክል", "ወደፊት ማቆም", "አንድ አቅጣጫ ብቻ", "የፍጥነት ገደብ መጨረሻ"],
          om: ["Seensa dhorkaa", "Fuula dura dhaabbachuu", "Karaa tokko qofa", "Daangaa saffisaa xumura"],
          ti: ["መእተዊ ክልኩል", "ቀጺሉ ምጽናሕ", "ሓደ ኣንፈት ጥራይ", "ወሰን ፍጥነት መወዳእታ"],
        },
        answerIndex: 0,
      },
      {
        id: "rs2",
        prompt: {
          en: "A triangular sign with a red border typically indicates:",
          am: "ቀይ ጠርዝ ያለው ትሪያንግል ምልክት ብዙውን ጊዜ ምን ያመለክታል?",
          om: "Mallattoon roga sadii daangaa diimaa qabu maal agarsiisa?",
          ti: "ቀያሕ ጠርዚ ዘለዎ ሰለስተ ሸነኽ ምልክት እንታይ የመልክት?",
        },
        choices: {
          en: ["Information", "A warning", "A mandatory order", "Parking only"],
          am: ["መረጃ", "ማስጠንቀቂያ", "የግዴታ ትዕዛዝ", "ለፓርኪንግ ብቻ"],
          om: ["Odeeffannoo", "Akeekkachiisa", "Ajaja dirqamaa", "Paarkii qofa"],
          ti: ["ሓበሬታ", "መጠንቀቕታ", "ግዴታ ትእዛዝ", "ንፓርኪንግ ጥራይ"],
        },
        answerIndex: 1,
      },
      {
        id: "rs3",
        prompt: {
          en: "A blue circular sign commonly shows:",
          am: "ሰማያዊ ክብ ምልክት ብዙውን ጊዜ ምን ያሳያል?",
          om: "Mallattoon geengoo cuqulii maal agarsiisa?",
          ti: "ሰማያዊ ክቢ ምልክት እንታይ የርኢ?",
        },
        choices: {
          en: ["A prohibition", "A warning", "A mandatory instruction", "Tourist info"],
          am: ["እገዳ", "ማስጠንቀቂያ", "የግዴታ መመሪያ", "የቱሪስት መረጃ"],
          om: ["Dhorkaa", "Akeekkachiisa", "Qajeelfama dirqamaa", "Odeeffannoo turizimii"],
          ti: ["እገዳ", "መጠንቀቕታ", "ግዴታ መምርሒ", "ሓበሬታ ቱሪስት"],
        },
        answerIndex: 2,
      },
      {
        id: "rs4",
        prompt: {
          en: "A stop sign requires you to:",
          am: "የማቆሚያ ምልክት ምን እንዲያደርጉ ይጠይቃል?",
          om: "Mallattoon dhaabbii maal gaafata?",
          ti: "ምልክት ምጽናሕ እንታይ ይሓትት?",
        },
        choices: {
          en: ["Slow slightly", "Come to a complete stop", "Honk then continue", "Yield only if traffic is visible"],
          am: ["ቀስ ብለው ማቅለል", "ሙሉ በሙሉ ማቆም", "ሆንክ አድርገው መቀጠል", "ትራፊክ ካለ ብቻ መስጠት"],
          om: ["Salphaan laafisuu", "Guutummaatti dhaabbachuu", "Horniitii itti fufuu", "Yoo konkolaataan jiraate qofa kennuu"],
          ti: ["ቁሩብ ምቕናስ", "ምሉእ ብምሉእ ምጽናሕ", "ሆንክ ጌርካ ምቕጻል", "ትራፊክ እንተሎ ጥራይ ምሃብ"],
        },
        answerIndex: 1,
      },
    ],
  },
  {
    id: "safe-driving",
    title: { en: "Safe Driving", am: "ደህንነቱ የተጠበቀ ማሽከርከር", om: "Konkolaachisaan Nagaa", ti: "ድሕንነት ዝሓለወ ምምራሕ" },
    description: {
      en: "Core habits that keep you and others safe.",
      am: "እርስዎን እና ሌሎችን ደህንነት የሚጠብቁ ዋና ልምዶች።",
      om: "Amaloota ijoo nageenya kee fi kaanee eegan.",
      ti: "ቀንዲ ልምድታት ድሕንነትካን ካልኦትን ዝሕሉ።",
    },
    questions: [
      {
        id: "sd1",
        prompt: {
          en: "The safest following distance in dry conditions is often described as:",
          am: "በደረቅ ሁኔታ ደህንነቱ የተጠበቀ የመከተል ርቀት ብዙውን ጊዜ እንደሚከተለው ይገለጻል፦",
          om: "Haala gogaa keessatti fageenya hordoffii nagaa yeroo baay'ee:",
          ti: "ኣብ ንቑጽ ኩነታት ድሕንነት ዝሓለወ ርሕቀት ምኽታል መብዛሕትኡ ግዜ፦",
        },
        choices: {
          en: ["Half a second", "At least 2–3 seconds", "One car length always", "Whatever feels close"],
          am: ["ግማሽ ሰከንድ", "ቢያንስ 2–3 ሰከንድ", "ሁልጊዜ አንድ መኪና ርዝመት", "በቂ የሚመስለው"],
          om: ["Sekondii walakkaa", "Yoo xiqqaate sekondii 2–3", "Yeroo hunda dheerina konkolaataa tokko", "Wanta sitti dhaga'amu"],
          ti: ["ፍርቂ ሰከንድ", "እንተወሓደ 2–3 ሰከንድ", "ወትሩ ሓደ መኪና ዝንገድ", "ዝምተኸን ዘሎ"],
        },
        answerIndex: 1,
      },
      {
        id: "sd2",
        prompt: {
          en: "Before changing lanes you should:",
          am: "ሌይን ከመቀየርዎ በፊት፦",
          om: "Utuu hordaa hin jijjiirin dura:",
          ti: "መስመር ቅድሚ ምቕያርካ፦",
        },
        choices: {
          en: ["Only use mirrors", "Signal, check mirrors, and blind spot", "Speed up immediately", "Brake hard"],
          am: ["መስተዋቶችን ብቻ ይጠቀሙ", "ሲግናል ይስጡ፣ መስተዋት ይመልከቱ፣ የታወረ አቅጣጫ ይፈትሹ", "ወዲያውኑ ፍጥነት ይጨምሩ", "በጠንካራ ይቁሙ"],
          om: ["Fuula qofa fayyadami", "Mallattoo kenni, fuula ilaali, iddoo duubaa sakatta'i", "Saffisa dabali", "Cimsee dhaabbadhu"],
          ti: ["መስተዋት ጥራይ ተጠቐም", "ሲግናል ሃብ፣ መስተዋት ተመልከት፣ ዝተረሰዐ ኣንፈት ተመልከት", "ብቕልጡፍ ፍጥነት ወስኽ", "ብሓይሊ ጽናሕ"],
        },
        answerIndex: 1,
      },
      {
        id: "sd3",
        prompt: {
          en: "At night, when should you dip headlights for oncoming traffic?",
          am: "በሌሊት ለሚመጡ ተሽከርካሪዎች የፊት መብራትን መቀነስ ያለብዎት መቼ ነው?",
          om: "Halkan ibsaa fuula duraa konkolaataa dhufuuf yoom xiqqeessita?",
          ti: "ብለይቲ ንዝመጹ መኪናታት ብርሃን ቅድሚት መቐንናይ መዓስ ኢኻ?",
        },
        choices: {
          en: ["Never", "Only in rain", "To avoid dazzling other drivers", "Only on highways"],
          am: ["መቼም", "በዝናብ ብቻ", "ሌሎች አሽከርካሪዎችን ላለማሳወር", "በሀይዌይ ብቻ"],
          om: ["Gonkumaa", "Bokkaa keessa qofa", "Qondaaltoota biroo akka hin ajaa'anneef", "Karaa guddaa qofa"],
          ti: ["ፈጺምካ", "ብዝናብ ጥራይ", "ካልኦት መራሕቲ ንኸይዓውሩ", "ኣብ ዓቢ መንገዲ ጥራይ"],
        },
        answerIndex: 2,
      },
    ],
  },
  {
    id: "exam-day",
    title: { en: "Exam Day", am: "የፈተና ቀን", om: "Guyyaa Qormaataa", ti: "መዓልቲ ፈተና" },
    description: {
      en: "What to expect when you take the test.",
      am: "ፈተናውን ሲወስዱ ምን እንደሚጠብቁ።",
      om: "Yeroo qormaata fudhattan maal eegdu.",
      ti: "ፈተና ክትወስድ እንታይ ከም ትጽበ።",
    },
    questions: [
      {
        id: "ed1",
        prompt: {
          en: "On exam day you should arrive:",
          am: "በፈተና ቀን መድረስ ያለብዎት፦",
          om: "Guyyaa qormaataa yoom seenuu qabda?",
          ti: "ብመዓልቲ ፈተና መዓስ ክትበጽሕ ኣለካ?",
        },
        choices: {
          en: ["Exactly on time", "Early with documents ready", "Whenever convenient", "After the examiner calls"],
          am: ["በሰዓቱ በትክክል", "ሰነዶችን ይዘው ቀድመው", "በሚመችዎት ጊዜ", "ፈታኙ ከጠራ በኋላ"],
          om: ["Yeroo sirriitti", "Sanadoota qabatte dursitee", "Yeroo siif mijatu", "Erga qormaataa si waame booda"],
          ti: ["ብሰዓቱ ልክዕ", "ሰነዳት ሒዝካ ቀዲምካ", "ኣብ ዝምቾቐልካ ግዜ", "ድሕሪ ዝጽውዓካ"],
        },
        answerIndex: 1,
      },
      {
        id: "ed2",
        prompt: {
          en: "If you make a minor mistake during the practical test:",
          am: "በተግባራዊ ፈተና ወቅት ትንሽ ስህተት ካደረጉ፦",
          om: "Qormaata hojii keessatti dogoggora xiqqaa yoo raawwate:",
          ti: "ኣብ ተግባራዊ ፈተና ንእሽቶ ጌጋ እንተገበርካ፦",
        },
        choices: {
          en: ["Give up immediately", "Stay calm and continue safely", "Argue with the examiner", "Stop the car permanently"],
          am: ["ወዲያውኑ ይተዉ", "ተረጋጋት ይቀጥሉ", "ከፈታኙ ጋር ይከራከሩ", "መኪናውን ለዘላለም ያቁሙ"],
          om: ["Ammuma dhiisi", "Tasgabbi itti fufi", "Qormaataa waliin falmi", "Konkolaataa guutuu dhaabbi"],
          ti: ["ብቕልጡፍ ግደፍ", "ተረጋጋእ ቀጽል", "ምስ ፈታኒ ተቓለስ", "መኪና ንዘልኣለሙ ኣጽንሕ"],
        },
        answerIndex: 1,
      },
      {
        id: "ed3",
        prompt: {
          en: "Which item is essential to bring?",
          am: "የትኛው እቃ ያስፈልጋል?",
          om: "Meeshaa kam barbaachisa?",
          ti: "ኣየናይ ኣቕሓ ኣድላዪ እዩ?",
        },
        choices: {
          en: ["Only your phone", "Valid ID and required documents", "A second driver", "Cash for the examiner"],
          am: ["ስልክዎ ብቻ", "ትክክለኛ መታወቂያ እና አስፈላጊ ሰነዶች", "ሁለተኛ አሽከርካሪ", "ለፈታኙ ገንዘብ"],
          om: ["Bilbila qofa", "Eenyummaa sirrii fi sanadoota barbaachisoo", "Qondaalaa lammaffaa", "Maallaqa qormaataaf"],
          ti: ["ስልክኻ ጥራይ", "ቅኑዕ መለለዪ ንስነዳትን", "ካልኣይ መራሒ", "ገንዘብ ንፈታኒ"],
        },
        answerIndex: 1,
      },
    ],
  },
];
