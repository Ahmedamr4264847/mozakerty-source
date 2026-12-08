import type { OxDay } from './oxfordData';

// Level tracks. Each track only ever uses the words of its own Oxford CEFR band.
export type Level = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';
export type LevelInfo = { name: string; desc: string; words: number; days: number; built: number; ready: boolean; split?: number };
export type TestQ = { w: string; ar: string; opts: string[]; level: Level };
export type ExtraWord = { w: string; ar: string; ex: string };

export const LEVEL_ORDER: Level[] = ['A1', 'A2', 'B1', 'B2', 'C1'];

export const LEVEL_INFO: Record<Level, LevelInfo> = {
 "A1": {
  "name": "A1",
  "desc": "بداية من الصفر: كلمات أول مرة وجُمل قصيرة",
  "words": 900,
  "days": 28,
  "built": 28,
  "ready": true
 },
 "A2": {
  "name": "A2",
  "desc": "حياة يومية وسفر وشغل بسيط",
  "words": 793,
  "days": 26,
  "built": 26,
  "ready": true
 },
 "B1": {
  "name": "B1",
  "desc": "شغل ودراسة ورأي ومواقف",
  "words": 690,
  "days": 23,
  "built": 23,
  "ready": true
 },
 "B2": {
  "name": "B2",
  "desc": "أخبار ومجتمع وأفكار مجردة، وبعدها الجزء التاني من القايمة: 700 كلمة زيادة من أكسفورد 5000",
  "words": 1317,
  "days": 45,
  "built": 45,
  "ready": true,
  "split": 21
 },
 "C1": {
  "name": "C1",
  "desc": "قسم C1 من أكسفورد 5000: كلمات التحليل والرأي والمجتمع والشغل",
  "words": 1300,
  "days": 48,
  "built": 48,
  "ready": true
 }
};

export const TRACKS: Record<Level, OxDay[]> = {
 "A1": [
  {
   "n": 1,
   "label": "يوم 1",
   "note": "أول يوم: كلمات بسيطة من البيت والحياة اليومية",
   "passages": [
    {
     "id": "a1d1p1",
     "title": "البيت والعيلة",
     "topic": "",
     "text": "The flat is above a shop. The shop is across the street. My sister is an actress. She loves action films. My brother is an actor too. He does one activity every day: he runs. I add milk to my tea. I write my address on the paper. My father is an adult. He gives me good advice.",
     "targets": [
      "above",
      "across",
      "actress",
      "action",
      "actor",
      "activity",
      "add",
      "address",
      "adult",
      "advice"
     ],
     "ar": {
      "above": "فوق",
      "across": "عبر / في الجهة المقابلة",
      "actress": "ممثلة",
      "action": "أكشن / حركة",
      "actor": "ممثل",
      "activity": "نشاط",
      "add": "يضيف",
      "address": "عنوان",
      "adult": "شخص كبير",
      "advice": "نصيحة"
     }
    },
    {
     "id": "a1d1p2",
     "title": "يوم عادي",
     "topic": "",
     "text": "I am afraid of big dogs. In the afternoon I go to the park. My age is twenty. I came here two years ago. I agree with my mother. The air is clean in the morning. The airport is far from my house. The sea is amazing. My father is angry with me. The cat is a small animal.",
     "targets": [
      "afraid",
      "afternoon",
      "age",
      "ago",
      "agree",
      "air",
      "airport",
      "amazing",
      "angry",
      "animal"
     ],
     "ar": {
      "afraid": "خايف",
      "afternoon": "بعد الضهر",
      "age": "عمر",
      "ago": "من زمان / قبل",
      "agree": "يوافق",
      "air": "هوا",
      "airport": "مطار",
      "amazing": "مذهل",
      "angry": "غضبان",
      "animal": "حيوان"
     }
    },
    {
     "id": "a1d1p3",
     "title": "حوالينا",
     "topic": "",
     "text": "Our apartment is small. I eat an apple every day. April is a hot month here. This area is quiet. My arm is strong. I like art. I arrive at school at eight. My aunt lives near us. Autumn is cool. My friend is away this week.",
     "targets": [
      "apartment",
      "apple",
      "april",
      "area",
      "arm",
      "art",
      "arrive",
      "aunt",
      "autumn",
      "away"
     ],
     "ar": {
      "apartment": "شقة",
      "apple": "تفاحة",
      "april": "أبريل",
      "area": "منطقة",
      "arm": "دراع",
      "art": "فن",
      "arrive": "يوصل",
      "aunt": "خالة / عمة",
      "autumn": "الخريف",
      "away": "بعيد / مسافر"
     }
    },
    {
     "id": "a1x1",
     "title": "أدوات وكلمات ربط",
     "topic": "",
     "text": "I need a pen. She ate an apple. The book on the table is mine. My brother and I walk to school. Tea or coffee?",
     "targets": [
      "a",
      "an",
      "the",
      "and",
      "or"
     ],
     "ar": {
      "a": "أداة تنكير (واحدة)",
      "an": "أداة تنكير قبل صوت متحرك",
      "the": "أداة تعريف",
      "and": "و",
      "or": "أو"
     }
    }
   ]
  },
  {
   "n": 2,
   "label": "يوم 2",
   "note": "B1 لا، ده A1: كلمات قصيرة عن البيت والشارع",
   "passages": [
    {
     "id": "a1d2p1",
     "title": "البيبي والفنان",
     "topic": "",
     "text": "The baby is back home. He is not bad today. I read an article about a band. The band plays in August. My friend is an artist. She draws a ball and a banana. I look around the room. I come back at six.",
     "targets": [
      "baby",
      "back",
      "bad",
      "article",
      "band",
      "august",
      "artist",
      "ball",
      "banana",
      "around"
     ],
     "ar": {
      "baby": "بيبي",
      "back": "رجع / ورا",
      "bad": "وحش",
      "article": "مقال",
      "band": "فرقة موسيقية",
      "august": "أغسطس",
      "artist": "فنان",
      "ball": "كورة",
      "banana": "موزة",
      "around": "حوالين"
     }
    },
    {
     "id": "a1d2p2",
     "title": "بالليل",
     "topic": "",
     "text": "The bar is between the shop and the bank. I take a bath every night. My father drinks one beer. He wants to become a teacher. The film will begin at eight. The beginning is slow. The cat is behind the door. The key is below the table. I believe you.",
     "targets": [
      "bar",
      "bath",
      "beer",
      "become",
      "begin",
      "beginning",
      "behind",
      "below",
      "between",
      "believe"
     ],
     "ar": {
      "bar": "بار / كافيه",
      "bath": "حمام (استحمام)",
      "beer": "بيرة",
      "become": "يبقى",
      "begin": "يبدأ",
      "beginning": "البداية",
      "behind": "ورا",
      "below": "تحت",
      "between": "بين",
      "believe": "يصدق / يآمن"
     }
    },
    {
     "id": "a1d2p3",
     "title": "حاجاتي",
     "topic": "",
     "text": "I ride my bicycle to work. My bike is old. I pay the bill every month. My birthday is in May. I read a blog about food. My sister is blonde. We go by boat to the island. One boot is wet. I am bored at home. The film is boring.",
     "targets": [
      "bicycle",
      "bike",
      "bill",
      "birthday",
      "blog",
      "blonde",
      "boat",
      "boot",
      "bored",
      "boring"
     ],
     "ar": {
      "bicycle": "عجلة",
      "bike": "بسكليتة",
      "bill": "فاتورة",
      "birthday": "عيد ميلاد",
      "blog": "مدونة",
      "blonde": "شعر أصفر",
      "boat": "مركب",
      "boot": "بوت",
      "bored": "زهقان",
      "boring": "ممل"
     }
    }
   ]
  },
  {
   "n": 3,
   "label": "يوم 3",
   "note": "A1: عيلة وشغل وحاجات في الشارع",
   "passages": [
    {
     "id": "a1d3p1",
     "title": "عيلتي",
     "topic": "",
     "text": "My sister was born in May. Both my parents work here. I want a bottle of water. The boy is my friend. Her boyfriend is a teacher. Do not break the glass. Please bring your book. My bag is brown. They build a new school. The building is tall.",
     "targets": [
      "born",
      "both",
      "bottle",
      "boy",
      "boyfriend",
      "break",
      "bring",
      "brown",
      "build",
      "building"
     ],
     "ar": {
      "born": "اتولد",
      "both": "الاتنين",
      "bottle": "إزازة",
      "boy": "ولد",
      "boyfriend": "صاحبها / حبيبها",
      "break": "يكسر",
      "bring": "يجيب",
      "brown": "بني",
      "build": "يبني",
      "building": "مبنى"
     }
    },
    {
     "id": "a1d3p2",
     "title": "شغل وكافيه",
     "topic": "",
     "text": "My father has a small business. He is busy today. I put butter on my bread. Bye, see you later. We meet in a cafe. The cake is sweet. I call my mother every day. My camera is new. Cairo is the capital. I pay by card.",
     "targets": [
      "business",
      "busy",
      "butter",
      "bye",
      "cafe",
      "cake",
      "call",
      "camera",
      "capital",
      "card"
     ],
     "ar": {
      "business": "شغل / بيزنس",
      "busy": "مشغول",
      "butter": "زبدة",
      "bye": "سلام",
      "cafe": "كافيه",
      "cake": "تورتة",
      "call": "يتصل",
      "camera": "كاميرا",
      "capital": "عاصمة",
      "card": "كارت"
     }
    },
    {
     "id": "a1d3p3",
     "title": "حاجات صغيرة",
     "topic": "",
     "text": "She wants a career in art. I eat a carrot every week. I have one cent in my hand. The shop is in the centre. This house is a century old. Sit on the chair. Look at the chart. Please check my work. The child is happy. I love chocolate.",
     "targets": [
      "career",
      "carrot",
      "cent",
      "centre",
      "century",
      "chair",
      "chart",
      "check",
      "child",
      "chocolate"
     ],
     "ar": {
      "career": "مستقبل عملي / كارير",
      "carrot": "جزراية",
      "cent": "سنت",
      "centre": "وسط / مركز",
      "century": "قرن",
      "chair": "كرسي",
      "chart": "رسم بياني / جدول",
      "check": "يتأكد / يراجع",
      "child": "طفل",
      "chocolate": "شوكولاتة"
     }
    },
    {
     "id": "a1x2",
     "title": "كلمات ربط 2",
     "topic": "",
     "text": "I am tired but happy. It was late, so we went home. He works as a driver. We meet at seven. She travels by train.",
     "targets": [
      "but",
      "so",
      "as",
      "at",
      "by"
     ],
     "ar": {
      "but": "لكن",
      "so": "عشان كده",
      "as": "زي / بما إن",
      "at": "في (مكان أو وقت)",
      "by": "بواسطة"
     }
    }
   ]
  },
  {
   "n": 4,
   "label": "يوم 4",
   "note": "A1: كلمات البيت والأكل والمواصلات",
   "passages": [
    {
     "id": "a1d4p1",
     "title": "سؤال وجواب",
     "topic": "",
     "text": "I ask a question. You answer me. My bag is black. The bank is near here. The bathroom is small. The beach is beautiful. My bed is soft. My bedroom is warm. This is the best day.",
     "targets": [
      "ask",
      "answer",
      "bag",
      "bank",
      "bathroom",
      "beach",
      "beautiful",
      "bed",
      "bedroom",
      "best"
     ],
     "ar": {
      "ask": "يسأل",
      "answer": "يرد",
      "bag": "شنطة",
      "bank": "بنك",
      "bathroom": "حمام",
      "beach": "بحر / شاطئ",
      "beautiful": "جميل",
      "bed": "سرير",
      "bedroom": "أوضة النوم",
      "best": "الأحسن"
     }
    },
    {
     "id": "a1d4p2",
     "title": "يوم أحسن",
     "topic": "",
     "text": "Today is better than yesterday. My city is big. A bird is on the tree. My cat is black. My shirt is blue. My body is strong. This book is good. The box is open. I eat bread. Breakfast is at eight.",
     "targets": [
      "better",
      "big",
      "bird",
      "black",
      "blue",
      "body",
      "book",
      "box",
      "bread",
      "breakfast"
     ],
     "ar": {
      "better": "أحسن",
      "big": "كبير",
      "bird": "عصفورة",
      "black": "أسود",
      "blue": "أزرق",
      "body": "جسم",
      "book": "كتاب",
      "box": "صندوق",
      "bread": "عيش",
      "breakfast": "فطار"
     }
    },
    {
     "id": "a1d4p3",
     "title": "في الشارع",
     "topic": "",
     "text": "My brother is a doctor. I go by bus. I buy milk every day. My car is old. I carry a heavy bag. The cat is sleeping. I climb the tree. This shop is cheap. I like cheese. We eat chicken on Friday.",
     "targets": [
      "brother",
      "bus",
      "buy",
      "car",
      "carry",
      "cat",
      "climb",
      "cheap",
      "cheese",
      "chicken"
     ],
     "ar": {
      "brother": "أخ",
      "bus": "أتوبيس",
      "buy": "يشتري",
      "car": "عربية",
      "carry": "يشيل",
      "cat": "قطة",
      "climb": "يتسلق",
      "cheap": "رخيص",
      "cheese": "جبنة",
      "chicken": "فراخ"
     }
    }
   ]
  },
  {
   "n": 5,
   "label": "يوم 5",
   "note": "A1: المدينة والدراسة والحياة اليومية",
   "passages": [
    {
     "id": "a1d5p1",
     "title": "صباح في المدينة",
     "topic": "",
     "text": "I change my shirt. I choose a book. The cinema is near. My city is big. My class is at nine. The classroom is clean. My room is clean. The clock is on the wall. I close the door. My clothes are new.",
     "targets": [
      "change",
      "choose",
      "cinema",
      "city",
      "class",
      "classroom",
      "clean",
      "clock",
      "close",
      "clothes"
     ],
     "ar": {
      "change": "يغير",
      "choose": "يختار",
      "cinema": "سينما",
      "city": "مدينة",
      "class": "حصة / فصل",
      "classroom": "فصل",
      "clean": "نضيف",
      "clock": "ساعة حيطة",
      "close": "يقفل",
      "clothes": "هدوم"
     }
    },
    {
     "id": "a1d5p2",
     "title": "قهوة الصبح",
     "topic": "",
     "text": "My club is small. My coat is warm. I drink coffee. The water is cold. My college is far. Blue is my colour. This name is common. My company is big. I compare two books. My work is complete.",
     "targets": [
      "club",
      "coat",
      "coffee",
      "cold",
      "college",
      "colour",
      "common",
      "company",
      "compare",
      "complete"
     ],
     "ar": {
      "club": "نادي",
      "coat": "بالطو",
      "coffee": "قهوة",
      "cold": "بارد / برد",
      "college": "كلية",
      "colour": "لون",
      "common": "شائع",
      "company": "شركة",
      "compare": "يقارن",
      "complete": "كامل / يخلص"
     }
    },
    {
     "id": "a1d5p3",
     "title": "حفلة الليل",
     "topic": "",
     "text": "My computer is new. The concert is tonight. We have a conversation. I cook rice. Cooking is easy. The air is cool. My answer is correct. The cost is high. Egypt is my country. My cousin is here.",
     "targets": [
      "computer",
      "concert",
      "conversation",
      "cook",
      "cooking",
      "cool",
      "correct",
      "cost",
      "country",
      "cousin"
     ],
     "ar": {
      "computer": "كمبيوتر",
      "concert": "حفلة موسيقى",
      "conversation": "كلام / حوار",
      "cook": "يطبخ",
      "cooking": "طبخ",
      "cool": "ساقع",
      "correct": "صح",
      "cost": "تكلفة / سعر",
      "country": "بلد",
      "cousin": "ابن العم / ابن الخال"
     }
    },
    {
     "id": "a1x3",
     "title": "حروف جر 1",
     "topic": "",
     "text": "This gift is for you. I come from Cairo. The keys are in the bag. A cup of tea, please. I go to work by bus.",
     "targets": [
      "for",
      "from",
      "in",
      "of",
      "to"
     ],
     "ar": {
      "for": "علشان / لمدة",
      "from": "من",
      "in": "في",
      "of": "من (إضافة)",
      "to": "إلى"
     }
    }
   ]
  },
  {
   "n": 6,
   "label": "يوم 6",
   "note": "A1: الأكل والعيلة والحياة اليومية",
   "passages": [
    {
     "id": "a1d6p1",
     "title": "كورس وصحاب",
     "topic": "",
     "text": "I take a course. A cow is on the farm. I like cream. I create a new page. Egypt has a long culture. This cup is small. The customer is happy. I cut the bread. My dad is at home. We dance at the party.",
     "targets": [
      "course",
      "cow",
      "cream",
      "create",
      "culture",
      "cup",
      "customer",
      "cut",
      "dad",
      "dance"
     ],
     "ar": {
      "course": "كورس",
      "cow": "بقرة",
      "cream": "كريمة",
      "create": "يعمل / ينشئ",
      "culture": "ثقافة",
      "cup": "كوباية",
      "customer": "عميل",
      "cut": "يقطع",
      "dad": "بابا",
      "dance": "يرقص"
     }
    },
    {
     "id": "a1d6p2",
     "title": "رقص وسؤال",
     "topic": "",
     "text": "She is a good dancer. Dancing is fun. The road is dangerous. My room is dark. The date is today. My daughter is five. This day is good. My friend is dear to me. December is cold. I decide now.",
     "targets": [
      "dancer",
      "dancing",
      "dangerous",
      "dark",
      "date",
      "daughter",
      "day",
      "dear",
      "december",
      "decide"
     ],
     "ar": {
      "dancer": "رقاصة",
      "dancing": "رقص",
      "dangerous": "خطير",
      "dark": "ضلمة / غامق",
      "date": "تاريخ",
      "daughter": "بنت",
      "day": "يوم",
      "dear": "غالي",
      "december": "ديسمبر",
      "decide": "يقرر"
     }
    },
    {
     "id": "a1d6p3",
     "title": "أكل وحكاية",
     "topic": "",
     "text": "The food is delicious. I describe my room. This is a short description. I like this design. My desk is clean. Tell me one detail. We read a dialogue. I use a dictionary. Old trees die. My diet is simple.",
     "targets": [
      "delicious",
      "describe",
      "description",
      "design",
      "desk",
      "detail",
      "dialogue",
      "dictionary",
      "die",
      "diet"
     ],
     "ar": {
      "delicious": "لذيذ",
      "describe": "يوصف",
      "description": "وصف",
      "design": "تصميم / شكل",
      "desk": "مكتب",
      "detail": "تفصيلة",
      "dialogue": "حوار",
      "dictionary": "قاموس",
      "die": "يموت",
      "diet": "أكل / نظام أكل"
     }
    }
   ]
  },
  {
   "n": 7,
   "label": "يوم 7",
   "note": "A1: البيت والناس والروتين",
   "passages": [
    {
     "id": "a1d7p1",
     "title": "فرق واضح",
     "topic": "",
     "text": "I see a difference. My phone is different. This test is difficult. Dinner is at eight. My shirt is dirty. We discuss the plan. This dish is good. My doctor is kind. My dog is small. One dollar is enough.",
     "targets": [
      "difference",
      "different",
      "difficult",
      "dinner",
      "dirty",
      "discuss",
      "dish",
      "doctor",
      "dog",
      "dollar"
     ],
     "ar": {
      "difference": "فرق",
      "different": "مختلف",
      "difficult": "صعب",
      "dinner": "عشا",
      "dirty": "وسخ",
      "discuss": "يناقش",
      "dish": "طبق",
      "doctor": "دكتور",
      "dog": "كلب",
      "dollar": "دولار"
     }
    },
    {
     "id": "a1d7p2",
     "title": "في البيت",
     "topic": "",
     "text": "The door is open. My room is downstairs. I draw a house. My dress is blue. I drink water. I drive a car. The driver is here. I sleep during the day. Each book is new. My ear is cold.",
     "targets": [
      "door",
      "downstairs",
      "draw",
      "dress",
      "drink",
      "drive",
      "driver",
      "during",
      "each",
      "ear"
     ],
     "ar": {
      "door": "باب",
      "downstairs": "تحت",
      "draw": "يرسم",
      "dress": "فستان",
      "drink": "يشرب",
      "drive": "يسوق",
      "driver": "سواق",
      "during": "خلال",
      "each": "كل واحد",
      "ear": "ودن"
     }
    },
    {
     "id": "a1d7p3",
     "title": "صبح بدري",
     "topic": "",
     "text": "I get up early. The sun is in the east. This book is easy. I eat rice. I eat one egg. My brother is eighteen. My father is eighty. An elephant is big. My class is at eleven. What else do you want?",
     "targets": [
      "early",
      "east",
      "easy",
      "eat",
      "egg",
      "eighteen",
      "eighty",
      "elephant",
      "eleven",
      "else"
     ],
     "ar": {
      "early": "بدري",
      "east": "شرق",
      "easy": "سهل",
      "eat": "ياكل",
      "egg": "بيضة",
      "eighteen": "تمانتاشر",
      "eighty": "تمانين",
      "elephant": "فيل",
      "eleven": "حداشر",
      "else": "تاني / كمان"
     }
    }
   ]
  },
  {
   "n": 8,
   "label": "يوم 8",
   "note": "A1: كلام يومي وحاجات حوالينا",
   "passages": [
    {
     "id": "a1d8p1",
     "title": "إيميل وحفلة",
     "topic": "",
     "text": "I write an email. The film has an end. I enjoy my day. The water is enough. I have one euro. Even my dad is here. The evening is cool. This event is big. Do you ever go there? Everybody is happy.",
     "targets": [
      "email",
      "end",
      "enjoy",
      "enough",
      "euro",
      "even",
      "evening",
      "event",
      "ever",
      "everybody"
     ],
     "ar": {
      "email": "إيميل",
      "end": "آخر / نهاية",
      "enjoy": "يستمتع",
      "enough": "كفاية",
      "euro": "يورو",
      "even": "حتى",
      "evening": "بالليل",
      "event": "حدث",
      "ever": "أبدا / في يوم",
      "everybody": "الكل"
     }
    },
    {
     "id": "a1d8p2",
     "title": "امتحان",
     "topic": "",
     "text": "Everyone is here. Everything is ready. My exam is on Monday. This is an example. I am excited today. The film is exciting. I do exercise. My phone is expensive. I explain the rule. I have extra time.",
     "targets": [
      "everyone",
      "everything",
      "exam",
      "example",
      "excited",
      "exciting",
      "exercise",
      "expensive",
      "explain",
      "extra"
     ],
     "ar": {
      "everyone": "كل واحد",
      "everything": "كل حاجة",
      "exam": "امتحان",
      "example": "مثال",
      "excited": "متحمس",
      "exciting": "مشوق",
      "exercise": "تمرين",
      "expensive": "غالي",
      "explain": "يشرح",
      "extra": "زيادة"
     }
    },
    {
     "id": "a1d8p3",
     "title": "عيلة ومزرعة",
     "topic": "",
     "text": "My eye is red. I wash my face. This is a fact. The leaves fall now. This answer is false. My family is big. He is a famous singer. The food is fantastic. My school is far. My farm has a cow.",
     "targets": [
      "eye",
      "face",
      "fact",
      "fall",
      "false",
      "family",
      "famous",
      "fantastic",
      "far",
      "farm"
     ],
     "ar": {
      "eye": "عين",
      "face": "وش",
      "fact": "حقيقة",
      "fall": "يقع",
      "false": "غلط",
      "family": "عيلة",
      "famous": "مشهور",
      "fantastic": "رهيب",
      "far": "بعيد",
      "farm": "مزرعة"
     }
    },
    {
     "id": "a1x4",
     "title": "حروف جر 2",
     "topic": "",
     "text": "Come with me. Try to be calm. Do you like tea? I have two sisters. We go to work at eight.",
     "targets": [
      "with",
      "be",
      "do",
      "have",
      "go"
     ],
     "ar": {
      "with": "مع",
      "be": "يكون",
      "do": "يعمل (فعل مساعد)",
      "have": "عنده",
      "go": "يروح"
     }
    }
   ]
  },
  {
   "n": 9,
   "label": "يوم 9",
   "note": "A1: العيلة والطعام والحياة",
   "passages": [
    {
     "id": "a1d9p1",
     "title": "بابا الفلاح",
     "topic": "",
     "text": "My father is a farmer. He walks fast. The cat is fat. Blue is my favourite colour. February is cold. I feel good. This feeling is new. The festival is big. I am fifteen.",
     "targets": [
      "farmer",
      "fast",
      "fat",
      "father",
      "favourite",
      "february",
      "feel",
      "feeling",
      "festival",
      "fifteen"
     ],
     "ar": {
      "farmer": "فلاح",
      "fast": "سريع",
      "fat": "تخين",
      "father": "أب / بابا",
      "favourite": "المفضل",
      "february": "فبراير",
      "feel": "يحس",
      "feeling": "إحساس",
      "festival": "مهرجان",
      "fifteen": "خمستاشر"
     }
    },
    {
     "id": "a1d9p2",
     "title": "يوم خامس",
     "topic": "",
     "text": "Today is the fifth day. My mother is fifty. I fill the cup. The film is long. This is my final answer. I find my bag. I am fine. I finish my work. The fire is hot. I eat fish.",
     "targets": [
      "fifth",
      "fifty",
      "fill",
      "film",
      "final",
      "find",
      "fine",
      "finish",
      "fire",
      "fish"
     ],
     "ar": {
      "fifth": "خامس",
      "fifty": "خمسين",
      "fill": "يملا",
      "film": "فيلم",
      "final": "أخير",
      "find": "يلاقي",
      "fine": "كويس",
      "finish": "يخلص",
      "fire": "نار",
      "fish": "سمك"
     }
    },
    {
     "id": "a1d9p3",
     "title": "شقة وطيارة",
     "topic": "",
     "text": "My flat is small. The flight is at nine. The floor is clean. This flower is beautiful. Birds fly now. Follow me, please. The food is good. My foot is cold. I play football. My flat has two rooms. I have a few books.",
     "targets": [
      "flat",
      "flight",
      "floor",
      "flower",
      "fly",
      "follow",
      "food",
      "foot",
      "football",
      "few"
     ],
     "ar": {
      "flat": "شقة",
      "flight": "رحلة طيران",
      "floor": "أرضية",
      "flower": "وردة",
      "fly": "يطير",
      "follow": "يمشي ورا",
      "food": "أكل",
      "foot": "رجل / قدم",
      "football": "كورة قدم",
      "few": "شوية"
     }
    }
   ]
  },
  {
   "n": 10,
   "label": "يوم 10",
   "note": "A1: الناس والألوان والوقت",
   "passages": [
    {
     "id": "a1d10p1",
     "title": "صاحبي",
     "topic": "",
     "text": "I forget his name. Please form a line. My dad is forty. My sister is fourteen. This is my fourth class. The chair is free. Friday is my day off. My friend is here. He is friendly. My car is in front.",
     "targets": [
      "forget",
      "form",
      "forty",
      "fourteen",
      "fourth",
      "free",
      "friday",
      "friend",
      "friendly",
      "front"
     ],
     "ar": {
      "forget": "ينسى",
      "form": "يكوّن / صف",
      "forty": "أربعين",
      "fourteen": "أربعتاشر",
      "fourth": "رابع",
      "free": "فاضي / مجاني",
      "friday": "جمعة",
      "friend": "صاحب",
      "friendly": "ودود",
      "front": "قدام"
     }
    },
    {
     "id": "a1d10p2",
     "title": "حديقة وجامعة",
     "topic": "",
     "text": "I like fruit. The cup is full. The game is fun. The film is funny. My future is good. We play a game. My garden is green. I study geography. The girl is happy. My girlfriend is a doctor.",
     "targets": [
      "fruit",
      "full",
      "fun",
      "funny",
      "future",
      "game",
      "garden",
      "geography",
      "girl",
      "girlfriend"
     ],
     "ar": {
      "fruit": "فاكهة",
      "full": "مليان",
      "fun": "ممتع",
      "funny": "مضحك",
      "future": "مستقبل",
      "game": "لعبة / ماتش",
      "garden": "جنينة",
      "geography": "جغرافيا",
      "girl": "بنت",
      "girlfriend": "صاحبتي"
     }
    },
    {
     "id": "a1d10p3",
     "title": "سلام وعيلة",
     "topic": "",
     "text": "I give you a book. This glass is clean. My work is good. I say goodbye. My grandfather is old. My grandmother is kind. My grandparent lives here. The food is great. The tree is green. My coat is grey.",
     "targets": [
      "give",
      "glass",
      "good",
      "goodbye",
      "grandfather",
      "grandmother",
      "grandparent",
      "great",
      "green",
      "grey"
     ],
     "ar": {
      "give": "يدي",
      "glass": "كوباية / زجاج",
      "good": "كويس",
      "goodbye": "سلام",
      "grandfather": "جد",
      "grandmother": "ست الكل / جدة",
      "grandparent": "جد أو جدة",
      "great": "عظيم",
      "green": "أخضر",
      "grey": "رمادي"
     }
    },
    {
     "id": "a1x5",
     "title": "أفعال مساعدة",
     "topic": "",
     "text": "I cannot come today. I am not ready. There is no water in the bottle. Would you like some tea? This is my bag.",
     "targets": [
      "cannot",
      "not",
      "no",
      "would",
      "this"
     ],
     "ar": {
      "cannot": "مش قادر",
      "not": "مش",
      "no": "لا",
      "would": "كان (للطلب المؤدب)",
      "this": "دا"
     }
    }
   ]
  },
  {
   "n": 11,
   "label": "يوم 11",
   "note": "A1: الجسم والدراسة والروتين",
   "passages": [
    {
     "id": "a1d11p1",
     "title": "جروب وجيتار",
     "topic": "",
     "text": "We sit in a group. Trees grow here. Guess my name. I play the guitar. I go to the gym. Her hair is long. I eat half the bread. My hand is clean. Good things happen. I am happy.",
     "targets": [
      "group",
      "grow",
      "guess",
      "guitar",
      "gym",
      "hair",
      "half",
      "hand",
      "happen",
      "happy"
     ],
     "ar": {
      "group": "مجموعة",
      "grow": "يكبر / ينمو",
      "guess": "يخمن",
      "guitar": "جيتار",
      "gym": "جيم",
      "hair": "شعر",
      "half": "نص",
      "hand": "إيد",
      "happen": "يحصل",
      "happy": "مبسوط"
     }
    },
    {
     "id": "a1d11p2",
     "title": "صحة وكلام",
     "topic": "",
     "text": "This test is hard. My hat is black. I hate cold days. My head is hot. My health is good. Fruit is healthy. I hear you. I say hello. I help my dad. Hey, come here.",
     "targets": [
      "hard",
      "hat",
      "hate",
      "head",
      "health",
      "healthy",
      "hear",
      "hello",
      "help",
      "hey"
     ],
     "ar": {
      "hard": "صعب",
      "hat": "طاقية",
      "hate": "يكره",
      "head": "راس",
      "health": "صحة",
      "healthy": "صحي",
      "hear": "يسمع",
      "hello": "أهلا",
      "help": "يساعد",
      "hey": "يا"
     }
    },
    {
     "id": "a1d11p3",
     "title": "هوبي وأمل",
     "topic": "",
     "text": "Hi, my name is Ahmed. The wall is high. I study history. My hobby is cooking. My holiday is in July. My home is warm. I do my homework. I hope you are fine. The horse is fast. My mother is in the hospital.",
     "targets": [
      "hi",
      "high",
      "history",
      "hobby",
      "holiday",
      "home",
      "homework",
      "hope",
      "horse",
      "hospital"
     ],
     "ar": {
      "hi": "هاي",
      "high": "عالي",
      "history": "تاريخ",
      "hobby": "هواية",
      "holiday": "أجازة",
      "home": "بيت",
      "homework": "واجب",
      "hope": "أمل / أتمنى",
      "horse": "حصان",
      "hospital": "مستشفى"
     }
    }
   ]
  },
  {
   "n": 12,
   "label": "يوم 12",
   "note": "A1: السفر والشغل والكلام",
   "passages": [
    {
     "id": "a1d12p1",
     "title": "فندق وسؤال",
     "topic": "",
     "text": "The tea is hot. I put ice in my tea. My hotel is near. I sleep one hour. My house is small. This test is hard. However, I finish it. I have a hundred pounds. I am hungry. Her husband is kind. This idea is good.",
     "targets": [
      "hot",
      "hotel",
      "hour",
      "house",
      "however",
      "hundred",
      "hungry",
      "husband",
      "ice",
      "idea"
     ],
     "ar": {
      "hot": "سخن",
      "hotel": "فندق",
      "hour": "ساعة",
      "house": "بيت",
      "however": "لكن",
      "hundred": "مية",
      "hungry": "جعان",
      "husband": "جوز",
      "ice": "تلج",
      "idea": "فكرة"
     }
    },
    {
     "id": "a1d12p2",
     "title": "معلومات مهمة",
     "topic": "",
     "text": "I imagine a big house. This day is important. I improve my English. The price will include tea. I need more information. My interest is music. I am interested in art. The book is interesting. The internet is fast. My interview is today.",
     "targets": [
      "imagine",
      "important",
      "improve",
      "include",
      "information",
      "interest",
      "interested",
      "interesting",
      "internet",
      "interview"
     ],
     "ar": {
      "imagine": "يتخيل",
      "important": "مهم",
      "improve": "يحسن",
      "include": "يشمل",
      "information": "معلومات",
      "interest": "اهتمام",
      "interested": "مهتم",
      "interesting": "مشوق",
      "internet": "إنترنت",
      "interview": "مقابلة"
     }
    },
    {
     "id": "a1d12p3",
     "title": "رحلة وجزيرة",
     "topic": "",
     "text": "I go into the room. Let me introduce my friend. The island is small. My jacket is new. January is cold. My jeans are blue. My job is good. Join us now. The journey is long. I drink juice.",
     "targets": [
      "into",
      "introduce",
      "island",
      "jacket",
      "january",
      "jeans",
      "job",
      "join",
      "journey",
      "juice"
     ],
     "ar": {
      "into": "جوه",
      "introduce": "يعرّف",
      "island": "جزيرة",
      "jacket": "جاكت",
      "january": "يناير",
      "jeans": "جينز",
      "job": "شغل",
      "join": "ينضم / يشارك",
      "journey": "رحلة",
      "juice": "عصير"
     }
    },
    {
     "id": "a1x6",
     "title": "ضمائر 1",
     "topic": "",
     "text": "I think that he is right. I live in Cairo. You speak English well. He works in a bank. She studies English.",
     "targets": [
      "that",
      "i",
      "you",
      "he",
      "she"
     ],
     "ar": {
      "that": "دا / إن",
      "i": "أنا",
      "you": "أنت / أنتم",
      "he": "هو",
      "she": "هي"
     }
    }
   ]
  },
  {
   "n": 13,
   "label": "يوم 13",
   "note": "A1: البيت والدراسة",
   "passages": [
    {
     "id": "a1d13p1",
     "title": "مطبخ صغير",
     "topic": "",
     "text": "July is hot. June is nice. I keep my book. My key is here. It is one kilometre. My teacher is kind. My kitchen is small. This land is green. Arabic is my language. My room is large.",
     "targets": [
      "july",
      "june",
      "keep",
      "key",
      "kilometre",
      "kind",
      "kitchen",
      "land",
      "language",
      "large"
     ],
     "ar": {
      "july": "يوليو",
      "june": "يونيو",
      "keep": "يحتفظ",
      "key": "مفتاح",
      "kilometre": "كيلومتر",
      "kind": "طيب",
      "kitchen": "مطبخ",
      "land": "أرض",
      "language": "لغة",
      "large": "كبير"
     }
    },
    {
     "id": "a1d13p2",
     "title": "درس وجواب",
     "topic": "",
     "text": "I am late. I come later. We laugh a lot. I learn English. I leave at eight. My left hand is cold. My leg is fine. My lesson is at nine. Let me help you. I write a letter.",
     "targets": [
      "late",
      "later",
      "laugh",
      "learn",
      "leave",
      "left",
      "leg",
      "lesson",
      "let",
      "letter"
     ],
     "ar": {
      "late": "متأخر",
      "later": "بعدين",
      "laugh": "يضحك",
      "learn": "يتعلم",
      "leave": "يمشي",
      "left": "شمال",
      "leg": "رجل",
      "lesson": "درس",
      "let": "يخلي / يدع",
      "letter": "جواب / حرف"
     }
    },
    {
     "id": "a1d13p3",
     "title": "مكتبة وحياة",
     "topic": "",
     "text": "I read in the library. I lie on the bed. My life is good. The light is on. Please stand in a line. The lion is big. I write a list. I listen to music. I have a little money. I live in Cairo.",
     "targets": [
      "library",
      "lie",
      "life",
      "light",
      "line",
      "lion",
      "list",
      "listen",
      "little",
      "live"
     ],
     "ar": {
      "library": "مكتبة",
      "lie": "ينام / يستلقي",
      "life": "حياة",
      "light": "نور",
      "line": "صف / خط",
      "lion": "أسد",
      "list": "ليستة",
      "listen": "يسمع",
      "little": "صغير / شوية",
      "live": "يعيش"
     }
    }
   ]
  },
  {
   "n": 14,
   "label": "يوم 14",
   "note": "A1: السوق والسفر والكلام",
   "passages": [
    {
     "id": "a1d14p1",
     "title": "سوق محلي",
     "topic": "",
     "text": "This is a local shop. The road is long. Look at me. I lose my key. I love my family. Lunch is at two. This machine is new. I read a magazine. This is the main door. The man is tall.",
     "targets": [
      "local",
      "long",
      "look",
      "lose",
      "love",
      "lunch",
      "machine",
      "magazine",
      "main",
      "man"
     ],
     "ar": {
      "local": "محلي",
      "long": "طويل",
      "look": "يبص",
      "lose": "يضيع",
      "love": "يحب",
      "lunch": "غدا",
      "machine": "ماكينة",
      "magazine": "مجلة",
      "main": "رئيسي",
      "man": "راجل"
     }
    },
    {
     "id": "a1d14p2",
     "title": "خريطة وماتش",
     "topic": "",
     "text": "I need a map. March is warm. The market is near. My brother is married. This match is good. May I come in? Maybe he is at home. This meal is good. What do you mean? The meaning is easy.",
     "targets": [
      "map",
      "march",
      "market",
      "married",
      "match",
      "may",
      "maybe",
      "meal",
      "mean",
      "meaning"
     ],
     "ar": {
      "map": "خريطة",
      "march": "مارس",
      "market": "سوق",
      "married": "متجوز",
      "match": "ماتش",
      "may": "ممكن / يسمح",
      "maybe": "يمكن",
      "meal": "أكلة",
      "mean": "يعني",
      "meaning": "معنى"
     }
    },
    {
     "id": "a1d14p3",
     "title": "رسالة وميعاد",
     "topic": "",
     "text": "I eat meat. I meet my friend. The meeting is at ten. I am a member here. The menu is small. I send a message. It is one metre. I sleep at midnight. One mile is long. I drink milk.",
     "targets": [
      "meat",
      "meet",
      "meeting",
      "member",
      "menu",
      "message",
      "metre",
      "midnight",
      "mile",
      "milk"
     ],
     "ar": {
      "meat": "لحمة",
      "meet": "يقابل",
      "meeting": "اجتماع",
      "member": "عضو",
      "menu": "منيو",
      "message": "رسالة",
      "metre": "متر",
      "midnight": "نص الليل",
      "mile": "ميل",
      "milk": "لبن"
     }
    }
   ]
  },
  {
   "n": 15,
   "label": "يوم 15",
   "note": "A1: الوقت والبيت والحياة",
   "passages": [
    {
     "id": "a1d15p1",
     "title": "دقيقة وفلوس",
     "topic": "",
     "text": "I have one million pounds. Wait one minute. I miss my home. This is a small mistake. This model is new. My phone is modern. Wait a moment. Monday is a work day. I need money. May is a nice month.",
     "targets": [
      "million",
      "minute",
      "miss",
      "mistake",
      "model",
      "modern",
      "moment",
      "monday",
      "money",
      "month"
     ],
     "ar": {
      "million": "مليون",
      "minute": "دقيقة",
      "miss": "يشتاق",
      "mistake": "غلطة",
      "model": "موديل",
      "modern": "حديث",
      "moment": "لحظة",
      "monday": "اتنين",
      "money": "فلوس",
      "month": "شهر"
     }
    },
    {
     "id": "a1d15p2",
     "title": "جبل ومتحف",
     "topic": "",
     "text": "I get up in the morning. My mother is kind. The mountain is high. A mouse is in the box. My mouth is dry. I move the chair. The movie is long. My mum is here. The museum is big. I like music.",
     "targets": [
      "morning",
      "mother",
      "mountain",
      "mouse",
      "mouth",
      "move",
      "movie",
      "mum",
      "museum",
      "music"
     ],
     "ar": {
      "morning": "صبح",
      "mother": "أم",
      "mountain": "جبل",
      "mouse": "فار",
      "mouth": "بق",
      "move": "يحرك",
      "movie": "فيلم",
      "mum": "ماما",
      "museum": "متحف",
      "music": "مزيكا"
     }
    },
    {
     "id": "a1d15p3",
     "title": "اسمي وصحابي",
     "topic": "",
     "text": "My name is Ahmed. This is natural. The answer is negative. My neighbour is friendly. My phone is new. I read the news. I read a newspaper. The day is nice. The night is cool. My brother is nineteen.",
     "targets": [
      "name",
      "natural",
      "negative",
      "neighbour",
      "new",
      "news",
      "newspaper",
      "nice",
      "night",
      "nineteen"
     ],
     "ar": {
      "name": "اسم",
      "natural": "طبيعي",
      "negative": "سلبي",
      "neighbour": "جار",
      "new": "جديد",
      "news": "أخبار",
      "newspaper": "جريدة",
      "nice": "لطيف",
      "night": "ليل",
      "nineteen": "تسعتاشر"
     }
    },
    {
     "id": "a1x7",
     "title": "ضمائر 2",
     "topic": "",
     "text": "It is cold today. We study every night. They live in Alexandria. Give me the book. I saw him at the market.",
     "targets": [
      "it",
      "we",
      "they",
      "me",
      "him"
     ],
     "ar": {
      "it": "هو / هي لغير العاقل",
      "we": "إحنا",
      "they": "هم",
      "me": "أنا (مفعول)",
      "him": "هو (مفعول)"
     }
    }
   ]
  },
  {
   "n": 16,
   "label": "يوم 16",
   "note": "A1: الشغل والأرقام والكلام",
   "passages": [
    {
     "id": "a1d16p1",
     "title": "مكتب وممرضة",
     "topic": "",
     "text": "My father is ninety. Nobody is here. We go north. My nose is cold. I write a note. There is nothing here. November is cold. My number is six. My sister is a nurse. This object is small.",
     "targets": [
      "ninety",
      "nobody",
      "north",
      "nose",
      "note",
      "nothing",
      "november",
      "number",
      "nurse",
      "object"
     ],
     "ar": {
      "ninety": "تسعين",
      "nobody": "محدش",
      "north": "شمال",
      "nose": "مناخير",
      "note": "ملاحظة",
      "nothing": "ولا حاجة",
      "november": "نوفمبر",
      "number": "رقم",
      "nurse": "ممرضة",
      "object": "حاجة"
     }
    },
    {
     "id": "a1d16p2",
     "title": "أكتوبر وشغل",
     "topic": "",
     "text": "October is nice. My office is near. I often walk. Oh, it is late. OK, I come now. My car is old. I go once a week. I cut an onion. I buy online. The door is open.",
     "targets": [
      "october",
      "office",
      "often",
      "oh",
      "ok",
      "old",
      "once",
      "onion",
      "online",
      "open"
     ],
     "ar": {
      "october": "أكتوبر",
      "office": "مكتب",
      "often": "كتير",
      "oh": "آه",
      "ok": "تمام",
      "old": "قديم",
      "once": "مرة",
      "onion": "بصل",
      "online": "أونلاين",
      "open": "مفتوح"
     }
    },
    {
     "id": "a1d16p3",
     "title": "رأيي وقهوة",
     "topic": "",
     "text": "This is my opinion. The shop is opposite. I eat an orange. I order tea. The other door is open. I wait outside. This is my own book. This place is nice. I read one page. I paint a wall.",
     "targets": [
      "opinion",
      "opposite",
      "orange",
      "order",
      "other",
      "outside",
      "own",
      "place",
      "page",
      "paint"
     ],
     "ar": {
      "opinion": "رأي",
      "opposite": "قصاد",
      "orange": "برتقان",
      "order": "يطلب",
      "other": "تاني",
      "outside": "بره",
      "own": "بتاعي",
      "place": "مكان",
      "page": "صفحة",
      "paint": "يدهن"
     }
    }
   ]
  },
  {
   "n": 17,
   "label": "يوم 17",
   "note": "A1: الحاجات والناس والفن",
   "passages": [
    {
     "id": "a1d17p1",
     "title": "لوحة وشنطة",
     "topic": "",
     "text": "This painting is old. I buy a pair of shoes. I write on paper. Read this paragraph. My parent is here. The park is big. This part is easy. My partner is kind. The party is at eight. My passport is new.",
     "targets": [
      "painting",
      "pair",
      "paper",
      "paragraph",
      "parent",
      "park",
      "part",
      "partner",
      "party",
      "passport"
     ],
     "ar": {
      "painting": "لوحة",
      "pair": "جوز (اتنين)",
      "paper": "ورق",
      "paragraph": "فقرة",
      "parent": "والد",
      "park": "حديقة عامة",
      "part": "جزء",
      "partner": "شريك",
      "party": "حفلة",
      "passport": "جواز سفر"
     }
    },
    {
     "id": "a1d17p2",
     "title": "فلوس وقلم",
     "topic": "",
     "text": "The past is good. I pay now. I write with a pen. This pencil is short. Many people are here. I put pepper on my food. The day is perfect. This period is short. The person is happy. This is a personal thing.",
     "targets": [
      "past",
      "pay",
      "pen",
      "pencil",
      "people",
      "pepper",
      "perfect",
      "period",
      "person",
      "personal"
     ],
     "ar": {
      "past": "الماضي",
      "pay": "يدفع",
      "pen": "قلم",
      "pencil": "قلم رصاص",
      "people": "ناس",
      "pepper": "فلفل",
      "perfect": "ممتاز",
      "period": "فترة",
      "person": "شخص",
      "personal": "شخصي"
     }
    },
    {
     "id": "a1d17p3",
     "title": "صور ومزيكا",
     "topic": "",
     "text": "My phone is new. I take a photo. This photograph is old. Read this phrase. I play the piano. This picture is nice. I eat a piece of bread. The pig is big. My shirt is pink. I eat pizza on Friday.",
     "targets": [
      "phone",
      "photo",
      "photograph",
      "phrase",
      "piano",
      "picture",
      "piece",
      "pig",
      "pink",
      "pizza"
     ],
     "ar": {
      "phone": "موبايل",
      "photo": "صورة",
      "photograph": "صورة قديمة",
      "phrase": "جملة",
      "piano": "بيانو",
      "picture": "صورة",
      "piece": "قطعة",
      "pig": "خنزير",
      "pink": "بمبي",
      "pizza": "بيتزا"
     }
    },
    {
     "id": "a1x8",
     "title": "ضمائر وملكية",
     "topic": "",
     "text": "I called her yesterday. Call us tomorrow. I called them twice. My phone is new. Your bag is here.",
     "targets": [
      "her",
      "us",
      "them",
      "my",
      "your"
     ],
     "ar": {
      "her": "هي (مفعول)",
      "us": "إحنا (مفعول)",
      "them": "هم (مفعول)",
      "my": "بتاعي",
      "your": "بتاعك"
     }
    }
   ]
  },
  {
   "n": 18,
   "label": "يوم 18",
   "note": "A1: خطة وحياة وشغل",
   "passages": [
    {
     "id": "a1d18p1",
     "title": "خطة وطيارة",
     "topic": "",
     "text": "I make a plan. The plane is late. This plant is green. I play football. He is a good player. Please sit here. This point is clear. The police are here. The pool is cold. My friend is poor.",
     "targets": [
      "plan",
      "plane",
      "plant",
      "play",
      "player",
      "please",
      "point",
      "police",
      "pool",
      "poor"
     ],
     "ar": {
      "plan": "خطة",
      "plane": "طيارة",
      "plant": "نبتة",
      "play": "يلعب",
      "player": "لاعب",
      "please": "لو سمحت",
      "point": "نقطة",
      "police": "بوليس",
      "pool": "حمام سباحة",
      "poor": "فقير"
     }
    },
    {
     "id": "a1d18p2",
     "title": "سعر وشغل",
     "topic": "",
     "text": "This song is popular. My answer is positive. It is possible now. I post a letter. I eat a potato. It costs one pound. I practice English. I practise at home. I prefer tea. I prepare dinner.",
     "targets": [
      "popular",
      "positive",
      "possible",
      "post",
      "potato",
      "pound",
      "practice",
      "practise",
      "prefer",
      "prepare"
     ],
     "ar": {
      "popular": "مشهور",
      "positive": "إيجابي",
      "possible": "ممكن",
      "post": "يبعت بالبريد",
      "potato": "بطاطس",
      "pound": "جنيه",
      "practice": "تدريب",
      "practise": "يتدرب",
      "prefer": "يفضل",
      "prepare": "يجهز"
     }
    },
    {
     "id": "a1d18p3",
     "title": "هدية ومشروع",
     "topic": "",
     "text": "This is a present for you. The park is pretty. The price is high. He is probably at home. This is a big problem. This product is new. My programme is at eight. This project is long. My shirt is purple. It is a quarter past eight.",
     "targets": [
      "present",
      "pretty",
      "price",
      "probably",
      "problem",
      "product",
      "programme",
      "project",
      "purple",
      "quarter"
     ],
     "ar": {
      "present": "هدية",
      "pretty": "جميل",
      "price": "سعر",
      "probably": "يمكن",
      "problem": "مشكلة",
      "product": "منتج",
      "programme": "برنامج",
      "project": "مشروع",
      "purple": "موف",
      "quarter": "ربع"
     }
    }
   ]
  },
  {
   "n": 19,
   "label": "يوم 19",
   "note": "A1: أسئلة ومطعم ويوم عادي",
   "passages": [
    {
     "id": "a1d19p1",
     "title": "سؤال وراديو",
     "topic": "",
     "text": "I ask a question. This car is quick. He walks quickly. The room is quiet. This book is quite good. I listen to the radio. The rain is cold. I read a book. I am a reader. Reading is good.",
     "targets": [
      "question",
      "quick",
      "quickly",
      "quiet",
      "quite",
      "radio",
      "rain",
      "read",
      "reader",
      "reading"
     ],
     "ar": {
      "question": "سؤال",
      "quick": "سريع",
      "quickly": "بسرعة",
      "quiet": "هادي",
      "quite": "إلى حد ما",
      "radio": "راديو",
      "rain": "شتا",
      "read": "يقرا",
      "reader": "قارئ",
      "reading": "قراية"
     }
    },
    {
     "id": "a1d19p2",
     "title": "مطعم قريب",
     "topic": "",
     "text": "I am ready now. This is a real photo. I am really happy. This is the reason. My car is red. I relax at home. I remember your name. Please repeat the word. This is my report. The restaurant is near.",
     "targets": [
      "ready",
      "real",
      "really",
      "reason",
      "red",
      "relax",
      "remember",
      "repeat",
      "report",
      "restaurant"
     ],
     "ar": {
      "ready": "جاهز",
      "real": "حقيقي",
      "really": "فعلا",
      "reason": "سبب",
      "red": "أحمر",
      "relax": "يرتاح",
      "remember": "يفتكر",
      "repeat": "يكرر",
      "report": "تقرير",
      "restaurant": "مطعم"
     }
    },
    {
     "id": "a1d19p3",
     "title": "نتيجة ونهر",
     "topic": "",
     "text": "This is the result. I return at eight. I eat rice. He is rich. I ride a bike. This is the right door. The river is long. The road is clean. My room is small. My routine is simple.",
     "targets": [
      "result",
      "return",
      "rice",
      "rich",
      "ride",
      "right",
      "river",
      "road",
      "room",
      "routine"
     ],
     "ar": {
      "result": "نتيجة",
      "return": "يرجع",
      "rice": "رز",
      "rich": "غني",
      "ride": "يركب",
      "right": "صح / يمين",
      "river": "نهر",
      "road": "طريق",
      "room": "أوضة",
      "routine": "روتين"
     }
    }
   ]
  },
  {
   "n": 20,
   "label": "يوم 20",
   "note": "A1: يوم السبت والمدرسة والسوق",
   "passages": [
    {
     "id": "a1d20p1",
     "title": "قاعدة وجري",
     "topic": "",
     "text": "This is a rule. I run every day. My friend is sad. I eat a salad. I put salt on the food. My phone is the same. I eat a sandwich. Saturday is my day off. My school is near. I study science.",
     "targets": [
      "rule",
      "run",
      "sad",
      "salad",
      "salt",
      "same",
      "sandwich",
      "saturday",
      "school",
      "science"
     ],
     "ar": {
      "rule": "قاعدة",
      "run": "يجري",
      "sad": "زعلان",
      "salad": "سلطة",
      "salt": "ملح",
      "same": "نفس",
      "sandwich": "ساندويتش",
      "saturday": "سبت",
      "school": "مدرسة",
      "science": "علم"
     }
    },
    {
     "id": "a1d20p2",
     "title": "بحر وقسم",
     "topic": "",
     "text": "He is a scientist. The sea is blue. This is my second day. Read this section. I sell my car. I send a message. Read this sentence. September is warm. My brother is seventeen. My father is seventy.",
     "targets": [
      "scientist",
      "sea",
      "second",
      "section",
      "sell",
      "send",
      "sentence",
      "september",
      "seventeen",
      "seventy"
     ],
     "ar": {
      "scientist": "عالم",
      "sea": "بحر",
      "second": "تاني",
      "section": "قسم",
      "sell": "يبيع",
      "send": "يبعت",
      "sentence": "جملة",
      "september": "سبتمبر",
      "seventeen": "سبعتاشر",
      "seventy": "سبعين"
     }
    },
    {
     "id": "a1d20p3",
     "title": "دش وسوق",
     "topic": "",
     "text": "I share my food. The sheep is white. My shirt is clean. My shoe is new. The shop is open. I do the shopping. This book is short. Show me your phone. I take a shower. My friend is sick.",
     "targets": [
      "share",
      "sheep",
      "shirt",
      "shoe",
      "shop",
      "shopping",
      "short",
      "show",
      "shower",
      "sick"
     ],
     "ar": {
      "share": "يشارك",
      "sheep": "خروف",
      "shirt": "قميص",
      "shoe": "جزمة",
      "shop": "محل",
      "shopping": "تسوق",
      "short": "قصير",
      "show": "يوري",
      "shower": "دش",
      "sick": "عيان"
     }
    },
    {
     "id": "a1x9",
     "title": "ملكية وأرقام",
     "topic": "",
     "text": "His car is old. The city and its streets are clean. Our house is near the school. Their children go to this school. I need one more day.",
     "targets": [
      "his",
      "its",
      "our",
      "their",
      "one"
     ],
     "ar": {
      "his": "بتاعه",
      "its": "بتاعه (لغير العاقل)",
      "our": "بتاعنا",
      "their": "بتاعهم",
      "one": "واحد"
     }
    }
   ]
  },
  {
   "n": 21,
   "label": "يوم 21",
   "note": "A1: الناس والبيت والكلام",
   "passages": [
    {
     "id": "a1d21p1",
     "title": "صوت وأغنية",
     "topic": "",
     "text": "My bag is similar. I sing a song. She is a singer. My sister is here. Please sit down. This situation is new. My brother is sixteen. My father is sixty. My skill is writing. Her skirt is blue.",
     "targets": [
      "similar",
      "sing",
      "singer",
      "sister",
      "sit",
      "situation",
      "sixteen",
      "sixty",
      "skill",
      "skirt"
     ],
     "ar": {
      "similar": "زي",
      "sing": "يغني",
      "singer": "مغني",
      "sister": "أخت",
      "sit": "يقعد",
      "situation": "موقف",
      "sixteen": "ستاشر",
      "sixty": "ستين",
      "skill": "مهارة",
      "skirt": "جيبة"
     }
    },
    {
     "id": "a1d21p2",
     "title": "نوم وتلج",
     "topic": "",
     "text": "I sleep at ten. The car is slow. My room is small. A snake is long. The snow is cold. Somebody is at the door. Someone is here. I need something. My son is five. This song is nice.",
     "targets": [
      "sleep",
      "slow",
      "small",
      "snake",
      "snow",
      "somebody",
      "someone",
      "something",
      "son",
      "song"
     ],
     "ar": {
      "sleep": "ينام",
      "slow": "بطيء",
      "small": "صغير",
      "snake": "تعبان",
      "snow": "تلج",
      "somebody": "حد",
      "someone": "حد",
      "something": "حاجة",
      "son": "ابن",
      "song": "أغنية"
     }
    },
    {
     "id": "a1d21p3",
     "title": "شوربة واسم",
     "topic": "",
     "text": "I come soon. I am sorry. This sound is loud. I eat soup. We go south. This space is big. I speak English. This day is special. Please spell your name. My spelling is good.",
     "targets": [
      "soon",
      "sorry",
      "sound",
      "soup",
      "south",
      "space",
      "speak",
      "special",
      "spell",
      "spelling"
     ],
     "ar": {
      "soon": "قريب",
      "sorry": "آسف",
      "sound": "صوت",
      "soup": "شوربة",
      "south": "جنوب",
      "space": "مساحة",
      "speak": "يتكلم",
      "special": "مميز",
      "spell": "يهجّي",
      "spelling": "هجاء"
     }
    }
   ]
  },
  {
   "n": 22,
   "label": "يوم 22",
   "note": "A1: رياضة ودراسة وصيف",
   "passages": [
    {
     "id": "a1d22p1",
     "title": "ماتش ومحطة",
     "topic": "",
     "text": "I spend money. My sport is football. Spring is nice. Please stand here. The star is bright. I start now. This statement is short. The station is near. I stay at home. The bus stop is here.",
     "targets": [
      "spend",
      "sport",
      "spring",
      "stand",
      "star",
      "start",
      "statement",
      "station",
      "stay",
      "stop"
     ],
     "ar": {
      "spend": "يصرف",
      "sport": "رياضة",
      "spring": "ربيع",
      "stand": "يقف",
      "star": "نجمة",
      "start": "يبدأ",
      "statement": "تصريح",
      "station": "محطة",
      "stay": "يفضل / يقعد",
      "stop": "يقف / موقف"
     }
    },
    {
     "id": "a1d22p2",
     "title": "حكاية ودراسة",
     "topic": "",
     "text": "This story is long. My street is quiet. My brother is strong. I am a student. I study English. I like this style. My subject is science. Success is good. I put sugar in tea. Summer is hot.",
     "targets": [
      "story",
      "street",
      "strong",
      "student",
      "study",
      "style",
      "subject",
      "success",
      "sugar",
      "summer"
     ],
     "ar": {
      "story": "حكاية",
      "street": "شارع",
      "strong": "قوي",
      "student": "طالب",
      "study": "يدرس",
      "style": "ستايل",
      "subject": "مادة",
      "success": "نجاح",
      "sugar": "سكر",
      "summer": "صيف"
     }
    },
    {
     "id": "a1d22p3",
     "title": "شمس وسوبر ماركت",
     "topic": "",
     "text": "The sun is hot. Sunday is my day off. Today is sunny. The supermarket is big. I am sure. My sweater is warm. I swim in the sea. Swimming is fun. My t-shirt is white. The table is clean.",
     "targets": [
      "sun",
      "sunday",
      "sunny",
      "supermarket",
      "sure",
      "sweater",
      "swim",
      "swimming",
      "t-shirt",
      "table"
     ],
     "ar": {
      "sun": "شمس",
      "sunday": "حد",
      "sunny": "مشمس",
      "supermarket": "سوبر ماركت",
      "sure": "متأكد",
      "sweater": "بلوفر",
      "swim": "يعوم",
      "swimming": "عوم",
      "t-shirt": "تي شيرت",
      "table": "ترابيزة"
     }
    },
    {
     "id": "a1x10",
     "title": "أرقام 1",
     "topic": "",
     "text": "She has two cats. I have three brothers. We need four chairs. The shop opens at five. We have six eggs.",
     "targets": [
      "two",
      "three",
      "four",
      "five",
      "six"
     ],
     "ar": {
      "two": "اتنين",
      "three": "تلاتة",
      "four": "أربعة",
      "five": "خمسة",
      "six": "ستة"
     }
    }
   ]
  },
  {
   "n": 23,
   "label": "يوم 23",
   "note": "A1: كلام وتليفزيون وسفر",
   "passages": [
    {
     "id": "a1d23p1",
     "title": "كلام وتليفزيون",
     "topic": "",
     "text": "I talk to my friend. My brother is tall. I take a taxi. I drink tea. I teach English. My teacher is kind. My team is good. He is a teenager. My telephone is new. I watch television.",
     "targets": [
      "talk",
      "tall",
      "taxi",
      "tea",
      "teach",
      "teacher",
      "team",
      "teenager",
      "telephone",
      "television"
     ],
     "ar": {
      "talk": "يتكلم",
      "tall": "طويل",
      "taxi": "تاكسي",
      "tea": "شاي",
      "teach": "يدرّس",
      "teacher": "مدرس",
      "team": "فريق",
      "teenager": "مراهق",
      "telephone": "تليفون",
      "television": "تليفزيون"
     }
    },
    {
     "id": "a1d23p2",
     "title": "اختبار ومكالمة",
     "topic": "",
     "text": "I play tennis. The food is terrible. My test is easy. I send a text. My car is better than yours. I thank you. Thanks a lot. The theatre is near. This thing is small. Today is the third day.",
     "targets": [
      "tennis",
      "terrible",
      "test",
      "text",
      "than",
      "thank",
      "thanks",
      "theatre",
      "thing",
      "third"
     ],
     "ar": {
      "tennis": "تنس",
      "terrible": "وحش",
      "test": "اختبار",
      "text": "رسالة",
      "than": "من (في المقارنة)",
      "thank": "يشكر",
      "thanks": "شكرا",
      "theatre": "مسرح",
      "thing": "حاجة",
      "third": "تالت"
     }
    },
    {
     "id": "a1d23p3",
     "title": "تذكرة ومشوار",
     "topic": "",
     "text": "I am thirsty. My sister is thirteen. My father is thirty. I have a thousand pounds. I walk through the park. Thursday is my day off. I buy a ticket. I have time. I am tired. Read this title.",
     "targets": [
      "thirsty",
      "thirteen",
      "thirty",
      "thousand",
      "through",
      "thursday",
      "ticket",
      "time",
      "tired",
      "title"
     ],
     "ar": {
      "thirsty": "عطشان",
      "thirteen": "تلاتاشر",
      "thirty": "تلاتين",
      "thousand": "ألف",
      "through": "من خلال",
      "thursday": "خميس",
      "ticket": "تذكرة",
      "time": "وقت",
      "tired": "تعبان",
      "title": "عنوان"
     }
    }
   ]
  },
  {
   "n": 24,
   "label": "يوم 24",
   "note": "A1: سفر ومدينة وحاجات",
   "passages": [
    {
     "id": "a1d24p1",
     "title": "قطر ومدينة",
     "topic": "",
     "text": "The toilet is here. I eat a tomato. I study tonight. My tooth is white. This topic is easy. He is a tourist. My town is small. The traffic is bad. The train is late. I travel by bus.",
     "targets": [
      "toilet",
      "tomato",
      "tonight",
      "tooth",
      "topic",
      "tourist",
      "town",
      "traffic",
      "train",
      "travel"
     ],
     "ar": {
      "toilet": "حمام",
      "tomato": "طماطم",
      "tonight": "الليلة",
      "tooth": "سنة",
      "topic": "موضوع",
      "tourist": "سائح",
      "town": "بلدة",
      "traffic": "مرور",
      "train": "قطر",
      "travel": "يسافر"
     }
    },
    {
     "id": "a1d24p2",
     "title": "رحلة وجمعة",
     "topic": "",
     "text": "The tree is big. My trip is long. My trousers are new. This is true. Tuesday is a work day. Turn left here. I watch TV. My brother is twelve. My sister is twenty. I go twice a week.",
     "targets": [
      "tree",
      "trip",
      "trousers",
      "true",
      "tuesday",
      "turn",
      "tv",
      "twelve",
      "twenty",
      "twice"
     ],
     "ar": {
      "tree": "شجرة",
      "trip": "رحلة",
      "trousers": "بنطلون",
      "true": "صح",
      "tuesday": "تلات",
      "turn": "يلف",
      "tv": "تليفزيون",
      "twelve": "اتناشر",
      "twenty": "عشرين",
      "twice": "مرتين"
     }
    },
    {
     "id": "a1d24p3",
     "title": "جامعة وإجازة",
     "topic": "",
     "text": "This type is good. Take an umbrella. My uncle is here. I understand you. My university is far. Wait until eight. My room is upstairs. This is useful. I usually walk. My vacation is in July.",
     "targets": [
      "type",
      "umbrella",
      "uncle",
      "understand",
      "university",
      "until",
      "upstairs",
      "useful",
      "usually",
      "vacation"
     ],
     "ar": {
      "type": "نوع",
      "umbrella": "شمسية",
      "uncle": "عم",
      "understand": "يفهم",
      "university": "جامعة",
      "until": "لحد",
      "upstairs": "فوق",
      "useful": "مفيد",
      "usually": "عادة",
      "vacation": "إجازة"
     }
    },
    {
     "id": "a1x11",
     "title": "أرقام والساعة",
     "topic": "",
     "text": "She wakes up at seven. I have eight books. The train leaves at nine. The shop closes at ten. The class starts at eight o'clock.",
     "targets": [
      "seven",
      "eight",
      "nine",
      "ten",
      "o'clock"
     ],
     "ar": {
      "seven": "سبعة",
      "eight": "تمانية",
      "nine": "تسعة",
      "ten": "عشرة",
      "o'clock": "الساعة (بالظبط)"
     }
    }
   ]
  },
  {
   "n": 25,
   "label": "يوم 25",
   "note": "A1: قرية وموقع وجو",
   "passages": [
    {
     "id": "a1d25p1",
     "title": "قرية وزيارة",
     "topic": "",
     "text": "I eat a vegetable. I watch a video. The village is small. I visit my friend. He is a visitor. Please wait here. The waiter is kind. I wake at seven. I walk to work. The wall is white.",
     "targets": [
      "vegetable",
      "video",
      "village",
      "visit",
      "visitor",
      "wait",
      "waiter",
      "wake",
      "walk",
      "wall"
     ],
     "ar": {
      "vegetable": "خضار",
      "video": "فيديو",
      "village": "قرية",
      "visit": "يزور",
      "visitor": "زائر",
      "wait": "يستنى",
      "waiter": "ويتر",
      "wake": "يصحى",
      "walk": "يمشي",
      "wall": "حيطة"
     }
    },
    {
     "id": "a1d25p2",
     "title": "موقع وجو",
     "topic": "",
     "text": "The tea is warm. I wash my hands. I watch television. I drink water. This way is short. I wear a coat. The weather is nice. This website is good. Wednesday is a work day. This week is long.",
     "targets": [
      "warm",
      "wash",
      "watch",
      "water",
      "way",
      "wear",
      "weather",
      "website",
      "wednesday",
      "week"
     ],
     "ar": {
      "warm": "دافي",
      "wash": "يغسل",
      "watch": "يتفرج",
      "water": "مية",
      "way": "طريق",
      "wear": "يلبس",
      "weather": "جو",
      "website": "موقع",
      "wednesday": "أربع",
      "week": "أسبوع"
     }
    },
    {
     "id": "a1d25p3",
     "title": "ويك إند ونبيت",
     "topic": "",
     "text": "The weekend is near. Welcome to my home. We go west. My shirt is white. His wife is a doctor. I want to win. Open the window. I drink wine. Winter is cold. I go without my bag.",
     "targets": [
      "weekend",
      "welcome",
      "west",
      "white",
      "wife",
      "win",
      "window",
      "wine",
      "winter",
      "without"
     ],
     "ar": {
      "weekend": "ويك إند",
      "welcome": "أهلا",
      "west": "غرب",
      "white": "أبيض",
      "wife": "مرات",
      "win": "يكسب",
      "window": "شباك",
      "wine": "نبيت",
      "winter": "شتا",
      "without": "من غير"
     }
    }
   ]
  },
  {
   "n": 26,
   "label": "يوم 26",
   "note": "A1: كلام ووقت وناس",
   "passages": [
    {
     "id": "a1d26p1",
     "title": "كلمة وكاتب",
     "topic": "",
     "text": "The woman is kind. This day is wonderful. I learn a new word. I work at home. He is a good worker. The world is big. I write a letter. She is a writer. Writing is good. This answer is wrong.",
     "targets": [
      "woman",
      "wonderful",
      "word",
      "work",
      "worker",
      "world",
      "write",
      "writer",
      "writing",
      "wrong"
     ],
     "ar": {
      "woman": "ست",
      "wonderful": "رائع",
      "word": "كلمة",
      "work": "شغل",
      "worker": "عامل",
      "world": "عالم",
      "write": "يكتب",
      "writer": "كاتب",
      "writing": "كتابة",
      "wrong": "غلط"
     }
    },
    {
     "id": "a1d26p2",
     "title": "سنة وجيران",
     "topic": "",
     "text": "Yeah, I am fine. This year is good. My shirt is yellow. He is young. Do it yourself. The shop is near. I need water. See you next week. I never smoke. I still work here.",
     "targets": [
      "yeah",
      "year",
      "yellow",
      "young",
      "yourself",
      "near",
      "need",
      "next",
      "never",
      "still"
     ],
     "ar": {
      "yeah": "أيوه",
      "year": "سنة",
      "yellow": "أصفر",
      "young": "صغير",
      "yourself": "انت بنفسك",
      "near": "قريب",
      "need": "محتاج",
      "next": "الجاي",
      "never": "عمرك ما",
      "still": "لسه"
     }
    },
    {
     "id": "a1d26p3",
     "title": "مع بعض وكل يوم",
     "topic": "",
     "text": "Sometimes I walk to work. Today is hot. Tomorrow is Friday. Yesterday was cold. We eat together. I think so. Tell me your name. I take the bus. I put the book here. I know your name.",
     "targets": [
      "sometimes",
      "today",
      "tomorrow",
      "yesterday",
      "together",
      "think",
      "tell",
      "take",
      "put",
      "know"
     ],
     "ar": {
      "sometimes": "ساعات",
      "today": "النهاردة",
      "tomorrow": "بكرة",
      "yesterday": "امبارح",
      "together": "مع بعض",
      "think": "يفكر",
      "tell": "يقول",
      "take": "ياخد",
      "put": "يحط",
      "know": "يعرف"
     }
    }
   ]
  },
  {
   "n": 27,
   "label": "يوم 27",
   "note": "A1: كلمات بتتربط بالكلام اليومي",
   "passages": [
    {
     "id": "a1d27p1",
     "title": "كتير وشوية",
     "topic": "",
     "text": "I have a lot of books. This is my last day. This is my first class. Every day is good. I need more time. Most people like tea. I do not have much money. Many people are here. I must go now. I could help you.",
     "targets": [
      "lot",
      "last",
      "first",
      "every",
      "more",
      "most",
      "much",
      "many",
      "must",
      "could"
     ],
     "ar": {
      "lot": "كتير",
      "last": "آخر",
      "first": "أول",
      "every": "كل",
      "more": "أكتر",
      "most": "أغلب",
      "much": "كتير",
      "many": "كتير",
      "must": "لازم",
      "could": "يقدر"
     }
    },
    {
     "id": "a1d27p2",
     "title": "لازم وبعدين",
     "topic": "",
     "text": "You should sleep early. I can swim. I stay because it is cold. Wash your hands before dinner. I walk after lunch. Come again tomorrow. I always walk. Give me another book. Do you need anything? Anyone can come.",
     "targets": [
      "should",
      "can",
      "because",
      "before",
      "after",
      "again",
      "always",
      "another",
      "anything",
      "anyone"
     ],
     "ar": {
      "should": "يفضل",
      "can": "يقدر",
      "because": "عشان",
      "before": "قبل",
      "after": "بعد",
      "again": "تاني",
      "always": "دايما",
      "another": "تاني",
      "anything": "أي حاجة",
      "anyone": "أي حد"
     }
    },
    {
     "id": "a1d27p3",
     "title": "بعض وكل",
     "topic": "",
     "text": "I have any time today. Some people are here. All my books are new. I also like tea. I am too tired. I only have one. I just came home. I go now. Then I sleep. Yes, I am fine.",
     "targets": [
      "any",
      "some",
      "all",
      "also",
      "too",
      "only",
      "just",
      "now",
      "then",
      "yes"
     ],
     "ar": {
      "any": "أي",
      "some": "بعض",
      "all": "كل",
      "also": "كمان",
      "too": "كمان",
      "only": "بس",
      "just": "لسه",
      "now": "دلوقتي",
      "then": "بعدين",
      "yes": "أيوه"
     }
    },
    {
     "id": "a1x12",
     "title": "تعبيرات وكلمات مركبة",
     "topic": "",
     "text": "We stayed at home because of the rain. I have to finish my homework. I eat ice cream in summer. The shop is next to my school. No one is in the room.",
     "targets": [
      "because of",
      "have to",
      "ice cream",
      "next to",
      "no one"
     ],
     "ar": {
      "because of": "بسبب",
      "have to": "لازم",
      "ice cream": "آيس كريم",
      "next to": "جنب",
      "no one": "محدش / ولا حد"
     }
    }
   ]
  },
  {
   "n": 28,
   "label": "يوم 28",
   "note": "A1: آخر يوم: أفعال وحروف بتتربط بالكلام",
   "passages": [
    {
     "id": "a1d28p1",
     "title": "فوق وتحت",
     "topic": "",
     "text": "We talk about work. The plane flies over the city. Take off your coat. Get up now. The cat is under the table. I go out at eight. The book is on the table. I say hello. I see my friend. I get a letter.",
     "targets": [
      "about",
      "over",
      "off",
      "up",
      "under",
      "out",
      "on",
      "say",
      "see",
      "get"
     ],
     "ar": {
      "about": "عن",
      "over": "فوق",
      "off": "يشيل",
      "up": "فوق",
      "under": "تحت",
      "out": "بره",
      "on": "على",
      "say": "يقول",
      "see": "يشوف",
      "get": "يجيب"
     }
    },
    {
     "id": "a1d28p2",
     "title": "تعالى وجرب",
     "topic": "",
     "text": "Come here now. I like tea. I make dinner. Try this food. I use my phone. All is well. Why are you late? I will come. Sit here. Put it there.",
     "targets": [
      "come",
      "like",
      "make",
      "try",
      "use",
      "well",
      "why",
      "will",
      "here",
      "there"
     ],
     "ar": {
      "come": "يجي",
      "like": "يحب",
      "make": "يعمل",
      "try": "يجرب",
      "use": "يستخدم",
      "well": "كويس",
      "why": "ليه",
      "will": "هيعمل",
      "here": "هنا",
      "there": "هناك"
     }
    },
    {
     "id": "a1d28p3",
     "title": "سؤال وخلاص",
     "topic": "",
     "text": "This is very good. I come if you want. What is your name? When do you come? Where is my bag? Which book is new? Who is this man? How are you? Sit down now. I want tea.",
     "targets": [
      "very",
      "if",
      "what",
      "when",
      "where",
      "which",
      "who",
      "how",
      "down",
      "want"
     ],
     "ar": {
      "very": "جدا",
      "if": "لو",
      "what": "إيه",
      "when": "إمتى",
      "where": "فين",
      "which": "أنهي",
      "who": "مين",
      "how": "إزاي",
      "down": "تحت",
      "want": "عايز"
     }
    }
   ]
  }
 ],
 "A2": [
  {
   "n": 1,
   "label": "يوم 1",
   "note": "A2: القدرة والحياة اليومية",
   "passages": [
    {
     "id": "a2d1p1",
     "title": "قدرة وهدف",
     "topic": "",
     "text": "She has the ability to learn fast. I am able to help you today. My brother studies abroad. I accept your help. The accident was near my house. I want to achieve my goal. He can act very well. My grandfather is still active. Actually, I like this idea. One advantage of this job is the money.",
     "targets": [
      "ability",
      "able",
      "abroad",
      "accept",
      "accident",
      "achieve",
      "act",
      "active",
      "actually",
      "advantage"
     ],
     "ar": {
      "ability": "قدرة",
      "able": "قادر",
      "abroad": "بره البلد",
      "accept": "يقبل",
      "accident": "حادثة",
      "achieve": "يحقق",
      "act": "يمثل",
      "active": "نشيط",
      "actually": "في الحقيقة",
      "advantage": "ميزة"
     }
    },
    {
     "id": "a2d1p2",
     "title": "مغامرة وإعلان",
     "topic": "",
     "text": "Our adventure was long and hard. They advertise the shop on the radio. I saw an advertisement for a phone. Advertising is a big business. The weather can affect my day. We played against a strong team. Ah, now I understand. The airline lost my bag. My cat is still alive. My father does not allow me to go alone.",
     "targets": [
      "adventure",
      "advertise",
      "advertisement",
      "advertising",
      "affect",
      "against",
      "ah",
      "airline",
      "alive",
      "allow"
     ],
     "ar": {
      "adventure": "مغامرة",
      "advertise": "يعلن",
      "advertisement": "إعلان",
      "advertising": "دعاية",
      "affect": "يأثر على",
      "against": "ضد",
      "ah": "آه",
      "airline": "شركة طيران",
      "alive": "عايش",
      "allow": "يسمح"
     }
    },
    {
     "id": "a2d1p3",
     "title": "مدينة قديمة",
     "topic": "",
     "text": "I almost missed the bus. I do not like to be alone. Walk along this street. I have already eaten. This is an alternative plan. Although it is cold, I go out. She is the best among us. The amount is small. This is an ancient city. My ankle hurts today.",
     "targets": [
      "almost",
      "alone",
      "along",
      "already",
      "alternative",
      "although",
      "among",
      "amount",
      "ancient",
      "ankle"
     ],
     "ar": {
      "almost": "تقريبا",
      "alone": "لوحدي",
      "along": "على طول",
      "already": "خلاص",
      "alternative": "بديل",
      "although": "رغم إن",
      "among": "بين",
      "amount": "مقدار",
      "ancient": "قديم جدا",
      "ankle": "كاحل"
     }
    }
   ]
  },
  {
   "n": 2,
   "label": "يوم 2",
   "note": "A2: ناس وشغل ومجتمع",
   "passages": [
    {
     "id": "a2d2p1",
     "title": "شغل ومهندس",
     "topic": "",
     "text": "Anybody can come with us. Anyway, I am fine. I cannot find my phone anywhere. This app is useful. The sun will appear soon. Her appearance is nice. I apply for a new job. He is an architect. I study architecture. They argue about money.",
     "targets": [
      "anybody",
      "anyway",
      "anywhere",
      "app",
      "appear",
      "appearance",
      "apply",
      "architect",
      "architecture",
      "argue"
     ],
     "ar": {
      "anybody": "أي حد",
      "anyway": "على أي حال",
      "anywhere": "في أي مكان",
      "app": "تطبيق",
      "appear": "يظهر",
      "appearance": "شكل",
      "apply": "يقدم",
      "architect": "مهندس معماري",
      "architecture": "عمارة",
      "argue": "يتخانق"
     }
    },
    {
     "id": "a2d2p2",
     "title": "جيش ومساعد",
     "topic": "",
     "text": "We had a long argument. My uncle is in the army. I arrange the chairs. This arrangement is good. The baby is asleep. She is my assistant. He is a famous athlete. The dog did not attack me. I attend a big meeting. Please pay attention.",
     "targets": [
      "argument",
      "army",
      "arrange",
      "arrangement",
      "asleep",
      "assistant",
      "athlete",
      "attack",
      "attend",
      "attention"
     ],
     "ar": {
      "argument": "خناقة",
      "army": "جيش",
      "arrange": "يرتب",
      "arrangement": "ترتيب",
      "asleep": "نايم",
      "assistant": "مساعد",
      "athlete": "لاعب رياضي",
      "attack": "يهجم",
      "attend": "يحضر",
      "attention": "انتباه"
     }
    },
    {
     "id": "a2d2p3",
     "title": "حديقة وكتاب",
     "topic": "",
     "text": "This garden is very attractive. The audience was big. The audio is not clear. He is a famous author. Is this room available? The average price is low. I avoid the busy road. She won an award. The food was awful. I like this background.",
     "targets": [
      "attractive",
      "audience",
      "audio",
      "author",
      "available",
      "average",
      "avoid",
      "award",
      "awful",
      "background"
     ],
     "ar": {
      "attractive": "جذاب",
      "audience": "جمهور",
      "audio": "صوت",
      "author": "مؤلف",
      "available": "متاح",
      "average": "متوسط",
      "avoid": "يتجنب",
      "award": "جايزة",
      "awful": "وحش",
      "background": "خلفية"
     }
    }
   ]
  },
  {
   "n": 3,
   "label": "يوم 3",
   "note": "A2: رياضة وجسم وحاجات",
   "passages": [
    {
     "id": "a2d3p1",
     "title": "ماتش وسلوك",
     "topic": "",
     "text": "He played badly today. I watch baseball in summer. This film is based on a true story. We play basketball after school. I eat bean soup. A bear lives in the forest. I do not eat beef. The children behave well. My behaviour was wrong. This book does not belong to me.",
     "targets": [
      "badly",
      "baseball",
      "based",
      "basketball",
      "bean",
      "bear",
      "beef",
      "behave",
      "behaviour",
      "belong"
     ],
     "ar": {
      "badly": "وحش",
      "baseball": "بيسبول",
      "based": "مبني على",
      "basketball": "باسكت",
      "bean": "فاصوليا",
      "bear": "دب",
      "beef": "لحمة بقري",
      "behave": "يتصرف",
      "behaviour": "سلوك",
      "belong": "يخص"
     }
    },
    {
     "id": "a2d3p2",
     "title": "دم وريح",
     "topic": "",
     "text": "My belt is black. This job has a big benefit. The company makes a billion dollars. Put the paper in the bin. I study biology at school. Her birth was in June. I eat one biscuit with tea. I am a bit tired. My blood is red. The wind will blow today.",
     "targets": [
      "belt",
      "benefit",
      "billion",
      "bin",
      "biology",
      "birth",
      "biscuit",
      "bit",
      "blood",
      "blow"
     ],
     "ar": {
      "belt": "حزام",
      "benefit": "فايدة",
      "billion": "مليار",
      "bin": "سلة زبالة",
      "biology": "أحياء",
      "birth": "ميلاد",
      "biscuit": "بسكوت",
      "bit": "شوية",
      "blood": "دم",
      "blow": "يهب"
     }
    },
    {
     "id": "a2d3p3",
     "title": "كوبري ومخ",
     "topic": "",
     "text": "Look at the board, please. Boil the water for tea. My bone is strong. Can I borrow your pen? My boss is kind. Write your name at the bottom. This bowl is clean. The brain is a big part of the body. We walk over the bridge. The sun is bright today.",
     "targets": [
      "board",
      "boil",
      "bone",
      "borrow",
      "boss",
      "bottom",
      "bowl",
      "brain",
      "bridge",
      "bright"
     ],
     "ar": {
      "board": "لوح / سبورة",
      "boil": "يغلي",
      "bone": "عظمة",
      "borrow": "يستلف",
      "boss": "مدير",
      "bottom": "تحت خالص",
      "bowl": "سلطانية",
      "brain": "مخ",
      "bridge": "كوبري",
      "bright": "ساطع"
     }
    },
    {
     "id": "a2x1",
     "title": "كلمات متكررة",
     "topic": "",
     "text": "Do not worry about the exam. The traffic is worse today. It was the worst day of the week. Wow, this food is great. I have not finished yet.",
     "targets": [
      "worry",
      "worse",
      "worst",
      "wow",
      "yet"
     ],
     "ar": {
      "worry": "يقلق",
      "worse": "أسوأ",
      "worst": "الأسوأ",
      "wow": "يا سلام",
      "yet": "لسه"
     }
    }
   ]
  },
  {
   "n": 4,
   "label": "يوم 4",
   "note": "A2: أفكار وحاجات ومشاعر",
   "passages": [
    {
     "id": "a2d4p1",
     "title": "فكرة عبقرية",
     "topic": "",
     "text": "The idea is brilliant. My phone is broken. I brush my teeth. Do not burn the food. He is a rich businessman. Press this button. We camp near the sea. Camping is fun. I care about my family. Be careful with the hot water.",
     "targets": [
      "brilliant",
      "broken",
      "brush",
      "burn",
      "businessman",
      "button",
      "camp",
      "camping",
      "care",
      "careful"
     ],
     "ar": {
      "brilliant": "عبقري",
      "broken": "بايظ",
      "brush": "يفرشي",
      "burn": "يحرق",
      "businessman": "رجل أعمال",
      "button": "زرار",
      "camp": "يعسكر",
      "camping": "تخييم",
      "care": "يهتم",
      "careful": "حريص"
     }
    },
    {
     "id": "a2d4p2",
     "title": "سجادة وقلعة",
     "topic": "",
     "text": "Please drive carefully. The carpet is new. My son watches a cartoon. This case is heavy. I pay in cash. The castle is old. Catch the ball. The rain can cause problems. We celebrate today. She is a famous celebrity.",
     "targets": [
      "carefully",
      "carpet",
      "cartoon",
      "case",
      "cash",
      "castle",
      "catch",
      "cause",
      "celebrate",
      "celebrity"
     ],
     "ar": {
      "carefully": "بحذر",
      "carpet": "سجادة",
      "cartoon": "كارتون",
      "case": "شنطة / حالة",
      "cash": "كاش",
      "castle": "قلعة",
      "catch": "يلحق",
      "cause": "يسبب",
      "celebrate": "يحتفل",
      "celebrity": "مشهور"
     }
    },
    {
     "id": "a2d4p3",
     "title": "اختيار وشيف",
     "topic": "",
     "text": "I am certain about this. Certainly, I can help. This is a good chance. He has a strong character. I give money to charity. We chat every night. The chef is very good. I study chemistry. I eat one chip. Make your choice now.",
     "targets": [
      "certain",
      "certainly",
      "chance",
      "character",
      "charity",
      "chat",
      "chef",
      "chemistry",
      "chip",
      "choice"
     ],
     "ar": {
      "certain": "متأكد",
      "certainly": "بالتأكيد",
      "chance": "فرصة",
      "character": "شخصية",
      "charity": "جمعية خيرية",
      "chat": "يتكلم",
      "chef": "شيف",
      "chemistry": "كيمياء",
      "chip": "شيبسي",
      "choice": "اختيار"
     }
    }
   ]
  },
  {
   "n": 5,
   "label": "يوم 5",
   "note": "A2: مناخ ومجتمع وشغل",
   "passages": [
    {
     "id": "a2d5p1",
     "title": "كنيسة ومناخ",
     "topic": "",
     "text": "The church is near my house. He smokes a cigarette outside. Draw a circle here. I like classical music. The water is clear. He clearly understands. She is a clever girl. The climate is changing. The shop is closed today. Winter clothing is warm.",
     "targets": [
      "church",
      "cigarette",
      "circle",
      "classical",
      "clear",
      "clearly",
      "clever",
      "climate",
      "closed",
      "clothing"
     ],
     "ar": {
      "church": "كنيسة",
      "cigarette": "سيجارة",
      "circle": "دايرة",
      "classical": "كلاسيكي",
      "clear": "واضح / صافي",
      "clearly": "بوضوح",
      "clever": "شاطر",
      "climate": "مناخ",
      "closed": "مقفول",
      "clothing": "هدوم"
     }
    },
    {
     "id": "a2d5p2",
     "title": "كورة وشغل",
     "topic": "",
     "text": "There is one cloud in the sky. My coach is very kind. We live on the coast. I forgot my phone code. My colleague is helpful. I collect old books. Read this column. I like comedy films. This chair is comfortable. I read your comment.",
     "targets": [
      "cloud",
      "coach",
      "coast",
      "code",
      "colleague",
      "collect",
      "column",
      "comedy",
      "comfortable",
      "comment"
     ],
     "ar": {
      "cloud": "سحابة",
      "coach": "مدرب",
      "coast": "ساحل",
      "code": "كود",
      "colleague": "زميل",
      "collect": "يجمع",
      "column": "عمود",
      "comedy": "كوميديا",
      "comfortable": "مريح",
      "comment": "تعليق"
     }
    },
    {
     "id": "a2d5p3",
     "title": "مجتمع ومسابقة",
     "topic": "",
     "text": "We communicate every day. Our community is small. We compete in a match. The competition is hard. Do not complain about the food. I completely agree. My condition is good. The conference is in Cairo. Connect your phone. I am connected now.",
     "targets": [
      "communicate",
      "community",
      "compete",
      "competition",
      "complain",
      "completely",
      "condition",
      "conference",
      "connect",
      "connected"
     ],
     "ar": {
      "communicate": "يتواصل",
      "community": "مجتمع",
      "compete": "ينافس",
      "competition": "مسابقة",
      "complain": "يشتكي",
      "completely": "تماما",
      "condition": "حالة",
      "conference": "مؤتمر",
      "connect": "يوصل",
      "connected": "متوصل"
     }
    }
   ]
  },
  {
   "n": 6,
   "label": "يوم 6",
   "note": "A2: حاجات وبيت وأرقام",
   "passages": [
    {
     "id": "a2d6p1",
     "title": "فكرة وحساب",
     "topic": "",
     "text": "Please consider my idea. This box can contain tea. Read the word in context. Africa is a big continent. Continue your work. I control the car. The cooker is new. Make a copy of this page. The shop is on the corner. Answer correctly.",
     "targets": [
      "consider",
      "contain",
      "context",
      "continent",
      "continue",
      "control",
      "cooker",
      "copy",
      "corner",
      "correctly"
     ],
     "ar": {
      "consider": "يفكر في",
      "contain": "يحتوي",
      "context": "سياق",
      "continent": "قارة",
      "continue": "يكمل",
      "control": "يتحكم",
      "cooker": "بوتاجاز",
      "copy": "نسخة",
      "corner": "ناصية",
      "correctly": "بشكل صح"
     }
    },
    {
     "id": "a2d6p2",
     "title": "فلوس وجريمة",
     "topic": "",
     "text": "Count the books. I have a couple of pens. Cover the food. This idea is crazy. She is very creative. I pay with my credit card. Crime is a big problem. The police caught the criminal. Cross the street here. The crowd is big.",
     "targets": [
      "count",
      "couple",
      "cover",
      "crazy",
      "creative",
      "credit",
      "crime",
      "criminal",
      "cross",
      "crowd"
     ],
     "ar": {
      "count": "يعد",
      "couple": "اتنين",
      "cover": "يغطي",
      "crazy": "مجنون",
      "creative": "مبدع",
      "credit": "ائتمان",
      "crime": "جريمة",
      "criminal": "مجرم",
      "cross": "يعدي",
      "crowd": "زحمة ناس"
     }
    },
    {
     "id": "a2d6p3",
     "title": "بيت وداتا",
     "topic": "",
     "text": "The market is crowded today. The baby will cry. Put the cups in the cupboard. Her hair is curly. I cycle to work. My daily work is easy. The danger is small. The data is clear. The plant is dead. We made a good deal.",
     "targets": [
      "crowded",
      "cry",
      "cupboard",
      "curly",
      "cycle",
      "daily",
      "danger",
      "data",
      "dead",
      "deal"
     ],
     "ar": {
      "crowded": "زحمة",
      "cry": "يعيط",
      "cupboard": "دولاب",
      "curly": "مموج",
      "cycle": "يسوق عجلة",
      "daily": "يومي",
      "danger": "خطر",
      "data": "بيانات",
      "dead": "ميت",
      "deal": "اتفاق"
     }
    }
   ]
  },
  {
   "n": 7,
   "label": "يوم 7",
   "note": "A2: قرارات وعلم وحياة",
   "passages": [
    {
     "id": "a2d7p1",
     "title": "قرار ومهنة",
     "topic": "",
     "text": "His death was very sad. This is a hard decision. The water is deep. I will definitely come. My degree is in English. I go to the dentist today. This department is new. I depend on my family. The desert is hot. She is a designer.",
     "targets": [
      "death",
      "decision",
      "deep",
      "definitely",
      "degree",
      "dentist",
      "department",
      "depend",
      "desert",
      "designer"
     ],
     "ar": {
      "death": "موت",
      "decision": "قرار",
      "deep": "عميق",
      "definitely": "بالتأكيد",
      "degree": "شهادة جامعية",
      "dentist": "دكتور أسنان",
      "department": "قسم",
      "depend": "يعتمد على",
      "desert": "صحراء",
      "designer": "مصمم"
     }
    },
    {
     "id": "a2d7p2",
     "title": "حلواني ومخبر",
     "topic": "",
     "text": "I eat dessert after dinner. The fire can destroy the house. He reads detective stories. I want to develop my English. My phone is a useful device. I write in my diary. I think differently now. This is a digital camera. Ask the direct question. Which direction is the sea?",
     "targets": [
      "dessert",
      "destroy",
      "detective",
      "develop",
      "device",
      "diary",
      "differently",
      "digital",
      "direct",
      "direction"
     ],
     "ar": {
      "dessert": "حلواني",
      "destroy": "يدمر",
      "detective": "محقق",
      "develop": "يطور",
      "device": "جهاز",
      "diary": "مفكرة",
      "differently": "بشكل مختلف",
      "digital": "ديجيتال",
      "direct": "مباشر",
      "direction": "اتجاه"
     }
    },
    {
     "id": "a2d7p3",
     "title": "اكتشاف ومرض",
     "topic": "",
     "text": "The director is a kind man. I disagree with you. The sun will disappear soon. The storm was a disaster. I discover new words every day. This discovery is important. We had a long discussion. This disease is dangerous. The distance is short. My neighbour is divorced.",
     "targets": [
      "director",
      "disagree",
      "disappear",
      "disaster",
      "discover",
      "discovery",
      "discussion",
      "disease",
      "distance",
      "divorced"
     ],
     "ar": {
      "director": "مدير",
      "disagree": "يختلف",
      "disappear": "يختفي",
      "disaster": "كارثة",
      "discover": "يكتشف",
      "discovery": "اكتشاف",
      "discussion": "مناقشة",
      "disease": "مرض",
      "distance": "مسافة",
      "divorced": "متطلق"
     }
    }
   ]
  },
  {
   "n": 8,
   "label": "يوم 8",
   "note": "A2: شغل وتكنولوجيا وطبيعة",
   "passages": [
    {
     "id": "a2d8p1",
     "title": "مستند وحلم",
     "topic": "",
     "text": "Sign this document, please. I want a double room. Download the app now. I watch a drama series. Her drawing is beautiful. I had a strange dream. Driving is easy for me. Do not drop the glass. This drug is new. My shirt is dry.",
     "targets": [
      "document",
      "double",
      "download",
      "drama",
      "drawing",
      "dream",
      "driving",
      "drop",
      "drug",
      "dry"
     ],
     "ar": {
      "document": "مستند",
      "double": "دوبل",
      "download": "ينزل",
      "drama": "دراما",
      "drawing": "رسمة",
      "dream": "حلم",
      "driving": "سواقة",
      "drop": "يوقع",
      "drug": "دوا",
      "dry": "ناشف"
     }
    },
    {
     "id": "a2d8p2",
     "title": "كهربا وتعليم",
     "topic": "",
     "text": "I earn money every month. The earth is round. I can easily do it. Education is important. The effect was big. Either tea or coffee. I use an electric car. The electrical work is hard. We need electricity. I buy an electronic watch.",
     "targets": [
      "earn",
      "earth",
      "easily",
      "education",
      "effect",
      "either",
      "electric",
      "electrical",
      "electricity",
      "electronic"
     ],
     "ar": {
      "earn": "يكسب",
      "earth": "الأرض",
      "easily": "بسهولة",
      "education": "تعليم",
      "effect": "تأثير",
      "either": "يا إما",
      "electric": "كهربائي",
      "electrical": "كهربائي",
      "electricity": "كهربا",
      "electronic": "إلكتروني"
     }
    },
    {
     "id": "a2d8p3",
     "title": "مصنع ومهندس",
     "topic": "",
     "text": "The company will employ many people. He is a good employee. My employer is fair. The bottle is empty. I like the ending. I need more energy. The engine is new. She is an engineer. The building is enormous. Enter the room, please.",
     "targets": [
      "employ",
      "employee",
      "employer",
      "empty",
      "ending",
      "energy",
      "engine",
      "engineer",
      "enormous",
      "enter"
     ],
     "ar": {
      "employ": "يوظف",
      "employee": "موظف",
      "employer": "صاحب العمل",
      "empty": "فاضي",
      "ending": "نهاية",
      "energy": "طاقة",
      "engine": "موتور",
      "engineer": "مهندس",
      "enormous": "ضخم",
      "enter": "يدخل"
     }
    }
   ]
  },
  {
   "n": 9,
   "label": "يوم 9",
   "note": "A2: بيئة وعلم ورأي",
   "passages": [
    {
     "id": "a2d9p1",
     "title": "بيئة وخطأ",
     "topic": "",
     "text": "We must protect the environment. The equipment is expensive. There is an error in my answer. I like fruit, especially mangoes. I write an essay. This is my everyday work. I see phones everywhere. The evidence is clear. Give me the exact time. That is exactly right.",
     "targets": [
      "environment",
      "equipment",
      "error",
      "especially",
      "essay",
      "everyday",
      "everywhere",
      "evidence",
      "exact",
      "exactly"
     ],
     "ar": {
      "environment": "بيئة",
      "equipment": "أجهزة",
      "error": "خطأ",
      "especially": "خصوصا",
      "essay": "مقال",
      "everyday": "يومي",
      "everywhere": "في كل مكان",
      "evidence": "دليل",
      "exact": "مظبوط",
      "exactly": "بالظبط"
     }
    },
    {
     "id": "a2d9p2",
     "title": "تجربة وخبير",
     "topic": "",
     "text": "Your work is excellent. Everyone came except Ali. These animals do not exist now. I expect you at eight. I have good experience. We do an experiment today. He is an expert in his job. Your explanation is clear. I express my ideas. His expression is kind.",
     "targets": [
      "excellent",
      "except",
      "exist",
      "expect",
      "experience",
      "experiment",
      "expert",
      "explanation",
      "express",
      "expression"
     ],
     "ar": {
      "excellent": "ممتاز",
      "except": "ما عدا",
      "exist": "يوجد",
      "expect": "يتوقع",
      "experience": "خبرة",
      "experiment": "تجربة علمية",
      "expert": "خبير",
      "explanation": "شرح",
      "express": "يعبر عن",
      "expression": "تعبير"
     }
    },
    {
     "id": "a2d9p3",
     "title": "مصنع وموضة",
     "topic": "",
     "text": "The weather is extreme today. It is extremely hot. Money is one factor. My father works in a factory. I fail sometimes. The game is fair. I am a big fan of football. Farming is hard work. Fashion changes every year. I have no fear.",
     "targets": [
      "extreme",
      "extremely",
      "factor",
      "factory",
      "fail",
      "fair",
      "fan",
      "farming",
      "fashion",
      "fear"
     ],
     "ar": {
      "extreme": "متطرف",
      "extremely": "جدا",
      "factor": "عامل",
      "factory": "مصنع",
      "fail": "يفشل",
      "fair": "عادل",
      "fan": "مشجع",
      "farming": "زراعة",
      "fashion": "موضة",
      "fear": "خوف"
     }
    }
   ]
  },
  {
   "n": 10,
   "label": "يوم 10",
   "note": "A2: حاجات يومية ومكان",
   "passages": [
    {
     "id": "a2d10p1",
     "title": "موبايل وجبل",
     "topic": "",
     "text": "This phone has a new feature. I feed my cat every morning. She is a female doctor. I read fiction books. The field is green. Do not fight with your brother. The figure is small. I finally finished my work. My finger hurts. Firstly, read the question.",
     "targets": [
      "feature",
      "feed",
      "female",
      "fiction",
      "field",
      "fight",
      "figure",
      "finally",
      "finger",
      "firstly"
     ],
     "ar": {
      "feature": "خاصية",
      "feed": "يطعم",
      "female": "أنثى",
      "fiction": "خيال / روايات",
      "field": "أرض زراعية",
      "fight": "يتخانق",
      "figure": "رقم / شكل",
      "finally": "أخيرا",
      "finger": "صابع",
      "firstly": "أولا"
     }
    },
    {
     "id": "a2d10p2",
     "title": "صيد وسفر",
     "topic": "",
     "text": "Fishing is a quiet sport. These shoes fit me. Can you fix my phone? I had the flu last week. Flying is fast. Focus on your work. Read the following page. He is a foreign student. The forest is dark. I eat with a fork.",
     "targets": [
      "fishing",
      "fit",
      "fix",
      "flu",
      "flying",
      "focus",
      "following",
      "foreign",
      "forest",
      "fork"
     ],
     "ar": {
      "fishing": "صيد سمك",
      "fit": "على مقاسي",
      "fix": "يصلح",
      "flu": "إنفلونزا",
      "flying": "طيران",
      "focus": "يركز",
      "following": "اللي بعده",
      "foreign": "أجنبي",
      "forest": "غابة",
      "fork": "شوكة"
     }
    },
    {
     "id": "a2d10p3",
     "title": "تلاجة ومعرض",
     "topic": "",
     "text": "This letter is formal. Fortunately, I found my key. Go forward. The bread is fresh. The milk is in the fridge. A frog is in the garden. We buy new furniture. I need further help. The gallery is open. There is a gap in the wall.",
     "targets": [
      "formal",
      "fortunately",
      "forward",
      "fresh",
      "fridge",
      "frog",
      "furniture",
      "further",
      "gallery",
      "gap"
     ],
     "ar": {
      "formal": "رسمي",
      "fortunately": "لحسن الحظ",
      "forward": "لقدام",
      "fresh": "طازة",
      "fridge": "تلاجة",
      "frog": "ضفدع",
      "furniture": "أثاث",
      "further": "أكتر",
      "gallery": "معرض",
      "gap": "فتحة"
     }
    }
   ]
  },
  {
   "n": 11,
   "label": "يوم 11",
   "note": "A2: حكومة وناس وجسم",
   "passages": [
    {
     "id": "a2d11p1",
     "title": "بنزين وقانون",
     "topic": "",
     "text": "The car needs gas. Close the gate, please. This is a general rule. I buy a gift for my mother. My goal is to learn English. He prays to God. This ring is gold. He plays golf on Sunday. The government made a new law. The grass is green.",
     "targets": [
      "gas",
      "gate",
      "general",
      "gift",
      "goal",
      "god",
      "gold",
      "golf",
      "government",
      "grass"
     ],
     "ar": {
      "gas": "بنزين",
      "gate": "بوابة",
      "general": "عام",
      "gift": "هدية",
      "goal": "هدف",
      "god": "ربنا",
      "gold": "دهب",
      "golf": "جولف",
      "government": "حكومة",
      "grass": "نجيلة"
     }
    },
    {
     "id": "a2d11p2",
     "title": "ضيف ومدرب",
     "topic": "",
     "text": "I greet my neighbour every day. The ground is wet. The guest is here. He is our guide. The police officer has a gun. This guy is my friend. Reading is a good habit. The hall is big. She sings happily. I have a headache today.",
     "targets": [
      "greet",
      "ground",
      "guest",
      "guide",
      "gun",
      "guy",
      "habit",
      "hall",
      "happily",
      "headache"
     ],
     "ar": {
      "greet": "يسلم على",
      "ground": "أرض",
      "guest": "ضيف",
      "guide": "مرشد",
      "gun": "سلاح",
      "guy": "شخص",
      "habit": "عادة",
      "hall": "قاعة",
      "happily": "بسعادة",
      "headache": "صداع"
     }
    },
    {
     "id": "a2d11p3",
     "title": "قلب وجبل",
     "topic": "",
     "text": "My heart is strong. The heat is high today. This box is heavy. His height is 180 cm. You are very helpful. He is a hero. This book is hers. She did it herself. I hide my money. We hike in the mountains.",
     "targets": [
      "heart",
      "heat",
      "heavy",
      "height",
      "helpful",
      "hero",
      "hers",
      "herself",
      "hide",
      "hike"
     ],
     "ar": {
      "heart": "قلب",
      "heat": "حرارة",
      "heavy": "تخين",
      "height": "طول",
      "helpful": "متعاون",
      "hero": "بطل",
      "hers": "بتاعتها",
      "herself": "لوحدها",
      "hide": "يخبي",
      "hike": "يمشي طويل"
     }
    }
   ]
  },
  {
   "n": 12,
   "label": "يوم 12",
   "note": "A2: جسم وصناعة ووصف",
   "passages": [
    {
     "id": "a2d12p1",
     "title": "تلة وماتش",
     "topic": "",
     "text": "The house is on a hill. He did it himself. Do not hit the door. I play hockey in winter. Hold my hand. There is a hole in my shirt. The building is huge. A human can think. My leg can hurt. This is an ideal place.",
     "targets": [
      "hill",
      "himself",
      "hit",
      "hockey",
      "hold",
      "hole",
      "huge",
      "human",
      "hurt",
      "ideal"
     ],
     "ar": {
      "hill": "تلة",
      "himself": "هو بنفسه",
      "hit": "يضرب",
      "hockey": "هوكي",
      "hold": "يمسك",
      "hole": "خرم",
      "huge": "ضخم",
      "human": "إنسان",
      "hurt": "يوجع",
      "ideal": "مثالي"
     }
    },
    {
     "id": "a2d12p2",
     "title": "صورة وسعر",
     "topic": "",
     "text": "I can identify the word. My brother is ill today. His illness is not dangerous. This image is clear. Come immediately. It is impossible to finish today. Breakfast is included. Ten people came, including Ali. The price will increase. The view is incredible.",
     "targets": [
      "identify",
      "ill",
      "illness",
      "image",
      "immediately",
      "impossible",
      "included",
      "including",
      "increase",
      "incredible"
     ],
     "ar": {
      "identify": "يتعرف على",
      "ill": "عيان",
      "illness": "مرض",
      "image": "صورة",
      "immediately": "فورا",
      "impossible": "مستحيل",
      "included": "مشمل",
      "including": "من ضمنهم",
      "increase": "يزيد",
      "incredible": "مذهل"
     }
    },
    {
     "id": "a2d12p3",
     "title": "شغل وحشرة",
     "topic": "",
     "text": "She is an independent woman. Every individual is different. The industry is growing. This letter is informal. My injury is small. An insect is on the wall. Come inside. I drink tea instead of coffee. Read the instruction. My instructor is kind.",
     "targets": [
      "independent",
      "individual",
      "industry",
      "informal",
      "injury",
      "insect",
      "inside",
      "instead",
      "instruction",
      "instructor"
     ],
     "ar": {
      "independent": "مستقل",
      "individual": "فرد",
      "industry": "صناعة",
      "informal": "غير رسمي",
      "injury": "إصابة",
      "insect": "حشرة",
      "inside": "جوه",
      "instead": "بدل",
      "instruction": "تعليمات",
      "instructor": "مدرب"
     }
    },
    {
     "id": "a2x2",
     "title": "تعبيرات شائعة 1",
     "topic": "",
     "text": "This pen is yours. The temperature is zero today. According to the map, the bank is near here. Are you all right? Yes, I am all right. I do not play that game any more.",
     "targets": [
      "yours",
      "zero",
      "according to",
      "all right",
      "any more"
     ],
     "ar": {
      "yours": "بتاعك",
      "zero": "صفر",
      "according to": "على حسب / وفقًا لـ",
      "all right": "تمام / كويس",
      "any more": "مش تاني / بعد كده"
     }
    }
   ]
  },
  {
   "n": 13,
   "label": "يوم 13",
   "note": "A2: اختراع وأخبار وحاجات",
   "passages": [
    {
     "id": "a2d13p1",
     "title": "اختراع ودعوة",
     "topic": "",
     "text": "I play one instrument: the guitar. She is an intelligent student. This is an international company. Write a short introduction. I want to invent a new app. The wheel was a big invention. I got an invitation. I invite my friends. This job can involve travel. Buy one item only.",
     "targets": [
      "instrument",
      "intelligent",
      "international",
      "introduction",
      "invent",
      "invention",
      "invitation",
      "invite",
      "involve",
      "item"
     ],
     "ar": {
      "instrument": "آلة موسيقية",
      "intelligent": "ذكي",
      "international": "دولي",
      "introduction": "مقدمة",
      "invent": "يخترع",
      "invention": "اختراع",
      "invitation": "دعوة",
      "invite": "يدعو",
      "involve": "يشمل",
      "item": "صنف"
     }
    },
    {
     "id": "a2d13p2",
     "title": "نكتة وملك",
     "topic": "",
     "text": "The door closed by itself. I like jam on bread. He listens to jazz. She sells jewellery. He told a funny joke. He is a journalist. The cat can jump high. The kid is happy. Do not kill the insects. The king lives in a castle.",
     "targets": [
      "itself",
      "jam",
      "jazz",
      "jewellery",
      "joke",
      "journalist",
      "jump",
      "kid",
      "kill",
      "king"
     ],
     "ar": {
      "itself": "لوحده",
      "jam": "مربى",
      "jazz": "جاز",
      "jewellery": "مجوهرات",
      "joke": "نكتة",
      "journalist": "صحفي",
      "jump": "ينط",
      "kid": "طفل",
      "kill": "يقتل",
      "king": "ملك"
     }
    },
    {
     "id": "a2d13p3",
     "title": "مطبخ ومختبر",
     "topic": "",
     "text": "My knee hurts after football. Cut the bread with a knife. Knock on the door. Knowledge is power. We work in a lab. The lady is kind. We swim in the lake. Turn on the lamp. My laptop is new. I hear laughter.",
     "targets": [
      "knee",
      "knife",
      "knock",
      "knowledge",
      "lab",
      "lady",
      "lake",
      "lamp",
      "laptop",
      "laughter"
     ],
     "ar": {
      "knee": "ركبة",
      "knife": "سكينة",
      "knock": "يخبط",
      "knowledge": "معرفة",
      "lab": "معمل",
      "lady": "سيدة",
      "lake": "بحيرة",
      "lamp": "لمبة",
      "laptop": "لابتوب",
      "laughter": "ضحك"
     }
    }
   ]
  },
  {
   "n": 14,
   "label": "يوم 14",
   "note": "A2: قانون وشغل وحياة",
   "passages": [
    {
     "id": "a2d14p1",
     "title": "قانون ومحامي",
     "topic": "",
     "text": "The law is the same for all. My cousin is a lawyer. He is lazy in the morning. This road will lead to the sea. She is a good leader. Learning takes time. I eat at least one apple a day. The lecture is long. I drink lemon tea. Can you lend me a pen?",
     "targets": [
      "law",
      "lawyer",
      "lazy",
      "lead",
      "leader",
      "learning",
      "least",
      "lecture",
      "lemon",
      "lend"
     ],
     "ar": {
      "law": "قانون",
      "lawyer": "محامي",
      "lazy": "كسول",
      "lead": "يوصل",
      "leader": "قائد",
      "learning": "تعلم",
      "least": "أقل حاجة",
      "lecture": "محاضرة",
      "lemon": "ليمون",
      "lend": "يسلف"
     }
    },
    {
     "id": "a2d14p2",
     "title": "مستوى وطريق",
     "topic": "",
     "text": "I sleep less in summer. My level is A2. A healthy lifestyle is important. Can you lift this box? It will likely rain. Send me the link. He is a good listener. Lock the door. The lorry is big. I lost my key.",
     "targets": [
      "less",
      "level",
      "lifestyle",
      "lift",
      "likely",
      "link",
      "listener",
      "lock",
      "lorry",
      "lost"
     ],
     "ar": {
      "less": "أقل",
      "level": "مستوى",
      "lifestyle": "نمط حياة",
      "lift": "يرفع",
      "likely": "محتمل",
      "link": "لينك",
      "listener": "سامع",
      "lock": "يقفل",
      "lorry": "تريلا",
      "lost": "ضايع"
     }
    },
    {
     "id": "a2d14p3",
     "title": "حظ ويوم حلو",
     "topic": "",
     "text": "The music is loud. Please do not talk loudly. What a lovely day. The price is low. Good luck with your exam. You are lucky today. I read my mail every morning. This is a major problem. My brother is male. I can manage alone.",
     "targets": [
      "loud",
      "loudly",
      "lovely",
      "low",
      "luck",
      "lucky",
      "mail",
      "major",
      "male",
      "manage"
     ],
     "ar": {
      "loud": "عالي",
      "loudly": "بصوت عالي",
      "lovely": "جميل",
      "low": "واطي",
      "luck": "حظ",
      "lucky": "محظوظ",
      "mail": "بريد",
      "major": "كبير",
      "male": "ذكر",
      "manage": "يتدبر"
     }
    }
   ]
  },
  {
   "n": 15,
   "label": "يوم 15",
   "note": "A2: طب وذكريات وحاجات",
   "passages": [
    {
     "id": "a2d15p1",
     "title": "دوا ومادة",
     "topic": "",
     "text": "The manager is in a meeting. He speaks in a kind manner. Put a mark on the paper. They will marry in June. This material is soft. I study mathematics. Maths is easy for me. This is a small matter. The media wrote about it. He needs medical help.",
     "targets": [
      "manager",
      "manner",
      "mark",
      "marry",
      "material",
      "mathematics",
      "maths",
      "matter",
      "media",
      "medical"
     ],
     "ar": {
      "manager": "مدير",
      "manner": "طريقة",
      "mark": "علامة",
      "marry": "يتجوز",
      "material": "خامة",
      "mathematics": "رياضيات",
      "maths": "رياضيات",
      "matter": "موضوع",
      "media": "إعلام",
      "medical": "طبي"
     }
    },
    {
     "id": "a2d15p2",
     "title": "دوا وذاكرة",
     "topic": "",
     "text": "Take this medicine twice a day. My memory is good. Do not mention my name. This box is made of metal. This method works well. Sit in the middle. It might rain today. I do not mind the noise. This pen is mine. Look in the mirror.",
     "targets": [
      "medicine",
      "memory",
      "mention",
      "metal",
      "method",
      "middle",
      "might",
      "mind",
      "mine",
      "mirror"
     ],
     "ar": {
      "medicine": "دوا",
      "memory": "ذاكرة",
      "mention": "يذكر",
      "metal": "معدن",
      "method": "طريقة",
      "middle": "النص",
      "might": "يمكن",
      "mind": "يهتم",
      "mine": "بتاعي",
      "mirror": "مراية"
     }
    },
    {
     "id": "a2d15p3",
     "title": "قمر وموبايل",
     "topic": "",
     "text": "My phone is missing. Use your mobile to call me. A monkey is in the tree. The moon is bright tonight. I mostly eat at home. He rides a motorcycle. The movement was slow. I play a musical instrument. He is a musician. I did it myself.",
     "targets": [
      "missing",
      "mobile",
      "monkey",
      "moon",
      "mostly",
      "motorcycle",
      "movement",
      "musical",
      "musician",
      "myself"
     ],
     "ar": {
      "missing": "ضايع",
      "mobile": "موبايل",
      "monkey": "قرد",
      "moon": "قمر",
      "mostly": "أغلب الوقت",
      "motorcycle": "موتوسيكل",
      "movement": "حركة",
      "musical": "موسيقي",
      "musician": "موسيقار",
      "myself": "أنا بنفسي"
     }
    }
   ]
  },
  {
   "n": 16,
   "label": "يوم 16",
   "note": "A2: طبيعة وشبكة وحياة",
   "passages": [
    {
     "id": "a2d16p1",
     "title": "شارع ضيق",
     "topic": "",
     "text": "The street is narrow. This is a national holiday. I love nature. I am nearly ready. Sleep is necessary. My neck hurts. Neither answer is right. I am nervous before the test. The network is slow. The noise is loud.",
     "targets": [
      "narrow",
      "national",
      "nature",
      "nearly",
      "necessary",
      "neck",
      "neither",
      "nervous",
      "network",
      "noise"
     ],
     "ar": {
      "narrow": "ضيق",
      "national": "وطني",
      "nature": "طبيعة",
      "nearly": "تقريبا",
      "necessary": "ضروري",
      "neck": "رقبة",
      "neither": "ولا واحد",
      "nervous": "متوتر",
      "network": "شبكة",
      "noise": "دوشة"
     }
    },
    {
     "id": "a2d16p2",
     "title": "رواية ومحيط",
     "topic": "",
     "text": "Noisy children need quiet. None of my friends came. This is a normal day. I normally walk to work. Did you notice the new shop? I read a novel last month. I looked nowhere for it. I eat a nut every day. The ocean is big. Can I offer you tea?",
     "targets": [
      "noisy",
      "none",
      "normal",
      "normally",
      "notice",
      "novel",
      "nowhere",
      "nut",
      "ocean",
      "offer"
     ],
     "ar": {
      "noisy": "دوشة",
      "none": "ولا واحد",
      "normal": "عادي",
      "normally": "عادة",
      "notice": "يلاحظ",
      "novel": "رواية",
      "nowhere": "ولا مكان",
      "nut": "مكسرات",
      "ocean": "محيط",
      "offer": "يعرض"
     }
    },
    {
     "id": "a2d16p3",
     "title": "فرصة وتنظيم",
     "topic": "",
     "text": "The officer is at the door. I put oil in the food. Put the book onto the table. This is a big opportunity. You have one option only. This is an ordinary day. The organization is new. We organize a party. This is the original photo. We did it ourselves.",
     "targets": [
      "officer",
      "oil",
      "onto",
      "opportunity",
      "option",
      "ordinary",
      "organization",
      "organize",
      "original",
      "ourselves"
     ],
     "ar": {
      "officer": "ظابط",
      "oil": "زيت",
      "onto": "على",
      "opportunity": "فرصة",
      "option": "اختيار",
      "ordinary": "عادي",
      "organization": "منظمة",
      "organize": "ينظم",
      "original": "أصلي",
      "ourselves": "إحنا بنفسنا"
     }
    }
   ]
  },
  {
   "n": 17,
   "label": "يوم 17",
   "note": "A2: بيت وسفر وعلم",
   "passages": [
    {
     "id": "a2d17p1",
     "title": "فرن ومطعم",
     "topic": "",
     "text": "The oven is hot. The owner of the shop is kind. Pack your clothes now. I have a pain in my back. He is a famous painter. The palace is old. My pants are new. Parking is hard here. This particular book is good. Can you pass the salt?",
     "targets": [
      "oven",
      "owner",
      "pack",
      "pain",
      "painter",
      "palace",
      "pants",
      "parking",
      "particular",
      "pass"
     ],
     "ar": {
      "oven": "فرن",
      "owner": "صاحب",
      "pack": "يحزم",
      "pain": "وجع",
      "painter": "رسام",
      "palace": "قصر",
      "pants": "بنطلون",
      "parking": "ركن عربيات",
      "particular": "معين",
      "pass": "يمرر"
     }
    },
    {
     "id": "a2d17p2",
     "title": "مريض وشخصية",
     "topic": "",
     "text": "The passenger is waiting. My doctor is patient with me. I like this pattern. We want peace. I have one penny. It costs five pounds per day. I perform on stage. Perhaps he is late. I need permission to go. Her personality is kind.",
     "targets": [
      "passenger",
      "patient",
      "pattern",
      "peace",
      "penny",
      "per",
      "perform",
      "perhaps",
      "permission",
      "personality"
     ],
     "ar": {
      "passenger": "راكب",
      "patient": "صبور",
      "pattern": "نقشة",
      "peace": "سلام",
      "penny": "قرش",
      "per": "كل",
      "perform": "يؤدي",
      "perhaps": "ربما",
      "permission": "إذن",
      "personality": "شخصية"
     }
    },
    {
     "id": "a2d17p3",
     "title": "كوكب ومحطة",
     "topic": "",
     "text": "My pet is a cat. The car needs petrol. Physical work is hard. I study physics. Pick a colour. The pilot is in the plane. The planet is far. This bag is plastic. Put the food on the plate. The train is at platform three.",
     "targets": [
      "pet",
      "petrol",
      "physical",
      "physics",
      "pick",
      "pilot",
      "planet",
      "plastic",
      "plate",
      "platform"
     ],
     "ar": {
      "pet": "حيوان بيتي",
      "petrol": "بنزين",
      "physical": "جسدي",
      "physics": "فيزياء",
      "pick": "يختار",
      "pilot": "طيار",
      "planet": "كوكب",
      "plastic": "بلاستيك",
      "plate": "طبق",
      "platform": "رصيف"
     }
    }
   ]
  },
  {
   "n": 18,
   "label": "يوم 18",
   "note": "A2: مجتمع وعلم وشغل",
   "passages": [
    {
     "id": "a2d18p1",
     "title": "تلوث وسكان",
     "topic": "",
     "text": "I am pleased with my work. My key is in my pocket. She is very polite. Pollution is a big problem. I like pop music. The population is growing. Sit in this position. This is my possession. There is a possibility of rain. The poster is on the wall.",
     "targets": [
      "pleased",
      "pocket",
      "polite",
      "pollution",
      "pop",
      "population",
      "position",
      "possession",
      "possibility",
      "poster"
     ],
     "ar": {
      "pleased": "مبسوط",
      "pocket": "جيب",
      "polite": "مؤدب",
      "pollution": "تلوث",
      "pop": "بوب",
      "population": "سكان",
      "position": "مكان",
      "possession": "ممتلكات",
      "possibility": "احتمال",
      "poster": "بوستر"
     }
    },
    {
     "id": "a2d18p2",
     "title": "كهربا ورئيس",
     "topic": "",
     "text": "Solar power is clean. I cannot predict the future. The president spoke on TV. This can prevent illness. Print this page. The printer is broken. He was in prison for a year. She won first prize. This process is slow. This factory can produce cars.",
     "targets": [
      "power",
      "predict",
      "president",
      "prevent",
      "print",
      "printer",
      "prison",
      "prize",
      "process",
      "produce"
     ],
     "ar": {
      "power": "طاقة",
      "predict": "يتوقع",
      "president": "رئيس",
      "prevent": "يمنع",
      "print": "يطبع",
      "printer": "طابعة",
      "prison": "سجن",
      "prize": "جايزة",
      "process": "عملية",
      "produce": "ينتج"
     }
    },
    {
     "id": "a2d18p3",
     "title": "احتراف ووعد",
     "topic": "",
     "text": "He is a professional player. My professor is kind. Write your profile. This program is useful. I see progress in my English. I promise to help you. How do you pronounce this word? We must protect the animals. They provide free water. We met in a pub.",
     "targets": [
      "professional",
      "professor",
      "profile",
      "program",
      "progress",
      "promise",
      "pronounce",
      "protect",
      "provide",
      "pub"
     ],
     "ar": {
      "professional": "محترف",
      "professor": "أستاذ",
      "profile": "بروفايل",
      "program": "برنامج",
      "progress": "تقدم",
      "promise": "يوعد",
      "pronounce": "ينطق",
      "protect": "يحمي",
      "provide": "يوفر",
      "pub": "بار"
     }
    }
   ]
  },
  {
   "n": 19,
   "label": "يوم 19",
   "note": "A2: مجتمع وعلم وبيت",
   "passages": [
    {
     "id": "a2d19p1",
     "title": "حديقة عامة",
     "topic": "",
     "text": "This is a public park. They publish the news every day. Pull the door, please. What is the purpose of this? Push the table. The quality is good. We need a big quantity. The queen lives in the palace. He speaks quietly. I run in a race.",
     "targets": [
      "public",
      "publish",
      "pull",
      "purpose",
      "push",
      "quality",
      "quantity",
      "queen",
      "quietly",
      "race"
     ],
     "ar": {
      "public": "عام",
      "publish": "ينشر",
      "pull": "يسحب",
      "purpose": "هدف",
      "push": "يزق",
      "quality": "جودة",
      "quantity": "كمية",
      "queen": "ملكة",
      "quietly": "بهدوء",
      "race": "سباق"
     }
    },
    {
     "id": "a2d19p2",
     "title": "سكة حديد وسعر",
     "topic": "",
     "text": "The railway is long. Raise your hand. The rate is high. I would rather stay home. I can reach the top. He did not react. I realize my mistake now. Did you receive my letter? This is a recent photo. I recently moved here.",
     "targets": [
      "railway",
      "raise",
      "rate",
      "rather",
      "reach",
      "react",
      "realize",
      "receive",
      "recent",
      "recently"
     ],
     "ar": {
      "railway": "سكة حديد",
      "raise": "يرفع",
      "rate": "سعر / معدل",
      "rather": "يفضل",
      "reach": "يوصل لـ",
      "react": "يرد على",
      "realize": "يدرك",
      "receive": "يستقبل",
      "recent": "حديث",
      "recently": "حديثا"
     }
    },
    {
     "id": "a2d19p3",
     "title": "وصفة وتسجيل",
     "topic": "",
     "text": "The reception is on the first floor. This recipe is easy. I recognize your face. I recommend this book. I record the class. This recording is clear. We recycle paper. We must reduce the price. I refer to your email. I refuse to go.",
     "targets": [
      "reception",
      "recipe",
      "recognize",
      "recommend",
      "record",
      "recording",
      "recycle",
      "reduce",
      "refer",
      "refuse"
     ],
     "ar": {
      "reception": "استقبال",
      "recipe": "وصفة",
      "recognize": "يتعرف على",
      "recommend": "يرشح",
      "record": "يسجل",
      "recording": "تسجيل",
      "recycle": "يعيد تدوير",
      "reduce": "يقلل",
      "refer": "يشير",
      "refuse": "يرفض"
     }
    }
   ]
  },
  {
   "n": 20,
   "label": "يوم 20",
   "note": "A2: بحث وسفر وبيت",
   "passages": [
    {
     "id": "a2d20p1",
     "title": "بحث وجيران",
     "topic": "",
     "text": "This region is quiet. I do regular exercise. Our relationship is good. Remove your shoes. I can repair the door. I replace the old lamp. Please reply to my email. He is a reporter. I made a request. My research is about food.",
     "targets": [
      "region",
      "regular",
      "relationship",
      "remove",
      "repair",
      "replace",
      "reply",
      "reporter",
      "request",
      "research"
     ],
     "ar": {
      "region": "منطقة",
      "regular": "منتظم",
      "relationship": "علاقة",
      "remove": "يشيل",
      "repair": "يصلح",
      "replace": "يبدل",
      "reply": "يرد",
      "reporter": "مراسل",
      "request": "طلب",
      "research": "بحث"
     }
    },
    {
     "id": "a2d20p2",
     "title": "بحث وشمس",
     "topic": "",
     "text": "She is a researcher. Please respond today. I got no response. I need rest. Read the review. My ring is gold. The sun will rise soon. This rock is heavy. My role is small. The roof is old.",
     "targets": [
      "researcher",
      "respond",
      "response",
      "rest",
      "review",
      "ring",
      "rise",
      "rock",
      "role",
      "roof"
     ],
     "ar": {
      "researcher": "باحث",
      "respond": "يرد",
      "response": "رد",
      "rest": "راحة",
      "review": "مراجعة",
      "ring": "خاتم",
      "rise": "يطلع",
      "rock": "صخرة",
      "role": "دور",
      "roof": "سطح"
     }
    },
    {
     "id": "a2d20p3",
     "title": "طريق وقارب",
     "topic": "",
     "text": "The table is round. This route is short. Put the rubbish in the bin. He is rude to people. He is a fast runner. Running is good for you. Sadly, he left. This street is safe. We sail on Sunday. Sailing is fun.",
     "targets": [
      "round",
      "route",
      "rubbish",
      "rude",
      "runner",
      "running",
      "sadly",
      "safe",
      "sail",
      "sailing"
     ],
     "ar": {
      "round": "مدور",
      "route": "طريق",
      "rubbish": "زبالة",
      "rude": "قليل الأدب",
      "runner": "عداء",
      "running": "جري",
      "sadly": "للأسف",
      "safe": "أمان",
      "sail": "يبحر",
      "sailing": "إبحار"
     }
    }
   ]
  },
  {
   "n": 21,
   "label": "يوم 21",
   "note": "A2: شغل ومطعم وحاجات",
   "passages": [
    {
     "id": "a2d21p1",
     "title": "مرتب وفيلم",
     "topic": "",
     "text": "My salary is good. The shop has a sale today. I put sauce on the food. I save money every month. I am scared of dogs. The film is scary. This scene is long. My schedule is full. The score is two one. Look at the screen.",
     "targets": [
      "salary",
      "sale",
      "sauce",
      "save",
      "scared",
      "scary",
      "scene",
      "schedule",
      "score",
      "screen"
     ],
     "ar": {
      "salary": "مرتب",
      "sale": "تخفيضات",
      "sauce": "صوص",
      "save": "يوفر",
      "scared": "خايف",
      "scary": "مرعب",
      "scene": "مشهد",
      "schedule": "جدول",
      "score": "نتيجة",
      "screen": "شاشة"
     }
    },
    {
     "id": "a2d21p2",
     "title": "بحث وموسم",
     "topic": "",
     "text": "I search for my keys. Summer is my favourite season. Sit on this seat. Secondly, wash your hands. This is a secret. My secretary is helpful. You seem tired. I have a sense of danger. Cut the paper into separate parts. I watch a series.",
     "targets": [
      "search",
      "season",
      "seat",
      "secondly",
      "secret",
      "secretary",
      "seem",
      "sense",
      "separate",
      "series"
     ],
     "ar": {
      "search": "يبحث",
      "season": "موسم",
      "seat": "كرسي",
      "secondly": "ثانيا",
      "secret": "سر",
      "secretary": "سكرتير",
      "seem": "يبان",
      "sense": "إحساس",
      "separate": "منفصل",
      "series": "مسلسل"
     }
    },
    {
     "id": "a2d21p3",
     "title": "خدمة وقارب",
     "topic": "",
     "text": "This is a serious problem. I serve food at the restaurant. The service is good. I have several books. Shake the bottle. Shall we go now? The shape is round. Write on this sheet. The ship is big. My shoulder hurts.",
     "targets": [
      "serious",
      "serve",
      "service",
      "several",
      "shake",
      "shall",
      "shape",
      "sheet",
      "ship",
      "shoulder"
     ],
     "ar": {
      "serious": "خطير",
      "serve": "يقدم",
      "service": "خدمة",
      "several": "عدة",
      "shake": "يرج",
      "shall": "هل / هي",
      "shape": "شكل",
      "sheet": "ورقة",
      "ship": "سفينة",
      "shoulder": "كتف"
     }
    },
    {
     "id": "a2x3",
     "title": "تعبيرات شائعة 2",
     "topic": "",
     "text": "I drink tea instead of coffee. Twenty per cent of the class was absent. I used to walk to school every day.",
     "targets": [
      "instead of",
      "per cent",
      "used to"
     ],
     "ar": {
      "instead of": "بدل من",
      "per cent": "في المية",
      "used to": "كان بيعمل (في الماضي)"
     }
    }
   ]
  },
  {
   "n": 22,
   "label": "يوم 22",
   "note": "A2: مجتمع ورياضة وحاجات",
   "passages": [
    {
     "id": "a2d22p1",
     "title": "مكتبة وسؤال",
     "topic": "",
     "text": "Do not shout in the library. Shut the window, please. Sit on this side. This sign means stop. My ring is silver. This is a simple question. I have lived here since 2020. Her singing is beautiful. I want a single room. Yes, sir.",
     "targets": [
      "shout",
      "shut",
      "side",
      "sign",
      "silver",
      "simple",
      "since",
      "singing",
      "single",
      "sir"
     ],
     "ar": {
      "shout": "يزعق",
      "shut": "يقفل",
      "side": "جنب",
      "sign": "علامة",
      "silver": "فضة",
      "simple": "بسيط",
      "since": "من",
      "singing": "غنا",
      "single": "فردي",
      "sir": "يا سيد"
     }
    },
    {
     "id": "a2d22p2",
     "title": "سماء وتلج",
     "topic": "",
     "text": "This site is useful. What is your size? I ski in winter. Skiing is fun. My skin is dry. The sky is blue. Please speak slowly. My smartphone is new. I can smell the food. She has a nice smile.",
     "targets": [
      "site",
      "size",
      "ski",
      "skiing",
      "skin",
      "sky",
      "slowly",
      "smartphone",
      "smell",
      "smile"
     ],
     "ar": {
      "site": "موقع",
      "size": "مقاس",
      "ski": "يتزحلق على التلج",
      "skiing": "تزحلق",
      "skin": "جلد",
      "sky": "سما",
      "slowly": "بالراحة",
      "smartphone": "موبايل ذكي",
      "smell": "ريحة",
      "smile": "ابتسامة"
     }
    },
    {
     "id": "a2d22p3",
     "title": "صابون وكورة",
     "topic": "",
     "text": "Do not smoke here. Smoking is bad for you. Wash with soap. I play soccer on Friday. Social media is popular. Our society is changing. My sock is wet. The bed is soft. He is a soldier. This is a good solution.",
     "targets": [
      "smoke",
      "smoking",
      "soap",
      "soccer",
      "social",
      "society",
      "sock",
      "soft",
      "soldier",
      "solution"
     ],
     "ar": {
      "smoke": "يدخن",
      "smoking": "تدخين",
      "soap": "صابون",
      "soccer": "كورة قدم",
      "social": "اجتماعي",
      "society": "مجتمع",
      "sock": "شراب",
      "soft": "طري",
      "soldier": "عسكري",
      "solution": "حل"
     }
    }
   ]
  },
  {
   "n": 23,
   "label": "يوم 23",
   "note": "A2: مشاكل وشغل ومكان",
   "passages": [
    {
     "id": "a2d23p1",
     "title": "مشكلة وسرعة",
     "topic": "",
     "text": "I can solve this problem. I left my key somewhere. What sort of music do you like? This is the source of the river. The speaker is loud. Give me a specific example. His speech was short. The speed is high. A spider is on the wall. I eat soup with a spoon.",
     "targets": [
      "solve",
      "somewhere",
      "sort",
      "source",
      "speaker",
      "specific",
      "speech",
      "speed",
      "spider",
      "spoon"
     ],
     "ar": {
      "solve": "يحل",
      "somewhere": "في مكان",
      "sort": "نوع",
      "source": "مصدر",
      "speaker": "سماعة",
      "specific": "معين",
      "speech": "كلمة / خطاب",
      "speed": "سرعة",
      "spider": "عنكبوت",
      "spoon": "معلقة"
     }
    },
    {
     "id": "a2d23p2",
     "title": "ميدان ومحل",
     "topic": "",
     "text": "The square is big. She sings on stage. Go up the stair. I need a stamp for the letter. My state is good. Do not steal. Take one step back. My stomach hurts. This stone is heavy. The store is open.",
     "targets": [
      "square",
      "stage",
      "stair",
      "stamp",
      "state",
      "steal",
      "step",
      "stomach",
      "stone",
      "store"
     ],
     "ar": {
      "square": "ميدان",
      "stage": "مسرح",
      "stair": "سلم",
      "stamp": "طابع",
      "state": "حالة",
      "steal": "يسرق",
      "step": "خطوة",
      "stomach": "معدة",
      "stone": "حجر",
      "store": "متجر"
     }
    },
    {
     "id": "a2d23p3",
     "title": "عاصفة ونجاح",
     "topic": "",
     "text": "A storm is coming. Go straight. This is a strange story. We need a new strategy. I have a lot of stress. The structure is strong. That was a stupid idea. You can succeed if you work. She is a successful doctor. Do not say such words.",
     "targets": [
      "storm",
      "straight",
      "strange",
      "strategy",
      "stress",
      "structure",
      "stupid",
      "succeed",
      "successful",
      "such"
     ],
     "ar": {
      "storm": "عاصفة",
      "straight": "على طول",
      "strange": "غريب",
      "strategy": "استراتيجية",
      "stress": "ضغط",
      "structure": "مبنى / تركيب",
      "stupid": "غبي",
      "succeed": "ينجح",
      "successful": "ناجح",
      "such": "زي كده"
     }
    }
   ]
  },
  {
   "n": 24,
   "label": "يوم 24",
   "note": "A2: مفاجأة وتكنولوجيا",
   "passages": [
    {
     "id": "a2d24p1",
     "title": "مفاجأة واستبيان",
     "topic": "",
     "text": "Suddenly, it started to rain. I suggest this book. That is a good suggestion. This suit is new. I support my team. I suppose he is late. What a nice surprise! I am surprised. The news is surprising. We did a survey.",
     "targets": [
      "suddenly",
      "suggest",
      "suggestion",
      "suit",
      "support",
      "suppose",
      "surprise",
      "surprised",
      "surprising",
      "survey"
     ],
     "ar": {
      "suddenly": "فجأة",
      "suggest": "يرشح",
      "suggestion": "اقتراح",
      "suit": "بدلة",
      "support": "يدعم",
      "suppose": "يفترض",
      "surprise": "مفاجأة",
      "surprised": "متفاجئ",
      "surprising": "مفاجئ",
      "survey": "استبيان"
     }
    },
    {
     "id": "a2d24p2",
     "title": "تكنولوجيا وهدف",
     "topic": "",
     "text": "This tea is sweet. The dove is a symbol of peace. My system is new. I read on my tablet. My target is ten words a day. This task is easy. This food has a good taste. Teaching is hard work. Technology is changing fast. My brother is a teenage boy.",
     "targets": [
      "sweet",
      "symbol",
      "system",
      "tablet",
      "target",
      "task",
      "taste",
      "teaching",
      "technology",
      "teenage"
     ],
     "ar": {
      "sweet": "حلو",
      "symbol": "رمز",
      "system": "نظام",
      "tablet": "تابلت",
      "target": "هدف",
      "task": "مهمة",
      "taste": "طعم",
      "teaching": "تدريس",
      "technology": "تكنولوجيا",
      "teenage": "مراهق"
     }
    },
    {
     "id": "a2d24p3",
     "title": "حرامي وتفكير",
     "topic": "",
     "text": "The temperature is high. This is a long term plan. They did it themselves. My coat is thick. A thief took my bag. The ice is thin. I am thinking about you. That is a good thought. Throw the ball. Your room is tidy.",
     "targets": [
      "temperature",
      "term",
      "themselves",
      "thick",
      "thief",
      "thin",
      "thinking",
      "thought",
      "throw",
      "tidy"
     ],
     "ar": {
      "temperature": "درجة الحرارة",
      "term": "فترة",
      "themselves": "هما بنفسهم",
      "thick": "تخين",
      "thief": "حرامي",
      "thin": "رقيق",
      "thinking": "تفكير",
      "thought": "فكرة",
      "throw": "يرمي",
      "tidy": "مرتب"
     }
    }
   ]
  },
  {
   "n": 25,
   "label": "يوم 25",
   "note": "A2: سفر وأسرة وحاجات",
   "passages": [
    {
     "id": "a2d25p1",
     "title": "جولة وبرج",
     "topic": "",
     "text": "I tie my shoes. This is a good tip. A phone is a useful tool. The book is on the top shelf. Do not touch the wall. We take a tour of the city. Tourism is important in Egypt. Walk towards the door. Take a towel with you. The tower is tall.",
     "targets": [
      "tie",
      "tip",
      "tool",
      "top",
      "touch",
      "tour",
      "tourism",
      "towards",
      "towel",
      "tower"
     ],
     "ar": {
      "tie": "يربط",
      "tip": "نصيحة",
      "tool": "أداة",
      "top": "أعلى",
      "touch": "يلمس",
      "tour": "جولة",
      "tourism": "سياحة",
      "towards": "ناحية",
      "towel": "فوطة",
      "tower": "برج"
     }
    },
    {
     "id": "a2d25p2",
     "title": "تدريب وشاحنة",
     "topic": "",
     "text": "My son plays with a toy car. This is a new track. Family is a tradition here. She wears traditional clothes. My trainer is strict. I start training today. Transport is expensive. The traveller is tired. I have a small trouble. The truck is big.",
     "targets": [
      "toy",
      "track",
      "tradition",
      "traditional",
      "trainer",
      "training",
      "transport",
      "traveller",
      "trouble",
      "truck"
     ],
     "ar": {
      "toy": "لعبة",
      "track": "مسار",
      "tradition": "تقليد",
      "traditional": "تقليدي",
      "trainer": "مدرب",
      "training": "تدريب",
      "transport": "مواصلات",
      "traveller": "مسافر",
      "trouble": "مشكلة",
      "truck": "شاحنة"
     }
    },
    {
     "id": "a2d25p3",
     "title": "توأم ويوم عادي",
     "topic": "",
     "text": "My twin brother is here. This is a typical day. The train is underground. Thank you for your understanding. Unfortunately, I cannot come. He is unhappy today. My uniform is blue. This unit is new. The team is united. This is unusual.",
     "targets": [
      "twin",
      "typical",
      "underground",
      "understanding",
      "unfortunately",
      "unhappy",
      "uniform",
      "unit",
      "united",
      "unusual"
     ],
     "ar": {
      "twin": "توأم",
      "typical": "معتاد",
      "underground": "تحت الأرض",
      "understanding": "تفهم",
      "unfortunately": "للأسف",
      "unhappy": "مش مبسوط",
      "uniform": "يونيفورم",
      "unit": "وحدة",
      "united": "متحد",
      "unusual": "غير عادي"
     }
    }
   ]
  },
  {
   "n": 26,
   "label": "يوم 26",
   "note": "A2: آخر يوم: كلام وبيت وحياة",
   "passages": [
    {
     "id": "a2d26p1",
     "title": "مستخدم ووادي",
     "topic": "",
     "text": "The user must sign in. This is my usual time. The valley is green. He drives a van. We sell a variety of food. This vehicle is new. The view is beautiful. A virus made me ill. Her voice is soft. War is terrible.",
     "targets": [
      "user",
      "usual",
      "valley",
      "van",
      "variety",
      "vehicle",
      "view",
      "virus",
      "voice",
      "war"
     ],
     "ar": {
      "user": "مستخدم",
      "usual": "معتاد",
      "valley": "وادي",
      "van": "فان",
      "variety": "تشكيلة",
      "vehicle": "عربية / وسيلة نقل",
      "view": "منظر",
      "virus": "فيروس",
      "voice": "صوت",
      "war": "حرب"
     }
    },
    {
     "id": "a2d26p2",
     "title": "غسيل وفرح",
     "topic": "",
     "text": "I do the washing on Friday. The wave is high. I feel weak today. I found it on the web. Their wedding is in June. My weight is 70 kg. My shirt is wet. The wheel is broken. I read while he cooks. The whole day was good.",
     "targets": [
      "washing",
      "wave",
      "weak",
      "web",
      "wedding",
      "weight",
      "wet",
      "wheel",
      "while",
      "whole"
     ],
     "ar": {
      "washing": "غسيل",
      "wave": "موجة",
      "weak": "ضعيف",
      "web": "نت",
      "wedding": "فرح",
      "weight": "وزن",
      "wet": "مبلول",
      "wheel": "عجلة",
      "while": "بينما",
      "whole": "كل"
     }
    },
    {
     "id": "a2d26p3",
     "title": "ريح وشجرة",
     "topic": "",
     "text": "Whose bag is this? The road is wide. A wild animal lives here. The wind is strong. He is the winner. I wish you good luck. This table is wood. My door is wooden. I am working now. My mother is worried.",
     "targets": [
      "whose",
      "wide",
      "wild",
      "wind",
      "winner",
      "wish",
      "wood",
      "wooden",
      "working",
      "worried"
     ],
     "ar": {
      "whose": "بتاع مين",
      "wide": "واسع",
      "wild": "بري",
      "wind": "ريح",
      "winner": "الفايز",
      "wish": "يتمنى",
      "wood": "خشب",
      "wooden": "خشبي",
      "working": "شغال",
      "worried": "قلقان"
     }
    }
   ]
  }
 ],
 "B1": [
  {
   "n": 1,
   "label": "يوم 1",
   "note": "بداية B1: شغل ودراسة وحياة يومية",
   "passages": [
    {
     "id": "b1d1p1",
     "title": "حساب في البنك",
     "topic": "",
     "text": "My brother opened a new account at the bank last week. He wants to save money to afford a small car. He did not admit it at first, but he also needs to pay for his studies. I admire how he plans every month. My father will advise him about the loan, and they have an agreement about the payments. His main aim this year is simple: work, save, and study. Yesterday he had to announce the news to the family, and he had to apologize to my mother because he forgot her birthday. Now he has access to the money he saved.",
     "targets": [
      "account",
      "afford",
      "admit",
      "admire",
      "advise",
      "agreement",
      "aim",
      "announce",
      "apologize",
      "access"
     ],
     "ar": {
      "account": "حساب بنكي",
      "afford": "يقدر يتحمل التكلفة",
      "admit": "يعترف",
      "admire": "يعجب بـ",
      "advise": "ينصح",
      "agreement": "اتفاق",
      "aim": "هدف",
      "announce": "يعلن",
      "apologize": "يعتذر",
      "access": "وصول / إمكانية استخدام"
     }
    },
    {
     "id": "b1d1p2",
     "title": "طلب تدريب",
     "topic": "",
     "text": "On Monday I sent my application for a training course. The office will confirm my arrival time, and my appointment with the manager is at nine. The assignment is short: I must assist the team and attach a photo to the file. I did not appreciate how much work it was. My attitude changed after the first week, because the course can attract good students. Now I am aware of the rules, and I always arrive early.",
     "targets": [
      "application",
      "arrival",
      "appointment",
      "assignment",
      "assist",
      "attach",
      "appreciate",
      "attitude",
      "attract",
      "aware"
     ],
     "ar": {
      "application": "طلب تقديم",
      "arrival": "وصول",
      "appointment": "موعد",
      "assignment": "مهمة / واجب",
      "assist": "يساعد",
      "attach": "يرفق / يثبت",
      "appreciate": "يدرك قيمة / يقدر",
      "attitude": "سلوك / موقف",
      "attract": "يجذب",
      "aware": "واعي / مدرك"
     }
    },
    {
     "id": "b1d1p3",
     "title": "بطارية وقرار",
     "topic": "",
     "text": "The battery in my phone is weak, and the balance on my card is low. That is the basic problem, and it is the basis of every argument at home. Last night we had a small battle about money. My sister beat me at chess, and she says a good plan is a belief, not a hope. I bend the rules sometimes, but I never bite my nails when I am nervous. If I need to block a bad idea, I say it clearly.",
     "targets": [
      "battery",
      "balance",
      "basic",
      "basis",
      "battle",
      "beat",
      "belief",
      "bend",
      "bite",
      "block"
     ],
     "ar": {
      "battery": "بطارية",
      "balance": "رصيد / توازن",
      "basic": "أساسي",
      "basis": "أساس",
      "battle": "معركة / خلاف",
      "beat": "يهزم / يغلب",
      "belief": "إيمان / اعتقاد",
      "bend": "يثني / يلين",
      "bite": "يعض",
      "block": "يمنع / يسد"
     }
    }
   ]
  },
  {
   "n": 2,
   "label": "يوم 2",
   "note": "B1: دراسة وشغل وسفر وحياة المدينة",
   "passages": [
    {
     "id": "b1d2p1",
     "title": "دراسة وشغل",
     "topic": "",
     "text": "My sister is absolutely serious about her academic work. Her biggest achievement this year is a place on an advanced course, and her ambition is to teach one day. She is ambitious but calm. Every week she has to analyse the data from her class and write a short analysis. Yesterday the school made an announcement about the new timetable, so she plans her week ahead. I respect her, and I say it openly.",
     "targets": [
      "absolutely",
      "academic",
      "achievement",
      "advanced",
      "ambition",
      "ambitious",
      "analyse",
      "analysis",
      "announcement",
      "ahead"
     ],
     "ar": {
      "absolutely": "تمامًا / بكل تأكيد",
      "academic": "دراسي / أكاديمي",
      "achievement": "إنجاز",
      "advanced": "متقدم",
      "ambition": "طموح",
      "ambitious": "طموح (صفة)",
      "analyse": "يحلل",
      "analysis": "تحليل",
      "announcement": "إعلان",
      "ahead": "قبل / للأمام"
     }
    },
    {
     "id": "b1d2p2",
     "title": "سفر وأخبار",
     "topic": "",
     "text": "The hotel had clean accommodation, and the addition of breakfast made it cheap. My aged uncle travelled with us, and the travel agent found good seats. At the airport an ai app answered our questions, and the alarm on my phone woke us at five. On the plane I listened to an album and read a story about a man who gave up alcohol. My father is not an alcoholic; he just likes one glass. I was amazed by the view.",
     "targets": [
      "accommodation",
      "addition",
      "aged",
      "agent",
      "ai",
      "alarm",
      "album",
      "alcohol",
      "alcoholic",
      "amazed"
     ],
     "ar": {
      "accommodation": "مكان إقامة",
      "addition": "إضافة",
      "aged": "مسن / في سن",
      "agent": "وكيل / مندوب",
      "ai": "ذكاء اصطناعي",
      "alarm": "منبه / إنذار",
      "album": "ألبوم",
      "alcohol": "كحول",
      "alcoholic": "مُدمن كحول",
      "amazed": "مندهش"
     }
    },
    {
     "id": "b1d2p3",
     "title": "موقف في الشارع",
     "topic": "",
     "text": "Small things annoy me in the morning, and loud music is really annoying. My brother was annoyed because the bus was late. The two shops are approximately two hundred metres apart. Yesterday there was an arrest near the station: a man broke a window, and the police had authority to hold him. The atmosphere was strange, and the main attraction of the street, an old cinema, was closed. I saw an ad for it on the wall.",
     "targets": [
      "annoy",
      "annoying",
      "annoyed",
      "approximately",
      "apart",
      "arrest",
      "authority",
      "atmosphere",
      "attraction",
      "ad"
     ],
     "ar": {
      "annoy": "يضايق",
      "annoying": "مزعج",
      "annoyed": "متضايق",
      "approximately": "تقريبًا",
      "apart": "منفصل / بعيد عن",
      "arrest": "إلقاء قبض / يعتقل",
      "authority": "سلطة",
      "atmosphere": "جو / مناخ عام",
      "attraction": "معلم جاذب",
      "ad": "إعلان"
     }
    }
   ]
  },
  {
   "n": 3,
   "label": "يوم 3",
   "note": "B1: حياة يومية وأخبار",
   "passages": [
    {
     "id": "b1d3p1",
     "title": "خطوة لورا",
     "topic": "",
     "text": "He took a step backwards. I bake bread on Fridays. The city will ban smoking in parks. The base of the table is strong. The beauty of the lake surprised us. A bee flew into the kitchen. The bell rang twice. The bomb was very old. We crossed the border at night. Loud music can bother my neighbour.",
     "targets": [
      "backwards",
      "bake",
      "ban",
      "base",
      "beauty",
      "bee",
      "bell",
      "bomb",
      "border",
      "bother"
     ],
     "ar": {
      "backwards": "لورا",
      "bake": "يخبز",
      "ban": "يحظر",
      "base": "قاعدة",
      "beauty": "جمال",
      "bee": "نحلة",
      "bell": "جرس",
      "bomb": "قنبلة",
      "border": "حدود",
      "bother": "يزعج"
     }
    },
    {
     "id": "b1d3p2",
     "title": "فرع وعروسة",
     "topic": "",
     "text": "That branch of the bank is new. This brand is popular in Egypt. She was brave during the accident. Breathe slowly and relax. His breathing is heavy. The bride wore white. Children love bubble games. They bury the dog in the garden. Try to stay calm. The campaign starts in May.",
     "targets": [
      "branch",
      "brand",
      "brave",
      "breathe",
      "breathing",
      "bride",
      "bubble",
      "bury",
      "calm",
      "campaign"
     ],
     "ar": {
      "branch": "فرع",
      "brand": "ماركة",
      "brave": "شجاع",
      "breathe": "يتنفس",
      "breathing": "تنفس",
      "bride": "عروسة",
      "bubble": "فقاعة",
      "bury": "يدفن",
      "calm": "هادي",
      "campaign": "حملة"
     }
    },
    {
     "id": "b1d3p3",
     "title": "حرم جامعي وحفلة",
     "topic": "",
     "text": "Our campus is very green. He is a strong candidate. Put on your cap. The captain spoke to the team. A careless mistake cost us the match. This category is easy. The ceiling is high. The celebration lasted all night. Our office is in central Cairo. The ceremony was short.",
     "targets": [
      "campus",
      "candidate",
      "cap",
      "captain",
      "careless",
      "category",
      "ceiling",
      "celebration",
      "central",
      "ceremony"
     ],
     "ar": {
      "campus": "حرم جامعي",
      "candidate": "مرشح",
      "cap": "كاب",
      "captain": "كابتن",
      "careless": "مستهتر",
      "category": "فئة",
      "ceiling": "سقف",
      "celebration": "احتفال",
      "central": "مركزي",
      "ceremony": "حفل رسمي"
     }
    }
   ]
  },
  {
   "n": 4,
   "label": "يوم 4",
   "note": "B1: شغل ومنافسة وحياة",
   "passages": [
    {
     "id": "b1d4p1",
     "title": "ميدالية وبطل",
     "topic": "",
     "text": "She wore a gold chain. This job is a big challenge. He is the champion of Egypt. Change the channel, please. Read the first chapter. They charge ten pounds for delivery. Do not cheat in the exam. She is always cheerful. This chemical is dangerous. He held the ball to his chest.",
     "targets": [
      "chain",
      "challenge",
      "champion",
      "channel",
      "chapter",
      "charge",
      "cheat",
      "cheerful",
      "chemical",
      "chest"
     ],
     "ar": {
      "chain": "سلسلة",
      "challenge": "تحدي",
      "champion": "بطل",
      "channel": "قناة",
      "chapter": "فصل",
      "charge": "يحسب",
      "cheat": "يغش",
      "cheerful": "مرح",
      "chemical": "مادة كيميائية",
      "chest": "صدر"
     }
    },
    {
     "id": "b1d4p2",
     "title": "طفولة وعملة",
     "topic": "",
     "text": "My childhood was happy. He will claim that he was at home. This clause is important. Click the button twice. Our client is happy. Clean the table with a wet cloth. This clue helps the police. Coal is black. I found an old coin. His coin collection is big.",
     "targets": [
      "childhood",
      "claim",
      "clause",
      "click",
      "client",
      "cloth",
      "clue",
      "coal",
      "coin",
      "collection"
     ],
     "ar": {
      "childhood": "طفولة",
      "claim": "يدّعي",
      "clause": "بند",
      "click": "يدوس",
      "client": "عميل",
      "cloth": "قماش",
      "clue": "دليل",
      "coal": "فحم",
      "coin": "عملة معدنية",
      "collection": "مجموعة"
     }
    },
    {
     "id": "b1d4p3",
     "title": "مقارنة ومنافسة",
     "topic": "",
     "text": "I like coloured shirts. Combine the two lists. This is a commercial project. I commit to finishing today. Good communication is important. This comparison is fair. The market is very competitive. Our main competitor is strong. I made a complaint about the food. This problem is complex.",
     "targets": [
      "coloured",
      "combine",
      "commercial",
      "commit",
      "communication",
      "comparison",
      "competitive",
      "competitor",
      "complaint",
      "complex"
     ],
     "ar": {
      "coloured": "ملون",
      "combine": "يجمع",
      "commercial": "تجاري",
      "commit": "يلتزم",
      "communication": "تواصل",
      "comparison": "مقارنة",
      "competitive": "تنافسي",
      "competitor": "منافس",
      "complaint": "شكوى",
      "complex": "معقد"
     }
    }
   ]
  },
  {
   "n": 5,
   "label": "يوم 5",
   "note": "B1: تركيز وشغل وريف",
   "passages": [
    {
     "id": "b1d5p1",
     "title": "تركيز وتقرير",
     "topic": "",
     "text": "I cannot concentrate with this noise. The report can conclude that prices are rising. In conclusion, the plan works. She is confident about the exam. Please confirm your booking. Do not confuse the two words. I am confused about the time. The connection is slow. This is a consequence of the storm. The team can consist of five people.",
     "targets": [
      "concentrate",
      "conclude",
      "conclusion",
      "confident",
      "confirm",
      "confuse",
      "confused",
      "connection",
      "consequence",
      "consist"
     ],
     "ar": {
      "concentrate": "يركز",
      "conclude": "يستنتج",
      "conclusion": "استنتاج",
      "confident": "واثق",
      "confirm": "يأكد",
      "confuse": "يلخبط",
      "confused": "متلخبط",
      "connection": "اتصال",
      "consequence": "نتيجة",
      "consist": "يتكون من"
     }
    },
    {
     "id": "b1d5p2",
     "title": "استهلاك ومقارنة",
     "topic": "",
     "text": "We consume too much sugar. The consumer wants lower prices. Contact me tomorrow. Put the food in this container. The content of the letter is clear. This continuous noise is tiring. The contrast is clear. Online shopping is convenient. He can convince me to stay. Her costume was beautiful.",
     "targets": [
      "consume",
      "consumer",
      "contact",
      "container",
      "content",
      "continuous",
      "contrast",
      "convenient",
      "convince",
      "costume"
     ],
     "ar": {
      "consume": "يستهلك",
      "consumer": "مستهلك",
      "contact": "يتواصل",
      "container": "حاوية",
      "content": "محتوى",
      "continuous": "مستمر",
      "contrast": "تباين",
      "convenient": "مريح",
      "convince": "يقنع",
      "costume": "زى"
     }
    },
    {
     "id": "b1d5p3",
     "title": "ريف وعملة",
     "topic": "",
     "text": "They live in a small cottage. This shirt is cotton. I love the countryside. The court will decide tomorrow. The road is covered with snow. Do not be cruel to animals. This is a cultural event. The currency is the pound. The current price is high. I am currently working in Cairo.",
     "targets": [
      "cottage",
      "cotton",
      "countryside",
      "court",
      "covered",
      "cruel",
      "cultural",
      "currency",
      "current",
      "currently"
     ],
     "ar": {
      "cottage": "بيت ريفي",
      "cotton": "قطن",
      "countryside": "ريف",
      "court": "محكمة",
      "covered": "مغطى",
      "cruel": "قاسي",
      "cultural": "ثقافي",
      "currency": "عملة",
      "current": "حالي",
      "currently": "حاليا"
     }
    }
   ]
  },
  {
   "n": 6,
   "label": "يوم 6",
   "note": "B1: بيت وسفر وشراء",
   "passages": [
    {
     "id": "b1d6p1",
     "title": "بيت وشغل",
     "topic": "",
     "text": "Please open the curtain; the room is dark. It is a custom here to eat late. The storm can damage the old roof. She worked here for a decade. We will decorate the room with flowers. Can you define this word for me? We need a definite answer today. The definition of this word is simple. They will deliver the table on Friday. Our departure is at six in the morning.",
     "targets": [
      "curtain",
      "custom",
      "damage",
      "decade",
      "decorate",
      "define",
      "definite",
      "definition",
      "deliver",
      "departure"
     ],
     "ar": {
      "curtain": "ستارة",
      "custom": "عرف",
      "damage": "يتلف",
      "decade": "عقد",
      "decorate": "يزين",
      "define": "يعرف",
      "definite": "محدد",
      "definition": "تعريف",
      "deliver": "يسلم",
      "departure": "مغادرة"
     }
    },
    {
     "id": "b1d6p2",
     "title": "سفر وخريطة",
     "topic": "",
     "text": "Despite the rain, we walked to the station. The bus reached its destination at noon. We must determine the price before we sell. He is determined to finish the course. The development of the city is fast. Look at the diagram on page ten. She wears a small diamond ring. I had difficulty finding your house. Go directly to the manager and ask. There is dirt on your shoes.",
     "targets": [
      "despite",
      "destination",
      "determine",
      "determined",
      "development",
      "diagram",
      "diamond",
      "difficulty",
      "directly",
      "dirt"
     ],
     "ar": {
      "despite": "بالرغم من",
      "destination": "مكان الوصول",
      "determine": "يحدد",
      "determined": "عازم",
      "development": "تطوير",
      "diagram": "رسم بياني",
      "diamond": "الماس",
      "difficulty": "صعوبة",
      "directly": "مباشرة",
      "dirt": "وسخ"
     }
    },
    {
     "id": "b1d6p3",
     "title": "شراء ورأي",
     "topic": "",
     "text": "The only disadvantage is the high price. I was disappointed with the film. The result was disappointing for the team. They gave me a small discount. I dislike waiting in long lines. Please divide the cake into eight parts. We watched a documentary about the sea. I want to donate these books to the school. There is no doubt about the plan. She is dressed in a blue coat.",
     "targets": [
      "disadvantage",
      "disappointed",
      "disappointing",
      "discount",
      "dislike",
      "divide",
      "documentary",
      "donate",
      "doubt",
      "dressed"
     ],
     "ar": {
      "disadvantage": "عيب",
      "disappointed": "خائب الأمل",
      "disappointing": "مخيب للآمال",
      "discount": "تخفيض",
      "dislike": "لا يعجبه",
      "divide": "يقسم",
      "documentary": "وثائقي",
      "donate": "يتبرع",
      "doubt": "شك",
      "dressed": "لابس"
     }
    },
    {
     "id": "b1x1",
     "title": "كلمات من الحياة اليومية",
     "topic": "",
     "text": "The cafe has free wi-fi. Sex education is a school subject in many countries. Sexual health is important for everyone.",
     "targets": [
      "wi-fi",
      "sex",
      "sexual"
     ],
     "ar": {
      "wi-fi": "واي فاي",
      "sex": "جنس",
      "sexual": "جنسي"
     }
    }
   ]
  },
  {
   "n": 7,
   "label": "يوم 7",
   "note": "B1: مدينة وشغل ومشاعر",
   "passages": [
    {
     "id": "b1d7p1",
     "title": "مدينة وطقس",
     "topic": "",
     "text": "He plays the drum in a small band. The driver was drunk and the police stopped him. The train is due at nine. There is dust on the old books. It is my duty to help my family. The earthquake damaged many houses. The eastern part of the city is quieter. The country faces an economic problem. The economy is growing slowly. Do not stand at the edge of the roof.",
     "targets": [
      "drum",
      "drunk",
      "due",
      "dust",
      "duty",
      "earthquake",
      "eastern",
      "economic",
      "economy",
      "edge"
     ],
     "ar": {
      "drum": "طبل",
      "drunk": "سكران",
      "due": "مقرر",
      "dust": "تراب",
      "duty": "واجب",
      "earthquake": "زلزال",
      "eastern": "شرقي",
      "economic": "اقتصادي",
      "economy": "اقتصاد",
      "edge": "حرف"
     }
    },
    {
     "id": "b1d7p2",
     "title": "دراسة وشغل",
     "topic": "",
     "text": "The editor read my article twice. We must educate children about health. She is an educated woman with two degrees. This game is educational and fun. This medicine is very effective. The team worked effectively this week. He made a big effort to help us. The election will be next month. Trust is an important element in a team. I felt embarrassed when I forgot his name.",
     "targets": [
      "editor",
      "educate",
      "educated",
      "educational",
      "effective",
      "effectively",
      "effort",
      "election",
      "element",
      "embarrassed"
     ],
     "ar": {
      "editor": "محرر",
      "educate": "يعلم",
      "educated": "متعلم",
      "educational": "تعليمي",
      "effective": "فعال",
      "effectively": "بفعالية",
      "effort": "مجهود",
      "election": "انتخابات",
      "element": "عنصر",
      "embarrassed": "مكسوف"
     }
    },
    {
     "id": "b1d7p3",
     "title": "مواقف وناس",
     "topic": "",
     "text": "It was an embarrassing mistake. Call this number in an emergency. He speaks with strong emotion. She found employment in a small company. My teacher will encourage me to try again. He has no enemy in this town. My sister is engaged to a doctor. He studies engineering at university. We will entertain our guests with music. The city has little entertainment for young people.",
     "targets": [
      "embarrassing",
      "emergency",
      "emotion",
      "employment",
      "encourage",
      "enemy",
      "engaged",
      "engineering",
      "entertain",
      "entertainment"
     ],
     "ar": {
      "embarrassing": "محرج",
      "emergency": "طارئ",
      "emotion": "إحساس",
      "employment": "شغل",
      "encourage": "يشجع",
      "enemy": "عدو",
      "engaged": "مخطوب",
      "engineering": "هندسة",
      "entertain": "يبسط",
      "entertainment": "تسلية"
     }
    }
   ]
  },
  {
   "n": 8,
   "label": "يوم 8",
   "note": "B1: متحف ومغامرة وملابس",
   "passages": [
    {
     "id": "b1d8p1",
     "title": "متحف ورحلة",
     "topic": "",
     "text": "Wait for me at the entrance of the museum. The entry to the garden is free today. This is a serious environmental problem. I watched the last episode of the series. All the players had an equal chance. The two rooms are equally big. The bird tried to escape from the cage. Water is essential for life. He eventually found the right street. The doctor will examine my back.",
     "targets": [
      "entrance",
      "entry",
      "environmental",
      "episode",
      "equal",
      "equally",
      "escape",
      "essential",
      "eventually",
      "examine"
     ],
     "ar": {
      "entrance": "مدخل",
      "entry": "دخول",
      "environmental": "بيئي",
      "episode": "حلقة",
      "equal": "متساوي",
      "equally": "بالتساوي",
      "escape": "يهرب",
      "essential": "أساسي",
      "eventually": "في الآخر",
      "examine": "يفحص"
     }
    },
    {
     "id": "b1d8p2",
     "title": "معرض ومغامرة",
     "topic": "",
     "text": "We can exchange the shirt for a bigger one. There was great excitement before the match. The art exhibition opens on Sunday. The company wants to expand into Egypt. The expected price was too high. They joined an expedition to the desert. She is an experienced teacher. The old battery can explode in the heat. We want to explore the old market. The explosion broke every window.",
     "targets": [
      "exchange",
      "excitement",
      "exhibition",
      "expand",
      "expected",
      "expedition",
      "experienced",
      "explode",
      "explore",
      "explosion"
     ],
     "ar": {
      "exchange": "يستبدل",
      "excitement": "حماس",
      "exhibition": "معرض",
      "expand": "يتوسع",
      "expected": "متوقع",
      "expedition": "رحلة",
      "experienced": "خبير",
      "explode": "ينفجر",
      "explore": "يستكشف",
      "explosion": "انفجار"
     }
    },
    {
     "id": "b1d8p3",
     "title": "ملابس ومحيط",
     "topic": "",
     "text": "Egypt will export more fruit this year. The test was fairly easy. Your face looks familiar to me. They had dinner in a fancy restaurant. The story of the city is fascinating. She wears fashionable clothes. Please fasten your seat belt. Can you do me a favour today? The dog jumped over the fence. The fighting stopped after two days.",
     "targets": [
      "export",
      "fairly",
      "familiar",
      "fancy",
      "fascinating",
      "fashionable",
      "fasten",
      "favour",
      "fence",
      "fighting"
     ],
     "ar": {
      "export": "يصدّر",
      "fairly": "إلى حد ما",
      "familiar": "مألوف",
      "fancy": "فخم",
      "fascinating": "مبهر",
      "fashionable": "مودرن",
      "fasten": "يربط",
      "favour": "خدمة",
      "fence": "سور",
      "fighting": "قتال"
     }
    }
   ]
  },
  {
   "n": 9,
   "label": "يوم 9",
   "note": "B1: مكتب ومطبخ ومدينة",
   "passages": [
    {
     "id": "b1d9p1",
     "title": "مكتب ومطبخ",
     "topic": "",
     "text": "Please save the file on your computer. The company has a financial problem. He goes to the gym for fitness. The table has a fixed price. The flag of Egypt is red, white and black. The heavy rain caused a flood. We need flour to make bread. The flow of the river is strong today. Please fold your clothes before you travel. I like old folk music.",
     "targets": [
      "file",
      "financial",
      "fitness",
      "fixed",
      "flag",
      "flood",
      "flour",
      "flow",
      "fold",
      "folk"
     ],
     "ar": {
      "file": "ملف",
      "financial": "مالي",
      "fitness": "لياقة",
      "fixed": "ثابت",
      "flag": "علم",
      "flood": "فيضان",
      "flour": "دقيق",
      "flow": "تدفق",
      "fold": "يطبق",
      "folk": "شعبي"
     }
    },
    {
     "id": "b1d9p2",
     "title": "خوف وصداقة",
     "topic": "",
     "text": "Do not force the door; it is old. I will remember this day forever. Put the photo in a wooden frame. Water will freeze in this cold weather. He visits his mother frequently. Their friendship started at school. The loud noise can frighten the baby. She was frightened of the dark. It was a frightening night. The lake is frozen in winter.",
     "targets": [
      "force",
      "forever",
      "frame",
      "freeze",
      "frequently",
      "friendship",
      "frighten",
      "frightened",
      "frightening",
      "frozen"
     ],
     "ar": {
      "force": "يجبر",
      "forever": "للأبد",
      "frame": "إطار",
      "freeze": "يتجمد",
      "frequently": "بشكل متكرر",
      "friendship": "صداقة",
      "frighten": "يخوف",
      "frightened": "خايف",
      "frightening": "مخيف",
      "frozen": "متجمد"
     }
    },
    {
     "id": "b1d9p3",
     "title": "مطبخ وحي",
     "topic": "",
     "text": "I will fry the fish for dinner. The price of fuel is higher now. What is the function of this button? The cat has soft fur. The car is in the garage. We gather in the garden every Friday. The weather is generally hot here. My generation grew up with phones. He is a generous man with his time. Be gentle with the small child.",
     "targets": [
      "fry",
      "fuel",
      "function",
      "fur",
      "garage",
      "gather",
      "generally",
      "generation",
      "generous",
      "gentle"
     ],
     "ar": {
      "fry": "يقلي",
      "fuel": "وقود",
      "function": "وظيفة",
      "fur": "فراء",
      "garage": "جراج",
      "gather": "يتجمع",
      "generally": "عموماً",
      "generation": "جيل",
      "generous": "كريم",
      "gentle": "لطيف"
     }
    }
   ]
  },
  {
   "n": 10,
   "label": "يوم 10",
   "note": "B1: مدرسة وسوق وأخبار",
   "passages": [
    {
     "id": "b1d10p1",
     "title": "مدرسة وسوق",
     "topic": "",
     "text": "The children say there is a ghost in the old house. A giant tree stands in front of the school. I am glad to see you again. This is a global problem, not only ours. He lost one glove in the snow. The goods arrived at the shop this morning. She got a good grade in maths. My brother will graduate next year. Rice is a cheap grain in our country. I am grateful for your help.",
     "targets": [
      "ghost",
      "giant",
      "glad",
      "global",
      "glove",
      "goods",
      "grade",
      "graduate",
      "grain",
      "grateful"
     ],
     "ar": {
      "ghost": "شبح",
      "giant": "عملاق",
      "glad": "مبسوط",
      "global": "عالمي",
      "glove": "جوانتي",
      "goods": "بضاعة",
      "grade": "درجة",
      "graduate": "يتخرج",
      "grain": "حب",
      "grateful": "شاكر"
     }
    },
    {
     "id": "b1d10p2",
     "title": "أخبار وأمان",
     "topic": "",
     "text": "The growth of the company surprised everyone. A guard stands at the gate all night. The court said he is guilty. Please hang your coat behind the door. Money is not the only way to happiness. I hardly sleep when I travel. The headline was on every newspaper. The heating is not working in my room. It rained heavily all night. A helicopter flew over the village.",
     "targets": [
      "growth",
      "guard",
      "guilty",
      "hang",
      "happiness",
      "hardly",
      "headline",
      "heating",
      "heavily",
      "helicopter"
     ],
     "ar": {
      "growth": "نمو",
      "guard": "حارس",
      "guilty": "مذنب",
      "hang": "يعلق",
      "happiness": "سعادة",
      "hardly": "بالعافية",
      "headline": "عنوان رئيسي",
      "heating": "تدفئة",
      "heavily": "بشدة",
      "helicopter": "هليكوبتر"
     }
    },
    {
     "id": "b1d10p3",
     "title": "عمل وحديث",
     "topic": "",
     "text": "Please highlight the important words. She is a highly skilled engineer. They will hire two new drivers. This is a historic day for the country. He writes historical books about Egypt. Be honest with me about the price. The smell in the street was horrible. She watched the film with horror. Our host cooked dinner for ten people. They go to hunt in the desert in winter.",
     "targets": [
      "highlight",
      "highly",
      "hire",
      "historic",
      "historical",
      "honest",
      "horrible",
      "horror",
      "host",
      "hunt"
     ],
     "ar": {
      "highlight": "يبرز",
      "highly": "بدرجة عالية",
      "hire": "يوظف",
      "historic": "تاريخي مهم",
      "historical": "خاص بالتاريخ",
      "honest": "صادق",
      "horrible": "فظيع",
      "horror": "رعب",
      "host": "مضيف",
      "hunt": "يصطاد"
     }
    }
   ]
  },
  {
   "n": 11,
   "label": "يوم 11",
   "note": "B1: مدينة وعمل وتحسن",
   "passages": [
    {
     "id": "b1d11p1",
     "title": "مدينة وناس",
     "topic": "",
     "text": "The hurricane destroyed the small port. I am in a hurry this morning. Please show your identity card at the gate. Do not ignore the doctor advice. It is illegal to park here. The child has an imaginary friend. We need an immediate answer. He is an immigrant from Sudan. The new road had a big impact on the town. We import wheat from other countries.",
     "targets": [
      "hurricane",
      "hurry",
      "identity",
      "ignore",
      "illegal",
      "imaginary",
      "immediate",
      "immigrant",
      "impact",
      "import"
     ],
     "ar": {
      "hurricane": "إعصار",
      "hurry": "عجلة",
      "identity": "هوية",
      "ignore": "يتجاهل",
      "illegal": "غير قانوني",
      "imaginary": "خيالي",
      "immediate": "فوري",
      "immigrant": "مهاجر",
      "impact": "تأثير",
      "import": "يستورد"
     }
    },
    {
     "id": "b1d11p2",
     "title": "عمل وتحسن",
     "topic": "",
     "text": "The importance of sleep is clear. He gave a good impression at the interview. Her work is impressive for a beginner. I can see an improvement in your English. The food was incredibly good. It is indeed a difficult question. The sign can indicate the way to the beach. He gave an indirect answer. We played an indoor game because of the rain. Stay indoors until the storm ends.",
     "targets": [
      "importance",
      "impression",
      "impressive",
      "improvement",
      "incredibly",
      "indeed",
      "indicate",
      "indirect",
      "indoor",
      "indoors"
     ],
     "ar": {
      "importance": "أهمية",
      "impression": "انطباع",
      "impressive": "مثير للإعجاب",
      "improvement": "تحسن",
      "incredibly": "بشكل لا يصدق",
      "indeed": "فعلاً",
      "indicate": "يوضح",
      "indirect": "غير مباشر",
      "indoor": "داخلي",
      "indoors": "جوه"
     }
    },
    {
     "id": "b1d11p3",
     "title": "مطبخ وقرار",
     "topic": "",
     "text": "Friends have a strong influence on children. Salt is the main ingredient in this dish. The fall can injure your back. Two people were injured in the accident. The court found him innocent. She works in intelligence for the army. I intend to finish the course this year. My intention is to help, not to judge. They want to invest in a small shop. The police will investigate the case.",
     "targets": [
      "influence",
      "ingredient",
      "injure",
      "injured",
      "innocent",
      "intelligence",
      "intend",
      "intention",
      "invest",
      "investigate"
     ],
     "ar": {
      "influence": "تأثير",
      "ingredient": "مكوّن",
      "injure": "يأذي",
      "injured": "مصاب",
      "innocent": "بريء",
      "intelligence": "معلومات مخابرات",
      "intend": "ينوي",
      "intention": "نية",
      "invest": "يستثمر",
      "investigate": "يحقق"
     }
    }
   ]
  },
  {
   "n": 12,
   "label": "يوم 12",
   "note": "B1: حديد وعمل ومكان",
   "passages": [
    {
     "id": "b1d12p1",
     "title": "شغل ورأي",
     "topic": "",
     "text": "She is involved in a new project. This gate is made of iron. The main issue is the price. She writes in a journal every night. Do not judge people by their clothes. He is keen to learn English. My keyboard is not working. Do not kick the ball inside the house. The killing of the birds worried the village. She gave her son a kiss.",
     "targets": [
      "involved",
      "iron",
      "issue",
      "journal",
      "judge",
      "keen",
      "keyboard",
      "kick",
      "killing",
      "kiss"
     ],
     "ar": {
      "involved": "مشارك",
      "iron": "حديد",
      "issue": "مسألة",
      "journal": "دفتر يوميات",
      "judge": "يحكم على",
      "keen": "حريص",
      "keyboard": "كيبورد",
      "kick": "يرفس",
      "killing": "قتل",
      "kiss": "بوسة"
     }
    },
    {
     "id": "b1d12p2",
     "title": "معمل ومطبخ",
     "topic": "",
     "text": "Read the label before you drink it. The samples are in the laboratory. The lack of water is a real problem. This is the latest news from Cairo. Please lay the plates on the table. The cake has a thick layer of cream. She plays a leading role in the company. A green leaf fell on the car. He bought a leather bag. Is this contract legal?",
     "targets": [
      "label",
      "laboratory",
      "lack",
      "latest",
      "lay",
      "layer",
      "leading",
      "leaf",
      "leather",
      "legal"
     ],
     "ar": {
      "label": "ملصق",
      "laboratory": "معمل",
      "lack": "نقص",
      "latest": "أحدث",
      "lay": "يحط",
      "layer": "طبقة",
      "leading": "قيادي",
      "leaf": "ورقة شجر",
      "leather": "جلد",
      "legal": "قانوني"
     }
    },
    {
     "id": "b1d12p3",
     "title": "وقت ومكان",
     "topic": "",
     "text": "He reads in his leisure time. What is the length of the room? There is a limit on how much you can carry. He cut his lip while he was eating. Water is a liquid. She studies English literature. The cost of living is high here. We cannot locate the keys. The hotel is located near the sea. The location of the school is good.",
     "targets": [
      "leisure",
      "length",
      "limit",
      "lip",
      "liquid",
      "literature",
      "living",
      "locate",
      "located",
      "location"
     ],
     "ar": {
      "leisure": "وقت فراغ",
      "length": "طول",
      "limit": "حد",
      "lip": "شفة",
      "liquid": "سائل",
      "literature": "أدب",
      "living": "معيشة",
      "locate": "يحدد مكان",
      "located": "موجود",
      "location": "موقع"
     }
    }
   ]
  },
  {
   "n": 13,
   "label": "يوم 13",
   "note": "B1: مشاعر وقياس وجريمة",
   "passages": [
    {
     "id": "b1d13p1",
     "title": "حياة ومجتمع",
     "topic": "",
     "text": "He felt lonely in the new city. The loss of his job was hard. A car is a luxury for most people. He was mad when he saw the bill. The children love magic shows. The room is mainly used for study. We met at the new mall. The management will meet on Monday. She works in marketing for a phone company. Their marriage is ten years old.",
     "targets": [
      "lonely",
      "loss",
      "luxury",
      "mad",
      "magic",
      "mainly",
      "mall",
      "management",
      "marketing",
      "marriage"
     ],
     "ar": {
      "lonely": "وحيد",
      "loss": "خسارة",
      "luxury": "رفاهية",
      "mad": "غضبان",
      "magic": "سحر",
      "mainly": "أغلبه",
      "mall": "مول",
      "management": "إدارة",
      "marketing": "تسويق",
      "marriage": "زواج"
     }
    },
    {
     "id": "b1d13p2",
     "title": "قياس ومزاج",
     "topic": "",
     "text": "I cooked the food; meanwhile he cleaned the room. Please measure the window before we buy curtains. I want a medium coffee, please. Sleep is important for mental health. The kitchen is a mess after dinner. The winter here is mild. Mix the eggs with the flour. This mixture needs more salt. He is in a good mood today. My shoes are full of mud.",
     "targets": [
      "meanwhile",
      "measure",
      "medium",
      "mental",
      "mess",
      "mild",
      "mix",
      "mixture",
      "mood",
      "mud"
     ],
     "ar": {
      "meanwhile": "في نفس الوقت",
      "measure": "يقيس",
      "medium": "وسط",
      "mental": "عقلي",
      "mess": "فوضى",
      "mild": "معتدل",
      "mix": "يخلط",
      "mixture": "خليط",
      "mood": "مزاج",
      "mud": "طين"
     }
    },
    {
     "id": "b1d13p3",
     "title": "جريمة وغموض",
     "topic": "",
     "text": "The police are looking into the murder. He pulled a muscle in his leg. The old house is a mystery to everyone. I need a nail to hang this picture. The narrative of the film is simple. The whole nation watched the match. She is a native speaker of Arabic. He speaks English naturally. Cheap is not necessarily bad. The nurse used a clean needle.",
     "targets": [
      "murder",
      "muscle",
      "mystery",
      "nail",
      "narrative",
      "nation",
      "native",
      "naturally",
      "necessarily",
      "needle"
     ],
     "ar": {
      "murder": "جريمة قتل",
      "muscle": "عضلة",
      "mystery": "لغز",
      "nail": "مسمار",
      "narrative": "سرد",
      "nation": "أمة",
      "native": "محلي",
      "naturally": "بشكل طبيعي",
      "necessarily": "بالضرورة",
      "needle": "إبرة"
     }
    }
   ]
  },
  {
   "n": 14,
   "label": "يوم 14",
   "note": "B1: حي ورسمي ومطبخ",
   "passages": [
    {
     "id": "b1d14p1",
     "title": "حي ومدينة",
     "topic": "",
     "text": "Our neighbourhood is quiet at night. The ball hit the net. He does not smoke, nor does he drink. The northern part of the country is cooler in summer. The country built a nuclear station. The mistake was obvious to everyone. He was obviously tired. It is a special occasion for the family. Accidents can occur on this road. It is odd that he did not call.",
     "targets": [
      "neighbourhood",
      "net",
      "nor",
      "northern",
      "nuclear",
      "obvious",
      "obviously",
      "occasion",
      "occur",
      "odd"
     ],
     "ar": {
      "neighbourhood": "حي",
      "net": "شبكة",
      "nor": "ولا",
      "northern": "شمالي",
      "nuclear": "نووي",
      "obvious": "واضح",
      "obviously": "بوضوح",
      "occasion": "مناسبة",
      "occur": "يحدث",
      "odd": "غريب"
     }
    },
    {
     "id": "b1d14p2",
     "title": "رسمي وتنظيم",
     "topic": "",
     "text": "This is an official letter from the bank. My grandfather has an old-fashioned phone. The operation will be next week. The event was well organized. The organizer called me this morning. The building was originally a school. You ought to see a doctor. This table is ours. We had an outdoor party. The children play outdoors every day.",
     "targets": [
      "official",
      "old-fashioned",
      "operation",
      "organized",
      "organizer",
      "originally",
      "ought",
      "ours",
      "outdoor",
      "outdoors"
     ],
     "ar": {
      "official": "رسمي",
      "old-fashioned": "قديم الطراز",
      "operation": "عملية",
      "organized": "منظم",
      "organizer": "منظم",
      "originally": "في الأصل",
      "ought": "ينبغي",
      "ours": "بتاعنا",
      "outdoor": "خارجي",
      "outdoors": "بره"
     }
    },
    {
     "id": "b1d14p3",
     "title": "مطبخ وسلام",
     "topic": "",
     "text": "A package arrived for you this morning. The cut on my hand is painful. You look pale; sit down please. Put the oil in the pan. I want to participate in the competition. The test was hard, particularly the last part. She has a passion for drawing. Follow this path to the river. The payment is due on Friday. The village is peaceful in the morning.",
     "targets": [
      "package",
      "painful",
      "pale",
      "pan",
      "participate",
      "particularly",
      "passion",
      "path",
      "payment",
      "peaceful"
     ],
     "ar": {
      "package": "باكدج",
      "painful": "مؤلم",
      "pale": "باهت",
      "pan": "مقلاة",
      "participate": "يشارك",
      "particularly": "خصوصاً",
      "passion": "شغف",
      "path": "ممر",
      "payment": "دفعة",
      "peaceful": "هادي"
     }
    }
   ]
  },
  {
   "n": 15,
   "label": "يوم 15",
   "note": "B1: عمل وسعادة وميناء",
   "passages": [
    {
     "id": "b1d15p1",
     "title": "عمل وتصوير",
     "topic": "",
     "text": "A high percentage of students passed the test. The plan worked perfectly. Her performance in the match was strong. Personally, I prefer the small shop. I will try to persuade him to come. A photographer took pictures at the wedding. She studies photography at college. Hold the paper with a pin. There is a water pipe under the street. Good planning saves a lot of time.",
     "targets": [
      "percentage",
      "perfectly",
      "performance",
      "personally",
      "persuade",
      "photographer",
      "photography",
      "pin",
      "pipe",
      "planning"
     ],
     "ar": {
      "percentage": "نسبة مئوية",
      "perfectly": "تماماً",
      "performance": "أداء",
      "personally": "شخصياً",
      "persuade": "يقنع",
      "photographer": "مصور",
      "photography": "تصوير",
      "pin": "دبوس",
      "pipe": "ماسورة",
      "planning": "تخطيط"
     }
    },
    {
     "id": "b1d15p2",
     "title": "سهرة وقراءة",
     "topic": "",
     "text": "We had a pleasant evening at the cafe. It is a pleasure to meet you. There is plenty of time before the train. The plot of the book is very simple. Two plus three is five. I listen to a podcast on my way to work. He wrote a short poem about the sea. She is a famous poet in Egypt. He reads Arabic poetry every night. The poison is dangerous for children.",
     "targets": [
      "pleasant",
      "pleasure",
      "plenty",
      "plot",
      "plus",
      "podcast",
      "poem",
      "poet",
      "poetry",
      "poison"
     ],
     "ar": {
      "pleasant": "لطيف",
      "pleasure": "سرور",
      "plenty": "كثير",
      "plot": "حبكة",
      "plus": "زائد",
      "podcast": "بودكاست",
      "poem": "قصيدة",
      "poet": "شاعر",
      "poetry": "شعر",
      "poison": "سم"
     }
    },
    {
     "id": "b1d15p3",
     "title": "سياسة وميناء",
     "topic": "",
     "text": "This plant is poisonous; do not touch it. The company changed its policy last month. They talked about political news all evening. The politician spoke for an hour. He never talks about politics at work. The ship left the port at dawn. A portrait of his mother hangs in the hall. We will possibly travel next week. Boil the water in this pot. Please pour the tea for the guests.",
     "targets": [
      "poisonous",
      "policy",
      "political",
      "politician",
      "politics",
      "port",
      "portrait",
      "possibly",
      "pot",
      "pour"
     ],
     "ar": {
      "poisonous": "سام",
      "policy": "سياسة",
      "political": "سياسي",
      "politician": "سياسي",
      "politics": "سياسة",
      "port": "ميناء",
      "portrait": "بورتريه",
      "possibly": "ربما",
      "pot": "حلة",
      "pour": "يصب"
     }
    }
   ]
  },
  {
   "n": 16,
   "label": "يوم 16",
   "note": "B1: قوة وعمل ورأي",
   "passages": [
    {
     "id": "b1d16p1",
     "title": "فقر وقوة",
     "topic": "",
     "text": "Many families live in poverty here. Add the powder to a glass of water. This is a powerful car. We need a practical solution, not a long talk. They pray in the small mosque near the market. The prayer starts at five. His prediction about the match was right. I am prepared for the interview. She gave a short presentation about the plan. Press this button to open the door.",
     "targets": [
      "poverty",
      "powder",
      "powerful",
      "practical",
      "pray",
      "prayer",
      "prediction",
      "prepared",
      "presentation",
      "press"
     ],
     "ar": {
      "poverty": "فقر",
      "powder": "بودرة",
      "powerful": "قوي",
      "practical": "عملي",
      "pray": "يصلي",
      "prayer": "صلاة",
      "prediction": "تنبؤ",
      "prepared": "مستعد",
      "presentation": "عرض تقديمي",
      "press": "يضغط"
     }
    },
    {
     "id": "b1d16p2",
     "title": "ضغط وقصة",
     "topic": "",
     "text": "He works under a lot of pressure. Do not pretend that you did not hear me. My previous job was in a bank. She previously worked in a hotel. The priest spoke to the family. My son is in primary school. The prince visited the new hospital. The princess opened the exhibition. The printing of the books takes two days. The prisoner asked for a lawyer.",
     "targets": [
      "pressure",
      "pretend",
      "previous",
      "previously",
      "priest",
      "primary",
      "prince",
      "princess",
      "printing",
      "prisoner"
     ],
     "ar": {
      "pressure": "ضغط",
      "pretend": "يدعي",
      "previous": "سابق",
      "previously": "قبل كده",
      "priest": "كاهن",
      "primary": "ابتدائي",
      "prince": "أمير",
      "princess": "أميرة",
      "printing": "طباعة",
      "prisoner": "سجين"
     }
    },
    {
     "id": "b1d16p3",
     "title": "عمل وشرف",
     "topic": "",
     "text": "This is a private letter, please do not read it. The producer of the film lives in Cairo. The production of oil is lower this year. Teaching is a hard profession. The shop made a small profit this month. They want to promote her to manager. We need a proper table for the meeting. Please do the work properly. He bought a property near the river. The workers will protest outside the factory.",
     "targets": [
      "private",
      "producer",
      "production",
      "profession",
      "profit",
      "promote",
      "proper",
      "properly",
      "property",
      "protest"
     ],
     "ar": {
      "private": "خاص",
      "producer": "منتج",
      "production": "إنتاج",
      "profession": "مهنة",
      "profit": "ربح",
      "promote": "يرقي",
      "proper": "سليم",
      "properly": "بشكل صحيح",
      "property": "عقار",
      "protest": "يعترض"
     }
    }
   ]
  },
  {
   "n": 17,
   "label": "يوم 17",
   "note": "B1: إثبات ورياضة وعلاقة",
   "passages": [
    {
     "id": "b1d17p1",
     "title": "شرف وإثبات",
     "topic": "",
     "text": "I am proud of my sister. He must prove that he paid. The school will punish cheating. The punishment was too hard. She has a qualification in design. He is qualified for this job. You must pass the test to qualify. There was a long queue at the bank. He wants to quit his job. The quotation for the work is high.",
     "targets": [
      "proud",
      "prove",
      "punish",
      "punishment",
      "qualification",
      "qualified",
      "qualify",
      "queue",
      "quit",
      "quotation"
     ],
     "ar": {
      "proud": "فخور",
      "prove": "يثبت",
      "punish": "يعاقب",
      "punishment": "عقوبة",
      "qualification": "مؤهل",
      "qualified": "مؤهل",
      "qualify": "يتأهل",
      "queue": "طابور",
      "quit": "يسيب",
      "quotation": "عرض سعر"
     }
    },
    {
     "id": "b1d17p2",
     "title": "رياضة ونادر",
     "topic": "",
     "text": "Can you quote the price for me? He watches racing every Sunday. The shop has a wide range of shoes. This bird is rare in Egypt. I rarely eat outside. His reaction was calm. The reality is harder than the plan. Keep the receipt for the warranty. I wrote a recommendation for her. Please send a reference from your old job.",
     "targets": [
      "quote",
      "racing",
      "range",
      "rare",
      "rarely",
      "reaction",
      "reality",
      "receipt",
      "recommendation",
      "reference"
     ],
     "ar": {
      "quote": "يقتبس سعر",
      "racing": "سباقات",
      "range": "تشكيلة",
      "rare": "نادر",
      "rarely": "نادراً",
      "reaction": "رد فعل",
      "reality": "الواقع",
      "receipt": "إيصال",
      "recommendation": "توصية",
      "reference": "مرجع"
     }
    },
    {
     "id": "b1d17p3",
     "title": "علاقة وهدوء",
     "topic": "",
     "text": "The water can reflect the light. He exercises regularly. They will reject the offer. I cannot relate this story to the facts. These two problems are related. Our relation with the shop is good. A relative of mine lives in Aswan. He looked relaxed before the exam. The music is relaxing. They will release the new film in May.",
     "targets": [
      "reflect",
      "regularly",
      "reject",
      "relate",
      "related",
      "relation",
      "relative",
      "relaxed",
      "relaxing",
      "release"
     ],
     "ar": {
      "reflect": "يعكس",
      "regularly": "بانتظام",
      "reject": "يرفض",
      "relate": "يربط",
      "related": "مرتبط",
      "relation": "علاقة",
      "relative": "قريب",
      "relaxed": "هادي",
      "relaxing": "مريح",
      "release": "يطلق"
     }
    }
   ]
  },
  {
   "n": 18,
   "label": "يوم 18",
   "note": "B1: مسؤولية وحجز وملعب",
   "passages": [
    {
     "id": "b1d18p1",
     "title": "ثقة ودين",
     "topic": "",
     "text": "He is a reliable friend. Religion is a personal matter. She comes from a religious family. Please remain in your seat. Remind me to call the bank. They live in a remote village. The country invests in renewable energy. We rent a small flat near the market. The repeated noise woke me up. Two players represent our school.",
     "targets": [
      "reliable",
      "religion",
      "religious",
      "remain",
      "remind",
      "remote",
      "renewable",
      "rent",
      "repeated",
      "represent"
     ],
     "ar": {
      "reliable": "موثوق",
      "religion": "دين",
      "religious": "ديني",
      "remain": "يبقى",
      "remind": "يفكر",
      "remote": "نائي",
      "renewable": "متجدد",
      "rent": "يستأجر",
      "repeated": "متكرر",
      "represent": "يمثل"
     }
    },
    {
     "id": "b1d18p2",
     "title": "طلب وحجز",
     "topic": "",
     "text": "This job will require a lot of time. I made a reservation for two. Water is our most important resource. We must respect the rules of the library. Cleaning the kitchen is my responsibility. She is responsible for the new team. My father will retire next year. My grandfather is retired now. I must revise my notes before the exam. There is a risk of rain tonight.",
     "targets": [
      "require",
      "reservation",
      "resource",
      "respect",
      "responsibility",
      "responsible",
      "retire",
      "retired",
      "revise",
      "risk"
     ],
     "ar": {
      "require": "يتطلب",
      "reservation": "حجز",
      "resource": "مورد",
      "respect": "يحترم",
      "responsibility": "مسؤولية",
      "responsible": "مسؤول",
      "retire": "يتقاعد",
      "retired": "متقاعد",
      "revise": "يراجع",
      "risk": "خطر"
     }
    },
    {
     "id": "b1d18p3",
     "title": "ملعب وروبوت",
     "topic": "",
     "text": "This robot can clean the floor. He ate a roll with cheese. They had a romantic dinner. Tie the boat with a strong rope. The road to the village is rough. We sat in the front row. The royal family lives in the old palace. He plays rugby at university. Safety comes before speed. The sailor works on a big ship.",
     "targets": [
      "robot",
      "roll",
      "romantic",
      "rope",
      "rough",
      "row",
      "royal",
      "rugby",
      "safety",
      "sailor"
     ],
     "ar": {
      "robot": "روبوت",
      "roll": "لفافة",
      "romantic": "رومانسي",
      "rope": "حبل",
      "rough": "خشن",
      "row": "صف",
      "royal": "ملكي",
      "rugby": "ركبي",
      "safety": "أمان",
      "sailor": "بحار"
     }
    }
   ]
  },
  {
   "n": 19,
   "label": "يوم 19",
   "note": "B1: عينة وعلم وإشارة",
   "passages": [
    {
     "id": "b1d19p1",
     "title": "عينة وعلم",
     "topic": "",
     "text": "The doctor took a blood sample. The children played in the sand. Please scan this page for me. They did a scientific study about sleep. The script of the film is funny. My brother goes to secondary school. Security is very tight at the airport. Plant the seed in wet soil. That is a sensible plan. He is seriously ill.",
     "targets": [
      "sample",
      "sand",
      "scan",
      "scientific",
      "script",
      "secondary",
      "security",
      "seed",
      "sensible",
      "seriously"
     ],
     "ar": {
      "sample": "عينة",
      "sand": "رمل",
      "scan": "يمسح ضوئياً",
      "scientific": "علمي",
      "script": "نص",
      "secondary": "ثانوي",
      "security": "أمن",
      "seed": "بذرة",
      "sensible": "منطقي",
      "seriously": "بجد"
     }
    },
    {
     "id": "b1d19p2",
     "title": "خدمة وترتيب",
     "topic": "",
     "text": "The servant opened the door. Please set the table for dinner. The hotel has a quiet setting. Be careful; the knife is sharp. Put the books on the top shelf. She found a shell on the beach. I work the night shift this week. The sun will shine tomorrow. He wears shiny black shoes. They will shoot the new film here.",
     "targets": [
      "servant",
      "set",
      "setting",
      "sharp",
      "shelf",
      "shell",
      "shift",
      "shine",
      "shiny",
      "shoot"
     ],
     "ar": {
      "servant": "خادم",
      "set": "يحط",
      "setting": "مكان",
      "sharp": "حاد",
      "shelf": "رف",
      "shell": "صدفة",
      "shift": "وردية",
      "shine": "يشرق",
      "shiny": "لامع",
      "shoot": "يصوّر"
     }
    },
    {
     "id": "b1d19p3",
     "title": "إشارة وصمت",
     "topic": "",
     "text": "He is shy with new people. The pyramids are a famous sight. There is no signal in the village. The room was silent after the news. It was a silly mistake. There is a similarity between the two words. Similarly, the second test was easy. I simply do not have time today.",
     "targets": [
      "shy",
      "sight",
      "signal",
      "silent",
      "silly",
      "similarity",
      "similarly",
      "simply"
     ],
     "ar": {
      "shy": "خجول",
      "sight": "منظر",
      "signal": "إشارة",
      "silent": "صامت",
      "silly": "سخيف",
      "similarity": "تشابه",
      "similarly": "بالمثل",
      "simply": "ببساطة"
     }
    }
   ]
  },
  {
   "n": 20,
   "label": "يوم 20",
   "note": "B1: مطبخ وملعب وقوة",
   "passages": [
    {
     "id": "b1d20p1",
     "title": "مطبخ وتربة",
     "topic": "",
     "text": "The plates are in the sink. Cut me a slice of bread. The room is slightly cold. She is a smart student. The table has a smooth surface. This software is easy to use. The soil here is good for tomatoes. The table is made of solid wood. The southern cities are hotter. I came specifically to see you.",
     "targets": [
      "sink",
      "slice",
      "slightly",
      "smart",
      "smooth",
      "software",
      "soil",
      "solid",
      "southern",
      "specifically"
     ],
     "ar": {
      "sink": "حوض",
      "slice": "شريحة",
      "slightly": "قليلاً",
      "smart": "ذكي",
      "smooth": "أملس",
      "software": "برنامج",
      "soil": "تربة",
      "solid": "صلب",
      "southern": "جنوبي",
      "specifically": "تحديداً"
     }
    },
    {
     "id": "b1d20p2",
     "title": "ملعب وعمل",
     "topic": "",
     "text": "The government cut its spending on roads. This food is too spicy for me. The team has a strong spirit. English is spoken in many countries. There is a spot of oil on your shirt. The news spread quickly in the town. The stadium was full on Sunday. The staff work long hours. The standard of the hotel is high. This statistic surprised the teachers.",
     "targets": [
      "spending",
      "spicy",
      "spirit",
      "spoken",
      "spot",
      "spread",
      "stadium",
      "staff",
      "standard",
      "statistic"
     ],
     "ar": {
      "spending": "إنفاق",
      "spicy": "حار",
      "spirit": "روح",
      "spoken": "منطوق",
      "spot": "بقعة",
      "spread": "ينتشر",
      "stadium": "ملعب",
      "staff": "الموظفين",
      "standard": "مستوى",
      "statistic": "إحصائية"
     }
    },
    {
     "id": "b1d20p3",
     "title": "تمثال وقوة",
     "topic": "",
     "text": "A statue of the king stands in the square. The dog carried a stick in its mouth. A stranger asked me for the way. He lost his strength after the illness. Tie the box with a string. I strongly agree with you. They recorded the song in a studio. Put your stuff in the small room. Water is a simple substance. She successfully finished the course.",
     "targets": [
      "statue",
      "stick",
      "stranger",
      "strength",
      "string",
      "strongly",
      "studio",
      "stuff",
      "substance",
      "successfully"
     ],
     "ar": {
      "statue": "تمثال",
      "stick": "عصا",
      "stranger": "غريب",
      "strength": "قوة",
      "string": "خيط",
      "strongly": "بقوة",
      "studio": "استوديو",
      "stuff": "حاجات",
      "substance": "مادة",
      "successfully": "بنجاح"
     }
    }
   ]
  },
  {
   "n": 21,
   "label": "يوم 21",
   "note": "B1: مرض ومهارة ونظرية",
   "passages": [
    {
     "id": "b1d21p1",
     "title": "مرض وملخص",
     "topic": "",
     "text": "There was a sudden change in the weather. Many people suffer from back pain. This film is not suitable for children. Please summarize the report in five lines. I wrote a short summary of the book. The water supply stops at night. He is a supporter of the new plan. Surely you remember her name. The surface of the table is wet. The small shop can survive this year.",
     "targets": [
      "sudden",
      "suffer",
      "suitable",
      "summarize",
      "summary",
      "supply",
      "supporter",
      "surely",
      "surface",
      "survive"
     ],
     "ar": {
      "sudden": "مفاجئ",
      "suffer": "يعاني",
      "suitable": "مناسب",
      "summarize": "يختصر",
      "summary": "ملخص",
      "supply": "إمداد",
      "supporter": "مؤيد",
      "surely": "بالتأكيد",
      "surface": "سطح",
      "survive": "ينجو"
     }
    },
    {
     "id": "b1d21p2",
     "title": "مهارة وضريبة",
     "topic": "",
     "text": "Please switch off the light. A cough is a common symptom. The dog moved its tail. She has a real talent for drawing. He is a talented young player. The tax on petrol went up. We had a technical problem with the site. This technique saves a lot of time. Prices tend to rise in summer. We slept in a tent near the sea.",
     "targets": [
      "switch",
      "symptom",
      "tail",
      "talent",
      "talented",
      "tax",
      "technical",
      "technique",
      "tend",
      "tent"
     ],
     "ar": {
      "switch": "يقفل",
      "symptom": "عَرَض",
      "tail": "ذيل",
      "talent": "موهبة",
      "talented": "موهوب",
      "tax": "ضريبة",
      "technical": "فني",
      "technique": "تقنية",
      "tend": "يميل",
      "tent": "خيمة"
     }
    },
    {
     "id": "b1d21p3",
     "title": "نظرية ورأي",
     "topic": "",
     "text": "These books are theirs. The theme of the film is friendship. His theory is hard to prove. It rained, therefore we stayed at home. It was cold, though we walked a lot. I have a sore throat today. It rained throughout the night. These shoes are too tight. Wait here till I come back. Open the tin of beans.",
     "targets": [
      "theirs",
      "theme",
      "theory",
      "therefore",
      "though",
      "throat",
      "throughout",
      "tight",
      "till",
      "tin"
     ],
     "ar": {
      "theirs": "بتاعهم",
      "theme": "موضوع",
      "theory": "نظرية",
      "therefore": "لذلك",
      "though": "رغم إن",
      "throat": "زور",
      "throughout": "طوال",
      "tight": "ضيق",
      "till": "لحد",
      "tin": "علبة صفيح"
     }
    }
   ]
  },
  {
   "n": 22,
   "label": "يوم 22",
   "note": "B1: جسم وتجارة وعمل",
   "passages": [
    {
     "id": "b1d22p1",
     "title": "جسم وصغر",
     "topic": "",
     "text": "A tiny bird sat on the wall. I hurt my toe on the door. The soup burnt my tongue. The total is fifty pounds. I totally agree with you. The doctor will treat the wound. The treatment takes two weeks. Take the tube to the city centre. The shop typically closes at nine. The new building is ugly.",
     "targets": [
      "tiny",
      "toe",
      "tongue",
      "total",
      "totally",
      "treat",
      "treatment",
      "tube",
      "typically",
      "ugly"
     ],
     "ar": {
      "tiny": "صغير جداً",
      "toe": "صبع رجل",
      "tongue": "لسان",
      "total": "المجموع",
      "totally": "تماماً",
      "treat": "يعالج",
      "treatment": "علاج",
      "tube": "مترو",
      "typically": "عادة",
      "ugly": "قبيح"
     }
    },
    {
     "id": "b1d22p2",
     "title": "تجارة وترجمة",
     "topic": "",
     "text": "Trade between the two countries is growing. Can you translate this letter for me? The translation is better than the original. This trend is clear in young people. He knows a simple trick with cards. Tell me the truth about the money. One tyre of my car is flat. I bought two pairs of underwear. This chair is uncomfortable. He is unable to walk far.",
     "targets": [
      "trade",
      "translate",
      "translation",
      "trend",
      "trick",
      "truth",
      "tyre",
      "underwear",
      "uncomfortable",
      "unable"
     ],
     "ar": {
      "trade": "تجارة",
      "translate": "يترجم",
      "translation": "ترجمة",
      "trend": "اتجاه",
      "trick": "حيلة",
      "truth": "حقيقة",
      "tyre": "كاوتش",
      "underwear": "ملابس داخلية",
      "uncomfortable": "غير مريح",
      "unable": "غير قادر"
     }
    },
    {
     "id": "b1d22p3",
     "title": "عمل وقواعد",
     "topic": "",
     "text": "He has been unemployed for a year. Unemployment is high in this town. The decision was unfair to the workers. The union asked for better pay. I will not go unless you call me. Unlike his brother, he likes sport. It is unlikely that he will call. That was an unnecessary delay. The smell was unpleasant. Please update your address in the app.",
     "targets": [
      "unemployed",
      "unemployment",
      "unfair",
      "union",
      "unless",
      "unlike",
      "unlikely",
      "unnecessary",
      "unpleasant",
      "update"
     ],
     "ar": {
      "unemployed": "من غير شغل",
      "unemployment": "بطالة",
      "unfair": "غير عادل",
      "union": "اتحاد",
      "unless": "إلا إذا",
      "unlike": "على عكس",
      "unlikely": "غير محتمل",
      "unnecessary": "غير ضروري",
      "unpleasant": "غير سار",
      "update": "يحدث"
     }
    }
   ]
  },
  {
   "n": 23,
   "label": "يوم 23",
   "note": "B1: قيمة وخطر وشباب",
   "passages": [
    {
     "id": "b1d23p1",
     "title": "مشاعر وقيمة",
     "topic": "",
     "text": "She was upset about the letter. This is a used car, not a new one. This is a valuable old watch. The value of the house went up. The shop sells various kinds of tea. I have the new version of the app. The victim of the accident is safe. Every viewer liked the last episode. The film is too violent for children. She works as a volunteer in the hospital.",
     "targets": [
      "upset",
      "used",
      "valuable",
      "value",
      "various",
      "version",
      "victim",
      "viewer",
      "violent",
      "volunteer"
     ],
     "ar": {
      "upset": "زعلان",
      "used": "مستعمل",
      "valuable": "قيّم",
      "value": "قيمة",
      "various": "متنوع",
      "version": "إصدار",
      "victim": "ضحية",
      "viewer": "مشاهد",
      "violent": "عنيف",
      "volunteer": "متطوع"
     }
    },
    {
     "id": "b1d23p2",
     "title": "خطر وتحذير",
     "topic": "",
     "text": "I will vote for the new plan. They warn people about the strong wind. The warning came two hours before the storm. Do not waste your money on this. The police found a weapon in the car. Please weigh the bag before you pay. The western desert is very quiet. Take whatever you need from the shop. Call me whenever you arrive. I do not know whether he will come.",
     "targets": [
      "vote",
      "warn",
      "warning",
      "waste",
      "weapon",
      "weigh",
      "western",
      "whatever",
      "whenever",
      "whether"
     ],
     "ar": {
      "vote": "يصوّت",
      "warn": "يحذر",
      "warning": "تحذير",
      "waste": "يهدر",
      "weapon": "سلاح",
      "weigh": "يوزن",
      "western": "غربي",
      "whatever": "أياً كان",
      "whenever": "وقت ما",
      "whether": "سواء"
     }
    },
    {
     "id": "b1d23p3",
     "title": "أمل وشباب",
     "topic": "",
     "text": "The bird hurt its wing. Please answer within two days. I wonder why he left early. This coat is made of wool. The song became famous worldwide. This old chair is worth little. The answer must be written in English. The children play in the yard. The youth of today use phones a lot.",
     "targets": [
      "wing",
      "within",
      "wonder",
      "wool",
      "worldwide",
      "worth",
      "written",
      "yard",
      "youth"
     ],
     "ar": {
      "wing": "جناح",
      "within": "خلال",
      "wonder": "يتعجب",
      "wool": "صوف",
      "worldwide": "عالمياً",
      "worth": "يستاهل",
      "written": "مكتوب",
      "yard": "حوش",
      "youth": "شباب"
     }
    }
   ]
  }
 ],
 "B2": [
 {
  "n": 1,
  "label": "يوم 1",
  "note": "B2: قرار وشغل وخطة",
  "passages": [
   {
    "id": "b2d1p1",
    "title": "قرار وشغل",
    "topic": "",
    "text": "They had to abandon the plan after the storm. I have absolute trust in her. The price is acceptable for this quality. I will accompany you to the station. The report is accurate and short. Do not accuse him without proof. He will acknowledge his mistake tomorrow. The company wants to acquire two small shops. The actual cost was higher than we thought. Children adapt quickly to a new school.",
    "targets": [
     "abandon",
     "absolute",
     "acceptable",
     "accompany",
     "accurate",
     "accuse",
     "acknowledge",
     "acquire",
     "actual",
     "adapt"
    ],
    "ar": {
     "abandon": "يتخلى عن",
     "absolute": "مطلق",
     "acceptable": "مقبول",
     "accompany": "يرافق",
     "accurate": "دقيق",
     "accuse": "يتهم",
     "acknowledge": "يعترف بـ",
     "acquire": "يحصل على",
     "actual": "فعلي",
     "adapt": "يتكيف"
    }
   },
   {
    "id": "b2d1p2",
    "title": "إدارة وخطة",
    "topic": "",
    "text": "We need additional time for the last part. The administration will meet on Monday. They adopt a new method every year. Technology can advance faster than the law. The whole affair was a mistake. We ate, and afterwards we walked. The agency found her a job. The agenda of the meeting is short. His aggressive answer surprised the class. The country will aid the small farmers.",
    "targets": [
     "additional",
     "administration",
     "adopt",
     "advance",
     "affair",
     "afterwards",
     "agency",
     "agenda",
     "aggressive",
     "aid"
    ],
    "ar": {
     "additional": "إضافي",
     "administration": "إدارة",
     "adopt": "يتبنى",
     "advance": "يتقدم",
     "affair": "أمر",
     "afterwards": "بعد ذلك",
     "agency": "وكالة",
     "agenda": "جدول أعمال",
     "aggressive": "عنيف",
     "aid": "يساعد"
    }
   },
   {
    "id": "b2d1p3",
    "title": "طيران وذكرى",
    "topic": "",
    "text": "The aircraft landed safely at dawn. Nothing can alter the facts. His anger passed after an hour. Look at the photo from this angle. Today is their tenth anniversary. The annual report is ready. She was anxious about the results. The reason is apparent to everyone. Apparently the shop is closed today. The court will hear the appeal next week.",
    "targets": [
     "aircraft",
     "alter",
     "anger",
     "angle",
     "anniversary",
     "annual",
     "anxious",
     "apparent",
     "apparently",
     "appeal"
    ],
    "ar": {
     "aircraft": "طائرة",
     "alter": "يعدل",
     "anger": "غضب",
     "angle": "زاوية",
     "anniversary": "عيد سنوي",
     "annual": "سنوي",
     "anxious": "قَلِق",
     "apparent": "واضح",
     "apparently": "على ما يبدو",
     "appeal": "استئناف"
    }
   }
  ]
 },
 {
  "n": 2,
  "label": "يوم 2",
  "note": "B2: تقييم وسياسة ومشاعر",
  "passages": [
   {
    "id": "b2d2p1",
    "title": "قرار وسياسة",
    "topic": "",
    "text": "We need a new approach to this problem. That shirt is not appropriate for the interview. The plan needs the manager approval. The bank will approve the loan. Problems can arise when the plan is not clear. Two armed men entered the bank. The country bought new arms. This flower is artificial, not real. She has an artistic family. He was ashamed of his answer.",
    "targets": [
     "approach",
     "appropriate",
     "approval",
     "approve",
     "arise",
     "armed",
     "arms",
     "artificial",
     "artistic",
     "ashamed"
    ],
    "ar": {
     "approach": "طريقة",
     "appropriate": "ملائم",
     "approval": "موافقة",
     "approve": "يوافق على",
     "arise": "ينشأ",
     "armed": "مسلح",
     "arms": "أسلحة",
     "artificial": "صناعي",
     "artistic": "فني",
     "ashamed": "مكسوف"
    }
   },
   {
    "id": "b2d2p2",
    "title": "تقييم ومحاولة",
    "topic": "",
    "text": "Money is only one aspect of the problem. The teacher will assess our writing. The assessment takes one week. He is a business associate of my father. These costs are associated with the new road. She works for a health association. Do not assume that he agrees. His first attempt was not good. Bacteria grow fast in warm water. Language can be a barrier at work.",
    "targets": [
     "aspect",
     "assess",
     "assessment",
     "associate",
     "associated",
     "association",
     "assume",
     "attempt",
     "bacteria",
     "barrier"
    ],
    "ar": {
     "aspect": "جانب",
     "assess": "يقيّم",
     "assessment": "تقدير",
     "associate": "شريك",
     "associated": "مرتبط",
     "association": "منظمة",
     "assume": "يفترض",
     "attempt": "محاولة",
     "bacteria": "بكتيريا",
     "barrier": "حاجز"
    }
   },
   {
    "id": "b2d2p3",
    "title": "أساس ومشاعر",
    "topic": "",
    "text": "The two plans are basically the same. He had to beg for more time. A human being needs sleep. The door is bent and will not close. I bet he will arrive late. The village is beyond those hills. The coffee is too bitter for me. Do not blame the driver for the delay. My grandfather is blind in one eye. There is a strong bond between the two brothers.",
    "targets": [
     "basically",
     "beg",
     "being",
     "bent",
     "bet",
     "beyond",
     "bitter",
     "blame",
     "blind",
     "bond"
    ],
    "ar": {
     "basically": "في الأساس",
     "beg": "يترجى",
     "being": "كائن",
     "bent": "منحني",
     "bet": "يراهن",
     "beyond": "وراء",
     "bitter": "مر",
     "blame": "يلوم",
     "blind": "أعمى",
     "bond": "رابطة"
    }
   }
  ]
 },
 {
  "n": 3,
  "label": "يوم 3",
  "note": "B2: صحة وحساب ومواطن",
  "passages": [
   {
    "id": "b2d3p1",
    "title": "صحة وأخبار",
    "topic": "",
    "text": "The pain is in his breast. Take a deep breath and wait. He gave a brief answer. The road is broad enough for two cars. They will broadcast the match tonight. The family budget is tight this month. The police found a bullet in the wall. He bought a bunch of flowers. A small bird sat in the bush. The cable of the lamp is broken.",
    "targets": [
     "breast",
     "breath",
     "brief",
     "broad",
     "broadcast",
     "budget",
     "bullet",
     "bunch",
     "bush",
     "cable"
    ],
    "ar": {
     "breast": "صدر",
     "breath": "نفس",
     "brief": "قصير",
     "broad": "واسع",
     "broadcast": "يبث",
     "budget": "ميزانية",
     "bullet": "رصاصة",
     "bunch": "حزمة",
     "bush": "شجيرة",
     "cable": "سلك"
    }
   },
   {
    "id": "b2d3p2",
    "title": "حساب وإلغاء",
    "topic": "",
    "text": "Please calculate the total for me. They will cancel the meeting today. Her uncle is being treated for cancer. She is capable of running the office. The hall has a capacity of two hundred. The camera can capture the whole street. The film has a strong cast. Every cell in the body needs water. Patience is a good characteristic in a teacher. The chief of the department is in Cairo.",
    "targets": [
     "calculate",
     "cancel",
     "cancer",
     "capable",
     "capacity",
     "capture",
     "cast",
     "cell",
     "characteristic",
     "chief"
    ],
    "ar": {
     "calculate": "يحسب",
     "cancel": "يلغي",
     "cancer": "سرطان",
     "capable": "قادر",
     "capacity": "سعة",
     "capture": "يلتقط",
     "cast": "طاقم تمثيل",
     "cell": "خلية",
     "characteristic": "صفة",
     "chief": "رئيس"
    }
   },
   {
    "id": "b2d3p3",
    "title": "مواطن وانهيار",
    "topic": "",
    "text": "This circumstance made the plan harder. He will cite two studies in his report. Every citizen has the right to vote. The country went through a civil war. This is a classic example of bad planning. Watch the child closely near the water. The old wall can collapse in the rain. The success is a combination of work and luck. The chair gives good comfort. The officer will command the new unit.",
    "targets": [
     "circumstance",
     "cite",
     "citizen",
     "civil",
     "classic",
     "closely",
     "collapse",
     "combination",
     "comfort",
     "command"
    ],
    "ar": {
     "circumstance": "ظرف",
     "cite": "يستشهد بـ",
     "citizen": "مواطن",
     "civil": "مدني",
     "classic": "كلاسيكي",
     "closely": "عن كثب",
     "collapse": "ينهار",
     "combination": "مزيج",
     "comfort": "راحة",
     "command": "يقود"
    }
   }
  ]
 },
 {
  "n": 4,
  "label": "يوم 4",
  "note": "B2: عمل ولجنة وبناء",
  "passages": [
   {
    "id": "b2d4p1",
    "title": "عمل ولجنة",
    "topic": "",
    "text": "The agent takes a small commission on every sale. This job needs a real commitment of time. The committee will meet on Thursday. This word is commonly used in news reports. The form is complicated and long. The battery is the main component of the phone. I lost my concentration after an hour. The concept of the plan is simple. My main concern is the price. The parents are concerned about the school.",
    "targets": [
     "commission",
     "commitment",
     "committee",
     "commonly",
     "complicated",
     "component",
     "concentration",
     "concept",
     "concern",
     "concerned"
    ],
    "ar": {
     "commission": "عمولة",
     "commitment": "التزام",
     "committee": "لجنة",
     "commonly": "عادة",
     "complicated": "معقد",
     "component": "مكوّن",
     "concentration": "تركيز",
     "concept": "مفهوم",
     "concern": "هم",
     "concerned": "قلقان"
    }
   },
   {
    "id": "b2d4p2",
    "title": "ثقة وصراع",
    "topic": "",
    "text": "His conduct in the meeting was calm. She speaks with confidence. There is a conflict between the two plans. The instructions are confusing. He was conscious during the operation. The company takes a conservative view of risk. Please give the offer serious consideration. His work is consistent and careful. The constant noise gave me a headache. She constantly checks her phone.",
    "targets": [
     "conduct",
     "confidence",
     "conflict",
     "confusing",
     "conscious",
     "conservative",
     "consideration",
     "consistent",
     "constant",
     "constantly"
    ],
    "ar": {
     "conduct": "سلوك",
     "confidence": "ثقة",
     "conflict": "صراع",
     "confusing": "مربك",
     "conscious": "واعي",
     "conservative": "محافظ",
     "consideration": "اعتبار",
     "consistent": "ثابت المستوى",
     "constant": "متواصل",
     "constantly": "باستمرار"
    }
   },
   {
    "id": "b2d4p3",
    "title": "بناء وعقد",
    "topic": "",
    "text": "They will construct a new bridge here. The construction of the school takes a year. The museum shows contemporary art. He won the writing contest. I signed the contract yesterday. Everyone can contribute to the project. Her contribution to the team was huge. They want to convert the old shop into a cafe. I am convinced that he is right. Trust is the core of any team.",
    "targets": [
     "construct",
     "construction",
     "contemporary",
     "contest",
     "contract",
     "contribute",
     "contribution",
     "convert",
     "convinced",
     "core"
    ],
    "ar": {
     "construct": "يبني",
     "construction": "بناء",
     "contemporary": "معاصر",
     "contest": "منافسة",
     "contract": "عقد",
     "contribute": "يساهم",
     "contribution": "مساهمة",
     "convert": "يحوّل",
     "convinced": "مقتنع",
     "core": "جوهر"
    }
   }
  ]
 },
 {
  "n": 5,
  "label": "يوم 5",
  "note": "B2: مجلس وأزمة ونقد",
  "passages": [
   {
    "id": "b2d5p1",
    "title": "مجلس وشجاعة",
    "topic": "",
    "text": "The corporate offices are in the new tower. The local council will repair the road. He lives in a quiet county in the north. It takes courage to say no. The cars can crash on the wet road. The creation of the new park took two years. A small creature lives under the stones. The crew of the ship works day and night. The water crisis is getting worse. Price is not the only criterion for me.",
    "targets": [
     "corporate",
     "council",
     "county",
     "courage",
     "crash",
     "creation",
     "creature",
     "crew",
     "crisis",
     "criterion"
    ],
    "ar": {
     "corporate": "خاص بالشركة",
     "council": "مجلس محلي",
     "county": "مقاطعة",
     "courage": "شجاعة",
     "crash": "يتحطم",
     "creation": "إبداع",
     "creature": "مخلوق",
     "crew": "طاقم",
     "crisis": "أزمة",
     "criterion": "معيار"
    }
   },
   {
    "id": "b2d5p2",
    "title": "نقد ومحصول",
    "topic": "",
    "text": "The critic wrote about the new film. Sleep is critical for young children. He accepts criticism without anger. Do not criticize the plan before you read it. The rice crop was good this year. The next two days are crucial. They found a cure for the illness. The road has a sharp curve near the school. The table has curved legs. The debate about the road lasted two hours.",
    "targets": [
     "critic",
     "critical",
     "criticism",
     "criticize",
     "crop",
     "crucial",
     "cure",
     "curve",
     "curved",
     "debate"
    ],
    "ar": {
     "critic": "ناقد",
     "critical": "شديد الأهمية",
     "criticism": "انتقاد",
     "criticize": "ينتقد",
     "crop": "محصول",
     "crucial": "حاسم",
     "cure": "علاج",
     "curve": "منحنى",
     "curved": "منحني",
     "debate": "مناظرة"
    }
   },
   {
    "id": "b2d5p3",
    "title": "دين ودفاع",
    "topic": "",
    "text": "He is trying to pay his debt. She found a decent job in the city. The government will declare the results tonight. Sales decline in the summer. The decoration of the hall takes a day. Prices decrease after the holiday. I deeply respect her work. The defeat was hard for the team. The country spends a lot on defence. He will defend his idea in the meeting.",
    "targets": [
     "debt",
     "decent",
     "declare",
     "decline",
     "decoration",
     "decrease",
     "deeply",
     "defeat",
     "defence",
     "defend"
    ],
    "ar": {
     "debt": "دين",
     "decent": "مقبول",
     "declare": "يعلن",
     "decline": "تراجع",
     "decoration": "زخرفة",
     "decrease": "يقل",
     "deeply": "بعمق",
     "defeat": "خسارة",
     "defence": "دفاع",
     "defend": "يدافع"
    }
   }
  ]
 },
 {
  "n": 6,
  "label": "يوم 6",
  "note": "B2: تأخير وقرار وتوزيع",
  "passages": [
   {
    "id": "b2d6p1",
    "title": "تأخير وفرحة",
    "topic": "",
    "text": "The delay was caused by the rain. The mistake was deliberate, not by chance. He deliberately left the door open. The children shouted with delight. I am delighted to hear the news. The delivery will arrive on Monday. Customers demand better service. Let me demonstrate how the machine works. He will deny that he took the money. He felt depressed after the loss.",
    "targets": [
     "delay",
     "deliberate",
     "deliberately",
     "delight",
     "delighted",
     "delivery",
     "demand",
     "demonstrate",
     "deny",
     "depressed"
    ],
    "ar": {
     "delay": "تأخير",
     "deliberate": "متعمد",
     "deliberately": "عمداً",
     "delight": "فرحة",
     "delighted": "مسرور",
     "delivery": "توصيل",
     "demand": "يطالب",
     "demonstrate": "يوضح",
     "deny": "ينكر",
     "depressed": "محبط"
    }
   },
   {
    "id": "b2d6p2",
    "title": "صعوبة وقرار",
    "topic": "",
    "text": "The news was depressing for everyone. The depth of the river is four metres. You deserve a rest after this week. She has a strong desire to travel. He was desperate for a job. She wrote a detailed report. The machine can detect smoke early. They will dig a hole for the tree. Discipline is important in the army. It is dishonest to hide the price.",
    "targets": [
     "depressing",
     "depth",
     "deserve",
     "desire",
     "desperate",
     "detailed",
     "detect",
     "dig",
     "discipline",
     "dishonest"
    ],
    "ar": {
     "depressing": "محزن",
     "depth": "عمق",
     "deserve": "يستحق",
     "desire": "رغبة",
     "desperate": "في حالة صعبة",
     "detailed": "مفصل",
     "detect": "يكتشف",
     "dig": "يحفر",
     "discipline": "انتظام",
     "dishonest": "غير شريف"
    }
   },
   {
    "id": "b2d6p3",
    "title": "توزيع ومنطقة",
    "topic": "",
    "text": "The manager can dismiss a worker who lies. The display of the phone is broken. They will distribute the books to the students. The distribution of the food took two days. Our district has a new school. He works in the sales division. The domestic market is growing. Two big shops dominate the market. The road goes downwards to the beach. She bought a dozen eggs.",
    "targets": [
     "dismiss",
     "display",
     "distribute",
     "distribution",
     "district",
     "division",
     "domestic",
     "dominate",
     "downwards",
     "dozen"
    ],
    "ar": {
     "dismiss": "يفصل",
     "display": "شاشة",
     "distribute": "يوزع",
     "distribution": "توزيع",
     "district": "منطقة",
     "division": "قسم",
     "domestic": "محلي",
     "dominate": "يسيطر",
     "downwards": "إلى الأسفل",
     "dozen": "دزينة"
    }
   }
  ]
 },
 {
  "n": 7,
  "label": "يوم 7",
  "note": "B2: مسودة وتأكيد وقانون",
  "passages": [
   {
    "id": "b2d7p1",
    "title": "مسودة وعمل",
    "topic": "",
    "text": "I wrote the first draft of the letter. Do not drag the box on the floor. There was a dramatic change in the weather. She will edit the report tonight. This is the second edition of the book. The new system is more efficient. An elderly woman asked for help. The members will elect a new chief. We looked elsewhere for a cheaper flat. New problems emerge every week.",
    "targets": [
     "draft",
     "drag",
     "dramatic",
     "edit",
     "edition",
     "efficient",
     "elderly",
     "elect",
     "elsewhere",
     "emerge"
    ],
    "ar": {
     "draft": "مسودة",
     "drag": "يجر",
     "dramatic": "دراماتيكي",
     "edit": "يحرر",
     "edition": "طبعة",
     "efficient": "سريع وشغال",
     "elderly": "كبير في السن",
     "elect": "ينتخب",
     "elsewhere": "في مكان آخر",
     "emerge": "تظهر"
    }
   },
   {
    "id": "b2d7p2",
    "title": "مشاعر وتأكيد",
    "topic": "",
    "text": "It was an emotional day for the family. The teacher puts emphasis on speaking. I must emphasize that this is urgent. This app can enable you to work from home. You can encounter problems with the old printer. They will engage a new driver next month. Good light can enhance the photo. I sent an enquiry about the price. Please ensure that the door is closed. The students showed real enthusiasm.",
    "targets": [
     "emotional",
     "emphasis",
     "emphasize",
     "enable",
     "encounter",
     "engage",
     "enhance",
     "enquiry",
     "ensure",
     "enthusiasm"
    ],
    "ar": {
     "emotional": "عاطفي",
     "emphasis": "تشديد",
     "emphasize": "يشدد على",
     "enable": "يمكن",
     "encounter": "يقابل",
     "engage": "يوظف",
     "enhance": "يحسن",
     "enquiry": "استفسار",
     "ensure": "يضمن",
     "enthusiasm": "حماس"
    }
   },
   {
    "id": "b2d7p3",
    "title": "حماس وقانون",
    "topic": "",
    "text": "He is enthusiastic about the new plan. The entire street was without water. I entirely agree with your answer. They want to establish a small school. The estate has twenty houses. I estimate the cost at two hundred pounds. We need an ethical answer to this problem. The team will evaluate the results. The film shows evil people and good people. The examination takes two hours.",
    "targets": [
     "enthusiastic",
     "entire",
     "entirely",
     "establish",
     "estate",
     "estimate",
     "ethical",
     "evaluate",
     "evil",
     "examination"
    ],
    "ar": {
     "enthusiastic": "متحمس",
     "entire": "كامل",
     "entirely": "تماماً",
     "establish": "يؤسس",
     "estate": "مجموعة مباني",
     "estimate": "يقدّر",
     "ethical": "أخلاقي",
     "evaluate": "يقيّم",
     "evil": "شر",
     "examination": "امتحان"
    }
   }
  ]
 },
 {
  "n": 8,
  "label": "يوم 8",
  "note": "B2: إدارة وفشل واكتشاف",
  "passages": [
   {
    "id": "b2d8p1",
    "title": "عذر وإدارة",
    "topic": "",
    "text": "That is not a good excuse for being late. The executive will visit the factory. They believe in the existence of water there. The result was above my expectation. Travel is the biggest expense for us. The exploration of the desert took a month. The report will expose the real cost. They will extend the road to the village. I agree with you to some extent. We need an external opinion.",
    "targets": [
     "excuse",
     "executive",
     "existence",
     "expectation",
     "expense",
     "exploration",
     "expose",
     "extend",
     "extent",
     "external"
    ],
    "ar": {
     "excuse": "عذر",
     "executive": "تنفيذي",
     "existence": "وجود",
     "expectation": "توقع",
     "expense": "مصروف",
     "exploration": "استكشاف",
     "expose": "يفضح",
     "extend": "يمدد",
     "extent": "مدى",
     "external": "خارجي"
    }
   },
   {
    "id": "b2d8p2",
    "title": "فشل وتمويل",
    "topic": "",
    "text": "It was an extraordinary night. The hospital has a new facility for children. The failure of the plan was clear. She has faith in her team. The fault is in the old cable. A white feather fell on the grass. The school fee is paid every term. Please send your feedback about the app. A fellow from my office helped me. He works in finance at the bank.",
    "targets": [
     "extraordinary",
     "facility",
     "failure",
     "faith",
     "fault",
     "feather",
     "fee",
     "feedback",
     "fellow",
     "finance"
    ],
    "ar": {
     "extraordinary": "غير عادي",
     "facility": "منشأة",
     "failure": "فشل",
     "faith": "إيمان",
     "fault": "عيب",
     "feather": "ريشة",
     "fee": "مصاريف",
     "feedback": "تقييم",
     "fellow": "زميل",
     "finance": "تمويل"
    }
   },
   {
    "id": "b2d8p3",
    "title": "اكتشاف ومزاج",
    "topic": "",
    "text": "The finding of the study surprised doctors. The manager was firm about the date. The flame of the candle moved in the wind. A flash came from the window. The hours here are flexible. The wood can float on the water. We bought a folding table for the kitchen. Please forgive me for the delay. The former manager lives in Aswan. He made a fortune from a small shop.",
    "targets": [
     "finding",
     "firm",
     "flame",
     "flash",
     "flexible",
     "float",
     "folding",
     "forgive",
     "former",
     "fortune"
    ],
    "ar": {
     "finding": "اكتشاف",
     "firm": "حازم",
     "flame": "لهب",
     "flash": "وميض",
     "flexible": "مرن",
     "float": "يطفو",
     "folding": "قابل للطي",
     "forgive": "يغفر",
     "former": "سابق",
     "fortune": "ثروة"
    }
   }
  ]
 },
 {
  "n": 9,
  "label": "يوم 9",
  "note": "B2: حرية وتمويل وتردد",
  "passages": [
   {
    "id": "b2d9p1",
    "title": "حرية وتمويل",
    "topic": "",
    "text": "They found the key under the table. Freedom of speech is important. The frequency of the buses is low at night. The room is fully ready. They will fund the new library. Water is a fundamental need. The funding of the school comes from the city. The plan is late; furthermore, it is expensive. You can gain a lot from this course. A gang stole two cars last night.",
    "targets": [
     "found",
     "freedom",
     "frequency",
     "fully",
     "fund",
     "fundamental",
     "funding",
     "furthermore",
     "gain",
     "gang"
    ],
    "ar": {
     "found": "وجد",
     "freedom": "حرية",
     "frequency": "معدل التكرار",
     "fully": "بالكامل",
     "fund": "يموّل",
     "fundamental": "أساسي",
     "funding": "تمويل",
     "furthermore": "وكمان",
     "gain": "يكسب",
     "gang": "عصابة"
    }
   },
   {
    "id": "b2d9p2",
    "title": "نوع وحكم",
    "topic": "",
    "text": "The form asks for your gender. The new road will generate more jobs. I like this genre of music. The city will govern the new district. Grab your coat; it is cold outside. The pain will gradually go away. They live in a grand old house. She received a grant for her studies. The shop gives a two-year guarantee. The handle of the door is broken.",
    "targets": [
     "gender",
     "generate",
     "genre",
     "govern",
     "grab",
     "gradually",
     "grand",
     "grant",
     "guarantee",
     "handle"
    ],
    "ar": {
     "gender": "نوع",
     "generate": "يولّد",
     "genre": "نوع فني",
     "govern": "يحكم",
     "grab": "يمسك",
     "gradually": "تدريجياً",
     "grand": "فخم",
     "grant": "منحة",
     "guarantee": "ضمان",
     "handle": "مقبض"
    }
   },
   {
    "id": "b2d9p3",
    "title": "ضرر وإيمان",
    "topic": "",
    "text": "Too much sun can harm your skin. This smoke is harmful for children. The hearing will be next Tuesday. They believe in heaven. My heel hurts after the long walk. The heat was like hell. Do not hesitate to ask me. The tree is hollow inside. The mosque is a holy place. It is an honour to work with her.",
    "targets": [
     "harm",
     "harmful",
     "hearing",
     "heaven",
     "heel",
     "hell",
     "hesitate",
     "hollow",
     "holy",
     "honour"
    ],
    "ar": {
     "harm": "يضر",
     "harmful": "ضار",
     "hearing": "جلسة استماع",
     "heaven": "الجنة",
     "heel": "كعب",
     "hell": "جحيم",
     "hesitate": "يتردد",
     "hollow": "أجوف",
     "holy": "مقدس",
     "honour": "شرف"
    }
   }
  ]
 },
 {
  "n": 10,
  "label": "يوم 10",
  "note": "B2: بيت وإصابة وخطة",
  "passages": [
   {
    "id": "b2d10p1",
    "title": "بيت وعمل",
    "topic": "",
    "text": "Every household pays for water. Housing in the city is expensive. He is a humorous speaker. She has a good sense of humour. Hunting is not allowed in this park. Let me illustrate the idea with a drawing. The book has a clear illustration on every page. Children have a strong imagination. He was impatient with the slow service. Do you imply that I am wrong?",
    "targets": [
     "household",
     "housing",
     "humorous",
     "humour",
     "hunting",
     "illustrate",
     "illustration",
     "imagination",
     "impatient",
     "imply"
    ],
    "ar": {
     "household": "أهل البيت",
     "housing": "إسكان",
     "humorous": "دمه خفيف",
     "humour": "مزاح",
     "hunting": "صيد",
     "illustrate": "يوضح برسم",
     "illustration": "رسمة توضيحية",
     "imagination": "خيال",
     "impatient": "ما عندوش صبر",
     "imply": "يعني ضمناً"
    }
   },
   {
    "id": "b2d10p2",
    "title": "فرض وإصابة",
    "topic": "",
    "text": "The city will impose a new tax on cars. I want to impress the manager in the interview. She was impressed by the new school. The shelf is one inch too long. The incident happened near the market. His income grew last year. The weather is increasingly hot. The industrial area is outside the city. The infection is in his leg. Please inform me when the order arrives.",
    "targets": [
     "impose",
     "impress",
     "impressed",
     "inch",
     "incident",
     "income",
     "increasingly",
     "industrial",
     "infection",
     "inform"
    ],
    "ar": {
     "impose": "يفرض",
     "impress": "يبهر",
     "impressed": "معجب",
     "inch": "بوصة",
     "incident": "حادثة",
     "income": "دخل",
     "increasingly": "أكتر وأكتر",
     "industrial": "صناعي",
     "infection": "عدوى",
     "inform": "يخبر"
    }
   },
   {
    "id": "b2d10p3",
    "title": "خطة ورأي",
    "topic": "",
    "text": "My initial answer was wrong. Initially, the plan looked simple. This is a good initiative for the school. The inner room has no window. I sent an inquiry about the course. Her book gives real insight into the market. I insist that you take a rest. Good teachers inspire their students. They will install the new machine on Monday. This is one instance of a bigger problem.",
    "targets": [
     "initial",
     "initially",
     "initiative",
     "inner",
     "inquiry",
     "insight",
     "insist",
     "inspire",
     "install",
     "instance"
    ],
    "ar": {
     "initial": "أولي",
     "initially": "في البداية",
     "initiative": "مبادرة",
     "inner": "داخلي",
     "inquiry": "استفسار",
     "insight": "فكرة عميقة",
     "insist": "يصر",
     "inspire": "يلهم",
     "install": "يثبت",
     "instance": "مثال"
    }
   }
  ]
 },
 {
  "n": 11,
  "label": "يوم 11",
  "note": "B2: مؤسسة وعدالة ودوري",
  "passages": [
   {
    "id": "b2d11p1",
    "title": "مؤسسة وتأمين",
    "topic": "",
    "text": "He teaches at a language institute. The bank is an old institution. The car insurance costs more this year. The money was intended for the school. There was intense heat last week. The internal door is always locked. Can you interpret this sentence for me? Please do not interrupt the speaker. The investigation took three weeks. This shop is a good investment.",
    "targets": [
     "institute",
     "institution",
     "insurance",
     "intended",
     "intense",
     "internal",
     "interpret",
     "interrupt",
     "investigation",
     "investment"
    ],
    "ar": {
     "institute": "معهد",
     "institution": "مؤسسة",
     "insurance": "تأمين",
     "intended": "منوي",
     "intense": "شديد",
     "internal": "داخلي",
     "interpret": "يفسر",
     "interrupt": "يقاطع",
     "investigation": "تحقيق",
     "investment": "استثمار"
    }
   },
   {
    "id": "b2d11p2",
    "title": "حكم ودوري",
    "topic": "",
    "text": "The children jumped with joy. I trust her judgement. He is a junior member of the team. The family asked for justice. Nothing can justify this delay. The farm needs more labour in summer. The landscape here is beautiful. The work is largely finished. They will launch the new phone in May. The team needs strong leadership.",
    "targets": [
     "joy",
     "judgement",
     "junior",
     "justice",
     "justify",
     "labour",
     "landscape",
     "largely",
     "launch",
     "leadership"
    ],
    "ar": {
     "joy": "مرح",
     "judgement": "حكم",
     "junior": "مبتدئ",
     "justice": "عدالة",
     "justify": "يبرر",
     "labour": "عمالة",
     "landscape": "منظر طبيعي",
     "largely": "بشكل كبير",
     "launch": "يطلق",
     "leadership": "قيادة"
    }
   },
   {
    "id": "b2d11p3",
    "title": "دوري ورخصة",
    "topic": "",
    "text": "Our team is top of the league. He is tall and lean. You need a licence to drive a taxi. The seats are limited, so book early. The market is lively on Fridays. The truck carried a heavy load. She took a loan to open the shop. That is a logical answer. We need a long-term plan for the farm. This button is loose.",
    "targets": [
     "league",
     "lean",
     "licence",
     "limited",
     "lively",
     "load",
     "loan",
     "logical",
     "long-term",
     "loose"
    ],
    "ar": {
     "league": "دوري",
     "lean": "نحيف",
     "licence": "رخصة",
     "limited": "محدود",
     "lively": "حيوي",
     "load": "حمل",
     "loan": "قرض",
     "logical": "منطقي",
     "long-term": "طويل المدى",
     "loose": "مرتخي"
    }
   }
  ]
 },
 {
  "n": 12,
  "label": "يوم 12",
  "note": "B2: جسم وقياس ومزج",
  "passages": [
   {
    "id": "b2d12p1",
    "title": "أرض وعمل",
    "topic": "",
    "text": "The lord owned all the land here. Please lower the price a little. Smoking is bad for the lung. It is hard to maintain this old house. The majority of students passed. A mass of people waited outside. The new bridge is massive. It takes years to master a language. They wore matching shirts. The maximum speed here is sixty.",
    "targets": [
     "lord",
     "lower",
     "lung",
     "maintain",
     "majority",
     "mass",
     "massive",
     "master",
     "matching",
     "maximum"
    ],
    "ar": {
     "lord": "سيد",
     "lower": "يقلل",
     "lung": "رئة",
     "maintain": "يحافظ على",
     "majority": "الأغلبية",
     "mass": "كتلة",
     "massive": "ضخم",
     "master": "يتقن",
     "matching": "مطابق",
     "maximum": "أقصى"
    }
   },
   {
    "id": "b2d12p2",
    "title": "قياس وجيش",
    "topic": "",
    "text": "The bus is the cheapest means of travel. Take the measurement of the window. The ice will melt in the sun. The military built a new road. This water is full of mineral salts. The minimum age is eighteen. The minister visited the school. It was a minor problem. Only a minority of people agreed. Their mission is to save water.",
    "targets": [
     "means",
     "measurement",
     "melt",
     "military",
     "mineral",
     "minimum",
     "minister",
     "minor",
     "minority",
     "mission"
    ],
    "ar": {
     "means": "وسيلة",
     "measurement": "قياس",
     "melt": "يذوب",
     "military": "جيش",
     "mineral": "معدن",
     "minimum": "أقل حد",
     "minister": "وزير",
     "minor": "صغير",
     "minority": "أقلية",
     "mission": "مهمة"
    }
   },
   {
    "id": "b2d12p3",
    "title": "مزج وغموض",
    "topic": "",
    "text": "The class is mixed in age. We must modify the plan a little. The doctor will monitor his heart. It is a moral question, not a legal one. The motor of the fan is broken. They will mount the new sign today. The word has multiple meanings. Multiply the number by two. A mysterious man called the office. Her desk is always neat.",
    "targets": [
     "mixed",
     "modify",
     "monitor",
     "moral",
     "motor",
     "mount",
     "multiple",
     "multiply",
     "mysterious",
     "neat"
    ],
    "ar": {
     "mixed": "مختلط",
     "modify": "يعدل",
     "monitor": "يراقب",
     "moral": "أخلاقي",
     "motor": "محرك",
     "mount": "يثبت",
     "multiple": "عديد",
     "multiply": "يضاعف",
     "mysterious": "غامض",
     "neat": "مرتب"
    }
   }
  ]
 },
 {
  "n": 13,
  "label": "يوم 13",
  "note": "B2: واجب وجريمة ونتيجة",
  "passages": [
   {
    "id": "b2d13p1",
    "title": "عصب وواجب",
    "topic": "",
    "text": "The nerve in my arm hurts. It was raining; nevertheless, we walked. The traffic was a nightmare. I have no notion of the price. Numerous people came to the opening. Drivers must obey the rules. Our objective is to finish this week. It is an obligation, not a choice. His observation about the market was right. The teacher will observe the class.",
    "targets": [
     "nerve",
     "nevertheless",
     "nightmare",
     "notion",
     "numerous",
     "obey",
     "objective",
     "obligation",
     "observation",
     "observe"
    ],
    "ar": {
     "nerve": "عصب",
     "nevertheless": "ومع كده",
     "nightmare": "كابوس",
     "notion": "تصور",
     "numerous": "عديد",
     "obey": "يطيع",
     "objective": "هدف",
     "obligation": "التزام",
     "observation": "ملاحظة",
     "observe": "يراقب"
    }
   },
   {
    "id": "b2d13p2",
    "title": "حصول وجريمة",
    "topic": "",
    "text": "You must obtain a permit first. We occasionally eat outside. It is an offence to park here. I did not mean to offend you. His words were offensive to the family. The opening of the shop is on Friday. Two machines operate day and night. My opponent played very well. Many people oppose the new road. The workers are opposed to the plan.",
    "targets": [
     "obtain",
     "occasionally",
     "offence",
     "offend",
     "offensive",
     "opening",
     "operate",
     "opponent",
     "oppose",
     "opposed"
    ],
    "ar": {
     "obtain": "يحصل على",
     "occasionally": "أحياناً",
     "offence": "جريمة",
     "offend": "يسيء",
     "offensive": "جارح",
     "opening": "افتتاح",
     "operate": "تشتغل",
     "opponent": "منافس",
     "oppose": "يعارض",
     "opposed": "ضد"
    }
   },
   {
    "id": "b2d13p3",
    "title": "مصدر ونتيجة",
    "topic": "",
    "text": "The opposition asked for a vote. The heart is an important organ. The origin of the word is Greek. Write it down; otherwise you will forget. The outcome of the meeting was good. The outer wall needs paint. He gave me an outline of the plan. The overall result is positive. I owe him fifty pounds. He walked at a slow pace.",
    "targets": [
     "opposition",
     "organ",
     "origin",
     "otherwise",
     "outcome",
     "outer",
     "outline",
     "overall",
     "owe",
     "pace"
    ],
    "ar": {
     "opposition": "المعارضة",
     "organ": "جهاز",
     "origin": "أصل",
     "otherwise": "وإلا",
     "outcome": "نتيجة",
     "outer": "خارجي",
     "outline": "خطوط عريضة",
     "overall": "بشكل عام",
     "owe": "مديون بـ",
     "pace": "خطوة"
    }
   }
  ]
 },
 {
  "n": 14,
  "label": "يوم 14",
  "note": "B2: لجنة وظاهرة ومدح",
  "passages": [
   {
    "id": "b2d14p1",
    "title": "لجنة وبرلمان",
    "topic": "",
    "text": "A panel of three teachers read the work. The parliament will vote tomorrow. Every participant received a paper. The plan is partly ready. There is a narrow passage behind the shop. My father receives a small pension. She found a permanent job. You need a permit to build here. From my perspective, the plan is fair. The first phase of the work is done.",
    "targets": [
     "panel",
     "parliament",
     "participant",
     "partly",
     "passage",
     "pension",
     "permanent",
     "permit",
     "perspective",
     "phase"
    ],
    "ar": {
     "panel": "لجنة",
     "parliament": "البرلمان",
     "participant": "مشارك",
     "partly": "جزئياً",
     "passage": "ممر",
     "pension": "معاش",
     "permanent": "دائم",
     "permit": "تصريح",
     "perspective": "وجهة نظر",
     "phase": "مرحلة"
    }
   },
   {
    "id": "b2d14p2",
    "title": "ظاهرة وفلسفة",
    "topic": "",
    "text": "This weather is a strange phenomenon. His philosophy of work is simple. There is a pile of books on the floor. The players ran onto the pitch. The answer is plain and simple. She pointed at the map. The popularity of the app grew fast. This question can pose a real problem. They possess two small farms. She has great potential as a writer.",
    "targets": [
     "phenomenon",
     "philosophy",
     "pile",
     "pitch",
     "plain",
     "pointed",
     "popularity",
     "pose",
     "possess",
     "potential"
    ],
    "ar": {
     "phenomenon": "ظاهرة",
     "philosophy": "فلسفة",
     "pile": "كومة",
     "pitch": "ملعب",
     "plain": "واضح",
     "pointed": "أشار",
     "popularity": "شعبية",
     "pose": "يطرح",
     "possess": "يمتلك",
     "potential": "إمكانية"
    }
   },
   {
    "id": "b2d14p3",
    "title": "مدح وحمل",
    "topic": "",
    "text": "The teacher gave him praise for his work. My sister is pregnant and very happy. The preparation for the exam took a week. Your presence at the meeting is important. We must preserve the old buildings. The prime minister visited the city. Honesty is a principle, not a habit. Safety is our first priority. Everyone needs some privacy. The procedure for a loan is simple.",
    "targets": [
     "praise",
     "pregnant",
     "preparation",
     "presence",
     "preserve",
     "prime",
     "principle",
     "priority",
     "privacy",
     "procedure"
    ],
    "ar": {
     "praise": "مدح",
     "pregnant": "حامل",
     "preparation": "تحضير",
     "presence": "حضور",
     "preserve": "يحافظ على",
     "prime": "رئيس الوزراء",
     "principle": "مبدأ",
     "priority": "أولوية",
     "privacy": "خصوصية",
     "procedure": "إجراءات"
    }
   }
  ]
 },
 {
  "n": 15,
  "label": "يوم 15",
  "note": "B2: دليل وشراء وتنظيم",
  "passages": [
   {
    "id": "b2d15p1",
    "title": "دليل واقتراح",
    "topic": "",
    "text": "I need proof that you paid. The proposal was accepted by the manager. I propose a short meeting tomorrow. The prospect of a new job excited him. The wall gives protection from the wind. The psychologist spoke to the children. She studies psychology at university. The publication of the book is next month. Every pupil received a new book. Keep the receipt for your purchase.",
    "targets": [
     "proof",
     "proposal",
     "propose",
     "prospect",
     "protection",
     "psychologist",
     "psychology",
     "publication",
     "pupil",
     "purchase"
    ],
    "ar": {
     "proof": "دليل",
     "proposal": "اقتراح",
     "propose": "يقترح",
     "prospect": "فرصة محتملة",
     "protection": "حماية",
     "psychologist": "عالم نفسي",
     "psychology": "علم النفس",
     "publication": "نشر",
     "pupil": "تلميذ",
     "purchase": "عملية شراء"
    }
   },
   {
    "id": "b2d15p2",
    "title": "شراء وسرعة",
    "topic": "",
    "text": "This is pure water, not from the tap. He wants to pursue a career in design. The school is high in the national rank. There was a rapid change in the market. Prices are rising rapidly. The factory buys raw materials from the farm. We need a realistic plan, not a dream. The price is reasonable for this quality. I cannot recall his name. He will recover in two weeks.",
    "targets": [
     "pure",
     "pursue",
     "rank",
     "rapid",
     "rapidly",
     "raw",
     "realistic",
     "reasonable",
     "recall",
     "recover"
    ],
    "ar": {
     "pure": "نقي",
     "pursue": "يسعى إلى",
     "rank": "ترتيب",
     "rapid": "سريع",
     "rapidly": "بسرعة",
     "raw": "خام",
     "realistic": "واقعي",
     "reasonable": "معقول",
     "recall": "يتذكر",
     "recover": "يتعافى"
    }
   },
   {
    "id": "b2d15p3",
    "title": "تخفيض وتنظيم",
    "topic": "",
    "text": "The shop gave a small reduction. I regard her as a friend. The regional office is in Alexandria. Please register your name at the desk. I regret my answer at the meeting. The new regulation starts in June. The flat is relatively cheap. Please send only relevant papers. It was a relief to hear the news. You can rely on this old car.",
    "targets": [
     "reduction",
     "regard",
     "regional",
     "register",
     "regret",
     "regulation",
     "relatively",
     "relevant",
     "relief",
     "rely"
    ],
    "ar": {
     "reduction": "تخفيض",
     "regard": "يعتبر",
     "regional": "إقليمي",
     "register": "يسجل",
     "regret": "يندم",
     "regulation": "لائحة",
     "relatively": "نسبياً",
     "relevant": "متعلق بالموضوع",
     "relief": "ارتياح",
     "rely": "يعتمد"
    }
   }
  ]
 },
 {
  "n": 16,
  "label": "يوم 16",
  "note": "B2: سمعة وثورة وقمر",
  "passages": [
   {
    "id": "b2d16p1",
    "title": "سمعة وشرط",
    "topic": "",
    "text": "His remark about the price was fair. The representative of the company called me. The shop has a good reputation. Experience is a requirement for this job. The team will rescue the lost walkers. I reserve a table for Friday. Every resident received a letter. I cannot resist this cake. We must resolve this problem today. This town is a summer resort.",
    "targets": [
     "remark",
     "representative",
     "reputation",
     "requirement",
     "rescue",
     "reserve",
     "resident",
     "resist",
     "resolve",
     "resort"
    ],
    "ar": {
     "remark": "ملاحظة",
     "representative": "ممثل",
     "reputation": "سمعة",
     "requirement": "شرط",
     "rescue": "ينقذ",
     "reserve": "يحجز",
     "resident": "ساكن",
     "resist": "يقاوم",
     "resolve": "يحل",
     "resort": "منتجع"
    }
   },
   {
    "id": "b2d16p2",
    "title": "احتفاظ وثورة",
    "topic": "",
    "text": "The old walls retain the heat. The report will reveal the truth. The revolution changed the country. He received a reward for his work. The rhythm of the song is simple. We must get rid of this old chair. The root of the tree is deep. Do not rub your eyes. The tyres are made of rubber. Life in rural areas is quieter.",
    "targets": [
     "retain",
     "reveal",
     "revolution",
     "reward",
     "rhythm",
     "rid",
     "root",
     "rub",
     "rubber",
     "rural"
    ],
    "ar": {
     "retain": "يحتفظ",
     "reveal": "يكشف",
     "revolution": "ثورة",
     "reward": "مكافأة",
     "rhythm": "إيقاع",
     "rid": "يتخلص",
     "root": "جذر",
     "rub": "يفرك",
     "rubber": "مطاط",
     "rural": "ريفي"
    }
   },
   {
    "id": "b2d16p3",
    "title": "قمر وشاشة",
    "topic": "",
    "text": "Do not rush; we have time. The satellite sends pictures of the weather. The customer was satisfied with the service. This answer will not satisfy the teacher. The saving on the bill was small. The scale of the problem is large. The scheme gives free books to pupils. The children scream with joy. He works in the health sector. The building is secure at night.",
    "targets": [
     "rush",
     "satellite",
     "satisfied",
     "satisfy",
     "saving",
     "scale",
     "scheme",
     "scream",
     "sector",
     "secure"
    ],
    "ar": {
     "rush": "يستعجل",
     "satellite": "قمر صناعي",
     "satisfied": "راضي",
     "satisfy": "يرضي",
     "saving": "توفير",
     "scale": "حجم",
     "scheme": "مخطط",
     "scream": "يصرخ",
     "sector": "قطاع",
     "secure": "آمن"
    }
   }
  ]
 },
 {
  "n": 17,
  "label": "يوم 17",
  "note": "B2: اختيار وظل وصمت",
  "passages": [
   {
    "id": "b2d17p1",
    "title": "اختيار وحساسية",
    "topic": "",
    "text": "They seek a quiet flat near the school. Please select two photos from the list. The shop has a wide selection of tea. The self is not easy to describe. She is a senior manager in the bank. This is a sensitive subject for the family. Put the photos in the right sequence. The session starts at ten. They want to settle in a small town. The storm was severe last night.",
    "targets": [
     "seek",
     "select",
     "selection",
     "self",
     "senior",
     "sensitive",
     "sequence",
     "session",
     "settle",
     "severe"
    ],
    "ar": {
     "seek": "يبحث عن",
     "select": "يختار",
     "selection": "تشكيلة",
     "self": "النفس",
     "senior": "أقدم",
     "sensitive": "حساس",
     "sequence": "تسلسل",
     "session": "جلسة",
     "settle": "يستقر",
     "severe": "شديد"
    }
   },
   {
    "id": "b2d17p2",
    "title": "ظل وخوف",
    "topic": "",
    "text": "We sat in the shade of the tree. The shadow of the wall is long. The water is shallow near the beach. It is a shame that he left early. The bus stop gives shelter from the rain. The news was a shock to everyone. We were shocked by the price. The shooting stopped after one hour. The police heard a shot at night. There was a significant change in the plan.",
    "targets": [
     "shade",
     "shadow",
     "shallow",
     "shame",
     "shelter",
     "shock",
     "shocked",
     "shooting",
     "shot",
     "significant"
    ],
    "ar": {
     "shade": "ظل",
     "shadow": "خيال وظل",
     "shallow": "ضحل",
     "shame": "عار",
     "shelter": "مأوى",
     "shock": "صدمة",
     "shocked": "مصدوم",
     "shooting": "إطلاق نار",
     "shot": "طلقة",
     "significant": "مهم"
    }
   },
   {
    "id": "b2d17p3",
    "title": "صمت وحرير",
    "topic": "",
    "text": "The price dropped significantly this week. There was a long silence after the question. She wore a silk dress. Please accept my sincere thanks. The children slide down the hill. There is a slight difference between the two. Be careful; the floor is wet and you can slip. The house stands on a steep slope. They installed solar panels on the roof. The test was somewhat difficult.",
    "targets": [
     "significantly",
     "silence",
     "silk",
     "sincere",
     "slide",
     "slight",
     "slip",
     "slope",
     "solar",
     "somewhat"
    ],
    "ar": {
     "significantly": "بشكل كبير",
     "silence": "صمت",
     "silk": "حرير",
     "sincere": "صادق النية",
     "slide": "ينزلق",
     "slight": "طفيف",
     "slip": "ينزلق",
     "slope": "منحدر",
     "solar": "شمسي",
     "somewhat": "شوية"
    }
   }
  ]
 },
 {
  "n": 18,
  "label": "يوم 18",
  "note": "B2: نوع وحديد ومحيط",
  "passages": [
   {
    "id": "b2d18p1",
    "title": "روح ونوع",
    "topic": "",
    "text": "Music is good for the soul. The specialist looked at my knee. This species of bird is rare here. The place has a spiritual feeling. They will split the bill between them. The bank is the sponsor of the match. The table is stable and strong. Do not stare at people on the bus. The status of the order is not clear. The steady rain lasted two days.",
    "targets": [
     "soul",
     "specialist",
     "species",
     "spiritual",
     "split",
     "sponsor",
     "stable",
     "stare",
     "status",
     "steady"
    ],
    "ar": {
     "soul": "روح",
     "specialist": "متخصص",
     "species": "أنواع",
     "spiritual": "روحاني",
     "split": "يقسم",
     "sponsor": "راعي",
     "stable": "مستقر",
     "stare": "يحدق",
     "status": "حالة",
     "steady": "منتظم"
    }
   },
   {
    "id": "b2d18p2",
    "title": "حديد وامتحان",
    "topic": "",
    "text": "The bridge is made of steel. The street is steep near the church. The table is sticky after the meal. The shop has no stock of this size. A small stream runs behind the house. Stretch your arms before you run. The teacher is strict about time. The workers will strike next week. He will struggle with the new language. Please submit the form before Friday.",
    "targets": [
     "steel",
     "steep",
     "sticky",
     "stock",
     "stream",
     "stretch",
     "strict",
     "strike",
     "struggle",
     "submit"
    ],
    "ar": {
     "steel": "صلب",
     "steep": "شديد الانحدار",
     "sticky": "لزج",
     "stock": "مخزون",
     "stream": "جدول ماء",
     "stretch": "يمد",
     "strict": "حازم",
     "strike": "يضرب عن العمل",
     "struggle": "يكافح",
     "submit": "يقدم"
    }
   },
   {
    "id": "b2d18p3",
    "title": "جراحة ومحيط",
    "topic": "",
    "text": "The sum of the two numbers is ten. The surgery was a success. Trees surround the old house. The surrounding villages have no water. The police stopped a suspect near the bank. I swear that I am telling the truth. Please sweep the floor after dinner. She sent a message of sympathy to the family. My grandmother tells a tale every night. The water tank is on the roof.",
    "targets": [
     "sum",
     "surgery",
     "surround",
     "surrounding",
     "suspect",
     "swear",
     "sweep",
     "sympathy",
     "tale",
     "tank"
    ],
    "ar": {
     "sum": "مجموع",
     "surgery": "جراحة",
     "surround": "يطوق",
     "surrounding": "المحيطة",
     "suspect": "مشتبه به",
     "swear": "يقسم",
     "sweep": "يكنس",
     "sympathy": "تعاطف",
     "tale": "حكاية",
     "tank": "صهريج"
    }
   }
  ]
 },
 {
  "n": 19,
  "label": "يوم 19",
  "note": "B2: علاج وخطر وكون",
  "passages": [
   {
    "id": "b2d19p1",
    "title": "علاج وخطر",
    "topic": "",
    "text": "A tear ran down her face. This is a temporary job for two months. He needs therapy for his back. The storm is a threat to the small boats. Dark clouds threaten rain tonight. The road was closed; thus we took the train. Her tone was calm and clear. The exam was tough this year. They will transfer the money on Monday. The new lights transform the street.",
    "targets": [
     "tear",
     "temporary",
     "therapy",
     "threat",
     "threaten",
     "thus",
     "tone",
     "tough",
     "transfer",
     "transform"
    ],
    "ar": {
     "tear": "دمعة",
     "temporary": "مؤقت",
     "therapy": "علاج",
     "threat": "تهديد",
     "threaten": "يهدد",
     "thus": "وبكده",
     "tone": "نبرة",
     "tough": "قاسي",
     "transfer": "ينقل",
     "transform": "يغير تماماً"
    }
   },
   {
    "id": "b2d19p2",
    "title": "محاكمة وسفر",
    "topic": "",
    "text": "The transition to the new system was smooth. The trial starts next week. The city has a tropical climate. I am truly grateful for your help. You can trust this old doctor. He whistled a simple tune. The train went through a long tunnel. Ultimately, the choice is yours. He was unconscious after the fall. The visit was unexpected but welcome.",
    "targets": [
     "transition",
     "trial",
     "tropical",
     "truly",
     "trust",
     "tune",
     "tunnel",
     "ultimately",
     "unconscious",
     "unexpected"
    ],
    "ar": {
     "transition": "انتقال",
     "trial": "محاكمة",
     "tropical": "استوائي",
     "truly": "حقاً",
     "trust": "يثق",
     "tune": "لحن",
     "tunnel": "نفق",
     "ultimately": "في النهاية",
     "unconscious": "غير واعي",
     "unexpected": "غير متوقع"
    }
   },
   {
    "id": "b2d19p3",
    "title": "كون ومكان",
    "topic": "",
    "text": "This is a unique old building. The universe is very large. The writer is unknown in Egypt. Upon arrival, please call me. The upper floor is empty. Prices moved upwards this month. Urban life is faster than village life. I urge you to read the contract. The vaccine is free for children. Prices vary from shop to shop.",
    "targets": [
     "unique",
     "universe",
     "unknown",
     "upon",
     "upper",
     "upwards",
     "urban",
     "urge",
     "vaccine",
     "vary"
    ],
    "ar": {
     "unique": "مميز",
     "universe": "الكون",
     "unknown": "مجهول",
     "upon": "على",
     "upper": "العلوي",
     "upwards": "صعوداً",
     "urban": "مدني",
     "urge": "يحث",
     "vaccine": "لقاح",
     "vary": "يختلف"
    }
   }
  ]
 },
 {
  "n": 20,
  "label": "يوم 20",
  "note": "B2: مكان وثروة وحدود",
  "passages": [
   {
    "id": "b2d20p1",
    "title": "واسع ومكان",
    "topic": "",
    "text": "A vast desert lies behind the village. The venue of the match changed. We sent the papers via email. The victory came in the last minute. The film has too much violence. We had a virtual meeting on Monday. His vision for the city is clear. The display is a visual guide to the lesson. Sleep is vital for the body. This fruit is full of vitamin C.",
    "targets": [
     "vast",
     "venue",
     "via",
     "victory",
     "violence",
     "virtual",
     "vision",
     "visual",
     "vital",
     "vitamin"
    ],
    "ar": {
     "vast": "واسع",
     "venue": "مكان",
     "via": "عبر",
     "victory": "فوز",
     "violence": "عنف",
     "virtual": "افتراضي",
     "vision": "رؤية",
     "visual": "مرئي",
     "vital": "حيوي",
     "vitamin": "فيتامين"
    }
   },
   {
    "id": "b2d20p2",
    "title": "أجر وثروة",
    "topic": "",
    "text": "The volume of the music is too high. The wage is paid every Friday. His only weakness is sweets. The wealth of the country is in its people. He comes from a wealthy family. Sleep is good for your well-being. I like tea, whereas he likes coffee. You can sit wherever you like. The man whom I met was a doctor. This book is widely read in schools.",
    "targets": [
     "volume",
     "wage",
     "weakness",
     "wealth",
     "wealthy",
     "well-being",
     "whereas",
     "wherever",
     "whom",
     "widely"
    ],
    "ar": {
     "volume": "مقدار",
     "wage": "أجر",
     "weakness": "ضعف",
     "wealth": "ثروة",
     "wealthy": "ثري",
     "well-being": "صحة وراحة",
     "whereas": "في حين إن",
     "wherever": "أينما",
     "whom": "مَن",
     "widely": "على نطاق واسع"
    }
   },
   {
    "id": "b2d20p3",
    "title": "حياة برية وحدود",
    "topic": "",
    "text": "The park protects the local wildlife. She is willing to help us today. The wire of the fence is broken. It was a wise decision to wait. A witness saw the whole accident. The wound on his hand is small. Please wrap the glass in paper. Parking is not allowed in this zone.",
    "targets": [
     "wildlife",
     "willing",
     "wire",
     "wise",
     "witness",
     "wound",
     "wrap",
     "zone"
    ],
    "ar": {
     "wildlife": "حياة برية",
     "willing": "مستعد",
     "wire": "سلك",
     "wise": "حكيم",
     "witness": "شاهد",
     "wound": "جرح",
     "wrap": "يلف",
     "zone": "منطقة مخصصة"
    }
   }
  ]
 },
 {
  "n": 21,
  "label": "يوم 21",
  "note": "أول يوم: الشغل والتوظيف والشركات",
  "passages": [
   {
    "id": "b2bd1p1",
    "title": "التقديم على الشغل",
    "topic": "",
    "text": "The company opened its hiring in March and every applicant sent a short letter before the deadline. They wanted a skilled worker, not a famous one, because a good recruit learns the language of the office in a month. The workforce is young, and the workplace has a small kitchen and a garden. A new badge is printed for every person, and the placement of the desk follows the membership of the team.",
    "targets": [
     "applicant",
     "deadline",
     "skilled",
     "recruit",
     "workforce",
     "workplace",
     "badge",
     "placement",
     "membership"
    ],
    "ar": {
     "applicant": "متقدم للوظيفة",
     "deadline": "الموعد النهائي",
     "skilled": "ماهر",
     "recruit": "يوظّف شخص / موظف جديد",
     "workforce": "القوى العاملة / مجموع العاملين",
     "workplace": "مكان العمل",
     "badge": "شارة / كارنيه",
     "placement": "توزيع / مكان الشخص في الشغل",
     "membership": "العضوية"
    }
   },
   {
    "id": "b2bd1p2",
    "title": "بعد سنين في الشغل",
    "topic": "",
    "text": "After eleven years the promotion came with a small office and a bigger bill. The accountant showed him what the incentive added to his pay, and the motivation of the team was easy to see. A good manager can motivate people without a speech, but a fair salary does the same. He is ambitious, and he talks about retirement as a far country. If the work stops being interesting, he will resign before they ask him to.",
    "targets": [
     "promotion",
     "accountant",
     "incentive",
     "motivation",
     "motivate",
     "ambitious",
     "retirement",
     "resign"
    ],
    "ar": {
     "promotion": "ترقية",
     "accountant": "محاسب",
     "incentive": "حافز",
     "motivation": "الحافز / الدافع",
     "motivate": "يحفّز / يدفع للعمل",
     "ambitious": "طموح",
     "retirement": "التقاعد",
     "resign": "يستقيل"
    }
   },
   {
    "id": "b2bd1p3",
    "title": "شركة صغيرة",
    "topic": "",
    "text": "A consultant came to consult the two founders of the firm before the corporation bought it. The partnership was signed in a cafe, and the ownership of the name stayed with the family. An entrepreneur with a good idea still needs assistance with the paperwork, and someone has to assign the tasks. They accomplished more in one year than the old company did in five.",
    "targets": [
     "consultant",
     "consult",
     "founder",
     "firm",
     "corporation",
     "partnership",
     "ownership",
     "entrepreneur",
     "assistance",
     "assign",
     "accomplish"
    ],
    "ar": {
     "consultant": "مستشار / خبير بيقدّم رأي",
     "consult": "يستشير / ياخد رأي خبير",
     "founder": "مؤسس",
     "firm": "شركة / مؤسسة",
     "corporation": "شركة كبيرة / كيان تجاري",
     "partnership": "شراكة",
     "ownership": "الملكية",
     "entrepreneur": "رجل أعمال بيبدأ مشروع بنفسه",
     "assistance": "مساعدة",
     "assign": "يكلّف شخص بمهمة",
     "accomplish": "ينجز / يحقق"
    }
   }
  ]
 },
 {
  "n": 22,
  "label": "يوم 22",
  "note": "الفلوس والأسعار والسوق",
  "passages": [
   {
    "id": "b2bd2p1",
    "title": "في السوق",
    "topic": "",
    "text": "Nothing in the old market is affordable for a family of five, so people wait for the Friday bargain. A stall near the gate sells furniture, and the dealer asks for a deposit before he loads the truck. The fare to the city went up twice this year, and a refund takes a month. Nobody counts a dime any more; a coffee costs a buck, and the retail chains on the main road take the rest.",
    "targets": [
     "affordable",
     "bargain",
     "stall",
     "dealer",
     "deposit",
     "fare",
     "refund",
     "dime",
     "buck",
     "retail"
    ],
    "ar": {
     "affordable": "في متناول اليد / سعره معقول",
     "bargain": "صفقة رخيصة / يساوم",
     "stall": "كشك / بسطة",
     "dealer": "تاجر بيبيع ويشتري",
     "deposit": "مقدم حجز / عربون",
     "fare": "أجرة المواصلات",
     "refund": "استرداد فلوس",
     "dime": "عملة عشر سنتات",
     "buck": "دولار (بالعامية)",
     "retail": "البيع بالتجزئة"
    }
   },
   {
    "id": "b2bd2p2",
    "title": "الشركة والأرقام",
    "topic": "",
    "text": "The investor looked at the asset list before he signed. The revenue of the last year was good, but inflation made every cost higher, and the mortgage on the building took the rest. Trading stopped for a week in March. The margin is small, and any bill that can exceed it is an excessive risk, so the board checks the equivalent of one month of sales before it decides.",
    "targets": [
     "investor",
     "asset",
     "revenue",
     "inflation",
     "mortgage",
     "trading",
     "margin",
     "exceed",
     "excessive",
     "equivalent"
    ],
    "ar": {
     "investor": "مستثمر",
     "asset": "أصل / شيء له قيمة",
     "revenue": "الإيرادات",
     "inflation": "التضخم",
     "mortgage": "رهن عقاري / قرض بيت",
     "trading": "التجارة / البيع والشراء",
     "margin": "هامش الربح",
     "exceed": "يتجاوز الحد",
     "excessive": "مبالغ فيه / زيادة عن اللزوم",
     "equivalent": "معادل / بيساوي"
    }
   },
   {
    "id": "b2bd2p3",
    "title": "حظ وثروة",
    "topic": "",
    "text": "He bought a lottery ticket with the change in his pocket and spent the evening roughly planning what he would do. A billionaire in the same street owns a precious collection, and the treasure in the museum is only a small proportion of it. The difference between the two men is considerably smaller than people think: one worked for forty years, the other waited for a number. Both of them need a considerable amount of luck.",
    "targets": [
     "lottery",
     "billionaire",
     "precious",
     "treasure",
     "proportion",
     "roughly",
     "considerably",
     "considerable"
    ],
    "ar": {
     "lottery": "يانصيب",
     "billionaire": "ملياردير",
     "precious": "ثمين / غالي",
     "treasure": "كنز",
     "proportion": "نسبة",
     "roughly": "تقريبًا",
     "considerably": "بشكل كبير",
     "considerable": "كبير / معتبر"
    }
   }
  ]
 },
 {
  "n": 23,
  "label": "يوم 23",
  "note": "البيت والمدينة والمباني",
  "passages": [
   {
    "id": "b2bd3p1",
    "title": "بيت للإيجار",
    "topic": "",
    "text": "The rental in the suburb was cheap because the basement was wet and the corridor had no window. The accommodation comes with two rooms, and the owner agreed to accommodate a small family for a year. A ladder stands in the corridor, and a patch of damp on the wall grows every winter. Moving day is in April, and the sidewalk outside the building is broken.",
    "targets": [
     "rental",
     "suburb",
     "basement",
     "corridor",
     "accommodation",
     "accommodate",
     "ladder",
     "patch",
     "moving",
     "sidewalk"
    ],
    "ar": {
     "rental": "إيجار",
     "suburb": "ضاحية",
     "basement": "قبو / بدروم",
     "corridor": "ممر",
     "accommodation": "مكان إقامة / سكن",
     "accommodate": "يستوعب / يوفّر مكان",
     "ladder": "سلم",
     "patch": "رقعة / بقعة صغيرة",
     "moving": "الانتقال من بيت لبيت",
     "sidewalk": "رصيف"
    }
   },
   {
    "id": "b2bd3p2",
    "title": "المدينة والبناء",
    "topic": "",
    "text": "The plan will restore the old harbor and rebuild the terminal before the summer. The infrastructure of the lane behind the market is older than the framework of the new buildings, and the installation of new pipes will take a month. A monument near the shore will stay where it is, and the stone wall along the water will be repaired with the same material.",
    "targets": [
     "restore",
     "harbor",
     "rebuild",
     "terminal",
     "infrastructure",
     "lane",
     "framework",
     "installation",
     "monument",
     "shore"
    ],
    "ar": {
     "restore": "يرمّم ويرجّع زي الأول",
     "harbor": "ميناء",
     "rebuild": "يبني تاني",
     "terminal": "محطة نهاية الخط",
     "infrastructure": "البنية الأساسية",
     "lane": "حارة / طريق ضيق",
     "framework": "هيكل / إطار",
     "installation": "تركيب",
     "monument": "نصب تذكاري",
     "shore": "ساحل / شط"
    }
   },
   {
    "id": "b2bd3p3",
    "title": "ع البلد",
    "topic": "",
    "text": "An acre of land on the cliff costs more than a house in the town, because the view is worth it. The old castle was built with brick and stone, and its wall runs alongside the road that leads to the bay. The new building is vertical and grey, and the concrete of the first floor is still wet.",
    "targets": [
     "acre",
     "cliff",
     "castle",
     "brick",
     "alongside",
     "bay",
     "vertical",
     "concrete"
    ],
    "ar": {
     "acre": "فدان (وحدة مساحة)",
     "cliff": "جبل صخري عالي / هاوية",
     "castle": "قلعة",
     "brick": "طوب",
     "alongside": "جنب / على طول",
     "bay": "خليج",
     "vertical": "رأسي",
     "concrete": "خرسانة"
    }
   }
  ]
 },
 {
  "n": 24,
  "label": "يوم 24",
  "note": "القانون والمحاكم والجريمة",
  "passages": [
   {
    "id": "b2bd4p1",
    "title": "في المحكمة",
    "topic": "",
    "text": "The jury heard the case for two days. The offender had robbed a small shop twice, and the theft of a phone was the smallest charge. A cop on the corner saw the robbery and wrote it down. The fraud was worse than the robbery: he took money from twelve families. The judge said the crime was shocking and unacceptable, and sent him to jail for a year.",
    "targets": [
     "jury",
     "offender",
     "rob",
     "theft",
     "cop",
     "robbery",
     "fraud",
     "shocking",
     "unacceptable",
     "jail"
    ],
    "ar": {
     "jury": "هيئة المحلفين",
     "offender": "المذنب / اللي عمل الجريمة",
     "rob": "يسرق من حد",
     "theft": "سرقة",
     "cop": "شرطي",
     "robbery": "سطو / سرقة بالإكراه",
     "fraud": "نصب / احتيال مالي",
     "shocking": "صادم",
     "unacceptable": "مش مقبول",
     "jail": "السجن"
    }
   },
   {
    "id": "b2bd4p2",
    "title": "قانون الشارع",
    "topic": "",
    "text": "The city decided to restrict the demonstration to one street, and every protester had to stay behind a line. A new guideline will regulate how the police handle a crowd, and the rules forbid any use of force in a peaceful march. The restriction is strict: nobody can carry a sign after ten. A law that prohibits too much is a law that nobody follows.",
    "targets": [
     "restrict",
     "demonstration",
     "protester",
     "guideline",
     "regulate",
     "forbid",
     "restriction",
     "prohibit",
     "strictly"
    ],
    "ar": {
     "restrict": "يقيّد",
     "demonstration": "مظاهرة",
     "protester": "متظاهر",
     "guideline": "إرشاد / قاعدة عامة",
     "regulate": "ينظّم بقواعد",
     "forbid": "يمنع",
     "restriction": "قيد / تقييد",
     "prohibit": "يمنع قانونًا",
     "strictly": "بشدة / بحزم"
    }
   },
   {
    "id": "b2bd4p3",
    "title": "ورق واتهامات",
    "topic": "",
    "text": "The contract needs a signature on every page to be valid, and one exception is written in the terms: a verbal promise does not count. The lawyer says the case is not a conspiracy; it is a bias that nobody wrote down. A racist comment in the office is not a crime, but it can exclude a person from the team, and a racial joke in a meeting is still a racial joke.",
    "targets": [
     "signature",
     "valid",
     "exception",
     "terms",
     "conspiracy",
     "bias",
     "racist",
     "exclude",
     "racial"
    ],
    "ar": {
     "signature": "توقيع",
     "valid": "ساري / صحيح",
     "exception": "استثناء",
     "terms": "شروط",
     "conspiracy": "مؤامرة",
     "bias": "تحيّز",
     "racist": "عنصري",
     "exclude": "يستبعد",
     "racial": "عرقي"
    }
   }
  ]
 },
 {
  "n": 25,
  "label": "يوم 25",
  "note": "الأخبار والإعلام",
  "passages": [
   {
    "id": "b2bd5p1",
    "title": "خبر الليلة",
    "topic": "",
    "text": "The broadcaster opened its evening news with a story nobody else had. The coverage took eleven minutes, and a spokesman answered with one line. A spokeswoman for the company said the same thing an hour later, and the spokesperson of the ministry said nothing at all. The publicity was worse than the scandal, and the slogan of the channel changed the next morning. An editorial is where the paper says what it thinks, and real journalism costs money.",
    "targets": [
     "broadcaster",
     "coverage",
     "spokesman",
     "spokeswoman",
     "spokesperson",
     "publicity",
     "scandal",
     "slogan",
     "editorial",
     "journalism"
    ],
    "ar": {
     "broadcaster": "قناة أو محطة بث",
     "coverage": "التغطية",
     "spokesman": "المتحدث باسم",
     "spokeswoman": "متحدثة رسمية",
     "spokesperson": "المتحدث باسم الجهة",
     "publicity": "دعاية / تغطية إعلامية",
     "scandal": "فضيحة",
     "slogan": "شعار",
     "editorial": "مقال افتتاحي",
     "journalism": "الصحافة"
    }
   },
   {
    "id": "b2bd5p2",
    "title": "الورق والشاشة",
    "topic": "",
    "text": "The publishing house put a preview online before the screening, and the caption under the photo said one thing while the clip said another. The reporting was careful, briefly written and broadly fair. The rating of the paper went up in March, and nobody explained why.",
    "targets": [
     "publishing",
     "preview",
     "screening",
     "caption",
     "clip",
     "reporting",
     "briefly",
     "broadly",
     "rating"
    ],
    "ar": {
     "publishing": "النشر",
     "preview": "عرض مبدئي / معاينة",
     "screening": "عرض فيلم",
     "caption": "تعليق تحت الصورة",
     "clip": "مقطع قصير",
     "reporting": "التغطية / إعداد التقارير",
     "briefly": "باختصار",
     "broadly": "بشكل عام",
     "rating": "تقييم"
    }
   },
   {
    "id": "b2bd5p3",
    "title": "الجدل",
    "topic": "",
    "text": "The forum on the website became a place of disagreement, and an observer wrote that the whole controversy was about a hidden number. A controversial claim needs more than a rumour. A genuine answer is worth more than a visible one, and a fake smile is easy to spot on camera.",
    "targets": [
     "forum",
     "disagreement",
     "observer",
     "controversy",
     "controversial",
     "hidden",
     "genuine",
     "visible",
     "fake"
    ],
    "ar": {
     "forum": "منتدى / ساحة نقاش",
     "disagreement": "خلاف",
     "observer": "مراقب",
     "controversy": "جدل",
     "controversial": "مثير للجدل",
     "hidden": "مخفي",
     "genuine": "حقيقي / أصلي",
     "visible": "ظاهر / مرئي",
     "fake": "مزيف"
    }
   }
  ]
 },
 {
  "n": 26,
  "label": "يوم 26",
  "note": "الكمبيوتر والإنترنت",
  "passages": [
   {
    "id": "b2bd6p1",
    "title": "على المكتب",
    "topic": "",
    "text": "Every morning I open the same program and click the same icon. The input comes from a phone, and the format of the file has to be right before I insert it into the database. One bug in the old version could delete a whole index, so I keep an attachment of every report in a second folder. The safe mode of the program saves a copy before anything changes.",
    "targets": [
     "icon",
     "input",
     "format",
     "insert",
     "database",
     "bug",
     "delete",
     "index",
     "attachment",
     "mode"
    ],
    "ar": {
     "icon": "أيقونة",
     "input": "المدخلات",
     "format": "صيغة الملف",
     "insert": "يُدخل / يحط جوه",
     "database": "قاعدة بيانات",
     "bug": "خطأ برمجي",
     "delete": "يمسح",
     "index": "فهرس",
     "attachment": "مرفق",
     "mode": "وضع / نمط"
    }
   },
   {
    "id": "b2bd6p2",
    "title": "الشاشة والأجهزة",
    "topic": "",
    "text": "The graphics on the new console are better than anything in the old machine. A small sensor inside the receiver sends a signal through one circuit, and the electronics of the whole set cost less than a laptop. A graphic from the gaming room shows how the technological change reached every house in five years.",
    "targets": [
     "graphics",
     "console",
     "sensor",
     "receiver",
     "circuit",
     "electronics",
     "graphic",
     "gaming",
     "technological"
    ],
    "ar": {
     "graphics": "الرسومات",
     "console": "جهاز ألعاب / كونسول",
     "sensor": "حسّاس",
     "receiver": "مستقبِل",
     "circuit": "دائرة كهربية",
     "electronics": "إلكترونيات",
     "graphic": "رسم / صورة توضيحية",
     "gaming": "الألعاب الإلكترونية",
     "technological": "تكنولوجي"
    }
   },
   {
    "id": "b2bd6p3",
    "title": "الشغل التقني",
    "topic": "",
    "text": "A strong password is the first rule of the office, and the programming of the site is done by one operator. The output of the machine is identical every time, which is why the work is so precise. To activate the new system you have to follow the steps precisely; a sophisticated tool still needs a simple hand.",
    "targets": [
     "password",
     "programming",
     "operator",
     "output",
     "identical",
     "precise",
     "activate",
     "precisely",
     "sophisticated"
    ],
    "ar": {
     "password": "كلمة السر",
     "programming": "البرمجة",
     "operator": "مشغّل / المسؤول عن التشغيل",
     "output": "المُخرج / الناتج",
     "identical": "مطابق تمامًا",
     "precise": "دقيق",
     "activate": "يشغّل / يفعّل",
     "precisely": "بالتحديد الدقيق",
     "sophisticated": "متقدم / معقّد"
    }
   }
  ]
 },
 {
  "n": 27,
  "label": "يوم 27",
  "note": "العلم والبحث",
  "passages": [
   {
    "id": "b2bd7p1",
    "title": "في المعمل",
    "topic": "",
    "text": "Our hypothesis was simple: one compound in the acid changes the tissue. The biological part was easy to see under the lens, and a genetic test showed which gene was responsible. We had an extract from each sample, and the evaluation of the results took eight months.",
    "targets": [
     "hypothesis",
     "compound",
     "acid",
     "tissue",
     "biological",
     "genetic",
     "gene",
     "extract",
     "fragment",
     "evaluation"
    ],
    "ar": {
     "hypothesis": "فرضية",
     "compound": "مركّب",
     "acid": "حمض",
     "tissue": "نسيج",
     "biological": "بيولوجي",
     "genetic": "وراثي / جيني",
     "gene": "جين",
     "extract": "مقتطف / خلاصة",
     "fragment": "شظية / جزء صغير",
     "evaluation": "التقييم"
    }
   },
   {
    "id": "b2bd7p2",
    "title": "الأرقام والدراسة",
    "topic": "",
    "text": "An analyst who measures accurately will tell you that accuracy is not the same as truth. We chose a random group, and the variation between the two halves was small. From these numbers we can derive one conclusion and infer another, but the probability of error stays the same, and the results were consistently the same in three cities.",
    "targets": [
     "analyst",
     "accurately",
     "accuracy",
     "random",
     "variation",
     "derive",
     "infer",
     "probability",
     "consistently"
    ],
    "ar": {
     "analyst": "محلل",
     "accurately": "بدقة",
     "accuracy": "الدقة",
     "random": "عشوائي",
     "variation": "تباين / اختلاف",
     "derive": "يستنتج من",
     "infer": "يستشف / يستنتج",
     "probability": "الاحتمال",
     "consistently": "بشكل ثابت"
    }
   },
   {
    "id": "b2bd7p3",
    "title": "العلم والتطور",
    "topic": "",
    "text": "His thesis about evolution was read by three people with real expertise. The evidence is evident in the formation of the bone, and a comparative study of two species shows how they evolve. To compose a paper like this takes a year, and the completion of the last chapter nearly broke him.",
    "targets": [
     "thesis",
     "evolution",
     "expertise",
     "evident",
     "formation",
     "comparative",
     "evolve",
     "compose",
     "completion"
    ],
    "ar": {
     "thesis": "أطروحة / فكرة يبرهن عليها",
     "evolution": "التطور",
     "expertise": "الخبرة المتخصصة",
     "evident": "واضح",
     "formation": "تكوين",
     "comparative": "مقارن",
     "evolve": "يتطور",
     "compose": "يؤلّف / يلحّن",
     "completion": "الإتمام"
    }
   }
  ]
 },
 {
  "n": 28,
  "label": "يوم 28",
  "note": "الصحة والطب",
  "passages": [
   {
    "id": "b2bd8p1",
    "title": "في المستشفى",
    "topic": "",
    "text": "The ambulance arrived in nine minutes and the clinic had one free bed. The physician wrote a prescription, the pharmacy sent the medication in an hour, and the surgeon came to explain the plan. The nursing team checked his oxygen twice a night, and a small pill helped him sleep. His recovery was faster than anyone expected.",
    "targets": [
     "ambulance",
     "clinic",
     "physician",
     "pharmacy",
     "medication",
     "surgeon",
     "nursing",
     "oxygen",
     "pill",
     "recovery"
    ],
    "ar": {
     "ambulance": "عربية إسعاف",
     "clinic": "عيادة",
     "physician": "طبيب باطنة",
     "pharmacy": "صيدلية",
     "medication": "دواء",
     "surgeon": "جرّاح",
     "nursing": "التمريض",
     "oxygen": "أكسجين",
     "pill": "حبة دواء",
     "recovery": "الشفاء / التعافي"
    }
   },
   {
    "id": "b2bd8p2",
    "title": "الأمراض المزمنة",
    "topic": "",
    "text": "Obesity is not a question of will. Good nutrition with enough protein is cheaper than any treatment, but the immune system answers a bad diet with a disorder nobody expects. Anxiety and addiction often arrive together, and depression and diabetes follow. The body keeps the bill.",
    "targets": [
     "obesity",
     "nutrition",
     "protein",
     "immune",
     "disorder",
     "anxiety",
     "addiction",
     "depression",
     "diabetes"
    ],
    "ar": {
     "obesity": "السمنة",
     "nutrition": "التغذية",
     "protein": "بروتين",
     "immune": "مناعي",
     "disorder": "اضطراب / خلل",
     "anxiety": "القلق",
     "addiction": "الإدمان",
     "depression": "اكتئاب",
     "diabetes": "سكري"
    }
   },
   {
    "id": "b2bd8p3",
    "title": "الوقاية",
    "topic": "",
    "text": "A stroke can leave a disability that no medicine heals. A disabled man in our street sees a therapist twice a week, and the vaccination programme of the city reached every child before the pandemic. A deadly disease is cheaper to prevent than to treat.",
    "targets": [
     "stroke",
     "disability",
     "disabled",
     "heal",
     "therapist",
     "vaccination",
     "vaccinate",
     "pandemic",
     "deadly"
    ],
    "ar": {
     "stroke": "جلطة",
     "disability": "إعاقة",
     "disabled": "من ذوي الإعاقة",
     "heal": "يشفي",
     "therapist": "معالج",
     "vaccination": "تطعيم",
     "vaccinate": "يطعّم",
     "pandemic": "جائحة",
     "deadly": "قاتل"
    }
   }
  ]
 },
 {
  "n": 29,
  "label": "يوم 29",
  "note": "البيئة والطبيعة",
  "passages": [
   {
    "id": "b2bd9p1",
    "title": "الأرض والزراعة",
    "topic": "",
    "text": "Agriculture in the south depends on one well, and a drought in the third year left the wheat short. The organic farm beside the river is small, but its soil feeds a whole ecosystem: the habitat of the birds and the insects that keep the fields alive. A miner who worked the same land for twenty years says the conservation plan came too late, and the greenhouse at the edge of the village is the only place where the warming is not a problem.",
    "targets": [
     "agriculture",
     "drought",
     "wheat",
     "organic",
     "ecosystem",
     "habitat",
     "miner",
     "conservation",
     "greenhouse",
     "warming"
    ],
    "ar": {
     "agriculture": "الزراعة",
     "drought": "جفاف",
     "wheat": "قمح",
     "organic": "عضوي",
     "ecosystem": "نظام بيئي",
     "habitat": "الموطن الطبيعي",
     "miner": "عامل منجم",
     "conservation": "الحفاظ على البيئة",
     "greenhouse": "صوبة / البيت الزجاجي",
     "warming": "ارتفاع الحرارة"
    }
   },
   {
    "id": "b2bd9p2",
    "title": "الكربون والهوا",
    "topic": "",
    "text": "Every emission of carbon adds to the same number, and the fossil fuel behind it is the reason the globe is warmer. The steam from the old factory is not the problem; the dump behind it is. The consumption of fuel in one country is not the whole picture, and a sustainable plan is cheaper than a new dump. A small footprint is easy to talk about and hard to measure, and the litter on the beach is the part everybody can see.",
    "targets": [
     "emission",
     "carbon",
     "fossil",
     "globe",
     "steam",
     "dump",
     "consumption",
     "sustainable",
     "footprint",
     "litter"
    ],
    "ar": {
     "emission": "انبعاث",
     "carbon": "كربون",
     "fossil": "أحفوري",
     "globe": "الكرة الأرضية",
     "steam": "بخار",
     "dump": "مقلب زبالة",
     "consumption": "الاستهلاك",
     "sustainable": "مستدام",
     "footprint": "أثر / بصمة",
     "litter": "زبالة مرمية"
    }
   },
   {
    "id": "b2bd9p3",
    "title": "في الجنينة",
    "topic": "",
    "text": "A palm tree in the garden, a rose by the door, and a jar of honey from the village: that is the whole list of what my grandmother kept. A wolf was seen near the hill last winter, a rat lives under the sink, and a worm in the soil is a good sign. She grows every herb she cooks with, and the spice she buys once a year.",
    "targets": [
     "palm",
     "rose",
     "honey",
     "wolf",
     "rat",
     "worm",
     "herb",
     "spice"
    ],
    "ar": {
     "palm": "نخلة",
     "rose": "وردة",
     "honey": "عسل",
     "wolf": "ذئب",
     "rat": "فأر",
     "worm": "دودة",
     "herb": "عشب / نبات عطري",
     "spice": "توابل"
    }
   }
  ]
 },
 {
  "n": 30,
  "label": "يوم 30",
  "note": "الدراسة والجامعة",
  "passages": [
   {
    "id": "b2bd10p1",
    "title": "الجامعة",
    "topic": "",
    "text": "The curriculum of the faculty is the same in every city, and English is compulsory from the first year. An elementary course is enough for the kindergarten, but the textbook for the seminar is harder than the notebook of a second-year student. The revision of one chapter takes an evening. He won a scholarship, and the certificate arrived in December.",
    "targets": [
     "curriculum",
     "faculty",
     "compulsory",
     "elementary",
     "kindergarten",
     "textbook",
     "seminar",
     "notebook",
     "revision",
     "scholarship",
     "certificate"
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
     "revision": "مراجعة",
     "scholarship": "منحة دراسية",
     "certificate": "شهادة"
    }
   },
   {
    "id": "b2bd10p2",
    "title": "القراية والتفكير",
    "topic": "",
    "text": "A scholar with a curious mind reads a literary text twice, and a genius reads it once. The debate was intellectual, and the question from the front row was the one everybody is afraid of. The work is challenging, the testing is weekly, and creativity is the only part that cannot be taught; what a teacher can do is teach you to read critically.",
    "targets": [
     "scholar",
     "curious",
     "literary",
     "genius",
     "intellectual",
     "challenging",
     "testing",
     "creativity",
     "critically"
    ],
    "ar": {
     "scholar": "باحث / عالم",
     "curious": "فضولي / متشوق للمعرفة",
     "literary": "أدبي",
     "genius": "عبقرية / عبقري",
     "intellectual": "فكري / ذهني",
     "challenging": "صعب ومحفّز",
     "testing": "الاختبار",
     "creativity": "الإبداع",
     "critically": "بنظرة نقدية"
    }
   },
   {
    "id": "b2bd10p3",
    "title": "في الورشة",
    "topic": "",
    "text": "To classify a word you have to clarify what it means first, and to distinguish two ideas you need an example of each. A comprehensive answer is not always a long one. The workshop on Friday gives every student a kit and a prompt, and a peer reads the first draft.",
    "targets": [
     "classify",
     "clarify",
     "distinguish",
     "comprehensive",
     "workshop",
     "kit",
     "peer",
     "prompt"
    ],
    "ar": {
     "classify": "يصنّف",
     "clarify": "يوضّح",
     "distinguish": "يفرّق بين",
     "comprehensive": "شامل",
     "workshop": "ورشة عمل",
     "kit": "حقيبة أدوات",
     "peer": "زميل",
     "prompt": "تنبيه / توجيه سريع"
    }
   }
  ]
 },
 {
  "n": 31,
  "label": "يوم 31",
  "note": "المجتمع والهجرة",
  "passages": [
   {
    "id": "b2bd11p1",
    "title": "الهجرة واللجوء",
    "topic": "",
    "text": "Immigration from the south doubled in ten years, and every refugee in the camp waits for a hearing. A settler who came in 1948 lives beside an inhabitant whose family never left, and the old colony became a country with a flag. The school is the first place where the two groups integrate, and the diversity of the class is the most normal thing in it: an ethnic name changes nothing in the register. The participation of the parents in the first meeting was the only sign that anything had changed.",
    "targets": [
     "immigration",
     "refugee",
     "settler",
     "inhabitant",
     "colony",
     "integrate",
     "diversity",
     "ethnic",
     "participation"
    ],
    "ar": {
     "immigration": "الهجرة إلى بلد",
     "refugee": "لاجئ",
     "settler": "مستوطن",
     "inhabitant": "ساكن / من أهل المكان",
     "colony": "مستعمرة",
     "integrate": "يدمج",
     "diversity": "التنوع",
     "ethnic": "عرقي / إثني",
     "participation": "مشاركة"
    }
   },
   {
    "id": "b2bd11p2",
    "title": "الشارع والمساعدة",
    "topic": "",
    "text": "The homeless shelter closes in June because the city has no money for welfare. Hunger is not only a question of quantity, and a voluntary group brings bread twice a week. A donation from one family pays the rent of the hall, and a sponsorship from a shop pays the rest. A sympathetic neighbour and a box of bread can relieve the worst of it for a day. What unites the street is not a speech; it is the queue at the door. Racism is not a word people use at dinner.",
    "targets": [
     "homeless",
     "welfare",
     "hunger",
     "voluntary",
     "donation",
     "sponsorship",
     "sympathetic",
     "relieve",
     "unite",
     "racism"
    ],
    "ar": {
     "homeless": "بلا مأوى",
     "welfare": "الرعاية الاجتماعية",
     "hunger": "الجوع",
     "voluntary": "تطوعي",
     "donation": "يتبرع",
     "sponsorship": "رعاية / كفالة",
     "sympathetic": "متعاطف",
     "relieve": "يخفف / يريّح",
     "unite": "يوحّد",
     "racism": "العنصرية"
    }
   },
   {
    "id": "b2bd11p3",
    "title": "الفرق والتقاليد",
    "topic": "",
    "text": "The tension between the two villages is older than the road. A family that keeps to itself becomes isolated, and to isolate a child at school is worse than to hit him. A neutral answer is not always a fair one. The norm in this street is a conventional greeting, and it is now widespread enough that people say it openly.",
    "targets": [
     "tension",
     "isolate",
     "isolated",
     "neutral",
     "norm",
     "convention",
     "conventional",
     "widespread",
     "openly"
    ],
    "ar": {
     "tension": "توتر",
     "isolate": "يعزل",
     "isolated": "معزول",
     "neutral": "محايد",
     "norm": "القاعدة السائدة",
     "convention": "تقاليد متعارف عليها",
     "conventional": "تقليدي",
     "widespread": "منتشر",
     "openly": "بشكل علني"
    }
   }
  ]
 },
 {
  "n": 32,
  "label": "يوم 32",
  "note": "العيلة والمشاعر",
  "passages": [
   {
    "id": "b2bd12p1",
    "title": "قصة حب",
    "topic": "",
    "text": "They met at a wedding and the romance lasted two years. He was passionate about her work, and fond of her mother, which helped. When the divorce came, his sibling took her side, and loyalty in that family has never been about honesty. He says it is a pity, and that he is not miserable: pride is the last thing a man keeps.",
    "targets": [
     "romance",
     "passionate",
     "fond",
     "divorce",
     "sibling",
     "loyal",
     "honesty",
     "pity",
     "pride",
     "miserable"
    ],
    "ar": {
     "romance": "قصة حب / رومانسية",
     "passionate": "شغوف / متحمس",
     "fond": "مغرم بـ / متعلق بـ",
     "divorce": "طلاق",
     "sibling": "أخ أو أخت",
     "loyal": "مخلص / وفي",
     "honesty": "الصدق",
     "pity": "شفقة / يا حرام",
     "pride": "الكبرياء / الفخر",
     "miserable": "بائس / تعيس"
    }
   },
   {
    "id": "b2bd12p2",
    "title": "كلمة وحشة",
    "topic": "",
    "text": "The comment was nasty, and the joke after it was hilarious, which made it worse. She was furious, and he was eager to explain, desperately trying to be kind. The disappointment in her face was worse than the news, and the silence discouraged him more than any argument. It is easy to disappoint a person who trusts you, and a report like that can terrify a young team.",
    "targets": [
     "nasty",
     "hilarious",
     "furious",
     "eager",
     "desperately",
     "disappointment",
     "discourage",
     "disappoint",
     "terrify"
    ],
    "ar": {
     "nasty": "سيئ / بغيض",
     "hilarious": "مضحك جداً",
     "furious": "غاضب جداً",
     "eager": "متحمس / متلهف",
     "desperately": "بيأس / بشدة",
     "disappointment": "خيبة الأمل",
     "discourage": "يحبّط",
     "disappoint": "يخيّب الأمل",
     "terrify": "يرعب"
    }
   },
   {
    "id": "b2bd12p3",
    "title": "في الليل",
    "topic": "",
    "text": "The scare came at midnight, and the panic in the corridor woke the whole floor. Nobody dared to open the door, and the neighbour teased him about it for a week. She gave him a hug, kissed his cheek, and said it was nothing. In a casual voice she added that the whole thing was weird, and that the woman in the flat above is gorgeous.",
    "targets": [
     "scare",
     "panic",
     "dare",
     "tease",
     "hug",
     "cheek",
     "casual",
     "weird",
     "gorgeous"
    ],
    "ar": {
     "scare": "خوف مفاجئ",
     "panic": "هلع",
     "dare": "يتجرأ",
     "tease": "يتنمّر / يضحك على حد",
     "hug": "حضن",
     "cheek": "خد",
     "casual": "عادي / غير رسمي",
     "weird": "غريب",
     "gorgeous": "جميل جدًا"
    }
   }
  ]
 },
 {
  "n": 33,
  "label": "يوم 33",
  "note": "كلمات متقدمة: التفكير والتعلم",
  "passages": [
   {
    "id": "b2bd13p1",
    "title": "في الفصل",
    "topic": "",
    "text": "The teacher had an accent from the south and a talent for making an abstract idea simple. The class could absorb a rule in ten minutes if the example was good. An aged student in the front row asked for an adequate explanation, and she had to adjust the plan. Do not anticipate the question; check your assumption first, and assure the class that nobody is late. Awareness of the level of the room is half the work.",
    "targets": [
     "accent",
     "abstract",
     "absorb",
     "adequate",
     "adjust",
     "aged",
     "anticipate",
     "assumption",
     "assure",
     "awareness"
    ],
    "ar": {
     "accent": "لكنة",
     "abstract": "مجرد / غير ملموس",
     "absorb": "يستوعب / يمتص",
     "adequate": "كافٍ",
     "adjust": "يعدّل",
     "aged": "مُسن / كبير في السن",
     "anticipate": "يتوقع",
     "assumption": "افتراض",
     "assure": "يطمّن",
     "awareness": "الوعي / الإدراك"
    }
   },
   {
    "id": "b2bd13p2",
    "title": "حكاية الجد",
    "topic": "",
    "text": "Her ancestor came from a village that no longer exists, and the word alien in his papers meant something else then. The whole story is altogether amusing now: a man who could not read an arrow on a sign, and an artwork of his own that hung in a shop for forty years. What is astonishing is that he was athletic at seventy.",
    "targets": [
     "ancestor",
     "alien",
     "altogether",
     "amusing",
     "arrow",
     "artwork",
     "astonishing",
     "athletic"
    ],
    "ar": {
     "ancestor": "جد / سلف",
     "alien": "غريب / أجنبي",
     "altogether": "بشكل عام / كليًا",
     "amusing": "مضحك / مسلي",
     "arrow": "سهم",
     "artwork": "عمل فني",
     "astonishing": "مذهل",
     "athletic": "رياضي"
    }
   },
   {
    "id": "b2bd13p3",
    "title": "مدرسة الباليه",
    "topic": "",
    "text": "The ballet school opens annually in September, and a balloon in the hall is the only decoration. The children barely fit in the small room, and a basket of shoes sits by the door. A short animation plays on a screen during the break, and the teacher, who accidentally called one girl by the wrong name, apologised twice. The programme is balanced: additionally, the class moves to the garden in May.",
    "targets": [
     "ballet",
     "balloon",
     "barely",
     "basket",
     "animation",
     "annually",
     "accidentally",
     "apology",
     "balanced",
     "additionally"
    ],
    "ar": {
     "ballet": "باليه",
     "balloon": "بالونة",
     "barely": "بالعافية",
     "basket": "سلة",
     "animation": "رسوم متحركة",
     "annually": "سنوياً",
     "accidentally": "بالصدفة / بالغلط",
     "apology": "اعتذار",
     "balanced": "متوازن",
     "additionally": "بالإضافة"
    }
   }
  ]
 },
 {
  "n": 34,
  "label": "يوم 34",
  "note": "كلمات متقدمة: البيت والمجتمع",
  "passages": [
   {
    "id": "b2bd14p1",
    "title": "بيت على القناة",
    "topic": "",
    "text": "A bat lives in the roof of the cabin beside the canal. Besides the noise, there is a cave under the bank, and a candle in the window is the only light. The brake of the old car is bound to fail one day, and a blanket on the seat is all the heating there is.",
    "targets": [
     "bat",
     "beside",
     "besides",
     "cabin",
     "canal",
     "cave",
     "candle",
     "brake",
     "bound",
     "blanket"
    ],
    "ar": {
     "bat": "خفاش",
     "beside": "جنب",
     "besides": "بالإضافة لكده",
     "cabin": "كابينة / مقصورة",
     "canal": "قناة مائية",
     "cave": "كهف",
     "candle": "شمعة",
     "brake": "فرامل",
     "bound": "مؤكد إنه هيحصل",
     "blanket": "بطانية"
    }
   },
   {
    "id": "b2bd14p2",
    "title": "آخر دقيقة",
    "topic": "",
    "text": "The championship was decided by one chase in the last minute. A bold bid for the ball, a colorful crowd, and a cheer that lasted a minute. A collector beside me said the coincidence of two brothers in the same final was the best thing he had seen, and that the money was beneficial to the small club.",
    "targets": [
     "championship",
     "chase",
     "bold",
     "bid",
     "colorful",
     "cheer",
     "collector",
     "coincidence",
     "beneficial"
    ],
    "ar": {
     "championship": "بطولة",
     "chase": "يطارد",
     "bold": "جسور / جريء",
     "bid": "محاولة / عرض",
     "colorful": "مليان ألوان",
     "cheer": "يهتف / يشجّع",
     "collector": "جامع تحف",
     "coincidence": "صدفة",
     "beneficial": "مفيد"
    }
   },
   {
    "id": "b2bd14p3",
    "title": "الكتاب والمسرح",
    "topic": "",
    "text": "The book about the bombing was written by a commander who could not name the civilization he destroyed. A comedian and a comic writer made a show of it, and the composer of the music said the piece would comprise three parts. To chop the story into scenes is easy; to live with the certainty of what happened is not.",
    "targets": [
     "bombing",
     "commander",
     "civilization",
     "comedian",
     "comic",
     "composer",
     "comprise",
     "chop",
     "certainty"
    ],
    "ar": {
     "bombing": "قصف",
     "commander": "قائد عسكري",
     "civilization": "حضارة",
     "comedian": "كوميديان",
     "comic": "كوميدي / هزلي",
     "composer": "ملحّن",
     "comprise": "يتكوّن من",
     "chop": "يقطع",
     "certainty": "يقين"
    }
   }
  ]
 },
 {
  "n": 35,
  "label": "يوم 35",
  "note": "كلمات متقدمة: المجتمع والدولة",
  "passages": [
   {
    "id": "b2bd15p1",
    "title": "شرح مش واضح",
    "topic": "",
    "text": "His explanation caused more confusion than the problem itself, and consequently nobody knew what to do. He tried to convey the idea with a drawing, but a convincing answer needs a number. At the counter of the small shop he lost his cue, and the crack in his voice was the only sign that he could not cope. Craft is the part that takes years, and convenience is the part nobody notices.",
    "targets": [
     "confusion",
     "consequently",
     "convey",
     "convincing",
     "counter",
     "cue",
     "crack",
     "cope",
     "craft",
     "convenience"
    ],
    "ar": {
     "confusion": "لبس / ارتباك",
     "consequently": "وبالتالي",
     "convey": "ينقل معنى",
     "convincing": "مقنع",
     "counter": "منضدة البيع / الكاشير",
     "cue": "إشارة",
     "crack": "شرخ",
     "cope": "يتحمل / يتعامل",
     "craft": "حرفة / صنعة",
     "convenience": "سهولة / راحة"
    }
   },
   {
    "id": "b2bd15p2",
    "title": "على سطح المركب",
    "topic": "",
    "text": "The boy in the cowboy hat spent the cruise on the deck, in the darkness, watching the water. A cute child with a dairy ice cream fell asleep in a chair. His father, a defender of democracy in a small party, said the democratic argument is always slower than the shout.",
    "targets": [
     "cowboy",
     "cruise",
     "deck",
     "darkness",
     "cute",
     "dairy",
     "defender",
     "democracy",
     "democratic"
    ],
    "ar": {
     "cowboy": "راعي بقر",
     "cruise": "رحلة بحرية",
     "deck": "سطح السفينة",
     "darkness": "ظلام",
     "cute": "لطيف",
     "dairy": "منتجات الألبان",
     "defender": "مدافع",
     "democracy": "الديمقراطية",
     "democratic": "ديمقراطي"
    }
   },
   {
    "id": "b2bd15p3",
    "title": "قبل القطر",
    "topic": "",
    "text": "The train will depart at six, and the plan is dependent on one bus. The destruction of the old market was the beginning of a long argument. He will devote two years to it with a determination that is distinct from stubbornness. Two people can differ and still be friends; a distant cousin is not a stranger, and noise should not distract you from either.",
    "targets": [
     "depart",
     "dependent",
     "destruction",
     "devote",
     "determination",
     "distinct",
     "differ",
     "distant",
     "distract"
    ],
    "ar": {
     "depart": "يغادر / يرحل",
     "dependent": "معتمد على",
     "destruction": "الدمار",
     "devote": "يكرّس",
     "determination": "إصرار",
     "distinct": "مميّز / مختلف",
     "differ": "يختلف",
     "distant": "بعيد",
     "distract": "يشتّت الانتباه"
    }
   }
  ]
 },
 {
  "n": 36,
  "label": "يوم 36",
  "note": "كلمات متقدمة: الشغل والاقتصاد",
  "passages": [
   {
    "id": "b2bd16p1",
    "title": "قبل الاختبار",
    "topic": "",
    "text": "Please do not disturb the class during the test. The duration of the dive was forty seconds, and the water was so dull that a dot of colour on the surface was easy to see. A diverse team is more dynamic than a dominant one, and the economics of the project changed dramatically in a year.",
    "targets": [
     "disturb",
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
     "disturb": "يزعج",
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
   {
    "id": "b2bd16p2",
    "title": "في القاعة الأنيقة",
    "topic": "",
    "text": "An economist will tell you that a market works efficiently only when the rules are clear. He put his elbow on the table in a very elegant room and said the empire was entertaining and expensive. To eliminate the waste is cheaper than to embrace a new plan, and an enjoyable evening is not a policy.",
    "targets": [
     "economist",
     "efficiently",
     "elbow",
     "elegant",
     "empire",
     "entertaining",
     "eliminate",
     "embrace",
     "enjoyable"
    ],
    "ar": {
     "economist": "خبير اقتصادي",
     "efficiently": "بكفاءة",
     "elbow": "كوع",
     "elegant": "أنيق",
     "empire": "إمبراطورية",
     "entertaining": "مسلي",
     "eliminate": "يقضي على",
     "embrace": "يعتنق / يحضن",
     "enjoyable": "ممتع"
    }
   },
   {
    "id": "b2bd16p3",
    "title": "الخطة والرحلات",
    "topic": "",
    "text": "The envelope on the desk held the plan for the new era. To equip a team for an expedition to an exotic place is essentially a question of weight, and when the volcano began to erupt the expansion stopped. The ethic of the work did not change.",
    "targets": [
     "envelope",
     "era",
     "equip",
     "expedition",
     "exotic",
     "essentially",
     "erupt",
     "expansion",
     "ethic"
    ],
    "ar": {
     "envelope": "مظروف",
     "era": "عصر / حقبة",
     "equip": "يجهّز",
     "expedition": "رحلة استكشافية",
     "exotic": "غريب وجاذب",
     "essentially": "في الأساس",
     "erupt": "يثور (بركان)",
     "expansion": "توسّع",
     "ethic": "قيمة أخلاقية / سلوك مهني"
    }
   }
  ]
 },
 {
  "n": 37,
  "label": "يوم 37",
  "note": "كلمات متقدمة: الشهرة والعمل",
  "passages": [
   {
    "id": "b2bd17p1",
    "title": "بعد الحريقة",
    "topic": "",
    "text": "The firefighter said the exposure to smoke was the real danger, and the extensive damage began with one firework. The fabric of the old cinema was a fabulous red, and the extension of the building was pure fantasy. To exploit a crisis for fame is the oldest trick in the book.",
    "targets": [
     "firefighter",
     "exposure",
     "extensive",
     "firework",
     "fabric",
     "fabulous",
     "extension",
     "fantasy",
     "exploit",
     "fame"
    ],
    "ar": {
     "firefighter": "رجل إطفاء",
     "exposure": "التعرض",
     "extensive": "واسع",
     "firework": "ألعاب نارية",
     "fabric": "قماش / نسيج",
     "fabulous": "رائع",
     "extension": "امتداد / توسعة",
     "fantasy": "خيال",
     "exploit": "يستغل",
     "fame": "شهرة"
    }
   },
   {
    "id": "b2bd17p2",
    "title": "توقعات السوق",
    "topic": "",
    "text": "He firmly believes the forecast, and a follower of his channel believes it twice. A fool with a loud voice is not a leader. The foundation of the house was formerly a shop, and only a fraction of it is fortunate enough to have a garden. The flavor of the bread is the only thing that has not changed.",
    "targets": [
     "firmly",
     "forecast",
     "follower",
     "fool",
     "foundation",
     "formerly",
     "fraction",
     "fortunate",
     "flavor"
    ],
    "ar": {
     "firmly": "بثبات",
     "forecast": "توقعات",
     "follower": "متابع / تابع",
     "fool": "أحمق",
     "foundation": "أساس",
     "formerly": "سابقاً",
     "fraction": "جزء صغير",
     "fortunate": "محظوظ",
     "flavor": "طعم / نكهة"
    }
   },
   {
    "id": "b2bd17p3",
    "title": "حياة عادية",
    "topic": "",
    "text": "A frequent visitor will fulfill the promise he made in the spring. He works full-time and buys a gallon of milk every week. His brother is gay, and he says it genuinely does not matter; the gesture of the hand said more than the sentence. Globalization made the golden age of the small shop short.",
    "targets": [
     "frequent",
     "fulfill",
     "full-time",
     "gallon",
     "gay",
     "genuinely",
     "gesture",
     "globalization",
     "golden"
    ],
    "ar": {
     "frequent": "متكرر",
     "fulfill": "ينجز / يحقق",
     "full-time": "دوام كامل",
     "gallon": "جالون",
     "gay": "مثلي",
     "genuinely": "بصدق",
     "gesture": "إيماءة / حركة باليد",
     "globalization": "العولمة",
     "golden": "ذهبي"
    }
   }
  ]
 },
 {
  "n": 38,
  "label": "يوم 38",
  "note": "كلمات متقدمة: المؤسسات والثقة",
  "passages": [
   {
    "id": "b2bd18p1",
    "title": "في المقر",
    "topic": "",
    "text": "The headquarters of the company is also a healthcare centre for the staff. An inspector came with a helmet and a list, and the plan was to implement a new innovation in the same month. An innovative idea needs a simple form, but the info on the form was incorrect, and even the id number was wrong.",
    "targets": [
     "headquarters",
     "healthcare",
     "helmet",
     "inspector",
     "implement",
     "innovation",
     "innovative",
     "info",
     "incorrect",
     "id"
    ],
    "ar": {
     "headquarters": "المقر الرئيسي",
     "healthcare": "الرعاية الصحية",
     "helmet": "خوذة",
     "inspector": "مفتش",
     "implement": "ينفّذ / يطبّق",
     "innovation": "ابتكار",
     "innovative": "مبتكر",
     "info": "معلومات",
     "incorrect": "غير صحيح",
     "id": "هوية / بطاقة تعريف"
    }
   },
   {
    "id": "b2bd18p2",
    "title": "قصة المدينة",
    "topic": "",
    "text": "The historian stood on his hip, hung the map on a hook, and said the goodness of a city is greatly overrated. Hence the argument about the old market, and hopefully a better plan. The illusion of agreement was the real problem, and the implication was clear to everyone in the room.",
    "targets": [
     "historian",
     "hip",
     "hook",
     "goodness",
     "greatly",
     "hence",
     "hopefully",
     "illusion",
     "implication"
    ],
    "ar": {
     "historian": "مؤرخ",
     "hip": "ورك",
     "hook": "خطاف",
     "goodness": "طيب / يا إلهي",
     "greatly": "بشكل كبير",
     "hence": "ومن هنا / لذلك",
     "hopefully": "إن شاء الله / على أمل",
     "illusion": "وهم",
     "implication": "ما يترتب عليه / مضمون ضمني"
    }
   },
   {
    "id": "b2bd18p3",
    "title": "الورق والحبر",
    "topic": "",
    "text": "To incorporate the new rule you need independence from the old office, and an indication that the change is inevitable. Inevitably, the staff will inherit the same habits. The ink on the first page was still wet, and the answer came instantly, as if the whole thing had been decided in an instant.",
    "targets": [
     "incorporate",
     "independence",
     "indication",
     "inevitable",
     "inevitably",
     "inherit",
     "ink",
     "instant",
     "instantly"
    ],
    "ar": {
     "incorporate": "يدمج",
     "independence": "الاستقلال",
     "indication": "مؤشر",
     "inevitable": "حتمي",
     "inevitably": "بشكل حتمي",
     "inherit": "يورث / يرث",
     "ink": "حبر",
     "instant": "فوري / لحظة",
     "instantly": "في الحال"
    }
   }
  ]
 },
 {
  "n": 39,
  "label": "يوم 39",
  "note": "كلمات متقدمة: التواصل والصناعة",
  "passages": [
   {
    "id": "b2bd19p1",
    "title": "رحلة الطيارة",
    "topic": "",
    "text": "The jet began its landing in the worst lighting of the year. Lately he has flown twice a month, and the interval between two flights was four days. A legend in the airline says a lifetime of flying teaches you one thing: the lens of the window is not a screen. Likewise, the seat is not a bed, literally.",
    "targets": [
     "jet",
     "landing",
     "lighting",
     "lately",
     "interval",
     "legend",
     "lifetime",
     "lens",
     "likewise",
     "literally"
    ],
    "ar": {
     "jet": "طائرة نفاثة",
     "landing": "هبوط",
     "lighting": "إضاءة",
     "lately": "حديثاً / في الفترة الأخيرة",
     "interval": "فاصل زمني",
     "legend": "أسطورة / حكاية",
     "lifetime": "مدى الحياة",
     "lens": "عدسة",
     "likewise": "وبالمثل",
     "literally": "حرفيًا"
    }
   },
   {
    "id": "b2bd19p2",
    "title": "الشغل والصورة",
    "topic": "",
    "text": "The team has to interact with the client twice a week, and the interaction was the real problem: his interpretation of the brief had one limitation, because it was written for a logo, not for a song. A lyric and a makeup of the same brand share the same making. A marker on the wall said the deadline had moved.",
    "targets": [
     "interact",
     "interaction",
     "interpretation",
     "limitation",
     "logo",
     "lyric",
     "makeup",
     "making",
     "marker"
    ],
    "ar": {
     "interact": "يتفاعل",
     "interaction": "تفاعل",
     "interpretation": "تفسير / تأويل",
     "limitation": "حد / قيد",
     "logo": "شعار",
     "lyric": "كلمات الأغنية",
     "makeup": "مكياج / تكوين",
     "making": "صناعة / عمل",
     "marker": "علامة / قلم تحديد"
    }
   },
   {
    "id": "b2bd19p3",
    "title": "المصنع والماراثون",
    "topic": "",
    "text": "The factory began to manufacture parts for a marathon in the spring, and the manufacturing line was old. His mate, a mechanic, said the mechanical problem was a small mechanism that nobody could see. They had to invade the storeroom to find it, and the invasion took ten minutes.",
    "targets": [
     "manufacture",
     "manufacturing",
     "marathon",
     "mate",
     "mechanic",
     "mechanical",
     "mechanism",
     "invade",
     "invasion"
    ],
    "ar": {
     "manufacture": "يصنّع",
     "manufacturing": "التصنيع",
     "marathon": "ماراثون",
     "mate": "رفيق",
     "mechanic": "ميكانيكي",
     "mechanical": "ميكانيكي",
     "mechanism": "آلية",
     "invade": "يجتاح",
     "invasion": "غزو"
    }
   }
  ]
 },
 {
  "n": 40,
  "label": "يوم 40",
  "note": "كلمات متقدمة: المدينة والصحة",
  "passages": [
   {
    "id": "b2bd20p1",
    "title": "الميدالية",
    "topic": "",
    "text": "The medal was the most memorable thing of the season, and the metaphor in his speech was a modest one: a race, not a war. Moreover, the monster in the monthly report is the mosquito: one bite and the whole camp is ill. The motion of the crowd at the mosque door was slow and quiet.",
    "targets": [
     "medal",
     "memorable",
     "metaphor",
     "modest",
     "moreover",
     "monster",
     "monthly",
     "mosquito",
     "motion",
     "mosque"
    ],
    "ar": {
     "medal": "ميدالية",
     "memorable": "يستحق الذكر",
     "metaphor": "استعارة",
     "modest": "متواضع",
     "moreover": "علاوة على ذلك",
     "monster": "وحش",
     "monthly": "شهري",
     "mosquito": "بعوضة",
     "motion": "حركة",
     "mosque": "مسجد"
    }
   },
   {
    "id": "b2bd20p2",
    "title": "النهر والقرية",
    "topic": "",
    "text": "The myth that a naked man needs nothing is a myth of the rich. To navigate the river you need a local guide, and the navigation of the old canal is harder than it looks. A nearby village has water, and the necessity of a new well started a negotiation. The newly elected council had to negotiate with the same families.",
    "targets": [
     "myth",
     "naked",
     "navigate",
     "navigation",
     "nearby",
     "necessity",
     "negotiation",
     "newly",
     "negotiate"
    ],
    "ar": {
     "myth": "أسطورة",
     "naked": "عريان",
     "navigate": "يتنقل / يوجّه",
     "navigation": "الملاحة / التوجيه",
     "nearby": "قريب",
     "necessity": "ضرورة",
     "negotiation": "مفاوضات",
     "newly": "حديثًا",
     "negotiate": "يتفاوض"
    }
   },
   {
    "id": "b2bd20p3",
    "title": "الكاتب",
    "topic": "",
    "text": "A nickel is worth nothing until you have none. The novelist says the obstacle is not the plot but the occupation: he worked nights for years. Nowadays the old opera house is occupied by a market, and the ongoing repairs are the only sign of change. He stays optimistic.",
    "targets": [
     "nickel",
     "novelist",
     "obstacle",
     "occupation",
     "nowadays",
     "opera",
     "occupy",
     "ongoing",
     "optimistic"
    ],
    "ar": {
     "nickel": "عملة نيكل صغيرة",
     "novelist": "روائي",
     "obstacle": "عقبة",
     "occupation": "احتلال",
     "nowadays": "في أيامنا دي",
     "opera": "صورة شخصية",
     "occupy": "يحتل",
     "ongoing": "مستمر",
     "optimistic": "متفائل"
    }
   }
  ]
 },
 {
  "n": 41,
  "label": "يوم 41",
  "note": "كلمات متقدمة: الفريق والقرار",
  "passages": [
   {
    "id": "b2bd21p1",
    "title": "الاستعراض",
    "topic": "",
    "text": "The orchestra played in the parade in a black outfit, and the packet of tickets was sold overnight. An outstanding player had to overcome a parallel problem: his part-time job at the same hour. Patience is the only skill a conductor cannot teach.",
    "targets": [
     "orchestra",
     "parade",
     "outfit",
     "packet",
     "overnight",
     "outstanding",
     "overcome",
     "parallel",
     "part-time",
     "patience"
    ],
    "ar": {
     "orchestra": "أوركسترا",
     "parade": "استعراض",
     "outfit": "طقم هدوم",
     "packet": "كيس / عبوة صغيرة",
     "overnight": "بين ليلة وضحاها",
     "outstanding": "متميز",
     "overcome": "يتغلب على",
     "parallel": "موازي",
     "part-time": "دوام جزئي",
     "patience": "الصبر"
    }
   },
   {
    "id": "b2bd21p2",
    "title": "قرار الماتش",
    "topic": "",
    "text": "After a short pause the penalty was given, and the crowd could perceive the referee's doubt. Perception is not proof. A portion of the field was permanently closed, and the decision could potentially precede the report. Nothing about the match was predictable.",
    "targets": [
     "pause",
     "penalty",
     "perceive",
     "perception",
     "permanently",
     "portion",
     "potentially",
     "precede",
     "predictable"
    ],
    "ar": {
     "pause": "توقف قصير",
     "penalty": "ضربة جزاء",
     "perceive": "يدرك",
     "perception": "إدراك",
     "permanently": "بشكل دائم",
     "portion": "حصة / كمية الطعام",
     "potentially": "من المحتمل",
     "precede": "يسبق",
     "predictable": "متوقع"
    }
   },
   {
    "id": "b2bd21p3",
    "title": "الانتخابات",
    "topic": "",
    "text": "His preference for the presidential candidate was primarily a matter of family, and prior experience made it probable that he would vote. To proceed with a progressive plan needs a psychological argument, not only a promising number.",
    "targets": [
     "preference",
     "presidential",
     "primarily",
     "prior",
     "probable",
     "proceed",
     "progressive",
     "promising",
     "psychological"
    ],
    "ar": {
     "preference": "تفضيل",
     "presidential": "رئاسي",
     "primarily": "في الأساس",
     "prior": "قبل / سابق",
     "probable": "محتمل",
     "proceed": "يُكمل / يتقدم",
     "progressive": "تدريجي / تقدمي",
     "promising": "واعد",
     "psychological": "نفسي"
    }
   }
  ]
 },
 {
  "n": 42,
  "label": "يوم 42",
  "note": "كلمات متقدمة: الشغل والرياضة",
  "passages": [
   {
    "id": "b2bd22p1",
    "title": "على الرصيف",
    "topic": "",
    "text": "The punk band on the rail platform was a puzzle to the guard, and the questionnaire in his hand was about radiation. In a recession, he reckons, recognition is worth less than a ticket. The pursuit of a reasonably cheap flat took a year.",
    "targets": [
     "punk",
     "rail",
     "puzzle",
     "questionnaire",
     "radiation",
     "recession",
     "reckon",
     "recognition",
     "pursuit",
     "reasonably"
    ],
    "ar": {
     "punk": "بونك (ستايل موسيقى)",
     "rail": "سكة حديد",
     "puzzle": "لغز",
     "questionnaire": "استبيان",
     "radiation": "إشعاع",
     "recession": "كساد اقتصادي",
     "reckon": "يعتقد / يحسب",
     "recognition": "تقدير / اعتراف",
     "pursuit": "السعي ورا حاجة",
     "reasonably": "بشكل معقول"
    }
   },
   {
    "id": "b2bd22p2",
    "title": "ورق النادي",
    "topic": "",
    "text": "The referee signed the registration form and felt relieved. A remarkable resolution followed: the club would reinforce the fence and hold the games. He sent a résumé of two pages for the part-time job there, which was ridiculous and risky at the same time.",
    "targets": [
     "referee",
     "registration",
     "relieved",
     "remarkable",
     "resolution",
     "reinforce",
     "résumé",
     "ridiculous",
     "risky"
    ],
    "ar": {
     "referee": "حكم المباراة",
     "registration": "تسجيل",
     "relieved": "مرتاح / ارتاح",
     "remarkable": "جدير بالملاحظة",
     "resolution": "قرار / حل",
     "reinforce": "يعزّز / يقوّي",
     "ridiculous": "سخيف",
     "risky": "فيه مخاطرة",
     "résumé": "سيرة ذاتية"
    }
   },
   {
    "id": "b2bd22p3",
    "title": "الموسم",
    "topic": "",
    "text": "A rival team lost its rocket of a striker, and the ruin of the season was complete. The satisfaction of the job seeker was real, though he was severely tired. In the worst scenario he starts from scratch, and a sexy offer is not always a good one.",
    "targets": [
     "rival",
     "rocket",
     "ruin",
     "satisfaction",
     "scenario",
     "scratch",
     "seeker",
     "severely",
     "sexy"
    ],
    "ar": {
     "rival": "منافس",
     "rocket": "صاروخ",
     "ruin": "خراب / يخرّب",
     "satisfaction": "الرضا",
     "scenario": "سيناريو",
     "scratch": "يخربش / من الصفر",
     "seeker": "باحث عن",
     "severely": "بشدة",
     "sexy": "جذاب"
    }
   }
  ]
 },
 {
  "n": 43,
  "label": "يوم 43",
  "note": "كلمات متقدمة: الحاجة والبحث",
  "passages": [
   {
    "id": "b2bd23p1",
    "title": "نقص في المستشفى",
    "topic": "",
    "text": "The ward was shaped like a short-term plan: a shortage of beds, and shortly after, a shortage of staff. The significance of the skull X-ray was not clear, and the so-called spare room was somehow full. Sometime in the night the numbers changed.",
    "targets": [
     "shaped",
     "short-term",
     "shortage",
     "shortly",
     "significance",
     "skull",
     "so-called",
     "somehow",
     "sometime",
     "spare"
    ],
    "ar": {
     "shaped": "على شكل",
     "short-term": "قصير المدى",
     "shortage": "نقص",
     "shortly": "بعد قليل",
     "significance": "أهمية",
     "skull": "جمجمة",
     "so-called": "اللي بيتسمى",
     "somehow": "بطريقة ما",
     "sometime": "في وقت ما",
     "spare": "احتياطي / يوفر"
    }
   },
   {
    "id": "b2bd23p2",
    "title": "مباراة الجمهور",
    "topic": "",
    "text": "The club began to specialize in one position and to specify every move, which was spectacular for the spectator but not for the coach. He could only speculate, and the speculation filled the stands. One bad pass and the water would spill, in spite of the plan, and spoil the evening.",
    "targets": [
     "specialize",
     "specify",
     "spectacular",
     "spectator",
     "speculate",
     "speculation",
     "spill",
     "spite",
     "spoil"
    ],
    "ar": {
     "specialize": "يتخصص",
     "specify": "يحدد بالتفصيل",
     "spectacular": "مذهل",
     "spectator": "متفرج",
     "speculate": "يخمّن / يتكهن",
     "speculation": "تكهن",
     "spill": "يقلب / يسكب",
     "spite": "غل / عناد",
     "spoil": "يفسد / يدلل"
    }
   },
   {
    "id": "b2bd23p3",
    "title": "الخطة",
    "topic": "",
    "text": "Her stance on the project was clear: strengthen the team steadily, stimulate the new staff, and keep a stunning first month. The subsequent reports were good, and subsequently the suffering of the first weeks looked sufficient to prove the point.",
    "targets": [
     "stance",
     "strengthen",
     "steadily",
     "stimulate",
     "stunning",
     "subsequent",
     "subsequently",
     "suffering",
     "sufficient"
    ],
    "ar": {
     "stance": "موقف",
     "strengthen": "يقوّي",
     "steadily": "بثبات",
     "stimulate": "يحفّز",
     "stunning": "مذهل الجمال",
     "subsequent": "لاحق",
     "subsequently": "بعدها",
     "suffering": "معاناة",
     "sufficient": "كافٍ"
    }
   }
  ]
 },
 {
  "n": 44,
  "label": "يوم 44",
  "note": "كلمات متقدمة: الأحداث والزمن",
  "passages": [
   {
    "id": "b2bd24p1",
    "title": "بعد العاصفة",
    "topic": "",
    "text": "The super storm left one survivor from the boat, and the rescue team had to suspend the search for a while. He could only swallow and tackle the rope with a torn tag on his shirt. A tattoo on his arm was the only tap on the shoulder he remembered from the teen who pulled him out.",
    "targets": [
     "super",
     "survival",
     "survivor",
     "suspend",
     "swallow",
     "tackle",
     "tag",
     "tap",
     "tattoo",
     "teen"
    ],
    "ar": {
     "super": "خارق / ممتاز",
     "survivor": "ناجٍ",
     "suspend": "يوقف مؤقتاً",
     "swallow": "يبلع",
     "tackle": "يتعامل مع / يعترض",
     "tag": "بطاقة / علامة",
     "tap": "ينقر / حنفية",
     "tattoo": "وشم",
     "teen": "مراهق",
     "survival": "البقاء"
    }
   },
   {
    "id": "b2bd24p2",
    "title": "المعبد",
    "topic": "",
    "text": "The temple was temporarily closed after the terror warning, and the tendency to blame terrorism was terribly strong in the territory. A thorough report on the terrorist threat came later, and every room was checked.",
    "targets": [
     "temple",
     "temporarily",
     "tendency",
     "terribly",
     "territory",
     "terror",
     "terrorism",
     "terrorist",
     "thorough"
    ],
    "ar": {
     "temple": "معبد",
     "temporarily": "مؤقتًا",
     "tendency": "نزعة / ميل",
     "terribly": "بشدة / بشكل سيئ",
     "territory": "أرض / إقليم",
     "terror": "رعب",
     "terrorism": "إرهاب",
     "terrorist": "إرهابي",
     "thorough": "شامل ودقيق"
    }
   },
   {
    "id": "b2bd24p3",
    "title": "الدورة",
    "topic": "",
    "text": "He checked the timeline thoroughly, thumb on the phone, because the timing of the tournament mattered. You could trace the old tragedy in the tragic story of the club, and that trait was hard to lose.",
    "targets": [
     "thoroughly",
     "timeline",
     "thumb",
     "timing",
     "tournament",
     "trace",
     "tragedy",
     "tragic",
     "trait"
    ],
    "ar": {
     "thoroughly": "تمامًا وبالتفصيل",
     "timeline": "جدول زمني",
     "thumb": "إبهام",
     "timing": "التوقيت",
     "tournament": "دورة / بطولة",
     "trace": "يتتبع / يقتفي",
     "tragedy": "مأساة",
     "tragic": "مأساوي",
     "trait": "صفة"
    }
   }
  ]
 },
 {
  "n": 45,
  "label": "يوم 45",
  "note": "كلمات متقدمة: الأخبار والأسفار",
  "passages": [
   {
    "id": "b2bd25p1",
    "title": "البث",
    "topic": "",
    "text": "The station had to transmit the news from the tribe, where a trap in the river had triggered a real crisis. A trillion is hard to imagine, and every troop sent there had to undergo a long wait. The ultimate uncertainty was the water itself.",
    "targets": [
     "transmit",
     "tribe",
     "trap",
     "trigger",
     "trillion",
     "troop",
     "undergo",
     "ultimate",
     "uncertainty"
    ],
    "ar": {
     "transmit": "ينقل / يبث",
     "tribe": "قبيلة",
     "trap": "فخ",
     "trigger": "يحرّض / يسبب",
     "trillion": "تريليون",
     "troop": "قوات",
     "undergo": "يخضع لـ",
     "ultimate": "الأقصى / النهائي",
     "uncertainty": "عدم يقين"
    }
   },
   {
    "id": "b2bd25p2",
    "title": "بعد الموجة",
    "topic": "",
    "text": "The village had to undertake a new plan after the tsunami, and the story began to unfold slowly. It was unfortunate that unity was not universal, and the usage of the old boats became useless from one viewpoint. A villain was easy to find, whoever he was.",
    "targets": [
     "undertake",
     "tsunami",
     "unfold",
     "unfortunate",
     "unity",
     "universal",
     "usage",
     "useless",
     "viewpoint",
     "villain"
    ],
    "ar": {
     "undertake": "يتولى / يقوم بـ",
     "tsunami": "تسونامي",
     "unfold": "يتكشف",
     "unfortunate": "مؤسف",
     "unity": "الوحدة",
     "universal": "عالمي",
     "usage": "الاستخدام",
     "useless": "بلا فايدة",
     "viewpoint": "وجهة نظر",
     "villain": "شرير"
    }
   },
   {
    "id": "b2bd25p3",
    "title": "السفر",
    "topic": "",
    "text": "His visa was refused, and the voting on the appeal was weekly, so he could only wander the airport and whisper to whoever would listen. The wisdom of waiting was the only thing left, and he had to withdraw before the season, with a wrist full of papers.",
    "targets": [
     "visa",
     "voting",
     "weekly",
     "wander",
     "whisper",
     "whoever",
     "wisdom",
     "withdraw",
     "wrist"
    ],
    "ar": {
     "visa": "تأشيرة",
     "voting": "التصويت",
     "weekly": "أسبوعي",
     "wander": "يتجول بلا هدف",
     "whisper": "يهمس",
     "whoever": "أي حد",
     "wisdom": "الحكمة",
     "withdraw": "ينسحب",
     "wrist": "رسغ"
    }
   }
  ]
 }
],
 "C1": [
 {
  "n": 1,
  "label": "يوم 1",
  "note": "أول يوم: القانون والمحاكم والمجتمع",
  "passages": [
   {
    "id": "c1d1p1",
    "title": "قانون قديم بيتغير",
    "topic": "",
    "text": "The council voted to abolish the old fine for minor offences after a long campaign. The amendment came after an audit of the courts, and the attorney who wrote it had the right to authorize the numbers. One accused man had spent two years on bail waiting for a hearing, and his case rested on a single allegation. The newspaper chose to allege that an officer had used his power to abuse the process, and the accused was allegedly told to stay silent. The accusation was never proven, but the assault on public trust was real. Parliament may amend the law again in the spring.",
    "targets": [
     "abolish",
     "amendment",
     "audit",
     "attorney",
     "authorize",
     "accused",
     "bail",
     "allegation",
     "allege",
     "abuse",
     "allegedly",
     "accusation",
     "assault",
     "amend"
    ],
    "ar": {
     "abolish": "يلغي",
     "amendment": "تعديل",
     "audit": "مراجعة وتفتيش",
     "attorney": "محامي",
     "authorize": "يفوّض / يصرّح",
     "accused": "المتهم",
     "bail": "إفراج بضمان",
     "allegation": "ادعاء لسه مش مثبت",
     "allege": "يدّعي",
     "abuse": "إساءة استخدام",
     "allegedly": "حسب ما اتقال",
     "accusation": "اتهام",
     "assault": "اعتداء",
     "amend": "يعدّل"
    }
   },
   {
    "id": "c1d1p2",
    "title": "مدرسة في الحي",
    "topic": "",
    "text": "The academy opened its doors to every adolescent in the district, and admission is free. Its director is a well known advocate of public education, and she will assert that attendance matters more than talent. At the morning assembly she made a simple assertion: a child who feels safe learns twice as fast. The school has an alliance with a local charity, and an ambassador from a neighbouring country visited last week. Two students who came as asylum seekers now sit at the front. The council gave an assurance that the adoption of the new timetable will not raise fees.",
    "targets": [
     "academy",
     "adolescent",
     "admission",
     "advocate",
     "assert",
     "assertion",
     "attendance",
     "assembly",
     "alliance",
     "ambassador",
     "asylum",
     "assurance",
     "adoption"
    ],
    "ar": {
     "academy": "أكاديمية / مدرسة متخصصة",
     "adolescent": "مراهق",
     "admission": "القبول والالتحاق",
     "advocate": "مناصر / مدافع",
     "assert": "يؤكد بثقة",
     "assertion": "تأكيد / زعم",
     "attendance": "الحضور",
     "assembly": "طابور / اجتماع عام",
     "alliance": "تحالف",
     "ambassador": "سفير",
     "asylum": "لجوء",
     "assurance": "تطمين / تأكيد",
     "adoption": "تبنّي فكرة أو قرار"
    }
   }
  ]
 },
 {
  "n": 2,
  "label": "يوم 2",
  "note": "يوم 2: إدارة المؤسسات والتغيّر البطيء",
  "passages": [
   {
    "id": "c1d2p1",
    "title": "قسم بلا مسؤول",
    "topic": "",
    "text": "The new administrator took over a department where nobody was accountable for anything. She was authorized to administer the budget herself, and she began with a simple rule: every administrative decision must be written down, so that accountability stops being a word in a report. She changed the allocation of the night shift and told the staff to allocate their hours honestly. Everyone had to adhere to one line: an absence is reported the same day, and an absent worker is replaced. She raised the allowance accordingly, and the adjustment caused an adverse reaction at first, but after a month the department ran itself.",
    "targets": [
     "administrator",
     "accountable",
     "administer",
     "administrative",
     "accountability",
     "allocation",
     "allocate",
     "adhere",
     "absence",
     "absent",
     "allowance",
     "accordingly",
     "adjustment",
     "adverse"
    ],
    "ar": {
     "administrator": "مدير إداري",
     "accountable": "مسؤول ومحاسَب",
     "administer": "يدير",
     "administrative": "إداري",
     "accountability": "المحاسبة والمسؤولية",
     "allocation": "تخصيص",
     "allocate": "يخصّص",
     "adhere": "يلتزم",
     "absence": "غياب",
     "absent": "غايب",
     "allowance": "بدل",
     "accordingly": "وبناء على كده",
     "adjustment": "تعديل",
     "adverse": "سلبي / معاكس"
    }
   },
   {
    "id": "c1d2p2",
    "title": "مكتبة الحيّ",
    "topic": "",
    "text": "The old library was made accessible to everyone when a ramp replaced the front steps. Small gifts began to accumulate in a box by the door. Over ten years the accumulation of small gifts turned into the acquisition of two thousand books, and the adaptation of the building took one summer. An alert volunteer noticed that an absurd rule kept children out after five, and she got it removed. The acceptance of the plan was never in doubt. The aesthetic of the reading room matters less than the affection people feel for it, and the aftermath of the flood was repaired faster than anyone expected. A grant will accelerate the work in the adjacent hall, where the shelves are still empty.",
    "targets": [
     "accessible",
     "accumulation",
     "acquisition",
     "adaptation",
     "alert",
     "absurd",
     "aesthetic",
     "affection",
     "aftermath",
     "accelerate",
     "adjacent",
     "acceptance",
     "accumulate"
    ],
    "ar": {
     "accessible": "متاح للجميع",
     "accumulation": "تراكم",
     "acquisition": "اقتناء",
     "adaptation": "تكييف / تعديل",
     "alert": "منتبه / يقظ",
     "absurd": "سخيف / غير منطقي",
     "aesthetic": "جمالي",
     "affection": "مودة",
     "aftermath": "آثار ما بعد الحادث",
     "accelerate": "يسرّع",
     "adjacent": "مجاور",
     "acceptance": "قبول",
     "accumulate": "يتراكم"
    }
   }
  ]
 },
 {
  "n": 3,
  "label": "يوم 3",
  "note": "يوم 3: التكنولوجيا والبحث العلمي",
  "passages": [
   {
    "id": "c1d3p1",
    "title": "فريق بيبني حاجة",
    "topic": "",
    "text": "The team wrote an algorithm that ranks every result in the browser, and the analytics showed that half the users left before the page loaded. On a slow broadband line the buffer ran dry, so they kept a backup of every file and moved the heavy work to a separate processor. The interface is now one screen with a single module, and the protocol between the phone and the server was rewritten. After the upgrade, the benchmark is a page that opens in one second, and a small activation step lets a new user start without a password, and the same code can check a cryptocurrency payment.",
    "targets": [
     "algorithm",
     "analytics",
     "browser",
     "broadband",
     "buffer",
     "backup",
     "processor",
     "interface",
     "module",
     "protocol",
     "upgrade",
     "activation",
     "cryptocurrency",
     "benchmark"
    ],
    "ar": {
     "algorithm": "خوارزمية",
     "analytics": "تحليلات",
     "browser": "متصفح",
     "broadband": "إنترنت سريع",
     "buffer": "ذاكرة مؤقتة",
     "backup": "نسخة احتياطية",
     "processor": "معالج",
     "interface": "واجهة",
     "module": "وحدة برمجية",
     "protocol": "بروتوكول / قواعد الاتصال",
     "upgrade": "ترقية",
     "activation": "تفعيل",
     "cryptocurrency": "عملة رقمية",
     "benchmark": "مقياس مرجعي للأداء"
    }
   },
   {
    "id": "c1d3p2",
    "title": "تجربة في المعمل",
    "topic": "",
    "text": "Every specimen was tested twice, and the simulation matched the experimental result within a small margin. The methodology is simple: one variable at a time, a statistical test for every correlation, and a second researcher to verify the numbers. The theoretical part of the paper came after the data, not before it, and the critique from a rival lab forced them to raise the precision of the instrument. The gain was substantial but not dramatic, and the two measures correlate only in the summer months.",
    "targets": [
     "specimen",
     "simulation",
     "experimental",
     "methodology",
     "variable",
     "statistical",
     "correlation",
     "correlate",
     "verify",
     "theoretical",
     "critique",
     "precision",
     "substantial"
    ],
    "ar": {
     "specimen": "عينة",
     "simulation": "محاكاة",
     "experimental": "تجريبي",
     "methodology": "منهجية",
     "variable": "متغير",
     "statistical": "إحصائي",
     "correlation": "ارتباط",
     "correlate": "يرتبط",
     "verify": "يتحقق من",
     "theoretical": "نظري",
     "critique": "نقد",
     "precision": "دقة",
     "substantial": "كبير / جوهري"
    }
   }
  ]
 },
 {
  "n": 4,
  "label": "يوم 4",
  "note": "يوم 4: الصحة والطب",
  "passages": [
   {
    "id": "c1d4p1",
    "title": "عيادة الحي",
    "topic": "",
    "text": "The clinic sees a chronic case every morning: a man whose kidney failed two years ago and who now comes for a dose of medicine and a clinical check. The doctor can diagnose the problem from a blood test, but a full diagnosis takes a week. During the epidemic the waiting room was closed, and one injection was enough to protect most patients, though immunity fades with age, and one infectious patient can infect a whole room. A surgical team removed a small tumor from his liver last spring, and he was home in three days.",
    "targets": [
     "chronic",
     "kidney",
     "dose",
     "clinical",
     "diagnose",
     "diagnosis",
     "epidemic",
     "injection",
     "immunity",
     "surgical",
     "tumor",
     "liver",
     "infect",
     "infectious"
    ],
    "ar": {
     "chronic": "مزمن",
     "kidney": "كلية",
     "dose": "جرعة",
     "clinical": "إكلينيكي / سريري",
     "diagnose": "يشخّص",
     "diagnosis": "تشخيص",
     "epidemic": "وباء",
     "injection": "حقنة",
     "immunity": "مناعة",
     "surgical": "جراحي",
     "tumor": "ورم",
     "liver": "كبد",
     "infect": "يعدي",
     "infectious": "معدي"
    }
   },
   {
    "id": "c1d4p2",
    "title": "بعد الحادث",
    "topic": "",
    "text": "The ward was quiet after midnight, and the only intensive case was a young man with a syndrome nobody could name. The trauma was not fatal, but the toll on his family was heavy, and a viral infection made the recovery slower. Every casualty from the road outside was brought to the same door, and the outbreak of flu in the winter filled the last bed. The transmission of the virus between patients is the reason visitors are limited, and a lethal mistake in one file can cost a life. The oldest patients are the most vulnerable, and their vulnerability grows every winter.",
    "targets": [
     "ward",
     "intensive",
     "syndrome",
     "trauma",
     "fatal",
     "toll",
     "viral",
     "casualty",
     "outbreak",
     "transmission",
     "lethal",
     "vulnerable",
     "vulnerability"
    ],
    "ar": {
     "ward": "عنبر في مستشفى",
     "intensive": "مركّز / عناية مركزة",
     "syndrome": "متلازمة",
     "trauma": "صدمة / إصابة",
     "fatal": "قاتل / مميت",
     "toll": "حصيلة الضحايا / الثمن",
     "viral": "فيروسي",
     "casualty": "مصاب",
     "outbreak": "تفشّي",
     "transmission": "انتقال",
     "lethal": "مميت",
     "vulnerable": "سريع التأثر / معرّض",
     "vulnerability": "هشاشة / قابلية للتأثر"
    }
   }
  ]
 },
 {
  "n": 5,
  "label": "يوم 5",
  "note": "يوم 5: الفلوس والشركات",
  "passages": [
   {
    "id": "c1d5p1",
    "title": "شركة على وشك الإفلاس",
    "topic": "",
    "text": "The company came close to bankruptcy after the auction of its main factory failed. Its earnings fell for three quarters, and the fiscal year closed with a levy on every imported commodity. A private equity fund bought a small stake through a franchise deal, and the dividend was cut to nothing. The board met the shareholder group and agreed to pay a premium on the remaining portfolio. Turnover improved only after a government subsidy paid for the new line.",
    "targets": [
     "bankruptcy",
     "auction",
     "earnings",
     "fiscal",
     "levy",
     "commodity",
     "equity",
     "franchise",
     "dividend",
     "shareholder",
     "premium",
     "portfolio",
     "turnover",
     "subsidy"
    ],
    "ar": {
     "bankruptcy": "إفلاس",
     "auction": "مزاد",
     "earnings": "أرباح",
     "fiscal": "مالي / خاص بالسنة المالية",
     "levy": "رسم / ضريبة",
     "commodity": "سلعة",
     "equity": "حقوق ملكية / أسهم",
     "franchise": "امتياز تجاري",
     "dividend": "توزيعات أرباح",
     "shareholder": "مساهم",
     "premium": "علاوة / مبلغ زايد",
     "portfolio": "محفظة استثمارات",
     "turnover": "حجم المبيعات / دوران",
     "subsidy": "دعم حكومي"
    }
   },
   {
    "id": "c1d5p2",
    "title": "سوق صغير",
    "topic": "",
    "text": "The town had a deficit every year, but last spring it ended with a surplus, and the council could finally lower the fee for every market transaction. A merchant who ran a small monopoly on bread lost his stake when a second bakery opened in the marketplace. Commerce is more profitable now, and productivity rose with the new ovens. Public expenditure on the road was paid by the taxpayer, not by the shop owners, and prosperity is measured in the number of people who stay.",
    "targets": [
     "deficit",
     "surplus",
     "transaction",
     "merchant",
     "monopoly",
     "stake",
     "marketplace",
     "commerce",
     "profitable",
     "productivity",
     "expenditure",
     "taxpayer",
     "prosperity"
    ],
    "ar": {
     "deficit": "عجز",
     "surplus": "فايض",
     "transaction": "معاملة",
     "merchant": "تاجر",
     "monopoly": "احتكار",
     "stake": "حصة / مصلحة",
     "marketplace": "سوق",
     "commerce": "تجارة",
     "profitable": "مربح",
     "productivity": "إنتاجية",
     "expenditure": "إنفاق",
     "taxpayer": "دافع الضرايب",
     "prosperity": "رخاء"
    }
   }
  ]
 },
 {
  "n": 6,
  "label": "يوم 6",
  "note": "يوم 6: الإعلام والنجوم",
  "passages": [
   {
    "id": "c1d6p1",
    "title": "خبر اتسرّب",
    "topic": "",
    "text": "A columnist wrote a commentary that no commentator could ignore, and a correspondent in the capital got the same footage from a source who refused to be named. The ministry would not disclose the report, and the disclosure came from a leak instead. The paper is reportedly preparing a second story, and a rumor about the minister spread for a week before his denial. Critics began to denounce the silence, and the credibility of the channel fell. A notorious interview from last year was played again all day.",
    "targets": [
     "columnist",
     "commentary",
     "commentator",
     "correspondent",
     "footage",
     "disclose",
     "disclosure",
     "leak",
     "reportedly",
     "rumor",
     "denial",
     "denounce",
     "credibility",
     "notorious"
    ],
    "ar": {
     "columnist": "كاتب عمود",
     "commentary": "تعليق / تحليل",
     "commentator": "معلّق",
     "correspondent": "مراسل",
     "footage": "لقطات مصوّرة",
     "disclose": "يفصح عن",
     "disclosure": "إفصاح",
     "leak": "تسريب",
     "reportedly": "حسب ما اتقال في الأخبار",
     "rumor": "شائعة",
     "denial": "نفي",
     "denounce": "يشجب / يندد",
     "credibility": "مصداقية",
     "notorious": "سيّئ السمعة / مشهور بشكل سيء"
    }
   },
   {
    "id": "c1d6p2",
    "title": "نجم جديد",
    "topic": "",
    "text": "The singer made her debut on a streaming show that every subscriber watched twice, and her subscription outlasted the show, and the newsletter of the label called her the discovery of the year. Her first solo gig sold out in an hour, and a comeback tour is planned for the summer. She was a nominee for a trophy nobody expected her to win, and the nomination alone changed her fee. The lineup of the festival now carries her name next to a trio that has played for twenty years.",
    "targets": [
     "debut",
     "streaming",
     "subscriber",
     "newsletter",
     "solo",
     "gig",
     "comeback",
     "nominee",
     "nomination",
     "trophy",
     "lineup",
     "trio",
     "subscription"
    ],
    "ar": {
     "debut": "أول ظهور",
     "streaming": "بث مباشر / ستريمنج",
     "subscriber": "مشترك",
     "newsletter": "نشرة بريدية",
     "solo": "منفرد",
     "gig": "حفلة",
     "comeback": "عودة بعد غياب",
     "nominee": "مرشّح",
     "nomination": "ترشيح",
     "trophy": "كأس / جايزة",
     "lineup": "قائمة المشاركين",
     "trio": "ثلاثي",
     "subscription": "اشتراك"
    }
   }
  ]
 },
 {
  "n": 7,
  "label": "يوم 7",
  "note": "يوم 7: البيئة والطاقة",
  "passages": [
   {
    "id": "c1d7p1",
    "title": "أرض بتتغير",
    "topic": "",
    "text": "A wildfire crossed the coastal road in August and burned the harvest of three farms. The ecological damage will take years to repair, and the marine life near the shore is still weak. The tide brings plastic back to the beach every morning, and the drain under the dam is full of it. Cattle now graze on terrain that was forest, and the timber trade has stopped. Agricultural work continues, but the soil needs time and the mining company upstream has to answer for its toxic water.",
    "targets": [
     "wildfire",
     "coastal",
     "harvest",
     "ecological",
     "marine",
     "tide",
     "drain",
     "dam",
     "cattle",
     "terrain",
     "timber",
     "agricultural",
     "mining",
     "toxic"
    ],
    "ar": {
     "wildfire": "حريق غابات",
     "coastal": "ساحلي",
     "harvest": "محصول / حصاد",
     "ecological": "بيئي",
     "marine": "بحري",
     "tide": "مد وجزر",
     "drain": "مصرف مياه",
     "dam": "سد",
     "cattle": "بقر / ماشية",
     "terrain": "تضاريس",
     "timber": "أخشاب",
     "agricultural": "زراعي",
     "mining": "تعدين",
     "toxic": "سام"
    }
   },
   {
    "id": "c1d7p2",
    "title": "شبكة الكهرباء",
    "topic": "",
    "text": "The national grid cannot carry the surge in demand on a hot afternoon, and the utility has to buy power from an offshore plant through a pipeline that runs under the sea. Storage of hydrogen in bulk is still experimental, but the efficiency of the new cells is better than the old diesel units. A small boost in capability came from a software change, and the strain on the network fell by a fifth. The effectiveness of the plan depends on one thing: nobody builds a house without a meter.",
    "targets": [
     "grid",
     "surge",
     "utility",
     "offshore",
     "pipeline",
     "storage",
     "hydrogen",
     "bulk",
     "efficiency",
     "boost",
     "capability",
     "strain",
     "effectiveness"
    ],
    "ar": {
     "grid": "شبكة كهرباء",
     "surge": "ارتفاع مفاجئ",
     "utility": "شركة مرافق",
     "offshore": "قبالة الساحل",
     "pipeline": "خط أنابيب",
     "storage": "تخزين",
     "hydrogen": "هيدروجين",
     "bulk": "كميات كبيرة",
     "efficiency": "كفاءة",
     "boost": "دفعة تحسين",
     "capability": "قدرة",
     "strain": "ضغط / حمل",
     "effectiveness": "فاعلية"
    }
   }
  ]
 },
 {
  "n": 8,
  "label": "يوم 8",
  "note": "يوم 8: السياسة والدولة",
  "passages": [
   {
    "id": "c1d8p1",
    "title": "انتخابات متعبة",
    "topic": "",
    "text": "The coalition lost its majority in the referendum, and the new legislation needed a mandate nobody had asked for at the ballot. The electoral map changed after one councilor left for a rival party. A congressional committee called the rule unconstitutional, and the constitutional court will decide in June. The legislature met twice that week, and the legislative calendar is now a list of promises. The republic has survived worse, but a constitutional crisis is a different thing: the constitution was written for a smaller country.",
    "targets": [
     "coalition",
     "referendum",
     "legislation",
     "mandate",
     "ballot",
     "electoral",
     "councilor",
     "congressional",
     "unconstitutional",
     "constitutional",
     "legislature",
     "legislative",
     "republic",
     "constitution"
    ],
    "ar": {
     "coalition": "تحالف أحزاب",
     "referendum": "استفتاء",
     "legislation": "تشريع",
     "mandate": "تفويض",
     "ballot": "ورقة تصويت / اقتراع",
     "electoral": "انتخابي",
     "councilor": "عضو مجلس محلي",
     "congressional": "خاص بالكونجرس",
     "unconstitutional": "غير دستوري",
     "constitutional": "دستوري",
     "legislature": "السلطة التشريعية",
     "legislative": "تشريعي",
     "republic": "جمهورية",
     "constitution": "دستور"
    }
   },
   {
    "id": "c1d8p2",
    "title": "سفير في محنة",
    "topic": "",
    "text": "The diplomat spent two years in a delicate diplomatic position and in a country whose regime had no interest in a treaty, and the embassy was the only place where both sides would talk. Sovereignty was the word used to refuse every question about jurisdiction, and the judicial system answered to one man. A ruling from last year sent the former minister into exile, and a sanction on his bank accounts followed. The summit in March will decide how much autonomy the region keeps. Parliament will debate the bill again next week, and the opposition has already tabled an amendment.",
    "targets": [
     "diplomat",
     "regime",
     "treaty",
     "embassy",
     "sovereignty",
     "jurisdiction",
     "judicial",
     "ruling",
     "exile",
     "sanction",
     "summit",
     "autonomy",
     "diplomatic",
     "parliament"
    ],
    "ar": {
     "diplomat": "دبلوماسي",
     "regime": "نظام حكم",
     "treaty": "معاهدة",
     "embassy": "سفارة",
     "sovereignty": "سيادة",
     "jurisdiction": "ولاية قضائية",
     "judicial": "قضائي",
     "ruling": "حكم قضائي",
     "exile": "منفى",
     "sanction": "عقوبة / عقوبات",
     "summit": "قمة",
     "autonomy": "حكم ذاتي",
     "diplomatic": "دبلوماسي",
     "parliament": "البرلمان"
    }
   }
  ]
 },
 {
  "n": 9,
  "label": "يوم 9",
  "note": "يوم 9: الجريمة والمحاكمة",
  "passages": [
   {
    "id": "c1d9p1",
    "title": "قضية طويلة",
    "topic": "",
    "text": "The verdict came after four days of testimony, and the last witness had to testify twice. The prosecution decided to prosecute the driver and built its case on one recording, and the prosecutor asked for the maximum penalty. The court decided to convict the driver of a felony, and the conviction rests on evidence the defense calls weak. The indictment had been changed twice, and the accused stayed in custody until the hearing. The judge chose to detain him for eight months, the detention was reviewed every thirty days, and to incarcerate him would cost the state more than the fine.",
    "targets": [
     "verdict",
     "testimony",
     "testify",
     "prosecution",
     "prosecutor",
     "convict",
     "conviction",
     "felony",
     "indictment",
     "custody",
     "detain",
     "detention",
     "incarcerate",
     "prosecute"
    ],
    "ar": {
     "verdict": "حكم",
     "testimony": "شهادة",
     "testify": "يشهد",
     "prosecution": "النيابة / الادعاء",
     "prosecutor": "المدعي العام",
     "convict": "يدين",
     "conviction": "إدانة",
     "felony": "جناية",
     "indictment": "قرار اتهام",
     "custody": "حجز / حضانة قانونية",
     "detain": "يحتجز",
     "detention": "احتجاز",
     "incarcerate": "يسجن",
     "prosecute": "يقاضي جنائياً"
    }
   },
   {
    "id": "c1d9p2",
    "title": "شكوى في القسم",
    "topic": "",
    "text": "The family decided to sue the company, and the lawsuit was filed on a Friday. Their lawyer will plead that the warning on the label was missing, and his plea is simple: nobody told them. A warrant allowed the police to seize the files, and a raid on the warehouse followed at dawn. The patrol outside the gate is part of the surveillance, and the suspicion around the manager is now public because a suspicious payment was found. The dispute over the files is now in court, and an investigator will take a statement from every worker.",
    "targets": [
     "sue",
     "lawsuit",
     "plead",
     "plea",
     "warrant",
     "seize",
     "raid",
     "patrol",
     "surveillance",
     "suspicion",
     "suspicious",
     "investigator",
     "dispute"
    ],
    "ar": {
     "sue": "يقاضي",
     "lawsuit": "قضية قضائية",
     "plead": "يدفع بحجة / يترافع",
     "plea": "مرافعة / التماس",
     "warrant": "أمر قضائي",
     "seize": "يضبط",
     "raid": "مداهمة",
     "patrol": "دورية",
     "surveillance": "مراقبة",
     "suspicion": "شك",
     "suspicious": "مريب",
     "investigator": "محقق",
     "dispute": "نزاع"
    }
   }
  ]
 },
 {
  "n": 10,
  "label": "يوم 10",
  "note": "يوم 10: الحرب والصراع",
  "passages": [
   {
    "id": "c1d10p1",
    "title": "مدينة تحت الحصار",
    "topic": "",
    "text": "The militia took the airport in a coup that nobody expected, and a militant faction of the old army joined them before dawn. A rebel commander now controls the northern road, and the rebellion has cost more than the war itself. Modern warfare is fought with a missile from thirty kilometres away, and combat in the city is house by house. On the battlefield outside the walls, a hostage was exchanged for three prisoners. The government refused to surrender, and the hostile tone of the talks made a massacre more likely.",
    "targets": [
     "militia",
     "coup",
     "faction",
     "rebel",
     "rebellion",
     "warfare",
     "missile",
     "combat",
     "battlefield",
     "hostage",
     "surrender",
     "hostile",
     "massacre",
     "militant"
    ],
    "ar": {
     "militia": "مليشيا",
     "coup": "انقلاب",
     "faction": "فصيل",
     "rebel": "متمرد",
     "rebellion": "تمرد",
     "warfare": "حرب / أسلوب قتال",
     "missile": "صاروخ",
     "combat": "قتال",
     "battlefield": "ساحة المعركة",
     "hostage": "رهينة",
     "surrender": "استسلام",
     "hostile": "عدائي",
     "massacre": "مذبحة",
     "militant": "مسلّح متشدد"
    }
   },
   {
    "id": "c1d10p2",
    "title": "مخيم على الحدود",
    "topic": "",
    "text": "The humanitarian convoy reached the border at night, and the aide who led it had to evacuate two hundred civilian families from a tribal area where a militia was active. The genocide of the last decade is still in every report, and humanity seems to learn nothing. A neutral country agreed to intervene, but the intervention needs a mandate and restraint from both sides. To provoke a fight now would be devastating for the refuge that already holds forty thousand people.",
    "targets": [
     "humanitarian",
     "aide",
     "evacuate",
     "civilian",
     "tribal",
     "genocide",
     "humanity",
     "intervene",
     "intervention",
     "restraint",
     "provoke",
     "devastating",
     "refuge"
    ],
    "ar": {
     "humanitarian": "إنساني",
     "aide": "مساعد",
     "evacuate": "يُخلي",
     "civilian": "مدني",
     "tribal": "قبلي",
     "genocide": "إبادة جماعية",
     "humanity": "الإنسانية",
     "intervene": "يتدخل",
     "intervention": "تدخل",
     "restraint": "ضبط النفس",
     "provoke": "يستفز",
     "devastating": "مدمّر",
     "refuge": "ملجأ"
    }
   }
  ]
 },
 {
  "n": 11,
  "label": "يوم 11",
  "note": "يوم 11: الشغل والمهنة",
  "passages": [
   {
    "id": "c1d11p1",
    "title": "مقابلة ومنصب",
    "topic": "",
    "text": "The recruitment process took three weeks, and the personnel office asked every candidate to delegate one task to a colleague during the trial day. The supervisor had to supervise the whole floor and report on supervision once a week. On the roster, the night shift is marked in red, and the manager can appoint a deputy without a vote. A resignation arrived on Monday, a dismissal followed on Tuesday, and the contractor who replaced them has no tenure at all. They decided to nominate her for the permanent post.",
    "targets": [
     "recruitment",
     "personnel",
     "delegate",
     "supervisor",
     "supervise",
     "supervision",
     "roster",
     "appoint",
     "resignation",
     "dismissal",
     "contractor",
     "tenure",
     "nominate"
    ],
    "ar": {
     "recruitment": "توظيف",
     "personnel": "الموظفين / شؤون العاملين",
     "delegate": "يفوّض",
     "supervisor": "مشرف",
     "supervise": "يشرف على",
     "supervision": "إشراف",
     "roster": "جدول المناوبات",
     "appoint": "يعيّن",
     "resignation": "استقالة",
     "dismissal": "فصل من العمل",
     "contractor": "متعاقد",
     "tenure": "مدة البقاء في المنصب",
     "nominate": "يرشّح"
    }
   },
   {
    "id": "c1d11p2",
    "title": "جامعة المدينة",
    "topic": "",
    "text": "The university wants every freshman and sophomore to attain a basic level of literacy before the second year, and the tuition for that course is paid by the state. An educator with thirty years of experience runs the program, and her guidance is simple: read one long text a week. A mentor and a counselor are available for anyone who struggles, and the counseling service is free. The faculty rewards excellence but tolerates an exceptional case, and a mature student who decides to enroll late gets the same support.",
    "targets": [
     "freshman",
     "sophomore",
     "attain",
     "literacy",
     "tuition",
     "educator",
     "guidance",
     "mentor",
     "counselor",
     "counseling",
     "excellence",
     "exceptional",
     "mature",
     "enroll"
    ],
    "ar": {
     "freshman": "طالب سنة أولى",
     "sophomore": "طالب سنة تانية",
     "attain": "يبلغ / يحقق",
     "literacy": "القدرة على القراءة والكتابة",
     "tuition": "مصاريف الدراسة",
     "educator": "مربّي / أستاذ",
     "guidance": "إرشاد",
     "mentor": "مرشد / موجّه",
     "counselor": "أخصائي إرشاد",
     "counseling": "إرشاد نفسي",
     "excellence": "تميّز",
     "exceptional": "استثنائي",
     "mature": "ناضج",
     "enroll": "يسجّل في"
    }
   }
  ]
 },
 {
  "n": 12,
  "label": "يوم 12",
  "note": "يوم 12: العيلة والبيت",
  "passages": [
   {
    "id": "c1d12p1",
    "title": "عيلة بتكبر",
    "topic": "",
    "text": "Her spouse works nights, so the parental duties fell on her during the pregnancy, and the nursery was ready two weeks before the infant arrived. Her beloved aunt, a widow since 2019, became a companion more than a guest. What holds them together is not a contract but loyalty, and both are dedicated to a mutual arrangement: one cooks, one reads. The intimate part of family life is small and ordinary, and every sacrifice is a way to bind the family to a promise nobody wrote down.",
    "targets": [
     "spouse",
     "parental",
     "pregnancy",
     "nursery",
     "infant",
     "beloved",
     "widow",
     "companion",
     "loyalty",
     "dedicated",
     "mutual",
     "intimate",
     "sacrifice",
     "bind"
    ],
    "ar": {
     "spouse": "الزوج أو الزوجة",
     "parental": "خاص بالأبوة والأمومة",
     "pregnancy": "حمل",
     "nursery": "حضانة",
     "infant": "رضيع",
     "beloved": "عزيز / محبوب",
     "widow": "أرملة",
     "companion": "رفيق",
     "loyalty": "وفاء",
     "dedicated": "متفانٍ",
     "mutual": "متبادل",
     "intimate": "حميمي / قريب جداً",
     "sacrifice": "تضحية",
     "bind": "يربط"
    }
   },
   {
    "id": "c1d12p2",
    "title": "بيت في الضيعة",
    "topic": "",
    "text": "The landlord raised the rent of the tenant who has lived in the same residence for nine years, and the residential street is now half suburban and half farmland. A neighboring family keeps chickens in the shed, and a nest of swallows sits above the lawn. The house is situated on a corner, and its maintenance costs more than the rent. Preservation of the old shutters is a condition of the lease, and every family gathering ends with a list of repairs.",
    "targets": [
     "landlord",
     "tenant",
     "residence",
     "residential",
     "suburban",
     "neighboring",
     "nest",
     "lawn",
     "shed",
     "situated",
     "maintenance",
     "preservation",
     "gathering"
    ],
    "ar": {
     "landlord": "صاحب العقار",
     "tenant": "مستأجر",
     "residence": "مسكن / إقامة",
     "residential": "سكني",
     "suburban": "خاص بالضواحي",
     "neighboring": "مجاور",
     "nest": "عش",
     "lawn": "نجيلة / حديقة",
     "shed": "سقيفة / كوخ صغير",
     "situated": "واقع / موجود",
     "maintenance": "صيانة",
     "preservation": "حفاظ على",
     "gathering": "لمة / تجمع"
    }
   }
  ]
 },
 {
  "n": 13,
  "label": "يوم 13",
  "note": "يوم 13: المدينة والشحن والخدمات",
  "passages": [
   {
    "id": "c1d13p1",
    "title": "ميناء المدينة",
    "topic": "",
    "text": "The municipal council wants every civic group to take part in the citizenship program, and the first project is the intersection beside the port. A carriage of goods used to block the transit lane, and the shipping company moved its cargo to a warehouse outside the wall. The fleet has eleven vessels, a vessel is checked every month, and every one of them is listed in a catalog that the customs office keeps. The layout is simple: the boundary of the port is marked by a low wall and a single gate.",
    "targets": [
     "municipal",
     "civic",
     "citizenship",
     "intersection",
     "carriage",
     "transit",
     "shipping",
     "cargo",
     "warehouse",
     "fleet",
     "vessel",
     "catalog",
     "boundary",
     "layout"
    ],
    "ar": {
     "municipal": "خاص بالبلدية",
     "civic": "مدني / خاص بالمواطنة",
     "citizenship": "مواطنة",
     "intersection": "تقاطع طرق",
     "carriage": "عربة / نقل",
     "transit": "عبور / نقل",
     "shipping": "شحن",
     "cargo": "بضاعة",
     "warehouse": "مخزن",
     "fleet": "أسطول",
     "vessel": "سفينة",
     "catalog": "فهرس / كتالوج",
     "boundary": "حدود",
     "layout": "تخطيط"
    }
   },
   {
    "id": "c1d13p2",
    "title": "مكتب صغير",
    "topic": "",
    "text": "The listing of every item is now digital, and the inventory is checked once a month. A booking takes two minutes, which is handy for a small office, and the handling of complaints is part of the same setup. Coordination between the two branches needs a coordinator who can coordinate the drivers, and the processing of each order is timed. The operational side looks simple from outside, but reliability is what keeps the customers, and a timely answer is worth more than a discount.",
    "targets": [
     "listing",
     "inventory",
     "booking",
     "handy",
     "handling",
     "setup",
     "coordination",
     "coordinator",
     "coordinate",
     "processing",
     "operational",
     "reliability",
     "timely"
    ],
    "ar": {
     "listing": "قائمة / إدراج",
     "inventory": "جرد المخزون",
     "booking": "حجز",
     "handy": "عملي / مفيد",
     "handling": "التعامل مع",
     "setup": "تجهيز / إعداد",
     "coordination": "تنسيق",
     "coordinator": "منسّق",
     "coordinate": "ينسّق",
     "processing": "معالجة",
     "operational": "تشغيلي",
     "reliability": "موثوقية",
     "timely": "في وقته"
    }
   }
  ]
 },
 {
  "n": 14,
  "label": "يوم 14",
  "note": "يوم 14: المشاعر والشخصية",
  "passages": [
   {
    "id": "c1d14p1",
    "title": "سنة صعبة",
    "topic": "",
    "text": "The grief after his brother died turned into guilt, and then into rage that he could not explain. He had no hatred for anyone, but he asked for no mercy either, and the compassion of his friends felt like pity. His dignity kept him standing, humble in a way that annoyed him, and his resilience surprised the doctors. For months he lived in misery, thrilled by nothing, and the frustration of small tasks became an embarrassment he hid. His obsession with the accident file was the only thing that gave the days a shape, and the distress in his voice scared his mother.",
    "targets": [
     "grief",
     "guilt",
     "rage",
     "hatred",
     "mercy",
     "compassion",
     "dignity",
     "resilience",
     "misery",
     "thrilled",
     "frustration",
     "embarrassment",
     "obsession",
     "humble",
     "distress"
    ],
    "ar": {
     "grief": "حزن شديد",
     "guilt": "ذنب / إحساس بالذنب",
     "rage": "غضب شديد",
     "hatred": "كره",
     "mercy": "رحمة",
     "compassion": "شفقة / تعاطف",
     "dignity": "كرامة",
     "resilience": "قدرة على الصمود",
     "misery": "بؤس",
     "thrilled": "مبسوط جداً",
     "frustration": "إحباط",
     "embarrassment": "إحراج",
     "obsession": "هوس",
     "humble": "متواضع",
     "distress": "ضيق شديد"
    }
   },
   {
    "id": "c1d14p2",
    "title": "شخصية في العمل",
    "topic": "",
    "text": "The new manager is charming in a meeting and full of charm in a corridor, and his wit saves him when a number is wrong. His integrity is not in doubt, and his virtue is patience with people who are slower than him. He has tolerance for mistakes but he will not tolerate a lie, and his ego is smaller than his salary suggests. He does not obsess over detail, he trusts his judgement, and his optimism is the reason the team stayed. He speaks frankly, and his courtesy costs him nothing. She was keen to leave the meeting early, though she said nothing to the chair.",
    "targets": [
     "charming",
     "charm",
     "wit",
     "integrity",
     "virtue",
     "tolerance",
     "tolerate",
     "ego",
     "obsess",
     "optimism",
     "frankly",
     "courtesy",
     "keen"
    ],
    "ar": {
     "charming": "ساحر / جذاب",
     "charm": "جاذبية / سحر",
     "wit": "ذكاء في الكلام / خفة دم",
     "integrity": "نزاهة",
     "virtue": "فضيلة",
     "tolerance": "تسامح",
     "tolerate": "يتحمّل",
     "ego": "الأنا / الغرور",
     "obsess": "يهتم بشكل مرضي",
     "optimism": "تفاؤل",
     "frankly": "بصراحة",
     "courtesy": "لياقة / مجاملة",
     "keen": "متحمّس / حريص على"
    }
   }
  ]
 },
 {
  "n": 15,
  "label": "يوم 15",
  "note": "يوم 15: التفكير والمعرفة",
  "passages": [
   {
    "id": "c1d15p1",
    "title": "قرار صعب",
    "topic": "",
    "text": "The decision needed cognitive effort, and consciousness of the risk made everyone slower. His reasoning was clear but his logic had a hole, and a rational answer is not always a good one. The ignorance of the committee was the real problem, and curiosity alone cannot fix it. The imagery in the report was chosen to persuade, not to explain, and the ideology behind the doctrine was never written down. A philosopher in the room was skeptical of every number, and he asked for one thing: the premise, not the instinct of the room.",
    "targets": [
     "cognitive",
     "consciousness",
     "reasoning",
     "logic",
     "rational",
     "ignorance",
     "curiosity",
     "imagery",
     "ideology",
     "doctrine",
     "philosopher",
     "premise",
     "instinct",
     "skeptical"
    ],
    "ar": {
     "cognitive": "معرفي / ذهني",
     "consciousness": "إدراك / وعي",
     "reasoning": "استدلال",
     "logic": "منطق",
     "rational": "عقلاني",
     "ignorance": "جهل",
     "curiosity": "فضول",
     "imagery": "صور بلاغية",
     "ideology": "إيديولوجيا",
     "doctrine": "عقيدة / مبدأ",
     "philosopher": "فيلسوف",
     "premise": "مقدمة / فرضية أساسية",
     "instinct": "غريزة / حدس",
     "skeptical": "متشكك"
    }
   },
   {
    "id": "c1d15p2",
    "title": "بحث عن دليل",
    "topic": "",
    "text": "The indicator they chose was a poor one, and the confirmation came from a source nobody checked. The distinction between cause and effect was lost, and the clarity of the summary hid a vague claim. An explicit promise is easier to test than a vague one, and the results were presumably checked twice, seemingly by the same person. The report is notable for what it leaves out, notably the cost, namely the cost of the second year, and thereby it avoids the question. Thereafter the consistency of the numbers is all that is left.",
    "targets": [
     "indicator",
     "confirmation",
     "distinction",
     "clarity",
     "vague",
     "explicit",
     "presumably",
     "seemingly",
     "notably",
     "namely",
     "thereby",
     "thereafter",
     "consistency"
    ],
    "ar": {
     "indicator": "مؤشر",
     "confirmation": "تأكيد",
     "distinction": "تمييز / فرق",
     "clarity": "وضوح",
     "vague": "غامض",
     "explicit": "صريح",
     "presumably": "على ما يبدو / المفروض",
     "seemingly": "ظاهرياً",
     "notably": "بشكل ملحوظ",
     "namely": "أي / وتحديداً",
     "thereby": "وبذلك",
     "thereafter": "بعد كده",
     "consistency": "اتساق / ثبات"
    }
   }
  ]
 },
 {
  "n": 16,
  "label": "يوم 16",
  "note": "يوم 16: اللغة والكلام",
  "passages": [
   {
    "id": "c1d16p1",
    "title": "خطاب في قاعة",
    "topic": "",
    "text": "She can articulate an argument in a way that makes the whole room listen, and her verbal skill is matched by a vocal delivery that never shakes. The rhetoric of the speech was simple, and the discourse that followed it in the press was not. A transcript of the questions shows how often she used irony, and the one answer she gave ironically became the headline. She did not exaggerate a single number, and nothing in the text was misleading. Her accent was pronounced, a line of verse from an old poet opened the speech, the message was transparent, and transparency is rare in that building.",
    "targets": [
     "articulate",
     "verbal",
     "vocal",
     "rhetoric",
     "discourse",
     "transcript",
     "irony",
     "ironically",
     "exaggerate",
     "misleading",
     "transparent",
     "transparency",
     "verse",
     "pronounced"
    ],
    "ar": {
     "articulate": "يعبّر بوضوح",
     "verbal": "لفظي",
     "vocal": "صوتي",
     "rhetoric": "بلاغة / خطابة",
     "discourse": "خطاب / نقاش",
     "transcript": "نص مكتوب للحوار",
     "irony": "سخرية / تهكم",
     "ironically": "بسخرية",
     "exaggerate": "يبالغ",
     "misleading": "مضلل",
     "transparent": "شفاف",
     "transparency": "شفافية",
     "verse": "شعر / بيت شعر",
     "pronounced": "واضح / شديد"
    }
   },
   {
    "id": "c1d16p2",
    "title": "إعلان رسمي",
    "topic": "",
    "text": "The notification arrived on a Sunday, and the office had to notify every family by noon. The declaration was short, and the minister chose to proclaim a new policy without a debate. A memo and a memoir by the same official sit in the archive, and a biography of him is being written. The two letters correspond in tone, and the corresponding passages are almost identical. Each witness gave a respective account, respectively in writing and in person, and the team began to formulate a formula that nobody could dispute.",
    "targets": [
     "notification",
     "notify",
     "declaration",
     "proclaim",
     "memo",
     "memoir",
     "biography",
     "correspond",
     "corresponding",
     "respective",
     "respectively",
     "formulate",
     "formula"
    ],
    "ar": {
     "notification": "إشعار",
     "notify": "يبلّغ",
     "declaration": "إعلان",
     "proclaim": "يعلن رسمياً",
     "memo": "مذكرة داخلية",
     "memoir": "مذكرات شخصية",
     "biography": "سيرة ذاتية",
     "correspond": "يتوافق / يتراسل",
     "corresponding": "مقابل / مطابق",
     "respective": "الخاص بكل واحد",
     "respectively": "على الترتيب",
     "formulate": "يصوغ",
     "formula": "صيغة"
    }
   }
  ]
 },
 {
  "n": 17,
  "label": "يوم 17",
  "note": "يوم 17: المجتمع والفن",
  "passages": [
   {
    "id": "c1d17p1",
    "title": "عيادة في وسط البلد",
    "topic": "",
    "text": "The clinic became the centre of a fight about abortion that turned a quiet activist into a national figure. The aggression of the two sides grew acute, and the two camps looked alike from a distance, each side treating the other as alien, amid claims that nobody could check. An amateur reporter drew an analogy with the acid attacks of the nineties, and the party tried to align its message with the mood of the street. The alignment lasted a week. An all-time record for turnout was broken, and every ally of the clinic celebrated.",
    "targets": [
     "abortion",
     "activist",
     "aggression",
     "acute",
     "alike",
     "amid",
     "amateur",
     "analogy",
     "acid",
     "align",
     "alignment",
     "all-time",
     "ally",
     "alien"
    ],
    "ar": {
     "abortion": "إجهاض",
     "activist": "ناشط",
     "aggression": "عدوانية",
     "acute": "حاد / شديد",
     "alike": "متشابهين",
     "amid": "في وسط",
     "amateur": "هاوي / غير محترف",
     "analogy": "مقارنة / تشبيه",
     "acid": "حمضي / حامض",
     "align": "يصفّ / يوحّد",
     "alignment": "توافق / اصطفاف",
     "all-time": "على مر التاريخ",
     "ally": "حليف",
     "alien": "غريب / أجنبي"
    }
   },
   {
    "id": "c1d17p2",
    "title": "سوق قديم",
    "topic": "",
    "text": "An anonymous donor paid for an architectural survey of the old market, and the aluminum roof was replaced by an anchor of steel beams. A small apparel shop under the angel on the corner is the most appealing unit in the plan, and the appetite for a food hall grew after the survey. Neighbours began to applaud the design, and their appreciation was written into the report. The rules are applicable to every tenant, and the restoration itself is an accomplishment nobody expected in one year. A single accessory shop remains closed.",
    "targets": [
     "anonymous",
     "architectural",
     "aluminum",
     "anchor",
     "angel",
     "apparel",
     "appealing",
     "appetite",
     "applaud",
     "appreciation",
     "applicable",
     "accomplishment",
     "accessory"
    ],
    "ar": {
     "anonymous": "مجهول الهوية",
     "architectural": "معماري",
     "aluminum": "ألومنيوم",
     "anchor": "مرساة / نقطة تثبيت",
     "angel": "ملاك",
     "apparel": "ملابس",
     "appealing": "جذاب",
     "appetite": "شهية / رغبة",
     "applaud": "يصفّق / يشيد",
     "appreciation": "تقدير",
     "applicable": "قابل للتطبيق",
     "accomplishment": "إنجاز",
     "accessory": "إكسسوار / ملحق"
    }
   }
  ]
 },
 {
  "n": 18,
  "label": "يوم 18",
  "note": "يوم 18: الأرشيف والذاكرة",
  "passages": [
   {
    "id": "c1d18p1",
    "title": "ملف قديم",
    "topic": "",
    "text": "The archive of the old arena holds an array of files on the assassination, and the arm of the state that kept them has never opened the boxes. A young historian had to assemble the story from ash and paper, and her aspiration is simple: to aspire to the truth rather than to a headline. Every document is authentic, and she can attribute each one to a name. The auto industry files were released last year, and their availability changed the book. Readers await the second volume.",
    "targets": [
     "archive",
     "arena",
     "array",
     "assassination",
     "arm",
     "assemble",
     "ash",
     "aspiration",
     "aspire",
     "authentic",
     "attribute",
     "auto",
     "availability",
     "await"
    ],
    "ar": {
     "archive": "أرشيف",
     "arena": "صالة / ساحة",
     "array": "تشكيلة / مجموعة",
     "assassination": "اغتيال",
     "arm": "ذراع / فرع",
     "assemble": "يجمع",
     "ash": "رماد",
     "aspiration": "طموح",
     "aspire": "يطمح",
     "authentic": "أصلي / موثّق",
     "attribute": "ينسب",
     "auto": "سيارات",
     "availability": "توفر / إتاحة",
     "await": "ينتظر"
    }
   },
   {
    "id": "c1d18p2",
    "title": "وقفة على الرصيف",
    "topic": "",
    "text": "The bench was bare and the bench itself was awkward to sit on, but it gave a good view of the banner and the beam above the stage. A bang from a barrel in the alley made everyone jump, and a bat flew over the backdrop of the small theatre. The backing of the council was behind the project, and a behavioral study on behalf of the residents was paid for by a fund. Nobody could attribute the noise to the beast that people talked about.",
    "targets": [
     "awkward",
     "backdrop",
     "backing",
     "bang",
     "banner",
     "bare",
     "barrel",
     "bat",
     "beam",
     "beast",
     "behalf",
     "behavioral",
     "bench"
    ],
    "ar": {
     "awkward": "محرج / غير مريح",
     "backdrop": "خلفية",
     "backing": "دعم",
     "bang": "صوت انفجار / ضربة",
     "banner": "لافتة",
     "bare": "عارٍ / خالي",
     "barrel": "برميل",
     "bat": "خفاش",
     "beam": "كمرة / شعاع",
     "beast": "وحش / حيوان ضخم",
     "behalf": "نيابة عن",
     "behavioral": "سلوكي",
     "bench": "دكة / مقعد"
    }
   }
  ]
 },
 {
  "n": 19,
  "label": "يوم 19",
  "note": "يوم 19: النجاح والفشل",
  "passages": [
   {
    "id": "c1d19p1",
    "title": "مشروع تحت الأرض",
    "topic": "",
    "text": "Beneath the market the tunnel was dark, and the beneficiary of the contract was a cousin of the bishop, a bizarre detail that made the papers. A blade of light came through the crack, and the blast of cold air made the workers bleed at the hands. The company promised to blend the old brick with new stone, and the ceremony was a blessing for the mayor, with a cold beverage for every guest, though the small print would betray the tenants later. Critics say the plan will blow the budget and boast of savings that do not exist.",
    "targets": [
     "beneath",
     "beneficiary",
     "bishop",
     "bizarre",
     "blade",
     "blast",
     "bleed",
     "blend",
     "bless",
     "blessing",
     "blow",
     "boast",
     "betray",
     "beverage"
    ],
    "ar": {
     "beneath": "تحت",
     "beneficiary": "المستفيد",
     "bishop": "أسقف",
     "bizarre": "غريب جداً",
     "blade": "شفرة / نصل",
     "blast": "انفجار / هبّة",
     "bleed": "ينزف",
     "blend": "يمزج",
     "bless": "يبارك",
     "blessing": "بركة",
     "blow": "ينفخ / يضيّع",
     "boast": "يتفاخر",
     "betray": "يخون",
     "beverage": "مشروب"
    }
   },
   {
    "id": "c1d19p2",
    "title": "شركة في سنة واحدة",
    "topic": "",
    "text": "The start-up had a bonus plan to bolster morale, and the boom in the market helped it bounce back after a bad bout in the spring. A breach of the contract caused a breakdown in talks, but a breakthrough came when a buddy of the founder joined the board. The breed of engineer they hire is brutal on detail, and every bundle of data goes through two checks. The burden of the first year was heavier than the founders admit. The engineers were delighted when the tunnel finally opened, though the budget had doubled.",
    "targets": [
     "bolster",
     "bonus",
     "boom",
     "bounce",
     "bout",
     "breach",
     "breakdown",
     "breakthrough",
     "breed",
     "brutal",
     "buddy",
     "bundle",
     "burden",
     "delighted"
    ],
    "ar": {
     "bolster": "يعزّز",
     "bonus": "مكافأة",
     "boom": "ازدهار",
     "bounce": "يرتد / يتعافى",
     "bout": "نوبة / فترة قصيرة",
     "breach": "خرق / خرق عقد",
     "breakdown": "انهيار / تعطل",
     "breakthrough": "اختراق / إنجاز مهم",
     "breed": "نوع / سلالة",
     "brutal": "قاسٍ / وحشي",
     "buddy": "صاحب / رفيق",
     "bundle": "حزمة",
     "burden": "عبء",
     "delighted": "مبسوط جداً / مسرور"
    }
   }
  ]
 },
 {
  "n": 20,
  "label": "يوم 20",
  "note": "يوم 20: الأسواق والمؤسسات",
  "passages": [
   {
    "id": "c1d20p1",
    "title": "مزاد الأثاث",
    "topic": "",
    "text": "The cabinet met on the day of the burial, and a burst of anger in the room was picked up by every channel. The buzz around the auction was louder than the calculation behind it, and a cancellation of two lots changed the total. A canvas by a local painter hung beside a stall that would cater for three hundred guests, and the casino owner who paid for it spoke about capitalism as if it were a hobby. A capitalist from the coast bought the lot, with caution, and a cautious bid from a museum came too late. The deal would carve up the estate.",
    "targets": [
     "cabinet",
     "burial",
     "burst",
     "buzz",
     "calculation",
     "cancellation",
     "canvas",
     "cater",
     "casino",
     "capitalism",
     "capitalist",
     "caution",
     "cautious",
     "carve"
    ],
    "ar": {
     "cabinet": "مجلس الوزراء / خزانة",
     "burial": "دفن",
     "burst": "انفجار مفاجئ",
     "buzz": "ضجة / حديث الناس",
     "calculation": "حساب",
     "cancellation": "إلغاء",
     "canvas": "لوحة قماشية",
     "cater": "يقدّم الطعام",
     "casino": "كازينو",
     "capitalism": "رأسمالية",
     "capitalist": "رأسمالي",
     "caution": "حذر",
     "cautious": "حذر",
     "carve": "ينحت / يقطّع"
    }
   },
   {
    "id": "c1d20p2",
    "title": "حيّ قديم بيتغيّر",
    "topic": "",
    "text": "The council had to cease work on the cemetery wall when the chamber voted against it, and the chaos that followed was easy to characterize as a quarrel about a charter. The chill of the evening kept people indoors, and the choir practised in a room where a chunk of the ceiling had fallen. Rumours circulate faster than facts, and the circulation of a single photo started a clash between two families. The classification of the building as heritage is the only thing that stopped the demolition.",
    "targets": [
     "cease",
     "cemetery",
     "chamber",
     "chaos",
     "characterize",
     "charter",
     "chill",
     "choir",
     "chunk",
     "circulate",
     "circulation",
     "clash",
     "classification"
    ],
    "ar": {
     "cease": "يتوقف",
     "cemetery": "مقابر",
     "chamber": "غرفة / مجلس",
     "chaos": "فوضى",
     "characterize": "يوصّف / يميّز",
     "charter": "ميثاق",
     "chill": "برودة",
     "choir": "كورال / جوقة",
     "chunk": "قطعة كبيرة",
     "circulate": "يتداول / ينتشر",
     "circulation": "تداول / انتشار",
     "clash": "اشتباك / صدام",
     "classification": "تصنيف"
    }
   }
  ]
 },
 {
  "n": 21,
  "label": "يوم 21",
  "note": "يوم 21: الفرق والتعاون",
  "passages": [
   {
    "id": "c1d21p1",
    "title": "فريقين في شركة",
    "topic": "",
    "text": "Two teams had to collaborate on a single file, and the collaboration broke down when a collision of names delayed the launch. The commissioner asked them to commence again with a collective plan, and a communist member of the board called the cluster of small suppliers comparable to a cartel. The cling of the old system was hard to break, and a closure of the factory would coincide with the election. One cocktail party fixed more than a month of talks, and the result was enough to compel the two teams to share one calendar.",
    "targets": [
     "collaborate",
     "collaboration",
     "collision",
     "commissioner",
     "commence",
     "collective",
     "communist",
     "cluster",
     "comparable",
     "cling",
     "closure",
     "coincide",
     "cocktail",
     "compel"
    ],
    "ar": {
     "collaborate": "يتعاون",
     "collaboration": "تعاون",
     "collision": "تصادم",
     "commissioner": "مفوض / مسؤول كبير",
     "commence": "يبدأ",
     "collective": "جماعي",
     "communist": "شيوعي",
     "cluster": "مجموعة متقاربة",
     "comparable": "قابل للمقارنة",
     "cling": "يتشبث",
     "closure": "إغلاق",
     "coincide": "يتزامن",
     "cocktail": "كوكتيل",
     "compel": "يجبر"
    }
   },
   {
    "id": "c1d21p2",
    "title": "شهادة ومهارة",
    "topic": "",
    "text": "The candidate had to compile a portfolio, and the panel found the case compelling. Her compensation was lower than the market, but the compensation package included training, and her competence in two languages was never in doubt. She is a competent manager with a complement of skills that fits the team, and the complexity of the project did not frighten her. Compliance with the new rules is part of the job, and everyone must comply from the first week, though the state will compensate the office for the training, and one complication delayed her start. The composition of the committee, and its willingness to compromise, decided the rest.",
    "targets": [
     "compelling",
     "compensation",
     "compensate",
     "competence",
     "competent",
     "compile",
     "complement",
     "complexity",
     "compliance",
     "complication",
     "comply",
     "composition",
     "compromise"
    ],
    "ar": {
     "compelling": "مقنع بقوة",
     "compensation": "تعويض / أجر",
     "compensate": "يعوّض",
     "competence": "كفاءة",
     "competent": "كفء",
     "compile": "يجمع ويجمّع",
     "complement": "مكمّل",
     "complexity": "تعقيد",
     "compliance": "التزام بالقواعد",
     "complication": "تعقيد / مشكلة طارئة",
     "comply": "يلتزم",
     "composition": "تشكيل / تكوين",
     "compromise": "حل وسط"
    }
   }
  ]
 },
 {
  "n": 22,
  "label": "يوم 22",
  "note": "يوم 22: الصراع والاتفاق",
  "passages": [
   {
    "id": "c1d22p1",
    "title": "اجتماع متوتر",
    "topic": "",
    "text": "The director tried to conceal the report, but a leak forced him to concede that the figures were wrong. Nobody could conceive of a concession that the other side would accept, and the board chose to condemn the delay in public. He had to confess before the committee, and the confession was shorter than the file. A configuration error had confined the data to one server and cut the connectivity of the whole floor, and the confrontation in the corridor was worse than the meeting. The congregation outside had come to congratulate the staff who resigned.",
    "targets": [
     "conceal",
     "concede",
     "conceive",
     "concession",
     "condemn",
     "confess",
     "confession",
     "configuration",
     "confine",
     "confront",
     "confrontation",
     "congratulate",
     "congregation",
     "connectivity"
    ],
    "ar": {
     "conceal": "يخفي",
     "concede": "يعترف / يتنازل",
     "conceive": "يتصور",
     "concession": "تنازل",
     "condemn": "يدين / يشجب",
     "confess": "يعترف",
     "confession": "اعتراف",
     "configuration": "إعداد / تهيئة",
     "confine": "يحصر",
     "confront": "يواجه",
     "confrontation": "مواجهة",
     "congratulate": "يهنّئ",
     "congregation": "جماعة المصلين / جمع",
     "connectivity": "اتصال الشبكة"
    }
   },
   {
    "id": "c1d22p2",
    "title": "مدينة بعد الحرب",
    "topic": "",
    "text": "The new mayor had to conquer a habit of silence before he could conserve what was left of the old centre. A consensus on the budget took three consecutive sessions, and consent was given only after a consultation with every district. The plan is to consolidate the small clinics into one hospital, but a constraint on land may prevent it. A second term would constitute a break with the past, and his conscience is the only thing that will contemplate it, though the contempt of the old guard is hard to take. His opponents contend that the money is gone.",
    "targets": [
     "conquer",
     "conserve",
     "consensus",
     "consecutive",
     "consent",
     "consultation",
     "consolidate",
     "constraint",
     "contemplate",
     "contempt",
     "contend",
     "constitute",
     "conscience"
    ],
    "ar": {
     "conquer": "يقهر / يغلب",
     "conserve": "يحافظ على",
     "consensus": "توافق",
     "consecutive": "متتالي",
     "consent": "موافقة",
     "consultation": "تشاور",
     "consolidate": "يدمج / يثبّت",
     "constraint": "قيد",
     "contemplate": "يفكر في",
     "contempt": "احتقار",
     "contend": "يجادل / يزعم",
     "constitute": "يشكّل",
     "conscience": "ضمير"
    }
   }
  ]
 },
 {
  "n": 23,
  "label": "يوم 23",
  "note": "يوم 23: المنافسة والجودة",
  "passages": [
   {
    "id": "c1d23p1",
    "title": "شركتين متنافستين",
    "topic": "",
    "text": "The contender for the contract was a cooperative of small firms, and the contention between the two bids went on continually for a month. Contrary to the report, the conversion of the old mill cost twice the estimate, and the main contributor to the delay was the copper wiring. The two sides agreed to cooperate on delivery, and the cooperation surprised everyone, though the copyright of the design stayed with the architect. A correction to the figures was published, and the corrupt official who signed them was named, and the corruption inquiry opened in May.",
    "targets": [
     "contender",
     "contention",
     "continually",
     "contrary",
     "contributor",
     "conversion",
     "cooperate",
     "cooperation",
     "cooperative",
     "copper",
     "copyright",
     "correction",
     "corrupt",
     "corruption"
    ],
    "ar": {
     "contender": "منافس",
     "contention": "نزاع / خلاف",
     "continually": "بشكل متواصل",
     "contrary": "على عكس",
     "contributor": "مساهم",
     "conversion": "تحويل",
     "cooperate": "يتعاون",
     "cooperation": "تعاون",
     "cooperative": "تعاونية",
     "copper": "نحاس",
     "copyright": "حقوق نشر",
     "correction": "تصحيح",
     "corrupt": "فاسد",
     "corruption": "فساد"
    }
   },
   {
    "id": "c1d23p2",
    "title": "حرفة قديمة",
    "topic": "",
    "text": "The craft of the old potters is costly to keep, and the counterpart of every workshop in the city has closed. Countless families lived on it, and the creator of the last kiln is now a legend on the coast. Children crawl between the shelves and creep behind the wheel, and a credible buyer from abroad wants the crown of the collection. The crude clay is crushed by hand, and a crystal glaze is the only secret left. The cult of speed has no place here.",
    "targets": [
     "costly",
     "counterpart",
     "countless",
     "craft",
     "crawl",
     "creator",
     "credible",
     "creep",
     "crown",
     "crude",
     "crush",
     "crystal",
     "cult"
    ],
    "ar": {
     "costly": "مكلف",
     "counterpart": "نظير",
     "countless": "لا يُعد",
     "craft": "حرفة",
     "crawl": "يزحف",
     "creator": "مبتكر / صانع",
     "credible": "موثوق",
     "creep": "يتسلل",
     "crown": "تاج",
     "crude": "خام / فج",
     "crush": "يسحق",
     "crystal": "كريستال / بلور",
     "cult": "عبادة / تيار متطرف"
    }
   }
  ]
 },
 {
  "n": 24,
  "label": "يوم 24",
  "note": "يوم 24: القرارات والمسؤولية",
  "passages": [
   {
    "id": "c1d24p1",
    "title": "قرار في الفجر",
    "topic": "",
    "text": "At dawn the field was covered with debris, and the decision-making of the night before looked damaging in the light. The committee had to be decisive, and their dedication to the deed was never in question. They deemed the default option unsafe, found a defect in the second pump, and took a defensive position on the third. The deficiency in the plan was obvious, and one member chose to defy the chair. He had spent years trying to cultivate a habit of saying no.",
    "targets": [
     "dawn",
     "debris",
     "decision-making",
     "damaging",
     "decisive",
     "dedication",
     "deed",
     "deem",
     "default",
     "defect",
     "defensive",
     "deficiency",
     "defy",
     "cultivate"
    ],
    "ar": {
     "dawn": "فجر",
     "debris": "حطام",
     "decision-making": "اتخاذ القرار",
     "damaging": "مضر",
     "decisive": "حاسم",
     "dedication": "تفانٍ",
     "deed": "فعل / عمل",
     "deem": "يعتبر",
     "default": "الخيار الافتراضي",
     "defect": "عيب",
     "defensive": "دفاعي",
     "deficiency": "نقص",
     "defy": "يتحدى",
     "cultivate": "ينمّي / يزرع"
    }
   },
   {
    "id": "c1d24p2",
    "title": "وفد زائر",
    "topic": "",
    "text": "The delegation arrived with a delicate message and a demon of a schedule. A dense crowd waited at the gate, and the density of the traffic made the deputy late. The dependence of the region on one port is the reason the visit matters, and the film they came to depict the plan will deploy in the spring. The deployment of the new system will deprive two offices of their staff, and the descent from the mountain road is closed. They will descend by train instead. The board rejected the plan for two reasons: firstly the cost, and secondly the risk to the staff.",
    "targets": [
     "delegation",
     "delicate",
     "demon",
     "dense",
     "density",
     "dependence",
     "depict",
     "deploy",
     "deployment",
     "deprive",
     "deputy",
     "descend",
     "descent",
     "secondly"
    ],
    "ar": {
     "delegation": "وفد",
     "delicate": "حساس / دقيق",
     "demon": "شيطان / شخص شرس",
     "dense": "كثيف",
     "density": "كثافة",
     "dependence": "اعتماد",
     "depict": "يصور",
     "deploy": "ينشر",
     "deployment": "نشر",
     "deprive": "يحرم",
     "deputy": "نائب",
     "descend": "ينزل",
     "descent": "نزول / انحدار",
     "secondly": "ثانياً"
    }
   }
  ]
 },
 {
  "n": 25,
  "label": "يوم 25",
  "note": "يوم 25: التدهور والإصلاح",
  "passages": [
   {
    "id": "c1d25p1",
    "title": "مبنى قديم",
    "topic": "",
    "text": "The council decided to designate the old school as a heritage site, which is desirable for the district but costly for the owner. A desktop survey of the roof showed a destructive leak, and the detection of damp took two weeks. The walls will deteriorate further in the winter, and a fire would devastate the archive inside. The devil is in the detail, and the engineers had to devise a plan that would dictate every step. They could not differentiate between two causes of the crack, a dilemma that a second dimension of the drawing may solve, and the budget will diminish every year.",
    "targets": [
     "designate",
     "desirable",
     "desktop",
     "destructive",
     "detection",
     "deteriorate",
     "devastate",
     "devil",
     "devise",
     "dictate",
     "differentiate",
     "dilemma",
     "dimension",
     "diminish"
    ],
    "ar": {
     "designate": "يصنّف / يحدد",
     "desirable": "مرغوب",
     "desktop": "مكتبي / على الكمبيوتر",
     "destructive": "مدمّر",
     "detection": "كشف",
     "deteriorate": "يتدهور",
     "devastate": "يدمّر",
     "devil": "شيطان",
     "devise": "يبتكر",
     "dictate": "يملي / يحدد",
     "differentiate": "يفرّق بين",
     "dilemma": "مأزق / خيار صعب",
     "dimension": "بُعد",
     "diminish": "يقل"
    }
   },
   {
    "id": "c1d25p2",
    "title": "خط مياه",
    "topic": "",
    "text": "A dip in the road hides a disastrous pipe, and the crew had to discard the old valves before they could discharge the water. The discretion of the foreman saved the day, and the discrimination between two pipes of the same size is not easy. The work will displace four families for a week, and the disposal of the old concrete is a problem of its own: nobody knows where to dispose of it. A burst would disrupt the whole street, and a long disruption is the last thing the shopkeepers want. The old pipes dissolve under the salt, and the new ones have a distinctive blue mark.",
    "targets": [
     "dip",
     "disastrous",
     "discard",
     "discharge",
     "discretion",
     "discrimination",
     "displace",
     "disposal",
     "dispose",
     "disrupt",
     "disruption",
     "dissolve",
     "distinctive"
    ],
    "ar": {
     "dip": "منخفض / انخفاض",
     "disastrous": "كارثي",
     "discard": "يتخلص من",
     "discharge": "يصرّف / يصب",
     "discretion": "تقدير شخصي / تحفظ",
     "discrimination": "تمييز / تفريق",
     "displace": "يشرد / يزحزح",
     "disposal": "تخلص",
     "dispose": "يتخلص من",
     "disrupt": "يعطّل",
     "disruption": "تعطيل",
     "dissolve": "يذوب",
     "distinctive": "مميز"
    }
   }
  ]
 },
 {
  "n": 26,
  "label": "يوم 26",
  "note": "يوم 26: التقنية والمجتمع",
  "passages": [
   {
    "id": "c1d26p1",
    "title": "طريق سريع",
    "topic": "",
    "text": "A disturbing number of accidents on the ring road has forced the ministry to divert traffic through the old town, and the documentation for the change runs to four hundred pages. The domain of the highway police ends at the bridge, and the dominance of private cars is the reason for the queue. A donor paid for two cameras and a drone, but a drone cannot drown out the noise of a dual carriageway. Driving at dusk is worse, drivers drift between lanes, a duo of officers is always busy, and the dynamic of the traffic changes at dusk. People dub the bridge the bottle.",
    "targets": [
     "disturbing",
     "divert",
     "documentation",
     "domain",
     "dominance",
     "donor",
     "drift",
     "driving",
     "drone",
     "drown",
     "dual",
     "dub",
     "duo",
     "dynamic"
    ],
    "ar": {
     "disturbing": "مقلق",
     "divert": "يحوّل مسار",
     "documentation": "مستندات",
     "domain": "نطاق / مجال",
     "dominance": "سيطرة",
     "donor": "متبرع",
     "drift": "ينحرف / ينزلق",
     "driving": "القيادة",
     "drone": "طائرة مسيّرة",
     "drown": "يغرق / يطغى",
     "dual": "مزدوج",
     "dub": "يلقّب",
     "duo": "ثنائي",
     "dynamic": "ديناميكي / متغير"
    }
   },
   {
    "id": "c1d26p2",
    "title": "متجر على النت",
    "topic": "",
    "text": "The shop moved to e-commerce with ease, and the echo of its old name helped. An elaborate plan to elevate the brand was written by a consultant, and a young woman who is eligible for the grant took over the packing. She is not from the elite, but she can embody the values of the business, and the emergence of a second warehouse will empower the two drivers. They will embark on a new line in June and embed the code in every invoice. Parliament may enact a law on returns this year, and the support of small sellers is the stated aim.",
    "targets": [
     "ease",
     "echo",
     "e-commerce",
     "elaborate",
     "elevate",
     "eligible",
     "elite",
     "embark",
     "embed",
     "embody",
     "emergence",
     "empower",
     "enact"
    ],
    "ar": {
     "ease": "سهولة",
     "echo": "صدى",
     "e-commerce": "تجارة إلكترونية",
     "elaborate": "مفصّل / متقن",
     "elevate": "يرفع",
     "eligible": "مؤهل",
     "elite": "نخبة",
     "embark": "يبدأ / ينطلق",
     "embed": "يدمج / يثبّت",
     "embody": "يجسّد",
     "emergence": "ظهور",
     "empower": "يمكّن",
     "enact": "يسنّ قانوناً"
    }
   }
  ]
 },
 {
  "n": 27,
  "label": "يوم 27",
  "note": "يوم 27: المساواة والإنجاز",
  "passages": [
   {
    "id": "c1d27p1",
    "title": "حملة لجمع تبرعات",
    "topic": "",
    "text": "The campaign had to encompass every district, and small donors were the point. An encouraging first week brought an endless stream of pledges, and the organizers had to endeavor to keep the books open. A famous actor agreed to endorse the appeal, and his endorsement was worth more than the money. The volunteers had to endure three rainy days, and the police had to enforce the rule that closed the square. The enforcement was gentle, the engagement of young people was real, and an engaging video began to enrich the story. A second wave of pledges would ensue.",
    "targets": [
     "encompass",
     "encouraging",
     "endless",
     "endeavor",
     "endorse",
     "endorsement",
     "endure",
     "enforce",
     "enforcement",
     "engagement",
     "engaging",
     "enrich",
     "ensue"
    ],
    "ar": {
     "encompass": "يشمل",
     "encouraging": "مشجّع",
     "endless": "لا ينتهي",
     "endeavor": "يسعى / يجتهد",
     "endorse": "يؤيد / يدعم علناً",
     "endorsement": "تأييد علني",
     "endure": "يتحمل",
     "enforce": "يفرض / يطبّق",
     "enforcement": "تطبيق القانون",
     "engagement": "مشاركة / تفاعل",
     "engaging": "جاذب للاهتمام",
     "enrich": "يثري",
     "ensue": "يتبع / ينتج عن"
    }
   },
   {
    "id": "c1d27p2",
    "title": "مصنع جديد",
    "topic": "",
    "text": "The enterprise began with one machine and a single enthusiast who could entitle every worker to a share. The entity that owns the land is a cooperative, and equality is written into its rules. The equation is simple: a fair wage plus a safe floor. They had to erect a wall before the winter, and a dispute over the price began to escalate. The essence of the plan is patience and the encouragement of the young, and the establishment of a second line will evoke the old factory that closed in 1998. An evolutionary change, not a revolution, and no excess in the budget.",
    "targets": [
     "enterprise",
     "enthusiast",
     "entitle",
     "entity",
     "equality",
     "equation",
     "erect",
     "escalate",
     "essence",
     "establishment",
     "evoke",
     "evolutionary",
     "excess",
     "encouragement"
    ],
    "ar": {
     "enterprise": "مشروع تجاري",
     "enthusiast": "متحمس / هاوٍ شغوف",
     "entitle": "يستحق / يمنح حق",
     "entity": "كيان",
     "equality": "مساواة",
     "equation": "معادلة",
     "erect": "يقيم / يبني",
     "escalate": "يتصاعد",
     "essence": "جوهر",
     "establishment": "إنشاء / مؤسسة",
     "evoke": "يستدعي / يذكّر بـ",
     "evolutionary": "تطوري / تدريجي",
     "excess": "زيادة مفرطة",
     "encouragement": "تشجيع"
    }
   }
  ]
 },
 {
  "n": 28,
  "label": "يوم 28",
  "note": "يوم 28: الحدود والفرص",
  "passages": [
   {
    "id": "c1d28p1",
    "title": "قانون جديد",
    "topic": "",
    "text": "The exclusion of small firms from the tender was exclusive in practice, and the rule was applied exclusively to the south. The council had to execute the order before it could expire, and the execution of the plan began in March. The exploitation of cheap labour in the camps was an explosive subject, and the report tried to extract a promise from the minister. An extremist group used the story for its own ends, and the new rules should facilitate a fair review. The fairness of the process began to fade from the news, and the fate of the workers is still open.",
    "targets": [
     "exclusion",
     "exclusive",
     "exclusively",
     "execute",
     "execution",
     "expire",
     "exploitation",
     "explosive",
     "extract",
     "extremist",
     "facilitate",
     "fade",
     "fairness",
     "fate"
    ],
    "ar": {
     "exclusion": "استبعاد",
     "exclusive": "حصري",
     "exclusively": "حصراً",
     "execute": "ينفّذ",
     "execution": "تنفيذ",
     "expire": "ينتهي / تنتهي صلاحيته",
     "exploitation": "استغلال",
     "explosive": "متفجر / حساس جداً",
     "extract": "يستخرج / ينتزع",
     "extremist": "متطرف",
     "facilitate": "يسهّل",
     "fade": "يخفت",
     "fairness": "إنصاف",
     "fate": "مصير"
    }
   },
   {
    "id": "c1d28p2",
    "title": "فيلم وثائقي",
    "topic": "",
    "text": "The filmmaker had a favorable budget and a fierce crew, and the fiber of the story is a single street. A feminist writer narrates it, and a filter over the lens makes the light look older than it is. A fine line separates memory from invention, and the one flaw in the film is its length. A flawed ending does not ruin it, though a firearm appears in a scene where it does not fit, and the family had to flee the street in 2011. The flesh of the market, the noise, the smell, is what the camera keeps.",
    "targets": [
     "favorable",
     "feminist",
     "fiber",
     "fierce",
     "filmmaker",
     "filter",
     "fine",
     "flaw",
     "flawed",
     "flee",
     "flesh",
     "firearm",
     "fit"
    ],
    "ar": {
     "favorable": "مؤاتٍ / إيجابي",
     "feminist": "نسوي",
     "fiber": "ليف / نسيج",
     "fierce": "شديد / شرس",
     "filmmaker": "صانع أفلام",
     "filter": "فلتر / مرشّح",
     "fine": "رفيع / دقيق",
     "flaw": "عيب",
     "flawed": "معيب",
     "flee": "يهرب",
     "flesh": "لحم",
     "firearm": "سلاح ناري",
     "fit": "مناسب / يناسب"
    }
   }
  ]
 },
 {
  "n": 29,
  "label": "يوم 29",
  "note": "يوم 29: العمل الجماعي",
  "passages": [
   {
    "id": "c1d29p1",
    "title": "مشروع في خطر",
    "topic": "",
    "text": "The team needed flexibility to flourish under a fluid schedule, and the follow-up after every meeting was the only thing that kept them together. They had to forge a new agreement before the deadline and set forth a plan that nobody could argue with. A forthcoming report will show how fragile the budget is, and the freedom to work freely was the condition they asked for. Two engineers were frustrated by the delay, and a frustrating week ended with a functional prototype. They had to foster a habit of writing things down, and the fundraising for the second phase closed early.",
    "targets": [
     "flexibility",
     "flourish",
     "fluid",
     "follow-up",
     "forge",
     "forth",
     "forthcoming",
     "foster",
     "fragile",
     "freely",
     "frustrated",
     "frustrating",
     "functional",
     "fundraising"
    ],
    "ar": {
     "flexibility": "مرونة",
     "flourish": "يزدهر",
     "fluid": "متغير / سائل",
     "follow-up": "متابعة",
     "forge": "يصوغ / يبني",
     "forth": "إلى الأمام / يخرج",
     "forthcoming": "قادم / مقبل",
     "foster": "يشجّع / يرعى",
     "fragile": "هش",
     "freely": "بحرية",
     "frustrated": "محبط",
     "frustrating": "محبط / مسبب للإحباط",
     "functional": "عملي / يعمل",
     "fundraising": "جمع تبرعات"
    }
   },
   {
    "id": "c1d29p2",
    "title": "مدينة بتتغير",
    "topic": "",
    "text": "At the funeral the mayor spoke about governance and grace, and his gaze moved from the crowd to the gate. Gambling was legal in the old days, and the gear of the small casino is still in the basement. A generic plan for the district gives only a glance at the real problems, but a glimpse of the new park shows what glory could look like. The glorious days are remembered by the old, and the young can grasp the numbers but not the gravity of the debt.",
    "targets": [
     "funeral",
     "gambling",
     "gaze",
     "gear",
     "generic",
     "glance",
     "glimpse",
     "glorious",
     "glory",
     "governance",
     "grace",
     "grasp",
     "gravity"
    ],
    "ar": {
     "funeral": "جنازة",
     "gambling": "قمار",
     "gaze": "نظرة ثابتة",
     "gear": "معدات / أجهزة",
     "generic": "عام / غير مخصص",
     "glance": "نظرة سريعة",
     "glimpse": "لمحة",
     "glorious": "مجيد / رائع",
     "glory": "مجد",
     "governance": "حكم / إدارة",
     "grace": "رشاقة / نعمة",
     "grasp": "يستوعب / يقبض",
     "gravity": "خطورة / جاذبية"
    }
   }
  ]
 },
 {
  "n": 30,
  "label": "يوم 30",
  "note": "يوم 30: الشغل والمخاطر",
  "passages": [
   {
    "id": "c1d30p1",
    "title": "ورشة الميكانيكا",
    "topic": "",
    "text": "The daily grind of the workshop is a grip on the whole street, and the gross income of the owner is smaller than it looks. A hack on the payment system cost him a week, and the hail in March took the roof. Halfway through the season he had to halt the line, and a hammer and a handful of nails were all he had. The harassment of the inspectors ended only when the hardware shop next door complained, and the harmony of the street returned. The rules are harsh, but a fair one is better than a vague one, and his gut told him to sign anyway.",
    "targets": [
     "grind",
     "grip",
     "gross",
     "hack",
     "hail",
     "halfway",
     "halt",
     "hammer",
     "handful",
     "harassment",
     "hardware",
     "harmony",
     "harsh",
     "gut"
    ],
    "ar": {
     "grind": "كَدح / عمل متكرر",
     "grip": "قبضة / سيطرة",
     "gross": "إجمالي",
     "hack": "اختراق",
     "hail": "بَرَد",
     "halfway": "في المنتصف",
     "halt": "يوقف",
     "hammer": "شاكوش",
     "handful": "حفنة / عدد قليل",
     "harassment": "مضايقة",
     "hardware": "أدوات / عتاد",
     "harmony": "تناغم / وئام",
     "harsh": "قاسٍ",
     "gut": "معاء / حدس داخلي"
    }
   },
   {
    "id": "c1d30p2",
    "title": "بيت مسكون",
    "topic": "",
    "text": "The old house is said to haunt the family that bought it, and the hazard of the stairs is worse than any ghost. They had to heighten the wall around the garden, and the heritage list protects the front but not the back. The hierarchy of the household changed when the grandmother moved in, and a high-profile buyer made an offer nobody could refuse. A hint of smoke in the hall was the first sign, and the homeland of the family is a village two hours away. A homicide in the next street made the news, and a horn sounded twice at the gate, and a hook by the door still holds her coat. Everyone is hopeful that the sale will go through before the horizon turns grey.",
    "targets": [
     "haunt",
     "hazard",
     "heighten",
     "heritage",
     "hierarchy",
     "high-profile",
     "hint",
     "homeland",
     "homicide",
     "hook",
     "hopeful",
     "horizon",
     "horn"
    ],
    "ar": {
     "haunt": "يسكن / يطارد",
     "hazard": "خطر",
     "heighten": "يزيد / يرفع",
     "heritage": "تراث",
     "hierarchy": "تسلسل هرمي",
     "high-profile": "بارز / تحت الأضواء",
     "hint": "تلميح / أثر",
     "homeland": "وطن",
     "homicide": "قتل",
     "hook": "خطاف / علاقة",
     "hopeful": "متفائل",
     "horizon": "أفق",
     "horn": "قرن / بوق"
    }
   }
  ]
 },
 {
  "n": 31,
  "label": "يوم 31",
  "note": "يوم 31: المؤسسات والناس",
  "passages": [
   {
    "id": "c1d31p1",
    "title": "مستشفى تحت الضغط",
    "topic": "",
    "text": "The hospitality of the small clinic is famous, and its hub of two rooms serves a whole district. A hybrid system of paper and screen made identification slow, and the immense pressure of winter made it worse. An imminent strike was avoided, and the implementation of the new roster exposed an inability to plan. The equipment is inadequate for the load, and an inappropriate rule kept two nurses off the night shift. The incarceration of one patient in a locked room became a scandal, and the incidence of infection rose. The board is inclined to include the staff in every decision, and the inclusion of the cleaners in the meeting was the first sign.",
    "targets": [
     "hospitality",
     "hub",
     "hybrid",
     "identification",
     "immense",
     "imminent",
     "implementation",
     "inability",
     "inadequate",
     "inappropriate",
     "incarceration",
     "incidence",
     "inclined",
     "inclusion"
    ],
    "ar": {
     "hospitality": "حسن الضيافة",
     "hub": "مركز / محور",
     "hybrid": "هجين / مختلط",
     "identification": "تعريف / تحديد هوية",
     "immense": "هائل",
     "imminent": "وشيك",
     "implementation": "تنفيذ",
     "inability": "عدم القدرة",
     "inadequate": "غير كافٍ",
     "inappropriate": "غير مناسب",
     "incarceration": "سجن",
     "incidence": "معدل الحدوث",
     "inclined": "ميّال إلى",
     "inclusion": "إشراك / شمول"
    }
   },
   {
    "id": "c1d31p2",
    "title": "قرض صغير",
    "topic": "",
    "text": "The scheme is inclusive by design, and a farmer will incur a small fee only after the harvest. The indigenous families of the valley were the first to join, and the low rate was meant to induce them to stay. A few borrowers began to indulge in spending on things that do not produce, and inequality inside the village grew. The infamous lender who used to charge double is gone, and a bad loan can inflict damage on the whole fund. The most influential voice in the meeting was a woman who has kept every receipt, and her patience can inhibit any rush, because the risk inherent in a fast loan is real. They will initiate a second round in June and inject new capital.",
    "targets": [
     "inclusive",
     "incur",
     "indigenous",
     "induce",
     "indulge",
     "inequality",
     "infamous",
     "inflict",
     "influential",
     "inherent",
     "inhibit",
     "initiate",
     "inject"
    ],
    "ar": {
     "inclusive": "شامل للجميع",
     "incur": "يتكبد",
     "indigenous": "أصلي / محلي",
     "induce": "يحفّز / يدفع إلى",
     "indulge": "ينغمس",
     "inequality": "عدم مساواة",
     "infamous": "سيّئ السمعة",
     "inflict": "يوقع / يلحق",
     "influential": "مؤثر",
     "inherent": "متأصل",
     "inhibit": "يكبح",
     "initiate": "يبدأ",
     "inject": "يضخ"
    }
   }
  ]
 },
 {
  "n": 32,
  "label": "يوم 32",
  "note": "يوم 32: العدل والإدارة",
  "passages": [
   {
    "id": "c1d32p1",
    "title": "زيارة للسجن",
    "topic": "",
    "text": "The inspector came to inquire about an injustice that an inmate had reported, and the insider who passed the letter to the press is still unknown. The inspection found the kitchen intact but the intake of medicine insufficient, and the institutional rules were applied by memory rather than by paper. The warden had to instruct his staff again, and an instrumental change was a second nurse on the night shift. An insult in the corridor nearly ended the visit, and the integral part of the reform is a written record of every request.",
    "targets": [
     "inquire",
     "injustice",
     "inmate",
     "insider",
     "inspection",
     "inspect",
     "intact",
     "intake",
     "insufficient",
     "institutional",
     "instruct",
     "instrumental",
     "insult",
     "integral"
    ],
    "ar": {
     "inquire": "يستفسر",
     "injustice": "ظلم",
     "inmate": "سجين",
     "insider": "شخص من الداخل",
     "inspection": "تفتيش",
     "inspect": "يفحص",
     "intact": "سليم",
     "intake": "ما يتم استقباله / المدخول",
     "insufficient": "غير كافٍ",
     "institutional": "مؤسسي",
     "instruct": "يوجّه / يعلّم",
     "instrumental": "جوهري / مؤثر",
     "insult": "إهانة",
     "integral": "أساسي لا يتجزأ"
    }
   },
   {
    "id": "c1d32p2",
    "title": "شركة بتندمج",
    "topic": "",
    "text": "The integrated system was supposed to make the two firms one, but the integration of their files took nine months. An intellectual property dispute grew in intensity, and both sides had to intensify their checks. The intent was clear: one contract for both firms, and the interactive dashboard was the only tool that helped. The old departments began to interfere with each other, and the interference cost a contract. An interim manager arrived in the spring, and in the meantime the interior of the building was rebuilt. The most intriguing detail is that nobody lost a job.",
    "targets": [
     "integrated",
     "integration",
     "intellectual",
     "intensity",
     "intensify",
     "intent",
     "interactive",
     "interfere",
     "interference",
     "interim",
     "interior",
     "intriguing",
     "meantime"
    ],
    "ar": {
     "integrated": "متكامل",
     "integration": "دمج",
     "intellectual": "فكري",
     "intensity": "شدة",
     "intensify": "يشتد / يزيد",
     "intent": "نية / قصد",
     "interactive": "تفاعلي",
     "interfere": "يتدخل",
     "interference": "تدخل",
     "interim": "مؤقت",
     "interior": "الداخل",
     "intriguing": "مثير للاهتمام",
     "meantime": "في الوقت ده"
    }
   }
  ]
 },
 {
  "n": 33,
  "label": "يوم 33",
  "note": "يوم 33: الحرية والقانون",
  "passages": [
   {
    "id": "c1d33p1",
    "title": "خطف في المدينة",
    "topic": "",
    "text": "The kidnap case was invisible in the press for two days, and the family chose to invoke an old law to force a joint statement. The involvement of two officers is under review, and a detail that seemed irrelevant became the key. The isolation of the witness was a mistake, and the landmark ruling of 2019 gave the court a justification to act. A laser scan of the room showed a second footprint, and a large-scale search of the kingdom of the small shops around the square began. The police chief had to lap the block twice before he found the door.",
    "targets": [
     "kidnap",
     "invisible",
     "joint",
     "involvement",
     "irrelevant",
     "isolation",
     "landmark",
     "justification",
     "laser",
     "kingdom",
     "lap",
     "large-scale",
     "just",
     "invoke"
    ],
    "ar": {
     "kidnap": "اختطاف",
     "invisible": "غير مرئي",
     "joint": "مشترك",
     "involvement": "تورط / مشاركة",
     "irrelevant": "لا علاقة له",
     "isolation": "عزل",
     "landmark": "علامة فارقة",
     "justification": "مبرر",
     "laser": "ليزر",
     "kingdom": "مملكة",
     "lap": "يدور حول / حِجر",
     "large-scale": "واسع النطاق",
     "just": "عادل",
     "invoke": "يستدعي / يستند إلى"
    }
   },
   {
    "id": "c1d33p2",
    "title": "نائب في البرلمان",
    "topic": "",
    "text": "The latter of the two bills is the one the lawmaker wants, and the leap from protest to policy took a decade. His legacy is a clinic and a school, and his legendary patience in committee is why the lengthy debate ended at all. A legitimate request from a lesbian couple who came to his office were the first to be helped under the new rule, and a lesser official would have refused. He is liable for the cost of the pilot, and a liberal reading of the law gives him room. His lifelong fight for liberty began in a small town.",
    "targets": [
     "latter",
     "lawmaker",
     "leap",
     "legacy",
     "legendary",
     "lengthy",
     "lesbian",
     "lesser",
     "liable",
     "liberal",
     "liberty",
     "lifelong",
     "legitimate"
    ],
    "ar": {
     "latter": "الأخير من اثنين",
     "lawmaker": "مشرّع / نائب",
     "leap": "قفزة",
     "legacy": "إرث",
     "legendary": "أسطوري",
     "lengthy": "طويل",
     "lesbian": "مثلية",
     "lesser": "أقل شأناً",
     "liable": "مسؤول قانونياً",
     "liberal": "ليبرالي / متسامح",
     "liberty": "حرية",
     "lifelong": "مدى الحياة",
     "legitimate": "شرعي"
    }
   }
  ]
 },
 {
  "n": 34,
  "label": "يوم 34",
  "note": "يوم 34: العلم والقرار",
  "passages": [
   {
    "id": "c1d34p1",
    "title": "مصنع النسيج",
    "topic": "",
    "text": "The likelihood of a breakdown rises with every year, and a limb of the old machinery has already been replaced twice. The linear layout of the floor is a long-standing problem, and a longtime worker can linger at one machine for an hour. A lobby of small owners wants the loop road closed, and the loom at the end is the last of its kind. The magnetic door is a magical detail in a place like this, and the magnificent hall still holds the smell of cotton. A liter of oil costs more than it did last year.",
    "targets": [
     "likelihood",
     "limb",
     "linear",
     "linger",
     "long-standing",
     "longtime",
     "lobby",
     "loop",
     "machinery",
     "magical",
     "magnetic",
     "magnificent",
     "liter",
     "loom"
    ],
    "ar": {
     "likelihood": "احتمال",
     "limb": "طرف / جزء",
     "linear": "خطي",
     "linger": "يبقى / يتلكأ",
     "long-standing": "قديم ومستمر",
     "longtime": "قديم العهد",
     "lobby": "جماعة ضغط / بهو",
     "loop": "حلقة / طريق دائري",
     "machinery": "آلات",
     "magical": "سحري",
     "magnetic": "مغناطيسي",
     "magnificent": "رائع / فخم",
     "liter": "لتر",
     "loom": "نول / يلوح"
    }
   },
   {
    "id": "c1d34p2",
    "title": "دراسة عن المدينة",
    "topic": "",
    "text": "The magnitude of the change is hard to measure, and the mainland market behaves differently from the islands. Mainstream opinion is that the new tax is mandatory for every shop, but the manifest of the scheme says otherwise. A consultant tried to manipulate the numbers, and the manipulation was caught by a student. The march of the small traders was peaceful, and the marginal cost of the plan is the only thing the council will discuss. A mask of politeness covered the real argument, and the mathematical model was used to maximize the gain for a meaningful few.",
    "targets": [
     "magnitude",
     "mainland",
     "mainstream",
     "mandatory",
     "manifest",
     "manipulate",
     "manipulation",
     "march",
     "marginal",
     "mask",
     "mathematical",
     "maximize",
     "meaningful"
    ],
    "ar": {
     "magnitude": "حجم / ضخامة",
     "mainland": "البر الرئيسي",
     "mainstream": "سائد / رئيسي",
     "mandatory": "إلزامي",
     "manifest": "بيان / واضح",
     "manipulate": "يتلاعب",
     "manipulation": "تلاعب",
     "march": "مسيرة",
     "marginal": "هامشي",
     "mask": "قناع",
     "mathematical": "رياضي",
     "maximize": "يعظّم",
     "meaningful": "ذو معنى"
    }
   }
  ]
 },
 {
  "n": 35,
  "label": "يوم 35",
  "note": "يوم 35: التراث والتغيير",
  "passages": [
   {
    "id": "c1d35p1",
    "title": "دير قديم",
    "topic": "",
    "text": "The medieval chapel is used for meditation every Thursday, and the melody of the old organ is played by a volunteer. A memorial to the workers who died in the mill stands beside the gate, and the mere presence of the building is enough for most visitors. They will merely merge the two trusts into one, and the merger has a merit nobody disputes: one budget instead of two. In the midst of the argument, a migrant family asked for a room, and the migration office sent them here. The mindset of the village changed in a year.",
    "targets": [
     "medieval",
     "meditation",
     "melody",
     "memorial",
     "mere",
     "merely",
     "merge",
     "merger",
     "merit",
     "midst",
     "migrant",
     "migration",
     "mill",
     "mindset"
    ],
    "ar": {
     "medieval": "من العصور الوسطى",
     "meditation": "تأمل",
     "melody": "لحن",
     "memorial": "نصب تذكاري",
     "mere": "مجرد",
     "merely": "فقط",
     "merge": "يدمج",
     "merger": "اندماج",
     "merit": "ميزة / جدارة",
     "midst": "وسط",
     "migrant": "مهاجر",
     "migration": "هجرة",
     "mill": "مصنع / مطحنة",
     "mindset": "طريقة تفكير"
    }
   },
   {
    "id": "c1d35p2",
    "title": "وزارة في أزمة",
    "topic": "",
    "text": "The ministry has minimal room to maneuver, and it must minimize the damage of a delay that everyone can see. A miracle would be a budget that arrives in June, and the plan to mitigate the loss is a loan from the bank. A mob gathered outside the office, and the mobile network was down for an hour. The mobility of the staff is limited, and the union began to mobilize its members. A moderate tone from the minister helped, and a small modification to the law gave him momentum, though the motive behind it was never clear.",
    "targets": [
     "minimal",
     "minimize",
     "ministry",
     "miracle",
     "mitigate",
     "mob",
     "mobile",
     "mobility",
     "mobilize",
     "moderate",
     "modification",
     "momentum",
     "motive"
    ],
    "ar": {
     "minimal": "أدنى حد",
     "minimize": "يقلّل",
     "ministry": "وزارة",
     "miracle": "معجزة",
     "mitigate": "يخفف",
     "mob": "حشد غاضب",
     "mobile": "محمول / متنقل",
     "mobility": "حركة / تنقل",
     "mobilize": "يحرّك / يحشد",
     "moderate": "معتدل",
     "modification": "تعديل",
     "momentum": "زخم",
     "motive": "دافع"
    }
   }
  ]
 },
 {
  "n": 36,
  "label": "يوم 36",
  "note": "يوم 36: الاختيار والفرص",
  "passages": [
   {
    "id": "c1d36p1",
    "title": "متجر صغير",
    "topic": "",
    "text": "The nationwide chain arrived with a net of new stores, and it found a niche that the local shops had neglected. A nod from the council was enough for the nonprofit to open, and nonetheless the neighbors objected. The nonsense of a rule that keeps a shop shut at noon was the first thing they changed. A notable exception is the bakery on the corner, whose novel display draws a crowd. An objection from the landlord had to be answered, and the law does not oblige him to renew, so an occasional meeting keeps the peace.",
    "targets": [
     "nationwide",
     "net",
     "niche",
     "neglect",
     "nod",
     "nonetheless",
     "nonprofit",
     "nonsense",
     "noon",
     "notable",
     "novel",
     "objection",
     "oblige",
     "occasional"
    ],
    "ar": {
     "nationwide": "على مستوى الدولة",
     "net": "شبكة",
     "niche": "سوق متخصص صغير",
     "neglect": "إهمال",
     "nod": "إيماءة موافقة",
     "nonetheless": "رغم ذلك",
     "nonprofit": "غير هادف للربح",
     "nonsense": "كلام فارغ",
     "noon": "الظهر",
     "notable": "ملحوظ",
     "novel": "جديد ومبتكر",
     "objection": "اعتراض",
     "oblige": "يلزم",
     "occasional": "من حين لآخر"
    }
   },
   {
    "id": "c1d36p2",
    "title": "خطة للمدينة",
    "topic": "",
    "text": "The occurrence of two floods in one year raised the odds of a third, and the odds of a fourth are unknown, and the offering from the ministry was a study rather than money. They could offset the cost with a grant, or opt for a cheaper design that no engineer likes. An optical cable along the road is part of the plan, and the oral history of the district was recorded before the works began. The organizational side is weak, and the orientation of the new staff takes a week. The project will originate in the east and end at the outlet road, and an outing for the residents will mark the start. The outlook for the second phase is better.",
    "targets": [
     "occurrence",
     "odds",
     "offering",
     "offset",
     "opt",
     "optical",
     "oral",
     "organizational",
     "orientation",
     "originate",
     "outing",
     "outlet",
     "outlook"
    ],
    "ar": {
     "occurrence": "حدوث / واقعة",
     "odds": "احتمالات",
     "offering": "عرض / ما يُقدَّم",
     "offset": "يعوّض",
     "opt": "يختار",
     "optical": "بصري / ضوئي",
     "oral": "شفهي",
     "organizational": "تنظيمي",
     "orientation": "توجيه / تعريف",
     "originate": "ينشأ",
     "outing": "نزهة",
     "outlet": "مخرج / منفذ",
     "outlook": "توقعات / نظرة مستقبلية"
    }
   }
  ]
 },
 {
  "n": 37,
  "label": "يوم 37",
  "note": "يوم 37: الرأي العام والبدايات",
  "passages": [
   {
    "id": "c1d37p1",
    "title": "شركة تحت المجهر",
    "topic": "",
    "text": "The prospect for the factory is worse than the board admits, and the outrage of the town was not overly dramatic. An outsider would overlook the small print, and a committee was set up to oversee the sale. The staff have worked overtime for a month, and a court may overturn the decision if the papers are wrong. The numbers overwhelm the manager, and the overwhelming feeling in the hall was that nobody had a pad to write on. A parameter of the deal was never disclosed, and the report is only partially complete.",
    "targets": [
     "outrage",
     "outsider",
     "overlook",
     "overly",
     "oversee",
     "overtime",
     "overturn",
     "overwhelm",
     "overwhelming",
     "pad",
     "parameter",
     "partial",
     "partially"
    ],
    "ar": {
     "outrage": "غضب شديد",
     "outsider": "شخص من برّه",
     "overlook": "يغفل عن / يتجاهل",
     "overly": "بشكل مفرط",
     "oversee": "يشرف على",
     "overtime": "عمل إضافي",
     "overturn": "يلغي / يقلب",
     "overwhelm": "يطغى على / يغمر",
     "overwhelming": "طاغٍ / ساحق",
     "pad": "مفكرة / وسادة",
     "parameter": "معيار / حد",
     "partial": "جزئي",
     "partially": "جزئياً"
    }
   },
   {
    "id": "c1d37p2",
    "title": "طبيب في قرية",
    "topic": "",
    "text": "The passing of the old doctor left a passive village without a clinic, and the young pastor read a prayer at the gate. A patent on the new drug belongs to a company that will not send it here, and the pathway to the school was the only route the ambulance could use. A patron paid for the pickup that carries patients to the city, and the peak of the crisis came in February. The nurse will persist with the paperwork, and her persistent calls got the pharmaceutical company to answer. A petition with two thousand names and a pledge from the merchants finally brought a pioneer from the capital.",
    "targets": [
     "passing",
     "passive",
     "pastor",
     "patent",
     "pathway",
     "patron",
     "peak",
     "persist",
     "persistent",
     "petition",
     "pharmaceutical",
     "pickup",
     "pioneer",
     "pledge"
    ],
    "ar": {
     "passing": "رحيل / وفاة",
     "passive": "سلبي",
     "pastor": "قس",
     "patent": "براءة اختراع",
     "pathway": "مسار / طريق",
     "patron": "راعٍ / ممول",
     "peak": "ذروة",
     "persist": "يستمر / يصر",
     "persistent": "مستمر / مُصرّ",
     "petition": "عريضة",
     "pharmaceutical": "دوائي / صيدلاني",
     "pickup": "سيارة نصف نقل",
     "pioneer": "رائد",
     "pledge": "تعهّد"
    }
   }
  ]
 },
 {
  "n": 38,
  "label": "يوم 38",
  "note": "يوم 38: البدايات والخبرة",
  "passages": [
   {
    "id": "c1d38p1",
    "title": "مزرعة السمك",
    "topic": "",
    "text": "A pirate copy of the software was sold at the market, and the pit beside the pond was dug without a permit. The pump needed a new plug, and the price began to plunge when the pole of the fence broke. A poll of the farmers showed that most would postpone the harvest, and a pop song from the radio played over the pond all afternoon. The documentary tried to portray the owner as a predator, and the practitioner who treated his animals became his predecessor in the cooperative. A precedent from 2016 protects him.",
    "targets": [
     "pirate",
     "pit",
     "plug",
     "plunge",
     "pole",
     "poll",
     "pond",
     "pop",
     "portray",
     "postpone",
     "practitioner",
     "precedent",
     "predator",
     "predecessor"
    ],
    "ar": {
     "pirate": "قرصان / مقلد",
     "pit": "حفرة",
     "plug": "قابس / سدادة",
     "plunge": "يهبط بسرعة",
     "pole": "عمود",
     "poll": "استطلاع رأي",
     "pond": "بركة",
     "pop": "بوب / موسيقى شعبية",
     "portray": "يصوّر",
     "postpone": "يؤجل",
     "practitioner": "ممارس مهني",
     "precedent": "سابقة",
     "predator": "مفترس",
     "predecessor": "سلف"
    }
   },
   {
    "id": "c1d38p2",
    "title": "طبيب العيلة",
    "topic": "",
    "text": "The clinic is predominantly for families, and prejudice against a young doctor was the first obstacle. A preliminary test was enough to prescribe the right medicine, and the prescription was free for children. The doctor is presently in the village three days a week, and she will preside over the new health committee. Her presidency of the union is unlikely, but her prestigious award opened doors. One can presume that the fever will pass, and good habits will prevail over the winter. The prevalence of the disease is falling, and a radar over the valley would spot the next outbreak earlier.",
    "targets": [
     "predominantly",
     "prejudice",
     "preliminary",
     "prescribe",
     "prescription",
     "presently",
     "preside",
     "presidency",
     "prestigious",
     "presume",
     "prevail",
     "prevalence",
     "radar"
    ],
    "ar": {
     "predominantly": "بشكل أساسي",
     "prejudice": "تحيّز / حكم مسبق",
     "preliminary": "مبدئي",
     "prescribe": "يصف دواء",
     "prescription": "روشتة",
     "presently": "حالياً",
     "preside": "يترأس",
     "presidency": "رئاسة",
     "prestigious": "مرموق",
     "presume": "يفترض",
     "prevail": "يسود / ينتصر",
     "prevalence": "انتشار",
     "radar": "رادار"
    }
   }
  ]
 },
 {
  "n": 39,
  "label": "يوم 39",
  "note": "يوم 39: المشاريع والقرارات",
  "passages": [
   {
    "id": "c1d39p1",
    "title": "شركة أدوية",
    "topic": "",
    "text": "Prevention is cheaper than treatment, but the prey of the marketing team is the doctor who writes the most prescriptions. The company will prioritize a privilege for the biggest clinic, and a probe into its pricing is still open. The problematic part is the proceeding in court, and the proceeds of the first year were spent on a productive line. A profound change came from a projection of the market, and the prominent name on the board is a former minister. The propaganda of the rivals is loud, and their proposition is cheaper.",
    "targets": [
     "prey",
     "prioritize",
     "privilege",
     "probe",
     "problematic",
     "proceeding",
     "proceeds",
     "productive",
     "profound",
     "projection",
     "prominent",
     "propaganda",
     "proposition",
     "prevention"
    ],
    "ar": {
     "prey": "فريسة",
     "prioritize": "يعطي أولوية",
     "privilege": "امتياز",
     "probe": "تحقيق",
     "problematic": "إشكالي",
     "proceeding": "إجراء قضائي",
     "proceeds": "عائدات",
     "productive": "مثمر",
     "profound": "عميق",
     "projection": "توقع / إسقاط",
     "prominent": "بارز",
     "propaganda": "دعاية",
     "proposition": "عرض / اقتراح",
     "prevention": "وقاية"
    }
   },
   {
    "id": "c1d39p2",
    "title": "محطة كهرباء",
    "topic": "",
    "text": "The prospective buyer visited the provincial site, and the protective fence around the province was the only thing that looked new. A provision in the contract covers the pulse of the grid, and the pump needs a new seal. A punch from a worker during the tour was caught on camera, and the purely technical questions were the ones nobody could answer. A query about the quota of water came from the regulator, and a quest for a second source began. The hill above the site is part of the same plan, and the visit gave the buyer an inspiration for the new plant.",
    "targets": [
     "prospective",
     "protective",
     "province",
     "provincial",
     "provision",
     "pulse",
     "pump",
     "punch",
     "purely",
     "query",
     "quest",
     "quota",
     "inspiration"
    ],
    "ar": {
     "prospective": "محتمل / مرتقب",
     "protective": "واقٍ / حماية",
     "province": "محافظة / إقليم",
     "provincial": "إقليمي",
     "provision": "بند / توفير",
     "pulse": "نبضة",
     "pump": "مضخة",
     "punch": "لكمة",
     "purely": "بشكل محض",
     "query": "استفسار",
     "quest": "بحث / سعي",
     "quota": "حصة",
     "inspiration": "إلهام"
    }
   }
  ]
 },
 {
  "n": 40,
  "label": "يوم 40",
  "note": "يوم 40: الإصلاح والثقة",
  "passages": [
   {
    "id": "c1d40p1",
    "title": "حملة إصلاح",
    "topic": "",
    "text": "The radical wing of the party held a rally in the ranking district, and the case of a rape that had been buried came back into the news. The ratio of arrests to convictions is the number nobody wants to publish, and a ray of hope came from a judge who reopened the file. The realization that the law could change came slowly, and the realm of local politics is where it started. The rear of the hall was full of students, and the mayor tried to reassure the recipient of the letter. A reconstruction of the events and a reflection on the past closed the meeting, and the students readily agreed to a second one.",
    "targets": [
     "radical",
     "rally",
     "ranking",
     "rape",
     "ratio",
     "ray",
     "realization",
     "realm",
     "rear",
     "reassure",
     "recipient",
     "reconstruction",
     "reflection",
     "readily"
    ],
    "ar": {
     "radical": "جذري",
     "rally": "مظاهرة / تجمع",
     "ranking": "ترتيب",
     "rape": "اغتصاب",
     "ratio": "نسبة",
     "ray": "شعاع / بصيص",
     "realization": "إدراك",
     "realm": "مجال / عالم",
     "rear": "خلفي",
     "reassure": "يطمئن",
     "recipient": "متلقي",
     "reconstruction": "إعادة بناء",
     "reflection": "تأمل",
     "readily": "بسهولة / عن طيب خاطر"
    }
   },
   {
    "id": "c1d40p2",
    "title": "مستشفى تحت الإصلاح",
    "topic": "",
    "text": "The reform of the hospital began with a refusal to hide the waiting lists, and the board had to regain the trust of the staff regardless of the cost. A regulator and a regulatory body will review every ward, and a rehabilitation of the old wing starts in May. The reign of the previous director ended with a rejection of his plan, and the relevance of his ideas is now debated. The reluctant nurses agreed to a trial, and the remainder of the budget will cover the equipment that remains broken.",
    "targets": [
     "reform",
     "refusal",
     "regain",
     "regardless",
     "regulator",
     "regulatory",
     "rehabilitation",
     "reign",
     "rejection",
     "relevance",
     "reluctant",
     "remainder",
     "remains"
    ],
    "ar": {
     "reform": "إصلاح",
     "refusal": "رفض",
     "regain": "يستعيد",
     "regardless": "بغض النظر",
     "regulator": "جهة تنظيمية",
     "regulatory": "تنظيمي",
     "rehabilitation": "إعادة تأهيل",
     "reign": "حكم / فترة سيطرة",
     "rejection": "رفض",
     "relevance": "صلة / أهمية",
     "reluctant": "متردد",
     "remainder": "الباقي",
     "remains": "ما تبقى / بقايا"
    }
   }
  ]
 },
 {
  "n": 41,
  "label": "يوم 41",
  "note": "يوم 41: الطب والذاكرة",
  "passages": [
   {
    "id": "c1d41p1",
    "title": "دواء قديم",
    "topic": "",
    "text": "The remedy was known in the village long before the clinic opened, and a reminder of it hangs above the door. The removal of the old stove improved the air, and a new stove will render the kitchen usable again. The pharmacy had to renew its licence, and the renowned doctor who signed it was a replacement for the man who retired. The representation of the illness in the report is accurate, and the drawing tries to reproduce the shape of the rash. Two cases resemble each other but do not reside in the same family, and the resistance of the bacteria to the drug is the real worry. The restoration of the ward will resume in June.",
    "targets": [
     "remedy",
     "reminder",
     "removal",
     "render",
     "renew",
     "renowned",
     "replacement",
     "representation",
     "reproduce",
     "resemble",
     "reside",
     "resistance",
     "restoration",
     "resume"
    ],
    "ar": {
     "remedy": "علاج",
     "reminder": "تذكير",
     "removal": "إزالة",
     "render": "يجعل / يقدّم",
     "renew": "يجدد",
     "renowned": "مشهور",
     "replacement": "بديل",
     "representation": "تمثيل / وصف",
     "reproduce": "يعيد إنتاج / ينسخ",
     "resemble": "يشبه",
     "reside": "يقيم",
     "resistance": "مقاومة",
     "restoration": "ترميم",
     "resume": "يستأنف"
    }
   },
   {
    "id": "c1d41p2",
    "title": "بلدة بعد العاصفة",
    "topic": "",
    "text": "The retreat of the water left a layer of mud, and the town had to retrieve the records from the flooded basement. A revelation in the file showed that the wall was never repaired, and revenge was the motive of the man who sold the land. The council voted to reverse the decision and start a revival of the market, and a revolutionary idea from a young engineer may revive the old market. A rifle was found in the attic, and a riot broke out when the water ran out. They had to rip out the floor, and a small ritual at the door marked the return of the families. The building is robust enough to stay.",
    "targets": [
     "retreat",
     "retrieve",
     "revelation",
     "revenge",
     "reverse",
     "revival",
     "revive",
     "revolutionary",
     "rifle",
     "riot",
     "rip",
     "ritual",
     "robust"
    ],
    "ar": {
     "retreat": "تراجع",
     "retrieve": "يستعيد",
     "revelation": "كشف مفاجئ",
     "revenge": "انتقام",
     "reverse": "يعكس / يلغي",
     "revival": "إحياء",
     "revive": "يحيي",
     "revolutionary": "ثوري",
     "rifle": "بندقية",
     "riot": "شغب",
     "rip": "يمزق / يقتلع",
     "ritual": "طقس",
     "robust": "متين"
    }
   }
  ]
 },
 {
  "n": 42,
  "label": "يوم 42",
  "note": "يوم 42: الثقة والرقابة",
  "passages": [
   {
    "id": "c1d42p1",
    "title": "شركة ناشئة",
    "topic": "",
    "text": "The rock under the site made the digging slow, and a rookie engineer had to rotate between three tasks every week. The rotation of the staff is part of the plan, and the sacred rule of the founder is that no client waits more than a day. A safeguard was added to the contract for the sake of the smaller partner, and a say in the design is what they asked for. A scam in the spring cost the company a month, and scattered complaints reached the scope of the review. A scrap of paper was the only record, and a screw in the wrong place started the whole scrutiny.",
    "targets": [
     "rock",
     "rookie",
     "rotate",
     "rotation",
     "sacred",
     "safeguard",
     "sake",
     "say",
     "scam",
     "scattered",
     "scope",
     "scrap",
     "screw",
     "scrutiny"
    ],
    "ar": {
     "rock": "صخر / صخرة",
     "rookie": "مبتدئ",
     "rotate": "يدور / يتناوب",
     "rotation": "تناوب",
     "sacred": "مقدس",
     "safeguard": "ضمان حماية",
     "sake": "أجل / مصلحة",
     "say": "رأي / كلمة",
     "scam": "عملية نصب",
     "scattered": "متفرق",
     "scope": "نطاق",
     "scrap": "قصاصة / خردة",
     "screw": "مسمار / برغي",
     "scrutiny": "تدقيق"
    }
   },
   {
    "id": "c1d42p2",
    "title": "سوق الماشية",
    "topic": "",
    "text": "The seal on the gate is broken, and the seasonal market opens in the same week every year. A secular school next door shares the road, and a segment of it is closed for the fair. The selective breeding of the cattle is what the buyers come for, and the sensation of the year was a bull nobody had seen before. The sensitivity of the animals to noise is a problem, and the sentiment of the old farmers is against the new rules. The separation of the two pens took a day, and a sequel to the fair will follow in autumn. The serial number of every animal is recorded, and the settlement of a dispute over a price is the judge's job. The sexuality of the breed is not discussed.",
    "targets": [
     "seal",
     "seasonal",
     "secular",
     "segment",
     "selective",
     "sensation",
     "sensitivity",
     "sentiment",
     "separation",
     "sequel",
     "serial",
     "settlement",
     "sexuality"
    ],
    "ar": {
     "seal": "ختم / سدادة",
     "seasonal": "موسمي",
     "secular": "علماني",
     "segment": "جزء / قطاع",
     "selective": "انتقائي",
     "sensation": "إحساس / حدث مثير",
     "sensitivity": "حساسية",
     "sentiment": "شعور / رأي عام",
     "separation": "فصل",
     "sequel": "تكملة",
     "serial": "مسلسل / رقم تسلسلي",
     "settlement": "تسوية",
     "sexuality": "جنسانية"
    }
   }
  ]
 },
 {
  "n": 43,
  "label": "يوم 43",
  "note": "يوم 43: الحركة والتغيير",
  "passages": [
   {
    "id": "c1d43p1",
    "title": "بيت الزجاج",
    "topic": "",
    "text": "A shatter of glass woke the street, and the sheer weight of the frame had pulled the wall down. The workers had to shoot a video of the damage before the insurance man came, and the cost made the budget shrink overnight. A sigh from the owner was the only sound, and two crews worked simultaneously on the two floors. A sin of the builder was never admitted, and a sketch of the original plan shows a beam that is missing. They had to skip the second floor and slam the door on any delay. A slap on the wrist was the only penalty, and the council threatened to slash the grant. The slavery of the old contract still binds the tenants, and a slot in the schedule opened in June.",
    "targets": [
     "shatter",
     "sheer",
     "shoot",
     "shrink",
     "sigh",
     "simultaneously",
     "sin",
     "sketch",
     "skip",
     "slam",
     "slap",
     "slash",
     "slavery",
     "slot"
    ],
    "ar": {
     "shatter": "تحطم",
     "sheer": "محض / صرف",
     "shoot": "يصوّر",
     "shrink": "ينكمش",
     "sigh": "تنهيدة",
     "simultaneously": "في نفس الوقت",
     "sin": "خطيئة",
     "sketch": "رسم تخطيطي",
     "skip": "يتخطى",
     "slam": "يصفق بقوة",
     "slap": "صفعة",
     "slash": "يخفض بقسوة / يقطع",
     "slavery": "عبودية",
     "slot": "فتحة / موعد محدد"
    }
   },
   {
    "id": "c1d43p2",
    "title": "مظاهرة في الميدان",
    "topic": "",
    "text": "A small group decided to smash the barrier and snap a photo of the officers, and the crowd began to soak up the rain without moving. Prices continue to soar, and the socialist party says the sole cause is the tax. The government will solely blame the opposition, and solidarity with the workers grew in every district. A sound argument from the other side was ignored, and the span of the bridge became the meeting point. They will spare no effort, and a spark of anger can start a fire. The specialized units arrived at dusk.",
    "targets": [
     "smash",
     "snap",
     "soak",
     "soar",
     "socialist",
     "sole",
     "solely",
     "solidarity",
     "sound",
     "span",
     "spare",
     "spark",
     "specialized"
    ],
    "ar": {
     "smash": "يحطم",
     "snap": "يلتقط بسرعة / ينكسر",
     "soak": "ينقع / يتشرب",
     "soar": "يرتفع بسرعة",
     "socialist": "اشتراكي",
     "sole": "وحيد",
     "solely": "فقط",
     "solidarity": "تضامن",
     "sound": "سليم / منطقي",
     "span": "امتداد / مسافة",
     "spare": "يوفر / يستغني عن",
     "spark": "شرارة",
     "specialized": "متخصص"
    }
   }
  ]
 },
 {
  "n": 44,
  "label": "يوم 44",
  "note": "يوم 44: الدقة والأداء",
  "passages": [
   {
    "id": "c1d44p1",
    "title": "معرض في القبة",
    "topic": "",
    "text": "The specification for the new hall runs to sixty pages, and the spectacle of the opening night was worth the wait. A spectrum of light crossed the sphere above the entrance, and a slow spin of the sign made the crowd dizzy. A problem in the spine of the book on display was found by a visitor, and a spotlight on the wrong page made it worse. A spray of water from the fountain hit the guests, and a spy from a rival gallery was asked to leave. A squad of guards arrived, and one reporter tried to squeeze past the barrier. A stab of jealousy between two curators is the real story, and the spell of silence after the speech lasted a minute, and the stability of the old floor is the engineer's worry.",
    "targets": [
     "specification",
     "spectacle",
     "spectrum",
     "sphere",
     "spin",
     "spine",
     "spotlight",
     "spray",
     "spy",
     "squad",
     "squeeze",
     "stab",
     "stability",
     "spell"
    ],
    "ar": {
     "specification": "مواصفات",
     "spectacle": "مشهد مبهر",
     "spectrum": "طيف",
     "sphere": "كرة / مجال",
     "spin": "دوران",
     "spine": "عمود فقري / كعب كتاب",
     "spotlight": "ضوء مسلط",
     "spray": "رشاش / رذاذ",
     "spy": "جاسوس",
     "squad": "فريق / فرقة",
     "squeeze": "يضغط / يعصر",
     "stab": "طعنة",
     "stability": "استقرار",
     "spell": "فترة قصيرة / تعويذة"
    }
   },
   {
    "id": "c1d44p2",
    "title": "مصنع في أزمة",
    "topic": "",
    "text": "The plant had to stabilize its output before the winter, and a stark warning came from the start-up that supplies the sensors. The manager had to steer the team away from a costly repair and stem the loss with a shorter shift. The stereotype of the lazy worker was used by a consultant, and the stimulus of a bonus changed the mood. A stir in the union followed, and the straightforward answer was a written schedule. The strategic plan is to sell the land, and the striking fact is that nobody has been paid for March. They will strive to keep the plant open, and the structural problems are older than the current owner.",
    "targets": [
     "stabilize",
     "stark",
     "start-up",
     "steer",
     "stem",
     "stereotype",
     "stimulus",
     "stir",
     "straightforward",
     "strategic",
     "striking",
     "strive",
     "structural"
    ],
    "ar": {
     "stabilize": "يثبّت / يستقر",
     "stark": "صارخ / قاسٍ",
     "start-up": "شركة ناشئة",
     "steer": "يوجّه",
     "stem": "يوقف / يجفف",
     "stereotype": "صورة نمطية",
     "stimulus": "حافز",
     "stir": "إثارة / حركة",
     "straightforward": "مباشر وواضح",
     "strategic": "استراتيجي",
     "striking": "لافت",
     "strive": "يجتهد",
     "structural": "هيكلي"
    }
   }
  ]
 },
 {
  "n": 45,
  "label": "يوم 45",
  "note": "يوم 45: الأخطاء والفرص",
  "passages": [
   {
    "id": "c1d45p1",
    "title": "طريق جبلي",
    "topic": "",
    "text": "A stumble on the path cost the climber a day, and the stun of the fall left him quiet for an hour. The submission of the report was late, and the editor decided to subscribe to a rescue service for every trip. The budget grew substantially, and a substitute guide was found at short notice. The substitution of one route for another was a subtle decision, and a succession of small mistakes made it necessary. Two successive storms closed the pass, and his successor as group leader was a woman who had never led before. The cold will suck the heat out of anyone, and the suicide of a guide last year is still on everyone's mind. The suite of rooms at the base camp was empty.",
    "targets": [
     "stumble",
     "stun",
     "submission",
     "subscribe",
     "substantially",
     "substitute",
     "substitution",
     "subtle",
     "succession",
     "successive",
     "successor",
     "suck",
     "suicide",
     "suite"
    ],
    "ar": {
     "stumble": "تعثر",
     "stun": "يصدم / يذهل",
     "submission": "تقديم",
     "subscribe": "يشترك",
     "substantially": "بشكل كبير",
     "substitute": "بديل",
     "substitution": "استبدال",
     "subtle": "دقيق / خفي",
     "succession": "تتابع",
     "successive": "متتالي",
     "successor": "خليفة",
     "suck": "يمتص / يسحب",
     "suicide": "انتحار",
     "suite": "جناح / مجموعة غرف"
    }
   },
   {
    "id": "c1d45p2",
    "title": "مدرسة الموسيقى",
    "topic": "",
    "text": "The superb acoustics of the hall are the reason the school survived, and the superintendent of the district came to the concert. Her superior in the ministry had signed the grant, and a supplement from a local bank covered the rest. The parents were supportive, and the program is supposedly the best in the country. They had to suppress a plan to sell the building, and the new hall will surpass every other in the city. A suspension of the classes for two weeks was a setback, and the school will sustain itself on fees. Sustainability is the word in every meeting, and a swing in the mood came after the concert. A sword from an old opera hangs above the stage.",
    "targets": [
     "superb",
     "superintendent",
     "superior",
     "supplement",
     "supportive",
     "supposedly",
     "suppress",
     "surpass",
     "suspension",
     "sustain",
     "sustainability",
     "swing",
     "sword"
    ],
    "ar": {
     "superb": "ممتاز",
     "superintendent": "مدير / مشرف عام",
     "superior": "رئيس / أعلى",
     "supplement": "إضافة / ملحق",
     "supportive": "داعم",
     "supposedly": "على ما يُقال",
     "suppress": "يقمع / يكبت",
     "surpass": "يتجاوز",
     "suspension": "تعليق / إيقاف",
     "sustain": "يستمر / يدعم",
     "sustainability": "استدامة",
     "swing": "تقلب / أرجوحة",
     "sword": "سيف"
    }
   }
  ]
 },
 {
  "n": 46,
  "label": "يوم 46",
  "note": "يوم 46: الرموز والاستراتيجية",
  "passages": [
   {
    "id": "c1d46p1",
    "title": "حملة انتخابية",
    "topic": "",
    "text": "The symbolic value of the old square is why every campaign starts there, and a systematic review of the voters found the same three worries. The candidate had to tackle the water problem first, and his tactic was a daily walk with no police. The tactical mistake was a slogan that insulted the farmers, and the party tried to tempt them with a lower tax. A terminal for the buses is the promise, and they will terminate the old route in June. The threshold for a majority is low this year, and a terrific speech on Thursday helped, and the texture of the crowd changed after it. Thankfully nobody was hurt, and a thoughtful answer about the school won the mothers.",
    "targets": [
     "symbolic",
     "systematic",
     "tackle",
     "tactic",
     "tactical",
     "tempt",
     "terminal",
     "terminate",
     "terrific",
     "texture",
     "thankfully",
     "thoughtful",
     "threshold"
    ],
    "ar": {
     "symbolic": "رمزي",
     "systematic": "منهجي",
     "tackle": "يتعامل مع / يعالج",
     "tactic": "تكتيك",
     "tactical": "تكتيكي",
     "tempt": "يغري",
     "terminal": "محطة / طرفية",
     "terminate": "ينهي",
     "terrific": "رائع",
     "texture": "ملمس / نسيج",
     "thankfully": "لحسن الحظ",
     "thoughtful": "مدروس / مراعٍ",
     "threshold": "حد / عتبة"
    }
   },
   {
    "id": "c1d46p2",
    "title": "مصنع بيبدأ تاني",
    "topic": "",
    "text": "The plant will thrive only if the new line is ready before the summer, and the owners had to tighten every budget. A tobacco factory next door closed in 2019, and the top floor is still empty. The torture of the waiting period ended when the loan was approved, and the manager had to toss out three old machines. The total cost is lower than the estimate, and a trace of the old process remains in the manual. The trademark was sold with the building, and trafficking of the spare parts is a problem the police are watching. A thread of names in the file leads to the old trailer by the gate, and a trail of papers follows it, and the trans shipment arrives on Monday.",
    "targets": [
     "thrive",
     "tighten",
     "tobacco",
     "top",
     "torture",
     "toss",
     "total",
     "trace",
     "trademark",
     "trafficking",
     "trail",
     "trailer",
     "trans",
     "thread"
    ],
    "ar": {
     "thrive": "يزدهر",
     "tighten": "يشدد",
     "tobacco": "تبغ",
     "top": "أعلى",
     "torture": "تعذيب / عذاب",
     "toss": "يقذف / يتخلص من",
     "total": "إجمالي",
     "trace": "أثر",
     "trademark": "علامة تجارية",
     "trafficking": "اتجار غير مشروع",
     "trail": "أثر / مسار",
     "trailer": "مقطورة",
     "trans": "عبور / انتقال",
     "thread": "خيط"
    }
   }
  ]
 },
 {
  "n": 47,
  "label": "يوم 47",
  "note": "يوم 47: التحوّل الكبير",
  "passages": [
   {
    "id": "c1d47p1",
    "title": "مدينة بتتحول",
    "topic": "",
    "text": "The transformation of the port is a tremendous change for a troubled town, and the tribute to the old workers is a plaque by the gate. A trigger for the whole plan was a report on the water, and the triumph of the campaign was a turnout nobody predicted. A twist in the story came when a trustee of the fund resigned, and the underlying reason was never published. A rival tried to undermine the project, and undoubtedly the next mayor will inherit it. The plan will unify the two districts, and an unprecedented loan from the bank made it possible.",
    "targets": [
     "transformation",
     "tremendous",
     "tribute",
     "trigger",
     "triumph",
     "troubled",
     "trustee",
     "turnout",
     "twist",
     "underlying",
     "undermine",
     "undoubtedly",
     "unify",
     "unprecedented"
    ],
    "ar": {
     "transformation": "تحوّل",
     "tremendous": "هائل",
     "tribute": "تكريم",
     "trigger": "محفّز / سبب مباشر",
     "triumph": "انتصار",
     "troubled": "مضطرب / متعثر",
     "trustee": "أمين / عضو مجلس أمناء",
     "turnout": "نسبة المشاركة",
     "twist": "تحوّل مفاجئ",
     "underlying": "كامن / أساسي",
     "undermine": "يقوّض",
     "undoubtedly": "بلا شك",
     "unify": "يوحّد",
     "unprecedented": "غير مسبوق"
    }
   },
   {
    "id": "c1d47p2",
    "title": "معرض التقنية",
    "topic": "",
    "text": "The company will unveil its device at the upcoming fair, and it hopes to uphold the promise made last year. An urgent need for parts forced them to utilize a local supplier, and the design is utterly different from the first model. A vacuum in the market appeared when the old brand stopped, and two names began to vanish from the shelves. A varied range of colours is the only choice, and a vegan leather case is the newest item. A vein of doubt runs through the team, and a joint venture will be tested versus the market leader.",
    "targets": [
     "unveil",
     "upcoming",
     "uphold",
     "urgent",
     "utilize",
     "utterly",
     "vacuum",
     "vanish",
     "varied",
     "vegan",
     "vein",
     "venture",
     "versus"
    ],
    "ar": {
     "unveil": "يكشف النقاب عن",
     "upcoming": "قادم",
     "uphold": "يتمسك بـ / يدعم",
     "urgent": "عاجل",
     "utilize": "يستخدم",
     "utterly": "تماماً",
     "vacuum": "فراغ",
     "vanish": "يختفي",
     "varied": "متنوع",
     "vegan": "نباتي صرف",
     "vein": "عرق / نبرة",
     "venture": "مشروع مشترك",
     "versus": "ضد / مقابل"
    }
   }
  ]
 },
 {
  "n": 48,
  "label": "يوم 48",
  "note": "يوم 48: الخلاصة",
  "passages": [
   {
    "id": "c1d48p1",
    "title": "آخر يوم في المصنع",
    "topic": "",
    "text": "The veteran worker has seen every change, and he says the plant is still viable if the young ones learn the trade. The vibrant market outside is a different world, and a vice that nobody talks about is the long hours. A vicious circle of low pay and high rent keeps the young away, and a company that would violate the safety rules has already been fined twice. The violation was recorded, and the workers made a vow to report the next one. A warrior in the old stories would have quit, but they will weaken only if they stop asking. They weave the ropes by hand and weed the yard in spring, and the well in the yard still gives water. No compensation whatsoever was paid.",
    "targets": [
     "veteran",
     "viable",
     "vibrant",
     "vice",
     "vicious",
     "violate",
     "violation",
     "vow",
     "warrior",
     "weaken",
     "weave",
     "weed",
     "well",
     "whatsoever"
    ],
    "ar": {
     "veteran": "مخضرم / عريق",
     "viable": "قابل للاستمرار",
     "vibrant": "نابض بالحياة",
     "vice": "عيب / رذيلة",
     "vicious": "شرس / حلقة مفرغة",
     "violate": "ينتهك",
     "violation": "انتهاك",
     "vow": "نذر / تعهد",
     "warrior": "محارب",
     "weaken": "يضعف",
     "weave": "ينسج",
     "weed": "ينزع الأعشاب / عشب ضار",
     "well": "بئر",
     "whatsoever": "على الإطلاق"
    }
   },
   {
    "id": "c1d48p2",
    "title": "خطاب أخير",
    "topic": "",
    "text": "The whip of the party is wholly behind the new law, and the leader will widen the program to every village. The width of the road is the only thing that cannot change, and the willingness of the farmers is a different question. A wipe of the old records was ordered by a clerk, and the withdrawal of the offer came the same day. A workout for the economy is what the plan promises, and a worship of numbers has replaced a worship of ideas. A worthwhile reform takes years, and a worthy opponent is easier to respect. Some will yell that it is too late, and the harvest will yield less this year.",
    "targets": [
     "whip",
     "wholly",
     "widen",
     "width",
     "willingness",
     "wipe",
     "withdrawal",
     "workout",
     "worship",
     "worthwhile",
     "worthy",
     "yell",
     "yield"
    ],
    "ar": {
     "whip": "سوط / منظم حزبي",
     "wholly": "بالكامل",
     "widen": "يوسّع",
     "width": "عرض",
     "willingness": "استعداد",
     "wipe": "يمسح",
     "withdrawal": "سحب / انسحاب",
     "workout": "تمرين / خطة إنعاش",
     "worship": "عبادة",
     "worthwhile": "يستحق العناء",
     "worthy": "جدير",
     "yell": "يصرخ",
     "yield": "ينتج / محصول"
    }
   }
  ]
 }
]
};

export const TEST_Q: TestQ[] = [
 {
  "w": "atmosphere",
  "ar": "أَجواء",
  "opts": [
   "عملي",
   "مقابلة",
   "مجلة",
   "أَجواء"
  ],
  "level": "B1"
 },
 {
  "w": "security",
  "ar": "حماية",
  "opts": [
   "تستهلك",
   "حماية",
   "ممتن",
   "تماما"
  ],
  "level": "B1"
 },
 {
  "w": "retired",
  "ar": "متقاعد",
  "opts": [
   "متقاعد",
   "أمة",
   "الصالة (living room)",
   "مغطى"
  ],
  "level": "B1"
 },
 {
  "w": "ugly",
  "ar": "قبيح",
  "opts": [
   "مجمدة",
   "مناسبة",
   "صب",
   "قبيح"
  ],
  "level": "B1"
 },
 {
  "w": "bomb",
  "ar": "قنبلة",
  "opts": [
   "إصدار",
   "قنبلة",
   "صدر",
   "لسان"
  ],
  "level": "B1"
 },
 {
  "w": "pipe",
  "ar": "ماسورة",
  "opts": [
   "مُحرَج",
   "يستعجل",
   "طبقة",
   "ماسورة"
  ],
  "level": "B1"
 },
 {
  "w": "authority",
  "ar": "سلطة",
  "opts": [
   "حاد",
   "متقدم",
   "سلطة",
   "اختتم"
  ],
  "level": "B1"
 },
 {
  "w": "organizer",
  "ar": "منظم",
  "opts": [
   "خجول",
   "هندسة",
   "خبز",
   "منظم"
  ],
  "level": "B1"
 },
 {
  "w": "individual",
  "ar": "فردي",
  "opts": [
   "اختيار",
   "فردي",
   "مسار",
   "حتى الآن"
  ],
  "level": "A2"
 },
 {
  "w": "following",
  "ar": "التالي",
  "opts": [
   "فرصة",
   "يتمنى",
   "التالي",
   "خزانة"
  ],
  "level": "A2"
 },
 {
  "w": "device",
  "ar": "جهاز",
  "opts": [
   "صداع",
   "جهاز",
   "قائد",
   "معدات"
  ],
  "level": "A2"
 },
 {
  "w": "sir",
  "ar": "سيد",
  "opts": [
   "قمر",
   "عدد",
   "طباخ",
   "سيد"
  ],
  "level": "A2"
 },
 {
  "w": "charity",
  "ar": "صدقة",
  "opts": [
   "مساعد",
   "صدقة",
   "ذهب",
   "خشبي"
  ],
  "level": "A2"
 },
 {
  "w": "soccer",
  "ar": "كرة القدم",
  "opts": [
   "مريض",
   "ائتمان",
   "يقدّم (على شغل)",
   "كرة القدم"
  ],
  "level": "A2"
 },
 {
  "w": "engage",
  "ar": "يخطب",
  "opts": [
   "يخطب",
   "أخيرًا",
   "ثقة",
   "مؤسسة"
  ],
  "level": "B2"
 },
 {
  "w": "praise",
  "ar": "مدح",
  "opts": [
   "يمتلك",
   "صحة وراحة",
   "مدح",
   "تهديد"
  ],
  "level": "B2"
 },
 {
  "w": "enthusiasm",
  "ar": "حماس",
  "opts": [
   "حماس",
   "كابوس",
   "حمل",
   "يلوم"
  ],
  "level": "B2"
 },
 {
  "w": "enquiry",
  "ar": "سؤال",
  "opts": [
   "الأسلحة",
   "شديد",
   "استوائي",
   "سؤال"
  ],
  "level": "B2"
 },
 {
  "w": "fault",
  "ar": "عيب",
  "opts": [
   "ينتخب",
   "وزير",
   "متخصص",
   "عيب"
  ],
  "level": "B2"
 },
 {
  "w": "flash",
  "ar": "فلاش",
  "opts": [
   "مقدار",
   "ساكن",
   "فلاش",
   "جبل"
  ],
  "level": "B2"
 }
];

// The extra section stays in the page for older saves, but it is empty now: every word it
// used to hold sits inside its own day, in a passage, so it counts toward the 3000.
export const EXTRAS: Record<Level, ExtraWord[]> = {
 "C1": [],
 "A1": [],
 "A2": [],
 "B1": [],
 "B2": []
};
