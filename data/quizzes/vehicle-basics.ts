import type { QuizTopic } from "./road-signs";

/** TODO-VERIFY: Instructor should review all questions/answers/translations for accuracy. */
export const vehicleBasicsTopic: QuizTopic = {
  id: "vehicle-basics",
  title: { en: "Vehicle Basics", am: "የተሽከርካሪ መሰረታዊ ነገሮች", om: "Bu'uura Konkolaataa", ti: "መሰረታዊ ነገራት ተሽከርካሪ" },
  description: {
    en: "Controls, instruments, tires, and basic maintenance awareness. TODO-VERIFY.",
    am: "መቆጣጠሪያዎች፣ መሳሪያዎች፣ ጎማዎች እና መሰረታዊ ጥገና ግንዛቤ። TODO-VERIFY።",
    om: "To'annoo, meeshaalee, taayirootaa fi beekumsa suphaa bu'uuraa. TODO-VERIFY.",
    ti: "መቆጻጸርታት፣ መሳርሒታት፣ ጎማታትን መሰረታዊ ጽገና ምፍላጥን። TODO-VERIFY።",
  },
  questions: [
    {
      id: "vb1",
      prompt: { en: "Before driving, you should check:", am: "ከመንዳት በፊት ምን ማረጋገጥ አለብዎት?", om: "Osoo hin oofin dura maal mirkaneessuu qabda?", ti: "ቅድሚ ምምራሕ እንታይ ክትረጋግጽ ኣለካ?" },
      choices: { en: ["Only fuel", "Fuel, tires, lights, and mirrors", "Only music", "Nothing"], am: ["ነዳጅ ብቻ", "ነዳጅ፣ ጎማዎች፣ መብራቶች እና መስተዋቶች", "ሙዚቃ ብቻ", "ምንም"], om: ["Boba'aa qofa", "Boba'aa, taayiroo, ibsaa fi fuula", "Muuziqaa qofa", "Homaa"], ti: ["ባእሲ ጥራይ", "ባእሲ፣ ጎማታት፣ መብራህቲን መስተዋትን", "ሙዚቃ ጥራይ", "ምንም"] },
      answerIndex: 1,
    },
    {
      id: "vb2",
      prompt: { en: "What does the temperature warning light often indicate?", am: "የሙቀት ማስጠንቀቂያ መብራት ብዙውን ጊዜ ምን ያሳያል?", om: "Ibsi akeekkachiisaa ho'inaa yeroo baay'ee maal agarsiisa?", ti: "መብራህቲ መጠንቀቕታ ሙቐት መብዛሕትኡ ግዜ እንታይ የርኢ?" },
      choices: { en: ["Low fuel", "Engine overheating risk", "Flat tire", "Door open"], am: ["ነዳጅ አለመኖር", "የሞተር ሙቀት መጨመር አደጋ", "የተቦረቦረ ጎማ", "በር ክፍት"], om: ["Boba'aa dhabuu", "Balaa ho'ina injinarraa", "Taayiroo barbade", "Balbala banaa"], ti: ["ባእሲ ምጉዳል", "ሙቐት ሞተር ምውሳኽ ኣደጋ", "ዝተሰብረ ጎማ", "ማዕጾ ክፉት"] },
      answerIndex: 1,
    },
    {
      id: "vb3",
      prompt: { en: "Tire pressure should be checked:", am: "የጎማ ግፊት መመርመር ያለበት:", om: "Dhiibbaa taayiroo:", ti: "ጽፍሒ ጎማ ክትመርምር ኣለካ:" },
      choices: { en: ["Only when visibly flat", "Regularly, including spare if applicable", "Never", "Once a year"], am: ["በግልጽ ሲቦረቦር ብቻ", "በመደበኛነት፣ ተጨማሪ ጎማም ካለ", "በፍጹም አይደለም", "በዓመት አንድ ጊዜ"], om: ["Yeroo mul'atu qofa", "Yeroo hunda, taayiroo dabalataa dabalatee", "Gonkumaa", "Waggaa tokko"], ti: ["ርኡይ ምስ ዝኸውን ጥራይ", "ብመደበኛ፣ ተወሰኽቲ ጎማ እንተሎ", "ፈጺምካ", "ብዓመት ሓደ ግዜ"] },
      answerIndex: 1,
    },
    {
      id: "vb4",
      prompt: { en: "The purpose of rearview and side mirrors is to:", am: "የኋላ እና የጎን መስተዋቶች ዓላማ:", om: "Kaayyoo fuula duubaa fi cinaa:", ti: "ዕላማ መስተዋት ድሕሪትን ጎድኒን:" },
      choices: { en: ["Look stylish", "Monitor traffic around your vehicle", "Replace looking over shoulder completely", "Only check passengers"], am: ["ቆንጆ ለመምሰል", "በተሽከርካሪዎ ዙሪያ ያለውን ትራፊክ መከታተል", "ትከሻ ማየትን ሙሉ በሙሉ መተካት", "ተሳፋሪዎችን ብቻ ማረጋገጥ"], om: ["Miidhaginaaf", "Trafikaa naannoo konkolaataa hordofuu", "Ilaalcha gatiittii guutummaatti bakka buusuu", "Imaltoota qofa ilaaluu"], ti: ["ስነ ጽባቐ ንምርኣይ", "ኣብ ዙርያ ተሽከርካሪ ትራፊክ ምክትታል", "ምርኣይ ክሳድ ምሉእ ብምሉእ ምትካእ", "ተሳፋሪታት ጥራይ ምርመራ"] },
      answerIndex: 1,
    },
    {
      id: "vb5",
      prompt: { en: "If your brakes feel weak, you should:", am: "ብሬኮችዎ ደካማ ከሆኑ ምን ማድረግ አለብዎት?", om: "Bireekii dadhabaa yoo sitti dhaga'ame maal gochuu qabda?", ti: "ብሬክኻ ድኻም እንተሰመዐካ እንታይ ክትገብር ኣለካ?" },
      choices: { en: ["Drive faster", "Have them inspected by a professional", "Ignore it", "Add water to brakes"], am: ["በፍጥነት መንዳት", "በባለሙያ እንዲመረመሩ ማድረግ", "ችላ ማለት", "ወደ ብሬክ ውሃ መጨመር"], om: ["Saffisaan oofuu", "Ogeessaatiin sakatta'isuu", "Dhiisuu", "Bireekiitti bishaan dabaluu"], ti: ["ብፍጥነት ምምራሕ", "ብሞያዊ ክምርመር ምግባር", "ምጥፋእ", "ናብ ብሬክ ማይ ምውሳኽ"] },
      answerIndex: 1,
    },
    {
      id: "vb6",
      prompt: { en: "Headlights should be used:", am: "የፊት መብራቶች መጠቀም ያለባቸው:", om: "Ibsaa fuula:", ti: "መብራህቲ ቅድሚት ክትጥቀመሉ ኣለካ:" },
      choices: { en: ["Only at noon", "In low visibility or at night as required", "Never", "Only when raining"], am: ["በቀትር ብቻ", "በዝተገለጸ ጊዜ በትንሽ እይታ ወይም በሌሊት", "በፍጹም አይደለም", "በዝናብ ብቻ"], om: ["Sa'aatii walakkaa qofa", "Yeroo mul'anni xiqqaate ykn halkanii", "Gonkumaa", "Bokkaa qofa"], ti: ["መፎ ጥራይ", "ርእይቶ ምስ ዝተወሓደ ወይ ብለይቲ", "ፈጺምካ", "ብዝናብ ጥራይ"] },
      answerIndex: 1,
    },
    {
      id: "vb7",
      prompt: { en: "What is the function of turn signals?", am: "የመታጠፊያ ሲግናሎች ተግባር ምንድን ነው?", om: "Faayidaan mallattoo garagalchaa maal?", ti: "ተግባር ምልክት ምዝዋር እንታይ እዩ?" },
      choices: { en: ["To decorate the car", "To communicate your intended direction", "To flash randomly", "To replace mirrors"], am: ["መኪናውን ለማስጌጥ", "የሚፈልጉትን አቅጣጫ ለማሳወቅ", "በዘፈቀደ ለማብራት", "መስተዋቶችን ለመተካት"], om: ["Miidhaginaaf", "Karaa dhaqu barbaadde ibsuu", "Akkuma fedhe ibsuu", "Fuula bakka buusuu"], ti: ["መኪና ምስልላይ", "ዝደሊኻዮ ኣንፈት ምፍላጥ", "ብሃንደበት ምብራህ", "መስተዋት ምትካእ"] },
      answerIndex: 1,
    },
    {
      id: "vb8",
      prompt: { en: "Engine oil level should be:", am: "የሞተር ዘይት መጠን መሆን ያለበት:", om: "Sadarkaan zayitaa injinarraa:", ti: "መጠን ዘይቲ ሞተር ከምኡ ክኸውን ኣለዎ:" },
      choices: { en: ["Never checked", "Checked periodically per manual", "Always empty", "Only when engine smokes"], am: ["በፍጹም አለመመርመር", "በመመሪያ መሰረት በየጊዜው መመርመር", "ሁልጊዜ ባዶ", "ሞተር ጭስ ሲያወጣ ብቻ"], om: ["Gonkumaa hin sakatta'amu", "Kitaaba qajeelfamaa keessatti yeroo yerootti sakatta'uu", "Yeroo hunda duwwaa", "Injinarri aara baasu qofa"], ti: ["ፈጺምካ ኣይትመርመር", "ብመምርሒ መጽሓፍ ኣብ ግዜ ምመርመር", "ወትሩ ባዶ", "ሞተር ጢስ ምስ ዝወጽእ ጥራይ"] },
      answerIndex: 1,
    },
    {
      id: "vb9",
      prompt: { en: "If a warning light stays on, you should:", am: "የማስጠንቀቂያ መብራት ከበራ እና ካልጠፋ ምን ማድረግ አለብዎት?", om: "Ibsi akeekkachiisaa yoo boba'e maal gochuu qabda?", ti: "መብራህቲ መጠንቀቕታ እንተበርሐ እንታይ ክትገብር ኣለካ?" },
      choices: { en: ["Cover it with tape", "Consult the manual/service soon", "Ignore forever", "Remove the battery"], am: ["በሴሎፍቴፕ መሸፈን", "መመሪያውን ማንበብ ወይም አገልግሎት መፈለግ", "ለዘላለም ችላ ማለት", "ባትሪውን ማውጣት"], om: ["Teepiin haguuguu", "Kitaaba ykn tajaajila dafee ilaaluu", "Bara baraan dhiisuu", "Baatirii baasuu"], ti: ["ብቴፕ ምሽፋን", "መምርሒ ምንባብ ወይ ኣገልግሎት ምድላይ", "ንዘልኣለም ምጥፋእ", "ባትሪ ምውጻእ"] },
      answerIndex: 1,
    },
    {
      id: "vb10",
      prompt: { en: "Windshield wipers are mainly used for:", am: "የመስታወት ማጽጃዎች በዋነኛነት የሚጠቅሙት:", om: "Haquu foddaa:", ti: "ማጽጃ መስታወት ብቐንዲ ክትጥቀመሉ ኣለካ:" },
      choices: { en: ["Cleaning mirrors only", "Improving visibility in rain/dirt", "Decorating", "Cooling the engine"], am: ["መስተዋቶችን ብቻ ማጽዳት", "በዝናብ/ቆሻሻ ውስጥ እይታን ማሻሻል", "ማስጌጥ", "ሞተሩን ማቀዝቀዝ"], om: ["Fuula qofa qulqulleessuu", "Bokkaa/firaashii keessatti mul'annoo fooyyessuu", "Miidhaginaa", "Injinarra qabbanaasuu"], ti: ["መስተዋት ጥራይ ምጽራይ", "ኣብ ዝናብ/ሓመድ ርእይቶ ምምሕያሽ", "ምስልላይ", "ሞተር ምቅዝዛዝ"] },
      answerIndex: 1,
    },
  ],
};
