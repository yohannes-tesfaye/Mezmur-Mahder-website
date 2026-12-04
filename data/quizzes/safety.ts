import type { QuizTopic } from "./road-signs";

/** TODO-VERIFY: Instructor should review all questions/answers/translations for accuracy. */
export const safetyTopic: QuizTopic = {
  id: "safety",
  title: { en: "Safety", am: "ደህንነት", om: "Nageenya", ti: "ድሕንነት" },
  description: {
    en: "Core habits that keep you and others safe on the road. TODO-VERIFY.",
    am: "እርስዎን እና ሌሎችን በመንገድ ላይ ደህንነት የሚጠብቁ ዋና ልምዶች። TODO-VERIFY።",
    om: "Amaloota kara irratti nageenya kee fi kaanee eegan. TODO-VERIFY.",
    ti: "ኣብ መንገዲ ድሕንነትካን ካልኦትን ዝሕሉ ቀንዲ ልምድታት። TODO-VERIFY።",
  },
  questions: [
    {
      id: "sf1",
      prompt: { en: "The safest following distance in dry conditions is often described as:", am: "በደረቅ ሁኔታ ደህንነቱ የተጠበቀ የመከተል ርቀት ብዙውን ጊዜ:", om: "Haala gogaa keessatti fageenya hordoffii nagaa:", ti: "ኣብ ንቑጽ ኩነታት ድሕንነት ዘለዎ ርሕቀት ምኽታል:" },
      choices: { en: ["Half a second", "At least 2–3 seconds", "One car length always", "Whatever feels close"], am: ["ግማሽ ሰከንድ", "ቢያንስ 2–3 ሰከንድ", "ሁልጊዜ አንድ መኪና ርዝመት", "የሚመች ርቀት"], om: ["Sekondii walakkaa", "Yoo xiqqaate sekondii 2–3", "Yeroo hunda dheerina tokko", "Kan sitti tole"], ti: ["ፍርቂ ሰከንድ", "እንተወሓደ 2–3 ሰከንድ", "ወትሩ ሓደ መኪና", "ዝምተኸን"] },
      answerIndex: 1,
    },
    {
      id: "sf2",
      prompt: { en: "Before changing lanes you should:", am: "ሌይን ከመቀየርዎ በፊት:", om: "Utuu fooyyee hin jijjiirin dura:", ti: "መስመር ቅድሚ ምቕያርካ:" },
      choices: { en: ["Only use mirrors", "Signal, check mirrors, and blind spot", "Speed up immediately", "Brake hard"], am: ["መስተዋቶችን ብቻ", "ሲግናል፣ መስተዋት እና የታወረ አካባቢ ማረጋገጥ", "ወዲያውኑ ፍጥነት መጨመር", "በጠንካራ መብሬክ"], om: ["Fuula qofa", "Mallattoo, fuula, iddoo duubaa mirkaneessuu", "Ammuma saffisa dabalu", "Cimsee dhaabbachuu"], ti: ["መስተዋት ጥራይ", "ሲግናል፣ መስተዋትን ዝተሸፈነ ቦታን ምርመራ", "ብቕልጡፍ ፍጥነት ምውሳኽ", "ብሓይሊ ምጽናሕ"] },
      answerIndex: 1,
    },
    {
      id: "sf3",
      prompt: { en: "At night, you should dip headlights for oncoming traffic to:", am: "በሌሊት ለሚመጡ ተሽከርካሪዎች የፊት መብራትን ለምን መቀነስ ያለብዎት?", om: "Halkan ibsaa fuula duraa maaliif xiqqeessita?", ti: "ብለይቲ ንዝመጹ ተሽከርካሪታት ብርሃን ቅድሚት ስለምንታይ ትቐንን?" },
      choices: { en: ["Save fuel", "Avoid dazzling other drivers", "Go faster", "It is not necessary"], am: ["ነዳጅ ለመቆጠብ", "ሌሎች አሽከርካሪዎች እንዳይሳተፉ ለማድረግ", "በፍጥነት ለመሄድ", "አያስፈልግም"], om: ["Boba'aa qusachuu", "Konkolaachisota biroo hin ajaa'anneef", "Saffisaan deemuuf", "Hin barbaachisu"], ti: ["ባእሲ ምቑጣብ", "ካልኦት መራሕቲ ከይዓወሩ", "ብፍጥነት ንኽትከይድ", "ኣይድለን"] },
      answerIndex: 1,
    },
    {
      id: "sf4",
      prompt: { en: "Drinking alcohol before driving is:", am: "ከመንዳት በፊት አልኮል መጠጣት:", om: "Osoo hin oofin alkoolii dhuguu:", ti: "ቅድሚ ምምራሕ ኣልኮል ምስቲ:" },
      choices: { en: ["Safe in small amounts", "Dangerous and illegal in many places", "Encouraged", "Only risky at night"], am: ["በትንሽ መጠን ደህንነቱ የተጠበቀ", "በብዙ ቦታ አደገኛ እና ህገወጥ", "የሚመከር", "በሌሊት ብቻ አደገኛ"], om: ["Hanga xiqqaa nagaa", "Bakka hedduutti balaa fi seera cabsaa", "Jajjabeessaa", "Halkan qofa balaa"], ti: ["ብንእሽቶ መጠን ድሕንነት ዘለዎ", "ኣብ ብዙሓት ቦታታት ኣደገኛን ሕገወጥን", "ይመኸር", "ብለይቲ ጥራይ ኣደገኛ"] },
      answerIndex: 1,
    },
    {
      id: "sf5",
      prompt: { en: "In heavy rain you should:", am: "በከባድ ዝናብ ምን ማድረግ አለብዎት?", om: "Bokkaa cimaa keessatti maal gochuu qabda?", ti: "ኣብ ከቢድ ዝናብ እንታይ ክትገብር ኣለካ?" },
      choices: { en: ["Drive faster", "Reduce speed and increase following distance", "Turn off lights", "Tailgate closely"], am: ["በፍጥነት መንዳት", "ፍጥነት መቀነስ እና የመከተል ርቀት መጨመር", "መብራቶችን ማጥፋት", "በቅርበት መከተል"], om: ["Saffisaan oofuu", "Saffisa hir'isuu fi fageenya dabaluu", "Ibsaa dhaamsuu", "Dhiyeenyaan hordofuu"], ti: ["ብፍጥነት ምምራሕ", "ፍጥነት ምቕናስን ርሕቀት ምውሳኽን", "መብራህቲ ምጥፋእ", "ብቕርበት ምኽታል"] },
      answerIndex: 1,
    },
    {
      id: "sf6",
      prompt: { en: "Fatigue while driving can be as dangerous as:", am: "በመንዳት ጊዜ ድካም እንደ ምን አደገኛ ሊሆን ይችላል?", om: "Dadhabbiin konkolaachisuu balaa:", ti: "ድኻም ኣብ ምምራሕ ከም እንታይ ኣደገኛ ክኸውን ይኽእል?" },
      choices: { en: ["Listening to music", "Impaired driving (e.g. alcohol/drugs)", "Opening a window", "Using AC"], am: ["ሙዚቃ ማዳመጥ", "የተጎዳ አሽከርካሪነት (ለምሳሌ አልኮል/መድሃኒት)", "መስኮት መክፈት", "AC መጠቀም"], om: ["Muuziqaa dhaggeeffachuu", "Konkolaachisaa miidhamuu (fkn alkoolii)", "Foddaa banaa", "AC fayyadamuu"], ti: ["ሙዚቃ ምስማዕ", "ዝተጎድአ ምምራሕ (ንኣብነት ኣልኮል)", "መስኮት ምኽፋት", "AC ምጥቃም"] },
      answerIndex: 1,
    },
    {
      id: "sf7",
      prompt: { en: "Children in vehicles should:", am: "በተሽከርካሪ ውስጥ ያሉ ልጆች ምን ማድረግ አለባቸው?", om: "Ijoolleen konkolaataa keessatti maal gochuu qabu?", ti: "ኣብ ተሽከርካሪ ዘለዉ ኣብነት ኣብነት እንታይ ክገብሩ ኣለዎም?" },
      choices: { en: ["Sit in front without restraint", "Use appropriate child restraints/seats by age/size", "Stand in the car", "Sit on laps in front"], am: ["በፊት ያለ ጥበቃ መቀመጥ", "በእድሜ/መጠን ተስማሚ የልጅ እገዳ/መቀመጫ መጠቀም", "በመኪና ውስጥ መቆም", "በፊት በጉልበት ላይ መቀመጥ"], om: ["Fuuldura utuu hin to'atamin taa'uu", "Umrii/hammamummaan mijataa ta'e fayyadamuu", "Konkolaataa keessatti dhaabbachuu", "Fuuldura irra taa'uu"], ti: ["ቅድሚት ብዘይ ምቁጽጻር ምቕመጥ", "ብዕድመ/መጠን ዝሰማማዕ ምቁጽጻር ምጥቃም", "ኣብ መኪና ምቁጽጻር", "ቅድሚት ኣብ ኣእጋር ምቕመጥ"] },
      answerIndex: 1,
    },
    {
      id: "sf8",
      prompt: { en: "When you feel drowsy while driving you should:", am: "በመንዳት ጊዜ እንቅልፍ ሲይዝዎት ምን ማድረግ አለብዎት?", om: "Konkolaachisuu yeroo hirribni sitti dhufee maal gochuu qabda?", ti: "ኣብ ምምራሕ ድቃስ ምስ ዝመጸካ እንታይ ክትገብር ኣለካ?" },
      choices: { en: ["Open windows and continue", "Stop in a safe place and rest", "Drink alcohol to relax", "Speed up to finish faster"], am: ["መስኮቶችን ከፍተው መቀጠል", "በደህና ቦታ መቆም እና መዝናናት", "ለመዝናናት አልኮል መጠጣት", "በፍጥነት ለመጨረስ ፍጥነት መጨመር"], om: ["Foddaa banaa itti fufuu", "Iddoo nageenyaatti dhaabatee boqachuu", "Alkoolii dhuguu", "Dafee xumuruuf saffisa dabalu"], ti: ["መስኮታት ክፉት ጌርካ ምቕጻል", "ኣብ ድሕንነት ዘለዎ ቦታ ምጽናሕን ምዕራፍን", "ኣልኮል ምስቲ ምዕራፍ", "ብፍጥነት ንምውዳእ ፍጥነት ምውሳኽ"] },
      answerIndex: 1,
    },
    {
      id: "sf9",
      prompt: { en: "Using headlights in fog is usually:", am: "በጭጋግ ውስጥ የፊት መብራት መጠቀም ብዙውን ጊዜ:", om: "Halkan fuula dukkana keessatti:", ti: "ኣብ ጭጋግ መብራህቲ ቅድሚት ምጥቃም መብዛሕትኡ ግዜ:" },
      choices: { en: ["Harmful", "Helpful when used correctly (fog lights if available)", "Forbidden always", "Only for decoration"], am: ["ጎጂ", "በትክክል ሲጠቀሙ አጋዥ (የጭጋግ መብራት ካለ)", "ሁልጊዜ የተከለከለ", "ለማስጌጥ ብቻ"], om: ["Miidhaa", "Sirriitti fayyadamuu gargaara (ibsaa dukkanaa yoo jiraate)", "Yeroo hunda dhorkaa", "Miidhaginaaf qofa"], ti: ["ጎዳእ", "ብትኽክል ምስ ተጠቒምካ ሓጋዚ (መብራህቲ ጭጋግ እንተሎ)", "ወትሩ ክልኩል", "ንስነ ጽባቐ ጥራይ"] },
      answerIndex: 1,
    },
    {
      id: "sf10",
      prompt: { en: "Defensive driving means:", am: "የመከላከያ አሽከርካሪነት ማለት:", om: "Konkolaachisuu of eeggannoo maal jechuu dha?", ti: "ምምራሕ ተኸላኺል ማለት:" },
      choices: { en: ["Driving aggressively", "Anticipating hazards and staying ready to react", "Ignoring others", "Always speeding"], am: ["በጥቃት መንዳት", "አደጋዎችን መጠበቅ እና ለምላሽ መዘጋጀት", "ሌሎችን ችላ ማለት", "ሁልጊዜ ፍጥነት"], om: ["Akka malee oofuu", "Balaa eeguu fi deebi'uu qophaa'uu", "Warra kaan dhiisuu", "Yeroo hunda saffisaa"], ti: ["ብጽንዓት ምምራሕ", "ኣደጋታት ምጽባይን ንመልሲ ምድላውን", "ካልኦት ምጥፋእ", "ወትሩ ፍጥነት"] },
      answerIndex: 1,
    },
  ],
};
