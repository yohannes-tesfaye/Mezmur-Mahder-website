import type { QuizQuestion, QuizTopic } from "./road-signs";

/** TODO-VERIFY: Instructor should review all questions/answers/translations for accuracy. */
export const rulesOfRoadTopic: QuizTopic = {
  id: "rules-of-road",
  title: { en: "Rules of the Road", am: "የመንገድ ደንቦች", om: "Seera Karaa", ti: "ሕግታት መንገዲ" },
  description: {
    en: "Right of way, lane discipline, intersections, and everyday rules. TODO-VERIFY.",
    am: "የመብት ቅደም ተከተል፣ የመስመር ትእዛዝ፣ መስቀለኛ መንገዶች እና ዕለታዊ ደንቦች። TODO-VERIFY።",
    om: "Mirga karaa, ajaja fooyyee, walqunnamtii karaawwanii fi seera guyyaa guyyaa. TODO-VERIFY.",
    ti: "መሰል መንገዲ፣ ስርዓት መስመር፣ መርበብ መንገድን መዓልታዊ ሕግታትን። TODO-VERIFY።",
  },
  questions: [
    {
      id: "ror1",
      prompt: { en: "At an uncontrolled intersection, who generally goes first?", am: "ቁጥጥር በሌለበት መስቀለኛ መንገድ በአጠቃላይ ማን መጀመሪያ ይሄዳል?", om: "Walqunnamtii to'annaa hin qabne irratti eenyutu dursee deema?", ti: "ብዘይ ቁጽጽር መርበብ መንገድ መብዛሕትኡ ግዜ መን ቀዳማይ ይኸይድ?" },
      choices: { en: ["The larger vehicle", "The vehicle on the right (common rule)", "Whoever honks first", "The fastest driver"], am: ["ትልቁ ተሽከርካሪ", "በቀኝ ያለው ተሽከርካሪ (የተለመደ ደንብ)", "መጀመሪያ የሚያጮህ", "ፈጣኑ አሽከርካሪ"], om: ["Konkolaataa guddaa", "Konkolaataa mirga jiru (seera beekamaa)", "Kan dursee hornitii godhu", "Konkolaachisaa saffisaa"], ti: ["ዓቢ ተሽከርካሪ", "ድሕሪ የማን ዘሎ ተሽከርካሪ (ልሙድ ሕጊ)", "መጀመርታ ዝሆንክ እቲ", "ፈጣን መራሒ"] },
      answerIndex: 1,
      explanation: { en: "Many countries use 'give way to the right'; always follow local law. TODO-VERIFY.", am: "ብዙ ሀገሮች 'ወደ ቀኝ መስጠት' ይጠቀማሉ፤ ሁልጊዜ የአካባቢ ህግን ይከተሉ። TODO-VERIFY።", om: "Biyyoonni hedduun 'mirgaaf karaa kenni' fayyadamu; seera naannoo hordofi. TODO-VERIFY.", ti: "ብዙሓት ሃገራት 'ንየማን መንገዲ ምሃብ' ይጥቀሙ; ሕጊ ከባቢ ተኸታተል። TODO-VERIFY።" },
    },
    {
      id: "ror2",
      prompt: { en: "When an emergency vehicle with lights/siren approaches, you should:", am: "አደጋ ጊዜ ተሽከርካሪ መብራት/ሳይረን ይዞ ሲመጣ ምን ማድረግ አለብዎት?", om: "Konkolaataan hatattamaa ibsaa/sayireenii qabu yoo dhufe maal gochuu qabda?", ti: "ናይ ህጹጽ ግዜ ተሽከርካሪ ብርሃን/ሳይረን ምስ መጸ እንታይ ክትገብር ኣለካ?" },
      choices: { en: ["Speed up to get out of way", "Pull over safely and stop if required", "Ignore it", "Follow closely behind"], am: ["መንገድ ለመስጠት ፍጥነት መጨመር", "ደህንነቱ በተጠበቀ መንገድ መወጣት እና አስፈላጊ ከሆነ ማቆም", "ችላ ማለት", "በቅርበት መከተል"], om: ["Karaa baafachuuf saffisa dabalu", "Nageenyaan gara karaa gubbaa ba'i yoo barbaachise dhaabi", "Dhiisi", "Dhiyeenyaan hordofi"], ti: ["መንገዲ ንምሃብ ፍጥነት ምውሳኽ", "ብድሕንነት ናብ ጎድኒ ምውጻእን ኣድላዪ እንተኮይኑ ምጽናሕን", "ምጥፋእ", "ብቕርበት ምኽታል"] },
      answerIndex: 1,
    },
    {
      id: "ror3",
      prompt: { en: "Solid white lane lines usually mean:", am: "የተጠናከረ ነጭ የመስመር መስመሮች ብዙውን ጊዜ ምን ማለት ነው?", om: "Sarara adii cimaa yeroo baay'ee maal jechuu dha?", ti: "ጽኑዕ ጻዕዳ መስመር መብዛሕትኡ ግዜ እንታይ ማለት እዩ?" },
      choices: { en: ["Lane change is encouraged", "You should not cross the line", "Passing is required", "It is a parking lane"], am: ["የመስመር ለውጥ ይመከራል", "መስመሩን ማቋረጥ የለብዎትም", "ማለፍ ያስፈልጋል", "የፓርኪንግ መስመር ነው"], om: ["Jijjiirraa fooyyee gorfama", "Sarara hin ce'in", "Darbuun barbaachisa", "Fooyyee paarkii dha"], ti: ["ምቕያር መስመር ይመኸር", "መስመር ኣይትሓልፍ", "ምሕላፍ ኣድላዪ", "መስመር ምጽናሕ እዩ"] },
      answerIndex: 1,
    },
    {
      id: "ror4",
      prompt: { en: "When turning left at an intersection, you should generally:", am: "በመስቀለኛ መንገድ ወደ ግራ ሲዞሩ በአጠቃላይ ምን ማድረግ አለብዎት?", om: "Walqunnamtii irratti gara bitaatti yoo garagalte maal gochuu qabda?", ti: "ኣብ መርበብ መንገዲ ናብ ጸጋም ክትዞር ምን ክትገብር ኣለካ?" },
      choices: { en: ["Turn from the rightmost lane", "Turn from the leftmost lane when safe", "Always turn wide into any lane", "Never yield to oncoming traffic"], am: ["ከቀኝ በጣም ያለው መስመር መዞር", "ደህንነቱ በተጠበቀ ጊዜ ከግራ በጣም ካለው መስመር መዞር", "ሁልጊዜ ወደ ማንኛውም መስመር በሰፊው መዞር", "ለሚመጣው ትራፊክ በፍጹም አለመስጠት"], om: ["Fooyyee mirga irraa garagalu", "Yeroo nagaa ta'etti fooyyee bitaa irraa garagalu", "Yeroo hunda gara fooyyee kamiyyuu bal'inaan garagalu", "Gonkumaa karaa dhufuuf hin kennin"], ti: ["ካብ የማናይ መስመር ምዝዋር", "ምስ ድሕንነት ካብ ጸጋማይ መስመር ምዝዋር", "ወትሩ ናብ ዝኾነ መስመር ሰፊሕ ምዝዋር", "ፈጺምካ ንዝመጽእ ትራፊክ ኣይትሃብ"] },
      answerIndex: 1,
    },
    {
      id: "ror5",
      prompt: { en: "A yellow traffic light means:", am: "ቢጫ የትራፊክ መብራት ምን ማለት ነው?", om: "Ibsi sarara keellaa maal jechuu dha?", ti: "ቢጫ መብራህቲ ትራፊክ እንታይ ማለት እዩ?" },
      choices: { en: ["Speed up to clear", "Prepare to stop if safe", "Stop immediately always", "Ignore it"], am: ["ለማለፍ ፍጥነት መጨመር", "ደህንነቱ ቢጠበቅ ለማቆም መዘጋጀት", "ሁልጊዜ ወዲያውኑ ማቆም", "ችላ ማለት"], om: ["Darbachuuf saffisa dabalu", "Yeroo nagaa ta'etti dhaabbachuuf qophaa'i", "Yeroo hunda ammuma dhaabbachuu", "Dhiisuu"], ti: ["ንምሕላፍ ፍጥነት ምውሳኽ", "ምስ ድሕንነት ንምጽናሕ ተዳሉ", "ወትሩ ብቕልጡፍ ምጽናሕ", "ምጥፋእ"] },
      answerIndex: 1,
    },
    {
      id: "ror6",
      prompt: { en: "Using a mobile phone while driving (unless hands-free by law) is:", am: "በመኪና ሲነዱ ሞባይል መጠቀም (በህግ ካልተፈቀደ በስተቀር):", om: "Konkolaachisuu yeroo bilbila fayyadamuu (seeraan eeyyamame malee):", ti: "ኣብ ምምራሕ ስልኪ ምጥቃም (ብሕጊ እንተዘይፍቀደ):" },
      choices: { en: ["Always safe", "Often illegal and dangerous", "Required by law", "Recommended"], am: ["ሁልጊዜ ደህንነቱ የተጠበቀ", "ብዙ ጊዜ ህገወጥ እና አደገኛ", "በህግ የሚያስፈልግ", "የሚመከር"], om: ["Yeroo hunda nagaa", "Yeroo baay'ee seera cabsaa fi balaa", "Seeraan barbaachisa", "Gorfama"], ti: ["ወትሩ ድሕንነት ዘለዎ", "መብዛሕትኡ ግዜ ሕገወጥን ኣደገኛን", "ብሕጊ ዘድሊ", "ዝመኸረ"] },
      answerIndex: 1,
    },
    {
      id: "ror7",
      prompt: { en: "In roundabouts you typically:", am: "በክብ መንገድ (roundabout) ብዙውን ጊዜ:", om: "Naannoo geengoo irratti yeroo baay'ee:", ti: "ኣብ ክቢ መንገዲ መብዛሕትኡ ግዜ:" },
      choices: { en: ["Enter without yielding", "Yield to traffic already in the roundabout", "Always stop inside", "Drive the wrong way"], am: ["ሳይሰጡ መግባት", "ቀድሞ በውስጥ ላለው ትራፊክ መስጠት", "ሁልጊዜ ውስጥ መቆም", "ትክክል ባልሆነ አቅጣጫ መንዳት"], om: ["Utuu hin kennin seenu", "Karaa keessa jiraniif karaa kenni", "Yeroo hunda keessa dhaabbachuu", "Karaa dogoggoraa oofu"], ti: ["ብዘይ ምሃብ ምእታው", "ኣብ ውሽጢ ዘሎ ትራፊክ መንገዲ ምሃብ", "ወትሩ ኣብ ውሽጢ ምጽናሕ", "ብጌጋ ኣንፈት ምምራሕ"] },
      answerIndex: 1,
    },
    {
      id: "ror8",
      prompt: { en: "Seat belts should be worn:", am: "የደህንነት ቀበቶ መልበስ ያለበት:", om: "Saffisa nagaa:", ti: "ቀበቶ ድሕንነት ክትለበስ ኣለካ:" },
      choices: { en: ["Only on highways", "By all occupants when required by law", "Only drivers", "Only at night"], am: ["በሀይዌይ ብቻ", "በህግ በሚፈለግበት ጊዜ ሁሉም ተሳፋሪዎች", "አሽከርካሪዎች ብቻ", "በሌሊት ብቻ"], om: ["Karaa guddaa qofa", "Seeraan yoo barbaachise namoonni hundi", "Konkolaachisootaa qofa", "Halkan qofa"], ti: ["ኣብ ዓባይ መንገዲ ጥራይ", "ብሕጊ ምስ ዘድሊ ኩሎም ተሳፋሪታት", "መራሕቲ ጥራይ", "ብለይቲ ጥራይ"] },
      answerIndex: 1,
    },
    {
      id: "ror9",
      prompt: { en: "When passing another vehicle you should:", am: "ሌላ ተሽከርካሪ ሲያልፉ ምን ማድረግ አለብዎት?", om: "Konkolaataa biraa yoo darbitu maal gochuu qabda?", ti: "ካልእ ተሽከርካሪ ክትሓልፍ ከለኻ እንታይ ክትገብር ኣለካ?" },
      choices: { en: ["Pass on the shoulder", "Only pass where legal and safe", "Pass in blind curves", "Always pass on the right"], am: ["በጎን መንገድ ማለፍ", "በህጋዊ እና ደህንነቱ በተጠበቀ ቦታ ብቻ ማለፍ", "በታወረ ጠመዝማዛ ማለፍ", "ሁልጊዜ ከቀኝ ማለፍ"], om: ["Gara cinaa darbuu", "Iddoo seeraan hayyamame fi nageenya qofa darbuu", "Moggaa hin argamne keessa darbuu", "Yeroo hunda mirga darbuu"], ti: ["ኣብ ጎድኒ ምሕላፍ", "ኣብ ብሕጊ ዝፍቀድን ድሕንነት ዘለዎን ጥራይ ምሕላፍ", "ኣብ ዝተሸፈነ መዓጹር ምሕላፍ", "ወትሩ ካብ የማን ምሕላፍ"] },
      answerIndex: 1,
    },
    {
      id: "ror10",
      prompt: { en: "At a pedestrian crossing with people waiting, you must:", am: "ሰዎች እየጠበቁ በሚገኝ የእግረኛ መሻገሪያ ምን ማድረግ አለብዎት?", om: "Ce'umsa deemtuutti namoonni eegaa jiran yoo jiru maal gochuu qabda?", ti: "ሰባት ኣብ ዝጽበዩሉ መሻገሪ እግረኛ እንታይ ክትገብር ኣለካ?" },
      choices: { en: ["Honk to make them hurry", "Stop and let them cross safely", "Drive around them quickly", "Speed up"], am: ["እንዲፈጥኑ ሆንክ ማድረግ", "መቆም እና ደህንነታቸው እንዲጠበቅ ማድረግ", "በፍጥነት ማለፍ", "ፍጥነት መጨመር"], om: ["Ariifachiisuuf hornitii", "Dhaabi fi nageenyaan akka ce'an godhi", "Saffisaatiin naannoo isaanii darbuu", "Saffisa dabalu"], ti: ["ንኽቸኵሉ ሆንክ ምግባር", "ጽናሕን ብድሕንነት ክሓልፉ ግበርን", "ብፍጥነት ምውጻእ", "ፍጥነት ምውሳኽ"] },
      answerIndex: 1,
    },
  ],
};
