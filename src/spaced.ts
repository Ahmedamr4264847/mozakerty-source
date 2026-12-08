// A short review passage inside every day: it carries only words met 3, 7 and 14 days back,
// so the earlier vocabulary comes round again without adding a single day to any level. These
// passages are extra: they are not part of a day's new words and nothing is counted from them.
import type { OxPassage } from './oxfordData';

export const SPACED: Record<string, Record<string, OxPassage>> = {
  "B2B": {
 "8": {
  "id": "b2br8",
  "title": "مراجعة: كلمات من يوم 1، يوم 5",
  "topic": "",
  "text": "The company opened its hiring in March and every applicant sent a short letter before the deadline. They wanted a skilled worker, not a famous one, because a good recruit learns the language of the office in a month. The coverage took eleven minutes, and a spokesman answered with one line. A spokeswoman for the company said the same thing an hour later, and the spokesperson of the ministry said nothing at all.",
  "targets": [
   "applicant",
   "deadline",
   "skilled",
   "recruit",
   "coverage",
   "spokesman",
   "spokeswoman",
   "spokesperson"
  ],
  "ar": {
   "applicant": "متقدم للوظيفة",
   "deadline": "الموعد النهائي",
   "skilled": "ماهر",
   "recruit": "يوظّف شخص / موظف جديد",
   "coverage": "التغطية",
   "spokesman": "المتحدث باسم",
   "spokeswoman": "متحدثة رسمية",
   "spokesperson": "المتحدث باسم الجهة"
  }
 },
 "9": {
  "id": "b2br9",
  "title": "مراجعة: كلمات من يوم 2، يوم 6",
  "topic": "",
  "text": "Nothing in the old market is affordable for a family of five, so people wait for the Friday bargain. A stall near the gate sells furniture, and the dealer asks for a deposit before he loads the truck. The input comes from a phone, and the format of the file has to be right before I insert it into the database. One bug in the old version could delete a whole index, so I keep an attachment of every report in a second folder.",
  "targets": [
   "affordable",
   "bargain",
   "stall",
   "dealer",
   "deposit",
   "input",
   "format",
   "insert",
   "database",
   "bug",
   "delete",
   "index",
   "attachment"
  ],
  "ar": {
   "affordable": "في متناول اليد / سعره معقول",
   "bargain": "صفقة رخيصة / يساوم",
   "stall": "كشك / بسطة",
   "dealer": "تاجر بيبيع ويشتري",
   "deposit": "مقدم حجز / عربون",
   "input": "المدخلات",
   "format": "صيغة الملف",
   "insert": "يُدخل / يحط جوه",
   "database": "قاعدة بيانات",
   "bug": "خطأ برمجي",
   "delete": "يمسح",
   "index": "فهرس",
   "attachment": "مرفق"
  }
 },
 "10": {
  "id": "b2br10",
  "title": "مراجعة: كلمات من يوم 3، يوم 7",
  "topic": "",
  "text": "The rental in the suburb was cheap because the basement was wet and the corridor had no window. The accommodation comes with two rooms, and the owner agreed to accommodate a small family for a year. Our hypothesis was simple: one compound in the acid changes the tissue. The biological part was easy to see under the lens, and a genetic test showed which gene was responsible.",
  "targets": [
   "rental",
   "suburb",
   "basement",
   "corridor",
   "accommodation",
   "accommodate",
   "hypothesis",
   "compound",
   "acid",
   "tissue",
   "biological",
   "genetic",
   "gene"
  ],
  "ar": {
   "rental": "إيجار",
   "suburb": "ضاحية",
   "basement": "قبو / بدروم",
   "corridor": "ممر",
   "accommodation": "مكان إقامة / سكن",
   "accommodate": "يستوعب / يوفّر مكان",
   "hypothesis": "فرضية",
   "compound": "مركّب",
   "acid": "حمض",
   "tissue": "نسيج",
   "biological": "بيولوجي",
   "genetic": "وراثي / جيني",
   "gene": "جين"
  }
 },
 "11": {
  "id": "b2br11",
  "title": "مراجعة: كلمات من يوم 4، يوم 8",
  "topic": "",
  "text": "The offender had robbed a small shop twice, and the theft of a phone was the smallest charge. A cop on the corner saw the robbery and wrote it down. The ambulance arrived in nine minutes and the clinic had one free bed. The physician wrote a prescription, the pharmacy sent the medication in an hour, and the surgeon came to explain the plan.",
  "targets": [
   "offender",
   "rob",
   "theft",
   "cop",
   "robbery",
   "ambulance",
   "clinic",
   "physician",
   "pharmacy",
   "medication",
   "surgeon"
  ],
  "ar": {
   "offender": "المذنب / اللي عمل الجريمة",
   "rob": "يسرق من حد",
   "theft": "سرقة",
   "cop": "شرطي",
   "robbery": "سطو / سرقة بالإكراه",
   "ambulance": "عربية إسعاف",
   "clinic": "عيادة",
   "physician": "طبيب باطنة",
   "pharmacy": "صيدلية",
   "medication": "دواء",
   "surgeon": "جرّاح"
  }
 },
 "12": {
  "id": "b2br12",
  "title": "مراجعة: كلمات من يوم 5، يوم 9",
  "topic": "",
  "text": "The coverage took eleven minutes, and a spokesman answered with one line. A spokeswoman for the company said the same thing an hour later, and the spokesperson of the ministry said nothing at all. Agriculture in the south depends on one well, and a drought in the third year left the wheat short. The organic farm beside the river is small, but its soil feeds a whole ecosystem: the habitat of the birds and the insects that keep the fields alive.",
  "targets": [
   "coverage",
   "spokesman",
   "spokeswoman",
   "spokesperson",
   "agriculture",
   "drought",
   "wheat",
   "organic",
   "ecosystem",
   "habitat"
  ],
  "ar": {
   "coverage": "التغطية",
   "spokesman": "المتحدث باسم",
   "spokeswoman": "متحدثة رسمية",
   "spokesperson": "المتحدث باسم الجهة",
   "agriculture": "الزراعة",
   "drought": "جفاف",
   "wheat": "قمح",
   "organic": "عضوي",
   "ecosystem": "نظام بيئي",
   "habitat": "الموطن الطبيعي"
  }
 },
 "13": {
  "id": "b2br13",
  "title": "مراجعة: كلمات من يوم 6، يوم 10",
  "topic": "",
  "text": "The input comes from a phone, and the format of the file has to be right before I insert it into the database. One bug in the old version could delete a whole index, so I keep an attachment of every report in a second folder. The curriculum of the faculty is the same in every city, and English is compulsory from the first year. An elementary course is enough for the kindergarten, but the textbook for the seminar is harder than the notebook of a second-year student.",
  "targets": [
   "input",
   "format",
   "insert",
   "database",
   "bug",
   "delete",
   "index",
   "attachment",
   "curriculum",
   "faculty",
   "compulsory",
   "elementary",
   "kindergarten",
   "textbook",
   "seminar",
   "notebook"
  ],
  "ar": {
   "input": "المدخلات",
   "format": "صيغة الملف",
   "insert": "يُدخل / يحط جوه",
   "database": "قاعدة بيانات",
   "bug": "خطأ برمجي",
   "delete": "يمسح",
   "index": "فهرس",
   "attachment": "مرفق",
   "curriculum": "المنهج الدراسي",
   "faculty": "كلية / هيئة تدريس",
   "compulsory": "إجباري",
   "elementary": "مبدئي / أساسي",
   "kindergarten": "حضانة / روضة",
   "textbook": "كتاب مدرسي",
   "seminar": "حلقة دراسية / ندوة",
   "notebook": "كشكول / دفتر"
  }
 },
 "14": {
  "id": "b2br14",
  "title": "مراجعة: كلمات من يوم 7، يوم 11",
  "topic": "",
  "text": "Our hypothesis was simple: one compound in the acid changes the tissue. The biological part was easy to see under the lens, and a genetic test showed which gene was responsible. Immigration from the south doubled in ten years, and every refugee in the camp waits for a hearing. A settler who came in 1948 lives beside an inhabitant whose family never left, and the old colony became a country with a flag.",
  "targets": [
   "hypothesis",
   "compound",
   "acid",
   "tissue",
   "biological",
   "genetic",
   "gene",
   "immigration",
   "refugee",
   "settler",
   "inhabitant",
   "colony"
  ],
  "ar": {
   "hypothesis": "فرضية",
   "compound": "مركّب",
   "acid": "حمض",
   "tissue": "نسيج",
   "biological": "بيولوجي",
   "genetic": "وراثي / جيني",
   "gene": "جين",
   "immigration": "الهجرة إلى بلد",
   "refugee": "لاجئ",
   "settler": "مستوطن",
   "inhabitant": "ساكن / من أهل المكان",
   "colony": "مستعمرة"
  }
 },
 "15": {
  "id": "b2br15",
  "title": "مراجعة: كلمات من يوم 1، يوم 8، يوم 12",
  "topic": "",
  "text": "The company opened its hiring in March and every applicant sent a short letter before the deadline. They wanted a skilled worker, not a famous one, because a good recruit learns the language of the office in a month. The ambulance arrived in nine minutes and the clinic had one free bed. The physician wrote a prescription, the pharmacy sent the medication in an hour, and the surgeon came to explain the plan. He was passionate about her work, and fond of her mother, which helped. When the divorce came, his sibling took her side, and loyalty in that family has never been about honesty.",
  "targets": [
   "applicant",
   "deadline",
   "skilled",
   "recruit",
   "ambulance",
   "clinic",
   "physician",
   "pharmacy",
   "medication",
   "surgeon",
   "passionate",
   "fond",
   "divorce",
   "sibling",
   "loyal",
   "honesty"
  ],
  "ar": {
   "applicant": "متقدم للوظيفة",
   "deadline": "الموعد النهائي",
   "skilled": "ماهر",
   "recruit": "يوظّف شخص / موظف جديد",
   "ambulance": "عربية إسعاف",
   "clinic": "عيادة",
   "physician": "طبيب باطنة",
   "pharmacy": "صيدلية",
   "medication": "دواء",
   "surgeon": "جرّاح",
   "passionate": "شغوف / متحمس",
   "fond": "مغرم بـ / متعلق بـ",
   "divorce": "طلاق",
   "sibling": "أخ أو أخت",
   "loyal": "مخلص / وفي",
   "honesty": "الصدق"
  }
 },
 "16": {
  "id": "b2br16",
  "title": "مراجعة: كلمات من يوم 2، يوم 9، يوم 13",
  "topic": "",
  "text": "Nothing in the old market is affordable for a family of five, so people wait for the Friday bargain. A stall near the gate sells furniture, and the dealer asks for a deposit before he loads the truck. Agriculture in the south depends on one well, and a drought in the third year left the wheat short. The organic farm beside the river is small, but its soil feeds a whole ecosystem: the habitat of the birds and the insects that keep the fields alive. The teacher had an accent from the south and a talent for making an abstract idea simple. An aged student in the front row asked for an adequate explanation, and she had to adjust the plan.",
  "targets": [
   "affordable",
   "bargain",
   "stall",
   "dealer",
   "deposit",
   "agriculture",
   "drought",
   "wheat",
   "organic",
   "ecosystem",
   "habitat",
   "accent",
   "abstract",
   "adequate",
   "adjust",
   "aged"
  ],
  "ar": {
   "affordable": "في متناول اليد / سعره معقول",
   "bargain": "صفقة رخيصة / يساوم",
   "stall": "كشك / بسطة",
   "dealer": "تاجر بيبيع ويشتري",
   "deposit": "مقدم حجز / عربون",
   "agriculture": "الزراعة",
   "drought": "جفاف",
   "wheat": "قمح",
   "organic": "عضوي",
   "ecosystem": "نظام بيئي",
   "habitat": "الموطن الطبيعي",
   "accent": "لكنة",
   "abstract": "مجرد / غير ملموس",
   "adequate": "كافٍ",
   "adjust": "يعدّل",
   "aged": "مُسن / كبير في السن"
  }
 },
 "17": {
  "id": "b2br17",
  "title": "مراجعة: كلمات من يوم 3، يوم 10، يوم 14",
  "topic": "",
  "text": "The rental in the suburb was cheap because the basement was wet and the corridor had no window. The accommodation comes with two rooms, and the owner agreed to accommodate a small family for a year. The curriculum of the faculty is the same in every city, and English is compulsory from the first year. An elementary course is enough for the kindergarten, but the textbook for the seminar is harder than the notebook of a second-year student. A bat lives in the roof of the cabin beside the canal. Besides the noise, there is a cave under the bank, and a candle in the window is the only light.",
  "targets": [
   "rental",
   "suburb",
   "basement",
   "corridor",
   "accommodation",
   "accommodate",
   "curriculum",
   "faculty",
   "compulsory",
   "elementary",
   "kindergarten",
   "textbook",
   "seminar",
   "notebook",
   "bat",
   "beside",
   "cabin",
   "canal",
   "besides",
   "cave",
   "candle"
  ],
  "ar": {
   "rental": "إيجار",
   "suburb": "ضاحية",
   "basement": "قبو / بدروم",
   "corridor": "ممر",
   "accommodation": "مكان إقامة / سكن",
   "accommodate": "يستوعب / يوفّر مكان",
   "curriculum": "المنهج الدراسي",
   "faculty": "كلية / هيئة تدريس",
   "compulsory": "إجباري",
   "elementary": "مبدئي / أساسي",
   "kindergarten": "حضانة / روضة",
   "textbook": "كتاب مدرسي",
   "seminar": "حلقة دراسية / ندوة",
   "notebook": "كشكول / دفتر",
   "bat": "خفاش",
   "beside": "جنب",
   "cabin": "كابينة / مقصورة",
   "canal": "قناة مائية",
   "besides": "بالإضافة لكده",
   "cave": "كهف",
   "candle": "شمعة"
  }
 },
 "18": {
  "id": "b2br18",
  "title": "مراجعة: كلمات من يوم 4، يوم 11، يوم 15",
  "topic": "",
  "text": "The offender had robbed a small shop twice, and the theft of a phone was the smallest charge. A cop on the corner saw the robbery and wrote it down. Immigration from the south doubled in ten years, and every refugee in the camp waits for a hearing. A settler who came in 1948 lives beside an inhabitant whose family never left, and the old colony became a country with a flag. His explanation caused more confusion than the problem itself, and consequently nobody knew what to do. He tried to convey the idea with a drawing, but a convincing answer needs a number.",
  "targets": [
   "offender",
   "rob",
   "theft",
   "cop",
   "robbery",
   "immigration",
   "refugee",
   "settler",
   "inhabitant",
   "colony",
   "confusion",
   "consequently",
   "convey",
   "convincing"
  ],
  "ar": {
   "offender": "المذنب / اللي عمل الجريمة",
   "rob": "يسرق من حد",
   "theft": "سرقة",
   "cop": "شرطي",
   "robbery": "سطو / سرقة بالإكراه",
   "immigration": "الهجرة إلى بلد",
   "refugee": "لاجئ",
   "settler": "مستوطن",
   "inhabitant": "ساكن / من أهل المكان",
   "colony": "مستعمرة",
   "confusion": "لبس / ارتباك",
   "consequently": "وبالتالي",
   "convey": "ينقل معنى",
   "convincing": "مقنع"
  }
 },
 "19": {
  "id": "b2br19",
  "title": "مراجعة: كلمات من يوم 5، يوم 12، يوم 16",
  "topic": "",
  "text": "The coverage took eleven minutes, and a spokesman answered with one line. A spokeswoman for the company said the same thing an hour later, and the spokesperson of the ministry said nothing at all. He was passionate about her work, and fond of her mother, which helped. When the divorce came, his sibling took her side, and loyalty in that family has never been about honesty. The duration of the dive was forty seconds, and the water was so dull that a dot of colour on the surface was easy to see. A diverse team is more dynamic than a dominant one, and the economics of the project changed dramatically in a year.",
  "targets": [
   "coverage",
   "spokesman",
   "spokeswoman",
   "spokesperson",
   "passionate",
   "fond",
   "divorce",
   "sibling",
   "loyal",
   "honesty",
   "duration",
   "dive",
   "dull",
   "dot",
   "diverse",
   "dynamic",
   "dominant",
   "economics",
   "dramatically"
  ],
  "ar": {
   "coverage": "التغطية",
   "spokesman": "المتحدث باسم",
   "spokeswoman": "متحدثة رسمية",
   "spokesperson": "المتحدث باسم الجهة",
   "passionate": "شغوف / متحمس",
   "fond": "مغرم بـ / متعلق بـ",
   "divorce": "طلاق",
   "sibling": "أخ أو أخت",
   "loyal": "مخلص / وفي",
   "honesty": "الصدق",
   "duration": "المدة",
   "dive": "يغطس / ينطلق",
   "dull": "باهت / ممل",
   "dot": "نقطة",
   "diverse": "أقلية",
   "dynamic": "متغيّر / تفاعلي",
   "dominant": "مسيطر",
   "economics": "علم الاقتصاد",
   "dramatically": "بشكل كبير ومفاجئ"
  }
 },
 "20": {
  "id": "b2br20",
  "title": "مراجعة: كلمات من يوم 6، يوم 13، يوم 17",
  "topic": "",
  "text": "The input comes from a phone, and the format of the file has to be right before I insert it into the database. One bug in the old version could delete a whole index, so I keep an attachment of every report in a second folder. The teacher had an accent from the south and a talent for making an abstract idea simple. An aged student in the front row asked for an adequate explanation, and she had to adjust the plan. The firefighter said the exposure to smoke was the real danger, and the extensive damage began with one firework. The fabric of the old cinema was a fabulous red, and the extension of the building was pure fantasy.",
  "targets": [
   "input",
   "format",
   "insert",
   "database",
   "bug",
   "delete",
   "index",
   "attachment",
   "accent",
   "abstract",
   "adequate",
   "adjust",
   "aged",
   "firefighter",
   "exposure",
   "extensive",
   "firework",
   "fabric",
   "fabulous",
   "extension",
   "fantasy"
  ],
  "ar": {
   "input": "المدخلات",
   "format": "صيغة الملف",
   "insert": "يُدخل / يحط جوه",
   "database": "قاعدة بيانات",
   "bug": "خطأ برمجي",
   "delete": "يمسح",
   "index": "فهرس",
   "attachment": "مرفق",
   "accent": "لكنة",
   "abstract": "مجرد / غير ملموس",
   "adequate": "كافٍ",
   "adjust": "يعدّل",
   "aged": "مُسن / كبير في السن",
   "firefighter": "رجل إطفاء",
   "exposure": "التعرض",
   "extensive": "واسع",
   "firework": "ألعاب نارية",
   "fabric": "قماش / نسيج",
   "fabulous": "رائع",
   "extension": "امتداد / توسعة",
   "fantasy": "خيال"
  }
 },
 "21": {
  "id": "b2br21",
  "title": "مراجعة: كلمات من يوم 7، يوم 14، يوم 18",
  "topic": "",
  "text": "Our hypothesis was simple: one compound in the acid changes the tissue. The biological part was easy to see under the lens, and a genetic test showed which gene was responsible. A bat lives in the roof of the cabin beside the canal. Besides the noise, there is a cave under the bank, and a candle in the window is the only light. The headquarters of the company is also a healthcare centre for the staff. An inspector came with a helmet and a list, and the plan was to implement a new innovation in the same month.",
  "targets": [
   "hypothesis",
   "compound",
   "acid",
   "tissue",
   "biological",
   "genetic",
   "gene",
   "bat",
   "beside",
   "cabin",
   "canal",
   "besides",
   "cave",
   "candle",
   "headquarters",
   "healthcare",
   "helmet",
   "inspector",
   "implement",
   "innovation"
  ],
  "ar": {
   "hypothesis": "فرضية",
   "compound": "مركّب",
   "acid": "حمض",
   "tissue": "نسيج",
   "biological": "بيولوجي",
   "genetic": "وراثي / جيني",
   "gene": "جين",
   "bat": "خفاش",
   "beside": "جنب",
   "cabin": "كابينة / مقصورة",
   "canal": "قناة مائية",
   "besides": "بالإضافة لكده",
   "cave": "كهف",
   "candle": "شمعة",
   "headquarters": "المقر الرئيسي",
   "healthcare": "الرعاية الصحية",
   "helmet": "خوذة",
   "inspector": "مفتش",
   "implement": "ينفّذ / يطبّق",
   "innovation": "ابتكار"
  }
 },
 "22": {
  "id": "b2br22",
  "title": "مراجعة: كلمات من يوم 8، يوم 15، يوم 19",
  "topic": "",
  "text": "The ambulance arrived in nine minutes and the clinic had one free bed. The physician wrote a prescription, the pharmacy sent the medication in an hour, and the surgeon came to explain the plan. His explanation caused more confusion than the problem itself, and consequently nobody knew what to do. He tried to convey the idea with a drawing, but a convincing answer needs a number. The jet began its landing in the worst lighting of the year. Lately he has flown twice a month, and the interval between two flights was four days.",
  "targets": [
   "ambulance",
   "clinic",
   "physician",
   "pharmacy",
   "medication",
   "surgeon",
   "confusion",
   "consequently",
   "convey",
   "convincing",
   "jet",
   "landing",
   "lighting",
   "lately",
   "interval"
  ],
  "ar": {
   "ambulance": "عربية إسعاف",
   "clinic": "عيادة",
   "physician": "طبيب باطنة",
   "pharmacy": "صيدلية",
   "medication": "دواء",
   "surgeon": "جرّاح",
   "confusion": "لبس / ارتباك",
   "consequently": "وبالتالي",
   "convey": "ينقل معنى",
   "convincing": "مقنع",
   "jet": "طائرة نفاثة",
   "landing": "هبوط",
   "lighting": "إضاءة",
   "lately": "حديثاً / في الفترة الأخيرة",
   "interval": "فاصل زمني"
  }
 },
 "23": {
  "id": "b2br23",
  "title": "مراجعة: كلمات من يوم 9، يوم 16، يوم 20",
  "topic": "",
  "text": "Agriculture in the south depends on one well, and a drought in the third year left the wheat short. The organic farm beside the river is small, but its soil feeds a whole ecosystem: the habitat of the birds and the insects that keep the fields alive. The duration of the dive was forty seconds, and the water was so dull that a dot of colour on the surface was easy to see. A diverse team is more dynamic than a dominant one, and the economics of the project changed dramatically in a year. The medal was the most memorable thing of the season, and the metaphor in his speech was a modest one: a race, not a war. Moreover, the monster in the monthly report is the mosquito: one bite and the whole camp is ill.",
  "targets": [
   "agriculture",
   "drought",
   "wheat",
   "organic",
   "ecosystem",
   "habitat",
   "duration",
   "dive",
   "dull",
   "dot",
   "diverse",
   "dynamic",
   "dominant",
   "economics",
   "dramatically",
   "medal",
   "memorable",
   "metaphor",
   "modest",
   "moreover",
   "monster",
   "monthly",
   "mosquito"
  ],
  "ar": {
   "agriculture": "الزراعة",
   "drought": "جفاف",
   "wheat": "قمح",
   "organic": "عضوي",
   "ecosystem": "نظام بيئي",
   "habitat": "الموطن الطبيعي",
   "duration": "المدة",
   "dive": "يغطس / ينطلق",
   "dull": "باهت / ممل",
   "dot": "نقطة",
   "diverse": "أقلية",
   "dynamic": "متغيّر / تفاعلي",
   "dominant": "مسيطر",
   "economics": "علم الاقتصاد",
   "dramatically": "بشكل كبير ومفاجئ",
   "medal": "ميدالية",
   "memorable": "يستحق الذكر",
   "metaphor": "استعارة",
   "modest": "متواضع",
   "moreover": "علاوة على ذلك",
   "monster": "وحش",
   "monthly": "شهري",
   "mosquito": "بعوضة"
  }
 },
 "24": {
  "id": "b2br24",
  "title": "مراجعة: كلمات من يوم 10، يوم 17، يوم 21",
  "topic": "",
  "text": "The curriculum of the faculty is the same in every city, and English is compulsory from the first year. An elementary course is enough for the kindergarten, but the textbook for the seminar is harder than the notebook of a second-year student. The firefighter said the exposure to smoke was the real danger, and the extensive damage began with one firework. The fabric of the old cinema was a fabulous red, and the extension of the building was pure fantasy. The orchestra played in the parade in a black outfit, and the packet of tickets was sold overnight. An outstanding player had to overcome a parallel problem: his part-time job at the same hour.",
  "targets": [
   "curriculum",
   "faculty",
   "compulsory",
   "elementary",
   "kindergarten",
   "textbook",
   "seminar",
   "notebook",
   "firefighter",
   "exposure",
   "extensive",
   "firework",
   "fabric",
   "fabulous",
   "extension",
   "fantasy",
   "orchestra",
   "parade",
   "outfit",
   "packet",
   "overnight",
   "outstanding",
   "overcome",
   "parallel",
   "part-time"
  ],
  "ar": {
   "curriculum": "المنهج الدراسي",
   "faculty": "كلية / هيئة تدريس",
   "compulsory": "إجباري",
   "elementary": "مبدئي / أساسي",
   "kindergarten": "حضانة / روضة",
   "textbook": "كتاب مدرسي",
   "seminar": "حلقة دراسية / ندوة",
   "notebook": "كشكول / دفتر",
   "firefighter": "رجل إطفاء",
   "exposure": "التعرض",
   "extensive": "واسع",
   "firework": "ألعاب نارية",
   "fabric": "قماش / نسيج",
   "fabulous": "رائع",
   "extension": "امتداد / توسعة",
   "fantasy": "خيال",
   "orchestra": "أوركسترا",
   "parade": "استعراض",
   "outfit": "طقم هدوم",
   "packet": "كيس / عبوة صغيرة",
   "overnight": "بين ليلة وضحاها",
   "outstanding": "متميز",
   "overcome": "يتغلب على",
   "parallel": "موازي",
   "part-time": "دوام جزئي"
  }
 },
 "25": {
  "id": "b2br25",
  "title": "مراجعة: كلمات من يوم 11، يوم 18، يوم 22",
  "topic": "",
  "text": "Immigration from the south doubled in ten years, and every refugee in the camp waits for a hearing. A settler who came in 1948 lives beside an inhabitant whose family never left, and the old colony became a country with a flag. The headquarters of the company is also a healthcare centre for the staff. An inspector came with a helmet and a list, and the plan was to implement a new innovation in the same month. The punk band on the rail platform was a puzzle to the guard, and the questionnaire in his hand was about radiation. In a recession, he reckons, recognition is worth less than a ticket.",
  "targets": [
   "immigration",
   "refugee",
   "settler",
   "inhabitant",
   "colony",
   "headquarters",
   "healthcare",
   "helmet",
   "inspector",
   "implement",
   "innovation",
   "punk",
   "rail",
   "puzzle",
   "questionnaire",
   "radiation",
   "recession",
   "reckon",
   "recognition"
  ],
  "ar": {
   "immigration": "الهجرة إلى بلد",
   "refugee": "لاجئ",
   "settler": "مستوطن",
   "inhabitant": "ساكن / من أهل المكان",
   "colony": "مستعمرة",
   "headquarters": "المقر الرئيسي",
   "healthcare": "الرعاية الصحية",
   "helmet": "خوذة",
   "inspector": "مفتش",
   "implement": "ينفّذ / يطبّق",
   "innovation": "ابتكار",
   "punk": "بونك (ستايل موسيقى)",
   "rail": "سكة حديد",
   "puzzle": "لغز",
   "questionnaire": "استبيان",
   "radiation": "إشعاع",
   "recession": "كساد اقتصادي",
   "reckon": "يعتقد / يحسب",
   "recognition": "تقدير / اعتراف"
  }
 }
},
 "A1": {
  "8": {
   "id": "a1r8",
   "title": "مراجعة: كلمات من يوم 1، يوم 5",
   "topic": "",
   "text": "The classroom is clean today. The clock on the wall is big. My teacher is not angry. We have an amazing picture of an animal on the door.",
   "targets": [
    "classroom",
    "clean",
    "clock",
    "amazing",
    "angry",
    "animal"
   ],
   "ar": {
    "classroom": "فصل",
    "clean": "نضيف",
    "clock": "ساعة حيطة",
    "amazing": "مذهل",
    "angry": "غضبان",
    "animal": "حيوان"
   }
  },
  "9": {
   "id": "a1r9",
   "title": "مراجعة: كلمات من يوم 2، يوم 6",
   "topic": "",
   "text": "It is dark at night. This road is dangerous for a boat. I write the date in my blog. My sister has blonde hair.",
   "targets": [
    "dangerous",
    "dark",
    "date",
    "blog",
    "blonde",
    "boat"
   ],
   "ar": {
    "dangerous": "خطير",
    "dark": "ضلمة / غامق",
    "date": "تاريخ",
    "blog": "مدونة",
    "blonde": "شعر أصفر",
    "boat": "مركب"
   }
  },
  "10": {
   "id": "a1r10",
   "title": "مراجعة: كلمات من يوم 3، يوم 7",
   "topic": "",
   "text": "This test is easy. I eat an egg every morning. Please bring the brown bag. Do not break the glass.",
   "targets": [
    "easy",
    "eat",
    "egg",
    "break",
    "bring",
    "brown"
   ],
   "ar": {
    "easy": "سهل",
    "eat": "ياكل",
    "egg": "بيضة",
    "break": "يكسر",
    "bring": "يجيب",
    "brown": "بني"
   }
  },
  "11": {
   "id": "a1r11",
   "title": "مراجعة: كلمات من يوم 4، يوم 8",
   "topic": "",
   "text": "This answer is false. My family is famous in our town. My bedroom is small, but it is the best room. Today the weather is better.",
   "targets": [
    "false",
    "family",
    "famous",
    "bedroom",
    "best",
    "better"
   ],
   "ar": {
    "false": "غلط",
    "family": "عيلة",
    "famous": "مشهور",
    "bedroom": "أوضة النوم",
    "best": "الأحسن",
    "better": "أحسن"
   }
  },
  "12": {
   "id": "a1r12",
   "title": "مراجعة: كلمات من يوم 5، يوم 9",
   "topic": "",
   "text": "I feel happy today. This feeling is new. The festival is in the city. My favourite colour is blue. This name is common in my company.",
   "targets": [
    "feel",
    "feeling",
    "festival",
    "colour",
    "common",
    "company"
   ],
   "ar": {
    "feel": "يحس",
    "feeling": "إحساس",
    "festival": "مهرجان",
    "colour": "لون",
    "common": "شائع",
    "company": "شركة"
   }
  },
  "13": {
   "id": "a1r13",
   "title": "مراجعة: كلمات من يوم 6، يوم 10",
   "topic": "",
   "text": "The desk is full of fruit. The game is fun. Write a short description of the design on the paper.",
   "targets": [
    "fruit",
    "full",
    "fun",
    "description",
    "design",
    "desk"
   ],
   "ar": {
    "fruit": "فاكهة",
    "full": "مليان",
    "fun": "ممتع",
    "description": "وصف",
    "design": "تصميم / شكل",
    "desk": "مكتب"
   }
  },
  "14": {
   "id": "a1r14",
   "title": "مراجعة: كلمات من يوم 7، يوم 11",
   "topic": "",
   "text": "My hobby is history. The wall of the old house is high. My hands are dirty, so I wash them before dinner. We discuss the lesson at dinner.",
   "targets": [
    "high",
    "history",
    "hobby",
    "dinner",
    "dirty",
    "discuss"
   ],
   "ar": {
    "high": "عالي",
    "history": "تاريخ",
    "hobby": "هواية",
    "dinner": "عشا",
    "dirty": "وسخ",
    "discuss": "يناقش"
   }
  },
  "15": {
   "id": "a1r15",
   "title": "مراجعة: كلمات من يوم 1، يوم 8، يوم 12",
   "topic": "",
   "text": "In January I start a new job. I wear jeans and enjoy the work. My aunt visits us in autumn. The ticket is ten euro, and that is enough.",
   "targets": [
    "january",
    "jeans",
    "job",
    "enjoy",
    "enough",
    "euro",
    "aunt",
    "autumn"
   ],
   "ar": {
    "january": "يناير",
    "jeans": "جينز",
    "job": "شغل",
    "enjoy": "يستمتع",
    "enough": "كفاية",
    "euro": "يورو",
    "aunt": "خالة / عمة",
    "autumn": "الخريف"
   }
  },
  "16": {
   "id": "a1r16",
   "title": "مراجعة: كلمات من يوم 2، يوم 9، يوم 13",
   "topic": "",
   "text": "In June I finish school. In August I go to the sea and eat fish. The band plays near the fire. Keep the key in your bag.",
   "targets": [
    "june",
    "keep",
    "key",
    "finish",
    "fire",
    "fish",
    "band",
    "august"
   ],
   "ar": {
    "june": "يونيو",
    "keep": "يحتفظ",
    "key": "مفتاح",
    "finish": "يخلص",
    "fire": "نار",
    "fish": "سمك",
    "band": "فرقة موسيقية",
    "august": "أغسطس"
   }
  },
  "17": {
   "id": "a1r17",
   "title": "مراجعة: كلمات من يوم 3، يوم 10، يوم 14",
   "topic": "",
   "text": "Please give me a glass of water. The man has a good camera. The capital is far from here. The main road is on the map.",
   "targets": [
    "main",
    "man",
    "map",
    "give",
    "glass",
    "good",
    "camera",
    "capital"
   ],
   "ar": {
    "main": "رئيسي",
    "man": "راجل",
    "map": "خريطة",
    "give": "يدي",
    "glass": "كوباية / زجاج",
    "good": "كويس",
    "camera": "كاميرا",
    "capital": "عاصمة"
   }
  },
  "18": {
   "id": "a1r18",
   "title": "مراجعة: كلمات من يوم 4، يوم 11، يوم 15",
   "topic": "",
   "text": "Every morning I eat bread for breakfast with my mum. After that I move to the gym. My brother plays the guitar. Can you guess the name of this movie?",
   "targets": [
    "move",
    "movie",
    "mum",
    "guess",
    "guitar",
    "gym",
    "bread",
    "breakfast"
   ],
   "ar": {
    "move": "يحرك",
    "movie": "فيلم",
    "mum": "ماما",
    "guess": "يخمن",
    "guitar": "جيتار",
    "gym": "جيم",
    "bread": "عيش",
    "breakfast": "فطار"
   }
  },
  "19": {
   "id": "a1r19",
   "title": "مراجعة: كلمات من يوم 5، يوم 12، يوم 16",
   "topic": "",
   "text": "I often walk to the old school. Once a week I run a hundred metres. However, today I am hungry and the water is cool. Your answer is correct.",
   "targets": [
    "often",
    "old",
    "once",
    "however",
    "hundred",
    "hungry",
    "cool",
    "correct"
   ],
   "ar": {
    "often": "كتير",
    "old": "قديم",
    "once": "مرة",
    "however": "لكن",
    "hundred": "مية",
    "hungry": "جعان",
    "cool": "ساقع",
    "correct": "صح"
   }
  },
  "20": {
   "id": "a1r20",
   "title": "مراجعة: كلمات من يوم 6، يوم 13، يوم 17",
   "topic": "",
   "text": "I learn English every day. I create a small painting for my room. A pair of shoes is near the door. Later we eat pizza and ice cream and laugh.",
   "targets": [
    "pizza",
    "painting",
    "pair",
    "later",
    "laugh",
    "learn",
    "cream",
    "create"
   ],
   "ar": {
    "pizza": "بيتزا",
    "painting": "لوحة",
    "pair": "جوز (اتنين)",
    "later": "بعدين",
    "laugh": "يضحك",
    "learn": "يتعلم",
    "cream": "كريمة",
    "create": "يعمل / ينشئ"
   }
  },
  "21": {
   "id": "a1r21",
   "title": "مراجعة: كلمات من يوم 7، يوم 14، يوم 18",
   "topic": "",
   "text": "What does this word mean? Write the meaning here. The police driver can drive fast. There is a pool near the meat shop. That is a good point.",
   "targets": [
    "point",
    "police",
    "pool",
    "mean",
    "meaning",
    "meat",
    "drive",
    "driver"
   ],
   "ar": {
    "point": "نقطة",
    "police": "بوليس",
    "pool": "حمام سباحة",
    "mean": "يعني",
    "meaning": "معنى",
    "meat": "لحمة",
    "drive": "يسوق",
    "driver": "سواق"
   }
  },
  "22": {
   "id": "a1r22",
   "title": "مراجعة: كلمات من يوم 8، يوم 15، يوم 19",
   "topic": "",
   "text": "Give me one reason. My car is red. I read the news in the newspaper and relax. Everyone is nice today, and everything is ready.",
   "targets": [
    "reason",
    "red",
    "relax",
    "news",
    "newspaper",
    "nice",
    "everyone",
    "everything"
   ],
   "ar": {
    "reason": "سبب",
    "red": "أحمر",
    "relax": "يرتاح",
    "news": "أخبار",
    "newspaper": "جريدة",
    "nice": "لطيف",
    "everyone": "كل واحد",
    "everything": "كل حاجة"
   }
  },
  "23": {
   "id": "a1r23",
   "title": "مراجعة: كلمات من يوم 9، يوم 16، يوم 20",
   "topic": "",
   "text": "The farmer has a sheep. My shirt and one shoe are dirty. It is ninety kilometres to the north. Nobody walks that fast.",
   "targets": [
    "sheep",
    "shirt",
    "shoe",
    "ninety",
    "nobody",
    "north",
    "farmer",
    "fast"
   ],
   "ar": {
    "sheep": "خروف",
    "shirt": "قميص",
    "shoe": "جزمة",
    "ninety": "تسعين",
    "nobody": "محدش",
    "north": "شمال",
    "farmer": "فلاح",
    "fast": "سريع"
   }
  },
  "24": {
   "id": "a1r24",
   "title": "مراجعة: كلمات من يوم 10، يوم 17، يوم 21",
   "topic": "",
   "text": "Can you spell your name? My spelling is not good. Do not forget your passport. I pay for the ticket and fill in a special form. In the past this was easy.",
   "targets": [
    "special",
    "spell",
    "spelling",
    "passport",
    "past",
    "pay",
    "forget",
    "form"
   ],
   "ar": {
    "special": "مميز",
    "spell": "يهجّي",
    "spelling": "هجاء",
    "passport": "جواز سفر",
    "past": "الماضي",
    "pay": "يدفع",
    "forget": "ينسى",
    "form": "يكوّن / صف"
   }
  },
  "25": {
   "id": "a1r25",
   "title": "مراجعة: كلمات من يوم 11، يوم 18، يوم 22",
   "topic": "",
   "text": "The bus stop is in the street. I read a story about health. I practise English every day, and practice is important. I prefer healthy food.",
   "targets": [
    "stop",
    "story",
    "street",
    "practice",
    "practise",
    "prefer",
    "health",
    "healthy"
   ],
   "ar": {
    "stop": "يقف / موقف",
    "story": "حكاية",
    "street": "شارع",
    "practice": "تدريب",
    "practise": "يتدرب",
    "prefer": "يفضل",
    "health": "صحة",
    "healthy": "صحي"
   }
  },
  "26": {
   "id": "a1r26",
   "title": "مراجعة: كلمات من يوم 12، يوم 19، يوم 23",
   "topic": "",
   "text": "One thing is clear: my uncle is a rich man. He lives on the third floor, and I ride my bike there. I am thirsty and I want water. She has a real interest in music. The information is right.",
   "targets": [
    "thing",
    "third",
    "thirsty",
    "rich",
    "ride",
    "right",
    "information",
    "interest"
   ],
   "ar": {
    "thing": "حاجة",
    "third": "تالت",
    "thirsty": "عطشان",
    "rich": "غني",
    "ride": "يركب",
    "right": "صح / يمين",
    "information": "معلومات",
    "interest": "اهتمام"
   }
  },
  "27": {
   "id": "a1r27",
   "title": "مراجعة: كلمات من يوم 13، يوم 20، يوم 24",
   "topic": "",
   "text": "In the vacation I get up at seven and run in the park. There is one rule: do not be sad. At eight I lie on the bed and read about life.",
   "targets": [
    "vacation",
    "seven",
    "eight",
    "rule",
    "run",
    "sad",
    "lie",
    "life"
   ],
   "ar": {
    "vacation": "إجازة",
    "seven": "سبعة",
    "eight": "تمانية",
    "rule": "قاعدة",
    "run": "يجري",
    "sad": "زعلان",
    "lie": "ينام / يستلقي",
    "life": "حياة"
   }
  },
  "28": {
   "id": "a1r28",
   "title": "مراجعة: كلمات من يوم 14، يوم 21، يوم 25",
   "topic": "",
   "text": "I open the window and drink milk. My grandfather is sixty. He knows a lot about wine. She wears a long skirt and has a real skill in cooking. The race is one mile, and I want to win.",
   "targets": [
    "win",
    "window",
    "wine",
    "sixty",
    "skill",
    "skirt",
    "mile",
    "milk"
   ],
   "ar": {
    "win": "يكسب",
    "window": "شباك",
    "wine": "نبيت",
    "sixty": "ستين",
    "skill": "مهارة",
    "skirt": "جيبة",
    "mile": "ميل",
    "milk": "لبن"
   }
  }
 },
 "A2": {
  "8": {
   "id": "a2r8",
   "title": "مراجعة: كلمات من يوم 1، يوم 5",
   "topic": "",
   "text": "He speaks clearly, and he is a clever student. The climate here is hot. I almost missed the bus. She lives alone, and every morning she walks along the river.",
   "targets": [
    "clearly",
    "clever",
    "climate",
    "almost",
    "alone",
    "along"
   ],
   "ar": {
    "clearly": "بوضوح",
    "clever": "شاطر",
    "climate": "مناخ",
    "almost": "تقريبا",
    "alone": "لوحدي",
    "along": "على طول"
   }
  },
  "9": {
   "id": "a2r9",
   "title": "مراجعة: كلمات من يوم 2، يوم 6",
   "topic": "",
   "text": "Cover the food before you leave. My friend has a crazy idea, but he is creative. No rooms are available tonight. The average price is low, so avoid the expensive shop.",
   "targets": [
    "cover",
    "crazy",
    "creative",
    "available",
    "average",
    "avoid"
   ],
   "ar": {
    "cover": "يغطي",
    "crazy": "مجنون",
    "creative": "مبدع",
    "available": "متاح",
    "average": "متوسط",
    "avoid": "يتجنب"
   }
  },
  "10": {
   "id": "a2r10",
   "title": "مراجعة: كلمات من يوم 3، يوم 7",
   "topic": "",
   "text": "Ask the director for the direction to the station. I disagree with you. Boil the water for five minutes. The dog has a bone, and I borrow a book from the library.",
   "targets": [
    "direction",
    "director",
    "disagree",
    "boil",
    "bone",
    "borrow"
   ],
   "ar": {
    "direction": "اتجاه",
    "director": "مدير",
    "disagree": "يختلف",
    "boil": "يغلي",
    "bone": "عظمة",
    "borrow": "يستلف"
   }
  },
  "11": {
   "id": "a2r11",
   "title": "مراجعة: كلمات من يوم 4، يوم 8",
   "topic": "",
   "text": "The engineer checks the engine every week. The new bridge is enormous. I care about my work, so I drive carefully. Be careful on this road.",
   "targets": [
    "engine",
    "engineer",
    "enormous",
    "care",
    "careful",
    "carefully"
   ],
   "ar": {
    "engine": "موتور",
    "engineer": "مهندس",
    "enormous": "ضخم",
    "care": "يهتم",
    "careful": "حريص",
    "carefully": "بحذر"
   }
  },
  "12": {
   "id": "a2r12",
   "title": "مراجعة: كلمات من يوم 5، يوم 9",
   "topic": "",
   "text": "I write an essay every week. This is everyday English, especially in the morning. He writes a column about comedy. I collect old coins with my sister.",
   "targets": [
    "especially",
    "essay",
    "everyday",
    "collect",
    "column",
    "comedy"
   ],
   "ar": {
    "especially": "خصوصا",
    "essay": "مقال",
    "everyday": "يومي",
    "collect": "يجمع",
    "column": "عمود",
    "comedy": "كوميديا"
   }
  },
  "13": {
   "id": "a2r13",
   "title": "مراجعة: كلمات من يوم 6، يوم 10",
   "topic": "",
   "text": "These shoes fit well. My father can fix the cupboard. We go fishing on Friday. She has curly hair, and I cycle to work.",
   "targets": [
    "fishing",
    "fit",
    "fix",
    "cupboard",
    "curly",
    "cycle"
   ],
   "ar": {
    "fishing": "صيد سمك",
    "fit": "على مقاسي",
    "fix": "يصلح",
    "cupboard": "دولاب",
    "curly": "مموج",
    "cycle": "يسوق عجلة"
   }
  },
  "14": {
   "id": "a2r14",
   "title": "مراجعة: كلمات من يوم 7، يوم 11",
   "topic": "",
   "text": "The hall is full of people. They live happily in a small flat. I have a headache today. His parents are divorced, and it was a hard decision after the death of his father.",
   "targets": [
    "hall",
    "happily",
    "headache",
    "divorced",
    "death",
    "decision"
   ],
   "ar": {
    "hall": "قاعة",
    "happily": "بسعادة",
    "headache": "صداع",
    "divorced": "متطلق",
    "death": "موت",
    "decision": "قرار"
   }
  },
  "15": {
   "id": "a2r15",
   "title": "مراجعة: كلمات من يوم 1، يوم 8، يوم 12",
   "topic": "",
   "text": "This is an ideal place for a walk. Can you identify the man in the photo? She is ill and the drug is in her bag. Driving abroad is different, so accept the rules and do not drop your passport.",
   "targets": [
    "ideal",
    "identify",
    "ill",
    "driving",
    "drop",
    "drug",
    "abroad",
    "accept"
   ],
   "ar": {
    "ideal": "مثالي",
    "identify": "يتعرف على",
    "ill": "عيان",
    "driving": "سواقة",
    "drop": "يوقع",
    "drug": "دوا",
    "abroad": "بره البلد",
    "accept": "يقبل"
   }
  },
  "16": {
   "id": "a2r16",
   "title": "مراجعة: كلمات من يوم 2، يوم 9، يوم 13",
   "topic": "",
   "text": "She is intelligent and works for an international company. The introduction of the book is short. I expect a good result from this experiment. With more experience you appear calm, and your appearance helps.",
   "targets": [
    "intelligent",
    "international",
    "introduction",
    "expect",
    "experience",
    "experiment",
    "appear",
    "appearance"
   ],
   "ar": {
    "intelligent": "ذكي",
    "international": "دولي",
    "introduction": "مقدمة",
    "expect": "يتوقع",
    "experience": "خبرة",
    "experiment": "تجربة علمية",
    "appear": "يظهر",
    "appearance": "شكل"
   }
  },
  "17": {
   "id": "a2r17",
   "title": "مراجعة: كلمات من يوم 3، يوم 10، يوم 14",
   "topic": "",
   "text": "Can you lend me a lemon? I eat less sugar now. This is a formal letter. Fortunately, I look forward to the trip. Boil the water and give the bone to the dog.",
   "targets": [
    "lemon",
    "lend",
    "less",
    "formal",
    "fortunately",
    "forward",
    "boil",
    "bone"
   ],
   "ar": {
    "lemon": "ليمون",
    "lend": "يسلف",
    "less": "أقل",
    "formal": "رسمي",
    "fortunately": "لحسن الحظ",
    "forward": "لقدام",
    "boil": "يغلي",
    "bone": "عظمة"
   }
  },
  "18": {
   "id": "a2r18",
   "title": "مراجعة: كلمات من يوم 4، يوم 11، يوم 15",
   "topic": "",
   "text": "In the middle of the room there is no place to hide a small box. Do you mind if I sit here? She made the cake herself. We might hike tomorrow, and at night we celebrate with music and a famous celebrity.",
   "targets": [
    "middle",
    "might",
    "mind",
    "herself",
    "hide",
    "hike",
    "celebrate",
    "celebrity"
   ],
   "ar": {
    "middle": "النص",
    "might": "يمكن",
    "mind": "يهتم",
    "herself": "لوحدها",
    "hide": "يخبي",
    "hike": "يمشي طويل",
    "celebrate": "يحتفل",
    "celebrity": "مشهور"
   }
  },
  "19": {
   "id": "a2r19",
   "title": "مراجعة: كلمات من يوم 5، يوم 12، يوم 16",
   "topic": "",
   "text": "Put the bag onto the table. This job is a good opportunity. You have one option: call immediately. It is impossible to finish today. Breakfast is included, and the car is completely new, but the condition of the road is bad.",
   "targets": [
    "onto",
    "opportunity",
    "option",
    "immediately",
    "impossible",
    "included",
    "completely",
    "condition"
   ],
   "ar": {
    "onto": "على",
    "opportunity": "فرصة",
    "option": "اختيار",
    "immediately": "فورا",
    "impossible": "مستحيل",
    "included": "مشمل",
    "completely": "تماما",
    "condition": "حالة"
   }
  },
  "20": {
   "id": "a2r20",
   "title": "مراجعة: كلمات من يوم 6، يوم 13، يوم 17",
   "topic": "",
   "text": "The train leaves from platform four. The oven is hot and the jam is sweet. The owner of the shop likes jazz. She keeps her jewellery in a box. The context of the word helps, and Africa is a big continent.",
   "targets": [
    "platform",
    "oven",
    "owner",
    "jam",
    "jazz",
    "jewellery",
    "context",
    "continent"
   ],
   "ar": {
    "platform": "رصيف",
    "oven": "فرن",
    "owner": "صاحب",
    "jam": "مربى",
    "jazz": "جاز",
    "jewellery": "مجوهرات",
    "context": "سياق",
    "continent": "قارة"
   }
  },
  "21": {
   "id": "a2r21",
   "title": "مراجعة: كلمات من يوم 7، يوم 14، يوم 18",
   "topic": "",
   "text": "The position of the hotel is good. His favourite possession is an old watch. There is a possibility of rain. A lorry blocks the road, and my keys are lost. The music is too loud, and the designer wants a dessert.",
   "targets": [
    "position",
    "possession",
    "possibility",
    "lorry",
    "lost",
    "loud",
    "designer",
    "dessert"
   ],
   "ar": {
    "position": "مكان",
    "possession": "ممتلكات",
    "possibility": "احتمال",
    "lorry": "تريلا",
    "lost": "ضايع",
    "loud": "عالي",
    "designer": "مصمم",
    "dessert": "حلواني"
   }
  },
  "22": {
   "id": "a2r22",
   "title": "مراجعة: كلمات من يوم 8، يوم 15، يوم 19",
   "topic": "",
   "text": "I would rather walk than drive. We reach the village at six. How did he react to the news? He rides a motorcycle, and the movement of the train makes me sleep. She plays a musical instrument, and the electric car needs an electrical check.",
   "targets": [
    "rather",
    "reach",
    "react",
    "motorcycle",
    "movement",
    "musical",
    "electric",
    "electrical"
   ],
   "ar": {
    "rather": "يفضل",
    "reach": "يوصل لـ",
    "react": "يرد على",
    "motorcycle": "موتوسيكل",
    "movement": "حركة",
    "musical": "موسيقي",
    "electric": "كهربائي",
    "electrical": "كهربائي"
   }
  },
  "23": {
   "id": "a2r23",
   "title": "مراجعة: كلمات من يوم 9، يوم 16، يوم 20",
   "topic": "",
   "text": "The table is round. This route is shorter. Put the rubbish outside. I love nature, and it is nearly dark. It is necessary to check the factory, or the test will fail.",
   "targets": [
    "round",
    "route",
    "rubbish",
    "nature",
    "nearly",
    "necessary",
    "factory",
    "fail"
   ],
   "ar": {
    "round": "مدور",
    "route": "طريق",
    "rubbish": "زبالة",
    "nature": "طبيعة",
    "nearly": "تقريبا",
    "necessary": "ضروري",
    "factory": "مصنع",
    "fail": "يفشل"
   }
  },
  "24": {
   "id": "a2r24",
   "title": "مراجعة: كلمات من يوم 10، يوم 17، يوم 21",
   "topic": "",
   "text": "That makes sense. Keep the two things separate. I watch a series every night. Please pass the salt. The passenger is patient, and the main feature is the view. Do not feed the animals.",
   "targets": [
    "sense",
    "separate",
    "series",
    "pass",
    "passenger",
    "patient",
    "feature",
    "feed"
   ],
   "ar": {
    "sense": "إحساس",
    "separate": "منفصل",
    "series": "مسلسل",
    "pass": "يمرر",
    "passenger": "راكب",
    "patient": "صبور",
    "feature": "خاصية",
    "feed": "يطعم"
   }
  },
  "25": {
   "id": "a2r25",
   "title": "مراجعة: كلمات من يوم 11، يوم 18، يوم 22",
   "topic": "",
   "text": "She wears a silver ring. The rule is simple. Since Monday I work here. The prison is old, and the prize is a car. The process is slow because the government is busy. On Sunday he plays golf.",
   "targets": [
    "silver",
    "simple",
    "since",
    "prison",
    "prize",
    "process",
    "golf",
    "government"
   ],
   "ar": {
    "silver": "فضة",
    "simple": "بسيط",
    "since": "من",
    "prison": "سجن",
    "prize": "جايزة",
    "process": "عملية",
    "golf": "جولف",
    "government": "حكومة"
   }
  },
  "26": {
   "id": "a2r26",
   "title": "مراجعة: كلمات من يوم 12، يوم 19، يوم 23",
   "topic": "",
   "text": "My stomach hurts after lunch. There is a stone in my shoe. The store closes at eight. I recommend this book. I record the lesson and listen to the recording immediately. It is impossible to remember everything.",
   "targets": [
    "stomach",
    "stone",
    "store",
    "recommend",
    "record",
    "recording",
    "immediately",
    "impossible"
   ],
   "ar": {
    "stomach": "معدة",
    "stone": "حجر",
    "store": "متجر",
    "recommend": "يرشح",
    "record": "يسجل",
    "recording": "تسجيل",
    "immediately": "فورا",
    "impossible": "مستحيل"
   }
  }
 },
 "B1": {
  "8": {
   "id": "b1r8",
   "title": "مراجعة: كلمات من يوم 1، يوم 5",
   "topic": "",
   "text": "Long sentences confuse me, and I get confused when people speak fast. The internet connection is weak today. His attitude changed after the meeting. A good shop window can attract new customers. I am aware of the problem.",
   "targets": [
    "confuse",
    "confused",
    "connection",
    "attitude",
    "attract",
    "aware"
   ],
   "ar": {
    "confuse": "يلخبط",
    "confused": "متلخبط",
    "connection": "اتصال",
    "attitude": "سلوك / موقف",
    "attract": "يجذب",
    "aware": "واعي / مدرك"
   }
  },
  "9": {
   "id": "b1r9",
   "title": "مراجعة: كلمات من يوم 2، يوم 6",
   "topic": "",
   "text": "We need a definite answer today. The definition in the dictionary is clear. They deliver the boxes every Monday. I am absolutely sure about this. Her academic work is strong, and finishing the course was a real achievement.",
   "targets": [
    "definite",
    "definition",
    "deliver",
    "absolutely",
    "academic",
    "achievement"
   ],
   "ar": {
    "definite": "محدد",
    "definition": "تعريف",
    "deliver": "يسلم",
    "absolutely": "تمامًا / بكل تأكيد",
    "academic": "دراسي / أكاديمي",
    "achievement": "إنجاز"
   }
  },
  "10": {
   "id": "b1r10",
   "title": "مراجعة: كلمات من يوم 3، يوم 7",
   "topic": "",
   "text": "I felt embarrassed when I forgot his name. It was an embarrassing moment. In an emergency, call this number. My mother can bake good bread. They ban smoking in the building, and the base of the plan is simple.",
   "targets": [
    "embarrassed",
    "embarrassing",
    "emergency",
    "bake",
    "ban",
    "base"
   ],
   "ar": {
    "embarrassed": "مكسوف",
    "embarrassing": "محرج",
    "emergency": "طارئ",
    "bake": "يخبز",
    "ban": "يحظر",
    "base": "قاعدة"
   }
  },
  "11": {
   "id": "b1r11",
   "title": "مراجعة: كلمات من يوم 4، يوم 8",
   "topic": "",
   "text": "Please fasten your seat belt. Can you do me a favour? The fence around the garden is new. This chemical is dangerous. He felt a pain in his chest, and he talked about his childhood.",
   "targets": [
    "fasten",
    "favour",
    "fence",
    "chemical",
    "chest",
    "childhood"
   ],
   "ar": {
    "fasten": "يربط",
    "favour": "خدمة",
    "fence": "سور",
    "chemical": "مادة كيميائية",
    "chest": "صدر",
    "childhood": "طفولة"
   }
  },
  "12": {
   "id": "b1r12",
   "title": "مراجعة: كلمات من يوم 5، يوم 9",
   "topic": "",
   "text": "The table is fixed to the floor. The flag is above the door. The flood closed the road. The continuous noise kept me awake. In contrast, the evening was quiet, and the new bus is convenient.",
   "targets": [
    "fixed",
    "flag",
    "flood",
    "continuous",
    "contrast",
    "convenient"
   ],
   "ar": {
    "fixed": "ثابت",
    "flag": "علم",
    "flood": "فيضان",
    "continuous": "مستمر",
    "contrast": "تباين",
    "convenient": "مريح"
   }
  },
  "13": {
   "id": "b1r13",
   "title": "مراجعة: كلمات من يوم 6، يوم 10",
   "topic": "",
   "text": "The growth of the city is fast. A guard stands at the gate. The court found him guilty. She is determined to finish the course. The development of the app took a year, and the diagram explains the steps.",
   "targets": [
    "growth",
    "guard",
    "guilty",
    "determined",
    "development",
    "diagram"
   ],
   "ar": {
    "growth": "نمو",
    "guard": "حارس",
    "guilty": "مذنب",
    "determined": "عازم",
    "development": "تطوير",
    "diagram": "رسم بياني"
   }
  },
  "14": {
   "id": "b1r14",
   "title": "مراجعة: كلمات من يوم 7، يوم 11",
   "topic": "",
   "text": "His answer was indirect. There is an indoor pool near the hotel. In winter we stay indoors. The entertainment was good, and the drum was loud. He was drunk, so he could not drive.",
   "targets": [
    "indirect",
    "indoor",
    "indoors",
    "entertainment",
    "drum",
    "drunk"
   ],
   "ar": {
    "indirect": "غير مباشر",
    "indoor": "داخلي",
    "indoors": "جوه",
    "entertainment": "تسلية",
    "drum": "طبل",
    "drunk": "سكران"
   }
  },
  "15": {
   "id": "b1r15",
   "title": "مراجعة: كلمات من يوم 1، يوم 8، يوم 12",
   "topic": "",
   "text": "Water is a liquid. She studies literature at university. The cost of living is high. The dog tried to escape. Sleep is essential, and eventually he fell asleep. Bend your knees, and do not bite your nails.",
   "targets": [
    "liquid",
    "literature",
    "living",
    "escape",
    "essential",
    "eventually",
    "bend",
    "bite"
   ],
   "ar": {
    "liquid": "سائل",
    "literature": "أدب",
    "living": "معيشة",
    "escape": "يهرب",
    "essential": "أساسي",
    "eventually": "في الآخر",
    "bend": "يثني / يلين",
    "bite": "يعض"
   }
  },
  "16": {
   "id": "b1r16",
   "title": "مراجعة: كلمات من يوم 2، يوم 9، يوم 13",
   "topic": "",
   "text": "The loss was hard for the team. This hotel is a luxury. My father was mad about the broken window. Water can freeze at night. He frequently visits us, and our friendship is strong. The alarm rang at six, and the album is on the shelf.",
   "targets": [
    "loss",
    "luxury",
    "mad",
    "freeze",
    "frequently",
    "friendship",
    "alarm",
    "album"
   ],
   "ar": {
    "loss": "خسارة",
    "luxury": "رفاهية",
    "mad": "غضبان",
    "freeze": "يتجمد",
    "frequently": "بشكل متكرر",
    "friendship": "صداقة",
    "alarm": "منبه / إنذار",
    "album": "ألبوم"
   }
  },
  "17": {
   "id": "b1r17",
   "title": "مراجعة: كلمات من يوم 3، يوم 10، يوم 14",
   "topic": "",
   "text": "Accidents occur on this road. That is an odd question. This is an official letter. The report will highlight the main points. She is highly respected. They hire two new people, and this brand is popular. The brave man saved the child.",
   "targets": [
    "occur",
    "odd",
    "official",
    "highlight",
    "highly",
    "hire",
    "brand",
    "brave"
   ],
   "ar": {
    "occur": "يحدث",
    "odd": "غريب",
    "official": "رسمي",
    "highlight": "يبرز",
    "highly": "بدرجة عالية",
    "hire": "يوظف",
    "brand": "ماركة",
    "brave": "شجاع"
   }
  },
  "18": {
   "id": "b1r18",
   "title": "مراجعة: كلمات من يوم 4، يوم 11، يوم 15",
   "topic": "",
   "text": "I listen to a podcast every morning. He wrote a poem about the sea. The poet lives in our street. My intention is to finish today. They invest in new machines. The police investigate the case. He found an old coin, and his collection is big.",
   "targets": [
    "podcast",
    "poem",
    "poet",
    "intention",
    "invest",
    "investigate",
    "coin",
    "collection"
   ],
   "ar": {
    "podcast": "بودكاست",
    "poem": "قصيدة",
    "poet": "شاعر",
    "intention": "نية",
    "invest": "يستثمر",
    "investigate": "يحقق",
    "coin": "عملة معدنية",
    "collection": "مجموعة"
   }
  },
  "19": {
   "id": "b1r19",
   "title": "مراجعة: كلمات من يوم 5، يوم 12، يوم 16",
   "topic": "",
   "text": "Production is slow this month. Teaching is a hard profession. The company made a profit. Do not judge people quickly. She is keen to learn. My keyboard is broken. That was a cruel joke, and the city has a cultural centre.",
   "targets": [
    "production",
    "profession",
    "profit",
    "judge",
    "keen",
    "keyboard",
    "cruel",
    "cultural"
   ],
   "ar": {
    "production": "إنتاج",
    "profession": "مهنة",
    "profit": "ربح",
    "judge": "يحكم على",
    "keen": "حريص",
    "keyboard": "كيبورد",
    "cruel": "قاسي",
    "cultural": "ثقافي"
   }
  },
  "20": {
   "id": "b1r20",
   "title": "مراجعة: كلمات من يوم 6، يوم 13، يوم 17",
   "topic": "",
   "text": "They release the new film in May. I am proud of my sister. Can you prove it? Measure the table before you buy it. This shirt is a medium. Mental health matters, and I had difficulty with the last question. Speak to me directly.",
   "targets": [
    "release",
    "proud",
    "prove",
    "measure",
    "medium",
    "mental",
    "difficulty",
    "directly"
   ],
   "ar": {
    "release": "يطلق",
    "proud": "فخور",
    "prove": "يثبت",
    "measure": "يقيس",
    "medium": "وسط",
    "mental": "عقلي",
    "difficulty": "صعوبة",
    "directly": "مباشرة"
   }
  },
  "21": {
   "id": "b1r21",
   "title": "مراجعة: كلمات من يوم 7، يوم 14، يوم 18",
   "topic": "",
   "text": "Solar power is renewable. They rent a small flat. His repeated mistakes cost him the job. There is an outdoor market on Friday. The children play outdoors. The package arrived late. Do not stand near the edge. The editor read my article.",
   "targets": [
    "renewable",
    "rent",
    "repeated",
    "outdoor",
    "outdoors",
    "package",
    "edge",
    "editor"
   ],
   "ar": {
    "renewable": "متجدد",
    "rent": "يستأجر",
    "repeated": "متكرر",
    "outdoor": "خارجي",
    "outdoors": "بره",
    "package": "باكدج",
    "edge": "حرف",
    "editor": "محرر"
   }
  },
  "22": {
   "id": "b1r22",
   "title": "مراجعة: كلمات من يوم 8، يوم 15، يوم 19",
   "topic": "",
   "text": "The room was silent. That was a silly mistake. There is a similarity between the two words. The port is busy today. The portrait hangs in the hall. She will possibly come later. He is an experienced teacher, and the old battery can explode.",
   "targets": [
    "silent",
    "silly",
    "similarity",
    "port",
    "portrait",
    "possibly",
    "experienced",
    "explode"
   ],
   "ar": {
    "silent": "صامت",
    "silly": "سخيف",
    "similarity": "تشابه",
    "port": "ميناء",
    "portrait": "بورتريه",
    "possibly": "ربما",
    "experienced": "خبير",
    "explode": "ينفجر"
   }
  },
  "23": {
   "id": "b1r23",
   "title": "مراجعة: كلمات من يوم 9، يوم 16، يوم 20",
   "topic": "",
   "text": "The statue stands in the square. He walks with a stick. A stranger asked me for the way. This is a powerful engine. We need a practical plan. They pray every morning. The cat has soft fur, and the car is in the garage.",
   "targets": [
    "statue",
    "stick",
    "stranger",
    "powerful",
    "practical",
    "pray",
    "fur",
    "garage"
   ],
   "ar": {
    "statue": "تمثال",
    "stick": "عصا",
    "stranger": "غريب",
    "powerful": "قوي",
    "practical": "عملي",
    "pray": "يصلي",
    "fur": "فراء",
    "garage": "جراج"
   }
  }
 },
 "B2": {
  "8": {
   "id": "b2r8",
   "title": "مراجعة: كلمات من يوم 1، يوم 5",
   "topic": "",
   "text": "The creation of the new park took two years. A strange creature lives in this lake. The crew works at night. The agenda for the meeting is short. His aggressive tone surprised everyone. First aid saved the man's life.",
   "targets": [
    "creation",
    "creature",
    "crew",
    "agenda",
    "aggressive",
    "aid"
   ],
   "ar": {
    "creation": "إبداع",
    "creature": "مخلوق",
    "crew": "طاقم",
    "agenda": "جدول أعمال",
    "aggressive": "عنيف",
    "aid": "يساعد"
   }
  },
  "9": {
   "id": "b2r9",
   "title": "مراجعة: كلمات من يوم 2، يوم 6",
   "topic": "",
   "text": "You deserve a rest. She has a strong desire to learn. He was desperate for help. Do not blame the driver. The blind man walks with a stick. The bond between them is strong.",
   "targets": [
    "deserve",
    "desire",
    "desperate",
    "blame",
    "blind",
    "bond"
   ],
   "ar": {
    "deserve": "يستحق",
    "desire": "رغبة",
    "desperate": "في حالة صعبة",
    "blame": "يلوم",
    "blind": "أعمى",
    "bond": "رابطة"
   }
  },
  "10": {
   "id": "b2r10",
   "title": "مراجعة: كلمات من يوم 3، يوم 7",
   "topic": "",
   "text": "Her enthusiasm is clear. He is enthusiastic about the project. The entire team agrees. You must cite your sources. Every citizen can vote. This is a civil case, not a criminal one.",
   "targets": [
    "enthusiasm",
    "enthusiastic",
    "entire",
    "cite",
    "citizen",
    "civil"
   ],
   "ar": {
    "enthusiasm": "حماس",
    "enthusiastic": "متحمس",
    "entire": "كامل",
    "cite": "يستشهد بـ",
    "citizen": "مواطن",
    "civil": "مدني"
   }
  },
  "11": {
   "id": "b2r11",
   "title": "مراجعة: كلمات من يوم 4، يوم 8",
   "topic": "",
   "text": "The fee is paid once a year. The teacher gave me useful feedback. My fellow students helped me. My main concern is the cost. I am concerned about the result. His conduct was unacceptable.",
   "targets": [
    "fee",
    "feedback",
    "fellow",
    "concern",
    "concerned",
    "conduct"
   ],
   "ar": {
    "fee": "مصاريف",
    "feedback": "تقييم",
    "fellow": "زميل",
    "concern": "هم",
    "concerned": "قلقان",
    "conduct": "سلوك"
   }
  },
  "12": {
   "id": "b2r12",
   "title": "مراجعة: كلمات من يوم 5، يوم 9",
   "topic": "",
   "text": "I fully agree with you. The city will fund the new school. Trust is fundamental in a team. This detail is crucial. The doctors found a cure. The road follows a sharp curve.",
   "targets": [
    "fully",
    "fund",
    "fundamental",
    "crucial",
    "cure",
    "curve"
   ],
   "ar": {
    "fully": "بالكامل",
    "fund": "يموّل",
    "fundamental": "أساسي",
    "crucial": "حاسم",
    "cure": "علاج",
    "curve": "منحنى"
   }
  },
  "13": {
   "id": "b2r13",
   "title": "مراجعة: كلمات من يوم 6، يوم 10",
   "topic": "",
   "text": "They impose a new tax. He wants to impress his manager. I was impressed by her work. We distribute the food every Friday. The distribution of the money was fair. This district is quiet.",
   "targets": [
    "impose",
    "impress",
    "impressed",
    "distribute",
    "distribution",
    "district"
   ],
   "ar": {
    "impose": "يفرض",
    "impress": "يبهر",
    "impressed": "معجب",
    "distribute": "يوزع",
    "distribution": "توزيع",
    "district": "منطقة"
   }
  },
  "14": {
   "id": "b2r14",
   "title": "مراجعة: كلمات من يوم 7، يوم 11",
   "topic": "",
   "text": "The plan is largely complete. They launch the product in June. Her leadership changed the team. The examination lasts two hours. Send me a draft first. Do not drag the box.",
   "targets": [
    "largely",
    "launch",
    "leadership",
    "examination",
    "draft",
    "drag"
   ],
   "ar": {
    "largely": "بشكل كبير",
    "launch": "يطلق",
    "leadership": "قيادة",
    "examination": "امتحان",
    "draft": "مسودة",
    "drag": "يجر"
   }
  },
  "15": {
   "id": "b2r15",
   "title": "مراجعة: كلمات من يوم 1، يوم 8، يوم 12",
   "topic": "",
   "text": "The motor is old. Mount the screen on the wall. There are multiple options. She gave a firm answer. The flame was small. A flash of light woke me. The reason is apparent. Apparently, he left early.",
   "targets": [
    "motor",
    "mount",
    "multiple",
    "firm",
    "flame",
    "flash",
    "apparent",
    "apparently"
   ],
   "ar": {
    "motor": "محرك",
    "mount": "يثبت",
    "multiple": "عديد",
    "firm": "حازم",
    "flame": "لهب",
    "flash": "وميض",
    "apparent": "واضح",
    "apparently": "على ما يبدو"
   }
  },
  "16": {
   "id": "b2r16",
   "title": "مراجعة: كلمات من يوم 2، يوم 9، يوم 13",
   "topic": "",
   "text": "This machine can operate at night. My opponent played well. Many people oppose the plan. They govern the city together. Grab the handle. The pain will gradually stop. He felt ashamed of his words. Consider every aspect.",
   "targets": [
    "operate",
    "opponent",
    "oppose",
    "govern",
    "grab",
    "gradually",
    "ashamed",
    "aspect"
   ],
   "ar": {
    "operate": "تشتغل",
    "opponent": "منافس",
    "oppose": "يعارض",
    "govern": "يحكم",
    "grab": "يمسك",
    "gradually": "تدريجياً",
    "ashamed": "مكسوف",
    "aspect": "جانب"
   }
  },
  "17": {
   "id": "b2r17",
   "title": "مراجعة: كلمات من يوم 3، يوم 10، يوم 14",
   "topic": "",
   "text": "From my perspective, the plan works. This is the first phase. Fog is a common phenomenon here. My initial idea was different. Initially, nobody agreed. She took the initiative. Cite the article in your essay. Every citizen pays tax.",
   "targets": [
    "perspective",
    "phase",
    "phenomenon",
    "initial",
    "initially",
    "initiative",
    "cite",
    "citizen"
   ],
   "ar": {
    "perspective": "وجهة نظر",
    "phase": "مرحلة",
    "phenomenon": "ظاهرة",
    "initial": "أولي",
    "initially": "في البداية",
    "initiative": "مبادرة",
    "cite": "يستشهد بـ",
    "citizen": "مواطن"
   }
  },
  "18": {
   "id": "b2r18",
   "title": "مراجعة: كلمات من يوم 4، يوم 11، يوم 15",
   "topic": "",
   "text": "Raw wood needs time. We need a realistic plan. The price is reasonable. That is a logical answer. This is a long-term investment. My shoe is loose. The constant noise is tiring. He constantly checks his phone.",
   "targets": [
    "raw",
    "realistic",
    "reasonable",
    "logical",
    "long-term",
    "loose",
    "constant",
    "constantly"
   ],
   "ar": {
    "raw": "خام",
    "realistic": "واقعي",
    "reasonable": "معقول",
    "logical": "منطقي",
    "long-term": "طويل المدى",
    "loose": "مرتخي",
    "constant": "متواصل",
    "constantly": "باستمرار"
   }
  },
  "19": {
   "id": "b2r19",
   "title": "مراجعة: كلمات من يوم 5، يوم 12، يوم 16",
   "topic": "",
   "text": "I am satisfied with the result. This answer will not satisfy them. The saving is small. The majority voted yes. The mass of the box is heavy. They built a massive bridge. Sales decrease in winter. I am deeply grateful.",
   "targets": [
    "satisfied",
    "satisfy",
    "saving",
    "majority",
    "mass",
    "massive",
    "decrease",
    "deeply"
   ],
   "ar": {
    "satisfied": "راضي",
    "satisfy": "يرضي",
    "saving": "توفير",
    "majority": "الأغلبية",
    "mass": "كتلة",
    "massive": "ضخم",
    "decrease": "يقل",
    "deeply": "بعمق"
   }
  },
  "20": {
   "id": "b2r20",
   "title": "مراجعة: كلمات من يوم 6، يوم 13، يوم 17",
   "topic": "",
   "text": "The room is somewhat cold. We seek a better way. Select one answer. The heart is an organ. The origin of the word is Latin. Hurry, otherwise we will be late. He deliberately changed the plan. To my delight, she agreed.",
   "targets": [
    "somewhat",
    "seek",
    "select",
    "organ",
    "origin",
    "otherwise",
    "deliberately",
    "delight"
   ],
   "ar": {
    "somewhat": "شوية",
    "seek": "يبحث عن",
    "select": "يختار",
    "organ": "جهاز",
    "origin": "أصل",
    "otherwise": "وإلا",
    "deliberately": "عمداً",
    "delight": "فرحة"
   }
  }
 },
 "C1": {
 "8": {
  "id": "c1r8",
  "title": "مراجعة: كلمات من يوم 5، يوم 1",
  "topic": "",
  "text": "The company came close to bankruptcy after the auction of its main factory failed. Its earnings fell for three quarters, and the fiscal year closed with a levy on every imported commodity. The council voted to abolish the old fine for minor offences after a long campaign. The amendment came after an audit of the courts, and the attorney who wrote it had the right to authorize the numbers.",
  "targets": [
   "bankruptcy",
   "auction",
   "earnings",
   "fiscal",
   "abolish",
   "amendment",
   "audit",
   "attorney"
  ],
  "ar": {
   "bankruptcy": "إفلاس",
   "auction": "مزاد",
   "earnings": "أرباح",
   "fiscal": "مالي / خاص بالسنة المالية",
   "abolish": "يلغي",
   "amendment": "تعديل",
   "audit": "مراجعة وتفتيش",
   "attorney": "محامي"
  }
 },
 "9": {
  "id": "c1r9",
  "title": "مراجعة: كلمات من يوم 6، يوم 2",
  "topic": "",
  "text": "A columnist wrote a commentary that no commentator could ignore, and a correspondent in the capital got the same footage from a source who refused to be named. The new administrator took over a department where nobody was accountable for anything. She was authorized to administer the budget herself, and she began with a simple rule: every administrative decision must be written down, so that accountability stops being a word in a report.",
  "targets": [
   "columnist",
   "commentary",
   "commentator",
   "correspondent",
   "administrator",
   "accountable",
   "administer",
   "administrative"
  ],
  "ar": {
   "columnist": "كاتب عمود",
   "commentary": "تعليق / تحليل",
   "commentator": "معلّق",
   "correspondent": "مراسل",
   "administrator": "مدير إداري",
   "accountable": "مسؤول ومحاسَب",
   "administer": "يدير",
   "administrative": "إداري"
  }
 },
 "10": {
  "id": "c1r10",
  "title": "مراجعة: كلمات من يوم 7، يوم 3",
  "topic": "",
  "text": "A wildfire crossed the coastal road in August and burned the harvest of three farms. The ecological damage will take years to repair, and the marine life near the shore is still weak. The team wrote an algorithm that ranks every result in the browser, and the analytics showed that half the users left before the page loaded. On a slow broadband line the buffer ran dry, so they kept a backup of every file and moved the heavy work to a separate processor.",
  "targets": [
   "wildfire",
   "coastal",
   "harvest",
   "ecological",
   "algorithm",
   "analytics",
   "browser",
   "broadband"
  ],
  "ar": {
   "wildfire": "حريق غابات",
   "coastal": "ساحلي",
   "harvest": "محصول / حصاد",
   "ecological": "بيئي",
   "algorithm": "خوارزمية",
   "analytics": "تحليلات",
   "browser": "متصفح",
   "broadband": "إنترنت سريع"
  }
 },
 "11": {
  "id": "c1r11",
  "title": "مراجعة: كلمات من يوم 8، يوم 4",
  "topic": "",
  "text": "The coalition lost its majority in the referendum, and the new legislation needed a mandate nobody had asked for at the ballot. The clinic sees a chronic case every morning: a man whose kidney failed two years ago and who now comes for a dose of medicine and a clinical check.",
  "targets": [
   "coalition",
   "referendum",
   "legislation",
   "mandate",
   "chronic",
   "kidney",
   "dose",
   "clinical"
  ],
  "ar": {
   "coalition": "تحالف أحزاب",
   "referendum": "استفتاء",
   "legislation": "تشريع",
   "mandate": "تفويض",
   "chronic": "مزمن",
   "kidney": "كلية",
   "dose": "جرعة",
   "clinical": "إكلينيكي / سريري"
  }
 },
 "12": {
  "id": "c1r12",
  "title": "مراجعة: كلمات من يوم 9، يوم 5",
  "topic": "",
  "text": "The verdict came after four days of testimony, and the last witness had to testify twice. The prosecution decided to prosecute the driver and built its case on one recording, and the prosecutor asked for the maximum penalty. The company came close to bankruptcy after the auction of its main factory failed. Its earnings fell for three quarters, and the fiscal year closed with a levy on every imported commodity.",
  "targets": [
   "verdict",
   "testimony",
   "testify",
   "prosecution",
   "bankruptcy",
   "auction",
   "earnings",
   "fiscal"
  ],
  "ar": {
   "verdict": "حكم",
   "testimony": "شهادة",
   "testify": "يشهد",
   "prosecution": "النيابة / الادعاء",
   "bankruptcy": "إفلاس",
   "auction": "مزاد",
   "earnings": "أرباح",
   "fiscal": "مالي / خاص بالسنة المالية"
  }
 },
 "13": {
  "id": "c1r13",
  "title": "مراجعة: كلمات من يوم 10، يوم 6",
  "topic": "",
  "text": "The militia took the airport in a coup that nobody expected, and a militant faction of the old army joined them before dawn. A rebel commander now controls the northern road, and the rebellion has cost more than the war itself. A columnist wrote a commentary that no commentator could ignore, and a correspondent in the capital got the same footage from a source who refused to be named.",
  "targets": [
   "militia",
   "coup",
   "faction",
   "rebel",
   "columnist",
   "commentary",
   "commentator",
   "correspondent"
  ],
  "ar": {
   "militia": "مليشيا",
   "coup": "انقلاب",
   "faction": "فصيل",
   "rebel": "متمرد",
   "columnist": "كاتب عمود",
   "commentary": "تعليق / تحليل",
   "commentator": "معلّق",
   "correspondent": "مراسل"
  }
 },
 "14": {
  "id": "c1r14",
  "title": "مراجعة: كلمات من يوم 11، يوم 7",
  "topic": "",
  "text": "The recruitment process took three weeks, and the personnel office asked every candidate to delegate one task to a colleague during the trial day. The supervisor had to supervise the whole floor and report on supervision once a week. A wildfire crossed the coastal road in August and burned the harvest of three farms. The ecological damage will take years to repair, and the marine life near the shore is still weak.",
  "targets": [
   "recruitment",
   "personnel",
   "delegate",
   "supervisor",
   "wildfire",
   "coastal",
   "harvest",
   "ecological"
  ],
  "ar": {
   "recruitment": "توظيف",
   "personnel": "الموظفين / شؤون العاملين",
   "delegate": "يفوّض",
   "supervisor": "مشرف",
   "wildfire": "حريق غابات",
   "coastal": "ساحلي",
   "harvest": "محصول / حصاد",
   "ecological": "بيئي"
  }
 },
 "15": {
  "id": "c1r15",
  "title": "مراجعة: كلمات من يوم 12، يوم 8، يوم 1",
  "topic": "",
  "text": "Her spouse works nights, so the parental duties fell on her during the pregnancy, and the nursery was ready two weeks before the infant arrived. The coalition lost its majority in the referendum, and the new legislation needed a mandate nobody had asked for at the ballot. The council voted to abolish the old fine for minor offences after a long campaign. The amendment came after an audit of the courts, and the attorney who wrote it had the right to authorize the numbers.",
  "targets": [
   "spouse",
   "parental",
   "pregnancy",
   "nursery",
   "coalition",
   "referendum",
   "legislation",
   "mandate",
   "abolish",
   "amendment",
   "audit",
   "attorney"
  ],
  "ar": {
   "spouse": "الزوج أو الزوجة",
   "parental": "خاص بالأبوة والأمومة",
   "pregnancy": "حمل",
   "nursery": "حضانة",
   "coalition": "تحالف أحزاب",
   "referendum": "استفتاء",
   "legislation": "تشريع",
   "mandate": "تفويض",
   "abolish": "يلغي",
   "amendment": "تعديل",
   "audit": "مراجعة وتفتيش",
   "attorney": "محامي"
  }
 },
 "16": {
  "id": "c1r16",
  "title": "مراجعة: كلمات من يوم 13، يوم 9، يوم 2",
  "topic": "",
  "text": "The municipal council wants every civic group to take part in the citizenship program, and the first project is the intersection beside the port. The verdict came after four days of testimony, and the last witness had to testify twice. The prosecution decided to prosecute the driver and built its case on one recording, and the prosecutor asked for the maximum penalty. The new administrator took over a department where nobody was accountable for anything. She was authorized to administer the budget herself, and she began with a simple rule: every administrative decision must be written down, so that accountability stops being a word in a report.",
  "targets": [
   "municipal",
   "civic",
   "citizenship",
   "intersection",
   "verdict",
   "testimony",
   "testify",
   "prosecution",
   "administrator",
   "accountable",
   "administer",
   "administrative"
  ],
  "ar": {
   "municipal": "خاص بالبلدية",
   "civic": "مدني / خاص بالمواطنة",
   "citizenship": "مواطنة",
   "intersection": "تقاطع طرق",
   "verdict": "حكم",
   "testimony": "شهادة",
   "testify": "يشهد",
   "prosecution": "النيابة / الادعاء",
   "administrator": "مدير إداري",
   "accountable": "مسؤول ومحاسَب",
   "administer": "يدير",
   "administrative": "إداري"
  }
 },
 "17": {
  "id": "c1r17",
  "title": "مراجعة: كلمات من يوم 14، يوم 10، يوم 3",
  "topic": "",
  "text": "The grief after his brother died turned into guilt, and then into rage that he could not explain. He had no hatred for anyone, but he asked for no mercy either, and the compassion of his friends felt like pity. The militia took the airport in a coup that nobody expected, and a militant faction of the old army joined them before dawn. A rebel commander now controls the northern road, and the rebellion has cost more than the war itself. The team wrote an algorithm that ranks every result in the browser, and the analytics showed that half the users left before the page loaded. On a slow broadband line the buffer ran dry, so they kept a backup of every file and moved the heavy work to a separate processor.",
  "targets": [
   "grief",
   "guilt",
   "rage",
   "hatred",
   "militia",
   "coup",
   "faction",
   "rebel",
   "algorithm",
   "analytics",
   "browser",
   "broadband"
  ],
  "ar": {
   "grief": "حزن شديد",
   "guilt": "ذنب / إحساس بالذنب",
   "rage": "غضب شديد",
   "hatred": "كره",
   "militia": "مليشيا",
   "coup": "انقلاب",
   "faction": "فصيل",
   "rebel": "متمرد",
   "algorithm": "خوارزمية",
   "analytics": "تحليلات",
   "browser": "متصفح",
   "broadband": "إنترنت سريع"
  }
 },
 "18": {
  "id": "c1r18",
  "title": "مراجعة: كلمات من يوم 15، يوم 11، يوم 4",
  "topic": "",
  "text": "The decision needed cognitive effort, and consciousness of the risk made everyone slower. His reasoning was clear but his logic had a hole, and a rational answer is not always a good one. The recruitment process took three weeks, and the personnel office asked every candidate to delegate one task to a colleague during the trial day. The supervisor had to supervise the whole floor and report on supervision once a week. The clinic sees a chronic case every morning: a man whose kidney failed two years ago and who now comes for a dose of medicine and a clinical check.",
  "targets": [
   "cognitive",
   "consciousness",
   "reasoning",
   "logic",
   "recruitment",
   "personnel",
   "delegate",
   "supervisor",
   "chronic",
   "kidney",
   "dose",
   "clinical"
  ],
  "ar": {
   "cognitive": "معرفي / ذهني",
   "consciousness": "إدراك / وعي",
   "reasoning": "استدلال",
   "logic": "منطق",
   "recruitment": "توظيف",
   "personnel": "الموظفين / شؤون العاملين",
   "delegate": "يفوّض",
   "supervisor": "مشرف",
   "chronic": "مزمن",
   "kidney": "كلية",
   "dose": "جرعة",
   "clinical": "إكلينيكي / سريري"
  }
 },
 "19": {
  "id": "c1r19",
  "title": "مراجعة: كلمات من يوم 16، يوم 12، يوم 5",
  "topic": "",
  "text": "She can articulate an argument in a way that makes the whole room listen, and her verbal skill is matched by a vocal delivery that never shakes. The rhetoric of the speech was simple, and the discourse that followed it in the press was not. Her spouse works nights, so the parental duties fell on her during the pregnancy, and the nursery was ready two weeks before the infant arrived. The company came close to bankruptcy after the auction of its main factory failed. Its earnings fell for three quarters, and the fiscal year closed with a levy on every imported commodity.",
  "targets": [
   "articulate",
   "verbal",
   "vocal",
   "rhetoric",
   "spouse",
   "parental",
   "pregnancy",
   "nursery",
   "bankruptcy",
   "auction",
   "earnings",
   "fiscal"
  ],
  "ar": {
   "articulate": "يعبّر بوضوح",
   "verbal": "لفظي",
   "vocal": "صوتي",
   "rhetoric": "بلاغة / خطابة",
   "spouse": "الزوج أو الزوجة",
   "parental": "خاص بالأبوة والأمومة",
   "pregnancy": "حمل",
   "nursery": "حضانة",
   "bankruptcy": "إفلاس",
   "auction": "مزاد",
   "earnings": "أرباح",
   "fiscal": "مالي / خاص بالسنة المالية"
  }
 },
 "20": {
  "id": "c1r20",
  "title": "مراجعة: كلمات من يوم 17، يوم 13، يوم 6",
  "topic": "",
  "text": "The clinic became the centre of a fight about abortion that turned a quiet activist into a national figure. The aggression of the two sides grew acute, and the two camps looked alike from a distance, each side treating the other as alien, amid claims that nobody could check. The municipal council wants every civic group to take part in the citizenship program, and the first project is the intersection beside the port. A columnist wrote a commentary that no commentator could ignore, and a correspondent in the capital got the same footage from a source who refused to be named.",
  "targets": [
   "abortion",
   "activist",
   "aggression",
   "acute",
   "municipal",
   "civic",
   "citizenship",
   "intersection",
   "columnist",
   "commentary",
   "commentator",
   "correspondent"
  ],
  "ar": {
   "abortion": "إجهاض",
   "activist": "ناشط",
   "aggression": "عدوانية",
   "acute": "حاد / شديد",
   "municipal": "خاص بالبلدية",
   "civic": "مدني / خاص بالمواطنة",
   "citizenship": "مواطنة",
   "intersection": "تقاطع طرق",
   "columnist": "كاتب عمود",
   "commentary": "تعليق / تحليل",
   "commentator": "معلّق",
   "correspondent": "مراسل"
  }
 },
 "21": {
  "id": "c1r21",
  "title": "مراجعة: كلمات من يوم 18، يوم 14، يوم 7",
  "topic": "",
  "text": "The archive of the old arena holds an array of files on the assassination, and the arm of the state that kept them has never opened the boxes. The grief after his brother died turned into guilt, and then into rage that he could not explain. He had no hatred for anyone, but he asked for no mercy either, and the compassion of his friends felt like pity. A wildfire crossed the coastal road in August and burned the harvest of three farms. The ecological damage will take years to repair, and the marine life near the shore is still weak.",
  "targets": [
   "archive",
   "arena",
   "array",
   "assassination",
   "grief",
   "guilt",
   "rage",
   "hatred",
   "wildfire",
   "coastal",
   "harvest",
   "ecological"
  ],
  "ar": {
   "archive": "أرشيف",
   "arena": "صالة / ساحة",
   "array": "تشكيلة / مجموعة",
   "assassination": "اغتيال",
   "grief": "حزن شديد",
   "guilt": "ذنب / إحساس بالذنب",
   "rage": "غضب شديد",
   "hatred": "كره",
   "wildfire": "حريق غابات",
   "coastal": "ساحلي",
   "harvest": "محصول / حصاد",
   "ecological": "بيئي"
  }
 },
 "22": {
  "id": "c1r22",
  "title": "مراجعة: كلمات من يوم 19، يوم 15، يوم 8",
  "topic": "",
  "text": "Beneath the market the tunnel was dark, and the beneficiary of the contract was a cousin of the bishop, a bizarre detail that made the papers. The decision needed cognitive effort, and consciousness of the risk made everyone slower. His reasoning was clear but his logic had a hole, and a rational answer is not always a good one. The coalition lost its majority in the referendum, and the new legislation needed a mandate nobody had asked for at the ballot.",
  "targets": [
   "beneath",
   "beneficiary",
   "bishop",
   "bizarre",
   "cognitive",
   "consciousness",
   "reasoning",
   "logic",
   "coalition",
   "referendum",
   "legislation",
   "mandate"
  ],
  "ar": {
   "beneath": "تحت",
   "beneficiary": "المستفيد",
   "bishop": "أسقف",
   "bizarre": "غريب جداً",
   "cognitive": "معرفي / ذهني",
   "consciousness": "إدراك / وعي",
   "reasoning": "استدلال",
   "logic": "منطق",
   "coalition": "تحالف أحزاب",
   "referendum": "استفتاء",
   "legislation": "تشريع",
   "mandate": "تفويض"
  }
 },
 "23": {
  "id": "c1r23",
  "title": "مراجعة: كلمات من يوم 20، يوم 16، يوم 9",
  "topic": "",
  "text": "The cabinet met on the day of the burial, and a burst of anger in the room was picked up by every channel. The buzz around the auction was louder than the calculation behind it, and a cancellation of two lots changed the total. She can articulate an argument in a way that makes the whole room listen, and her verbal skill is matched by a vocal delivery that never shakes. The rhetoric of the speech was simple, and the discourse that followed it in the press was not. The verdict came after four days of testimony, and the last witness had to testify twice. The prosecution decided to prosecute the driver and built its case on one recording, and the prosecutor asked for the maximum penalty.",
  "targets": [
   "cabinet",
   "burial",
   "burst",
   "buzz",
   "articulate",
   "verbal",
   "vocal",
   "rhetoric",
   "verdict",
   "testimony",
   "testify",
   "prosecution"
  ],
  "ar": {
   "cabinet": "مجلس الوزراء / خزانة",
   "burial": "دفن",
   "burst": "انفجار مفاجئ",
   "buzz": "ضجة / حديث الناس",
   "articulate": "يعبّر بوضوح",
   "verbal": "لفظي",
   "vocal": "صوتي",
   "rhetoric": "بلاغة / خطابة",
   "verdict": "حكم",
   "testimony": "شهادة",
   "testify": "يشهد",
   "prosecution": "النيابة / الادعاء"
  }
 },
 "24": {
  "id": "c1r24",
  "title": "مراجعة: كلمات من يوم 21، يوم 17، يوم 10",
  "topic": "",
  "text": "Two teams had to collaborate on a single file, and the collaboration broke down when a collision of names delayed the launch. The commissioner asked them to commence again with a collective plan, and a communist member of the board called the cluster of small suppliers comparable to a cartel. The clinic became the centre of a fight about abortion that turned a quiet activist into a national figure. The aggression of the two sides grew acute, and the two camps looked alike from a distance, each side treating the other as alien, amid claims that nobody could check. The militia took the airport in a coup that nobody expected, and a militant faction of the old army joined them before dawn. A rebel commander now controls the northern road, and the rebellion has cost more than the war itself.",
  "targets": [
   "collaborate",
   "collaboration",
   "collision",
   "commissioner",
   "abortion",
   "activist",
   "aggression",
   "acute",
   "militia",
   "coup",
   "faction",
   "rebel"
  ],
  "ar": {
   "collaborate": "يتعاون",
   "collaboration": "تعاون",
   "collision": "تصادم",
   "commissioner": "مفوض / مسؤول كبير",
   "abortion": "إجهاض",
   "activist": "ناشط",
   "aggression": "عدوانية",
   "acute": "حاد / شديد",
   "militia": "مليشيا",
   "coup": "انقلاب",
   "faction": "فصيل",
   "rebel": "متمرد"
  }
 },
 "25": {
  "id": "c1r25",
  "title": "مراجعة: كلمات من يوم 22، يوم 18، يوم 11",
  "topic": "",
  "text": "The director tried to conceal the report, but a leak forced him to concede that the figures were wrong. Nobody could conceive of a concession that the other side would accept, and the board chose to condemn the delay in public. The archive of the old arena holds an array of files on the assassination, and the arm of the state that kept them has never opened the boxes. The recruitment process took three weeks, and the personnel office asked every candidate to delegate one task to a colleague during the trial day. The supervisor had to supervise the whole floor and report on supervision once a week.",
  "targets": [
   "conceal",
   "concede",
   "conceive",
   "concession",
   "archive",
   "arena",
   "array",
   "assassination",
   "recruitment",
   "personnel",
   "delegate",
   "supervisor"
  ],
  "ar": {
   "conceal": "يخفي",
   "concede": "يعترف / يتنازل",
   "conceive": "يتصور",
   "concession": "تنازل",
   "archive": "أرشيف",
   "arena": "صالة / ساحة",
   "array": "تشكيلة / مجموعة",
   "assassination": "اغتيال",
   "recruitment": "توظيف",
   "personnel": "الموظفين / شؤون العاملين",
   "delegate": "يفوّض",
   "supervisor": "مشرف"
  }
 },
 "26": {
  "id": "c1r26",
  "title": "مراجعة: كلمات من يوم 23، يوم 19، يوم 12",
  "topic": "",
  "text": "The contender for the contract was a cooperative of small firms, and the contention between the two bids went on continually for a month. Contrary to the report, the conversion of the old mill cost twice the estimate, and the main contributor to the delay was the copper wiring. Beneath the market the tunnel was dark, and the beneficiary of the contract was a cousin of the bishop, a bizarre detail that made the papers. Her spouse works nights, so the parental duties fell on her during the pregnancy, and the nursery was ready two weeks before the infant arrived.",
  "targets": [
   "contender",
   "contention",
   "continually",
   "contrary",
   "beneath",
   "beneficiary",
   "bishop",
   "bizarre",
   "spouse",
   "parental",
   "pregnancy",
   "nursery"
  ],
  "ar": {
   "contender": "منافس",
   "contention": "نزاع / خلاف",
   "continually": "بشكل متواصل",
   "contrary": "على عكس",
   "beneath": "تحت",
   "beneficiary": "المستفيد",
   "bishop": "أسقف",
   "bizarre": "غريب جداً",
   "spouse": "الزوج أو الزوجة",
   "parental": "خاص بالأبوة والأمومة",
   "pregnancy": "حمل",
   "nursery": "حضانة"
  }
 },
 "27": {
  "id": "c1r27",
  "title": "مراجعة: كلمات من يوم 24، يوم 20، يوم 13",
  "topic": "",
  "text": "At dawn the field was covered with debris, and the decision-making of the night before looked damaging in the light. The cabinet met on the day of the burial, and a burst of anger in the room was picked up by every channel. The buzz around the auction was louder than the calculation behind it, and a cancellation of two lots changed the total. The municipal council wants every civic group to take part in the citizenship program, and the first project is the intersection beside the port.",
  "targets": [
   "dawn",
   "debris",
   "decision-making",
   "damaging",
   "cabinet",
   "burial",
   "burst",
   "buzz",
   "municipal",
   "civic",
   "citizenship",
   "intersection"
  ],
  "ar": {
   "dawn": "فجر",
   "debris": "حطام",
   "decision-making": "اتخاذ القرار",
   "damaging": "مضر",
   "cabinet": "مجلس الوزراء / خزانة",
   "burial": "دفن",
   "burst": "انفجار مفاجئ",
   "buzz": "ضجة / حديث الناس",
   "municipal": "خاص بالبلدية",
   "civic": "مدني / خاص بالمواطنة",
   "citizenship": "مواطنة",
   "intersection": "تقاطع طرق"
  }
 },
 "28": {
  "id": "c1r28",
  "title": "مراجعة: كلمات من يوم 25، يوم 21، يوم 14",
  "topic": "",
  "text": "The council decided to designate the old school as a heritage site, which is desirable for the district but costly for the owner. A desktop survey of the roof showed a destructive leak, and the detection of damp took two weeks. Two teams had to collaborate on a single file, and the collaboration broke down when a collision of names delayed the launch. The commissioner asked them to commence again with a collective plan, and a communist member of the board called the cluster of small suppliers comparable to a cartel. The grief after his brother died turned into guilt, and then into rage that he could not explain. He had no hatred for anyone, but he asked for no mercy either, and the compassion of his friends felt like pity.",
  "targets": [
   "designate",
   "desirable",
   "desktop",
   "destructive",
   "collaborate",
   "collaboration",
   "collision",
   "commissioner",
   "grief",
   "guilt",
   "rage",
   "hatred"
  ],
  "ar": {
   "designate": "يصنّف / يحدد",
   "desirable": "مرغوب",
   "desktop": "مكتبي / على الكمبيوتر",
   "destructive": "مدمّر",
   "collaborate": "يتعاون",
   "collaboration": "تعاون",
   "collision": "تصادم",
   "commissioner": "مفوض / مسؤول كبير",
   "grief": "حزن شديد",
   "guilt": "ذنب / إحساس بالذنب",
   "rage": "غضب شديد",
   "hatred": "كره"
  }
 },
 "29": {
  "id": "c1r29",
  "title": "مراجعة: كلمات من يوم 26، يوم 22، يوم 15",
  "topic": "",
  "text": "A disturbing number of accidents on the ring road has forced the ministry to divert traffic through the old town, and the documentation for the change runs to four hundred pages. The domain of the highway police ends at the bridge, and the dominance of private cars is the reason for the queue. The director tried to conceal the report, but a leak forced him to concede that the figures were wrong. Nobody could conceive of a concession that the other side would accept, and the board chose to condemn the delay in public. The decision needed cognitive effort, and consciousness of the risk made everyone slower. His reasoning was clear but his logic had a hole, and a rational answer is not always a good one.",
  "targets": [
   "disturbing",
   "divert",
   "documentation",
   "domain",
   "conceal",
   "concede",
   "conceive",
   "concession",
   "cognitive",
   "consciousness",
   "reasoning",
   "logic"
  ],
  "ar": {
   "disturbing": "مقلق",
   "divert": "يحوّل مسار",
   "documentation": "مستندات",
   "domain": "نطاق / مجال",
   "conceal": "يخفي",
   "concede": "يعترف / يتنازل",
   "conceive": "يتصور",
   "concession": "تنازل",
   "cognitive": "معرفي / ذهني",
   "consciousness": "إدراك / وعي",
   "reasoning": "استدلال",
   "logic": "منطق"
  }
 },
 "30": {
  "id": "c1r30",
  "title": "مراجعة: كلمات من يوم 27، يوم 23، يوم 16",
  "topic": "",
  "text": "The campaign had to encompass every district, and small donors were the point. An encouraging first week brought an endless stream of pledges, and the organizers had to endeavor to keep the books open. The contender for the contract was a cooperative of small firms, and the contention between the two bids went on continually for a month. Contrary to the report, the conversion of the old mill cost twice the estimate, and the main contributor to the delay was the copper wiring. She can articulate an argument in a way that makes the whole room listen, and her verbal skill is matched by a vocal delivery that never shakes. The rhetoric of the speech was simple, and the discourse that followed it in the press was not.",
  "targets": [
   "encompass",
   "encouraging",
   "endless",
   "endeavor",
   "contender",
   "contention",
   "continually",
   "contrary",
   "articulate",
   "verbal",
   "vocal",
   "rhetoric"
  ],
  "ar": {
   "encompass": "يشمل",
   "encouraging": "مشجّع",
   "endless": "لا ينتهي",
   "endeavor": "يسعى / يجتهد",
   "contender": "منافس",
   "contention": "نزاع / خلاف",
   "continually": "بشكل متواصل",
   "contrary": "على عكس",
   "articulate": "يعبّر بوضوح",
   "verbal": "لفظي",
   "vocal": "صوتي",
   "rhetoric": "بلاغة / خطابة"
  }
 },
 "31": {
  "id": "c1r31",
  "title": "مراجعة: كلمات من يوم 28، يوم 24، يوم 17",
  "topic": "",
  "text": "The exclusion of small firms from the tender was exclusive in practice, and the rule was applied exclusively to the south. The council had to execute the order before it could expire, and the execution of the plan began in March. At dawn the field was covered with debris, and the decision-making of the night before looked damaging in the light. The clinic became the centre of a fight about abortion that turned a quiet activist into a national figure. The aggression of the two sides grew acute, and the two camps looked alike from a distance, each side treating the other as alien, amid claims that nobody could check.",
  "targets": [
   "exclusion",
   "exclusive",
   "exclusively",
   "execute",
   "dawn",
   "debris",
   "decision-making",
   "damaging",
   "abortion",
   "activist",
   "aggression",
   "acute"
  ],
  "ar": {
   "exclusion": "استبعاد",
   "exclusive": "حصري",
   "exclusively": "حصراً",
   "execute": "ينفّذ",
   "dawn": "فجر",
   "debris": "حطام",
   "decision-making": "اتخاذ القرار",
   "damaging": "مضر",
   "abortion": "إجهاض",
   "activist": "ناشط",
   "aggression": "عدوانية",
   "acute": "حاد / شديد"
  }
 },
 "32": {
  "id": "c1r32",
  "title": "مراجعة: كلمات من يوم 29، يوم 25، يوم 18",
  "topic": "",
  "text": "The team needed flexibility to flourish under a fluid schedule, and the follow-up after every meeting was the only thing that kept them together. The council decided to designate the old school as a heritage site, which is desirable for the district but costly for the owner. A desktop survey of the roof showed a destructive leak, and the detection of damp took two weeks. The archive of the old arena holds an array of files on the assassination, and the arm of the state that kept them has never opened the boxes.",
  "targets": [
   "flexibility",
   "flourish",
   "fluid",
   "follow-up",
   "designate",
   "desirable",
   "desktop",
   "destructive",
   "archive",
   "arena",
   "array",
   "assassination"
  ],
  "ar": {
   "flexibility": "مرونة",
   "flourish": "يزدهر",
   "fluid": "متغير / سائل",
   "follow-up": "متابعة",
   "designate": "يصنّف / يحدد",
   "desirable": "مرغوب",
   "desktop": "مكتبي / على الكمبيوتر",
   "destructive": "مدمّر",
   "archive": "أرشيف",
   "arena": "صالة / ساحة",
   "array": "تشكيلة / مجموعة",
   "assassination": "اغتيال"
  }
 },
 "33": {
  "id": "c1r33",
  "title": "مراجعة: كلمات من يوم 30، يوم 26، يوم 19",
  "topic": "",
  "text": "The daily grind of the workshop is a grip on the whole street, and the gross income of the owner is smaller than it looks. A hack on the payment system cost him a week, and the hail in March took the roof. A disturbing number of accidents on the ring road has forced the ministry to divert traffic through the old town, and the documentation for the change runs to four hundred pages. The domain of the highway police ends at the bridge, and the dominance of private cars is the reason for the queue. Beneath the market the tunnel was dark, and the beneficiary of the contract was a cousin of the bishop, a bizarre detail that made the papers.",
  "targets": [
   "grind",
   "grip",
   "gross",
   "hack",
   "disturbing",
   "divert",
   "documentation",
   "domain",
   "beneath",
   "beneficiary",
   "bishop",
   "bizarre"
  ],
  "ar": {
   "grind": "كَدح / عمل متكرر",
   "grip": "قبضة / سيطرة",
   "gross": "إجمالي",
   "hack": "اختراق",
   "disturbing": "مقلق",
   "divert": "يحوّل مسار",
   "documentation": "مستندات",
   "domain": "نطاق / مجال",
   "beneath": "تحت",
   "beneficiary": "المستفيد",
   "bishop": "أسقف",
   "bizarre": "غريب جداً"
  }
 },
 "34": {
  "id": "c1r34",
  "title": "مراجعة: كلمات من يوم 31، يوم 27، يوم 20",
  "topic": "",
  "text": "The hospitality of the small clinic is famous, and its hub of two rooms serves a whole district. A hybrid system of paper and screen made identification slow, and the immense pressure of winter made it worse. The campaign had to encompass every district, and small donors were the point. An encouraging first week brought an endless stream of pledges, and the organizers had to endeavor to keep the books open. The cabinet met on the day of the burial, and a burst of anger in the room was picked up by every channel. The buzz around the auction was louder than the calculation behind it, and a cancellation of two lots changed the total.",
  "targets": [
   "hospitality",
   "hub",
   "hybrid",
   "identification",
   "encompass",
   "encouraging",
   "endless",
   "endeavor",
   "cabinet",
   "burial",
   "burst",
   "buzz"
  ],
  "ar": {
   "hospitality": "حسن الضيافة",
   "hub": "مركز / محور",
   "hybrid": "هجين / مختلط",
   "identification": "تعريف / تحديد هوية",
   "encompass": "يشمل",
   "encouraging": "مشجّع",
   "endless": "لا ينتهي",
   "endeavor": "يسعى / يجتهد",
   "cabinet": "مجلس الوزراء / خزانة",
   "burial": "دفن",
   "burst": "انفجار مفاجئ",
   "buzz": "ضجة / حديث الناس"
  }
 },
 "35": {
  "id": "c1r35",
  "title": "مراجعة: كلمات من يوم 32، يوم 28، يوم 21",
  "topic": "",
  "text": "The inspector came to inquire about an injustice that an inmate had reported, and the insider who passed the letter to the press is still unknown. The exclusion of small firms from the tender was exclusive in practice, and the rule was applied exclusively to the south. The council had to execute the order before it could expire, and the execution of the plan began in March. Two teams had to collaborate on a single file, and the collaboration broke down when a collision of names delayed the launch. The commissioner asked them to commence again with a collective plan, and a communist member of the board called the cluster of small suppliers comparable to a cartel.",
  "targets": [
   "inquire",
   "injustice",
   "inmate",
   "insider",
   "exclusion",
   "exclusive",
   "exclusively",
   "execute",
   "collaborate",
   "collaboration",
   "collision",
   "commissioner"
  ],
  "ar": {
   "inquire": "يستفسر",
   "injustice": "ظلم",
   "inmate": "سجين",
   "insider": "شخص من الداخل",
   "exclusion": "استبعاد",
   "exclusive": "حصري",
   "exclusively": "حصراً",
   "execute": "ينفّذ",
   "collaborate": "يتعاون",
   "collaboration": "تعاون",
   "collision": "تصادم",
   "commissioner": "مفوض / مسؤول كبير"
  }
 },
 "36": {
  "id": "c1r36",
  "title": "مراجعة: كلمات من يوم 33، يوم 29، يوم 22",
  "topic": "",
  "text": "The kidnap case was invisible in the press for two days, and the family chose to invoke an old law to force a joint statement. The involvement of two officers is under review, and a detail that seemed irrelevant became the key. The team needed flexibility to flourish under a fluid schedule, and the follow-up after every meeting was the only thing that kept them together. The director tried to conceal the report, but a leak forced him to concede that the figures were wrong. Nobody could conceive of a concession that the other side would accept, and the board chose to condemn the delay in public.",
  "targets": [
   "kidnap",
   "invisible",
   "joint",
   "involvement",
   "flexibility",
   "flourish",
   "fluid",
   "follow-up",
   "conceal",
   "concede",
   "conceive",
   "concession"
  ],
  "ar": {
   "kidnap": "اختطاف",
   "invisible": "غير مرئي",
   "joint": "مشترك",
   "involvement": "تورط / مشاركة",
   "flexibility": "مرونة",
   "flourish": "يزدهر",
   "fluid": "متغير / سائل",
   "follow-up": "متابعة",
   "conceal": "يخفي",
   "concede": "يعترف / يتنازل",
   "conceive": "يتصور",
   "concession": "تنازل"
  }
 },
 "37": {
  "id": "c1r37",
  "title": "مراجعة: كلمات من يوم 34، يوم 30، يوم 23",
  "topic": "",
  "text": "The likelihood of a breakdown rises with every year, and a limb of the old machinery has already been replaced twice. The linear layout of the floor is a long-standing problem, and a longtime worker can linger at one machine for an hour. The daily grind of the workshop is a grip on the whole street, and the gross income of the owner is smaller than it looks. A hack on the payment system cost him a week, and the hail in March took the roof. The contender for the contract was a cooperative of small firms, and the contention between the two bids went on continually for a month. Contrary to the report, the conversion of the old mill cost twice the estimate, and the main contributor to the delay was the copper wiring.",
  "targets": [
   "likelihood",
   "limb",
   "linear",
   "linger",
   "grind",
   "grip",
   "gross",
   "hack",
   "contender",
   "contention",
   "continually",
   "contrary"
  ],
  "ar": {
   "likelihood": "احتمال",
   "limb": "طرف / جزء",
   "linear": "خطي",
   "linger": "يبقى / يتلكأ",
   "grind": "كَدح / عمل متكرر",
   "grip": "قبضة / سيطرة",
   "gross": "إجمالي",
   "hack": "اختراق",
   "contender": "منافس",
   "contention": "نزاع / خلاف",
   "continually": "بشكل متواصل",
   "contrary": "على عكس"
  }
 },
 "38": {
  "id": "c1r38",
  "title": "مراجعة: كلمات من يوم 35، يوم 31، يوم 24",
  "topic": "",
  "text": "The medieval chapel is used for meditation every Thursday, and the melody of the old organ is played by a volunteer. A memorial to the workers who died in the mill stands beside the gate, and the mere presence of the building is enough for most visitors. The hospitality of the small clinic is famous, and its hub of two rooms serves a whole district. A hybrid system of paper and screen made identification slow, and the immense pressure of winter made it worse. At dawn the field was covered with debris, and the decision-making of the night before looked damaging in the light.",
  "targets": [
   "medieval",
   "meditation",
   "melody",
   "memorial",
   "hospitality",
   "hub",
   "hybrid",
   "identification",
   "dawn",
   "debris",
   "decision-making",
   "damaging"
  ],
  "ar": {
   "medieval": "من العصور الوسطى",
   "meditation": "تأمل",
   "melody": "لحن",
   "memorial": "نصب تذكاري",
   "hospitality": "حسن الضيافة",
   "hub": "مركز / محور",
   "hybrid": "هجين / مختلط",
   "identification": "تعريف / تحديد هوية",
   "dawn": "فجر",
   "debris": "حطام",
   "decision-making": "اتخاذ القرار",
   "damaging": "مضر"
  }
 },
 "39": {
  "id": "c1r39",
  "title": "مراجعة: كلمات من يوم 36، يوم 32، يوم 25",
  "topic": "",
  "text": "The nationwide chain arrived with a net of new stores, and it found a niche that the local shops had neglected. The inspector came to inquire about an injustice that an inmate had reported, and the insider who passed the letter to the press is still unknown. The council decided to designate the old school as a heritage site, which is desirable for the district but costly for the owner. A desktop survey of the roof showed a destructive leak, and the detection of damp took two weeks.",
  "targets": [
   "nationwide",
   "net",
   "niche",
   "neglect",
   "inquire",
   "injustice",
   "inmate",
   "insider",
   "designate",
   "desirable",
   "desktop",
   "destructive"
  ],
  "ar": {
   "nationwide": "على مستوى الدولة",
   "net": "شبكة",
   "niche": "سوق متخصص صغير",
   "neglect": "إهمال",
   "inquire": "يستفسر",
   "injustice": "ظلم",
   "inmate": "سجين",
   "insider": "شخص من الداخل",
   "designate": "يصنّف / يحدد",
   "desirable": "مرغوب",
   "desktop": "مكتبي / على الكمبيوتر",
   "destructive": "مدمّر"
  }
 },
 "40": {
  "id": "c1r40",
  "title": "مراجعة: كلمات من يوم 37، يوم 33، يوم 26",
  "topic": "",
  "text": "The prospect for the factory is worse than the board admits, and the outrage of the town was not overly dramatic. An outsider would overlook the small print, and a committee was set up to oversee the sale. The kidnap case was invisible in the press for two days, and the family chose to invoke an old law to force a joint statement. The involvement of two officers is under review, and a detail that seemed irrelevant became the key. A disturbing number of accidents on the ring road has forced the ministry to divert traffic through the old town, and the documentation for the change runs to four hundred pages. The domain of the highway police ends at the bridge, and the dominance of private cars is the reason for the queue.",
  "targets": [
   "outrage",
   "outsider",
   "overlook",
   "overly",
   "kidnap",
   "invisible",
   "joint",
   "involvement",
   "disturbing",
   "divert",
   "documentation",
   "domain"
  ],
  "ar": {
   "outrage": "غضب شديد",
   "outsider": "شخص من برّه",
   "overlook": "يغفل عن / يتجاهل",
   "overly": "بشكل مفرط",
   "kidnap": "اختطاف",
   "invisible": "غير مرئي",
   "joint": "مشترك",
   "involvement": "تورط / مشاركة",
   "disturbing": "مقلق",
   "divert": "يحوّل مسار",
   "documentation": "مستندات",
   "domain": "نطاق / مجال"
  }
 },
 "41": {
  "id": "c1r41",
  "title": "مراجعة: كلمات من يوم 38، يوم 34، يوم 27",
  "topic": "",
  "text": "A pirate copy of the software was sold at the market, and the pit beside the pond was dug without a permit. The pump needed a new plug, and the price began to plunge when the pole of the fence broke. The likelihood of a breakdown rises with every year, and a limb of the old machinery has already been replaced twice. The linear layout of the floor is a long-standing problem, and a longtime worker can linger at one machine for an hour. The campaign had to encompass every district, and small donors were the point. An encouraging first week brought an endless stream of pledges, and the organizers had to endeavor to keep the books open.",
  "targets": [
   "pirate",
   "pit",
   "plug",
   "plunge",
   "likelihood",
   "limb",
   "linear",
   "linger",
   "encompass",
   "encouraging",
   "endless",
   "endeavor"
  ],
  "ar": {
   "pirate": "قرصان / مقلد",
   "pit": "حفرة",
   "plug": "قابس / سدادة",
   "plunge": "يهبط بسرعة",
   "likelihood": "احتمال",
   "limb": "طرف / جزء",
   "linear": "خطي",
   "linger": "يبقى / يتلكأ",
   "encompass": "يشمل",
   "encouraging": "مشجّع",
   "endless": "لا ينتهي",
   "endeavor": "يسعى / يجتهد"
  }
 },
 "42": {
  "id": "c1r42",
  "title": "مراجعة: كلمات من يوم 39، يوم 35، يوم 28",
  "topic": "",
  "text": "Prevention is cheaper than treatment, but the prey of the marketing team is the doctor who writes the most prescriptions. The company will prioritize a privilege for the biggest clinic, and a probe into its pricing is still open. The medieval chapel is used for meditation every Thursday, and the melody of the old organ is played by a volunteer. A memorial to the workers who died in the mill stands beside the gate, and the mere presence of the building is enough for most visitors. The exclusion of small firms from the tender was exclusive in practice, and the rule was applied exclusively to the south. The council had to execute the order before it could expire, and the execution of the plan began in March.",
  "targets": [
   "prey",
   "prioritize",
   "privilege",
   "probe",
   "medieval",
   "meditation",
   "melody",
   "memorial",
   "exclusion",
   "exclusive",
   "exclusively",
   "execute"
  ],
  "ar": {
   "prey": "فريسة",
   "prioritize": "يعطي أولوية",
   "privilege": "امتياز",
   "probe": "تحقيق",
   "medieval": "من العصور الوسطى",
   "meditation": "تأمل",
   "melody": "لحن",
   "memorial": "نصب تذكاري",
   "exclusion": "استبعاد",
   "exclusive": "حصري",
   "exclusively": "حصراً",
   "execute": "ينفّذ"
  }
 },
 "43": {
  "id": "c1r43",
  "title": "مراجعة: كلمات من يوم 40، يوم 36، يوم 29",
  "topic": "",
  "text": "The radical wing of the party held a rally in the ranking district, and the case of a rape that had been buried came back into the news. The nationwide chain arrived with a net of new stores, and it found a niche that the local shops had neglected. The team needed flexibility to flourish under a fluid schedule, and the follow-up after every meeting was the only thing that kept them together.",
  "targets": [
   "radical",
   "rally",
   "ranking",
   "rape",
   "nationwide",
   "net",
   "niche",
   "neglect",
   "flexibility",
   "flourish",
   "fluid",
   "follow-up"
  ],
  "ar": {
   "radical": "جذري",
   "rally": "مظاهرة / تجمع",
   "ranking": "ترتيب",
   "rape": "اغتصاب",
   "nationwide": "على مستوى الدولة",
   "net": "شبكة",
   "niche": "سوق متخصص صغير",
   "neglect": "إهمال",
   "flexibility": "مرونة",
   "flourish": "يزدهر",
   "fluid": "متغير / سائل",
   "follow-up": "متابعة"
  }
 },
 "44": {
  "id": "c1r44",
  "title": "مراجعة: كلمات من يوم 41، يوم 37، يوم 30",
  "topic": "",
  "text": "The remedy was known in the village long before the clinic opened, and a reminder of it hangs above the door. The removal of the old stove improved the air, and a new stove will render the kitchen usable again. The prospect for the factory is worse than the board admits, and the outrage of the town was not overly dramatic. An outsider would overlook the small print, and a committee was set up to oversee the sale. The daily grind of the workshop is a grip on the whole street, and the gross income of the owner is smaller than it looks. A hack on the payment system cost him a week, and the hail in March took the roof.",
  "targets": [
   "remedy",
   "reminder",
   "removal",
   "render",
   "outrage",
   "outsider",
   "overlook",
   "overly",
   "grind",
   "grip",
   "gross",
   "hack"
  ],
  "ar": {
   "remedy": "علاج",
   "reminder": "تذكير",
   "removal": "إزالة",
   "render": "يجعل / يقدّم",
   "outrage": "غضب شديد",
   "outsider": "شخص من برّه",
   "overlook": "يغفل عن / يتجاهل",
   "overly": "بشكل مفرط",
   "grind": "كَدح / عمل متكرر",
   "grip": "قبضة / سيطرة",
   "gross": "إجمالي",
   "hack": "اختراق"
  }
 },
 "45": {
  "id": "c1r45",
  "title": "مراجعة: كلمات من يوم 42، يوم 38، يوم 31",
  "topic": "",
  "text": "The rock under the site made the digging slow, and a rookie engineer had to rotate between three tasks every week. The rotation of the staff is part of the plan, and the sacred rule of the founder is that no client waits more than a day. A pirate copy of the software was sold at the market, and the pit beside the pond was dug without a permit. The pump needed a new plug, and the price began to plunge when the pole of the fence broke. The hospitality of the small clinic is famous, and its hub of two rooms serves a whole district. A hybrid system of paper and screen made identification slow, and the immense pressure of winter made it worse.",
  "targets": [
   "rock",
   "rookie",
   "rotate",
   "rotation",
   "pirate",
   "pit",
   "plug",
   "plunge",
   "hospitality",
   "hub",
   "hybrid",
   "identification"
  ],
  "ar": {
   "rock": "صخر / صخرة",
   "rookie": "مبتدئ",
   "rotate": "يدور / يتناوب",
   "rotation": "تناوب",
   "pirate": "قرصان / مقلد",
   "pit": "حفرة",
   "plug": "قابس / سدادة",
   "plunge": "يهبط بسرعة",
   "hospitality": "حسن الضيافة",
   "hub": "مركز / محور",
   "hybrid": "هجين / مختلط",
   "identification": "تعريف / تحديد هوية"
  }
 },
 "46": {
  "id": "c1r46",
  "title": "مراجعة: كلمات من يوم 43، يوم 39، يوم 32",
  "topic": "",
  "text": "A shatter of glass woke the street, and the sheer weight of the frame had pulled the wall down. The workers had to shoot a video of the damage before the insurance man came, and the cost made the budget shrink overnight. Prevention is cheaper than treatment, but the prey of the marketing team is the doctor who writes the most prescriptions. The company will prioritize a privilege for the biggest clinic, and a probe into its pricing is still open. The inspector came to inquire about an injustice that an inmate had reported, and the insider who passed the letter to the press is still unknown.",
  "targets": [
   "shatter",
   "sheer",
   "shoot",
   "shrink",
   "prey",
   "prioritize",
   "privilege",
   "probe",
   "inquire",
   "injustice",
   "inmate",
   "insider"
  ],
  "ar": {
   "shatter": "تحطم",
   "sheer": "محض / صرف",
   "shoot": "يصوّر",
   "shrink": "ينكمش",
   "prey": "فريسة",
   "prioritize": "يعطي أولوية",
   "privilege": "امتياز",
   "probe": "تحقيق",
   "inquire": "يستفسر",
   "injustice": "ظلم",
   "inmate": "سجين",
   "insider": "شخص من الداخل"
  }
 },
 "47": {
  "id": "c1r47",
  "title": "مراجعة: كلمات من يوم 44، يوم 40، يوم 33",
  "topic": "",
  "text": "The specification for the new hall runs to sixty pages, and the spectacle of the opening night was worth the wait. A spectrum of light crossed the sphere above the entrance, and a slow spin of the sign made the crowd dizzy. The radical wing of the party held a rally in the ranking district, and the case of a rape that had been buried came back into the news. The kidnap case was invisible in the press for two days, and the family chose to invoke an old law to force a joint statement. The involvement of two officers is under review, and a detail that seemed irrelevant became the key.",
  "targets": [
   "specification",
   "spectacle",
   "spectrum",
   "sphere",
   "radical",
   "rally",
   "ranking",
   "rape",
   "kidnap",
   "invisible",
   "joint",
   "involvement"
  ],
  "ar": {
   "specification": "مواصفات",
   "spectacle": "مشهد مبهر",
   "spectrum": "طيف",
   "sphere": "كرة / مجال",
   "radical": "جذري",
   "rally": "مظاهرة / تجمع",
   "ranking": "ترتيب",
   "rape": "اغتصاب",
   "kidnap": "اختطاف",
   "invisible": "غير مرئي",
   "joint": "مشترك",
   "involvement": "تورط / مشاركة"
  }
 },
 "48": {
  "id": "c1r48",
  "title": "مراجعة: كلمات من يوم 45، يوم 41، يوم 34",
  "topic": "",
  "text": "A stumble on the path cost the climber a day, and the stun of the fall left him quiet for an hour. The submission of the report was late, and the editor decided to subscribe to a rescue service for every trip. The remedy was known in the village long before the clinic opened, and a reminder of it hangs above the door. The removal of the old stove improved the air, and a new stove will render the kitchen usable again. The likelihood of a breakdown rises with every year, and a limb of the old machinery has already been replaced twice. The linear layout of the floor is a long-standing problem, and a longtime worker can linger at one machine for an hour.",
  "targets": [
   "stumble",
   "stun",
   "submission",
   "subscribe",
   "remedy",
   "reminder",
   "removal",
   "render",
   "likelihood",
   "limb",
   "linear",
   "linger"
  ],
  "ar": {
   "stumble": "تعثر",
   "stun": "يصدم / يذهل",
   "submission": "تقديم",
   "subscribe": "يشترك",
   "remedy": "علاج",
   "reminder": "تذكير",
   "removal": "إزالة",
   "render": "يجعل / يقدّم",
   "likelihood": "احتمال",
   "limb": "طرف / جزء",
   "linear": "خطي",
   "linger": "يبقى / يتلكأ"
  }
 }
},
};
