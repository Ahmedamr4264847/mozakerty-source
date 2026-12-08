// Per-slot alternates for the "عارفها" (I know it) button.
// Each alternate is a real word in the same grammatical form as the word it replaces, so
// the sentence still reads as normal English. When a plain swap would break the sentence
// (an article, a plural, a fixed phrase), `s` carries the whole sentence rewritten with the
// new word in place.
export type Alt = { w: string; ar: string; s?: string };

export const ALTS: Record<string, Record<string, Alt>> = {
  "a1d1p1": {
    "above": {
      "w": "over",
      "ar": "فوق",
      "s": "The flat is over a shop."
    },
    "across": {
      "w": "near",
      "ar": "قريب من",
      "s": "The shop is near the street."
    },
    "actress": {
      "w": "star",
      "ar": "نجمة",
      "s": "My sister is a star."
    },
    "action": {
      "w": "fun",
      "ar": "ممتع",
      "s": "She loves fun films."
    },
    "actor": {
      "w": "star",
      "ar": "نجم",
      "s": "My brother is a star too."
    },
    "activity": {
      "w": "sport",
      "ar": "رياضة",
      "s": "He does one sport every day: he runs."
    },
    "add": {
      "w": "put",
      "ar": "يحط",
      "s": "I put milk in my tea."
    },
    "address": {
      "w": "name",
      "ar": "اسم",
      "s": "I write my name on the paper."
    },
    "adult": {
      "w": "man",
      "ar": "راجل",
      "s": "My father is a man."
    },
    "advice": {
      "w": "help",
      "ar": "مساعدة",
      "s": "He gives me good help."
    }
  },
  "a1d1p2": {
    "afraid": {
      "w": "scared",
      "ar": "مرعوب",
      "s": "I am scared of big dogs."
    },
    "afternoon": {
      "w": "evening",
      "ar": "بالليل",
      "s": "In the evening I go to the park."
    },
    "age": {
      "w": "years",
      "ar": "سنين",
      "s": "My years are twenty."
    },
    "ago": {
      "w": "before",
      "ar": "قبل",
      "s": "I came here two years before."
    },
    "agree": {
      "w": "think",
      "ar": "يفكر/يشوف",
      "s": "I think the same as my mother."
    },
    "air": {
      "w": "weather",
      "ar": "جو",
      "s": "The weather is clean in the morning."
    },
    "airport": {
      "w": "station",
      "ar": "محطة",
      "s": "The station is far from my house."
    },
    "amazing": {
      "w": "great",
      "ar": "عظيم",
      "s": "The sea is great."
    },
    "angry": {
      "w": "not happy",
      "ar": "مش مبسوط",
      "s": "My father is not happy with me."
    },
    "animal": {
      "w": "pet",
      "ar": "حيوان بيتي",
      "s": "The cat is a small pet."
    }
  },
  "a1d1p3": {
    "apartment": {
      "w": "flat",
      "ar": "شقة",
      "s": "Our flat is small."
    },
    "apple": {
      "w": "fruit",
      "ar": "فاكهة",
      "s": "I eat fruit every day."
    },
    "april": {
      "w": "may",
      "ar": "مايو",
      "s": "May is a hot month here."
    },
    "area": {
      "w": "place",
      "ar": "مكان",
      "s": "This place is quiet."
    },
    "arm": {
      "w": "hand",
      "ar": "إيد",
      "s": "My hand is strong."
    },
    "art": {
      "w": "music",
      "ar": "مزيكا",
      "s": "I like music."
    },
    "arrive": {
      "w": "come",
      "ar": "يجي",
      "s": "I come to school at eight."
    },
    "aunt": {
      "w": "sister",
      "ar": "أخت",
      "s": "My sister lives near us."
    },
    "autumn": {
      "w": "winter",
      "ar": "الشتا",
      "s": "Winter is cool."
    },
    "away": {
      "w": "not here",
      "ar": "مش موجود",
      "s": "My friend is not here this week."
    }
  },
  "a1d2p1": {
    "baby": {
      "w": "child",
      "ar": "طفل",
      "s": "The child is back home."
    },
    "back": {
      "w": "home",
      "ar": "في البيت",
      "s": "The baby is home again."
    },
    "bad": {
      "w": "sick",
      "ar": "عيان",
      "s": "He is not sick today."
    },
    "article": {
      "w": "story",
      "ar": "قصة",
      "s": "I read a story about a band."
    },
    "band": {
      "w": "group",
      "ar": "مجموعة",
      "s": "I read an article about a group."
    },
    "august": {
      "w": "july",
      "ar": "يوليو",
      "s": "The band plays in July."
    },
    "artist": {
      "w": "painter",
      "ar": "رسام",
      "s": "My friend is a painter."
    },
    "ball": {
      "w": "circle",
      "ar": "دايرة",
      "s": "She draws a circle and a banana."
    },
    "banana": {
      "w": "fruit",
      "ar": "فاكهة",
      "s": "She draws a ball and some fruit."
    },
    "around": {
      "w": "in",
      "ar": "في",
      "s": "I look in the room."
    }
  },
  "a1d2p2": {
    "bar": {
      "w": "cafe",
      "ar": "كافيه",
      "s": "The cafe is between the shop and the bank."
    },
    "bath": {
      "w": "shower",
      "ar": "دش",
      "s": "I take a shower every night."
    },
    "beer": {
      "w": "drink",
      "ar": "شراب",
      "s": "My father drinks one cold drink."
    },
    "become": {
      "w": "be",
      "ar": "يكون",
      "s": "He wants to be a teacher."
    },
    "begin": {
      "w": "start",
      "ar": "يبدأ",
      "s": "The film will start at eight."
    },
    "beginning": {
      "w": "start",
      "ar": "البداية",
      "s": "The start is slow."
    },
    "behind": {
      "w": "after",
      "ar": "بعد",
      "s": "The cat is after the door."
    },
    "below": {
      "w": "under",
      "ar": "تحت",
      "s": "The key is under the table."
    },
    "between": {
      "w": "near",
      "ar": "جنب",
      "s": "The bar is near the shop and the bank."
    },
    "believe": {
      "w": "know",
      "ar": "يعرف",
      "s": "I know you are right."
    }
  },
  "a1d2p3": {
    "bicycle": {
      "w": "bike",
      "ar": "بسكليتة",
      "s": "I ride my bike to work."
    },
    "bike": {
      "w": "bicycle",
      "ar": "عجلة",
      "s": "My bicycle is old."
    },
    "bill": {
      "w": "cost",
      "ar": "تكلفة",
      "s": "I pay the cost every month."
    },
    "birthday": {
      "w": "party",
      "ar": "حفلة",
      "s": "My party is in May."
    },
    "blog": {
      "w": "page",
      "ar": "صفحة",
      "s": "I read a page about food."
    },
    "blonde": {
      "w": "fair",
      "ar": "فاتح",
      "s": "My sister has fair hair."
    },
    "boat": {
      "w": "ship",
      "ar": "سفينة",
      "s": "We go by ship to the island."
    },
    "boot": {
      "w": "shoe",
      "ar": "جزمة",
      "s": "One shoe is wet."
    },
    "bored": {
      "w": "tired",
      "ar": "تعبان",
      "s": "I am tired at home."
    },
    "boring": {
      "w": "slow",
      "ar": "بطيء",
      "s": "The film is slow."
    }
  },
  "a1d3p1": {
    "born": {
      "w": "from",
      "ar": "من",
      "s": "My sister is from May."
    },
    "both": {
      "w": "all",
      "ar": "كل",
      "s": "All my parents work here."
    },
    "bottle": {
      "w": "glass",
      "ar": "كوباية",
      "s": "I want a glass of water."
    },
    "boy": {
      "w": "kid",
      "ar": "طفل",
      "s": "The kid is my friend."
    },
    "boyfriend": {
      "w": "friend",
      "ar": "صاحب",
      "s": "Her friend is a teacher."
    },
    "break": {
      "w": "hit",
      "ar": "يخبط",
      "s": "Do not hit the glass."
    },
    "bring": {
      "w": "take",
      "ar": "ياخد",
      "s": "Please take your book."
    },
    "brown": {
      "w": "dark",
      "ar": "غامق",
      "s": "My bag is dark."
    },
    "build": {
      "w": "make",
      "ar": "يعمل",
      "s": "They make a new school."
    },
    "building": {
      "w": "house",
      "ar": "بيت",
      "s": "The house is tall."
    }
  },
  "a1d3p2": {
    "business": {
      "w": "work",
      "ar": "شغل",
      "s": "My father has a small work."
    },
    "busy": {
      "w": "working",
      "ar": "بيشتغل",
      "s": "He is working today."
    },
    "butter": {
      "w": "cheese",
      "ar": "جبنة",
      "s": "I put cheese on my bread."
    },
    "bye": {
      "w": "goodbye",
      "ar": "مع السلامة",
      "s": "Goodbye, see you later."
    },
    "cafe": {
      "w": "shop",
      "ar": "محل",
      "s": "We meet in a shop."
    },
    "cake": {
      "w": "food",
      "ar": "أكل",
      "s": "The food is sweet."
    },
    "call": {
      "w": "ring",
      "ar": "يرن",
      "s": "I ring my mother every day."
    },
    "camera": {
      "w": "phone",
      "ar": "تليفون",
      "s": "My phone is new."
    },
    "capital": {
      "w": "city",
      "ar": "مدينة",
      "s": "Cairo is a big city."
    },
    "card": {
      "w": "cash",
      "ar": "كاش",
      "s": "I pay by cash."
    }
  },
  "a1d3p3": {
    "career": {
      "w": "job",
      "ar": "وظيفة",
      "s": "She wants a job in art."
    },
    "carrot": {
      "w": "apple",
      "ar": "تفاحة",
      "s": "I eat an apple every week."
    },
    "cent": {
      "w": "coin",
      "ar": "عملة",
      "s": "I have one coin in my hand."
    },
    "centre": {
      "w": "middle",
      "ar": "نص",
      "s": "The shop is in the middle."
    },
    "century": {
      "w": "years",
      "ar": "سنين",
      "s": "This house is many years old."
    },
    "chair": {
      "w": "seat",
      "ar": "مقعد",
      "s": "Sit on the seat."
    },
    "chart": {
      "w": "picture",
      "ar": "صورة",
      "s": "Look at the picture."
    },
    "check": {
      "w": "look at",
      "ar": "يبص على",
      "s": "Please look at my work."
    },
    "child": {
      "w": "boy",
      "ar": "ولد",
      "s": "The boy is happy."
    },
    "chocolate": {
      "w": "cake",
      "ar": "تورتة",
      "s": "I love cake."
    }
  },
  "a1d4p1": {
    "ask": {
      "w": "say",
      "ar": "يقول",
      "s": "I say a question."
    },
    "answer": {
      "w": "tell",
      "ar": "يقول",
      "s": "You tell me."
    },
    "bag": {
      "w": "box",
      "ar": "صندوق",
      "s": "My box is black."
    },
    "bank": {
      "w": "shop",
      "ar": "محل",
      "s": "The shop is near here."
    },
    "bathroom": {
      "w": "room",
      "ar": "أوضة",
      "s": "The room is small."
    },
    "beach": {
      "w": "sea",
      "ar": "بحر",
      "s": "The sea is beautiful."
    },
    "beautiful": {
      "w": "nice",
      "ar": "لطيف",
      "s": "The beach is nice."
    },
    "bed": {
      "w": "chair",
      "ar": "كرسي",
      "s": "My chair is soft."
    },
    "bedroom": {
      "w": "room",
      "ar": "أوضة",
      "s": "My room is warm."
    },
    "best": {
      "w": "great",
      "ar": "عظيم",
      "s": "This is a great day."
    }
  },
  "a1d4p2": {
    "better": {
      "w": "good",
      "ar": "كويس",
      "s": "Today is good, not like yesterday."
    },
    "big": {
      "w": "large",
      "ar": "واسع",
      "s": "My city is large."
    },
    "bird": {
      "w": "animal",
      "ar": "حيوان",
      "s": "An animal is on the tree."
    },
    "black": {
      "w": "dark",
      "ar": "غامق",
      "s": "My cat is dark."
    },
    "blue": {
      "w": "light",
      "ar": "فاتح",
      "s": "My shirt is light blue."
    },
    "body": {
      "w": "arm",
      "ar": "دراع",
      "s": "My arm is strong."
    },
    "book": {
      "w": "story",
      "ar": "قصة",
      "s": "This story is good."
    },
    "box": {
      "w": "bag",
      "ar": "شنطة",
      "s": "The bag is open."
    },
    "bread": {
      "w": "food",
      "ar": "أكل",
      "s": "I eat food."
    },
    "breakfast": {
      "w": "lunch",
      "ar": "غدا",
      "s": "Lunch is at eight."
    }
  },
  "a1d4p3": {
    "brother": {
      "w": "sister",
      "ar": "أخت",
      "s": "My sister is a doctor."
    },
    "bus": {
      "w": "train",
      "ar": "قطر",
      "s": "I go by train."
    },
    "buy": {
      "w": "get",
      "ar": "يجيب",
      "s": "I get milk every day."
    },
    "car": {
      "w": "bike",
      "ar": "بسكليتة",
      "s": "My bike is old."
    },
    "carry": {
      "w": "take",
      "ar": "ياخد",
      "s": "I take a heavy bag."
    },
    "cat": {
      "w": "animal",
      "ar": "حيوان",
      "s": "The animal is sleeping."
    },
    "climb": {
      "w": "go up",
      "ar": "يطلع",
      "s": "I go up the tree."
    },
    "cheap": {
      "w": "low",
      "ar": "قليل",
      "s": "This shop is low in price."
    },
    "cheese": {
      "w": "butter",
      "ar": "زبدة",
      "s": "I like butter."
    },
    "chicken": {
      "w": "meat",
      "ar": "لحمة",
      "s": "We eat meat on Friday."
    }
  },
  "a1d5p1": {
    "change": {
      "w": "make",
      "ar": "يعمل",
      "s": "I make a new plan."
    },
    "choose": {
      "w": "take",
      "ar": "ياخد",
      "s": "I take a book."
    },
    "cinema": {
      "w": "club",
      "ar": "نادي",
      "s": "The club is near."
    },
    "city": {
      "w": "town",
      "ar": "بلد",
      "s": "My town is big."
    },
    "class": {
      "w": "lesson",
      "ar": "درس",
      "s": "My lesson is at nine."
    },
    "classroom": {
      "w": "room",
      "ar": "أوضة",
      "s": "The room is clean."
    },
    "clean": {
      "w": "new",
      "ar": "جديد",
      "s": "My room is new."
    },
    "clock": {
      "w": "watch",
      "ar": "ساعة إيد",
      "s": "The watch is on the wall."
    },
    "close": {
      "w": "shut",
      "ar": "يسكر",
      "s": "I shut the door."
    },
    "clothes": {
      "w": "shirt",
      "ar": "قميص",
      "s": "My shirt is new."
    }
  },
  "a1d5p2": {
    "club": {
      "w": "team",
      "ar": "فريق",
      "s": "My team is small."
    },
    "coat": {
      "w": "jacket",
      "ar": "جاكت",
      "s": "My jacket is warm."
    },
    "coffee": {
      "w": "tea",
      "ar": "شاي",
      "s": "I drink tea."
    },
    "cold": {
      "w": "cool",
      "ar": "ساقع",
      "s": "The water is cool."
    },
    "college": {
      "w": "school",
      "ar": "مدرسة",
      "s": "My school is far."
    },
    "colour": {
      "w": "red",
      "ar": "أحمر",
      "s": "Red is my colour."
    },
    "common": {
      "w": "normal",
      "ar": "عادي",
      "s": "This name is normal here."
    },
    "company": {
      "w": "shop",
      "ar": "محل",
      "s": "My shop is big."
    },
    "compare": {
      "w": "see",
      "ar": "يشوف",
      "s": "I see two books."
    },
    "complete": {
      "w": "finish",
      "ar": "يخلص",
      "s": "I finish my work."
    }
  },
  "a1d5p3": {
    "computer": {
      "w": "phone",
      "ar": "موبايل",
      "s": "My phone is new."
    },
    "concert": {
      "w": "party",
      "ar": "حفلة",
      "s": "The party is tonight."
    },
    "conversation": {
      "w": "talk",
      "ar": "كلام",
      "s": "We have a talk."
    },
    "cook": {
      "w": "make",
      "ar": "يعمل",
      "s": "I make rice."
    },
    "cooking": {
      "w": "food",
      "ar": "أكل",
      "s": "Food is easy for me."
    },
    "cool": {
      "w": "cold",
      "ar": "بارد",
      "s": "The air is cold."
    },
    "correct": {
      "w": "right",
      "ar": "مظبوط",
      "s": "My answer is right."
    },
    "cost": {
      "w": "price",
      "ar": "سعر",
      "s": "The price is high."
    },
    "country": {
      "w": "city",
      "ar": "مدينة",
      "s": "Cairo is my city."
    },
    "cousin": {
      "w": "brother",
      "ar": "أخ",
      "s": "My brother is here."
    }
  },
  "a1d6p1": {
    "course": {
      "w": "class",
      "ar": "درس",
      "s": "I take a class."
    },
    "cow": {
      "w": "animal",
      "ar": "حيوان",
      "s": "An animal is on the farm."
    },
    "cream": {
      "w": "milk",
      "ar": "لبن",
      "s": "I like milk."
    },
    "create": {
      "w": "make",
      "ar": "يعمل",
      "s": "I make a new page."
    },
    "culture": {
      "w": "history",
      "ar": "تاريخ",
      "s": "Egypt has a long history."
    },
    "cup": {
      "w": "glass",
      "ar": "كوباية",
      "s": "This glass is small."
    },
    "customer": {
      "w": "buyer",
      "ar": "شاري",
      "s": "The buyer is happy."
    },
    "cut": {
      "w": "make",
      "ar": "يعمل",
      "s": "I make the bread."
    },
    "dad": {
      "w": "father",
      "ar": "أب",
      "s": "My father is at home."
    },
    "dance": {
      "w": "sing",
      "ar": "يغني",
      "s": "We sing at the party."
    }
  },
  "a1d6p2": {
    "dancer": {
      "w": "singer",
      "ar": "مغنية",
      "s": "She is a good singer."
    },
    "dancing": {
      "w": "music",
      "ar": "مزيكا",
      "s": "Music is fun."
    },
    "dangerous": {
      "w": "bad",
      "ar": "وحش",
      "s": "The road is bad."
    },
    "dark": {
      "w": "black",
      "ar": "أسود",
      "s": "My room is black."
    },
    "date": {
      "w": "day",
      "ar": "يوم",
      "s": "The day is today."
    },
    "daughter": {
      "w": "son",
      "ar": "ابن",
      "s": "My son is five."
    },
    "day": {
      "w": "morning",
      "ar": "صبح",
      "s": "This morning is good."
    },
    "dear": {
      "w": "good",
      "ar": "كويس",
      "s": "My friend is good to me."
    },
    "december": {
      "w": "winter",
      "ar": "شتا",
      "s": "Winter is cold."
    },
    "decide": {
      "w": "choose",
      "ar": "يختار",
      "s": "I choose now."
    }
  },
  "a1d6p3": {
    "delicious": {
      "w": "good",
      "ar": "كويس",
      "s": "The food is good."
    },
    "describe": {
      "w": "talk about",
      "ar": "يتكلم عن",
      "s": "I talk about my room."
    },
    "description": {
      "w": "story",
      "ar": "قصة",
      "s": "This is a short story."
    },
    "design": {
      "w": "colour",
      "ar": "لون",
      "s": "I like this colour."
    },
    "desk": {
      "w": "table",
      "ar": "ترابيزة",
      "s": "My table is clean."
    },
    "detail": {
      "w": "part",
      "ar": "جزء",
      "s": "Tell me one part."
    },
    "dialogue": {
      "w": "conversation",
      "ar": "كلام",
      "s": "We read a conversation."
    },
    "dictionary": {
      "w": "book",
      "ar": "كتاب",
      "s": "I use a book."
    },
    "die": {
      "w": "end",
      "ar": "يخلص",
      "s": "Old trees end."
    },
    "diet": {
      "w": "food",
      "ar": "أكل",
      "s": "My food is simple."
    }
  },
  "a1d7p1": {
    "difference": {
      "w": "change",
      "ar": "تغيير",
      "s": "I see a change."
    },
    "different": {
      "w": "new",
      "ar": "جديد",
      "s": "My phone is new."
    },
    "difficult": {
      "w": "hard",
      "ar": "صعب",
      "s": "This test is hard."
    },
    "dinner": {
      "w": "lunch",
      "ar": "غدا",
      "s": "Lunch is at eight."
    },
    "dirty": {
      "w": "old",
      "ar": "قديم",
      "s": "My shirt is old."
    },
    "discuss": {
      "w": "talk about",
      "ar": "يتكلم عن",
      "s": "We talk about the plan."
    },
    "dish": {
      "w": "food",
      "ar": "أكل",
      "s": "This food is good."
    },
    "doctor": {
      "w": "nurse",
      "ar": "ممرضة",
      "s": "My nurse is kind."
    },
    "dog": {
      "w": "cat",
      "ar": "قطة",
      "s": "My cat is small."
    },
    "dollar": {
      "w": "money",
      "ar": "فلوس",
      "s": "One money note is enough."
    }
  },
  "a1d7p2": {
    "door": {
      "w": "window",
      "ar": "شباك",
      "s": "The window is open."
    },
    "downstairs": {
      "w": "inside",
      "ar": "جوه",
      "s": "My room is inside."
    },
    "draw": {
      "w": "make",
      "ar": "يعمل",
      "s": "I make a house."
    },
    "dress": {
      "w": "shirt",
      "ar": "قميص",
      "s": "My shirt is blue."
    },
    "drink": {
      "w": "take",
      "ar": "ياخد",
      "s": "I take water."
    },
    "drive": {
      "w": "go",
      "ar": "يروح",
      "s": "I go by car."
    },
    "driver": {
      "w": "man",
      "ar": "راجل",
      "s": "The man is here."
    },
    "during": {
      "w": "in",
      "ar": "في",
      "s": "I sleep in the day."
    },
    "each": {
      "w": "every",
      "ar": "كل",
      "s": "Every book is new."
    },
    "ear": {
      "w": "eye",
      "ar": "عين",
      "s": "My eye is cold."
    }
  },
  "a1d7p3": {
    "early": {
      "w": "first",
      "ar": "الأول",
      "s": "I get up first."
    },
    "east": {
      "w": "west",
      "ar": "غرب",
      "s": "The sun is in the west."
    },
    "easy": {
      "w": "simple",
      "ar": "بسيط",
      "s": "This book is simple."
    },
    "eat": {
      "w": "take",
      "ar": "ياخد",
      "s": "I take rice."
    },
    "egg": {
      "w": "food",
      "ar": "أكل",
      "s": "I take one food."
    },
    "eighteen": {
      "w": "twenty",
      "ar": "عشرين",
      "s": "My brother is twenty."
    },
    "eighty": {
      "w": "ninety",
      "ar": "تسعين",
      "s": "My father is ninety."
    },
    "elephant": {
      "w": "animal",
      "ar": "حيوان",
      "s": "An animal is big."
    },
    "eleven": {
      "w": "twelve",
      "ar": "اتناشر",
      "s": "My class is at twelve."
    },
    "else": {
      "w": "more",
      "ar": "أكتر",
      "s": "What more do you want?"
    }
  },
  "a1d8p1": {
    "email": {
      "w": "letter",
      "ar": "جواب",
      "s": "I write a letter."
    },
    "end": {
      "w": "last part",
      "ar": "آخر جزء",
      "s": "The film has a last part."
    },
    "enjoy": {
      "w": "like",
      "ar": "يحب",
      "s": "I like my day."
    },
    "enough": {
      "w": "a lot",
      "ar": "كتير",
      "s": "The water is a lot."
    },
    "euro": {
      "w": "money",
      "ar": "فلوس",
      "s": "I have one money note."
    },
    "even": {
      "w": "also",
      "ar": "كمان",
      "s": "Also my dad is here."
    },
    "evening": {
      "w": "night",
      "ar": "ليل",
      "s": "The night is cool."
    },
    "event": {
      "w": "party",
      "ar": "حفلة",
      "s": "This party is big."
    },
    "ever": {
      "w": "before",
      "ar": "قبل كده",
      "s": "Did you go there before?"
    },
    "everybody": {
      "w": "all",
      "ar": "كلهم",
      "s": "All are happy."
    }
  },
  "a1d8p2": {
    "everyone": {
      "w": "everybody",
      "ar": "الكل",
      "s": "Everybody is here."
    },
    "everything": {
      "w": "all",
      "ar": "كل",
      "s": "All is ready."
    },
    "exam": {
      "w": "test",
      "ar": "اختبار",
      "s": "My test is on Monday."
    },
    "example": {
      "w": "case",
      "ar": "حالة",
      "s": "This is a case."
    },
    "excited": {
      "w": "happy",
      "ar": "مبسوط",
      "s": "I am happy today."
    },
    "exciting": {
      "w": "good",
      "ar": "كويس",
      "s": "The film is good."
    },
    "exercise": {
      "w": "sport",
      "ar": "رياضة",
      "s": "I do sport."
    },
    "expensive": {
      "w": "high",
      "ar": "عالي",
      "s": "My phone is high in price."
    },
    "explain": {
      "w": "tell",
      "ar": "يقول",
      "s": "I tell the rule."
    },
    "extra": {
      "w": "more",
      "ar": "أكتر",
      "s": "I have more time."
    }
  },
  "a1d8p3": {
    "eye": {
      "w": "ear",
      "ar": "ودن",
      "s": "My ear is red."
    },
    "face": {
      "w": "head",
      "ar": "راس",
      "s": "I wash my head."
    },
    "fact": {
      "w": "true thing",
      "ar": "حاجة حقيقية",
      "s": "This is a true thing."
    },
    "fall": {
      "w": "go down",
      "ar": "ينزل",
      "s": "The leaves go down now."
    },
    "false": {
      "w": "wrong",
      "ar": "غلط",
      "s": "This answer is wrong."
    },
    "family": {
      "w": "home",
      "ar": "بيت",
      "s": "My home is big."
    },
    "famous": {
      "w": "known",
      "ar": "معروف",
      "s": "He is a known singer."
    },
    "fantastic": {
      "w": "great",
      "ar": "عظيم",
      "s": "The food is great."
    },
    "far": {
      "w": "long",
      "ar": "طويل",
      "s": "My school is long away."
    },
    "farm": {
      "w": "garden",
      "ar": "جنينة",
      "s": "My garden has a cow."
    }
  },
  "a1d9p1": {
    "farmer": {
      "w": "worker",
      "ar": "عامل",
      "s": "My father is a worker."
    },
    "fast": {
      "w": "quick",
      "ar": "سريع",
      "s": "He walks quick."
    },
    "fat": {
      "w": "big",
      "ar": "كبير",
      "s": "The cat is big."
    },
    "father": {
      "w": "dad",
      "ar": "بابا",
      "s": "My dad is a farmer."
    },
    "favourite": {
      "w": "best",
      "ar": "الأحسن",
      "s": "Blue is my best colour."
    },
    "february": {
      "w": "winter",
      "ar": "شتا",
      "s": "Winter is cold."
    },
    "feel": {
      "w": "be",
      "ar": "يكون",
      "s": "I be good today."
    },
    "feeling": {
      "w": "mood",
      "ar": "مزاج",
      "s": "This mood is new."
    },
    "festival": {
      "w": "party",
      "ar": "حفلة",
      "s": "The party is big."
    },
    "fifteen": {
      "w": "sixteen",
      "ar": "ستاشر",
      "s": "My brother is sixteen."
    }
  },
  "a1d9p2": {
    "fifth": {
      "w": "fourth",
      "ar": "رابع",
      "s": "Today is the fourth day."
    },
    "fifty": {
      "w": "forty",
      "ar": "أربعين",
      "s": "My mother is forty."
    },
    "fill": {
      "w": "put",
      "ar": "يحط",
      "s": "I put water in the cup."
    },
    "film": {
      "w": "movie",
      "ar": "فيلم",
      "s": "The movie is long."
    },
    "final": {
      "w": "last",
      "ar": "آخر",
      "s": "This is my last answer."
    },
    "find": {
      "w": "see",
      "ar": "يشوف",
      "s": "I see my bag."
    },
    "fine": {
      "w": "good",
      "ar": "كويس",
      "s": "I am good."
    },
    "finish": {
      "w": "end",
      "ar": "ينهي",
      "s": "I end my work."
    },
    "fire": {
      "w": "heat",
      "ar": "حرارة",
      "s": "The heat is hot."
    },
    "fish": {
      "w": "meat",
      "ar": "لحمة",
      "s": "I eat meat."
    }
  },
  "a1d9p3": {
    "flat": {
      "w": "home",
      "ar": "بيت",
      "s": "My home is small."
    },
    "flight": {
      "w": "plane",
      "ar": "طيارة",
      "s": "The plane is at nine."
    },
    "floor": {
      "w": "ground",
      "ar": "أرض",
      "s": "The ground is clean."
    },
    "flower": {
      "w": "tree",
      "ar": "شجرة",
      "s": "This tree is beautiful."
    },
    "fly": {
      "w": "go",
      "ar": "يروح",
      "s": "Birds go now."
    },
    "follow": {
      "w": "come with",
      "ar": "يجي مع",
      "s": "Come with me, please."
    },
    "food": {
      "w": "meal",
      "ar": "أكلة",
      "s": "The meal is good."
    },
    "foot": {
      "w": "leg",
      "ar": "رجل",
      "s": "My leg is cold."
    },
    "football": {
      "w": "sport",
      "ar": "رياضة",
      "s": "I play a sport."
    },
    "few": {
      "w": "some",
      "ar": "بعض",
      "s": "I have some books."
    }
  },
  "a1d10p1": {
    "forget": {
      "w": "not remember",
      "ar": "مش فاكر",
      "s": "I not remember his name."
    },
    "form": {
      "w": "make",
      "ar": "يعمل",
      "s": "Please make a line."
    },
    "forty": {
      "w": "fifty",
      "ar": "خمسين",
      "s": "My dad is fifty."
    },
    "fourteen": {
      "w": "fifteen",
      "ar": "خمستاشر",
      "s": "My sister is fifteen."
    },
    "fourth": {
      "w": "third",
      "ar": "تالت",
      "s": "This is my third class."
    },
    "free": {
      "w": "open",
      "ar": "فاضي",
      "s": "The chair is open."
    },
    "friday": {
      "w": "sunday",
      "ar": "حد",
      "s": "Sunday is my day off."
    },
    "friend": {
      "w": "brother",
      "ar": "أخ",
      "s": "My brother is here."
    },
    "friendly": {
      "w": "kind",
      "ar": "طيب",
      "s": "He is kind."
    },
    "front": {
      "w": "first",
      "ar": "الأول",
      "s": "My car is first in the line."
    }
  },
  "a1d10p2": {
    "fruit": {
      "w": "food",
      "ar": "أكل",
      "s": "I like food."
    },
    "full": {
      "w": "complete",
      "ar": "كامل",
      "s": "The cup is complete."
    },
    "fun": {
      "w": "good",
      "ar": "كويس",
      "s": "The game is good."
    },
    "funny": {
      "w": "happy",
      "ar": "مبسوط",
      "s": "The film is happy."
    },
    "future": {
      "w": "next year",
      "ar": "السنة الجاية",
      "s": "My next year is good."
    },
    "game": {
      "w": "match",
      "ar": "ماتش",
      "s": "We play a match."
    },
    "garden": {
      "w": "farm",
      "ar": "مزرعة",
      "s": "My farm is green."
    },
    "geography": {
      "w": "history",
      "ar": "تاريخ",
      "s": "I study history."
    },
    "girl": {
      "w": "woman",
      "ar": "ست",
      "s": "The woman is happy."
    },
    "girlfriend": {
      "w": "friend",
      "ar": "صاحب",
      "s": "My friend is a doctor."
    }
  },
  "a1d10p3": {
    "give": {
      "w": "take",
      "ar": "ياخد",
      "s": "I take a book to you."
    },
    "glass": {
      "w": "cup",
      "ar": "كوباية",
      "s": "This cup is clean."
    },
    "good": {
      "w": "fine",
      "ar": "كويس",
      "s": "My work is fine."
    },
    "goodbye": {
      "w": "bye",
      "ar": "سلام",
      "s": "I say bye."
    },
    "grandfather": {
      "w": "father",
      "ar": "أب",
      "s": "My father is old."
    },
    "grandmother": {
      "w": "mother",
      "ar": "أم",
      "s": "My mother is kind."
    },
    "grandparent": {
      "w": "family",
      "ar": "عيلة",
      "s": "My family lives here."
    },
    "great": {
      "w": "very good",
      "ar": "كويس جدا",
      "s": "The food is very good."
    },
    "green": {
      "w": "colour",
      "ar": "لون",
      "s": "The tree has a colour."
    },
    "grey": {
      "w": "colour",
      "ar": "لون",
      "s": "My coat has a colour."
    }
  },
  "a1d11p1": {
    "group": {
      "w": "team",
      "ar": "فريق",
      "s": "We sit in a team."
    },
    "grow": {
      "w": "get big",
      "ar": "يكبر",
      "s": "Trees get big here."
    },
    "guess": {
      "w": "think",
      "ar": "يفكر",
      "s": "Think my name."
    },
    "guitar": {
      "w": "music",
      "ar": "مزيكا",
      "s": "I play music."
    },
    "gym": {
      "w": "sport",
      "ar": "رياضة",
      "s": "I go to sport."
    },
    "hair": {
      "w": "head",
      "ar": "راس",
      "s": "Her head hair is long."
    },
    "half": {
      "w": "part",
      "ar": "جزء",
      "s": "I eat part of the bread."
    },
    "hand": {
      "w": "arm",
      "ar": "دراع",
      "s": "My arm is clean."
    },
    "happen": {
      "w": "be",
      "ar": "يكون",
      "s": "Good things be here."
    },
    "happy": {
      "w": "glad",
      "ar": "مبسوط",
      "s": "I am glad."
    }
  },
  "a1d11p2": {
    "hard": {
      "w": "difficult",
      "ar": "صعب",
      "s": "This test is difficult."
    },
    "hat": {
      "w": "cap",
      "ar": "طاقية",
      "s": "My cap is black."
    },
    "hate": {
      "w": "not like",
      "ar": "مش بيحب",
      "s": "I not like cold days."
    },
    "head": {
      "w": "face",
      "ar": "وش",
      "s": "My face is hot."
    },
    "health": {
      "w": "body",
      "ar": "جسم",
      "s": "My body is good."
    },
    "healthy": {
      "w": "good",
      "ar": "كويس",
      "s": "Fruit is good for you."
    },
    "hear": {
      "w": "listen",
      "ar": "يسمع",
      "s": "I listen to you."
    },
    "hello": {
      "w": "hi",
      "ar": "هاي",
      "s": "I say hi."
    },
    "help": {
      "w": "do",
      "ar": "يعمل",
      "s": "I do it for my dad."
    },
    "hey": {
      "w": "hi",
      "ar": "هاي",
      "s": "Hi, come here."
    }
  },
  "a1d11p3": {
    "hi": {
      "w": "hello",
      "ar": "أهلا",
      "s": "Hello, my name is Ahmed."
    },
    "high": {
      "w": "tall",
      "ar": "طويل",
      "s": "The wall is tall."
    },
    "history": {
      "w": "past",
      "ar": "الماضي",
      "s": "I study the past."
    },
    "hobby": {
      "w": "thing I like",
      "ar": "حاجة بحبها",
      "s": "My thing I like is cooking."
    },
    "holiday": {
      "w": "free day",
      "ar": "يوم فاضي",
      "s": "My free day is in July."
    },
    "home": {
      "w": "house",
      "ar": "بيت",
      "s": "My house is warm."
    },
    "homework": {
      "w": "work",
      "ar": "شغل",
      "s": "I do my work."
    },
    "hope": {
      "w": "wish",
      "ar": "يتمنى",
      "s": "I wish you are fine."
    },
    "horse": {
      "w": "animal",
      "ar": "حيوان",
      "s": "The animal is fast."
    },
    "hospital": {
      "w": "clinic",
      "ar": "عيادة",
      "s": "My mother is in the clinic."
    }
  },
  "a1d12p1": {
    "hot": {
      "w": "warm",
      "ar": "دافي",
      "s": "The tea is warm."
    },
    "hotel": {
      "w": "room",
      "ar": "أوضة",
      "s": "My room is near."
    },
    "hour": {
      "w": "time",
      "ar": "وقت",
      "s": "I sleep one time."
    },
    "house": {
      "w": "home",
      "ar": "بيت",
      "s": "My home is small."
    },
    "however": {
      "w": "but",
      "ar": "بس",
      "s": "But I finish it."
    },
    "hundred": {
      "w": "a lot",
      "ar": "كتير",
      "s": "I have a lot of pounds."
    },
    "hungry": {
      "w": "need food",
      "ar": "عايز أكل",
      "s": "I need food."
    },
    "husband": {
      "w": "man",
      "ar": "راجل",
      "s": "Her man is kind."
    },
    "ice": {
      "w": "cold water",
      "ar": "مية ساقعة",
      "s": "I want cold water."
    },
    "idea": {
      "w": "plan",
      "ar": "خطة",
      "s": "This plan is good."
    }
  },
  "a1d12p2": {
    "imagine": {
      "w": "think of",
      "ar": "يفكر في",
      "s": "I think of a big house."
    },
    "important": {
      "w": "big",
      "ar": "كبير",
      "s": "This day is big for me."
    },
    "improve": {
      "w": "better",
      "ar": "أحسن",
      "s": "My English is better now."
    },
    "include": {
      "w": "has",
      "ar": "فيه",
      "s": "The price has tea."
    },
    "information": {
      "w": "news",
      "ar": "أخبار",
      "s": "I need more news."
    },
    "interest": {
      "w": "hobby",
      "ar": "هواية",
      "s": "My hobby is music."
    },
    "interested": {
      "w": "happy about",
      "ar": "مبسوط بـ",
      "s": "I am happy about art."
    },
    "interesting": {
      "w": "good",
      "ar": "كويس",
      "s": "The book is good."
    },
    "internet": {
      "w": "net",
      "ar": "نت",
      "s": "The net is fast."
    },
    "interview": {
      "w": "meeting",
      "ar": "مقابلة",
      "s": "My meeting is today."
    }
  },
  "a1d12p3": {
    "into": {
      "w": "in",
      "ar": "في",
      "s": "I go in the room."
    },
    "introduce": {
      "w": "tell the name",
      "ar": "يقول الاسم",
      "s": "Let me tell the name of my friend."
    },
    "island": {
      "w": "land in water",
      "ar": "أرض في البحر",
      "s": "The land in water is small."
    },
    "jacket": {
      "w": "coat",
      "ar": "بالطو",
      "s": "My coat is new."
    },
    "january": {
      "w": "winter",
      "ar": "شتا",
      "s": "Winter is cold."
    },
    "jeans": {
      "w": "trousers",
      "ar": "بنطلون",
      "s": "My trousers are blue."
    },
    "job": {
      "w": "work",
      "ar": "شغل",
      "s": "My work is good."
    },
    "join": {
      "w": "come with",
      "ar": "يجي مع",
      "s": "Come with us now."
    },
    "journey": {
      "w": "trip",
      "ar": "رحلة",
      "s": "The trip is long."
    },
    "juice": {
      "w": "drink",
      "ar": "مشروب",
      "s": "I drink a cold drink."
    }
  },
  "a1d13p1": {
    "july": {
      "w": "summer",
      "ar": "صيف",
      "s": "Summer is hot."
    },
    "june": {
      "w": "summer",
      "ar": "صيف",
      "s": "Summer is nice."
    },
    "keep": {
      "w": "have",
      "ar": "يمسك",
      "s": "I have my book."
    },
    "key": {
      "w": "lock",
      "ar": "قفل",
      "s": "The lock is here."
    },
    "kilometre": {
      "w": "long way",
      "ar": "مسافة",
      "s": "It is one long way."
    },
    "kind": {
      "w": "good",
      "ar": "كويس",
      "s": "My teacher is good."
    },
    "kitchen": {
      "w": "room",
      "ar": "أوضة",
      "s": "My room is small."
    },
    "land": {
      "w": "ground",
      "ar": "أرض",
      "s": "This ground is green."
    },
    "language": {
      "w": "words",
      "ar": "كلام",
      "s": "Arabic is my words."
    },
    "large": {
      "w": "big",
      "ar": "كبير",
      "s": "My room is big."
    }
  },
  "a1d13p2": {
    "late": {
      "w": "not early",
      "ar": "مش بدري",
      "s": "I am not early."
    },
    "later": {
      "w": "after",
      "ar": "بعد",
      "s": "I come after."
    },
    "laugh": {
      "w": "smile",
      "ar": "يبتسم",
      "s": "We smile a lot."
    },
    "learn": {
      "w": "study",
      "ar": "يدرس",
      "s": "I study English."
    },
    "leave": {
      "w": "go out",
      "ar": "يخرج",
      "s": "I go out at eight."
    },
    "left": {
      "w": "right",
      "ar": "يمين",
      "s": "My right hand is cold."
    },
    "leg": {
      "w": "foot",
      "ar": "قدم",
      "s": "My foot is fine."
    },
    "lesson": {
      "w": "class",
      "ar": "حصة",
      "s": "My class is at nine."
    },
    "let": {
      "w": "allow",
      "ar": "يسمح",
      "s": "Allow me to help you."
    },
    "letter": {
      "w": "message",
      "ar": "رسالة",
      "s": "I write a message."
    }
  },
  "a1d13p3": {
    "library": {
      "w": "book place",
      "ar": "مكان كتب",
      "s": "I read in the book place."
    },
    "lie": {
      "w": "rest",
      "ar": "يرتاح",
      "s": "I rest on the bed."
    },
    "life": {
      "w": "days",
      "ar": "أيام",
      "s": "My days are good."
    },
    "light": {
      "w": "lamp",
      "ar": "لمبة",
      "s": "The lamp is on."
    },
    "line": {
      "w": "row",
      "ar": "صف",
      "s": "Please stand in a row."
    },
    "lion": {
      "w": "animal",
      "ar": "حيوان",
      "s": "The animal is big."
    },
    "list": {
      "w": "names",
      "ar": "أسماء",
      "s": "I write the names."
    },
    "listen": {
      "w": "hear",
      "ar": "يسمع",
      "s": "I hear music."
    },
    "little": {
      "w": "small",
      "ar": "صغير",
      "s": "I have small money."
    },
    "live": {
      "w": "stay",
      "ar": "يقعد",
      "s": "I stay in Cairo."
    }
  },
  "a1d14p1": {
    "local": {
      "w": "near here",
      "ar": "قريب",
      "s": "This is a shop near here."
    },
    "long": {
      "w": "far",
      "ar": "بعيد",
      "s": "The road is far."
    },
    "look": {
      "w": "see",
      "ar": "يشوف",
      "s": "See me."
    },
    "lose": {
      "w": "not find",
      "ar": "مش يلاقي",
      "s": "I not find my key."
    },
    "love": {
      "w": "like",
      "ar": "يحب",
      "s": "I like my family."
    },
    "lunch": {
      "w": "dinner",
      "ar": "عشا",
      "s": "Dinner is at two."
    },
    "machine": {
      "w": "tool",
      "ar": "آلة",
      "s": "This tool is new."
    },
    "magazine": {
      "w": "book",
      "ar": "كتاب",
      "s": "I read a book."
    },
    "main": {
      "w": "big",
      "ar": "كبير",
      "s": "This is the big door."
    },
    "man": {
      "w": "person",
      "ar": "شخص",
      "s": "The person is tall."
    }
  },
  "a1d14p2": {
    "map": {
      "w": "picture of roads",
      "ar": "صورة طرق",
      "s": "I need a picture of roads."
    },
    "march": {
      "w": "spring",
      "ar": "ربيع",
      "s": "Spring is warm."
    },
    "market": {
      "w": "shop place",
      "ar": "مكان بيع",
      "s": "The shop place is near."
    },
    "married": {
      "w": "with a wife",
      "ar": "معاه ست",
      "s": "My brother is with a wife."
    },
    "match": {
      "w": "game",
      "ar": "لعبة",
      "s": "This game is good."
    },
    "may": {
      "w": "can",
      "ar": "يقدر",
      "s": "Can I come in?"
    },
    "maybe": {
      "w": "perhaps",
      "ar": "ممكن",
      "s": "Perhaps he is at home."
    },
    "meal": {
      "w": "food",
      "ar": "أكل",
      "s": "This food is good."
    },
    "mean": {
      "w": "say",
      "ar": "يقول",
      "s": "What do you say about it?"
    },
    "meaning": {
      "w": "sense",
      "ar": "معنى",
      "s": "The sense is easy."
    }
  },
  "a1d14p3": {
    "meat": {
      "w": "chicken",
      "ar": "فراخ",
      "s": "I eat chicken."
    },
    "meet": {
      "w": "see",
      "ar": "يشوف",
      "s": "I see my friend."
    },
    "meeting": {
      "w": "talk",
      "ar": "كلام",
      "s": "The talk is at ten."
    },
    "member": {
      "w": "part of",
      "ar": "جزء من",
      "s": "I am part of this place."
    },
    "menu": {
      "w": "food list",
      "ar": "ليستة أكل",
      "s": "The food list is small."
    },
    "message": {
      "w": "letter",
      "ar": "جواب",
      "s": "I send a letter."
    },
    "metre": {
      "w": "measure",
      "ar": "مقاس",
      "s": "It is one measure."
    },
    "midnight": {
      "w": "twelve at night",
      "ar": "اتناشر بالليل",
      "s": "I sleep at twelve at night."
    },
    "mile": {
      "w": "long way",
      "ar": "مسافة طويلة",
      "s": "One long way is far."
    },
    "milk": {
      "w": "drink",
      "ar": "مشروب",
      "s": "I drink a white drink."
    }
  },
  "a1d15p1": {
    "million": {
      "w": "a lot",
      "ar": "كتير",
      "s": "I have a lot of pounds."
    },
    "minute": {
      "w": "short time",
      "ar": "وقت قصير",
      "s": "Wait a short time."
    },
    "miss": {
      "w": "want",
      "ar": "عايز",
      "s": "I want my home."
    },
    "mistake": {
      "w": "error",
      "ar": "غلط",
      "s": "This is a small error."
    },
    "model": {
      "w": "type",
      "ar": "نوع",
      "s": "This type is new."
    },
    "modern": {
      "w": "new",
      "ar": "جديد",
      "s": "My phone is new."
    },
    "moment": {
      "w": "second",
      "ar": "ثانية",
      "s": "Wait a second."
    },
    "monday": {
      "w": "work day",
      "ar": "يوم شغل",
      "s": "It is a work day."
    },
    "money": {
      "w": "cash",
      "ar": "كاش",
      "s": "I need cash."
    },
    "month": {
      "w": "time",
      "ar": "وقت",
      "s": "May is a nice time."
    }
  },
  "a1d15p2": {
    "morning": {
      "w": "early day",
      "ar": "أول النهار",
      "s": "I get up in the early day."
    },
    "mother": {
      "w": "mum",
      "ar": "ماما",
      "s": "My mum is kind."
    },
    "mountain": {
      "w": "hill",
      "ar": "تلة",
      "s": "The hill is high."
    },
    "mouse": {
      "w": "animal",
      "ar": "حيوان",
      "s": "An animal is in the box."
    },
    "mouth": {
      "w": "face",
      "ar": "وش",
      "s": "My face is dry."
    },
    "move": {
      "w": "take",
      "ar": "ياخد",
      "s": "I take the chair."
    },
    "movie": {
      "w": "film",
      "ar": "فيلم",
      "s": "The film is long."
    },
    "mum": {
      "w": "mother",
      "ar": "أم",
      "s": "My mother is here."
    },
    "museum": {
      "w": "old place",
      "ar": "مكان قديم",
      "s": "The old place is big."
    },
    "music": {
      "w": "songs",
      "ar": "أغاني",
      "s": "I like songs."
    }
  },
  "a1d15p3": {
    "name": {
      "w": "word",
      "ar": "كلمة",
      "s": "My word is Ahmed."
    },
    "natural": {
      "w": "normal",
      "ar": "عادي",
      "s": "This is normal."
    },
    "negative": {
      "w": "not good",
      "ar": "مش كويس",
      "s": "The answer is not good."
    },
    "neighbour": {
      "w": "person near",
      "ar": "شخص قريب",
      "s": "My person near is friendly."
    },
    "new": {
      "w": "modern",
      "ar": "حديث",
      "s": "My phone is modern."
    },
    "news": {
      "w": "information",
      "ar": "معلومات",
      "s": "I read information."
    },
    "newspaper": {
      "w": "paper",
      "ar": "ورق",
      "s": "I read paper news."
    },
    "nice": {
      "w": "good",
      "ar": "كويس",
      "s": "The day is good."
    },
    "night": {
      "w": "evening",
      "ar": "بالليل",
      "s": "The evening is cool."
    },
    "nineteen": {
      "w": "twenty",
      "ar": "عشرين",
      "s": "My brother is twenty."
    }
  },
  "a1d16p1": {
    "ninety": {
      "w": "eighty",
      "ar": "تمانين",
      "s": "My father is eighty."
    },
    "nobody": {
      "w": "no person",
      "ar": "مفيش حد",
      "s": "No person is here."
    },
    "north": {
      "w": "south",
      "ar": "جنوب",
      "s": "We go south."
    },
    "nose": {
      "w": "face",
      "ar": "وش",
      "s": "My face is cold."
    },
    "note": {
      "w": "message",
      "ar": "رسالة",
      "s": "I write a message."
    },
    "nothing": {
      "w": "not anything",
      "ar": "مفيش حاجة",
      "s": "There is not anything here."
    },
    "november": {
      "w": "winter",
      "ar": "شتا",
      "s": "Winter is cold."
    },
    "number": {
      "w": "count",
      "ar": "عدد",
      "s": "My count is six."
    },
    "nurse": {
      "w": "doctor",
      "ar": "دكتور",
      "s": "My sister is a doctor."
    },
    "object": {
      "w": "thing",
      "ar": "حاجة",
      "s": "This thing is small."
    }
  },
  "a1d16p2": {
    "october": {
      "w": "autumn",
      "ar": "خريف",
      "s": "Autumn is nice."
    },
    "office": {
      "w": "work room",
      "ar": "أوضة شغل",
      "s": "My work room is near."
    },
    "often": {
      "w": "a lot",
      "ar": "كتير",
      "s": "I walk a lot."
    },
    "oh": {
      "w": "wow",
      "ar": "يا سلام",
      "s": "Wow, it is late."
    },
    "ok": {
      "w": "fine",
      "ar": "كويس",
      "s": "Fine, I come now."
    },
    "old": {
      "w": "not new",
      "ar": "مش جديد",
      "s": "My car is not new."
    },
    "once": {
      "w": "one time",
      "ar": "مرة",
      "s": "I go one time a week."
    },
    "onion": {
      "w": "vegetable",
      "ar": "خضار",
      "s": "I cut a vegetable."
    },
    "online": {
      "w": "on the internet",
      "ar": "على النت",
      "s": "I buy on the internet."
    },
    "open": {
      "w": "not closed",
      "ar": "مش مقفول",
      "s": "The door is not closed."
    }
  },
  "a1d16p3": {
    "opinion": {
      "w": "idea",
      "ar": "فكرة",
      "s": "This is my idea."
    },
    "opposite": {
      "w": "in front",
      "ar": "قدام",
      "s": "The shop is in front."
    },
    "orange": {
      "w": "fruit",
      "ar": "فاكهة",
      "s": "I eat a fruit."
    },
    "order": {
      "w": "ask for",
      "ar": "يطلب",
      "s": "I ask for tea."
    },
    "other": {
      "w": "second",
      "ar": "تاني",
      "s": "The second door is open."
    },
    "outside": {
      "w": "out",
      "ar": "بره",
      "s": "I wait out."
    },
    "own": {
      "w": "my",
      "ar": "بتاعي",
      "s": "This is my book."
    },
    "place": {
      "w": "city",
      "ar": "مدينة",
      "s": "This city is nice."
    },
    "page": {
      "w": "paper",
      "ar": "ورق",
      "s": "I read one paper."
    },
    "paint": {
      "w": "colour",
      "ar": "يلون",
      "s": "I colour a wall."
    }
  },
  "a1d17p1": {
    "painting": {
      "w": "picture",
      "ar": "صورة",
      "s": "This picture is old."
    },
    "pair": {
      "w": "two",
      "ar": "اتنين",
      "s": "I buy two shoes."
    },
    "paper": {
      "w": "page",
      "ar": "صفحة",
      "s": "I write on a page."
    },
    "paragraph": {
      "w": "part of text",
      "ar": "جزء من كلام",
      "s": "Read this part of text."
    },
    "parent": {
      "w": "father",
      "ar": "أب",
      "s": "My father is here."
    },
    "park": {
      "w": "garden",
      "ar": "جنينة",
      "s": "The garden is big."
    },
    "part": {
      "w": "piece",
      "ar": "حاجة من",
      "s": "This piece is easy."
    },
    "partner": {
      "w": "friend",
      "ar": "صاحب",
      "s": "My friend is kind."
    },
    "party": {
      "w": "event",
      "ar": "مناسبة",
      "s": "The event is at eight."
    },
    "passport": {
      "w": "paper for travel",
      "ar": "ورق سفر",
      "s": "My paper for travel is new."
    }
  },
  "a1d17p2": {
    "past": {
      "w": "before",
      "ar": "قبل",
      "s": "The time before is good."
    },
    "pay": {
      "w": "give money",
      "ar": "يدي فلوس",
      "s": "I give money now."
    },
    "pen": {
      "w": "pencil",
      "ar": "قلم رصاص",
      "s": "I write with a pencil."
    },
    "pencil": {
      "w": "pen",
      "ar": "قلم",
      "s": "This pen is short."
    },
    "people": {
      "w": "persons",
      "ar": "أشخاص",
      "s": "Many persons are here."
    },
    "pepper": {
      "w": "spice",
      "ar": "توابل",
      "s": "I put spice on my food."
    },
    "perfect": {
      "w": "great",
      "ar": "عظيم",
      "s": "The day is great."
    },
    "period": {
      "w": "time",
      "ar": "وقت",
      "s": "This time is short."
    },
    "person": {
      "w": "man",
      "ar": "راجل",
      "s": "The man is happy."
    },
    "personal": {
      "w": "my own",
      "ar": "بتاعي",
      "s": "This is my own thing."
    }
  },
  "a1d17p3": {
    "phone": {
      "w": "mobile",
      "ar": "موبايل",
      "s": "My mobile is new."
    },
    "photo": {
      "w": "picture",
      "ar": "صورة",
      "s": "I take a picture."
    },
    "photograph": {
      "w": "picture",
      "ar": "صورة",
      "s": "This picture is old."
    },
    "phrase": {
      "w": "sentence",
      "ar": "جملة",
      "s": "Read this sentence."
    },
    "piano": {
      "w": "music",
      "ar": "مزيكا",
      "s": "I play music."
    },
    "picture": {
      "w": "photo",
      "ar": "صورة",
      "s": "This photo is nice."
    },
    "piece": {
      "w": "part",
      "ar": "جزء",
      "s": "I eat a part of bread."
    },
    "pig": {
      "w": "animal",
      "ar": "حيوان",
      "s": "The animal is big."
    },
    "pink": {
      "w": "colour",
      "ar": "لون",
      "s": "My shirt has a colour."
    },
    "pizza": {
      "w": "food",
      "ar": "أكل",
      "s": "I eat food on Friday."
    }
  },
  "a1d18p1": {
    "plan": {
      "w": "idea",
      "ar": "فكرة",
      "s": "I make an idea."
    },
    "plane": {
      "w": "flight",
      "ar": "رحلة",
      "s": "The flight is late."
    },
    "plant": {
      "w": "tree",
      "ar": "شجرة",
      "s": "This tree is green."
    },
    "play": {
      "w": "do",
      "ar": "يعمل",
      "s": "I do football."
    },
    "player": {
      "w": "man",
      "ar": "راجل",
      "s": "He is a good man in the team."
    },
    "please": {
      "w": "if you can",
      "ar": "لو تقدر",
      "s": "If you can, sit here."
    },
    "point": {
      "w": "idea",
      "ar": "فكرة",
      "s": "This idea is clear."
    },
    "police": {
      "w": "officers",
      "ar": "أمن",
      "s": "The officers are here."
    },
    "pool": {
      "w": "water",
      "ar": "مية",
      "s": "The water is cold."
    },
    "poor": {
      "w": "no money",
      "ar": "مفيش فلوس",
      "s": "My friend has no money."
    }
  },
  "a1d18p2": {
    "popular": {
      "w": "famous",
      "ar": "مشهور",
      "s": "This song is famous."
    },
    "positive": {
      "w": "good",
      "ar": "كويس",
      "s": "My answer is good."
    },
    "possible": {
      "w": "can be",
      "ar": "ينفع",
      "s": "It can be now."
    },
    "post": {
      "w": "send",
      "ar": "يبعت",
      "s": "I send a letter."
    },
    "potato": {
      "w": "vegetable",
      "ar": "خضار",
      "s": "I eat a vegetable."
    },
    "pound": {
      "w": "money",
      "ar": "فلوس",
      "s": "It costs one money."
    },
    "practice": {
      "w": "work",
      "ar": "شغل",
      "s": "I do English work."
    },
    "practise": {
      "w": "do",
      "ar": "يعمل",
      "s": "I do it at home."
    },
    "prefer": {
      "w": "like",
      "ar": "يحب",
      "s": "I like tea."
    },
    "prepare": {
      "w": "make",
      "ar": "يعمل",
      "s": "I make dinner."
    }
  },
  "a1d18p3": {
    "present": {
      "w": "gift",
      "ar": "هدية",
      "s": "This is a gift for you."
    },
    "pretty": {
      "w": "beautiful",
      "ar": "جميل",
      "s": "The park is beautiful."
    },
    "price": {
      "w": "cost",
      "ar": "تكلفة",
      "s": "The cost is high."
    },
    "probably": {
      "w": "maybe",
      "ar": "يمكن",
      "s": "Maybe he is at home."
    },
    "problem": {
      "w": "trouble",
      "ar": "مشكلة",
      "s": "This is big trouble."
    },
    "product": {
      "w": "thing",
      "ar": "حاجة",
      "s": "This thing is new."
    },
    "programme": {
      "w": "show",
      "ar": "برنامج",
      "s": "My show is at eight."
    },
    "project": {
      "w": "work",
      "ar": "شغل",
      "s": "This work is long."
    },
    "purple": {
      "w": "colour",
      "ar": "لون",
      "s": "My shirt has a colour."
    },
    "quarter": {
      "w": "part",
      "ar": "جزء",
      "s": "It is a part past eight."
    }
  },
  "a1d19p1": {
    "question": {
      "w": "ask",
      "ar": "يسأل",
      "s": "I ask you."
    },
    "quick": {
      "w": "fast",
      "ar": "سريع",
      "s": "This car is fast."
    },
    "quickly": {
      "w": "fast",
      "ar": "بسرعة",
      "s": "He walks fast."
    },
    "quiet": {
      "w": "not loud",
      "ar": "مش عالي",
      "s": "The room is not loud."
    },
    "quite": {
      "w": "very",
      "ar": "جدا",
      "s": "This book is very good."
    },
    "radio": {
      "w": "music",
      "ar": "مزيكا",
      "s": "I listen to music."
    },
    "rain": {
      "w": "water",
      "ar": "مية",
      "s": "The water from the sky is cold."
    },
    "read": {
      "w": "look at a book",
      "ar": "يشوف كتاب",
      "s": "I look at a book."
    },
    "reader": {
      "w": "person",
      "ar": "شخص",
      "s": "I am a person who reads."
    },
    "reading": {
      "w": "books",
      "ar": "كتب",
      "s": "Books are good."
    }
  },
  "a1d19p2": {
    "ready": {
      "w": "set",
      "ar": "جاهز",
      "s": "I am set now."
    },
    "real": {
      "w": "true",
      "ar": "حقيقي",
      "s": "This is a true photo."
    },
    "really": {
      "w": "very",
      "ar": "جدا",
      "s": "I am very happy."
    },
    "reason": {
      "w": "why",
      "ar": "ليه",
      "s": "This is why."
    },
    "red": {
      "w": "colour",
      "ar": "لون",
      "s": "My car has a colour."
    },
    "relax": {
      "w": "rest",
      "ar": "يرتاح",
      "s": "I rest at home."
    },
    "remember": {
      "w": "know",
      "ar": "يعرف",
      "s": "I know your name."
    },
    "repeat": {
      "w": "say",
      "ar": "يقول",
      "s": "Please say the word."
    },
    "report": {
      "w": "paper",
      "ar": "ورق",
      "s": "This is my paper."
    },
    "restaurant": {
      "w": "place to eat",
      "ar": "مكان أكل",
      "s": "The place to eat is near."
    }
  },
  "a1d19p3": {
    "result": {
      "w": "answer",
      "ar": "جواب",
      "s": "This is the answer."
    },
    "return": {
      "w": "come back",
      "ar": "يرجع",
      "s": "I come back at eight."
    },
    "rice": {
      "w": "food",
      "ar": "أكل",
      "s": "I eat food."
    },
    "rich": {
      "w": "with money",
      "ar": "معاه فلوس",
      "s": "He is a man with money."
    },
    "ride": {
      "w": "go by",
      "ar": "يروح بـ",
      "s": "I go by bike."
    },
    "right": {
      "w": "correct",
      "ar": "صح",
      "s": "This is the correct door."
    },
    "river": {
      "w": "water",
      "ar": "مية",
      "s": "The water is long."
    },
    "road": {
      "w": "street",
      "ar": "شارع",
      "s": "The street is clean."
    },
    "room": {
      "w": "place",
      "ar": "مكان",
      "s": "My place is small."
    },
    "routine": {
      "w": "my day",
      "ar": "يومي",
      "s": "My day is simple."
    }
  },
  "a1d20p1": {
    "rule": {
      "w": "law",
      "ar": "قانون",
      "s": "This is a law."
    },
    "run": {
      "w": "go fast",
      "ar": "يجري",
      "s": "I go fast every day."
    },
    "sad": {
      "w": "not happy",
      "ar": "مش مبسوط",
      "s": "My friend is not happy."
    },
    "salad": {
      "w": "food",
      "ar": "أكل",
      "s": "I eat food."
    },
    "salt": {
      "w": "spice",
      "ar": "توابل",
      "s": "I put spice on the food."
    },
    "same": {
      "w": "like mine",
      "ar": "زي بتاعي",
      "s": "My phone is like mine."
    },
    "sandwich": {
      "w": "food",
      "ar": "أكل",
      "s": "I eat food."
    },
    "saturday": {
      "w": "weekend",
      "ar": "أجازة",
      "s": "The weekend is my day off."
    },
    "school": {
      "w": "place to learn",
      "ar": "مكان تعلم",
      "s": "My place to learn is near."
    },
    "science": {
      "w": "study",
      "ar": "دراسة",
      "s": "I study a science."
    }
  },
  "a1d20p2": {
    "scientist": {
      "w": "doctor",
      "ar": "دكتور",
      "s": "He is a doctor of science."
    },
    "sea": {
      "w": "water",
      "ar": "مية",
      "s": "The water is blue."
    },
    "second": {
      "w": "next",
      "ar": "اللي بعده",
      "s": "This is my next day."
    },
    "section": {
      "w": "part",
      "ar": "جزء",
      "s": "Read this part."
    },
    "sell": {
      "w": "give",
      "ar": "يدي",
      "s": "I give my car for money."
    },
    "send": {
      "w": "post",
      "ar": "يبعت",
      "s": "I post a message."
    },
    "sentence": {
      "w": "line",
      "ar": "سطر",
      "s": "Read this line."
    },
    "september": {
      "w": "autumn",
      "ar": "خريف",
      "s": "Autumn is warm."
    },
    "seventeen": {
      "w": "eighteen",
      "ar": "تمانتاشر",
      "s": "My brother is eighteen."
    },
    "seventy": {
      "w": "eighty",
      "ar": "تمانين",
      "s": "My father is eighty."
    }
  },
  "a1d20p3": {
    "share": {
      "w": "give part",
      "ar": "يدي جزء",
      "s": "I give part of my food."
    },
    "sheep": {
      "w": "animal",
      "ar": "حيوان",
      "s": "The animal is white."
    },
    "shirt": {
      "w": "clothes",
      "ar": "هدوم",
      "s": "My clothes are clean."
    },
    "shoe": {
      "w": "clothes",
      "ar": "هدوم",
      "s": "My clothes are new."
    },
    "shop": {
      "w": "store",
      "ar": "محل",
      "s": "The store is open."
    },
    "shopping": {
      "w": "buying",
      "ar": "شرا",
      "s": "I do the buying."
    },
    "short": {
      "w": "not long",
      "ar": "مش طويل",
      "s": "This book is not long."
    },
    "show": {
      "w": "let me see",
      "ar": "خليني أشوف",
      "s": "Let me see your phone."
    },
    "shower": {
      "w": "wash",
      "ar": "يستحم",
      "s": "I wash in the bathroom."
    },
    "sick": {
      "w": "not well",
      "ar": "مش كويس",
      "s": "My friend is not well."
    }
  },
  "a1d21p1": {
    "similar": {
      "w": "same",
      "ar": "نفس",
      "s": "My bag is the same."
    },
    "sing": {
      "w": "play music",
      "ar": "يعمل مزيكا",
      "s": "I play music with my voice."
    },
    "singer": {
      "w": "star",
      "ar": "نجم",
      "s": "She is a music star."
    },
    "sister": {
      "w": "brother",
      "ar": "أخ",
      "s": "My brother is here."
    },
    "sit": {
      "w": "stay",
      "ar": "يقعد",
      "s": "Please stay here."
    },
    "situation": {
      "w": "case",
      "ar": "حالة",
      "s": "This case is new."
    },
    "sixteen": {
      "w": "fifteen",
      "ar": "خمستاشر",
      "s": "My brother is fifteen."
    },
    "sixty": {
      "w": "fifty",
      "ar": "خمسين",
      "s": "My father is fifty."
    },
    "skill": {
      "w": "thing I can do",
      "ar": "حاجة بعرفها",
      "s": "My thing I can do is writing."
    },
    "skirt": {
      "w": "dress",
      "ar": "فستان",
      "s": "Her dress is blue."
    }
  },
  "a1d21p2": {
    "sleep": {
      "w": "rest",
      "ar": "يرتاح",
      "s": "I rest at ten."
    },
    "slow": {
      "w": "not fast",
      "ar": "مش سريع",
      "s": "The car is not fast."
    },
    "small": {
      "w": "little",
      "ar": "صغير",
      "s": "My room is little."
    },
    "snake": {
      "w": "animal",
      "ar": "حيوان",
      "s": "The animal is long."
    },
    "snow": {
      "w": "cold water",
      "ar": "مية ساقعة",
      "s": "The cold water from the sky is here."
    },
    "somebody": {
      "w": "a person",
      "ar": "شخص",
      "s": "A person is at the door."
    },
    "someone": {
      "w": "a person",
      "ar": "شخص",
      "s": "A person is here."
    },
    "something": {
      "w": "a thing",
      "ar": "حاجة",
      "s": "I need a thing."
    },
    "son": {
      "w": "child",
      "ar": "طفل",
      "s": "My child is five."
    },
    "song": {
      "w": "music",
      "ar": "مزيكا",
      "s": "This music is nice."
    }
  },
  "a1d21p3": {
    "soon": {
      "w": "later",
      "ar": "بعدين",
      "s": "I come later."
    },
    "sorry": {
      "w": "excuse me",
      "ar": "معلش",
      "s": "Excuse me."
    },
    "sound": {
      "w": "noise",
      "ar": "صوت",
      "s": "This noise is loud."
    },
    "soup": {
      "w": "food",
      "ar": "أكل",
      "s": "I eat food."
    },
    "south": {
      "w": "north",
      "ar": "شمال",
      "s": "We go north."
    },
    "space": {
      "w": "place",
      "ar": "مكان",
      "s": "This place is big."
    },
    "speak": {
      "w": "talk",
      "ar": "يتكلم",
      "s": "I talk English."
    },
    "special": {
      "w": "important",
      "ar": "مهم",
      "s": "This day is important."
    },
    "spell": {
      "w": "say the letters",
      "ar": "يقول الحروف",
      "s": "Please say the letters of your name."
    },
    "spelling": {
      "w": "letters",
      "ar": "حروف",
      "s": "My letters are good."
    }
  },
  "a1d22p1": {
    "spend": {
      "w": "use money",
      "ar": "يستخدم فلوس",
      "s": "I use money."
    },
    "sport": {
      "w": "game",
      "ar": "لعبة",
      "s": "My game is football."
    },
    "spring": {
      "w": "good weather",
      "ar": "جو حلو",
      "s": "The good weather is nice."
    },
    "stand": {
      "w": "be up",
      "ar": "يقف",
      "s": "Please be up here."
    },
    "star": {
      "w": "light in the sky",
      "ar": "نور في السما",
      "s": "The light in the sky is bright."
    },
    "start": {
      "w": "begin",
      "ar": "يبدأ",
      "s": "I begin now."
    },
    "statement": {
      "w": "words",
      "ar": "كلام",
      "s": "This words are short."
    },
    "station": {
      "w": "stop",
      "ar": "موقف",
      "s": "The stop is near."
    },
    "stay": {
      "w": "be",
      "ar": "يكون",
      "s": "I be at home."
    },
    "stop": {
      "w": "end",
      "ar": "ينهي",
      "s": "The bus ends here."
    }
  },
  "a1d22p2": {
    "story": {
      "w": "tale",
      "ar": "حكاية",
      "s": "This tale is long."
    },
    "street": {
      "w": "road",
      "ar": "طريق",
      "s": "My road is quiet."
    },
    "strong": {
      "w": "big",
      "ar": "كبير",
      "s": "My brother is big."
    },
    "student": {
      "w": "person at school",
      "ar": "شخص في المدرسة",
      "s": "I am a person at school."
    },
    "study": {
      "w": "learn",
      "ar": "يتعلم",
      "s": "I learn English."
    },
    "style": {
      "w": "way",
      "ar": "طريقة",
      "s": "I like this way."
    },
    "subject": {
      "w": "lesson",
      "ar": "درس",
      "s": "My lesson is science."
    },
    "success": {
      "w": "good result",
      "ar": "نتيجة كويسة",
      "s": "A good result is good."
    },
    "sugar": {
      "w": "sweet thing",
      "ar": "حاجة سكرية",
      "s": "I put a sweet thing in tea."
    },
    "summer": {
      "w": "hot time",
      "ar": "وقت حر",
      "s": "The hot time is hot."
    }
  },
  "a1d22p3": {
    "sun": {
      "w": "hot star",
      "ar": "نجم حر",
      "s": "The hot star is hot."
    },
    "sunday": {
      "w": "weekend",
      "ar": "أجازة",
      "s": "The weekend is my day off."
    },
    "sunny": {
      "w": "with sun",
      "ar": "فيه شمس",
      "s": "Today is a day with sun."
    },
    "supermarket": {
      "w": "big shop",
      "ar": "محل كبير",
      "s": "The big shop is big."
    },
    "sure": {
      "w": "certain",
      "ar": "متأكد",
      "s": "I am certain."
    },
    "sweater": {
      "w": "warm clothes",
      "ar": "هدوم دافية",
      "s": "My warm clothes are warm."
    },
    "swim": {
      "w": "water",
      "ar": "مية",
      "s": "I am in the water."
    },
    "swimming": {
      "w": "sport",
      "ar": "رياضة",
      "s": "Swimming is a good sport."
    },
    "t-shirt": {
      "w": "shirt",
      "ar": "قميص",
      "s": "My shirt is white."
    },
    "table": {
      "w": "desk",
      "ar": "مكتب",
      "s": "The desk is clean."
    }
  },
  "a1d23p1": {
    "talk": {
      "w": "speak",
      "ar": "يتكلم",
      "s": "I speak to my friend."
    },
    "tall": {
      "w": "high",
      "ar": "عالي",
      "s": "My brother is high."
    },
    "taxi": {
      "w": "car",
      "ar": "عربية",
      "s": "I take a car."
    },
    "tea": {
      "w": "drink",
      "ar": "مشروب",
      "s": "I drink a hot drink."
    },
    "teach": {
      "w": "show",
      "ar": "يوري",
      "s": "I show English to people."
    },
    "teacher": {
      "w": "doctor",
      "ar": "دكتور",
      "s": "My doctor is kind."
    },
    "team": {
      "w": "group",
      "ar": "مجموعة",
      "s": "My group is good."
    },
    "teenager": {
      "w": "young person",
      "ar": "شخص صغير",
      "s": "He is a young person."
    },
    "telephone": {
      "w": "phone",
      "ar": "موبايل",
      "s": "My phone is new."
    },
    "television": {
      "w": "TV",
      "ar": "تليفزيون",
      "s": "I watch TV."
    }
  },
  "a1d23p2": {
    "tennis": {
      "w": "sport",
      "ar": "رياضة",
      "s": "I play a sport."
    },
    "terrible": {
      "w": "very bad",
      "ar": "وحش جدا",
      "s": "The food is very bad."
    },
    "test": {
      "w": "exam",
      "ar": "امتحان",
      "s": "My exam is easy."
    },
    "text": {
      "w": "message",
      "ar": "رسالة",
      "s": "I send a message."
    },
    "than": {
      "w": "more",
      "ar": "أكتر",
      "s": "My car is more good than yours."
    },
    "thank": {
      "w": "say thanks",
      "ar": "يقول شكرا",
      "s": "I say thanks to you."
    },
    "thanks": {
      "w": "thank you",
      "ar": "شكرا",
      "s": "Thank you a lot."
    },
    "theatre": {
      "w": "cinema",
      "ar": "سينما",
      "s": "The cinema is near."
    },
    "thing": {
      "w": "object",
      "ar": "حاجة",
      "s": "This object is small."
    },
    "third": {
      "w": "second",
      "ar": "تاني",
      "s": "Today is the second day."
    }
  },
  "a1d23p3": {
    "thirsty": {
      "w": "need water",
      "ar": "عايز مية",
      "s": "I need water."
    },
    "thirteen": {
      "w": "fourteen",
      "ar": "أربعتاشر",
      "s": "My sister is fourteen."
    },
    "thirty": {
      "w": "forty",
      "ar": "أربعين",
      "s": "My father is forty."
    },
    "thousand": {
      "w": "a lot",
      "ar": "كتير",
      "s": "I have a lot of pounds."
    },
    "through": {
      "w": "in",
      "ar": "في",
      "s": "I walk in the park."
    },
    "thursday": {
      "w": "weekend",
      "ar": "أجازة",
      "s": "The weekend is my day off."
    },
    "ticket": {
      "w": "paper",
      "ar": "ورق",
      "s": "I buy a paper for the bus."
    },
    "time": {
      "w": "moment",
      "ar": "لحظة",
      "s": "I have a moment."
    },
    "tired": {
      "w": "not fresh",
      "ar": "مش ناشط",
      "s": "I am not fresh."
    },
    "title": {
      "w": "name",
      "ar": "اسم",
      "s": "Read this name."
    }
  },
  "a1d24p1": {
    "toilet": {
      "w": "bathroom",
      "ar": "حمام",
      "s": "The bathroom is here."
    },
    "tomato": {
      "w": "vegetable",
      "ar": "خضار",
      "s": "I eat a vegetable."
    },
    "tonight": {
      "w": "evening",
      "ar": "بالليل",
      "s": "I study this evening."
    },
    "tooth": {
      "w": "teeth",
      "ar": "سنان",
      "s": "My teeth are white."
    },
    "topic": {
      "w": "subject",
      "ar": "موضوع",
      "s": "This subject is easy."
    },
    "tourist": {
      "w": "visitor",
      "ar": "زائر",
      "s": "He is a visitor."
    },
    "town": {
      "w": "city",
      "ar": "مدينة",
      "s": "My city is small."
    },
    "traffic": {
      "w": "cars",
      "ar": "عربيات",
      "s": "The cars are bad on the road."
    },
    "train": {
      "w": "bus",
      "ar": "أتوبيس",
      "s": "The bus is late."
    },
    "travel": {
      "w": "go",
      "ar": "يروح",
      "s": "I go by bus."
    }
  },
  "a1d24p2": {
    "tree": {
      "w": "plant",
      "ar": "نبتة",
      "s": "The plant is big."
    },
    "trip": {
      "w": "journey",
      "ar": "رحلة",
      "s": "My journey is long."
    },
    "trousers": {
      "w": "jeans",
      "ar": "جينز",
      "s": "My jeans are new."
    },
    "true": {
      "w": "right",
      "ar": "صح",
      "s": "This is right."
    },
    "tuesday": {
      "w": "monday",
      "ar": "اتنين",
      "s": "Monday is a work day."
    },
    "turn": {
      "w": "go",
      "ar": "يروح",
      "s": "Go left here."
    },
    "tv": {
      "w": "television",
      "ar": "تليفزيون",
      "s": "I watch television."
    },
    "twelve": {
      "w": "thirteen",
      "ar": "تلاتاشر",
      "s": "My brother is thirteen."
    },
    "twenty": {
      "w": "thirty",
      "ar": "تلاتين",
      "s": "My sister is thirty."
    },
    "twice": {
      "w": "two times",
      "ar": "مرتين",
      "s": "I go two times a week."
    }
  },
  "a1d24p3": {
    "type": {
      "w": "kind",
      "ar": "نوع",
      "s": "This kind is good."
    },
    "umbrella": {
      "w": "coat",
      "ar": "بالطو",
      "s": "Take a coat."
    },
    "uncle": {
      "w": "cousin",
      "ar": "ابن العم",
      "s": "My cousin is here."
    },
    "understand": {
      "w": "know",
      "ar": "يعرف",
      "s": "I know what you say."
    },
    "university": {
      "w": "college",
      "ar": "كلية",
      "s": "My college is far."
    },
    "until": {
      "w": "to",
      "ar": "لحد",
      "s": "Wait to eight."
    },
    "upstairs": {
      "w": "up",
      "ar": "فوق",
      "s": "My room is up."
    },
    "useful": {
      "w": "good",
      "ar": "كويس",
      "s": "This is good."
    },
    "usually": {
      "w": "often",
      "ar": "كتير",
      "s": "I often walk."
    },
    "vacation": {
      "w": "holiday",
      "ar": "أجازة",
      "s": "My holiday is in July."
    }
  },
  "a1d25p1": {
    "vegetable": {
      "w": "food",
      "ar": "أكل",
      "s": "I eat food."
    },
    "video": {
      "w": "film",
      "ar": "فيلم",
      "s": "I watch a film."
    },
    "village": {
      "w": "town",
      "ar": "بلدة",
      "s": "The town is small."
    },
    "visit": {
      "w": "see",
      "ar": "يشوف",
      "s": "I see my friend."
    },
    "visitor": {
      "w": "guest",
      "ar": "ضيف",
      "s": "He is a guest."
    },
    "wait": {
      "w": "stay",
      "ar": "يقعد",
      "s": "Please stay here."
    },
    "waiter": {
      "w": "man",
      "ar": "راجل",
      "s": "The man is kind."
    },
    "wake": {
      "w": "get up",
      "ar": "يقوم",
      "s": "I get up at seven."
    },
    "walk": {
      "w": "go",
      "ar": "يروح",
      "s": "I go to work."
    },
    "wall": {
      "w": "door",
      "ar": "باب",
      "s": "The door is white."
    }
  },
  "a1d25p2": {
    "warm": {
      "w": "hot",
      "ar": "سخن",
      "s": "The tea is hot."
    },
    "wash": {
      "w": "clean",
      "ar": "ينضف",
      "s": "I clean my hands."
    },
    "watch": {
      "w": "see",
      "ar": "يشوف",
      "s": "I see television."
    },
    "water": {
      "w": "drink",
      "ar": "مشروب",
      "s": "I drink a cold drink."
    },
    "way": {
      "w": "road",
      "ar": "طريق",
      "s": "This road is short."
    },
    "wear": {
      "w": "have",
      "ar": "يمسك",
      "s": "I have a coat."
    },
    "weather": {
      "w": "sky",
      "ar": "سما",
      "s": "The sky is nice."
    },
    "website": {
      "w": "page",
      "ar": "صفحة",
      "s": "This page is good."
    },
    "wednesday": {
      "w": "tuesday",
      "ar": "تلات",
      "s": "Tuesday is a work day."
    },
    "week": {
      "w": "month",
      "ar": "شهر",
      "s": "This month is long."
    }
  },
  "a1d25p3": {
    "weekend": {
      "w": "holiday",
      "ar": "أجازة",
      "s": "The holiday is near."
    },
    "welcome": {
      "w": "hello",
      "ar": "أهلا",
      "s": "Hello to my home."
    },
    "west": {
      "w": "left",
      "ar": "شمال",
      "s": "We go left."
    },
    "white": {
      "w": "light",
      "ar": "فاتح",
      "s": "My shirt is light."
    },
    "wife": {
      "w": "woman",
      "ar": "ست",
      "s": "The woman is a doctor."
    },
    "win": {
      "w": "be first",
      "ar": "يبقى الأول",
      "s": "I want to be first."
    },
    "window": {
      "w": "door",
      "ar": "باب",
      "s": "Open the door."
    },
    "wine": {
      "w": "drink",
      "ar": "مشروب",
      "s": "I drink a red drink."
    },
    "winter": {
      "w": "december",
      "ar": "ديسمبر",
      "s": "December is cold."
    },
    "without": {
      "w": "no",
      "ar": "من غير",
      "s": "I go with no bag."
    }
  },
  "a1d26p1": {
    "woman": {
      "w": "lady",
      "ar": "ست",
      "s": "The lady is kind."
    },
    "wonderful": {
      "w": "great",
      "ar": "عظيم",
      "s": "This day is great."
    },
    "word": {
      "w": "sentence",
      "ar": "جملة",
      "s": "I learn a new sentence."
    },
    "work": {
      "w": "job",
      "ar": "شغل",
      "s": "My job is at home."
    },
    "worker": {
      "w": "person",
      "ar": "شخص",
      "s": "He is a good person."
    },
    "world": {
      "w": "earth",
      "ar": "أرض",
      "s": "The earth is big."
    },
    "write": {
      "w": "make",
      "ar": "يعمل",
      "s": "I make a letter."
    },
    "writer": {
      "w": "author",
      "ar": "مؤلف",
      "s": "She is an author."
    },
    "writing": {
      "w": "words",
      "ar": "كلام",
      "s": "Words are good."
    },
    "wrong": {
      "w": "false",
      "ar": "غلط",
      "s": "This answer is false."
    }
  },
  "a1d26p2": {
    "yeah": {
      "w": "yes",
      "ar": "أيوه",
      "s": "Yes, I am fine."
    },
    "year": {
      "w": "time",
      "ar": "وقت",
      "s": "This time is good."
    },
    "yellow": {
      "w": "colour",
      "ar": "لون",
      "s": "My shirt has a colour."
    },
    "young": {
      "w": "not old",
      "ar": "مش كبير",
      "s": "He is not old."
    },
    "yourself": {
      "w": "alone",
      "ar": "لوحدك",
      "s": "Do it alone."
    },
    "near": {
      "w": "close",
      "ar": "قريب",
      "s": "The shop is close."
    },
    "need": {
      "w": "want",
      "ar": "عايز",
      "s": "I want water."
    },
    "next": {
      "w": "after",
      "ar": "بعد",
      "s": "See you the week after."
    },
    "never": {
      "w": "not",
      "ar": "مش",
      "s": "I not smoke."
    },
    "still": {
      "w": "now",
      "ar": "دلوقتي",
      "s": "I now work here."
    }
  },
  "a1d26p3": {
    "sometimes": {
      "w": "not always",
      "ar": "مش دايما",
      "s": "I not always walk to work."
    },
    "today": {
      "w": "this day",
      "ar": "النهاردة",
      "s": "This day is hot."
    },
    "tomorrow": {
      "w": "next day",
      "ar": "اليوم الجاي",
      "s": "The next day is Friday."
    },
    "yesterday": {
      "w": "last day",
      "ar": "اليوم اللي فات",
      "s": "The last day was cold."
    },
    "together": {
      "w": "each other",
      "ar": "مع بعض",
      "s": "We eat with each other."
    },
    "think": {
      "w": "guess",
      "ar": "يخمن",
      "s": "I guess so."
    },
    "tell": {
      "w": "say",
      "ar": "يقول",
      "s": "Say your name."
    },
    "take": {
      "w": "go by",
      "ar": "يروح بـ",
      "s": "I go by bus."
    },
    "put": {
      "w": "place",
      "ar": "يحط",
      "s": "I place the book here."
    },
    "know": {
      "w": "remember",
      "ar": "يفتكر",
      "s": "I remember your name."
    }
  },
  "a1d27p1": {
    "lot": {
      "w": "many",
      "ar": "كتير",
      "s": "I have many books."
    },
    "last": {
      "w": "final",
      "ar": "أخير",
      "s": "This is my final day."
    },
    "first": {
      "w": "start",
      "ar": "بداية",
      "s": "This is my start class."
    },
    "every": {
      "w": "all",
      "ar": "كل",
      "s": "All days are good."
    },
    "more": {
      "w": "extra",
      "ar": "زيادة",
      "s": "I need extra time."
    },
    "most": {
      "w": "the big part",
      "ar": "الجزء الكبير",
      "s": "The big part of people like tea."
    },
    "much": {
      "w": "a lot",
      "ar": "كتير",
      "s": "I do not have a lot of money."
    },
    "many": {
      "w": "a lot of",
      "ar": "كتير",
      "s": "A lot of people are here."
    },
    "must": {
      "w": "have to",
      "ar": "لازم",
      "s": "I have to go now."
    },
    "could": {
      "w": "can",
      "ar": "يقدر",
      "s": "I can help you."
    }
  },
  "a1d27p2": {
    "should": {
      "w": "must",
      "ar": "لازم",
      "s": "You must sleep early."
    },
    "can": {
      "w": "be able",
      "ar": "يعرف",
      "s": "I be able to swim."
    },
    "because": {
      "w": "for",
      "ar": "عشان",
      "s": "I stay for it is cold."
    },
    "before": {
      "w": "early",
      "ar": "بدري",
      "s": "Wash your hands early dinner."
    },
    "after": {
      "w": "later",
      "ar": "بعدين",
      "s": "I walk later lunch."
    },
    "again": {
      "w": "more",
      "ar": "أكتر",
      "s": "Come more tomorrow."
    },
    "always": {
      "w": "every time",
      "ar": "كل مرة",
      "s": "I walk every time."
    },
    "another": {
      "w": "one more",
      "ar": "واحد كمان",
      "s": "Give me one more book."
    },
    "anything": {
      "w": "something",
      "ar": "حاجة",
      "s": "Do you need something?"
    },
    "anyone": {
      "w": "somebody",
      "ar": "حد",
      "s": "Somebody can come."
    }
  },
  "a1d27p3": {
    "any": {
      "w": "some",
      "ar": "أي",
      "s": "I have some time today."
    },
    "some": {
      "w": "a few",
      "ar": "شوية",
      "s": "A few people are here."
    },
    "all": {
      "w": "every",
      "ar": "كل",
      "s": "Every one of my books is new."
    },
    "also": {
      "w": "too",
      "ar": "كمان",
      "s": "I like tea too."
    },
    "too": {
      "w": "also",
      "ar": "كمان",
      "s": "I am also tired."
    },
    "only": {
      "w": "just",
      "ar": "بس",
      "s": "I just have one."
    },
    "just": {
      "w": "only",
      "ar": "بس",
      "s": "I only came home."
    },
    "now": {
      "w": "today",
      "ar": "النهاردة",
      "s": "I go today."
    },
    "then": {
      "w": "after that",
      "ar": "بعد كده",
      "s": "After that I sleep."
    },
    "yes": {
      "w": "yeah",
      "ar": "أيوه",
      "s": "Yeah, I am fine."
    }
  },
  "a1d28p1": {
    "about": {
      "w": "on",
      "ar": "عن",
      "s": "We talk on work."
    },
    "over": {
      "w": "above",
      "ar": "فوق",
      "s": "The plane flies above the city."
    },
    "off": {
      "w": "out",
      "ar": "بره",
      "s": "Take out your coat."
    },
    "up": {
      "w": "high",
      "ar": "عالي",
      "s": "Get high now."
    },
    "under": {
      "w": "below",
      "ar": "تحت",
      "s": "The cat is below the table."
    },
    "out": {
      "w": "outside",
      "ar": "بره",
      "s": "I go outside at eight."
    },
    "on": {
      "w": "over",
      "ar": "فوق",
      "s": "The book is over the table."
    },
    "say": {
      "w": "tell",
      "ar": "يقول",
      "s": "I tell hello."
    },
    "see": {
      "w": "look at",
      "ar": "يبص على",
      "s": "I look at my friend."
    },
    "get": {
      "w": "take",
      "ar": "ياخد",
      "s": "I take a letter."
    }
  },
  "a1d28p2": {
    "come": {
      "w": "go",
      "ar": "يروح",
      "s": "Go here now."
    },
    "like": {
      "w": "love",
      "ar": "يحب",
      "s": "I love tea."
    },
    "make": {
      "w": "do",
      "ar": "يعمل",
      "s": "I do dinner."
    },
    "try": {
      "w": "test",
      "ar": "يختبر",
      "s": "Test this food."
    },
    "use": {
      "w": "take",
      "ar": "ياخد",
      "s": "I take my phone."
    },
    "well": {
      "w": "fine",
      "ar": "كويس",
      "s": "All is fine."
    },
    "why": {
      "w": "for what",
      "ar": "لأي حاجة",
      "s": "For what are you late?"
    },
    "will": {
      "w": "going to",
      "ar": "هيعمل",
      "s": "I am going to come."
    },
    "here": {
      "w": "in this place",
      "ar": "في المكان ده",
      "s": "Sit in this place."
    },
    "there": {
      "w": "in that place",
      "ar": "في المكان ده",
      "s": "Put it in that place."
    }
  },
  "a1d28p3": {
    "very": {
      "w": "really",
      "ar": "فعلا",
      "s": "This is really good."
    },
    "if": {
      "w": "when",
      "ar": "لما",
      "s": "I come when you want."
    },
    "what": {
      "w": "which thing",
      "ar": "أنهي حاجة",
      "s": "Which thing is your name?"
    },
    "when": {
      "w": "what time",
      "ar": "إمتى",
      "s": "What time do you come?"
    },
    "where": {
      "w": "in what place",
      "ar": "فين",
      "s": "In what place is my bag?"
    },
    "which": {
      "w": "what",
      "ar": "إيه",
      "s": "What book is new?"
    },
    "who": {
      "w": "which person",
      "ar": "مين",
      "s": "Which person is this man?"
    },
    "how": {
      "w": "in what way",
      "ar": "إزاي",
      "s": "In what way are you?"
    },
    "down": {
      "w": "low",
      "ar": "تحت",
      "s": "Sit low now."
    },
    "want": {
      "w": "need",
      "ar": "محتاج",
      "s": "I need tea."
    }
  },
  "a2d1p1": {
    "ability": {
      "w": "skill",
      "ar": "مهارة",
      "s": "She has the skill to learn fast."
    },
    "able": {
      "w": "can",
      "ar": "يقدر",
      "s": "I can help you today."
    },
    "abroad": {
      "w": "in another country",
      "ar": "في بلد تاني",
      "s": "My brother studies in another country."
    },
    "accept": {
      "w": "take",
      "ar": "ياخد",
      "s": "I take your help."
    },
    "accident": {
      "w": "crash",
      "ar": "حادثة",
      "s": "The crash was near my house."
    },
    "achieve": {
      "w": "get",
      "ar": "يوصل لـ",
      "s": "I want to get my goal."
    },
    "act": {
      "w": "play",
      "ar": "يمثل",
      "s": "He can play very well."
    },
    "active": {
      "w": "busy",
      "ar": "مشغول",
      "s": "My grandfather is still busy."
    },
    "actually": {
      "w": "really",
      "ar": "فعلا",
      "s": "Really, I like this idea."
    },
    "advantage": {
      "w": "good thing",
      "ar": "حاجة كويسة",
      "s": "One good thing about this job is the money."
    }
  },
  "a2d1p2": {
    "adventure": {
      "w": "trip",
      "ar": "رحلة",
      "s": "Our trip was long and hard."
    },
    "advertise": {
      "w": "show",
      "ar": "يوري",
      "s": "They show the shop on the radio."
    },
    "advertisement": {
      "w": "ad",
      "ar": "إعلان",
      "s": "I saw an ad for a phone."
    },
    "advertising": {
      "w": "marketing",
      "ar": "تسويق",
      "s": "Marketing is a big business."
    },
    "affect": {
      "w": "change",
      "ar": "يغير",
      "s": "The weather can change my day."
    },
    "against": {
      "w": "with",
      "ar": "مع",
      "s": "We played with a strong team."
    },
    "ah": {
      "w": "oh",
      "ar": "آه",
      "s": "Oh, now I understand."
    },
    "airline": {
      "w": "plane company",
      "ar": "شركة طيران",
      "s": "The plane company lost my bag."
    },
    "alive": {
      "w": "living",
      "ar": "حي",
      "s": "My cat is still living."
    },
    "allow": {
      "w": "let",
      "ar": "يخلي",
      "s": "My father does not let me go alone."
    }
  },
  "a2d1p3": {
    "almost": {
      "w": "nearly",
      "ar": "تقريبا",
      "s": "I nearly missed the bus."
    },
    "alone": {
      "w": "by myself",
      "ar": "لوحدي",
      "s": "I do not like to be by myself."
    },
    "along": {
      "w": "down",
      "ar": "على طول",
      "s": "Walk down this street."
    },
    "already": {
      "w": "before now",
      "ar": "قبل كده",
      "s": "I have eaten before now."
    },
    "alternative": {
      "w": "other",
      "ar": "تاني",
      "s": "This is another plan."
    },
    "although": {
      "w": "even if",
      "ar": "حتى لو",
      "s": "Even if it is cold, I go out."
    },
    "among": {
      "w": "between",
      "ar": "بين",
      "s": "She is the best between us."
    },
    "amount": {
      "w": "number",
      "ar": "عدد",
      "s": "The number is small."
    },
    "ancient": {
      "w": "very old",
      "ar": "قديم جدا",
      "s": "This is a very old city."
    },
    "ankle": {
      "w": "foot",
      "ar": "قدم",
      "s": "My foot hurts today."
    }
  },
  "a2d2p1": {
    "anybody": {
      "w": "anyone",
      "ar": "أي حد",
      "s": "Anyone can come with us."
    },
    "anyway": {
      "w": "still",
      "ar": "برضه",
      "s": "Still, I am fine."
    },
    "anywhere": {
      "w": "place",
      "ar": "مكان",
      "s": "I cannot find my phone in any place."
    },
    "app": {
      "w": "programme",
      "ar": "برنامج",
      "s": "This programme is useful."
    },
    "appear": {
      "w": "come",
      "ar": "يجي",
      "s": "The sun will come soon."
    },
    "appearance": {
      "w": "look",
      "ar": "شكل",
      "s": "Her look is nice."
    },
    "apply": {
      "w": "ask for",
      "ar": "يطلب",
      "s": "I ask for a new job."
    },
    "architect": {
      "w": "builder",
      "ar": "بنّاء",
      "s": "He is a builder of houses."
    },
    "architecture": {
      "w": "building design",
      "ar": "تصميم مباني",
      "s": "I study building design."
    },
    "argue": {
      "w": "fight",
      "ar": "يتخانق",
      "s": "They fight about money."
    }
  },
  "a2d2p2": {
    "argument": {
      "w": "fight",
      "ar": "خناقة",
      "s": "We had a long fight with words."
    },
    "army": {
      "w": "soldiers",
      "ar": "جنود",
      "s": "My uncle is with the soldiers."
    },
    "arrange": {
      "w": "order",
      "ar": "يرتب",
      "s": "I order the chairs."
    },
    "arrangement": {
      "w": "plan",
      "ar": "خطة",
      "s": "This plan is good."
    },
    "asleep": {
      "w": "sleeping",
      "ar": "نايم",
      "s": "The baby is sleeping."
    },
    "assistant": {
      "w": "helper",
      "ar": "مساعد",
      "s": "She is my helper."
    },
    "athlete": {
      "w": "player",
      "ar": "لاعب",
      "s": "He is a famous player."
    },
    "attack": {
      "w": "hit",
      "ar": "يضرب",
      "s": "The dog did not hit me."
    },
    "attend": {
      "w": "go to",
      "ar": "يروح",
      "s": "I go to a big meeting."
    },
    "attention": {
      "w": "care",
      "ar": "اهتمام",
      "s": "Please give care."
    }
  },
  "a2d2p3": {
    "attractive": {
      "w": "nice",
      "ar": "حلو",
      "s": "This garden is very nice."
    },
    "audience": {
      "w": "people",
      "ar": "ناس",
      "s": "The people were many."
    },
    "audio": {
      "w": "sound",
      "ar": "صوت",
      "s": "The sound is not clear."
    },
    "author": {
      "w": "writer",
      "ar": "كاتب",
      "s": "He is a famous writer."
    },
    "available": {
      "w": "free",
      "ar": "فاضي",
      "s": "Is this room free?"
    },
    "average": {
      "w": "normal",
      "ar": "عادي",
      "s": "The normal price is low."
    },
    "avoid": {
      "w": "stay away from",
      "ar": "يبعد عن",
      "s": "I stay away from the busy road."
    },
    "award": {
      "w": "prize",
      "ar": "جايزة",
      "s": "She won a prize."
    },
    "awful": {
      "w": "very bad",
      "ar": "وحش جدا",
      "s": "The food was very bad."
    },
    "background": {
      "w": "back",
      "ar": "ورا",
      "s": "I like this back picture."
    }
  },
  "a2d3p1": {
    "badly": {
      "w": "not well",
      "ar": "مش كويس",
      "s": "He played not well today."
    },
    "baseball": {
      "w": "sport",
      "ar": "رياضة",
      "s": "I watch a sport in summer."
    },
    "based": {
      "w": "from",
      "ar": "من",
      "s": "This film is from a true story."
    },
    "basketball": {
      "w": "sport",
      "ar": "رياضة",
      "s": "We play a sport after school."
    },
    "bean": {
      "w": "vegetable",
      "ar": "خضار",
      "s": "I eat vegetable soup."
    },
    "bear": {
      "w": "animal",
      "ar": "حيوان",
      "s": "An animal lives in the forest."
    },
    "beef": {
      "w": "meat",
      "ar": "لحمة",
      "s": "I do not eat meat."
    },
    "behave": {
      "w": "act",
      "ar": "يتصرف",
      "s": "The children act well."
    },
    "behaviour": {
      "w": "way",
      "ar": "طريقة",
      "s": "My way was wrong."
    },
    "belong": {
      "w": "be mine",
      "ar": "يكون بتاعي",
      "s": "This book will be mine."
    }
  },
  "a2d3p2": {
    "belt": {
      "w": "strap",
      "ar": "حزام",
      "s": "My strap is black."
    },
    "benefit": {
      "w": "good",
      "ar": "حاجة كويسة",
      "s": "This job has a good thing."
    },
    "billion": {
      "w": "a thousand million",
      "ar": "ألف مليون",
      "s": "The company makes a thousand million dollars."
    },
    "bin": {
      "w": "basket",
      "ar": "سلة",
      "s": "Put the paper in the basket."
    },
    "biology": {
      "w": "science",
      "ar": "علم",
      "s": "I study science at school."
    },
    "birth": {
      "w": "born",
      "ar": "اتولد",
      "s": "Her born was in June."
    },
    "biscuit": {
      "w": "cookie",
      "ar": "بسكوت",
      "s": "I eat one cookie with tea."
    },
    "bit": {
      "w": "little",
      "ar": "شوية",
      "s": "I am a little tired."
    },
    "blood": {
      "w": "red water",
      "ar": "دم",
      "s": "My red water is red."
    },
    "blow": {
      "w": "move",
      "ar": "يحرك",
      "s": "The wind will move today."
    }
  },
  "a2d3p3": {
    "board": {
      "w": "screen",
      "ar": "شاشة",
      "s": "Look at the screen, please."
    },
    "boil": {
      "w": "heat",
      "ar": "يسخن",
      "s": "Heat the water for tea."
    },
    "bone": {
      "w": "hard part",
      "ar": "جزء ناشف",
      "s": "My hard part is strong."
    },
    "borrow": {
      "w": "take",
      "ar": "ياخد",
      "s": "Can I take your pen?"
    },
    "boss": {
      "w": "manager",
      "ar": "مدير",
      "s": "My manager is kind."
    },
    "bottom": {
      "w": "low part",
      "ar": "الجزء الواطي",
      "s": "Write your name at the low part."
    },
    "bowl": {
      "w": "dish",
      "ar": "طبق",
      "s": "This dish is clean."
    },
    "brain": {
      "w": "head",
      "ar": "راس",
      "s": "The head is a big part of the body."
    },
    "bridge": {
      "w": "road over water",
      "ar": "طريق فوق المية",
      "s": "We walk on the road over water."
    },
    "bright": {
      "w": "strong light",
      "ar": "نور قوي",
      "s": "The sun has strong light today."
    }
  },
  "a2d4p1": {
    "brilliant": {
      "w": "great",
      "ar": "عظيم",
      "s": "The idea is great."
    },
    "broken": {
      "w": "not working",
      "ar": "مش شغال",
      "s": "My phone is not working."
    },
    "brush": {
      "w": "clean",
      "ar": "ينضف",
      "s": "I clean my teeth."
    },
    "burn": {
      "w": "cook",
      "ar": "يطبخ",
      "s": "Do not cook the food."
    },
    "businessman": {
      "w": "owner",
      "ar": "صاحب",
      "s": "He is a rich owner of a company."
    },
    "button": {
      "w": "switch",
      "ar": "زرار",
      "s": "Press this switch."
    },
    "camp": {
      "w": "sleep outside",
      "ar": "ينام بره",
      "s": "We sleep outside near the sea."
    },
    "camping": {
      "w": "sleeping outside",
      "ar": "نوم بره",
      "s": "Sleeping outside is fun."
    },
    "care": {
      "w": "think about",
      "ar": "يفكر في",
      "s": "I think about my family."
    },
    "careful": {
      "w": "safe",
      "ar": "حريص",
      "s": "Be safe with the hot water."
    }
  },
  "a2d4p2": {
    "carefully": {
      "w": "slowly",
      "ar": "بالراحة",
      "s": "Please drive slowly."
    },
    "carpet": {
      "w": "rug",
      "ar": "سجادة",
      "s": "The rug is new."
    },
    "cartoon": {
      "w": "film for children",
      "ar": "فيلم أطفال",
      "s": "My son watches a film for children."
    },
    "case": {
      "w": "bag",
      "ar": "شنطة",
      "s": "This bag is heavy."
    },
    "cash": {
      "w": "money",
      "ar": "فلوس",
      "s": "I pay in money."
    },
    "castle": {
      "w": "old house",
      "ar": "بيت قديم",
      "s": "The old house is big."
    },
    "catch": {
      "w": "get",
      "ar": "يجيب",
      "s": "Get the ball."
    },
    "cause": {
      "w": "make",
      "ar": "يعمل",
      "s": "The rain can make problems."
    },
    "celebrate": {
      "w": "have a party",
      "ar": "يعمل حفلة",
      "s": "We have a party today."
    },
    "celebrity": {
      "w": "famous person",
      "ar": "شخص مشهور",
      "s": "She is a famous person."
    }
  },
  "a2d4p3": {
    "certain": {
      "w": "sure",
      "ar": "متأكد",
      "s": "I am sure about this."
    },
    "certainly": {
      "w": "sure",
      "ar": "أكيد",
      "s": "Sure, I can help."
    },
    "chance": {
      "w": "opportunity",
      "ar": "فرصة",
      "s": "This is a good opportunity."
    },
    "character": {
      "w": "person",
      "ar": "شخص",
      "s": "He is a strong person."
    },
    "charity": {
      "w": "help group",
      "ar": "جمعية مساعدة",
      "s": "I give money to a help group."
    },
    "chat": {
      "w": "talk",
      "ar": "يتكلم",
      "s": "We talk every night."
    },
    "chef": {
      "w": "cook",
      "ar": "طباخ",
      "s": "The cook is very good."
    },
    "chemistry": {
      "w": "science",
      "ar": "علم",
      "s": "I study a science."
    },
    "chip": {
      "w": "snack",
      "ar": "سناك",
      "s": "I eat one snack."
    },
    "choice": {
      "w": "pick",
      "ar": "اختيار",
      "s": "Make your pick now."
    }
  },
  "a2d5p1": {
    "church": {
      "w": "place of prayer",
      "ar": "مكان صلاة",
      "s": "The place of prayer is near my house."
    },
    "cigarette": {
      "w": "smoke",
      "ar": "سيجارة",
      "s": "He smokes one outside."
    },
    "circle": {
      "w": "round shape",
      "ar": "شكل مدور",
      "s": "Draw a round shape here."
    },
    "classical": {
      "w": "old music",
      "ar": "مزيكا قديمة",
      "s": "I like old music."
    },
    "clear": {
      "w": "easy to see",
      "ar": "ساهل تشوفه",
      "s": "The water is easy to see through."
    },
    "clearly": {
      "w": "well",
      "ar": "كويس",
      "s": "He understands well."
    },
    "clever": {
      "w": "smart",
      "ar": "ذكي",
      "s": "She is a smart girl."
    },
    "climate": {
      "w": "weather",
      "ar": "جو",
      "s": "The weather is changing."
    },
    "closed": {
      "w": "shut",
      "ar": "مقفول",
      "s": "The shop is shut today."
    },
    "clothing": {
      "w": "clothes",
      "ar": "هدوم",
      "s": "Winter clothes are warm."
    }
  },
  "a2d5p2": {
    "cloud": {
      "w": "white",
      "ar": "أبيض",
      "s": "There is one white thing in the sky."
    },
    "coach": {
      "w": "trainer",
      "ar": "مدرب",
      "s": "My trainer is very kind."
    },
    "coast": {
      "w": "sea side",
      "ar": "جنب البحر",
      "s": "We live by the sea side."
    },
    "code": {
      "w": "number",
      "ar": "أرقام",
      "s": "I forgot my phone numbers."
    },
    "colleague": {
      "w": "work friend",
      "ar": "صاحب شغل",
      "s": "My work friend is helpful."
    },
    "collect": {
      "w": "gather",
      "ar": "يجمع",
      "s": "I gather old books."
    },
    "column": {
      "w": "line",
      "ar": "سطر",
      "s": "Read this line."
    },
    "comedy": {
      "w": "funny films",
      "ar": "أفلام مضحكة",
      "s": "I like funny films."
    },
    "comfortable": {
      "w": "nice to sit in",
      "ar": "حلو تقعد فيه",
      "s": "This chair is nice to sit in."
    },
    "comment": {
      "w": "words",
      "ar": "كلام",
      "s": "I read your words."
    }
  },
  "a2d5p3": {
    "communicate": {
      "w": "talk",
      "ar": "يتكلم",
      "s": "We talk every day."
    },
    "community": {
      "w": "people together",
      "ar": "ناس مع بعض",
      "s": "Our people together are small."
    },
    "compete": {
      "w": "play against",
      "ar": "يلعب ضد",
      "s": "We play against others in a match."
    },
    "competition": {
      "w": "match",
      "ar": "ماتش",
      "s": "The match is hard."
    },
    "complain": {
      "w": "say",
      "ar": "يقول",
      "s": "Do not say the food is bad."
    },
    "completely": {
      "w": "fully",
      "ar": "خالص",
      "s": "I fully agree."
    },
    "condition": {
      "w": "state",
      "ar": "حالة",
      "s": "My state is good."
    },
    "conference": {
      "w": "big meeting",
      "ar": "اجتماع كبير",
      "s": "The big meeting is in Cairo."
    },
    "connect": {
      "w": "join",
      "ar": "يوصل",
      "s": "Join your phone."
    },
    "connected": {
      "w": "joined",
      "ar": "متوصل",
      "s": "I am joined now."
    }
  },
  "a2d6p1": {
    "consider": {
      "w": "think about",
      "ar": "يفكر في",
      "s": "Please think about my idea."
    },
    "contain": {
      "w": "have",
      "ar": "فيه",
      "s": "This box can have tea."
    },
    "context": {
      "w": "the words around",
      "ar": "الكلام اللي حواليه",
      "s": "Read the word with the words around it."
    },
    "continent": {
      "w": "big land",
      "ar": "أرض كبيرة",
      "s": "Africa is a big land."
    },
    "continue": {
      "w": "go on",
      "ar": "يكمل",
      "s": "Go on your work."
    },
    "control": {
      "w": "drive",
      "ar": "يسوق",
      "s": "I drive the car."
    },
    "cooker": {
      "w": "stove",
      "ar": "بوتاجاز",
      "s": "The stove is new."
    },
    "copy": {
      "w": "second",
      "ar": "تاني",
      "s": "Make a second page."
    },
    "corner": {
      "w": "end of the street",
      "ar": "آخر الشارع",
      "s": "The shop is at the end of the street."
    },
    "correctly": {
      "w": "right",
      "ar": "صح",
      "s": "Answer right."
    }
  },
  "a2d6p2": {
    "count": {
      "w": "number",
      "ar": "يعد",
      "s": "Number the books."
    },
    "couple": {
      "w": "two",
      "ar": "اتنين",
      "s": "I have two pens."
    },
    "cover": {
      "w": "put",
      "ar": "يحط",
      "s": "Put a plate over the food."
    },
    "crazy": {
      "w": "not normal",
      "ar": "مش عادي",
      "s": "This idea is not normal."
    },
    "creative": {
      "w": "ideas",
      "ar": "أفكار",
      "s": "She has many ideas."
    },
    "credit": {
      "w": "card money",
      "ar": "فلوس كارت",
      "s": "I pay with my card money."
    },
    "crime": {
      "w": "bad act",
      "ar": "فعل وحش",
      "s": "A bad act is a big problem."
    },
    "criminal": {
      "w": "bad person",
      "ar": "شخص وحش",
      "s": "The police caught the bad person."
    },
    "cross": {
      "w": "go over",
      "ar": "يعدي",
      "s": "Go over the street here."
    },
    "crowd": {
      "w": "many people",
      "ar": "ناس كتير",
      "s": "The many people are big."
    }
  },
  "a2d6p3": {
    "crowded": {
      "w": "full of people",
      "ar": "مليان ناس",
      "s": "The market is full of people today."
    },
    "cry": {
      "w": "sad sound",
      "ar": "صوت زعل",
      "s": "The baby will make a sad sound."
    },
    "cupboard": {
      "w": "shelf",
      "ar": "رف",
      "s": "Put the cups in the shelf."
    },
    "curly": {
      "w": "not straight",
      "ar": "مش مفرود",
      "s": "Her hair is not straight."
    },
    "cycle": {
      "w": "ride a bike",
      "ar": "يركب عجلة",
      "s": "I ride a bike to work."
    },
    "daily": {
      "w": "every day",
      "ar": "كل يوم",
      "s": "My every day work is easy."
    },
    "danger": {
      "w": "bad risk",
      "ar": "خطر",
      "s": "The bad risk is small."
    },
    "data": {
      "w": "information",
      "ar": "معلومات",
      "s": "The information is clear."
    },
    "dead": {
      "w": "not alive",
      "ar": "مش عايش",
      "s": "The plant is not alive."
    },
    "deal": {
      "w": "agreement",
      "ar": "اتفاق",
      "s": "We made a good agreement."
    }
  },
  "a2d7p1": {
    "death": {
      "w": "end of life",
      "ar": "آخر الحياة",
      "s": "His end of life was very sad."
    },
    "decision": {
      "w": "choice",
      "ar": "اختيار",
      "s": "This is a hard choice."
    },
    "deep": {
      "w": "far down",
      "ar": "تحت خالص",
      "s": "The water is far down."
    },
    "definitely": {
      "w": "sure",
      "ar": "أكيد",
      "s": "I will sure come."
    },
    "degree": {
      "w": "certificate",
      "ar": "شهادة",
      "s": "My certificate is in English."
    },
    "dentist": {
      "w": "tooth doctor",
      "ar": "دكتور سنان",
      "s": "I go to the tooth doctor today."
    },
    "department": {
      "w": "section",
      "ar": "قسم",
      "s": "This section is new."
    },
    "depend": {
      "w": "need",
      "ar": "محتاج",
      "s": "I need my family."
    },
    "desert": {
      "w": "dry land",
      "ar": "أرض ناشفة",
      "s": "The dry land is hot."
    },
    "designer": {
      "w": "makes",
      "ar": "يعمل",
      "s": "She makes the look of clothes."
    }
  },
  "a2d7p2": {
    "dessert": {
      "w": "sweet food",
      "ar": "أكل حلو",
      "s": "I eat sweet food after dinner."
    },
    "destroy": {
      "w": "break",
      "ar": "يكسر",
      "s": "The fire can break the house."
    },
    "detective": {
      "w": "police man",
      "ar": "راجل بوليس",
      "s": "He reads police man stories."
    },
    "develop": {
      "w": "better",
      "ar": "أحسن",
      "s": "I want my English to be better."
    },
    "device": {
      "w": "machine",
      "ar": "جهاز",
      "s": "My phone is a useful machine."
    },
    "diary": {
      "w": "book of days",
      "ar": "كتاب أيام",
      "s": "I write in my book of days."
    },
    "differently": {
      "w": "in another way",
      "ar": "بطريقة تانية",
      "s": "I think in another way now."
    },
    "digital": {
      "w": "electronic",
      "ar": "إلكتروني",
      "s": "This is an electronic camera."
    },
    "direct": {
      "w": "straight",
      "ar": "مباشر",
      "s": "Ask the straight question."
    },
    "direction": {
      "w": "way",
      "ar": "اتجاه",
      "s": "Which way is the sea?"
    }
  },
  "a2d7p3": {
    "director": {
      "w": "manager",
      "ar": "مدير",
      "s": "The manager is a kind man."
    },
    "disagree": {
      "w": "not agree",
      "ar": "مش متفق",
      "s": "I not agree with you."
    },
    "disappear": {
      "w": "go away",
      "ar": "يمشي",
      "s": "The sun will go away soon."
    },
    "disaster": {
      "w": "very bad event",
      "ar": "حدث وحش",
      "s": "The storm was a very bad event."
    },
    "discover": {
      "w": "find",
      "ar": "يلاقي",
      "s": "I find new words every day."
    },
    "discovery": {
      "w": "new finding",
      "ar": "حاجة جديدة",
      "s": "This new finding is important."
    },
    "discussion": {
      "w": "talk",
      "ar": "كلام",
      "s": "We had a long talk."
    },
    "disease": {
      "w": "illness",
      "ar": "مرض",
      "s": "This illness is dangerous."
    },
    "distance": {
      "w": "space",
      "ar": "مسافة",
      "s": "The space is short."
    },
    "divorced": {
      "w": "not married now",
      "ar": "مش متجوز دلوقتي",
      "s": "My neighbour is not married now."
    }
  },
  "a2d8p1": {
    "document": {
      "w": "paper",
      "ar": "ورق",
      "s": "Sign this paper, please."
    },
    "double": {
      "w": "two",
      "ar": "اتنين",
      "s": "I want a room with two beds."
    },
    "download": {
      "w": "get",
      "ar": "يجيب",
      "s": "Get the app now."
    },
    "drama": {
      "w": "serious series",
      "ar": "مسلسل جدي",
      "s": "I watch a serious series."
    },
    "drawing": {
      "w": "picture",
      "ar": "صورة",
      "s": "Her picture is beautiful."
    },
    "dream": {
      "w": "sleep",
      "ar": "نوم",
      "s": "I had a strange thing in my sleep."
    },
    "driving": {
      "w": "using a car",
      "ar": "سواقة",
      "s": "Using a car is easy for me."
    },
    "drop": {
      "w": "fall",
      "ar": "يقع",
      "s": "Do not let the glass fall."
    },
    "drug": {
      "w": "medicine",
      "ar": "دوا",
      "s": "This medicine is new."
    },
    "dry": {
      "w": "not wet",
      "ar": "مش مبلول",
      "s": "My shirt is not wet."
    }
  },
  "a2d8p2": {
    "earn": {
      "w": "get money",
      "ar": "يجيب فلوس",
      "s": "I get money every month."
    },
    "earth": {
      "w": "the world",
      "ar": "العالم",
      "s": "The world is round."
    },
    "easily": {
      "w": "with no problem",
      "ar": "من غير مشكلة",
      "s": "I can do it with no problem."
    },
    "education": {
      "w": "learning",
      "ar": "تعلم",
      "s": "Learning is important."
    },
    "effect": {
      "w": "change",
      "ar": "تغيير",
      "s": "The change was big."
    },
    "either": {
      "w": "one of two",
      "ar": "واحد من اتنين",
      "s": "One of two: tea or coffee."
    },
    "electric": {
      "w": "power",
      "ar": "كهربا",
      "s": "I use a car with power."
    },
    "electrical": {
      "w": "power",
      "ar": "كهربا",
      "s": "The power work is hard."
    },
    "electricity": {
      "w": "power",
      "ar": "كهربا",
      "s": "We need power."
    },
    "electronic": {
      "w": "digital",
      "ar": "ديجيتال",
      "s": "I buy a digital watch."
    }
  },
  "a2d8p3": {
    "employ": {
      "w": "work",
      "ar": "شغل",
      "s": "The company gives work to many people."
    },
    "employee": {
      "w": "worker",
      "ar": "عامل",
      "s": "He is a good worker."
    },
    "employer": {
      "w": "boss",
      "ar": "مدير",
      "s": "My boss is fair."
    },
    "empty": {
      "w": "nothing",
      "ar": "ولا حاجة",
      "s": "The bottle has nothing in it."
    },
    "ending": {
      "w": "last part",
      "ar": "آخر جزء",
      "s": "I like the last part."
    },
    "energy": {
      "w": "power",
      "ar": "قوة",
      "s": "I need more power."
    },
    "engine": {
      "w": "machine",
      "ar": "ماكينة",
      "s": "The machine is new."
    },
    "engineer": {
      "w": "builds",
      "ar": "يبني",
      "s": "She builds machines."
    },
    "enormous": {
      "w": "very big",
      "ar": "كبير جدا",
      "s": "The building is very big."
    },
    "enter": {
      "w": "go in",
      "ar": "يدخل",
      "s": "Go in the room, please."
    }
  },
  "a2d9p1": {
    "environment": {
      "w": "the world around us",
      "ar": "العالم حوالينا",
      "s": "We must protect the world around us."
    },
    "equipment": {
      "w": "tools",
      "ar": "أدوات",
      "s": "The tools are expensive."
    },
    "error": {
      "w": "mistake",
      "ar": "غلط",
      "s": "There is a mistake in my answer."
    },
    "especially": {
      "w": "more than others",
      "ar": "أكتر من غيرهم",
      "s": "I like fruit, more than others mangoes."
    },
    "essay": {
      "w": "piece of writing",
      "ar": "كتابة",
      "s": "I write a piece of writing."
    },
    "everyday": {
      "w": "normal",
      "ar": "عادي",
      "s": "This is my normal work."
    },
    "everywhere": {
      "w": "in all places",
      "ar": "في كل حتة",
      "s": "I see phones in all places."
    },
    "evidence": {
      "w": "proof",
      "ar": "دليل",
      "s": "The proof is clear."
    },
    "exact": {
      "w": "right",
      "ar": "مظبوط",
      "s": "Give me the right time."
    },
    "exactly": {
      "w": "just",
      "ar": "بالظبط",
      "s": "That is just right."
    }
  },
  "a2d9p2": {
    "excellent": {
      "w": "very good",
      "ar": "كويس جدا",
      "s": "Your work is very good."
    },
    "except": {
      "w": "but not",
      "ar": "بس مش",
      "s": "Everyone came but not Ali."
    },
    "exist": {
      "w": "real",
      "ar": "حقيقي",
      "s": "These animals are not real now."
    },
    "expect": {
      "w": "think",
      "ar": "يفكر",
      "s": "I think you will come at eight."
    },
    "experience": {
      "w": "practice",
      "ar": "ممارسة",
      "s": "I have good practice."
    },
    "experiment": {
      "w": "test",
      "ar": "اختبار",
      "s": "We do a test today."
    },
    "expert": {
      "w": "good",
      "ar": "شاطر",
      "s": "He is very good in his job."
    },
    "explanation": {
      "w": "words",
      "ar": "كلام",
      "s": "Your words are clear."
    },
    "express": {
      "w": "say",
      "ar": "يقول",
      "s": "I say my ideas."
    },
    "expression": {
      "w": "look",
      "ar": "شكل",
      "s": "His face look is kind."
    }
  },
  "a2d9p3": {
    "extreme": {
      "w": "very big",
      "ar": "كبير جدا",
      "s": "The weather is very big today."
    },
    "extremely": {
      "w": "very",
      "ar": "جدا",
      "s": "It is very hot."
    },
    "factor": {
      "w": "one reason",
      "ar": "سبب",
      "s": "Money is one reason."
    },
    "factory": {
      "w": "building with machines",
      "ar": "مبنى فيه ماكينات",
      "s": "My father works in a building with machines."
    },
    "fail": {
      "w": "not win",
      "ar": "مش يكسب",
      "s": "I not win sometimes."
    },
    "fair": {
      "w": "right",
      "ar": "صح",
      "s": "The game is right."
    },
    "fan": {
      "w": "support",
      "ar": "يشجع",
      "s": "I support football a lot."
    },
    "farming": {
      "w": "working the land",
      "ar": "شغل الأرض",
      "s": "Working the land is hard work."
    },
    "fashion": {
      "w": "clothes style",
      "ar": "ستايل هدوم",
      "s": "Clothes style changes every year."
    },
    "fear": {
      "w": "afraid",
      "ar": "خايف",
      "s": "I am not afraid."
    }
  },
  "a2d10p1": {
    "feature": {
      "w": "part",
      "ar": "جزء",
      "s": "This phone has a new part."
    },
    "feed": {
      "w": "give food",
      "ar": "يدي أكل",
      "s": "I give food to my cat every morning."
    },
    "female": {
      "w": "woman",
      "ar": "ست",
      "s": "She is a woman doctor."
    },
    "fiction": {
      "w": "stories",
      "ar": "حكايات",
      "s": "I read stories books."
    },
    "field": {
      "w": "land",
      "ar": "أرض",
      "s": "The land is green."
    },
    "fight": {
      "w": "hit",
      "ar": "يضرب",
      "s": "Do not hit your brother."
    },
    "figure": {
      "w": "number",
      "ar": "رقم",
      "s": "The number is small."
    },
    "finally": {
      "w": "at last",
      "ar": "أخيرا",
      "s": "At last I finished my work."
    },
    "finger": {
      "w": "hand",
      "ar": "إيد",
      "s": "My hand hurts."
    },
    "firstly": {
      "w": "first",
      "ar": "أول حاجة",
      "s": "First, read the question."
    }
  },
  "a2d10p2": {
    "fishing": {
      "w": "sport",
      "ar": "رياضة",
      "s": "It is a quiet sport."
    },
    "fit": {
      "w": "my size",
      "ar": "مقاسي",
      "s": "These shoes are my size."
    },
    "fix": {
      "w": "repair",
      "ar": "يصلح",
      "s": "Can you repair my phone?"
    },
    "flu": {
      "w": "illness",
      "ar": "مرض",
      "s": "I had an illness last week."
    },
    "flying": {
      "w": "travel by plane",
      "ar": "سفر بالطيارة",
      "s": "Travel by plane is fast."
    },
    "focus": {
      "w": "look",
      "ar": "يبص",
      "s": "Look at your work."
    },
    "following": {
      "w": "next",
      "ar": "اللي بعده",
      "s": "Read the next page."
    },
    "foreign": {
      "w": "from another country",
      "ar": "من بلد تاني",
      "s": "He is a student from another country."
    },
    "forest": {
      "w": "trees",
      "ar": "شجر",
      "s": "The trees are dark."
    },
    "fork": {
      "w": "tool",
      "ar": "أداة",
      "s": "I eat with a tool."
    }
  },
  "a2d10p3": {
    "formal": {
      "w": "not friendly",
      "ar": "مش ودود",
      "s": "This letter is not friendly."
    },
    "fortunately": {
      "w": "luckily",
      "ar": "لحسن الحظ",
      "s": "Luckily, I found my key."
    },
    "forward": {
      "w": "ahead",
      "ar": "لقدام",
      "s": "Go ahead."
    },
    "fresh": {
      "w": "new",
      "ar": "جديد",
      "s": "The bread is new."
    },
    "fridge": {
      "w": "cold box",
      "ar": "صندوق ساقع",
      "s": "The milk is in the cold box."
    },
    "frog": {
      "w": "animal",
      "ar": "حيوان",
      "s": "An animal is in the garden."
    },
    "furniture": {
      "w": "tables and chairs",
      "ar": "ترابيزات وكراسي",
      "s": "We buy new tables and chairs."
    },
    "further": {
      "w": "more",
      "ar": "أكتر",
      "s": "I need more help."
    },
    "gallery": {
      "w": "art place",
      "ar": "مكان فن",
      "s": "The art place is open."
    },
    "gap": {
      "w": "hole",
      "ar": "خرم",
      "s": "There is a hole in the wall."
    }
  },
  "a2d11p1": {
    "gas": {
      "w": "petrol",
      "ar": "بنزين",
      "s": "The car needs petrol."
    },
    "gate": {
      "w": "door",
      "ar": "باب",
      "s": "Close the door, please."
    },
    "general": {
      "w": "big",
      "ar": "كبير",
      "s": "This is a big rule."
    },
    "gift": {
      "w": "present",
      "ar": "هدية",
      "s": "I buy a present for my mother."
    },
    "goal": {
      "w": "aim",
      "ar": "هدف",
      "s": "My aim is to learn English."
    },
    "god": {
      "w": "prays",
      "ar": "يصلي",
      "s": "He prays every day."
    },
    "gold": {
      "w": "yellow metal",
      "ar": "معدن أصفر",
      "s": "This ring is yellow metal."
    },
    "golf": {
      "w": "sport",
      "ar": "رياضة",
      "s": "He plays a sport on Sunday."
    },
    "government": {
      "w": "state",
      "ar": "دولة",
      "s": "The state made a new law."
    },
    "grass": {
      "w": "plants",
      "ar": "نبات",
      "s": "The plants are green."
    }
  },
  "a2d11p2": {
    "greet": {
      "w": "say hello to",
      "ar": "يسلم على",
      "s": "I say hello to my neighbour every day."
    },
    "ground": {
      "w": "floor",
      "ar": "أرض",
      "s": "The floor is wet."
    },
    "guest": {
      "w": "visitor",
      "ar": "زائر",
      "s": "The visitor is here."
    },
    "guide": {
      "w": "helper",
      "ar": "مساعد",
      "s": "He is our helper."
    },
    "gun": {
      "w": "weapon",
      "ar": "سلاح",
      "s": "The police officer has a weapon."
    },
    "guy": {
      "w": "man",
      "ar": "راجل",
      "s": "This man is my friend."
    },
    "habit": {
      "w": "routine",
      "ar": "روتين",
      "s": "Reading is a good routine."
    },
    "hall": {
      "w": "room",
      "ar": "أوضة",
      "s": "The room is big."
    },
    "happily": {
      "w": "with a smile",
      "ar": "بابتسامة",
      "s": "She sings with a smile."
    },
    "headache": {
      "w": "head pain",
      "ar": "وجع راس",
      "s": "I have a head pain today."
    }
  },
  "a2d11p3": {
    "heart": {
      "w": "chest",
      "ar": "صدر",
      "s": "My chest is strong."
    },
    "heat": {
      "w": "hot",
      "ar": "حر",
      "s": "It is very hot today."
    },
    "heavy": {
      "w": "not light",
      "ar": "مش خفيف",
      "s": "This box is not light."
    },
    "height": {
      "w": "size",
      "ar": "مقاس",
      "s": "His size is 180 cm."
    },
    "helpful": {
      "w": "kind",
      "ar": "طيب",
      "s": "You are very kind."
    },
    "hero": {
      "w": "brave man",
      "ar": "راجل شجاع",
      "s": "He is a brave man."
    },
    "hers": {
      "w": "her book",
      "ar": "كتابها",
      "s": "This book is her book."
    },
    "herself": {
      "w": "alone",
      "ar": "لوحدها",
      "s": "She did it alone."
    },
    "hide": {
      "w": "keep",
      "ar": "يحتفظ",
      "s": "I keep my money."
    },
    "hike": {
      "w": "walk",
      "ar": "يمشي",
      "s": "We walk in the mountains."
    }
  },
  "a2d12p1": {
    "hill": {
      "w": "small mountain",
      "ar": "جبل صغير",
      "s": "The house is on a small mountain."
    },
    "himself": {
      "w": "alone",
      "ar": "لوحده",
      "s": "He did it alone."
    },
    "hit": {
      "w": "touch",
      "ar": "يلمس",
      "s": "Do not touch the door hard."
    },
    "hockey": {
      "w": "sport",
      "ar": "رياضة",
      "s": "I play a sport in winter."
    },
    "hold": {
      "w": "take",
      "ar": "ياخد",
      "s": "Take my hand."
    },
    "hole": {
      "w": "gap",
      "ar": "فتحة",
      "s": "There is a gap in my shirt."
    },
    "huge": {
      "w": "very big",
      "ar": "كبير جدا",
      "s": "The building is very big."
    },
    "human": {
      "w": "person",
      "ar": "شخص",
      "s": "A person can think."
    },
    "hurt": {
      "w": "pain",
      "ar": "وجع",
      "s": "My leg gives pain."
    },
    "ideal": {
      "w": "perfect",
      "ar": "مثالي",
      "s": "This is a perfect place."
    }
  },
  "a2d12p2": {
    "identify": {
      "w": "know",
      "ar": "يعرف",
      "s": "I know the word."
    },
    "ill": {
      "w": "sick",
      "ar": "عيان",
      "s": "My brother is sick today."
    },
    "illness": {
      "w": "disease",
      "ar": "مرض",
      "s": "His disease is not dangerous."
    },
    "image": {
      "w": "picture",
      "ar": "صورة",
      "s": "This picture is clear."
    },
    "immediately": {
      "w": "now",
      "ar": "دلوقتي",
      "s": "Come now."
    },
    "impossible": {
      "w": "not possible",
      "ar": "مش ممكن",
      "s": "It is not possible to finish today."
    },
    "included": {
      "w": "in the price",
      "ar": "في السعر",
      "s": "Breakfast is in the price."
    },
    "including": {
      "w": "with",
      "ar": "مع",
      "s": "Ten people came, with Ali."
    },
    "increase": {
      "w": "go up",
      "ar": "يطلع",
      "s": "The price will go up."
    },
    "incredible": {
      "w": "amazing",
      "ar": "مذهل",
      "s": "The view is amazing."
    }
  },
  "a2d12p3": {
    "independent": {
      "w": "free",
      "ar": "حر",
      "s": "She is a free woman."
    },
    "individual": {
      "w": "person",
      "ar": "شخص",
      "s": "Every person is different."
    },
    "industry": {
      "w": "business",
      "ar": "شغل",
      "s": "The business is growing."
    },
    "informal": {
      "w": "not formal",
      "ar": "مش رسمي",
      "s": "This letter is not formal."
    },
    "injury": {
      "w": "wound",
      "ar": "جرح",
      "s": "My wound is small."
    },
    "insect": {
      "w": "bug",
      "ar": "حشرة",
      "s": "A bug is on the wall."
    },
    "inside": {
      "w": "in",
      "ar": "في",
      "s": "Come in."
    },
    "instead": {
      "w": "in place",
      "ar": "مكان",
      "s": "I drink tea in place of coffee."
    },
    "instruction": {
      "w": "rule",
      "ar": "قاعدة",
      "s": "Read the rule."
    },
    "instructor": {
      "w": "teacher",
      "ar": "مدرس",
      "s": "My teacher is kind."
    }
  },
  "a2d13p1": {
    "instrument": {
      "w": "guitar",
      "ar": "جيتار",
      "s": "I play one guitar."
    },
    "intelligent": {
      "w": "smart",
      "ar": "ذكي",
      "s": "She is a smart student."
    },
    "international": {
      "w": "world",
      "ar": "عالمي",
      "s": "This is a world company."
    },
    "introduction": {
      "w": "start",
      "ar": "بداية",
      "s": "Write a short start."
    },
    "invent": {
      "w": "make",
      "ar": "يعمل",
      "s": "I want to make a new app."
    },
    "invention": {
      "w": "idea",
      "ar": "فكرة",
      "s": "The wheel was a big idea."
    },
    "invitation": {
      "w": "card",
      "ar": "كارت",
      "s": "I got a card."
    },
    "invite": {
      "w": "ask",
      "ar": "يطلب",
      "s": "I ask my friends."
    },
    "involve": {
      "w": "include",
      "ar": "يشمل",
      "s": "This job includes travel."
    },
    "item": {
      "w": "thing",
      "ar": "حاجة",
      "s": "Buy one thing only."
    }
  },
  "a2d13p2": {
    "itself": {
      "w": "alone",
      "ar": "لوحده",
      "s": "The door closed alone."
    },
    "jam": {
      "w": "sweet",
      "ar": "حلو",
      "s": "I like sweet on bread."
    },
    "jazz": {
      "w": "music",
      "ar": "مزيكا",
      "s": "He listens to music."
    },
    "jewellery": {
      "w": "gold",
      "ar": "دهب",
      "s": "She sells gold."
    },
    "joke": {
      "w": "story",
      "ar": "حكاية",
      "s": "He told a funny story."
    },
    "journalist": {
      "w": "writer",
      "ar": "كاتب",
      "s": "He is a writer for a paper."
    },
    "jump": {
      "w": "go up",
      "ar": "يطلع",
      "s": "The cat can go up high."
    },
    "kid": {
      "w": "child",
      "ar": "طفل",
      "s": "The child is happy."
    },
    "kill": {
      "w": "end",
      "ar": "ينهي",
      "s": "Do not end the insects."
    },
    "king": {
      "w": "ruler",
      "ar": "حاكم",
      "s": "The ruler lives in a castle."
    }
  },
  "a2d13p3": {
    "knee": {
      "w": "leg",
      "ar": "رجل",
      "s": "My leg hurts after football."
    },
    "knife": {
      "w": "tool",
      "ar": "أداة",
      "s": "Cut the bread with a tool."
    },
    "knock": {
      "w": "hit",
      "ar": "يضرب",
      "s": "Hit the door."
    },
    "knowledge": {
      "w": "learning",
      "ar": "تعلم",
      "s": "Learning is power."
    },
    "lab": {
      "w": "room",
      "ar": "أوضة",
      "s": "We work in a room."
    },
    "lady": {
      "w": "woman",
      "ar": "ست",
      "s": "The woman is kind."
    },
    "lake": {
      "w": "water",
      "ar": "مية",
      "s": "We swim in the water."
    },
    "lamp": {
      "w": "light",
      "ar": "نور",
      "s": "Turn on the light."
    },
    "laptop": {
      "w": "computer",
      "ar": "كمبيوتر",
      "s": "My computer is new."
    },
    "laughter": {
      "w": "laughing",
      "ar": "ضحك",
      "s": "I hear laughing."
    }
  },
  "a2d14p1": {
    "law": {
      "w": "rule",
      "ar": "قاعدة",
      "s": "The rule is the same for all."
    },
    "lawyer": {
      "w": "law",
      "ar": "قانون",
      "s": "My cousin works in law."
    },
    "lazy": {
      "w": "not active",
      "ar": "مش نشيط",
      "s": "He is not active in the morning."
    },
    "lead": {
      "w": "go",
      "ar": "يروح",
      "s": "This road will go to the sea."
    },
    "leader": {
      "w": "head",
      "ar": "رئيس",
      "s": "She is a good head."
    },
    "learning": {
      "w": "study",
      "ar": "دراسة",
      "s": "Study takes time."
    },
    "least": {
      "w": "minimum",
      "ar": "الحد الأدنى",
      "s": "I eat a minimum of one apple a day."
    },
    "lecture": {
      "w": "class",
      "ar": "حصة",
      "s": "The class is long."
    },
    "lemon": {
      "w": "fruit",
      "ar": "فاكهة",
      "s": "I drink fruit tea."
    },
    "lend": {
      "w": "give",
      "ar": "يدي",
      "s": "Can you give me a pen?"
    }
  },
  "a2d14p2": {
    "less": {
      "w": "not more",
      "ar": "مش أكتر",
      "s": "I sleep not more in summer."
    },
    "level": {
      "w": "step",
      "ar": "درجة",
      "s": "My step is A2."
    },
    "lifestyle": {
      "w": "way of life",
      "ar": "طريقة حياة",
      "s": "A healthy way of life is important."
    },
    "lift": {
      "w": "carry",
      "ar": "يشيل",
      "s": "Can you carry this box?"
    },
    "likely": {
      "w": "probably",
      "ar": "يمكن",
      "s": "It will probably rain."
    },
    "link": {
      "w": "address",
      "ar": "عنوان",
      "s": "Send me the address."
    },
    "listener": {
      "w": "person",
      "ar": "شخص",
      "s": "He is a good person who listens."
    },
    "lock": {
      "w": "close",
      "ar": "يقفل",
      "s": "Close the door with the key."
    },
    "lorry": {
      "w": "truck",
      "ar": "تريلا",
      "s": "The truck is big."
    },
    "lost": {
      "w": "cannot find",
      "ar": "مش لاقي",
      "s": "I cannot find my key."
    }
  },
  "a2d14p3": {
    "loud": {
      "w": "high",
      "ar": "عالي",
      "s": "The music is high."
    },
    "loudly": {
      "w": "high",
      "ar": "عالي",
      "s": "Please do not talk high."
    },
    "lovely": {
      "w": "beautiful",
      "ar": "جميل",
      "s": "What a beautiful day."
    },
    "low": {
      "w": "small",
      "ar": "صغير",
      "s": "The price is small."
    },
    "luck": {
      "w": "chance",
      "ar": "فرصة",
      "s": "Good chance with your exam."
    },
    "lucky": {
      "w": "fortunate",
      "ar": "محظوظ",
      "s": "You are fortunate today."
    },
    "mail": {
      "w": "letters",
      "ar": "جوابات",
      "s": "I read my letters every morning."
    },
    "major": {
      "w": "big",
      "ar": "كبير",
      "s": "This is a big problem."
    },
    "male": {
      "w": "man",
      "ar": "راجل",
      "s": "My brother is a man."
    },
    "manage": {
      "w": "do",
      "ar": "يعمل",
      "s": "I can do it alone."
    }
  },
  "a2d15p1": {
    "manager": {
      "w": "boss",
      "ar": "مدير",
      "s": "The boss is in a meeting."
    },
    "manner": {
      "w": "way",
      "ar": "طريقة",
      "s": "He speaks in a kind way."
    },
    "mark": {
      "w": "sign",
      "ar": "علامة",
      "s": "Put a sign on the paper."
    },
    "marry": {
      "w": "get married",
      "ar": "يتجوز",
      "s": "They will get married in June."
    },
    "material": {
      "w": "cloth",
      "ar": "قماش",
      "s": "This cloth is soft."
    },
    "mathematics": {
      "w": "maths",
      "ar": "رياضة ذهنية",
      "s": "I study maths."
    },
    "maths": {
      "w": "numbers",
      "ar": "أرقام",
      "s": "Numbers is easy for me."
    },
    "matter": {
      "w": "problem",
      "ar": "مشكلة",
      "s": "This is a small problem."
    },
    "media": {
      "w": "news",
      "ar": "أخبار",
      "s": "The news wrote about it."
    },
    "medical": {
      "w": "doctor",
      "ar": "دكتور",
      "s": "He needs doctor help."
    }
  },
  "a2d15p2": {
    "medicine": {
      "w": "drug",
      "ar": "دوا",
      "s": "Take this drug twice a day."
    },
    "memory": {
      "w": "mind",
      "ar": "عقل",
      "s": "My mind is good."
    },
    "mention": {
      "w": "say",
      "ar": "يقول",
      "s": "Do not say my name."
    },
    "metal": {
      "w": "iron",
      "ar": "حديد",
      "s": "This box is made of iron."
    },
    "method": {
      "w": "way",
      "ar": "طريقة",
      "s": "This way works well."
    },
    "middle": {
      "w": "centre",
      "ar": "النص",
      "s": "Sit in the centre."
    },
    "might": {
      "w": "maybe",
      "ar": "يمكن",
      "s": "Maybe it rains today."
    },
    "mind": {
      "w": "care",
      "ar": "يهتم",
      "s": "I do not care about the noise."
    },
    "mine": {
      "w": "my",
      "ar": "بتاعي",
      "s": "This pen is my pen."
    },
    "mirror": {
      "w": "glass",
      "ar": "زجاج",
      "s": "Look in the glass."
    }
  },
  "a2d15p3": {
    "missing": {
      "w": "lost",
      "ar": "ضايع",
      "s": "My phone is lost."
    },
    "mobile": {
      "w": "phone",
      "ar": "تليفون",
      "s": "Use your phone to call me."
    },
    "monkey": {
      "w": "animal",
      "ar": "حيوان",
      "s": "An animal is in the tree."
    },
    "moon": {
      "w": "light",
      "ar": "نور",
      "s": "The light is bright tonight."
    },
    "mostly": {
      "w": "usually",
      "ar": "عادة",
      "s": "I usually eat at home."
    },
    "motorcycle": {
      "w": "bike",
      "ar": "عجلة",
      "s": "He rides a bike with a motor."
    },
    "movement": {
      "w": "move",
      "ar": "حركة",
      "s": "The move was slow."
    },
    "musical": {
      "w": "music",
      "ar": "مزيكا",
      "s": "I play a music instrument."
    },
    "musician": {
      "w": "player",
      "ar": "عازف",
      "s": "He is a music player."
    },
    "myself": {
      "w": "alone",
      "ar": "لوحدي",
      "s": "I did it alone."
    }
  },
  "a2d16p1": {
    "narrow": {
      "w": "small",
      "ar": "صغير",
      "s": "The street is small."
    },
    "national": {
      "w": "country",
      "ar": "بلد",
      "s": "This is a country holiday."
    },
    "nature": {
      "w": "the outside world",
      "ar": "الدنيا اللي بره",
      "s": "I love the outside world."
    },
    "nearly": {
      "w": "almost",
      "ar": "تقريبا",
      "s": "I am almost ready."
    },
    "necessary": {
      "w": "needed",
      "ar": "محتاج",
      "s": "Sleep is needed."
    },
    "neck": {
      "w": "throat",
      "ar": "زور",
      "s": "My throat hurts."
    },
    "neither": {
      "w": "not one",
      "ar": "ولا واحد",
      "s": "Not one answer is right."
    },
    "nervous": {
      "w": "afraid",
      "ar": "خايف",
      "s": "I am afraid before the test."
    },
    "network": {
      "w": "internet",
      "ar": "نت",
      "s": "The internet is slow."
    },
    "noise": {
      "w": "sound",
      "ar": "صوت",
      "s": "The sound is loud."
    }
  },
  "a2d16p2": {
    "noisy": {
      "w": "loud",
      "ar": "عالي",
      "s": "Loud children need quiet."
    },
    "none": {
      "w": "no one",
      "ar": "ولا حد",
      "s": "No one of my friends came."
    },
    "normal": {
      "w": "usual",
      "ar": "عادي",
      "s": "This is a usual day."
    },
    "normally": {
      "w": "usually",
      "ar": "عادة",
      "s": "I usually walk to work."
    },
    "notice": {
      "w": "see",
      "ar": "يشوف",
      "s": "Did you see the new shop?"
    },
    "novel": {
      "w": "book",
      "ar": "كتاب",
      "s": "I read a book last month."
    },
    "nowhere": {
      "w": "no place",
      "ar": "ولا مكان",
      "s": "I looked in no place for it."
    },
    "nut": {
      "w": "seed",
      "ar": "بذرة",
      "s": "I eat a seed every day."
    },
    "ocean": {
      "w": "sea",
      "ar": "بحر",
      "s": "The sea is big."
    },
    "offer": {
      "w": "give",
      "ar": "يدي",
      "s": "Can I give you tea?"
    }
  },
  "a2d16p3": {
    "officer": {
      "w": "police",
      "ar": "بوليس",
      "s": "The police are at the door."
    },
    "oil": {
      "w": "fat",
      "ar": "دهن",
      "s": "I put fat in the food."
    },
    "onto": {
      "w": "on",
      "ar": "على",
      "s": "Put the book on the table."
    },
    "opportunity": {
      "w": "chance",
      "ar": "فرصة",
      "s": "This is a big chance."
    },
    "option": {
      "w": "choice",
      "ar": "اختيار",
      "s": "You have one choice only."
    },
    "ordinary": {
      "w": "normal",
      "ar": "عادي",
      "s": "This is a normal day."
    },
    "organization": {
      "w": "group",
      "ar": "مجموعة",
      "s": "The group is new."
    },
    "organize": {
      "w": "plan",
      "ar": "يخطط",
      "s": "We plan a party."
    },
    "original": {
      "w": "first",
      "ar": "أول",
      "s": "This is the first photo."
    },
    "ourselves": {
      "w": "alone",
      "ar": "لوحدنا",
      "s": "We did it alone."
    }
  },
  "a2d17p1": {
    "oven": {
      "w": "cooker",
      "ar": "بوتاجاز",
      "s": "The cooker is hot."
    },
    "owner": {
      "w": "boss",
      "ar": "صاحب",
      "s": "The boss of the shop is kind."
    },
    "pack": {
      "w": "put",
      "ar": "يحط",
      "s": "Put your clothes now."
    },
    "pain": {
      "w": "hurt",
      "ar": "وجع",
      "s": "I have a hurt in my back."
    },
    "painter": {
      "w": "artist",
      "ar": "فنان",
      "s": "He is a famous artist."
    },
    "palace": {
      "w": "big house",
      "ar": "بيت كبير",
      "s": "The big house is old."
    },
    "pants": {
      "w": "trousers",
      "ar": "بنطلون",
      "s": "My trousers are new."
    },
    "parking": {
      "w": "car place",
      "ar": "مكان عربيات",
      "s": "The car place is hard here."
    },
    "particular": {
      "w": "special",
      "ar": "معين",
      "s": "This special book is good."
    },
    "pass": {
      "w": "give",
      "ar": "يدي",
      "s": "Can you give the salt?"
    }
  },
  "a2d17p2": {
    "passenger": {
      "w": "traveller",
      "ar": "مسافر",
      "s": "The traveller is waiting."
    },
    "patient": {
      "w": "calm",
      "ar": "هادي",
      "s": "My doctor is calm with me."
    },
    "pattern": {
      "w": "design",
      "ar": "تصميم",
      "s": "I like this design."
    },
    "peace": {
      "w": "no war",
      "ar": "مفيش حرب",
      "s": "We want no war."
    },
    "penny": {
      "w": "coin",
      "ar": "عملة",
      "s": "I have one coin."
    },
    "per": {
      "w": "each",
      "ar": "كل",
      "s": "It costs five pounds each day."
    },
    "perform": {
      "w": "play",
      "ar": "يمثل",
      "s": "I play on stage."
    },
    "perhaps": {
      "w": "maybe",
      "ar": "يمكن",
      "s": "Maybe he is late."
    },
    "permission": {
      "w": "ok",
      "ar": "موافقة",
      "s": "I need an ok to go."
    },
    "personality": {
      "w": "character",
      "ar": "شخصية",
      "s": "Her character is kind."
    }
  },
  "a2d17p3": {
    "pet": {
      "w": "animal",
      "ar": "حيوان",
      "s": "My animal is a cat."
    },
    "petrol": {
      "w": "gas",
      "ar": "بنزين",
      "s": "The car needs gas."
    },
    "physical": {
      "w": "body",
      "ar": "جسم",
      "s": "Body work is hard."
    },
    "physics": {
      "w": "science",
      "ar": "علم",
      "s": "I study a science."
    },
    "pick": {
      "w": "choose",
      "ar": "يختار",
      "s": "Choose a colour."
    },
    "pilot": {
      "w": "flyer",
      "ar": "طيار",
      "s": "The flyer is in the plane."
    },
    "planet": {
      "w": "world",
      "ar": "عالم",
      "s": "The world is far."
    },
    "plastic": {
      "w": "material",
      "ar": "خامة",
      "s": "This bag is a material."
    },
    "plate": {
      "w": "dish",
      "ar": "طبق",
      "s": "Put the food on the dish."
    },
    "platform": {
      "w": "station part",
      "ar": "جزء المحطة",
      "s": "The train is at station part three."
    }
  },
  "a2d18p1": {
    "pleased": {
      "w": "happy",
      "ar": "مبسوط",
      "s": "I am happy with my work."
    },
    "pocket": {
      "w": "jeans",
      "ar": "جينز",
      "s": "My key is in my jeans."
    },
    "polite": {
      "w": "kind",
      "ar": "طيب",
      "s": "She is very kind."
    },
    "pollution": {
      "w": "dirty air",
      "ar": "هوا وحش",
      "s": "Dirty air is a big problem."
    },
    "pop": {
      "w": "modern",
      "ar": "حديث",
      "s": "I like modern music."
    },
    "population": {
      "w": "people",
      "ar": "ناس",
      "s": "The people are growing."
    },
    "position": {
      "w": "place",
      "ar": "مكان",
      "s": "Sit in this place."
    },
    "possession": {
      "w": "thing",
      "ar": "حاجة",
      "s": "This is my thing."
    },
    "possibility": {
      "w": "chance",
      "ar": "فرصة",
      "s": "There is a chance of rain."
    },
    "poster": {
      "w": "picture",
      "ar": "صورة",
      "s": "The picture is on the wall."
    }
  },
  "a2d18p2": {
    "power": {
      "w": "energy",
      "ar": "طاقة",
      "s": "Solar energy is clean."
    },
    "predict": {
      "w": "say",
      "ar": "يقول",
      "s": "I cannot say the future."
    },
    "president": {
      "w": "leader",
      "ar": "قائد",
      "s": "The leader spoke on TV."
    },
    "prevent": {
      "w": "stop",
      "ar": "يوقف",
      "s": "This can stop illness."
    },
    "print": {
      "w": "copy",
      "ar": "ينسخ",
      "s": "Copy this page."
    },
    "printer": {
      "w": "machine",
      "ar": "ماكينة",
      "s": "The machine is broken."
    },
    "prison": {
      "w": "jail",
      "ar": "سجن",
      "s": "He was in jail for a year."
    },
    "prize": {
      "w": "award",
      "ar": "جايزة",
      "s": "She won first award."
    },
    "process": {
      "w": "way",
      "ar": "طريقة",
      "s": "This way is slow."
    },
    "produce": {
      "w": "make",
      "ar": "يعمل",
      "s": "This factory can make cars."
    }
  },
  "a2d18p3": {
    "professional": {
      "w": "expert",
      "ar": "خبير",
      "s": "He is an expert player."
    },
    "professor": {
      "w": "teacher",
      "ar": "مدرس",
      "s": "My teacher is kind."
    },
    "profile": {
      "w": "page",
      "ar": "صفحة",
      "s": "Write your page."
    },
    "program": {
      "w": "app",
      "ar": "تطبيق",
      "s": "This app is useful."
    },
    "progress": {
      "w": "improvement",
      "ar": "تحسن",
      "s": "I see improvement in my English."
    },
    "promise": {
      "w": "swear",
      "ar": "يحلف",
      "s": "I swear to help you."
    },
    "pronounce": {
      "w": "say",
      "ar": "يقول",
      "s": "How do you say this word?"
    },
    "protect": {
      "w": "save",
      "ar": "ينقذ",
      "s": "We must save the animals."
    },
    "provide": {
      "w": "give",
      "ar": "يدي",
      "s": "They give free water."
    },
    "pub": {
      "w": "bar",
      "ar": "بار",
      "s": "We met in a bar."
    }
  },
  "a2d19p1": {
    "public": {
      "w": "open",
      "ar": "مفتوح",
      "s": "This is an open park."
    },
    "publish": {
      "w": "print",
      "ar": "يطبع",
      "s": "They print the news every day."
    },
    "pull": {
      "w": "move",
      "ar": "يحرك",
      "s": "Move the door, please."
    },
    "purpose": {
      "w": "reason",
      "ar": "سبب",
      "s": "What is the reason of this?"
    },
    "push": {
      "w": "move",
      "ar": "يحرك",
      "s": "Move the table."
    },
    "quality": {
      "w": "level",
      "ar": "مستوى",
      "s": "The level is high."
    },
    "quantity": {
      "w": "amount",
      "ar": "مقدار",
      "s": "We need a big amount."
    },
    "queen": {
      "w": "ruler",
      "ar": "حاكمة",
      "s": "The ruler lives in the palace."
    },
    "quietly": {
      "w": "in a low voice",
      "ar": "بصوت واطي",
      "s": "He speaks in a low voice."
    },
    "race": {
      "w": "competition",
      "ar": "منافسة",
      "s": "I run in a competition."
    }
  },
  "a2d19p2": {
    "railway": {
      "w": "train line",
      "ar": "خط قطر",
      "s": "The train line is long."
    },
    "raise": {
      "w": "lift",
      "ar": "يشيل",
      "s": "Lift your hand."
    },
    "rate": {
      "w": "price",
      "ar": "سعر",
      "s": "The price is high."
    },
    "rather": {
      "w": "prefer",
      "ar": "يفضل",
      "s": "I prefer to stay home."
    },
    "reach": {
      "w": "get to",
      "ar": "يوصل لـ",
      "s": "I can get to the top."
    },
    "react": {
      "w": "answer",
      "ar": "يرد",
      "s": "He did not answer."
    },
    "realize": {
      "w": "know",
      "ar": "يعرف",
      "s": "I know my mistake now."
    },
    "receive": {
      "w": "get",
      "ar": "يجيب",
      "s": "Did you get my letter?"
    },
    "recent": {
      "w": "new",
      "ar": "جديد",
      "s": "This is a new photo."
    },
    "recently": {
      "w": "lately",
      "ar": "قريب",
      "s": "I lately moved here."
    }
  },
  "a2d19p3": {
    "reception": {
      "w": "desk",
      "ar": "مكتب",
      "s": "The desk is on the first floor."
    },
    "recipe": {
      "w": "food plan",
      "ar": "خطة أكل",
      "s": "This food plan is easy."
    },
    "recognize": {
      "w": "know",
      "ar": "يعرف",
      "s": "I know your face."
    },
    "recommend": {
      "w": "suggest",
      "ar": "يقترح",
      "s": "I suggest this book."
    },
    "record": {
      "w": "save",
      "ar": "يحفظ",
      "s": "I save the class."
    },
    "recording": {
      "w": "video",
      "ar": "فيديو",
      "s": "This video is clear."
    },
    "recycle": {
      "w": "reuse",
      "ar": "يعيد استخدام",
      "s": "We reuse paper."
    },
    "reduce": {
      "w": "less",
      "ar": "أقل",
      "s": "We must make the price less."
    },
    "refer": {
      "w": "point",
      "ar": "يشير",
      "s": "I point to your email."
    },
    "refuse": {
      "w": "say no",
      "ar": "يقول لأ",
      "s": "I say no to go."
    }
  },
  "a2d20p1": {
    "region": {
      "w": "area",
      "ar": "منطقة",
      "s": "This area is quiet."
    },
    "regular": {
      "w": "normal",
      "ar": "عادي",
      "s": "I do normal exercise."
    },
    "relationship": {
      "w": "connection",
      "ar": "اتصال",
      "s": "Our connection is good."
    },
    "remove": {
      "w": "take off",
      "ar": "يشيل",
      "s": "Take off your shoes."
    },
    "repair": {
      "w": "fix",
      "ar": "يصلح",
      "s": "I can fix the door."
    },
    "replace": {
      "w": "change",
      "ar": "يغير",
      "s": "I change the old lamp."
    },
    "reply": {
      "w": "answer",
      "ar": "يرد",
      "s": "Please answer my email."
    },
    "reporter": {
      "w": "journalist",
      "ar": "صحفي",
      "s": "He is a journalist."
    },
    "request": {
      "w": "question",
      "ar": "طلب",
      "s": "I made a question."
    },
    "research": {
      "w": "study",
      "ar": "دراسة",
      "s": "My study is about food."
    }
  },
  "a2d20p2": {
    "researcher": {
      "w": "scientist",
      "ar": "عالم",
      "s": "She is a scientist."
    },
    "respond": {
      "w": "answer",
      "ar": "يرد",
      "s": "Please answer today."
    },
    "response": {
      "w": "answer",
      "ar": "رد",
      "s": "I got no answer."
    },
    "rest": {
      "w": "sleep",
      "ar": "نوم",
      "s": "I need sleep."
    },
    "review": {
      "w": "report",
      "ar": "تقرير",
      "s": "Read the report."
    },
    "ring": {
      "w": "jewellery",
      "ar": "مجوهرات",
      "s": "My jewellery is gold."
    },
    "rise": {
      "w": "go up",
      "ar": "يطلع",
      "s": "The sun will go up soon."
    },
    "rock": {
      "w": "stone",
      "ar": "حجر",
      "s": "This stone is heavy."
    },
    "role": {
      "w": "part",
      "ar": "جزء",
      "s": "My part is small."
    },
    "roof": {
      "w": "top",
      "ar": "فوق",
      "s": "The top is old."
    }
  },
  "a2d20p3": {
    "round": {
      "w": "circle",
      "ar": "دايرة",
      "s": "The table is a circle."
    },
    "route": {
      "w": "way",
      "ar": "طريق",
      "s": "This way is short."
    },
    "rubbish": {
      "w": "garbage",
      "ar": "زبالة",
      "s": "Put the garbage in the bin."
    },
    "rude": {
      "w": "not polite",
      "ar": "مش مؤدب",
      "s": "He is not polite to people."
    },
    "runner": {
      "w": "athlete",
      "ar": "لاعب",
      "s": "He is a fast athlete."
    },
    "running": {
      "w": "jogging",
      "ar": "جري",
      "s": "Jogging is good for you."
    },
    "sadly": {
      "w": "unhappily",
      "ar": "للأسف",
      "s": "Unhappily, he left."
    },
    "safe": {
      "w": "not dangerous",
      "ar": "مش خطر",
      "s": "This street is not dangerous."
    },
    "sail": {
      "w": "go by boat",
      "ar": "يروح بقارب",
      "s": "We go by boat on Sunday."
    },
    "sailing": {
      "w": "boating",
      "ar": "قوارب",
      "s": "Boating is fun."
    }
  },
  "a2d21p1": {
    "salary": {
      "w": "pay",
      "ar": "أجر",
      "s": "My pay is good."
    },
    "sale": {
      "w": "low prices",
      "ar": "أسعار واطية",
      "s": "The shop has low prices today."
    },
    "sauce": {
      "w": "ketchup",
      "ar": "كاتشب",
      "s": "I put ketchup on the food."
    },
    "save": {
      "w": "keep",
      "ar": "يحتفظ",
      "s": "I keep money every month."
    },
    "scared": {
      "w": "afraid",
      "ar": "خايف",
      "s": "I am afraid of dogs."
    },
    "scary": {
      "w": "frightening",
      "ar": "مرعب",
      "s": "The film is frightening."
    },
    "scene": {
      "w": "part",
      "ar": "جزء",
      "s": "This part is long."
    },
    "schedule": {
      "w": "plan",
      "ar": "خطة",
      "s": "My plan is full."
    },
    "score": {
      "w": "result",
      "ar": "نتيجة",
      "s": "The result is two one."
    },
    "screen": {
      "w": "display",
      "ar": "شاشة",
      "s": "Look at the display."
    }
  },
  "a2d21p2": {
    "search": {
      "w": "look",
      "ar": "يدور",
      "s": "I look for my keys."
    },
    "season": {
      "w": "time of year",
      "ar": "وقت السنة",
      "s": "Summer is my favourite time of year."
    },
    "seat": {
      "w": "chair",
      "ar": "كرسي",
      "s": "Sit on this chair."
    },
    "secondly": {
      "w": "second",
      "ar": "تاني حاجة",
      "s": "Second, wash your hands."
    },
    "secret": {
      "w": "hidden",
      "ar": "مخبي",
      "s": "This is a hidden thing."
    },
    "secretary": {
      "w": "assistant",
      "ar": "مساعد",
      "s": "My assistant is helpful."
    },
    "seem": {
      "w": "look",
      "ar": "يبان",
      "s": "You look tired."
    },
    "sense": {
      "w": "feeling",
      "ar": "إحساس",
      "s": "I have a feeling of danger."
    },
    "separate": {
      "w": "different",
      "ar": "مختلف",
      "s": "Cut the paper into different parts."
    },
    "series": {
      "w": "show",
      "ar": "برنامج",
      "s": "I watch a show."
    }
  },
  "a2d21p3": {
    "serious": {
      "w": "big",
      "ar": "كبير",
      "s": "This is a big problem."
    },
    "serve": {
      "w": "give",
      "ar": "يدي",
      "s": "I give food at the restaurant."
    },
    "service": {
      "w": "help",
      "ar": "مساعدة",
      "s": "The help is good."
    },
    "several": {
      "w": "many",
      "ar": "كتير",
      "s": "I have many books."
    },
    "shake": {
      "w": "move",
      "ar": "يحرك",
      "s": "Move the bottle."
    },
    "shall": {
      "w": "will",
      "ar": "هيعمل",
      "s": "Will we go now?"
    },
    "shape": {
      "w": "form",
      "ar": "شكل",
      "s": "The form is round."
    },
    "sheet": {
      "w": "paper",
      "ar": "ورق",
      "s": "Write on this paper."
    },
    "ship": {
      "w": "boat",
      "ar": "مركب",
      "s": "The boat is big."
    },
    "shoulder": {
      "w": "arm",
      "ar": "دراع",
      "s": "My arm hurts."
    }
  },
  "a2d22p1": {
    "shout": {
      "w": "call",
      "ar": "ينادي",
      "s": "Do not call in the library."
    },
    "shut": {
      "w": "close",
      "ar": "يقفل",
      "s": "Close the window, please."
    },
    "side": {
      "w": "part",
      "ar": "جزء",
      "s": "Sit on this part."
    },
    "sign": {
      "w": "mark",
      "ar": "علامة",
      "s": "This mark means stop."
    },
    "silver": {
      "w": "metal",
      "ar": "معدن",
      "s": "My ring is metal."
    },
    "simple": {
      "w": "easy",
      "ar": "ساهل",
      "s": "This is an easy question."
    },
    "since": {
      "w": "from",
      "ar": "من",
      "s": "I have lived here from 2020."
    },
    "singing": {
      "w": "voice",
      "ar": "صوت",
      "s": "Her voice is beautiful."
    },
    "single": {
      "w": "small",
      "ar": "صغير",
      "s": "I want a small room."
    },
    "sir": {
      "w": "man",
      "ar": "راجل",
      "s": "Yes, man."
    }
  },
  "a2d22p2": {
    "site": {
      "w": "website",
      "ar": "موقع",
      "s": "This website is useful."
    },
    "size": {
      "w": "measure",
      "ar": "مقاس",
      "s": "What is your measure?"
    },
    "ski": {
      "w": "sport",
      "ar": "رياضة",
      "s": "I do a sport in winter."
    },
    "skiing": {
      "w": "sport",
      "ar": "رياضة",
      "s": "The sport is fun."
    },
    "skin": {
      "w": "face",
      "ar": "وش",
      "s": "My face is dry."
    },
    "sky": {
      "w": "top",
      "ar": "فوق",
      "s": "The top is blue."
    },
    "slowly": {
      "w": "not fast",
      "ar": "مش سريع",
      "s": "Please speak not fast."
    },
    "smartphone": {
      "w": "phone",
      "ar": "موبايل",
      "s": "My phone is new."
    },
    "smell": {
      "w": "scent",
      "ar": "ريحة",
      "s": "The food has a good scent."
    },
    "smile": {
      "w": "laugh",
      "ar": "ضحكة",
      "s": "She has a nice laugh."
    }
  },
  "a2d22p3": {
    "smoke": {
      "w": "cigarette",
      "ar": "سيجارة",
      "s": "Do not have a cigarette here."
    },
    "smoking": {
      "w": "habit",
      "ar": "عادة",
      "s": "The habit is bad for you."
    },
    "soap": {
      "w": "cleaner",
      "ar": "منظف",
      "s": "Wash with cleaner."
    },
    "soccer": {
      "w": "football",
      "ar": "كورة",
      "s": "I play football on Friday."
    },
    "social": {
      "w": "media",
      "ar": "ميديا",
      "s": "Media sites are popular."
    },
    "society": {
      "w": "community",
      "ar": "مجتمع",
      "s": "Our community is changing."
    },
    "sock": {
      "w": "clothes",
      "ar": "هدوم",
      "s": "My clothes are wet."
    },
    "soft": {
      "w": "not hard",
      "ar": "مش ناشف",
      "s": "The bed is not hard."
    },
    "soldier": {
      "w": "army man",
      "ar": "راجل جيش",
      "s": "He is an army man."
    },
    "solution": {
      "w": "answer",
      "ar": "جواب",
      "s": "This is a good answer."
    }
  },
  "a2d23p1": {
    "solve": {
      "w": "fix",
      "ar": "يصلح",
      "s": "I can fix this problem."
    },
    "somewhere": {
      "w": "in a place",
      "ar": "في مكان",
      "s": "I left my key in a place."
    },
    "sort": {
      "w": "kind",
      "ar": "نوع",
      "s": "What kind of music do you like?"
    },
    "source": {
      "w": "start",
      "ar": "بداية",
      "s": "This is the start of the river."
    },
    "speaker": {
      "w": "voice",
      "ar": "صوت",
      "s": "The voice is loud."
    },
    "specific": {
      "w": "exact",
      "ar": "بالظبط",
      "s": "Give me an exact example."
    },
    "speech": {
      "w": "talk",
      "ar": "كلام",
      "s": "His talk was short."
    },
    "speed": {
      "w": "rate",
      "ar": "معدل",
      "s": "The rate is high."
    },
    "spider": {
      "w": "insect",
      "ar": "حشرة",
      "s": "An insect is on the wall."
    },
    "spoon": {
      "w": "tool",
      "ar": "أداة",
      "s": "I eat soup with a tool."
    }
  },
  "a2d23p2": {
    "square": {
      "w": "place",
      "ar": "مكان",
      "s": "The place is big."
    },
    "stage": {
      "w": "platform",
      "ar": "منصة",
      "s": "She sings on the platform."
    },
    "stair": {
      "w": "steps",
      "ar": "درج",
      "s": "Go up the steps."
    },
    "stamp": {
      "w": "paper",
      "ar": "ورق",
      "s": "I need a paper for the letter."
    },
    "state": {
      "w": "condition",
      "ar": "حالة",
      "s": "My condition is good."
    },
    "steal": {
      "w": "take",
      "ar": "ياخد",
      "s": "Do not take it."
    },
    "step": {
      "w": "move",
      "ar": "حركة",
      "s": "Take one move back."
    },
    "stomach": {
      "w": "belly",
      "ar": "بطن",
      "s": "My belly hurts."
    },
    "stone": {
      "w": "rock",
      "ar": "صخرة",
      "s": "This rock is heavy."
    },
    "store": {
      "w": "shop",
      "ar": "محل",
      "s": "The shop is open."
    }
  },
  "a2d23p3": {
    "storm": {
      "w": "bad weather",
      "ar": "جو وحش",
      "s": "Bad weather is coming."
    },
    "straight": {
      "w": "direct",
      "ar": "على طول",
      "s": "Go direct."
    },
    "strange": {
      "w": "weird",
      "ar": "غريب",
      "s": "This is a weird story."
    },
    "strategy": {
      "w": "plan",
      "ar": "خطة",
      "s": "We need a new plan."
    },
    "stress": {
      "w": "pressure",
      "ar": "ضغط",
      "s": "I have a lot of pressure."
    },
    "structure": {
      "w": "building",
      "ar": "مبنى",
      "s": "The building is strong."
    },
    "stupid": {
      "w": "silly",
      "ar": "سخيف",
      "s": "That was a silly idea."
    },
    "succeed": {
      "w": "win",
      "ar": "يكسب",
      "s": "You can win if you work."
    },
    "successful": {
      "w": "good",
      "ar": "كويس",
      "s": "She is a good doctor."
    },
    "such": {
      "w": "these",
      "ar": "زي دول",
      "s": "Do not say these words."
    }
  },
  "a2d24p1": {
    "suddenly": {
      "w": "quickly",
      "ar": "بسرعة",
      "s": "Quickly, it started to rain."
    },
    "suggest": {
      "w": "recommend",
      "ar": "يرشح",
      "s": "I recommend this book."
    },
    "suggestion": {
      "w": "idea",
      "ar": "فكرة",
      "s": "That is a good idea."
    },
    "suit": {
      "w": "jacket",
      "ar": "جاكت",
      "s": "This jacket is new."
    },
    "support": {
      "w": "help",
      "ar": "يساعد",
      "s": "I help my team."
    },
    "suppose": {
      "w": "think",
      "ar": "يفكر",
      "s": "I think he is late."
    },
    "surprise": {
      "w": "news",
      "ar": "خبر",
      "s": "What nice news!"
    },
    "surprised": {
      "w": "amazed",
      "ar": "مندهش",
      "s": "I am amazed."
    },
    "surprising": {
      "w": "amazing",
      "ar": "مذهل",
      "s": "The news is amazing."
    },
    "survey": {
      "w": "questions",
      "ar": "أسئلة",
      "s": "We asked questions."
    }
  },
  "a2d24p2": {
    "sweet": {
      "w": "sugar",
      "ar": "سكر",
      "s": "This tea has sugar."
    },
    "symbol": {
      "w": "sign",
      "ar": "علامة",
      "s": "The dove is a sign of peace."
    },
    "system": {
      "w": "way",
      "ar": "طريقة",
      "s": "My way is new."
    },
    "tablet": {
      "w": "device",
      "ar": "جهاز",
      "s": "I read on my device."
    },
    "target": {
      "w": "goal",
      "ar": "هدف",
      "s": "My goal is ten words a day."
    },
    "task": {
      "w": "job",
      "ar": "شغل",
      "s": "This job is easy."
    },
    "taste": {
      "w": "flavour",
      "ar": "طعم",
      "s": "This food has a good flavour."
    },
    "teaching": {
      "w": "school work",
      "ar": "شغل مدرسة",
      "s": "School work is hard."
    },
    "technology": {
      "w": "machines",
      "ar": "ماكينات",
      "s": "Machines are changing fast."
    },
    "teenage": {
      "w": "young",
      "ar": "صغير",
      "s": "My brother is a young boy."
    }
  },
  "a2d24p3": {
    "temperature": {
      "w": "heat",
      "ar": "حرارة",
      "s": "The heat is high."
    },
    "term": {
      "w": "time",
      "ar": "وقت",
      "s": "This is a long time plan."
    },
    "themselves": {
      "w": "alone",
      "ar": "لوحدهم",
      "s": "They did it alone."
    },
    "thick": {
      "w": "heavy",
      "ar": "تخين",
      "s": "My coat is heavy."
    },
    "thief": {
      "w": "criminal",
      "ar": "مجرم",
      "s": "A criminal took my bag."
    },
    "thin": {
      "w": "not thick",
      "ar": "مش تخين",
      "s": "The ice is not thick."
    },
    "thinking": {
      "w": "mind",
      "ar": "عقل",
      "s": "My mind is on you."
    },
    "thought": {
      "w": "idea",
      "ar": "فكرة",
      "s": "That is a good idea."
    },
    "throw": {
      "w": "send",
      "ar": "يبعت",
      "s": "Send the ball."
    },
    "tidy": {
      "w": "clean",
      "ar": "نضيف",
      "s": "Your room is clean."
    }
  },
  "a2d25p1": {
    "tie": {
      "w": "fasten",
      "ar": "يربط",
      "s": "I fasten my shoes."
    },
    "tip": {
      "w": "advice",
      "ar": "نصيحة",
      "s": "This is good advice."
    },
    "tool": {
      "w": "machine",
      "ar": "ماكينة",
      "s": "A phone is a useful machine."
    },
    "top": {
      "w": "highest",
      "ar": "أعلى",
      "s": "The book is on the highest shelf."
    },
    "touch": {
      "w": "feel",
      "ar": "يحس",
      "s": "Do not feel the wall."
    },
    "tour": {
      "w": "trip",
      "ar": "رحلة",
      "s": "We take a trip of the city."
    },
    "tourism": {
      "w": "travel",
      "ar": "سفر",
      "s": "Travel is important in Egypt."
    },
    "towards": {
      "w": "to",
      "ar": "ناحية",
      "s": "Walk to the door."
    },
    "towel": {
      "w": "cloth",
      "ar": "قماش",
      "s": "Take a cloth with you."
    },
    "tower": {
      "w": "building",
      "ar": "مبنى",
      "s": "The building is tall."
    }
  },
  "a2d25p2": {
    "toy": {
      "w": "game",
      "ar": "لعبة",
      "s": "My son plays with a game car."
    },
    "track": {
      "w": "road",
      "ar": "طريق",
      "s": "This is a new road."
    },
    "tradition": {
      "w": "habit",
      "ar": "عادة",
      "s": "Family is a habit here."
    },
    "traditional": {
      "w": "old",
      "ar": "قديم",
      "s": "She wears old clothes."
    },
    "trainer": {
      "w": "coach",
      "ar": "مدرب",
      "s": "My coach is strict."
    },
    "training": {
      "w": "practice",
      "ar": "تمرين",
      "s": "I start practice today."
    },
    "transport": {
      "w": "travel",
      "ar": "سفر",
      "s": "Travel is expensive."
    },
    "traveller": {
      "w": "passenger",
      "ar": "راكب",
      "s": "The passenger is tired."
    },
    "trouble": {
      "w": "problem",
      "ar": "مشكلة",
      "s": "I have a small problem."
    },
    "truck": {
      "w": "lorry",
      "ar": "تريلا",
      "s": "The lorry is big."
    }
  },
  "a2d25p3": {
    "twin": {
      "w": "same age",
      "ar": "نفس السن",
      "s": "My brother of the same age is here."
    },
    "typical": {
      "w": "normal",
      "ar": "عادي",
      "s": "This is a normal day."
    },
    "underground": {
      "w": "below the ground",
      "ar": "تحت الأرض",
      "s": "The train is below the ground."
    },
    "understanding": {
      "w": "help",
      "ar": "مساعدة",
      "s": "Thank you for your help."
    },
    "unfortunately": {
      "w": "sadly",
      "ar": "للأسف",
      "s": "Sadly, I cannot come."
    },
    "unhappy": {
      "w": "sad",
      "ar": "زعلان",
      "s": "He is sad today."
    },
    "uniform": {
      "w": "clothes",
      "ar": "هدوم",
      "s": "My clothes are blue."
    },
    "unit": {
      "w": "part",
      "ar": "جزء",
      "s": "This part is new."
    },
    "united": {
      "w": "together",
      "ar": "مع بعض",
      "s": "The team is together."
    },
    "unusual": {
      "w": "strange",
      "ar": "غريب",
      "s": "This is strange."
    }
  },
  "a2d26p1": {
    "user": {
      "w": "person",
      "ar": "شخص",
      "s": "The person must sign in."
    },
    "usual": {
      "w": "normal",
      "ar": "عادي",
      "s": "This is my normal time."
    },
    "valley": {
      "w": "low land",
      "ar": "أرض واطية",
      "s": "The low land is green."
    },
    "van": {
      "w": "car",
      "ar": "عربية",
      "s": "He drives a car."
    },
    "variety": {
      "w": "many kinds",
      "ar": "أنواع كتير",
      "s": "We sell many kinds of food."
    },
    "vehicle": {
      "w": "car",
      "ar": "عربية",
      "s": "This car is new."
    },
    "view": {
      "w": "sight",
      "ar": "منظر",
      "s": "The sight is beautiful."
    },
    "virus": {
      "w": "illness",
      "ar": "مرض",
      "s": "An illness made me ill."
    },
    "voice": {
      "w": "sound",
      "ar": "صوت",
      "s": "Her sound is soft."
    },
    "war": {
      "w": "fight",
      "ar": "قتال",
      "s": "Fight is terrible."
    }
  },
  "a2d26p2": {
    "washing": {
      "w": "cleaning",
      "ar": "تنضيف",
      "s": "I do the cleaning on Friday."
    },
    "wave": {
      "w": "water",
      "ar": "مية",
      "s": "The water is high."
    },
    "weak": {
      "w": "not strong",
      "ar": "مش قوي",
      "s": "I feel not strong today."
    },
    "web": {
      "w": "internet",
      "ar": "إنترنت",
      "s": "I found it on the internet."
    },
    "wedding": {
      "w": "marriage party",
      "ar": "حفلة جواز",
      "s": "Their marriage party is in June."
    },
    "weight": {
      "w": "mass",
      "ar": "كتلة",
      "s": "My mass is 70 kg."
    },
    "wet": {
      "w": "not dry",
      "ar": "مش ناشف",
      "s": "My shirt is not dry."
    },
    "wheel": {
      "w": "circle",
      "ar": "دايرة",
      "s": "The circle is broken."
    },
    "while": {
      "w": "when",
      "ar": "لما",
      "s": "I read when he cooks."
    },
    "whole": {
      "w": "all",
      "ar": "كل",
      "s": "All the day was good."
    }
  },
  "a2d26p3": {
    "whose": {
      "w": "which person",
      "ar": "أنهي شخص",
      "s": "Which person has this bag?"
    },
    "wide": {
      "w": "big",
      "ar": "كبير",
      "s": "The road is big."
    },
    "wild": {
      "w": "free",
      "ar": "حر",
      "s": "A free animal lives here."
    },
    "wind": {
      "w": "air",
      "ar": "هوا",
      "s": "The air is strong."
    },
    "winner": {
      "w": "first",
      "ar": "الأول",
      "s": "He is the first."
    },
    "wish": {
      "w": "hope",
      "ar": "يتمنى",
      "s": "I hope you good luck."
    },
    "wood": {
      "w": "tree",
      "ar": "شجرة",
      "s": "This table is from a tree."
    },
    "wooden": {
      "w": "wood",
      "ar": "خشب",
      "s": "My door is wood."
    },
    "working": {
      "w": "busy",
      "ar": "مشغول",
      "s": "I am busy now."
    },
    "worried": {
      "w": "afraid",
      "ar": "خايف",
      "s": "My mother is afraid."
    }
  },
  "b1d1p1": {
    "account": {
      "w": "file",
      "ar": "ملف",
      "s": "My brother opened a new file at the bank last week."
    },
    "afford": {
      "w": "buy",
      "ar": "يشتري",
      "s": "He wants to save money to buy a small car."
    },
    "admit": {
      "w": "accept",
      "ar": "يقبل",
      "s": "He did not accept it at first, but he also needs to pay for his studies."
    },
    "admire": {
      "w": "respect",
      "ar": "يحترم",
      "s": "I respect how he plans every month."
    },
    "advise": {
      "w": "help",
      "ar": "يساعد",
      "s": "My father will help him about the loan, and they have an agreement about the payments."
    },
    "agreement": {
      "w": "deal",
      "ar": "صفقة",
      "s": "My father will advise him about the loan, and they have a deal about the payments."
    },
    "aim": {
      "w": "plan",
      "ar": "خطة",
      "s": "His main plan this year is simple: work, save, and study."
    },
    "announce": {
      "w": "tell",
      "ar": "يقول",
      "s": "Yesterday he had to tell the news to the family."
    },
    "apologize": {
      "w": "say sorry",
      "ar": "يقول آسف",
      "s": "Yesterday he had to say sorry to my mother because he forgot her birthday."
    },
    "access": {
      "w": "use",
      "ar": "يستخدم",
      "s": "Now he can use the money he saved."
    }
  },
  "b1d1p2": {
    "application": {
      "w": "form",
      "ar": "استمارة",
      "s": "On Monday I sent my form for a training course."
    },
    "arrival": {
      "w": "coming",
      "ar": "مجيء",
      "s": "The office will confirm my coming time, and my appointment with the manager is at nine."
    },
    "appointment": {
      "w": "meeting",
      "ar": "اجتماع",
      "s": "The office will confirm my arrival time, and my meeting with the manager is at nine."
    },
    "assignment": {
      "w": "task",
      "ar": "مهمة",
      "s": "The task is short: I must assist the team and attach a photo to the file."
    },
    "assist": {
      "w": "help",
      "ar": "يساعد",
      "s": "The assignment is short: I must help the team and attach a photo to the file."
    },
    "attach": {
      "w": "add",
      "ar": "يضيف",
      "s": "The assignment is short: I must assist the team and add a photo to the file."
    },
    "appreciate": {
      "w": "understand",
      "ar": "يفهم",
      "s": "I did not understand how much work it was."
    },
    "attitude": {
      "w": "opinion",
      "ar": "رأي",
      "s": "My opinion changed after the first week, because the course can attract good students."
    },
    "attract": {
      "w": "bring",
      "ar": "يجيب",
      "s": "My attitude changed after the first week, because the course can bring good students."
    },
    "aware": {
      "w": "sure",
      "ar": "متأكد",
      "s": "Now I am sure of the rules, and I always arrive early."
    }
  },
  "b1d1p3": {
    "battery": {
      "w": "power",
      "ar": "طاقة",
      "s": "The power in my phone is weak, and the balance on my card is low."
    },
    "balance": {
      "w": "money",
      "ar": "فلوس",
      "s": "The battery in my phone is weak, and the money on my card is low."
    },
    "basic": {
      "w": "main",
      "ar": "رئيسي",
      "s": "That is the main problem, and it is the basis of every argument at home."
    },
    "basis": {
      "w": "reason",
      "ar": "سبب",
      "s": "That is the basic problem, and it is the reason for every argument at home."
    },
    "battle": {
      "w": "fight",
      "ar": "خناقة",
      "s": "Last night we had a small fight about money."
    },
    "beat": {
      "w": "win",
      "ar": "يفوز على",
      "s": "My sister can win against me at chess, and she says a good plan is a belief, not a hope."
    },
    "belief": {
      "w": "idea",
      "ar": "فكرة",
      "s": "My sister beat me at chess, and she says a good plan is an idea, not a hope."
    },
    "bend": {
      "w": "break",
      "ar": "يكسر",
      "s": "I break the rules sometimes, but I never bite my nails when I am nervous."
    },
    "bite": {
      "w": "touch",
      "ar": "يلمس",
      "s": "I bend the rules sometimes, but I never touch my nails when I am nervous."
    },
    "block": {
      "w": "stop",
      "ar": "يوقف",
      "s": "If I need to stop a bad idea, I say it clearly."
    }
  },
  "b1d2p1": {
    "absolutely": {
      "w": "completely",
      "ar": "بالكامل",
      "s": "My sister is completely serious about her academic work."
    },
    "academic": {
      "w": "school",
      "ar": "مدرسي",
      "s": "My sister is absolutely serious about her school work."
    },
    "achievement": {
      "w": "success",
      "ar": "نجاح",
      "s": "Her biggest success this year is a place on an advanced course, and her ambition is to teach one day."
    },
    "advanced": {
      "w": "high",
      "ar": "عالي",
      "s": "Her biggest achievement this year is a place on a high course, and her ambition is to teach one day."
    },
    "ambition": {
      "w": "dream",
      "ar": "حلم",
      "s": "Her biggest achievement this year is a place on an advanced course, and her dream is to teach one day."
    },
    "ambitious": {
      "w": "serious",
      "ar": "جاد",
      "s": "She is serious but calm."
    },
    "analyse": {
      "w": "study",
      "ar": "يدرس",
      "s": "Every week she has to study the data from her class and write a short analysis."
    },
    "analysis": {
      "w": "report",
      "ar": "تقرير",
      "s": "Every week she has to analyse the data from her class and write a short report."
    },
    "announcement": {
      "w": "message",
      "ar": "رسالة",
      "s": "Yesterday the school made a message about the new timetable, so she plans her week ahead."
    },
    "ahead": {
      "w": "early",
      "ar": "مبكرًا",
      "s": "Yesterday the school made an announcement about the new timetable, so she plans her week early."
    }
  },
  "b1d2p2": {
    "accommodation": {
      "w": "room",
      "ar": "غرفة",
      "s": "The hotel had a clean room, and the addition of breakfast made it cheap."
    },
    "addition": {
      "w": "extra",
      "ar": "شيء إضافي",
      "s": "The hotel had clean accommodation, and the extra of breakfast made it cheap."
    },
    "aged": {
      "w": "old",
      "ar": "كبير في السن",
      "s": "My old uncle travelled with us, and the travel agent found good seats."
    },
    "agent": {
      "w": "office",
      "ar": "مكتب",
      "s": "My aged uncle travelled with us, and the travel office found good seats."
    },
    "ai": {
      "w": "app",
      "ar": "تطبيق",
      "s": "At the airport an app answered our questions, and the alarm on my phone woke us at five."
    },
    "alarm": {
      "w": "clock",
      "ar": "ساعة",
      "s": "At the airport an ai app answered our questions, and the clock on my phone woke us at five."
    },
    "album": {
      "w": "song",
      "ar": "أغنية",
      "s": "On the plane I listened to a song and read a story about a man who gave up alcohol."
    },
    "alcohol": {
      "w": "drink",
      "ar": "شراب",
      "s": "On the plane I listened to an album and read a story about a man who gave up drink."
    },
    "alcoholic": {
      "w": "drinker",
      "ar": "شارب",
      "s": "My father is not a heavy drinker; he just likes one glass."
    },
    "amazed": {
      "w": "surprised",
      "ar": "متفاجئ",
      "s": "I was surprised by the view."
    }
  },
  "b1d2p3": {
    "annoy": {
      "w": "bother",
      "ar": "يزعج",
      "s": "Small things bother me in the morning, and loud music is really annoying."
    },
    "annoying": {
      "w": "bad",
      "ar": "سيئ",
      "s": "Small things annoy me in the morning, and loud music is really bad."
    },
    "annoyed": {
      "w": "angry",
      "ar": "غضبان",
      "s": "My brother was angry because the bus was late."
    },
    "approximately": {
      "w": "about",
      "ar": "حوالي",
      "s": "The two shops are about two hundred metres apart."
    },
    "apart": {
      "w": "away",
      "ar": "بعيدًا",
      "s": "The two shops are approximately two hundred metres away."
    },
    "arrest": {
      "w": "catch",
      "ar": "يمسك",
      "s": "Yesterday there was a catch near the station: a man broke a window, and the police had authority to hold him."
    },
    "authority": {
      "w": "right",
      "ar": "حق",
      "s": "Yesterday there was an arrest near the station: a man broke a window, and the police had the right to hold him."
    },
    "atmosphere": {
      "w": "feeling",
      "ar": "إحساس",
      "s": "The feeling was strange, and the main attraction of the street, an old cinema, was closed."
    },
    "attraction": {
      "w": "place",
      "ar": "مكان",
      "s": "The atmosphere was strange, and the main place of the street, an old cinema, was closed."
    },
    "ad": {
      "w": "sign",
      "ar": "لافتة",
      "s": "I saw a sign for it on the wall."
    }
  },
  "b1d3p1": {
    "backwards": {
      "w": "back",
      "ar": "لورا",
      "s": "He took a step back."
    },
    "bake": {
      "w": "cook",
      "ar": "يطبخ",
      "s": "I cook bread on Fridays."
    },
    "ban": {
      "w": "stop",
      "ar": "يوقف",
      "s": "The city stopped smoking in parks."
    },
    "base": {
      "w": "bottom",
      "ar": "تحت",
      "s": "The bottom of the table is strong."
    },
    "beauty": {
      "w": "look",
      "ar": "شكل",
      "s": "The look of the lake surprised us."
    },
    "bee": {
      "w": "insect",
      "ar": "حشرة",
      "s": "An insect flew into the kitchen."
    },
    "bell": {
      "w": "alarm",
      "ar": "إنذار",
      "s": "The alarm rang twice."
    },
    "bomb": {
      "w": "weapon",
      "ar": "سلاح",
      "s": "The weapon was very old."
    },
    "border": {
      "w": "line",
      "ar": "خط",
      "s": "We crossed the line at night."
    },
    "bother": {
      "w": "trouble",
      "ar": "يزعج",
      "s": "Loud music troubles my neighbour."
    }
  },
  "b1d3p2": {
    "branch": {
      "w": "office",
      "ar": "مكتب",
      "s": "That office of the bank is new."
    },
    "brand": {
      "w": "name",
      "ar": "اسم",
      "s": "This name is popular in Egypt."
    },
    "brave": {
      "w": "courageous",
      "ar": "شجاع",
      "s": "She was courageous during the accident."
    },
    "breathe": {
      "w": "air",
      "ar": "هوا",
      "s": "Take air slowly."
    },
    "breathing": {
      "w": "air",
      "ar": "هوا",
      "s": "His air is heavy."
    },
    "bride": {
      "w": "wife",
      "ar": "مرات",
      "s": "The wife wore white."
    },
    "bubble": {
      "w": "ball",
      "ar": "كرة",
      "s": "Children love ball games."
    },
    "bury": {
      "w": "cover",
      "ar": "يغطي",
      "s": "They cover the dog in the garden."
    },
    "calm": {
      "w": "quiet",
      "ar": "هادي",
      "s": "Try to stay quiet."
    },
    "campaign": {
      "w": "plan",
      "ar": "خطة",
      "s": "The plan starts in May."
    }
  },
  "b1d3p3": {
    "campus": {
      "w": "school",
      "ar": "مدرسة",
      "s": "Our school is very green."
    },
    "candidate": {
      "w": "applicant",
      "ar": "متقدم",
      "s": "He is a strong applicant."
    },
    "cap": {
      "w": "hat",
      "ar": "طاقية",
      "s": "Put on your hat."
    },
    "captain": {
      "w": "leader",
      "ar": "قائد",
      "s": "The leader spoke to the team."
    },
    "careless": {
      "w": "thoughtless",
      "ar": "مش منتبه",
      "s": "A thoughtless mistake cost us the match."
    },
    "category": {
      "w": "group",
      "ar": "مجموعة",
      "s": "This group is easy."
    },
    "ceiling": {
      "w": "roof",
      "ar": "سطح",
      "s": "The roof is high."
    },
    "celebration": {
      "w": "party",
      "ar": "حفلة",
      "s": "The party lasted all night."
    },
    "central": {
      "w": "middle",
      "ar": "وسط",
      "s": "Our office is in middle Cairo."
    },
    "ceremony": {
      "w": "event",
      "ar": "مناسبة",
      "s": "The event was short."
    }
  },
  "b1d4p1": {
    "chain": {
      "w": "jewellery",
      "ar": "مجوهرات",
      "s": "She wore gold jewellery."
    },
    "challenge": {
      "w": "test",
      "ar": "اختبار",
      "s": "This job is a big test."
    },
    "champion": {
      "w": "winner",
      "ar": "فايز",
      "s": "He is the winner of Egypt."
    },
    "channel": {
      "w": "station",
      "ar": "محطة",
      "s": "Change the station, please."
    },
    "chapter": {
      "w": "part",
      "ar": "جزء",
      "s": "Read the first part."
    },
    "charge": {
      "w": "ask",
      "ar": "يطلب",
      "s": "They ask ten pounds for delivery."
    },
    "cheat": {
      "w": "lie",
      "ar": "يكدب",
      "s": "Do not lie in the exam."
    },
    "cheerful": {
      "w": "happy",
      "ar": "مبسوط",
      "s": "She is always happy."
    },
    "chemical": {
      "w": "substance",
      "ar": "مادة",
      "s": "This substance is dangerous."
    },
    "chest": {
      "w": "body",
      "ar": "جسم",
      "s": "He held the ball to his body."
    }
  },
  "b1d4p2": {
    "childhood": {
      "w": "early life",
      "ar": "أول الحياة",
      "s": "My early life was happy."
    },
    "claim": {
      "w": "say",
      "ar": "يقول",
      "s": "He says that he was at home."
    },
    "clause": {
      "w": "rule",
      "ar": "قاعدة",
      "s": "This rule is important."
    },
    "click": {
      "w": "press",
      "ar": "يدوس",
      "s": "Press the button twice."
    },
    "client": {
      "w": "customer",
      "ar": "عميل",
      "s": "Our customer is happy."
    },
    "cloth": {
      "w": "material",
      "ar": "خامة",
      "s": "Clean the table with a wet material."
    },
    "clue": {
      "w": "sign",
      "ar": "علامة",
      "s": "This sign helps the police."
    },
    "coal": {
      "w": "fuel",
      "ar": "وقود",
      "s": "Fuel is black."
    },
    "coin": {
      "w": "money",
      "ar": "فلوس",
      "s": "I found old money."
    },
    "collection": {
      "w": "group",
      "ar": "مجموعة",
      "s": "His money group is big."
    }
  },
  "b1d4p3": {
    "coloured": {
      "w": "bright",
      "ar": "فيه ألوان",
      "s": "I like bright shirts."
    },
    "combine": {
      "w": "join",
      "ar": "يضم",
      "s": "Join the two lists."
    },
    "commercial": {
      "w": "business",
      "ar": "شغل",
      "s": "This is a business project."
    },
    "commit": {
      "w": "promise",
      "ar": "يوعد",
      "s": "I promise to finish today."
    },
    "communication": {
      "w": "contact",
      "ar": "اتصال",
      "s": "Good contact is important."
    },
    "comparison": {
      "w": "contrast",
      "ar": "فرق",
      "s": "This contrast is fair."
    },
    "competitive": {
      "w": "tough",
      "ar": "صعب",
      "s": "The market is very tough."
    },
    "competitor": {
      "w": "rival",
      "ar": "منافس",
      "s": "Our main rival is strong."
    },
    "complaint": {
      "w": "report",
      "ar": "تقرير",
      "s": "I made a report about the food."
    },
    "complex": {
      "w": "difficult",
      "ar": "صعب",
      "s": "This problem is difficult."
    }
  },
  "b1d5p1": {
    "concentrate": {
      "w": "focus",
      "ar": "يركز",
      "s": "I cannot focus with this noise."
    },
    "conclude": {
      "w": "say",
      "ar": "يقول",
      "s": "The report says that prices are rising."
    },
    "conclusion": {
      "w": "end",
      "ar": "آخر",
      "s": "In the end, the plan works."
    },
    "confident": {
      "w": "sure",
      "ar": "متأكد",
      "s": "She is sure about the exam."
    },
    "confirm": {
      "w": "check",
      "ar": "يتأكد",
      "s": "Please check your booking."
    },
    "confuse": {
      "w": "mix",
      "ar": "يخلط",
      "s": "Do not mix the two words."
    },
    "confused": {
      "w": "lost",
      "ar": "تايه",
      "s": "I am lost about the time."
    },
    "connection": {
      "w": "link",
      "ar": "لينك",
      "s": "The link is slow."
    },
    "consequence": {
      "w": "result",
      "ar": "نتيجة",
      "s": "This is a result of the storm."
    },
    "consist": {
      "w": "include",
      "ar": "يشمل",
      "s": "The team includes five people."
    }
  },
  "b1d5p2": {
    "consume": {
      "w": "use",
      "ar": "يستخدم",
      "s": "We use too much sugar."
    },
    "consumer": {
      "w": "customer",
      "ar": "عميل",
      "s": "The customer wants lower prices."
    },
    "contact": {
      "w": "call",
      "ar": "يكلم",
      "s": "Call me tomorrow."
    },
    "container": {
      "w": "box",
      "ar": "صندوق",
      "s": "Put the food in this box."
    },
    "content": {
      "w": "text",
      "ar": "كلام",
      "s": "The text of the letter is clear."
    },
    "continuous": {
      "w": "endless",
      "ar": "مش بيخلص",
      "s": "This endless noise is tiring."
    },
    "contrast": {
      "w": "difference",
      "ar": "فرق",
      "s": "The difference is clear."
    },
    "convenient": {
      "w": "easy",
      "ar": "ساهل",
      "s": "Online shopping is easy."
    },
    "convince": {
      "w": "persuade",
      "ar": "يقنع",
      "s": "He persuaded me to stay."
    },
    "costume": {
      "w": "clothes",
      "ar": "هدوم",
      "s": "Her clothes were beautiful."
    }
  },
  "b1d5p3": {
    "cottage": {
      "w": "house",
      "ar": "بيت",
      "s": "They live in a small house."
    },
    "cotton": {
      "w": "cloth",
      "ar": "قماش",
      "s": "This shirt is cloth."
    },
    "countryside": {
      "w": "the country",
      "ar": "البلد",
      "s": "I love the country."
    },
    "court": {
      "w": "judge",
      "ar": "قاضي",
      "s": "The judge will decide tomorrow."
    },
    "covered": {
      "w": "full",
      "ar": "مليان",
      "s": "The road is full with snow."
    },
    "cruel": {
      "w": "unkind",
      "ar": "وحش",
      "s": "Do not be unkind to animals."
    },
    "cultural": {
      "w": "social",
      "ar": "اجتماعي",
      "s": "This is a social event."
    },
    "currency": {
      "w": "money",
      "ar": "فلوس",
      "s": "The money is the pound."
    },
    "current": {
      "w": "present",
      "ar": "دلوقتي",
      "s": "The present price is high."
    },
    "currently": {
      "w": "now",
      "ar": "دلوقتي",
      "s": "I am now working in Cairo."
    }
  },
  "b1d6p1": {
    "curtain": {
      "w": "blind",
      "ar": "ستارة",
      "s": "Please open the blind; the room is dark."
    },
    "custom": {
      "w": "habit",
      "ar": "عادة",
      "s": "It is a habit here to eat late."
    },
    "damage": {
      "w": "break",
      "ar": "يكسر",
      "s": "The storm can break the old roof."
    },
    "decade": {
      "w": "period",
      "ar": "فترة",
      "s": "She worked here for a period."
    },
    "decorate": {
      "w": "paint",
      "ar": "يدهن",
      "s": "We will paint the room this week."
    },
    "define": {
      "w": "explain",
      "ar": "يشرح",
      "s": "Can you explain this word for me?"
    },
    "definite": {
      "w": "clear",
      "ar": "واضح",
      "s": "We need a clear answer today."
    },
    "definition": {
      "w": "meaning",
      "ar": "معنى",
      "s": "The meaning of this word is simple."
    },
    "deliver": {
      "w": "send",
      "ar": "يبعت",
      "s": "They will send the table on Friday."
    },
    "departure": {
      "w": "leaving",
      "ar": "مغادرة",
      "s": "Our leaving is at six in the morning."
    }
  },
  "b1d6p2": {
    "despite": {
      "w": "notwithstanding",
      "ar": "بالرغم من",
      "s": "Notwithstanding the rain, we walked to the station."
    },
    "destination": {
      "w": "stop",
      "ar": "محطة",
      "s": "The bus reached its stop at noon."
    },
    "determine": {
      "w": "decide",
      "ar": "يقرر",
      "s": "We must decide the price before we sell."
    },
    "determined": {
      "w": "sure",
      "ar": "متأكد",
      "s": "He is sure to finish the course."
    },
    "development": {
      "w": "growth",
      "ar": "نمو",
      "s": "The growth of the city is fast."
    },
    "diagram": {
      "w": "drawing",
      "ar": "رسمة",
      "s": "Look at the drawing on page ten."
    },
    "diamond": {
      "w": "gem",
      "ar": "جوهرة",
      "s": "She wears a small gem ring."
    },
    "difficulty": {
      "w": "trouble",
      "ar": "مشكلة",
      "s": "I had trouble finding your house."
    },
    "directly": {
      "w": "straight",
      "ar": "على طول",
      "s": "Go straight to the manager and ask."
    },
    "dirt": {
      "w": "mud",
      "ar": "طين",
      "s": "There is mud on your shoes."
    }
  },
  "b1d6p3": {
    "disadvantage": {
      "w": "problem",
      "ar": "مشكلة",
      "s": "The only problem is the high price."
    },
    "disappointed": {
      "w": "unhappy",
      "ar": "مش مبسوط",
      "s": "I was unhappy with the film."
    },
    "disappointing": {
      "w": "weak",
      "ar": "ضعيف",
      "s": "The result was weak for the team."
    },
    "discount": {
      "w": "reduction",
      "ar": "تخفيض",
      "s": "They gave me a small reduction."
    },
    "dislike": {
      "w": "hate",
      "ar": "يكره",
      "s": "I hate waiting in long lines."
    },
    "divide": {
      "w": "cut",
      "ar": "يقطع",
      "s": "Please cut the cake into eight parts."
    },
    "documentary": {
      "w": "film",
      "ar": "فيلم",
      "s": "We watched a film about the sea."
    },
    "donate": {
      "w": "give",
      "ar": "يدي",
      "s": "I want to give these books to the school."
    },
    "doubt": {
      "w": "question",
      "ar": "سؤال",
      "s": "There is no question about the plan."
    },
    "dressed": {
      "w": "wearing",
      "ar": "لابس",
      "s": "She is wearing a blue coat."
    }
  },
  "b1d7p1": {
    "drum": {
      "w": "instrument",
      "ar": "آلة",
      "s": "He plays the instrument in a small band."
    },
    "drunk": {
      "w": "sick",
      "ar": "عيان",
      "s": "The driver was sick and the police stopped him."
    },
    "due": {
      "w": "arriving",
      "ar": "واصل",
      "s": "The train is arriving at nine."
    },
    "dust": {
      "w": "sand",
      "ar": "رمل",
      "s": "There is sand on the old books."
    },
    "duty": {
      "w": "job",
      "ar": "شغل",
      "s": "It is my job to help my family."
    },
    "earthquake": {
      "w": "storm",
      "ar": "عاصفة",
      "s": "The storm damaged many houses."
    },
    "eastern": {
      "w": "northern",
      "ar": "شمالي",
      "s": "The northern part of the city is quieter."
    },
    "economic": {
      "w": "financial",
      "ar": "مالي",
      "s": "The country faces a financial problem."
    },
    "economy": {
      "w": "market",
      "ar": "سوق",
      "s": "The market is growing slowly."
    },
    "edge": {
      "w": "side",
      "ar": "جنب",
      "s": "Do not stand at the side of the roof."
    }
  },
  "b1d7p2": {
    "editor": {
      "w": "writer",
      "ar": "كاتب",
      "s": "The writer read my article twice."
    },
    "educate": {
      "w": "teach",
      "ar": "يدرس",
      "s": "We must teach children about health."
    },
    "educated": {
      "w": "clever",
      "ar": "شاطر",
      "s": "She is a clever woman with two degrees."
    },
    "educational": {
      "w": "useful",
      "ar": "مفيد",
      "s": "This game is useful and fun."
    },
    "effective": {
      "w": "strong",
      "ar": "قوي",
      "s": "This medicine is very strong."
    },
    "effectively": {
      "w": "well",
      "ar": "كويس",
      "s": "The team worked well this week."
    },
    "effort": {
      "w": "attempt",
      "ar": "محاولة",
      "s": "He made a big attempt to help us."
    },
    "election": {
      "w": "vote",
      "ar": "تصويت",
      "s": "The vote will be next month."
    },
    "element": {
      "w": "part",
      "ar": "جزء",
      "s": "Trust is an important part in a team."
    },
    "embarrassed": {
      "w": "shy",
      "ar": "كسوف",
      "s": "I felt shy when I forgot his name."
    }
  },
  "b1d7p3": {
    "embarrassing": {
      "w": "bad",
      "ar": "وحش",
      "s": "It was a bad mistake."
    },
    "emergency": {
      "w": "accident",
      "ar": "حادثة",
      "s": "Call this number in an accident."
    },
    "emotion": {
      "w": "feeling",
      "ar": "إحساس",
      "s": "He speaks with strong feeling."
    },
    "employment": {
      "w": "work",
      "ar": "شغل",
      "s": "She found work in a small company."
    },
    "encourage": {
      "w": "help",
      "ar": "يساعد",
      "s": "My teacher will help me to try again."
    },
    "enemy": {
      "w": "rival",
      "ar": "منافس",
      "s": "He has no rival in this town."
    },
    "engaged": {
      "w": "married",
      "ar": "متجوز",
      "s": "My sister is married to a doctor."
    },
    "engineering": {
      "w": "science",
      "ar": "علم",
      "s": "He studies science at university."
    },
    "entertain": {
      "w": "welcome",
      "ar": "يرحب",
      "s": "We will welcome our guests with music."
    },
    "entertainment": {
      "w": "fun",
      "ar": "تسلية",
      "s": "The city has little fun for young people."
    }
  },
  "b1d8p1": {
    "entrance": {
      "w": "door",
      "ar": "باب",
      "s": "Wait for me at the door of the museum."
    },
    "entry": {
      "w": "access",
      "ar": "دخول",
      "s": "The access to the garden is free today."
    },
    "environmental": {
      "w": "big",
      "ar": "كبير",
      "s": "This is a big problem."
    },
    "episode": {
      "w": "part",
      "ar": "جزء",
      "s": "I watched the last part of the series."
    },
    "equal": {
      "w": "same",
      "ar": "نفس",
      "s": "All the players had the same chance."
    },
    "equally": {
      "w": "both",
      "ar": "الاتنين",
      "s": "The two rooms are both big."
    },
    "escape": {
      "w": "leave",
      "ar": "يخرج",
      "s": "The bird tried to leave the cage."
    },
    "essential": {
      "w": "important",
      "ar": "مهم",
      "s": "Water is important for life."
    },
    "eventually": {
      "w": "finally",
      "ar": "في الآخر",
      "s": "He finally found the right street."
    },
    "examine": {
      "w": "check",
      "ar": "يكشف",
      "s": "The doctor will check my back."
    }
  },
  "b1d8p2": {
    "exchange": {
      "w": "change",
      "ar": "يغير",
      "s": "We can change the shirt for a bigger one."
    },
    "excitement": {
      "w": "joy",
      "ar": "فرحة",
      "s": "There was great joy before the match."
    },
    "exhibition": {
      "w": "show",
      "ar": "معرض",
      "s": "The art show opens on Sunday."
    },
    "expand": {
      "w": "grow",
      "ar": "يكبر",
      "s": "The company wants to grow into Egypt."
    },
    "expected": {
      "w": "planned",
      "ar": "مخطط",
      "s": "The planned price was too high."
    },
    "expedition": {
      "w": "trip",
      "ar": "رحلة",
      "s": "They joined a trip to the desert."
    },
    "experienced": {
      "w": "skilled",
      "ar": "ماهر",
      "s": "She is a skilled teacher."
    },
    "explode": {
      "w": "burn",
      "ar": "يحترق",
      "s": "The old battery can burn in the heat."
    },
    "explore": {
      "w": "see",
      "ar": "يشوف",
      "s": "We want to see the old market."
    },
    "explosion": {
      "w": "fire",
      "ar": "حريق",
      "s": "The fire broke every window."
    }
  },
  "b1d8p3": {
    "export": {
      "w": "sell",
      "ar": "يبيع",
      "s": "Egypt will sell more fruit this year."
    },
    "fairly": {
      "w": "quite",
      "ar": "إلى حد ما",
      "s": "The test was quite easy."
    },
    "familiar": {
      "w": "known",
      "ar": "معروف",
      "s": "Your face looks known to me."
    },
    "fancy": {
      "w": "nice",
      "ar": "حلو",
      "s": "They had dinner in a nice restaurant."
    },
    "fascinating": {
      "w": "amazing",
      "ar": "مبهر",
      "s": "The story of the city is amazing."
    },
    "fashionable": {
      "w": "modern",
      "ar": "حديث",
      "s": "She wears modern clothes."
    },
    "fasten": {
      "w": "tie",
      "ar": "يربط",
      "s": "Please tie your seat belt."
    },
    "favour": {
      "w": "service",
      "ar": "خدمة",
      "s": "Can you do me a service today?"
    },
    "fence": {
      "w": "wall",
      "ar": "سور",
      "s": "The dog jumped over the wall."
    },
    "fighting": {
      "w": "war",
      "ar": "حرب",
      "s": "The war stopped after two days."
    }
  },
  "b1d9p1": {
    "file": {
      "w": "document",
      "ar": "مستند",
      "s": "Please save the document on your computer."
    },
    "financial": {
      "w": "economic",
      "ar": "اقتصادي",
      "s": "The company has an economic problem."
    },
    "fitness": {
      "w": "health",
      "ar": "صحة",
      "s": "He goes to the gym for health."
    },
    "fixed": {
      "w": "set",
      "ar": "ثابت",
      "s": "The table has a set price."
    },
    "flag": {
      "w": "banner",
      "ar": "راية",
      "s": "The banner of Egypt is red, white and black."
    },
    "flood": {
      "w": "storm",
      "ar": "عاصفة",
      "s": "The heavy rain caused a storm."
    },
    "flour": {
      "w": "powder",
      "ar": "بودرة",
      "s": "We need powder to make bread."
    },
    "flow": {
      "w": "speed",
      "ar": "سرعة",
      "s": "The speed of the river is strong today."
    },
    "fold": {
      "w": "arrange",
      "ar": "يرتب",
      "s": "Please arrange your clothes before you travel."
    },
    "folk": {
      "w": "traditional",
      "ar": "تقليدي",
      "s": "I like traditional music."
    }
  },
  "b1d9p2": {
    "force": {
      "w": "push",
      "ar": "يزق",
      "s": "Do not push the door; it is old."
    },
    "forever": {
      "w": "always",
      "ar": "دايماً",
      "s": "I will remember this day always."
    },
    "frame": {
      "w": "box",
      "ar": "صندوق",
      "s": "Put the photo in a wooden box."
    },
    "freeze": {
      "w": "cool",
      "ar": "يبرد",
      "s": "Water will cool in this cold weather."
    },
    "frequently": {
      "w": "often",
      "ar": "كتير",
      "s": "He visits his mother often."
    },
    "friendship": {
      "w": "relation",
      "ar": "علاقة",
      "s": "Their relation started at school."
    },
    "frighten": {
      "w": "scare",
      "ar": "يخوف",
      "s": "The loud noise can scare the baby."
    },
    "frightened": {
      "w": "scared",
      "ar": "خايف",
      "s": "She was scared of the dark."
    },
    "frightening": {
      "w": "scary",
      "ar": "مخيف",
      "s": "It was a scary night."
    },
    "frozen": {
      "w": "cold",
      "ar": "بارد",
      "s": "The lake is cold in winter."
    }
  },
  "b1d9p3": {
    "fry": {
      "w": "cook",
      "ar": "يطبخ",
      "s": "I will cook the fish for dinner."
    },
    "fuel": {
      "w": "petrol",
      "ar": "بنزين",
      "s": "The price of petrol is higher now."
    },
    "function": {
      "w": "job",
      "ar": "شغل",
      "s": "What is the job of this button?"
    },
    "fur": {
      "w": "hair",
      "ar": "شعر",
      "s": "The cat has soft hair."
    },
    "garage": {
      "w": "parking",
      "ar": "باركينج",
      "s": "The car is in the parking."
    },
    "gather": {
      "w": "meet",
      "ar": "يتقابل",
      "s": "We meet in the garden every Friday."
    },
    "generally": {
      "w": "usually",
      "ar": "عادة",
      "s": "The weather is usually hot here."
    },
    "generation": {
      "w": "group",
      "ar": "مجموعة",
      "s": "My group grew up with phones."
    },
    "generous": {
      "w": "kind",
      "ar": "طيب",
      "s": "He is a kind man with his time."
    },
    "gentle": {
      "w": "soft",
      "ar": "هادي",
      "s": "Be soft with the small child."
    }
  },
  "b1d10p1": {
    "ghost": {
      "w": "spirit",
      "ar": "روح",
      "s": "The children say there is a spirit in the old house."
    },
    "giant": {
      "w": "huge",
      "ar": "ضخم",
      "s": "A huge tree stands in front of the school."
    },
    "glad": {
      "w": "happy",
      "ar": "مبسوط",
      "s": "I am happy to see you again."
    },
    "global": {
      "w": "worldwide",
      "ar": "عالمي",
      "s": "This is a worldwide problem, not only ours."
    },
    "glove": {
      "w": "shoe",
      "ar": "جزمة",
      "s": "He lost one shoe in the snow."
    },
    "goods": {
      "w": "things",
      "ar": "حاجات",
      "s": "The things arrived at the shop this morning."
    },
    "grade": {
      "w": "mark",
      "ar": "درجة",
      "s": "She got a good mark in maths."
    },
    "graduate": {
      "w": "finish",
      "ar": "يخلص",
      "s": "My brother will finish next year."
    },
    "grain": {
      "w": "seed",
      "ar": "بذرة",
      "s": "Rice is a cheap seed in our country."
    },
    "grateful": {
      "w": "thankful",
      "ar": "شاكر",
      "s": "I am thankful for your help."
    }
  },
  "b1d10p2": {
    "growth": {
      "w": "rise",
      "ar": "ارتفاع",
      "s": "The rise of the company surprised everyone."
    },
    "guard": {
      "w": "policeman",
      "ar": "عسكري",
      "s": "A policeman stands at the gate all night."
    },
    "guilty": {
      "w": "wrong",
      "ar": "غلطان",
      "s": "The court said he is wrong."
    },
    "hang": {
      "w": "put",
      "ar": "يحط",
      "s": "Please put your coat behind the door."
    },
    "happiness": {
      "w": "joy",
      "ar": "فرحة",
      "s": "Money is not the only way to joy."
    },
    "hardly": {
      "w": "rarely",
      "ar": "قليل",
      "s": "I rarely sleep when I travel."
    },
    "headline": {
      "w": "title",
      "ar": "عنوان",
      "s": "The title was on every newspaper."
    },
    "heating": {
      "w": "heater",
      "ar": "دفاية",
      "s": "The heater is not working in my room."
    },
    "heavily": {
      "w": "hard",
      "ar": "بقوة",
      "s": "It rained hard all night."
    },
    "helicopter": {
      "w": "plane",
      "ar": "طيارة",
      "s": "A plane flew over the village."
    }
  },
  "b1d10p3": {
    "highlight": {
      "w": "mark",
      "ar": "يعلّم",
      "s": "Please mark the important words."
    },
    "highly": {
      "w": "very",
      "ar": "جداً",
      "s": "She is a very skilled engineer."
    },
    "hire": {
      "w": "employ",
      "ar": "يوظف",
      "s": "They will employ two new drivers."
    },
    "historic": {
      "w": "great",
      "ar": "عظيم",
      "s": "This is a great day for the country."
    },
    "historical": {
      "w": "old",
      "ar": "قديم",
      "s": "He writes old books about Egypt."
    },
    "honest": {
      "w": "fair",
      "ar": "منصف",
      "s": "Be fair with me about the price."
    },
    "horrible": {
      "w": "terrible",
      "ar": "فظيع",
      "s": "The smell in the street was terrible."
    },
    "horror": {
      "w": "fear",
      "ar": "خوف",
      "s": "She watched the film with fear."
    },
    "host": {
      "w": "owner",
      "ar": "صاحب",
      "s": "Our owner cooked dinner for ten people."
    },
    "hunt": {
      "w": "search",
      "ar": "يدور",
      "s": "They go to search in the desert in winter."
    }
  },
  "b1d11p1": {
    "hurricane": {
      "w": "storm",
      "ar": "عاصفة",
      "s": "The storm destroyed the small port."
    },
    "hurry": {
      "w": "rush",
      "ar": "عجلة",
      "s": "I am in a rush this morning."
    },
    "identity": {
      "w": "name",
      "ar": "اسم",
      "s": "Please show your name card at the gate."
    },
    "ignore": {
      "w": "forget",
      "ar": "ينسى",
      "s": "Do not forget the doctor advice."
    },
    "illegal": {
      "w": "wrong",
      "ar": "غلط",
      "s": "It is wrong to park here."
    },
    "imaginary": {
      "w": "fake",
      "ar": "مزيف",
      "s": "The child has a fake friend."
    },
    "immediate": {
      "w": "quick",
      "ar": "سريع",
      "s": "We need a quick answer."
    },
    "immigrant": {
      "w": "foreigner",
      "ar": "أجنبي",
      "s": "He is a foreigner from Sudan."
    },
    "impact": {
      "w": "effect",
      "ar": "تأثير",
      "s": "The new road had a big effect on the town."
    },
    "import": {
      "w": "bring",
      "ar": "يجيب",
      "s": "We bring wheat from other countries."
    }
  },
  "b1d11p2": {
    "importance": {
      "w": "value",
      "ar": "قيمة",
      "s": "The value of sleep is clear."
    },
    "impression": {
      "w": "feeling",
      "ar": "إحساس",
      "s": "He gave a good feeling at the interview."
    },
    "impressive": {
      "w": "strong",
      "ar": "قوي",
      "s": "Her work is strong for a beginner."
    },
    "improvement": {
      "w": "change",
      "ar": "تغيير",
      "s": "I can see a change in your English."
    },
    "incredibly": {
      "w": "very",
      "ar": "جداً",
      "s": "The food was very good."
    },
    "indeed": {
      "w": "really",
      "ar": "فعلاً",
      "s": "It is really a difficult question."
    },
    "indicate": {
      "w": "show",
      "ar": "يوضح",
      "s": "The sign can show the way to the beach."
    },
    "indirect": {
      "w": "hidden",
      "ar": "مخفي",
      "s": "He gave a hidden answer."
    },
    "indoor": {
      "w": "home",
      "ar": "بيتي",
      "s": "We played a home game because of the rain."
    },
    "indoors": {
      "w": "inside",
      "ar": "جوه",
      "s": "Stay inside until the storm ends."
    }
  },
  "b1d11p3": {
    "influence": {
      "w": "effect",
      "ar": "تأثير",
      "s": "Friends have a strong effect on children."
    },
    "ingredient": {
      "w": "part",
      "ar": "جزء",
      "s": "Salt is the main part in this dish."
    },
    "injure": {
      "w": "hurt",
      "ar": "يأذي",
      "s": "The fall can hurt your back."
    },
    "injured": {
      "w": "wounded",
      "ar": "مجروح",
      "s": "Two people were wounded in the accident."
    },
    "innocent": {
      "w": "clean",
      "ar": "نضيف",
      "s": "The court found him clean."
    },
    "intelligence": {
      "w": "information",
      "ar": "معلومات",
      "s": "She works in information for the army."
    },
    "intend": {
      "w": "plan",
      "ar": "يخطط",
      "s": "I plan to finish the course this year."
    },
    "intention": {
      "w": "plan",
      "ar": "خطة",
      "s": "My plan is to help, not to judge."
    },
    "invest": {
      "w": "put",
      "ar": "يحط",
      "s": "They want to put in a small shop."
    },
    "investigate": {
      "w": "check",
      "ar": "يكشف",
      "s": "The police will check the case."
    }
  },
  "b1d12p1": {
    "involved": {
      "w": "busy",
      "ar": "مشغول",
      "s": "She is busy in a new project."
    },
    "iron": {
      "w": "steel",
      "ar": "صلب",
      "s": "This gate is made of steel."
    },
    "issue": {
      "w": "problem",
      "ar": "مشكلة",
      "s": "The main problem is the price."
    },
    "journal": {
      "w": "notebook",
      "ar": "دفتر",
      "s": "She writes in a notebook every night."
    },
    "judge": {
      "w": "blame",
      "ar": "يلوم",
      "s": "Do not blame people by their clothes."
    },
    "keen": {
      "w": "ready",
      "ar": "مستعد",
      "s": "He is ready to learn English."
    },
    "keyboard": {
      "w": "laptop",
      "ar": "لابتوب",
      "s": "My laptop is not working."
    },
    "kick": {
      "w": "hit",
      "ar": "يضرب",
      "s": "Do not hit the ball inside the house."
    },
    "killing": {
      "w": "death",
      "ar": "موت",
      "s": "The death of the birds worried the village."
    },
    "kiss": {
      "w": "hug",
      "ar": "حضن",
      "s": "She gave her son a hug."
    }
  },
  "b1d12p2": {
    "label": {
      "w": "tag",
      "ar": "لافتة",
      "s": "Read the tag before you drink it."
    },
    "laboratory": {
      "w": "lab",
      "ar": "معمل",
      "s": "The samples are in the lab."
    },
    "lack": {
      "w": "shortage",
      "ar": "نقص",
      "s": "The shortage of water is a real problem."
    },
    "latest": {
      "w": "recent",
      "ar": "حديث",
      "s": "This is the recent news from Cairo."
    },
    "lay": {
      "w": "put",
      "ar": "يحط",
      "s": "Please put the plates on the table."
    },
    "layer": {
      "w": "cover",
      "ar": "غطاء",
      "s": "The cake has a thick cover of cream."
    },
    "leading": {
      "w": "main",
      "ar": "رئيسي",
      "s": "She plays a main role in the company."
    },
    "leaf": {
      "w": "flower",
      "ar": "زهرة",
      "s": "A green flower fell on the car."
    },
    "leather": {
      "w": "cloth",
      "ar": "قماش",
      "s": "He bought a cloth bag."
    },
    "legal": {
      "w": "official",
      "ar": "رسمي",
      "s": "Is this contract official?"
    }
  },
  "b1d12p3": {
    "leisure": {
      "w": "free",
      "ar": "فاضي",
      "s": "He reads in his free time."
    },
    "length": {
      "w": "size",
      "ar": "مقاس",
      "s": "What is the size of the room?"
    },
    "limit": {
      "w": "rule",
      "ar": "قاعدة",
      "s": "There is a rule on how much you can carry."
    },
    "lip": {
      "w": "mouth",
      "ar": "بق",
      "s": "He cut his mouth while he was eating."
    },
    "liquid": {
      "w": "drink",
      "ar": "شرب",
      "s": "Water is a drink."
    },
    "literature": {
      "w": "books",
      "ar": "كتب",
      "s": "She studies English books."
    },
    "living": {
      "w": "life",
      "ar": "حياة",
      "s": "The cost of life is high here."
    },
    "locate": {
      "w": "find",
      "ar": "يلاقي",
      "s": "We cannot find the keys."
    },
    "located": {
      "w": "situated",
      "ar": "موجود",
      "s": "The hotel is situated near the sea."
    },
    "location": {
      "w": "place",
      "ar": "مكان",
      "s": "The place of the school is good."
    }
  },
  "b1d13p1": {
    "lonely": {
      "w": "alone",
      "ar": "لوحده",
      "s": "He felt alone in the new city."
    },
    "loss": {
      "w": "end",
      "ar": "نهاية",
      "s": "The end of his job was hard."
    },
    "luxury": {
      "w": "extra",
      "ar": "زيادة",
      "s": "A car is an extra for most people."
    },
    "mad": {
      "w": "angry",
      "ar": "غضبان",
      "s": "He was angry when he saw the bill."
    },
    "magic": {
      "w": "trick",
      "ar": "خدعة",
      "s": "The children love trick shows."
    },
    "mainly": {
      "w": "mostly",
      "ar": "أغلبه",
      "s": "The room is mostly used for study."
    },
    "mall": {
      "w": "market",
      "ar": "سوق",
      "s": "We met at the new market."
    },
    "management": {
      "w": "bosses",
      "ar": "المدراء",
      "s": "The bosses will meet on Monday."
    },
    "marketing": {
      "w": "sales",
      "ar": "مبيعات",
      "s": "She works in sales for a phone company."
    },
    "marriage": {
      "w": "wedding",
      "ar": "فرح",
      "s": "Their wedding is ten years old."
    }
  },
  "b1d13p2": {
    "meanwhile": {
      "w": "then",
      "ar": "بعدين",
      "s": "I cooked the food; then he cleaned the room."
    },
    "measure": {
      "w": "check",
      "ar": "يقيس",
      "s": "Please check the window before we buy curtains."
    },
    "medium": {
      "w": "small",
      "ar": "صغير",
      "s": "I want a small coffee, please."
    },
    "mental": {
      "w": "brain",
      "ar": "مخ",
      "s": "Sleep is important for brain health."
    },
    "mess": {
      "w": "disaster",
      "ar": "كارثة",
      "s": "The kitchen is a disaster after dinner."
    },
    "mild": {
      "w": "soft",
      "ar": "هادي",
      "s": "The winter here is soft."
    },
    "mix": {
      "w": "stir",
      "ar": "يقلب",
      "s": "Stir the eggs with the flour."
    },
    "mixture": {
      "w": "mix",
      "ar": "خليط",
      "s": "This mix needs more salt."
    },
    "mood": {
      "w": "state",
      "ar": "حالة",
      "s": "He is in a good state today."
    },
    "mud": {
      "w": "dirt",
      "ar": "وسخ",
      "s": "My shoes are full of dirt."
    }
  },
  "b1d13p3": {
    "murder": {
      "w": "killing",
      "ar": "قتل",
      "s": "The police are looking into the killing."
    },
    "muscle": {
      "w": "nerve",
      "ar": "عصب",
      "s": "He pulled a nerve in his leg."
    },
    "mystery": {
      "w": "secret",
      "ar": "سر",
      "s": "The old house is a secret to everyone."
    },
    "nail": {
      "w": "pin",
      "ar": "دبوس",
      "s": "I need a pin to hang this picture."
    },
    "narrative": {
      "w": "story",
      "ar": "قصة",
      "s": "The story of the film is simple."
    },
    "nation": {
      "w": "country",
      "ar": "بلد",
      "s": "The whole country watched the match."
    },
    "native": {
      "w": "local",
      "ar": "محلي",
      "s": "She is a local speaker of Arabic."
    },
    "naturally": {
      "w": "easily",
      "ar": "بسهولة",
      "s": "He speaks English easily."
    },
    "necessarily": {
      "w": "always",
      "ar": "دايماً",
      "s": "Cheap is not always bad."
    },
    "needle": {
      "w": "tool",
      "ar": "أداة",
      "s": "The nurse used a clean tool."
    }
  },
  "b1d14p1": {
    "neighbourhood": {
      "w": "area",
      "ar": "منطقة",
      "s": "Our area is quiet at night."
    },
    "net": {
      "w": "fence",
      "ar": "سور",
      "s": "The ball hit the fence."
    },
    "nor": {
      "w": "or",
      "ar": "أو",
      "s": "He does not smoke or drink."
    },
    "northern": {
      "w": "upper",
      "ar": "أعلى",
      "s": "The upper part of the country is cooler in summer."
    },
    "nuclear": {
      "w": "atomic",
      "ar": "ذرّي",
      "s": "The country built an atomic station."
    },
    "obvious": {
      "w": "clear",
      "ar": "واضح",
      "s": "The mistake was clear to everyone."
    },
    "obviously": {
      "w": "clearly",
      "ar": "بوضوح",
      "s": "He was clearly tired."
    },
    "occasion": {
      "w": "event",
      "ar": "حدث",
      "s": "It is a special event for the family."
    },
    "occur": {
      "w": "happen",
      "ar": "يحصل",
      "s": "Accidents can happen on this road."
    },
    "odd": {
      "w": "strange",
      "ar": "غريب",
      "s": "It is strange that he did not call."
    }
  },
  "b1d14p2": {
    "official": {
      "w": "formal",
      "ar": "رسمي",
      "s": "This is a formal letter from the bank."
    },
    "old-fashioned": {
      "w": "classic",
      "ar": "كلاسيك",
      "s": "My grandfather has a classic phone."
    },
    "operation": {
      "w": "surgery",
      "ar": "عملية جراحية",
      "s": "The surgery will be next week."
    },
    "organized": {
      "w": "planned",
      "ar": "مخطط",
      "s": "The event was well planned."
    },
    "organizer": {
      "w": "manager",
      "ar": "مدير",
      "s": "The manager called me this morning."
    },
    "originally": {
      "w": "once",
      "ar": "زمان",
      "s": "The building was once a school."
    },
    "ought": {
      "w": "should",
      "ar": "لازم",
      "s": "You should see a doctor."
    },
    "ours": {
      "w": "mine",
      "ar": "بتاعي",
      "s": "This table is mine."
    },
    "outdoor": {
      "w": "open",
      "ar": "مفتوح",
      "s": "We had an open party."
    },
    "outdoors": {
      "w": "outside",
      "ar": "بره",
      "s": "The children play outside every day."
    }
  },
  "b1d14p3": {
    "package": {
      "w": "box",
      "ar": "علبة",
      "s": "A box arrived for you this morning."
    },
    "painful": {
      "w": "sore",
      "ar": "موجع",
      "s": "The cut on my hand is sore."
    },
    "pale": {
      "w": "white",
      "ar": "أبيض",
      "s": "You look white; sit down please."
    },
    "pan": {
      "w": "pot",
      "ar": "حلة",
      "s": "Put the oil in the pot."
    },
    "participate": {
      "w": "join",
      "ar": "ينضم",
      "s": "I want to join in the competition."
    },
    "particularly": {
      "w": "especially",
      "ar": "بالذات",
      "s": "The test was hard, especially the last part."
    },
    "passion": {
      "w": "love",
      "ar": "حب",
      "s": "She has a love for drawing."
    },
    "path": {
      "w": "road",
      "ar": "طريق",
      "s": "Follow this road to the river."
    },
    "payment": {
      "w": "money",
      "ar": "فلوس",
      "s": "The money is due on Friday."
    },
    "peaceful": {
      "w": "quiet",
      "ar": "هادي",
      "s": "The village is quiet in the morning."
    }
  },
  "b1d15p1": {
    "percentage": {
      "w": "number",
      "ar": "رقم",
      "s": "A high number of students passed the test."
    },
    "perfectly": {
      "w": "well",
      "ar": "كويس",
      "s": "The plan worked well."
    },
    "performance": {
      "w": "show",
      "ar": "عرض",
      "s": "Her show in the match was strong."
    },
    "personally": {
      "w": "honestly",
      "ar": "بصراحة",
      "s": "Honestly, I prefer the small shop."
    },
    "persuade": {
      "w": "convince",
      "ar": "يقنع",
      "s": "I will try to convince him to come."
    },
    "photographer": {
      "w": "artist",
      "ar": "فنان",
      "s": "An artist took pictures at the wedding."
    },
    "photography": {
      "w": "art",
      "ar": "فن",
      "s": "She studies art at college."
    },
    "pin": {
      "w": "nail",
      "ar": "مسمار",
      "s": "Hold the paper with a nail."
    },
    "pipe": {
      "w": "tube",
      "ar": "أنبوب",
      "s": "There is a water tube under the street."
    },
    "planning": {
      "w": "thinking",
      "ar": "تفكير",
      "s": "Good thinking saves a lot of time."
    }
  },
  "b1d15p2": {
    "pleasant": {
      "w": "nice",
      "ar": "لطيف",
      "s": "We had a nice evening at the cafe."
    },
    "pleasure": {
      "w": "honour",
      "ar": "شرف",
      "s": "It is an honour to meet you."
    },
    "plenty": {
      "w": "much",
      "ar": "كتير",
      "s": "There is much time before the train."
    },
    "plot": {
      "w": "story",
      "ar": "قصة",
      "s": "The story of the book is very simple."
    },
    "plus": {
      "w": "and",
      "ar": "و",
      "s": "Two and three is five."
    },
    "podcast": {
      "w": "radio",
      "ar": "راديو",
      "s": "I listen to a radio on my way to work."
    },
    "poem": {
      "w": "song",
      "ar": "أغنية",
      "s": "He wrote a short song about the sea."
    },
    "poet": {
      "w": "writer",
      "ar": "كاتب",
      "s": "She is a famous writer in Egypt."
    },
    "poetry": {
      "w": "writing",
      "ar": "كتابة",
      "s": "He reads Arabic writing every night."
    },
    "poison": {
      "w": "drug",
      "ar": "دوا",
      "s": "The drug is dangerous for children."
    }
  },
  "b1d15p3": {
    "poisonous": {
      "w": "dangerous",
      "ar": "خطير",
      "s": "This plant is dangerous; do not touch it."
    },
    "policy": {
      "w": "rule",
      "ar": "قاعدة",
      "s": "The company changed its rule last month."
    },
    "political": {
      "w": "public",
      "ar": "عام",
      "s": "They talked about public news all evening."
    },
    "politician": {
      "w": "leader",
      "ar": "قائد",
      "s": "The leader spoke for an hour."
    },
    "politics": {
      "w": "government",
      "ar": "حكومة",
      "s": "He never talks about government at work."
    },
    "port": {
      "w": "harbour",
      "ar": "ميناء",
      "s": "The ship left the harbour at dawn."
    },
    "portrait": {
      "w": "picture",
      "ar": "صورة",
      "s": "A picture of his mother hangs in the hall."
    },
    "possibly": {
      "w": "maybe",
      "ar": "يمكن",
      "s": "We will maybe travel next week."
    },
    "pot": {
      "w": "pan",
      "ar": "مقلاة",
      "s": "Boil the water in this pan."
    },
    "pour": {
      "w": "serve",
      "ar": "يقدم",
      "s": "Please serve the tea for the guests."
    }
  },
  "b1d16p1": {
    "poverty": {
      "w": "need",
      "ar": "حاجة",
      "s": "Many families live in need here."
    },
    "powder": {
      "w": "sugar",
      "ar": "سكر",
      "s": "Add the sugar to a glass of water."
    },
    "powerful": {
      "w": "strong",
      "ar": "قوي",
      "s": "This is a strong car."
    },
    "practical": {
      "w": "useful",
      "ar": "مفيد",
      "s": "We need a useful solution, not a long talk."
    },
    "pray": {
      "w": "ask",
      "ar": "يطلب",
      "s": "They ask in the small mosque near the market."
    },
    "prayer": {
      "w": "call",
      "ar": "أذان",
      "s": "The call starts at five."
    },
    "prediction": {
      "w": "guess",
      "ar": "تخمين",
      "s": "His guess about the match was right."
    },
    "prepared": {
      "w": "ready",
      "ar": "جاهز",
      "s": "I am ready for the interview."
    },
    "presentation": {
      "w": "talk",
      "ar": "محاضرة",
      "s": "She gave a short talk about the plan."
    },
    "press": {
      "w": "push",
      "ar": "يزق",
      "s": "Push this button to open the door."
    }
  },
  "b1d16p2": {
    "pressure": {
      "w": "stress",
      "ar": "ضغط",
      "s": "He works under a lot of stress."
    },
    "pretend": {
      "w": "say",
      "ar": "يقول",
      "s": "Do not say that you did not hear me."
    },
    "previous": {
      "w": "last",
      "ar": "آخر",
      "s": "My last job was in a bank."
    },
    "previously": {
      "w": "earlier",
      "ar": "قبل كده",
      "s": "She earlier worked in a hotel."
    },
    "priest": {
      "w": "father",
      "ar": "أب",
      "s": "The father spoke to the family."
    },
    "primary": {
      "w": "first",
      "ar": "أول",
      "s": "My son is in first school."
    },
    "prince": {
      "w": "king",
      "ar": "ملك",
      "s": "The king visited the new hospital."
    },
    "princess": {
      "w": "queen",
      "ar": "ملكة",
      "s": "The queen opened the exhibition."
    },
    "printing": {
      "w": "writing",
      "ar": "كتابة",
      "s": "The writing of the books takes two days."
    },
    "prisoner": {
      "w": "criminal",
      "ar": "مجرم",
      "s": "The criminal asked for a lawyer."
    }
  },
  "b1d16p3": {
    "private": {
      "w": "personal",
      "ar": "شخصي",
      "s": "This is a personal letter, please do not read it."
    },
    "producer": {
      "w": "maker",
      "ar": "صانع",
      "s": "The maker of the film lives in Cairo."
    },
    "production": {
      "w": "making",
      "ar": "تصنيع",
      "s": "The making of oil is lower this year."
    },
    "profession": {
      "w": "job",
      "ar": "شغل",
      "s": "Teaching is a hard job."
    },
    "profit": {
      "w": "gain",
      "ar": "مكسب",
      "s": "The shop made a small gain this month."
    },
    "promote": {
      "w": "raise",
      "ar": "يرفع",
      "s": "They want to raise her to manager."
    },
    "proper": {
      "w": "good",
      "ar": "كويس",
      "s": "We need a good table for the meeting."
    },
    "properly": {
      "w": "well",
      "ar": "كويس",
      "s": "Please do the work well."
    },
    "property": {
      "w": "building",
      "ar": "مبنى",
      "s": "He bought a building near the river."
    },
    "protest": {
      "w": "object",
      "ar": "يعترض",
      "s": "The workers will object outside the factory."
    }
  },
  "b1d17p1": {
    "proud": {
      "w": "pleased",
      "ar": "مبسوط",
      "s": "I am pleased with my sister."
    },
    "prove": {
      "w": "show",
      "ar": "يوضح",
      "s": "He must show that he paid."
    },
    "punish": {
      "w": "blame",
      "ar": "يلوم",
      "s": "The school will blame cheating."
    },
    "punishment": {
      "w": "penalty",
      "ar": "غرامة",
      "s": "The penalty was too hard."
    },
    "qualification": {
      "w": "certificate",
      "ar": "شهادة",
      "s": "She has a certificate in design."
    },
    "qualified": {
      "w": "trained",
      "ar": "متدرب",
      "s": "He is trained for this job."
    },
    "qualify": {
      "w": "enter",
      "ar": "يدخل",
      "s": "You must pass the test to enter."
    },
    "queue": {
      "w": "line",
      "ar": "صف",
      "s": "There was a long line at the bank."
    },
    "quit": {
      "w": "leave",
      "ar": "يسيب",
      "s": "He wants to leave his job."
    },
    "quotation": {
      "w": "price",
      "ar": "سعر",
      "s": "The price for the work is high."
    }
  },
  "b1d17p2": {
    "quote": {
      "w": "say",
      "ar": "يقول",
      "s": "Can you say the price for me?"
    },
    "racing": {
      "w": "running",
      "ar": "جري",
      "s": "He watches running every Sunday."
    },
    "range": {
      "w": "choice",
      "ar": "اختيار",
      "s": "The shop has a wide choice of shoes."
    },
    "rare": {
      "w": "unusual",
      "ar": "غير عادي",
      "s": "This bird is unusual in Egypt."
    },
    "rarely": {
      "w": "seldom",
      "ar": "قليل",
      "s": "I seldom eat outside."
    },
    "reaction": {
      "w": "answer",
      "ar": "رد",
      "s": "His answer was calm."
    },
    "reality": {
      "w": "truth",
      "ar": "حقيقة",
      "s": "The truth is harder than the plan."
    },
    "receipt": {
      "w": "paper",
      "ar": "ورقة",
      "s": "Keep the paper for the warranty."
    },
    "recommendation": {
      "w": "letter",
      "ar": "خطاب",
      "s": "I wrote a letter for her."
    },
    "reference": {
      "w": "proof",
      "ar": "إثبات",
      "s": "Please send a proof from your old job."
    }
  },
  "b1d17p3": {
    "reflect": {
      "w": "show",
      "ar": "يوضح",
      "s": "The water can show the light."
    },
    "regularly": {
      "w": "often",
      "ar": "كتير",
      "s": "He exercises often."
    },
    "reject": {
      "w": "refuse",
      "ar": "يرفض",
      "s": "They will refuse the offer."
    },
    "relate": {
      "w": "connect",
      "ar": "يوصل",
      "s": "I cannot connect this story to the facts."
    },
    "related": {
      "w": "connected",
      "ar": "متصل",
      "s": "These two problems are connected."
    },
    "relation": {
      "w": "link",
      "ar": "علاقة",
      "s": "Our link with the shop is good."
    },
    "relative": {
      "w": "cousin",
      "ar": "ابن عم",
      "s": "A cousin of mine lives in Aswan."
    },
    "relaxed": {
      "w": "calm",
      "ar": "هادي",
      "s": "He looked calm before the exam."
    },
    "relaxing": {
      "w": "quiet",
      "ar": "هادي",
      "s": "The music is quiet."
    },
    "release": {
      "w": "publish",
      "ar": "ينشر",
      "s": "They will publish the new film in May."
    }
  },
  "b1d18p1": {
    "reliable": {
      "w": "trusted",
      "ar": "موثوق",
      "s": "He is a trusted friend."
    },
    "religion": {
      "w": "faith",
      "ar": "إيمان",
      "s": "Faith is a personal matter."
    },
    "religious": {
      "w": "holy",
      "ar": "مقدس",
      "s": "She comes from a holy family."
    },
    "remain": {
      "w": "stay",
      "ar": "يفضل",
      "s": "Please stay in your seat."
    },
    "remind": {
      "w": "tell",
      "ar": "يقول",
      "s": "Tell me to call the bank."
    },
    "remote": {
      "w": "far",
      "ar": "بعيد",
      "s": "They live in a far village."
    },
    "renewable": {
      "w": "clean",
      "ar": "نظيف",
      "s": "The country invests in clean energy."
    },
    "rent": {
      "w": "hire",
      "ar": "يأجر",
      "s": "We hire a small flat near the market."
    },
    "repeated": {
      "w": "endless",
      "ar": "متكرر",
      "s": "The endless noise woke me up."
    },
    "represent": {
      "w": "play",
      "ar": "يلعب",
      "s": "Two players play for our school."
    }
  },
  "b1d18p2": {
    "require": {
      "w": "need",
      "ar": "يحتاج",
      "s": "This job will need a lot of time."
    },
    "reservation": {
      "w": "booking",
      "ar": "حجز",
      "s": "I made a booking for two."
    },
    "resource": {
      "w": "wealth",
      "ar": "ثروة",
      "s": "Water is our most important wealth."
    },
    "respect": {
      "w": "follow",
      "ar": "يتبع",
      "s": "We must follow the rules of the library."
    },
    "responsibility": {
      "w": "duty",
      "ar": "واجب",
      "s": "Cleaning the kitchen is my duty."
    },
    "responsible": {
      "w": "leading",
      "ar": "قيادة",
      "s": "She is leading the new team."
    },
    "retire": {
      "w": "stop",
      "ar": "يبطل",
      "s": "My father will stop next year."
    },
    "retired": {
      "w": "free",
      "ar": "فاضي",
      "s": "My grandfather is free now."
    },
    "revise": {
      "w": "read",
      "ar": "يقرأ",
      "s": "I must read my notes before the exam."
    },
    "risk": {
      "w": "chance",
      "ar": "احتمال",
      "s": "There is a chance of rain tonight."
    }
  },
  "b1d18p3": {
    "robot": {
      "w": "machine",
      "ar": "ماكينة",
      "s": "This machine can clean the floor."
    },
    "roll": {
      "w": "bread",
      "ar": "عيش",
      "s": "He ate a bread with cheese."
    },
    "romantic": {
      "w": "lovely",
      "ar": "جميل",
      "s": "They had a lovely dinner."
    },
    "rope": {
      "w": "string",
      "ar": "خيط",
      "s": "Tie the boat with a strong string."
    },
    "rough": {
      "w": "bad",
      "ar": "وحش",
      "s": "The road to the village is bad."
    },
    "row": {
      "w": "line",
      "ar": "صف",
      "s": "We sat in the front line."
    },
    "royal": {
      "w": "great",
      "ar": "عظيم",
      "s": "The great family lives in the old palace."
    },
    "rugby": {
      "w": "football",
      "ar": "كورة",
      "s": "He plays football at university."
    },
    "safety": {
      "w": "care",
      "ar": "حذر",
      "s": "Care comes before speed."
    },
    "sailor": {
      "w": "captain",
      "ar": "قبطان",
      "s": "The captain works on a big ship."
    }
  },
  "b1d19p1": {
    "sample": {
      "w": "test",
      "ar": "تحليل",
      "s": "The doctor took a blood test."
    },
    "sand": {
      "w": "dust",
      "ar": "تراب",
      "s": "The children played in the dust."
    },
    "scan": {
      "w": "copy",
      "ar": "ينسخ",
      "s": "Please copy this page for me."
    },
    "scientific": {
      "w": "careful",
      "ar": "دقيق",
      "s": "They did a careful study about sleep."
    },
    "script": {
      "w": "text",
      "ar": "نص",
      "s": "The text of the film is funny."
    },
    "secondary": {
      "w": "high",
      "ar": "عالي",
      "s": "My brother goes to high school."
    },
    "security": {
      "w": "safety",
      "ar": "أمان",
      "s": "Safety is very tight at the airport."
    },
    "seed": {
      "w": "plant",
      "ar": "نبتة",
      "s": "Plant the plant in wet soil."
    },
    "sensible": {
      "w": "wise",
      "ar": "حكيم",
      "s": "That is a wise plan."
    },
    "seriously": {
      "w": "really",
      "ar": "بجد",
      "s": "He is really ill."
    }
  },
  "b1d19p2": {
    "servant": {
      "w": "worker",
      "ar": "عامل",
      "s": "The worker opened the door."
    },
    "set": {
      "w": "lay",
      "ar": "يحط",
      "s": "Please lay the table for dinner."
    },
    "setting": {
      "w": "view",
      "ar": "منظر",
      "s": "The hotel has a quiet view."
    },
    "sharp": {
      "w": "dangerous",
      "ar": "خطير",
      "s": "Be careful; the knife is dangerous."
    },
    "shelf": {
      "w": "board",
      "ar": "لوح",
      "s": "Put the books on the top board."
    },
    "shell": {
      "w": "rock",
      "ar": "حجر",
      "s": "She found a rock on the beach."
    },
    "shift": {
      "w": "turn",
      "ar": "دور",
      "s": "I work the night turn this week."
    },
    "shine": {
      "w": "appear",
      "ar": "يظهر",
      "s": "The sun will appear tomorrow."
    },
    "shiny": {
      "w": "bright",
      "ar": "لامع",
      "s": "He wears bright black shoes."
    },
    "shoot": {
      "w": "record",
      "ar": "يسجل",
      "s": "They will record the new film here."
    }
  },
  "b1d19p3": {
    "shy": {
      "w": "quiet",
      "ar": "هادي",
      "s": "He is quiet with new people."
    },
    "sight": {
      "w": "view",
      "ar": "منظر",
      "s": "The pyramids are a famous view."
    },
    "signal": {
      "w": "line",
      "ar": "شبكة",
      "s": "There is no line in the village."
    },
    "silent": {
      "w": "still",
      "ar": "ساكت",
      "s": "The room was still after the news."
    },
    "silly": {
      "w": "small",
      "ar": "صغير",
      "s": "It was a small mistake."
    },
    "similarity": {
      "w": "link",
      "ar": "رابط",
      "s": "There is a link between the two words."
    },
    "similarly": {
      "w": "also",
      "ar": "برضه",
      "s": "Also, the second test was easy."
    },
    "simply": {
      "w": "just",
      "ar": "بس",
      "s": "I just do not have time today."
    }
  },
  "b1d20p1": {
    "sink": {
      "w": "basin",
      "ar": "حوض",
      "s": "The plates are in the basin."
    },
    "slice": {
      "w": "piece",
      "ar": "حتة",
      "s": "Cut me a piece of bread."
    },
    "slightly": {
      "w": "quite",
      "ar": "شوية",
      "s": "The room is quite cold."
    },
    "smart": {
      "w": "clever",
      "ar": "شاطر",
      "s": "She is a clever student."
    },
    "smooth": {
      "w": "flat",
      "ar": "مستوي",
      "s": "The table has a flat surface."
    },
    "software": {
      "w": "program",
      "ar": "برنامج",
      "s": "This program is easy to use."
    },
    "soil": {
      "w": "land",
      "ar": "أرض",
      "s": "The land here is good for tomatoes."
    },
    "solid": {
      "w": "hard",
      "ar": "صلب",
      "s": "The table is made of hard wood."
    },
    "southern": {
      "w": "lower",
      "ar": "تحتاني",
      "s": "The lower cities are hotter."
    },
    "specifically": {
      "w": "especially",
      "ar": "بالذات",
      "s": "I came especially to see you."
    }
  },
  "b1d20p2": {
    "spending": {
      "w": "cost",
      "ar": "تكلفة",
      "s": "The government cut its cost on roads."
    },
    "spicy": {
      "w": "hot",
      "ar": "حار",
      "s": "This food is too hot for me."
    },
    "spirit": {
      "w": "heart",
      "ar": "قلب",
      "s": "The team has a strong heart."
    },
    "spoken": {
      "w": "used",
      "ar": "مستخدم",
      "s": "English is used in many countries."
    },
    "spot": {
      "w": "mark",
      "ar": "علامة",
      "s": "There is a mark of oil on your shirt."
    },
    "spread": {
      "w": "travel",
      "ar": "يسافر",
      "s": "The news travel quickly in the town."
    },
    "stadium": {
      "w": "field",
      "ar": "ملعب",
      "s": "The field was full on Sunday."
    },
    "staff": {
      "w": "team",
      "ar": "فريق",
      "s": "The team work long hours."
    },
    "standard": {
      "w": "level",
      "ar": "مستوى",
      "s": "The level of the hotel is high."
    },
    "statistic": {
      "w": "number",
      "ar": "رقم",
      "s": "This number surprised the teachers."
    }
  },
  "b1d20p3": {
    "statue": {
      "w": "figure",
      "ar": "تمثال",
      "s": "A figure of the king stands in the square."
    },
    "stick": {
      "w": "branch",
      "ar": "فرع",
      "s": "The dog carried a branch in its mouth."
    },
    "stranger": {
      "w": "foreigner",
      "ar": "أجنبي",
      "s": "A foreigner asked me for the way."
    },
    "strength": {
      "w": "power",
      "ar": "قوة",
      "s": "He lost his power after the illness."
    },
    "string": {
      "w": "rope",
      "ar": "حبل",
      "s": "Tie the box with a rope."
    },
    "strongly": {
      "w": "really",
      "ar": "بجد",
      "s": "I really agree with you."
    },
    "studio": {
      "w": "room",
      "ar": "غرفة",
      "s": "They recorded the song in a room."
    },
    "stuff": {
      "w": "things",
      "ar": "حاجات",
      "s": "Put your things in the small room."
    },
    "substance": {
      "w": "material",
      "ar": "مادة",
      "s": "Water is a simple material."
    },
    "successfully": {
      "w": "finally",
      "ar": "في الآخر",
      "s": "She finally finished the course."
    }
  },
  "b1d21p1": {
    "sudden": {
      "w": "quick",
      "ar": "سريع",
      "s": "There was a quick change in the weather."
    },
    "suffer": {
      "w": "have",
      "ar": "عنده",
      "s": "Many people have back pain."
    },
    "suitable": {
      "w": "right",
      "ar": "مناسب",
      "s": "This film is not right for children."
    },
    "summarize": {
      "w": "shorten",
      "ar": "يختصر",
      "s": "Please shorten the report in five lines."
    },
    "summary": {
      "w": "report",
      "ar": "تقرير",
      "s": "I wrote a short report of the book."
    },
    "supply": {
      "w": "stock",
      "ar": "مخزون",
      "s": "The water stock stops at night."
    },
    "supporter": {
      "w": "fan",
      "ar": "مشجع",
      "s": "He is a fan of the new plan."
    },
    "surely": {
      "w": "certainly",
      "ar": "أكيد",
      "s": "Certainly you remember her name."
    },
    "surface": {
      "w": "top",
      "ar": "سطح",
      "s": "The top of the table is wet."
    },
    "survive": {
      "w": "live",
      "ar": "يعيش",
      "s": "The small shop can live this year."
    }
  },
  "b1d21p2": {
    "switch": {
      "w": "turn",
      "ar": "يقفل",
      "s": "Please turn off the light."
    },
    "symptom": {
      "w": "sign",
      "ar": "علامة",
      "s": "A cough is a common sign."
    },
    "tail": {
      "w": "back",
      "ar": "ضهر",
      "s": "The dog moved its back."
    },
    "talent": {
      "w": "gift",
      "ar": "موهبة",
      "s": "She has a real gift for drawing."
    },
    "talented": {
      "w": "gifted",
      "ar": "موهوب",
      "s": "He is a gifted young player."
    },
    "tax": {
      "w": "payment",
      "ar": "دفعة",
      "s": "The payment on petrol went up."
    },
    "technical": {
      "w": "machine",
      "ar": "ماكينة",
      "s": "We had a machine problem with the site."
    },
    "technique": {
      "w": "way",
      "ar": "طريقة",
      "s": "This way saves a lot of time."
    },
    "tend": {
      "w": "often",
      "ar": "كتير",
      "s": "Prices often rise in summer."
    },
    "tent": {
      "w": "camp",
      "ar": "معسكر",
      "s": "We slept in a camp near the sea."
    }
  },
  "b1d21p3": {
    "theirs": {
      "w": "ours",
      "ar": "بتاعنا",
      "s": "These books are ours."
    },
    "theme": {
      "w": "subject",
      "ar": "موضوع",
      "s": "The subject of the film is friendship."
    },
    "theory": {
      "w": "idea",
      "ar": "فكرة",
      "s": "His idea is hard to prove."
    },
    "therefore": {
      "w": "so",
      "ar": "عشان كده",
      "s": "It rained, so we stayed at home."
    },
    "though": {
      "w": "but",
      "ar": "بس",
      "s": "It was cold, but we walked a lot."
    },
    "throat": {
      "w": "neck",
      "ar": "رقبة",
      "s": "I have a sore neck today."
    },
    "throughout": {
      "w": "during",
      "ar": "خلال",
      "s": "It rained during the night."
    },
    "tight": {
      "w": "small",
      "ar": "صغير",
      "s": "These shoes are too small."
    },
    "till": {
      "w": "until",
      "ar": "لحد",
      "s": "Wait here until I come back."
    },
    "tin": {
      "w": "can",
      "ar": "علبة",
      "s": "Open the can of beans."
    }
  },
  "b1d22p1": {
    "tiny": {
      "w": "small",
      "ar": "صغير",
      "s": "A small bird sat on the wall."
    },
    "toe": {
      "w": "finger",
      "ar": "صبع",
      "s": "I hurt my finger on the door."
    },
    "tongue": {
      "w": "mouth",
      "ar": "بق",
      "s": "The soup burnt my mouth."
    },
    "total": {
      "w": "sum",
      "ar": "مجموع",
      "s": "The sum is fifty pounds."
    },
    "totally": {
      "w": "fully",
      "ar": "تماماً",
      "s": "I fully agree with you."
    },
    "treat": {
      "w": "cure",
      "ar": "يعالج",
      "s": "The doctor will cure the wound."
    },
    "treatment": {
      "w": "cure",
      "ar": "علاج",
      "s": "The cure takes two weeks."
    },
    "tube": {
      "w": "train",
      "ar": "قطار",
      "s": "Take the train to the city centre."
    },
    "typically": {
      "w": "usually",
      "ar": "عادة",
      "s": "The shop usually closes at nine."
    },
    "ugly": {
      "w": "bad",
      "ar": "وحش",
      "s": "The new building is bad."
    }
  },
  "b1d22p2": {
    "trade": {
      "w": "business",
      "ar": "شغل",
      "s": "Business between the two countries is growing."
    },
    "translate": {
      "w": "explain",
      "ar": "يشرح",
      "s": "Can you explain this letter for me?"
    },
    "translation": {
      "w": "copy",
      "ar": "نسخة",
      "s": "The copy is better than the original."
    },
    "trend": {
      "w": "habit",
      "ar": "عادة",
      "s": "This habit is clear in young people."
    },
    "trick": {
      "w": "game",
      "ar": "لعبة",
      "s": "He knows a simple game with cards."
    },
    "truth": {
      "w": "fact",
      "ar": "حقيقة",
      "s": "Tell me the fact about the money."
    },
    "tyre": {
      "w": "wheel",
      "ar": "عجلة",
      "s": "One wheel of my car is flat."
    },
    "underwear": {
      "w": "clothes",
      "ar": "هدوم",
      "s": "I bought two pairs of clothes."
    },
    "uncomfortable": {
      "w": "hard",
      "ar": "ناشف",
      "s": "This chair is hard."
    },
    "unable": {
      "w": "slow",
      "ar": "بطيء",
      "s": "He is slow to walk far."
    }
  },
  "b1d22p3": {
    "unemployed": {
      "w": "jobless",
      "ar": "من غير شغل",
      "s": "He has been jobless for a year."
    },
    "unemployment": {
      "w": "poverty",
      "ar": "فقر",
      "s": "Poverty is high in this town."
    },
    "unfair": {
      "w": "wrong",
      "ar": "غلط",
      "s": "The decision was wrong to the workers."
    },
    "union": {
      "w": "group",
      "ar": "مجموعة",
      "s": "The group asked for better pay."
    },
    "unless": {
      "w": "till",
      "ar": "لحد",
      "s": "I will not go till you call me."
    },
    "unlike": {
      "w": "opposite",
      "ar": "عكس",
      "s": "Opposite his brother, he likes sport."
    },
    "unlikely": {
      "w": "impossible",
      "ar": "مستحيل",
      "s": "It is impossible that he will call."
    },
    "unnecessary": {
      "w": "useless",
      "ar": "مالوش لازمة",
      "s": "That was a useless delay."
    },
    "unpleasant": {
      "w": "horrible",
      "ar": "فظيع",
      "s": "The smell was horrible."
    },
    "update": {
      "w": "renew",
      "ar": "يجدد",
      "s": "Please renew your address in the app."
    }
  },
  "b1d23p1": {
    "upset": {
      "w": "sad",
      "ar": "زعلان",
      "s": "She was sad about the letter."
    },
    "used": {
      "w": "old",
      "ar": "قديم",
      "s": "This is an old car, not a new one."
    },
    "valuable": {
      "w": "precious",
      "ar": "غالي",
      "s": "This is a precious old watch."
    },
    "value": {
      "w": "price",
      "ar": "سعر",
      "s": "The price of the house went up."
    },
    "various": {
      "w": "different",
      "ar": "مختلف",
      "s": "The shop sells different kinds of tea."
    },
    "version": {
      "w": "copy",
      "ar": "نسخة",
      "s": "I have the new copy of the app."
    },
    "victim": {
      "w": "injured",
      "ar": "مصاب",
      "s": "The injured of the accident is safe."
    },
    "viewer": {
      "w": "fan",
      "ar": "مشجع",
      "s": "Every fan liked the last episode."
    },
    "violent": {
      "w": "dangerous",
      "ar": "خطير",
      "s": "The film is too dangerous for children."
    },
    "volunteer": {
      "w": "helper",
      "ar": "مساعد",
      "s": "She works as a helper in the hospital."
    }
  },
  "b1d23p2": {
    "vote": {
      "w": "choose",
      "ar": "يختار",
      "s": "I will choose the new plan."
    },
    "warn": {
      "w": "tell",
      "ar": "يقول",
      "s": "They tell people about the strong wind."
    },
    "warning": {
      "w": "sign",
      "ar": "إشارة",
      "s": "The sign came two hours before the storm."
    },
    "waste": {
      "w": "lose",
      "ar": "يخسر",
      "s": "Do not lose your money on this."
    },
    "weapon": {
      "w": "gun",
      "ar": "سلاح",
      "s": "The police found a gun in the car."
    },
    "weigh": {
      "w": "measure",
      "ar": "يقيس",
      "s": "Please measure the bag before you pay."
    },
    "western": {
      "w": "far",
      "ar": "بعيد",
      "s": "The far desert is very quiet."
    },
    "whatever": {
      "w": "anything",
      "ar": "أي حاجة",
      "s": "Take anything you need from the shop."
    },
    "whenever": {
      "w": "when",
      "ar": "لما",
      "s": "Call me when you arrive."
    },
    "whether": {
      "w": "if",
      "ar": "لو",
      "s": "I do not know if he will come."
    }
  },
  "b1d23p3": {
    "wing": {
      "w": "arm",
      "ar": "دراع",
      "s": "The bird hurt its arm."
    },
    "within": {
      "w": "in",
      "ar": "في",
      "s": "Please answer in two days."
    },
    "wonder": {
      "w": "ask",
      "ar": "يسأل",
      "s": "I ask why he left early."
    },
    "wool": {
      "w": "cotton",
      "ar": "قطن",
      "s": "This coat is made of cotton."
    },
    "worldwide": {
      "w": "everywhere",
      "ar": "في كل مكان",
      "s": "The song became famous everywhere."
    },
    "worth": {
      "w": "costs",
      "ar": "يكلف",
      "s": "This old chair costs little."
    },
    "written": {
      "w": "printed",
      "ar": "مطبوع",
      "s": "The answer must be printed in English."
    },
    "yard": {
      "w": "garden",
      "ar": "جنينة",
      "s": "The children play in the garden."
    },
    "youth": {
      "w": "young",
      "ar": "صغير",
      "s": "The young of today use phones a lot."
    }
  },
  "b2d1p1": {
    "abandon": {
      "w": "drop",
      "ar": "يسيب",
      "s": "They had to drop the plan after the storm."
    },
    "absolute": {
      "w": "complete",
      "ar": "كامل",
      "s": "I have complete trust in her."
    },
    "acceptable": {
      "w": "fine",
      "ar": "مقبول",
      "s": "The price is fine for this quality."
    },
    "accompany": {
      "w": "join",
      "ar": "ينضم",
      "s": "I will join you to the station."
    },
    "accurate": {
      "w": "correct",
      "ar": "صح",
      "s": "The report is correct and short."
    },
    "accuse": {
      "w": "blame",
      "ar": "يلوم",
      "s": "Do not blame him without proof."
    },
    "acknowledge": {
      "w": "admit",
      "ar": "يعترف",
      "s": "He will admit his mistake tomorrow."
    },
    "acquire": {
      "w": "buy",
      "ar": "يشتري",
      "s": "The company wants to buy two small shops."
    },
    "actual": {
      "w": "real",
      "ar": "حقيقي",
      "s": "The real cost was higher than we thought."
    },
    "adapt": {
      "w": "fit",
      "ar": "يتأقلم",
      "s": "Children fit quickly to a new school."
    }
  },
  "b2d1p2": {
    "additional": {
      "w": "extra",
      "ar": "زيادة",
      "s": "We need extra time for the last part."
    },
    "administration": {
      "w": "management",
      "ar": "إدارة",
      "s": "The management will meet on Monday."
    },
    "adopt": {
      "w": "use",
      "ar": "يستخدم",
      "s": "They use a new method every year."
    },
    "advance": {
      "w": "grow",
      "ar": "ينمو",
      "s": "Technology can grow faster than the law."
    },
    "affair": {
      "w": "issue",
      "ar": "مسألة",
      "s": "The whole issue was a mistake."
    },
    "afterwards": {
      "w": "later",
      "ar": "بعدين",
      "s": "We ate, and later we walked."
    },
    "agency": {
      "w": "office",
      "ar": "مكتب",
      "s": "The office found her a job."
    },
    "agenda": {
      "w": "plan",
      "ar": "خطة",
      "s": "The plan of the meeting is short."
    },
    "aggressive": {
      "w": "violent",
      "ar": "عنيف",
      "s": "His violent answer surprised the class."
    },
    "aid": {
      "w": "help",
      "ar": "يساعد",
      "s": "The country will help the small farmers."
    }
  },
  "b2d1p3": {
    "aircraft": {
      "w": "plane",
      "ar": "طيارة",
      "s": "The plane landed safely at dawn."
    },
    "alter": {
      "w": "change",
      "ar": "يغير",
      "s": "Nothing can change the facts."
    },
    "anger": {
      "w": "temper",
      "ar": "عصبية",
      "s": "His temper passed after an hour."
    },
    "angle": {
      "w": "side",
      "ar": "جنب",
      "s": "Look at the photo from this side."
    },
    "anniversary": {
      "w": "birthday",
      "ar": "عيد ميلاد",
      "s": "Today is their tenth birthday."
    },
    "annual": {
      "w": "yearly",
      "ar": "سنوي",
      "s": "The yearly report is ready."
    },
    "anxious": {
      "w": "worried",
      "ar": "قَلِق",
      "s": "She was worried about the results."
    },
    "apparent": {
      "w": "clear",
      "ar": "واضح",
      "s": "The reason is clear to everyone."
    },
    "apparently": {
      "w": "clearly",
      "ar": "بوضوح",
      "s": "Clearly the shop is closed today."
    },
    "appeal": {
      "w": "request",
      "ar": "طلب",
      "s": "The court will hear the request next week."
    }
  },
  "b2d2p1": {
    "approach": {
      "w": "way",
      "ar": "طريقة",
      "s": "We need a new way to this problem."
    },
    "appropriate": {
      "w": "right",
      "ar": "مناسب",
      "s": "That shirt is not right for the interview."
    },
    "approval": {
      "w": "agreement",
      "ar": "موافقة",
      "s": "The plan needs the manager agreement."
    },
    "approve": {
      "w": "accept",
      "ar": "يقبل",
      "s": "The bank will accept the loan."
    },
    "arise": {
      "w": "appear",
      "ar": "تظهر",
      "s": "Problems can appear when the plan is not clear."
    },
    "armed": {
      "w": "dangerous",
      "ar": "خطير",
      "s": "Two dangerous men entered the bank."
    },
    "arms": {
      "w": "guns",
      "ar": "أسلحة",
      "s": "The country bought new guns."
    },
    "artificial": {
      "w": "fake",
      "ar": "مزيف",
      "s": "This flower is fake, not real."
    },
    "artistic": {
      "w": "creative",
      "ar": "مبدع",
      "s": "She has a creative family."
    },
    "ashamed": {
      "w": "embarrassed",
      "ar": "مكسوف",
      "s": "He was embarrassed of his answer."
    }
  },
  "b2d2p2": {
    "aspect": {
      "w": "side",
      "ar": "جنب",
      "s": "Money is only one side of the problem."
    },
    "assess": {
      "w": "judge",
      "ar": "يحكم",
      "s": "The teacher will judge our writing."
    },
    "assessment": {
      "w": "test",
      "ar": "اختبار",
      "s": "The test takes one week."
    },
    "associate": {
      "w": "partner",
      "ar": "شريك",
      "s": "He is a business partner of my father."
    },
    "associated": {
      "w": "connected",
      "ar": "متصل",
      "s": "These costs are connected with the new road."
    },
    "association": {
      "w": "organization",
      "ar": "منظمة",
      "s": "She works for a health organization."
    },
    "assume": {
      "w": "think",
      "ar": "يفترض",
      "s": "Do not think that he agrees."
    },
    "attempt": {
      "w": "try",
      "ar": "محاولة",
      "s": "His first try was not good."
    },
    "bacteria": {
      "w": "germs",
      "ar": "جراثيم",
      "s": "Germs grow fast in warm water."
    },
    "barrier": {
      "w": "wall",
      "ar": "سد",
      "s": "Language can be a wall at work."
    }
  },
  "b2d2p3": {
    "basically": {
      "w": "mostly",
      "ar": "أغلبه",
      "s": "The two plans are mostly the same."
    },
    "beg": {
      "w": "ask",
      "ar": "يطلب",
      "s": "He had to ask for more time."
    },
    "being": {
      "w": "person",
      "ar": "شخص",
      "s": "A human person needs sleep."
    },
    "bent": {
      "w": "broken",
      "ar": "مكسور",
      "s": "The door is broken and will not close."
    },
    "bet": {
      "w": "guess",
      "ar": "يخمن",
      "s": "I guess he will arrive late."
    },
    "beyond": {
      "w": "behind",
      "ar": "ورا",
      "s": "The village is behind those hills."
    },
    "bitter": {
      "w": "strong",
      "ar": "قوي",
      "s": "The coffee is too strong for me."
    },
    "blame": {
      "w": "accuse",
      "ar": "يتهم",
      "s": "Do not accuse the driver for the delay."
    },
    "blind": {
      "w": "weak",
      "ar": "ضعيف",
      "s": "My grandfather is weak in one eye."
    },
    "bond": {
      "w": "link",
      "ar": "رابط",
      "s": "There is a strong link between the two brothers."
    }
  },
  "b2d3p1": {
    "breast": {
      "w": "chest",
      "ar": "صدر",
      "s": "The pain is in his chest."
    },
    "breath": {
      "w": "air",
      "ar": "هوا",
      "s": "Take a deep air and wait."
    },
    "brief": {
      "w": "short",
      "ar": "قصير",
      "s": "He gave a short answer."
    },
    "broad": {
      "w": "wide",
      "ar": "واسع",
      "s": "The road is wide enough for two cars."
    },
    "broadcast": {
      "w": "show",
      "ar": "يبث",
      "s": "They will show the match tonight."
    },
    "budget": {
      "w": "money",
      "ar": "فلوس",
      "s": "The family money is tight this month."
    },
    "bullet": {
      "w": "shot",
      "ar": "طلقة",
      "s": "The police found a shot in the wall."
    },
    "bunch": {
      "w": "group",
      "ar": "مجموعة",
      "s": "He bought a group of flowers."
    },
    "bush": {
      "w": "tree",
      "ar": "شجرة",
      "s": "A small bird sat in the tree."
    },
    "cable": {
      "w": "wire",
      "ar": "سلك",
      "s": "The wire of the lamp is broken."
    }
  },
  "b2d3p2": {
    "calculate": {
      "w": "count",
      "ar": "يعد",
      "s": "Please count the total for me."
    },
    "cancel": {
      "w": "stop",
      "ar": "يوقف",
      "s": "They will stop the meeting today."
    },
    "cancer": {
      "w": "illness",
      "ar": "مرض",
      "s": "Her uncle is being treated for illness."
    },
    "capable": {
      "w": "able",
      "ar": "قادر",
      "s": "She is able of running the office."
    },
    "capacity": {
      "w": "size",
      "ar": "مقاس",
      "s": "The hall has a size of two hundred."
    },
    "capture": {
      "w": "record",
      "ar": "يسجل",
      "s": "The camera can record the whole street."
    },
    "cast": {
      "w": "team",
      "ar": "فريق",
      "s": "The film has a strong team."
    },
    "cell": {
      "w": "unit",
      "ar": "وحدة",
      "s": "Every unit in the body needs water."
    },
    "characteristic": {
      "w": "quality",
      "ar": "صفة",
      "s": "Patience is a good quality in a teacher."
    },
    "chief": {
      "w": "head",
      "ar": "رئيس",
      "s": "The head of the department is in Cairo."
    }
  },
  "b2d3p3": {
    "circumstance": {
      "w": "situation",
      "ar": "موقف",
      "s": "This situation made the plan harder."
    },
    "cite": {
      "w": "mention",
      "ar": "يذكر",
      "s": "He will mention two studies in his report."
    },
    "citizen": {
      "w": "person",
      "ar": "شخص",
      "s": "Every person has the right to vote."
    },
    "civil": {
      "w": "internal",
      "ar": "داخلي",
      "s": "The country went through an internal war."
    },
    "classic": {
      "w": "typical",
      "ar": "نموذجي",
      "s": "This is a typical example of bad planning."
    },
    "closely": {
      "w": "carefully",
      "ar": "بتركيز",
      "s": "Watch the child carefully near the water."
    },
    "collapse": {
      "w": "fall",
      "ar": "يقع",
      "s": "The old wall can fall in the rain."
    },
    "combination": {
      "w": "mix",
      "ar": "مزيج",
      "s": "The success is a mix of work and luck."
    },
    "comfort": {
      "w": "rest",
      "ar": "راحة",
      "s": "The chair gives good rest."
    },
    "command": {
      "w": "lead",
      "ar": "يقود",
      "s": "The officer will lead the new unit."
    }
  },
  "b2d4p1": {
    "commission": {
      "w": "fee",
      "ar": "عمولة",
      "s": "The agent takes a small fee on every sale."
    },
    "commitment": {
      "w": "promise",
      "ar": "وعد",
      "s": "This job needs a real promise of time."
    },
    "committee": {
      "w": "group",
      "ar": "مجموعة",
      "s": "The group will meet on Thursday."
    },
    "commonly": {
      "w": "often",
      "ar": "كتير",
      "s": "This word is often used in news reports."
    },
    "complicated": {
      "w": "hard",
      "ar": "صعب",
      "s": "The form is hard and long."
    },
    "component": {
      "w": "part",
      "ar": "جزء",
      "s": "The battery is the main part of the phone."
    },
    "concentration": {
      "w": "focus",
      "ar": "تركيز",
      "s": "I lost my focus after an hour."
    },
    "concept": {
      "w": "idea",
      "ar": "فكرة",
      "s": "The idea of the plan is simple."
    },
    "concern": {
      "w": "worry",
      "ar": "هم",
      "s": "My main worry is the price."
    },
    "concerned": {
      "w": "worried",
      "ar": "قلقان",
      "s": "The parents are worried about the school."
    }
  },
  "b2d4p2": {
    "conduct": {
      "w": "behaviour",
      "ar": "سلوك",
      "s": "His behaviour in the meeting was calm."
    },
    "confidence": {
      "w": "faith",
      "ar": "ثقة",
      "s": "She speaks with faith."
    },
    "conflict": {
      "w": "fight",
      "ar": "صراع",
      "s": "There is a fight between the two plans."
    },
    "confusing": {
      "w": "unclear",
      "ar": "غير واضح",
      "s": "The instructions are unclear."
    },
    "conscious": {
      "w": "awake",
      "ar": "صاحي",
      "s": "He was awake during the operation."
    },
    "conservative": {
      "w": "careful",
      "ar": "حذر",
      "s": "The company takes a careful view of risk."
    },
    "consideration": {
      "w": "thought",
      "ar": "تفكير",
      "s": "Please give the offer serious thought."
    },
    "consistent": {
      "w": "steady",
      "ar": "ثابت",
      "s": "His work is steady and careful."
    },
    "constant": {
      "w": "endless",
      "ar": "متواصل",
      "s": "The endless noise gave me a headache."
    },
    "constantly": {
      "w": "always",
      "ar": "دايماً",
      "s": "She always checks her phone."
    }
  },
  "b2d4p3": {
    "construct": {
      "w": "build",
      "ar": "يبني",
      "s": "They will build a new bridge here."
    },
    "construction": {
      "w": "building",
      "ar": "بناء",
      "s": "The building of the school takes a year."
    },
    "contemporary": {
      "w": "modern",
      "ar": "حديث",
      "s": "The museum shows modern art."
    },
    "contest": {
      "w": "competition",
      "ar": "منافسة",
      "s": "He won the writing competition."
    },
    "contract": {
      "w": "agreement",
      "ar": "اتفاق",
      "s": "I signed the agreement yesterday."
    },
    "contribute": {
      "w": "add",
      "ar": "يضيف",
      "s": "Everyone can add to the project."
    },
    "contribution": {
      "w": "help",
      "ar": "مساعدة",
      "s": "Her help to the team was huge."
    },
    "convert": {
      "w": "change",
      "ar": "يغير",
      "s": "They want to change the old shop into a cafe."
    },
    "convinced": {
      "w": "sure",
      "ar": "متأكد",
      "s": "I am sure that he is right."
    },
    "core": {
      "w": "heart",
      "ar": "قلب",
      "s": "Trust is the heart of any team."
    }
  },
  "b2d5p1": {
    "corporate": {
      "w": "company",
      "ar": "شركة",
      "s": "The company offices are in the new tower."
    },
    "council": {
      "w": "government",
      "ar": "حكومة",
      "s": "The local government will repair the road."
    },
    "county": {
      "w": "area",
      "ar": "منطقة",
      "s": "He lives in a quiet area in the north."
    },
    "courage": {
      "w": "bravery",
      "ar": "شجاعة",
      "s": "It takes bravery to say no."
    },
    "crash": {
      "w": "hit",
      "ar": "يخبط",
      "s": "The cars can hit on the wet road."
    },
    "creation": {
      "w": "making",
      "ar": "صنع",
      "s": "The making of the new park took two years."
    },
    "creature": {
      "w": "animal",
      "ar": "حيوان",
      "s": "A small animal lives under the stones."
    },
    "crew": {
      "w": "team",
      "ar": "فريق",
      "s": "The team of the ship works day and night."
    },
    "crisis": {
      "w": "emergency",
      "ar": "طارئ",
      "s": "The water emergency is getting worse."
    },
    "criterion": {
      "w": "standard",
      "ar": "معيار",
      "s": "Price is not the only standard for me."
    }
  },
  "b2d5p2": {
    "critic": {
      "w": "writer",
      "ar": "كاتب",
      "s": "The writer wrote about the new film."
    },
    "critical": {
      "w": "essential",
      "ar": "أساسي",
      "s": "Sleep is essential for young children."
    },
    "criticism": {
      "w": "attack",
      "ar": "هجوم",
      "s": "He accepts attack without anger."
    },
    "criticize": {
      "w": "attack",
      "ar": "يهاجم",
      "s": "Do not attack the plan before you read it."
    },
    "crop": {
      "w": "harvest",
      "ar": "محصول",
      "s": "The rice harvest was good this year."
    },
    "crucial": {
      "w": "important",
      "ar": "مهم",
      "s": "The next two days are important."
    },
    "cure": {
      "w": "treatment",
      "ar": "علاج",
      "s": "They found a treatment for the illness."
    },
    "curve": {
      "w": "turn",
      "ar": "منحنى",
      "s": "The road has a sharp turn near the school."
    },
    "curved": {
      "w": "bent",
      "ar": "منحني",
      "s": "The table has bent legs."
    },
    "debate": {
      "w": "discussion",
      "ar": "نقاش",
      "s": "The discussion about the road lasted two hours."
    }
  },
  "b2d5p3": {
    "debt": {
      "w": "loan",
      "ar": "قرض",
      "s": "He is trying to pay his loan."
    },
    "decent": {
      "w": "good",
      "ar": "كويس",
      "s": "She found a good job in the city."
    },
    "declare": {
      "w": "announce",
      "ar": "يعلن",
      "s": "The government will announce the results tonight."
    },
    "decline": {
      "w": "drop",
      "ar": "يقل",
      "s": "Sales drop in the summer."
    },
    "decoration": {
      "w": "design",
      "ar": "تصميم",
      "s": "The design of the hall takes a day."
    },
    "decrease": {
      "w": "fall",
      "ar": "يقل",
      "s": "Prices fall after the holiday."
    },
    "deeply": {
      "w": "really",
      "ar": "بجد",
      "s": "I really respect her work."
    },
    "defeat": {
      "w": "loss",
      "ar": "خسارة",
      "s": "The loss was hard for the team."
    },
    "defence": {
      "w": "protection",
      "ar": "حماية",
      "s": "The country spends a lot on protection."
    },
    "defend": {
      "w": "protect",
      "ar": "يحمي",
      "s": "He will protect his idea in the meeting."
    }
  },
  "b2d6p1": {
    "delay": {
      "w": "wait",
      "ar": "انتظار",
      "s": "The wait was caused by the rain."
    },
    "deliberate": {
      "w": "planned",
      "ar": "مخطط",
      "s": "The mistake was planned, not by chance."
    },
    "deliberately": {
      "w": "quietly",
      "ar": "بهدوء",
      "s": "He quietly left the door open."
    },
    "delight": {
      "w": "joy",
      "ar": "فرحة",
      "s": "The children shouted with joy."
    },
    "delighted": {
      "w": "glad",
      "ar": "مبسوط",
      "s": "I am glad to hear the news."
    },
    "delivery": {
      "w": "arrival",
      "ar": "وصول",
      "s": "The arrival will be on Monday."
    },
    "demand": {
      "w": "ask",
      "ar": "يطلب",
      "s": "Customers ask for better service."
    },
    "demonstrate": {
      "w": "show",
      "ar": "يوضح",
      "s": "Let me show how the machine works."
    },
    "deny": {
      "w": "say",
      "ar": "يقول",
      "s": "He will say that he did not take the money."
    },
    "depressed": {
      "w": "sad",
      "ar": "زعلان",
      "s": "He felt sad after the loss."
    }
  },
  "b2d6p2": {
    "depressing": {
      "w": "sad",
      "ar": "محزن",
      "s": "The news was sad for everyone."
    },
    "depth": {
      "w": "bottom",
      "ar": "قاع",
      "s": "The bottom of the river is four metres."
    },
    "deserve": {
      "w": "earn",
      "ar": "يستاهل",
      "s": "You earn a rest after this week."
    },
    "desire": {
      "w": "wish",
      "ar": "رغبة",
      "s": "She has a strong wish to travel."
    },
    "desperate": {
      "w": "ready",
      "ar": "مستعد",
      "s": "He was ready for a job."
    },
    "detailed": {
      "w": "full",
      "ar": "كامل",
      "s": "She wrote a full report."
    },
    "detect": {
      "w": "find",
      "ar": "يلاقي",
      "s": "The machine can find smoke early."
    },
    "dig": {
      "w": "cut",
      "ar": "يقطع",
      "s": "They will cut a hole for the tree."
    },
    "discipline": {
      "w": "order",
      "ar": "نظام",
      "s": "Order is important in the army."
    },
    "dishonest": {
      "w": "false",
      "ar": "كذاب",
      "s": "It is false to hide the price."
    }
  },
  "b2d6p3": {
    "dismiss": {
      "w": "fire",
      "ar": "يفصل",
      "s": "The manager can fire a worker who lies."
    },
    "display": {
      "w": "screen",
      "ar": "شاشة",
      "s": "The screen of the phone is broken."
    },
    "distribute": {
      "w": "share",
      "ar": "يوزع",
      "s": "They will share the books to the students."
    },
    "distribution": {
      "w": "sharing",
      "ar": "توزيع",
      "s": "The sharing of the food took two days."
    },
    "district": {
      "w": "area",
      "ar": "منطقة",
      "s": "Our area has a new school."
    },
    "division": {
      "w": "section",
      "ar": "قسم",
      "s": "He works in the sales section."
    },
    "domestic": {
      "w": "local",
      "ar": "محلي",
      "s": "The local market is growing."
    },
    "dominate": {
      "w": "control",
      "ar": "يسيطر",
      "s": "Two big shops control the market."
    },
    "downwards": {
      "w": "down",
      "ar": "تحت",
      "s": "The road goes down to the beach."
    },
    "dozen": {
      "w": "twelve",
      "ar": "اتناشر",
      "s": "She bought twelve eggs."
    }
  },
  "b2d7p1": {
    "draft": {
      "w": "plan",
      "ar": "خطة",
      "s": "I wrote the first plan of the letter."
    },
    "drag": {
      "w": "pull",
      "ar": "يجر",
      "s": "Do not pull the box on the floor."
    },
    "dramatic": {
      "w": "big",
      "ar": "كبير",
      "s": "There was a big change in the weather."
    },
    "edit": {
      "w": "check",
      "ar": "يراجع",
      "s": "She will check the report tonight."
    },
    "edition": {
      "w": "copy",
      "ar": "نسخة",
      "s": "This is the second copy of the book."
    },
    "efficient": {
      "w": "useful",
      "ar": "مفيد",
      "s": "The new system is more useful."
    },
    "elderly": {
      "w": "old",
      "ar": "كبير",
      "s": "An old woman asked for help."
    },
    "elect": {
      "w": "choose",
      "ar": "يختار",
      "s": "The members will choose a new chief."
    },
    "elsewhere": {
      "w": "outside",
      "ar": "بره",
      "s": "We looked outside for a cheaper flat."
    },
    "emerge": {
      "w": "appear",
      "ar": "تظهر",
      "s": "New problems appear every week."
    }
  },
  "b2d7p2": {
    "emotional": {
      "w": "sad",
      "ar": "محزن",
      "s": "It was a sad day for the family."
    },
    "emphasis": {
      "w": "focus",
      "ar": "تركيز",
      "s": "The teacher puts focus on speaking."
    },
    "emphasize": {
      "w": "repeat",
      "ar": "يكرر",
      "s": "I must repeat that this is urgent."
    },
    "enable": {
      "w": "let",
      "ar": "يخلي",
      "s": "This app can let you work from home."
    },
    "encounter": {
      "w": "meet",
      "ar": "يقابل",
      "s": "You can meet problems with the old printer."
    },
    "engage": {
      "w": "hire",
      "ar": "يوظف",
      "s": "They will hire a new driver next month."
    },
    "enhance": {
      "w": "improve",
      "ar": "يحسن",
      "s": "Good light can improve the photo."
    },
    "enquiry": {
      "w": "question",
      "ar": "سؤال",
      "s": "I sent a question about the price."
    },
    "ensure": {
      "w": "check",
      "ar": "يتأكد",
      "s": "Please check that the door is closed."
    },
    "enthusiasm": {
      "w": "energy",
      "ar": "طاقة",
      "s": "The students showed real energy."
    }
  },
  "b2d7p3": {
    "enthusiastic": {
      "w": "excited",
      "ar": "متحمس",
      "s": "He is excited about the new plan."
    },
    "entire": {
      "w": "whole",
      "ar": "كامل",
      "s": "The whole street was without water."
    },
    "entirely": {
      "w": "totally",
      "ar": "تماماً",
      "s": "I totally agree with your answer."
    },
    "establish": {
      "w": "start",
      "ar": "يبدأ",
      "s": "They want to start a small school."
    },
    "estate": {
      "w": "area",
      "ar": "منطقة",
      "s": "The area has twenty houses."
    },
    "estimate": {
      "w": "guess",
      "ar": "يخمن",
      "s": "I guess the cost at two hundred pounds."
    },
    "ethical": {
      "w": "right",
      "ar": "صح",
      "s": "We need a right answer to this problem."
    },
    "evaluate": {
      "w": "judge",
      "ar": "يحكم",
      "s": "The team will judge the results."
    },
    "evil": {
      "w": "bad",
      "ar": "وحش",
      "s": "The film shows bad people and good people."
    },
    "examination": {
      "w": "test",
      "ar": "اختبار",
      "s": "The test takes two hours."
    }
  },
  "b2d8p1": {
    "excuse": {
      "w": "reason",
      "ar": "سبب",
      "s": "That is not a good reason for being late."
    },
    "executive": {
      "w": "boss",
      "ar": "مدير",
      "s": "The boss will visit the factory."
    },
    "existence": {
      "w": "presence",
      "ar": "وجود",
      "s": "They believe in the presence of water there."
    },
    "expectation": {
      "w": "hope",
      "ar": "أمل",
      "s": "The result was above my hope."
    },
    "expense": {
      "w": "cost",
      "ar": "تكلفة",
      "s": "Travel is the biggest cost for us."
    },
    "exploration": {
      "w": "search",
      "ar": "بحث",
      "s": "The search of the desert took a month."
    },
    "expose": {
      "w": "show",
      "ar": "يوضح",
      "s": "The report will show the real cost."
    },
    "extend": {
      "w": "open",
      "ar": "يفتح",
      "s": "They will open the road to the village."
    },
    "extent": {
      "w": "level",
      "ar": "مستوى",
      "s": "I agree with you to some level."
    },
    "external": {
      "w": "outside",
      "ar": "خارجي",
      "s": "We need an outside opinion."
    }
  },
  "b2d8p2": {
    "extraordinary": {
      "w": "amazing",
      "ar": "مبهر",
      "s": "It was an amazing night."
    },
    "facility": {
      "w": "building",
      "ar": "مبنى",
      "s": "The hospital has a new building for children."
    },
    "failure": {
      "w": "loss",
      "ar": "خسارة",
      "s": "The loss of the plan was clear."
    },
    "faith": {
      "w": "trust",
      "ar": "ثقة",
      "s": "She has trust in her team."
    },
    "fault": {
      "w": "problem",
      "ar": "مشكلة",
      "s": "The problem is in the old cable."
    },
    "feather": {
      "w": "hair",
      "ar": "شعرة",
      "s": "A white hair fell on the grass."
    },
    "fee": {
      "w": "price",
      "ar": "سعر",
      "s": "The school price is paid every term."
    },
    "feedback": {
      "w": "opinion",
      "ar": "رأي",
      "s": "Please send your opinion about the app."
    },
    "fellow": {
      "w": "colleague",
      "ar": "زميل",
      "s": "A colleague from my office helped me."
    },
    "finance": {
      "w": "banking",
      "ar": "بنوك",
      "s": "He works in banking at the bank."
    }
  },
  "b2d8p3": {
    "finding": {
      "w": "result",
      "ar": "نتيجة",
      "s": "The result of the study surprised doctors."
    },
    "firm": {
      "w": "strict",
      "ar": "حازم",
      "s": "The manager was strict about the date."
    },
    "flame": {
      "w": "fire",
      "ar": "نار",
      "s": "The fire of the candle moved in the wind."
    },
    "flash": {
      "w": "light",
      "ar": "نور",
      "s": "A light came from the window."
    },
    "flexible": {
      "w": "open",
      "ar": "مفتوح",
      "s": "The hours here are open."
    },
    "float": {
      "w": "stay",
      "ar": "يفضل",
      "s": "The wood can stay on the water."
    },
    "folding": {
      "w": "small",
      "ar": "صغير",
      "s": "We bought a small table for the kitchen."
    },
    "forgive": {
      "w": "excuse",
      "ar": "يعذر",
      "s": "Please excuse me for the delay."
    },
    "former": {
      "w": "old",
      "ar": "قديم",
      "s": "The old manager lives in Aswan."
    },
    "fortune": {
      "w": "wealth",
      "ar": "ثروة",
      "s": "He made a wealth from a small shop."
    }
  },
  "b2d9p1": {
    "found": {
      "w": "discovered",
      "ar": "اكتشف",
      "s": "They discovered the key under the table."
    },
    "freedom": {
      "w": "liberty",
      "ar": "حرية",
      "s": "Liberty of speech is important."
    },
    "frequency": {
      "w": "rate",
      "ar": "معدل",
      "s": "The rate of the buses is low at night."
    },
    "fully": {
      "w": "completely",
      "ar": "بالكامل",
      "s": "The room is completely ready."
    },
    "fund": {
      "w": "support",
      "ar": "يدعم",
      "s": "They will support the new library."
    },
    "fundamental": {
      "w": "basic",
      "ar": "أساسي",
      "s": "Water is a basic need."
    },
    "funding": {
      "w": "money",
      "ar": "فلوس",
      "s": "The money of the school comes from the city."
    },
    "furthermore": {
      "w": "also",
      "ar": "برضه",
      "s": "The plan is late; also, it is expensive."
    },
    "gain": {
      "w": "get",
      "ar": "ياخد",
      "s": "You can get a lot from this course."
    },
    "gang": {
      "w": "group",
      "ar": "مجموعة",
      "s": "A group stole two cars last night."
    }
  },
  "b2d9p2": {
    "gender": {
      "w": "type",
      "ar": "نوع",
      "s": "The form asks for your type."
    },
    "generate": {
      "w": "create",
      "ar": "يخلق",
      "s": "The new road will create more jobs."
    },
    "genre": {
      "w": "style",
      "ar": "ستايل",
      "s": "I like this style of music."
    },
    "govern": {
      "w": "run",
      "ar": "يدير",
      "s": "The city will run the new district."
    },
    "grab": {
      "w": "take",
      "ar": "ياخد",
      "s": "Take your coat; it is cold outside."
    },
    "gradually": {
      "w": "slowly",
      "ar": "بالتدريج",
      "s": "The pain will slowly go away."
    },
    "grand": {
      "w": "large",
      "ar": "كبير",
      "s": "They live in a large old house."
    },
    "grant": {
      "w": "gift",
      "ar": "هدية",
      "s": "She received a gift for her studies."
    },
    "guarantee": {
      "w": "promise",
      "ar": "وعد",
      "s": "The shop gives a two-year promise."
    },
    "handle": {
      "w": "knob",
      "ar": "مقبض",
      "s": "The knob of the door is broken."
    }
  },
  "b2d9p3": {
    "harm": {
      "w": "hurt",
      "ar": "يأذي",
      "s": "Too much sun can hurt your skin."
    },
    "harmful": {
      "w": "dangerous",
      "ar": "خطير",
      "s": "This smoke is dangerous for children."
    },
    "hearing": {
      "w": "trial",
      "ar": "محاكمة",
      "s": "The trial will be next Tuesday."
    },
    "heaven": {
      "w": "paradise",
      "ar": "جنة",
      "s": "They believe in paradise."
    },
    "heel": {
      "w": "foot",
      "ar": "قدم",
      "s": "My foot hurts after the long walk."
    },
    "hell": {
      "w": "fire",
      "ar": "نار",
      "s": "The heat was like fire."
    },
    "hesitate": {
      "w": "wait",
      "ar": "يستنى",
      "s": "Do not wait to ask me."
    },
    "hollow": {
      "w": "empty",
      "ar": "فاضي",
      "s": "The tree is empty inside."
    },
    "holy": {
      "w": "sacred",
      "ar": "مقدس",
      "s": "The mosque is a sacred place."
    },
    "honour": {
      "w": "pride",
      "ar": "فخر",
      "s": "It is a pride to work with her."
    }
  },
  "b2d10p1": {
    "household": {
      "w": "family",
      "ar": "عيلة",
      "s": "Every family pays for water."
    },
    "housing": {
      "w": "flats",
      "ar": "شقق",
      "s": "Flats in the city are expensive."
    },
    "humorous": {
      "w": "funny",
      "ar": "مضحك",
      "s": "He is a funny speaker."
    },
    "humour": {
      "w": "fun",
      "ar": "مزاح",
      "s": "She has a good sense of fun."
    },
    "hunting": {
      "w": "shooting",
      "ar": "صيد",
      "s": "Shooting is not allowed in this park."
    },
    "illustrate": {
      "w": "explain",
      "ar": "يشرح",
      "s": "Let me explain the idea with a drawing."
    },
    "illustration": {
      "w": "drawing",
      "ar": "رسمة",
      "s": "The book has a clear drawing on every page."
    },
    "imagination": {
      "w": "mind",
      "ar": "عقل",
      "s": "Children have a strong mind."
    },
    "impatient": {
      "w": "angry",
      "ar": "متضايق",
      "s": "He was angry with the slow service."
    },
    "imply": {
      "w": "mean",
      "ar": "يعني",
      "s": "Do you mean that I am wrong?"
    }
  },
  "b2d10p2": {
    "impose": {
      "w": "force",
      "ar": "يفرض",
      "s": "The city will force a new tax on cars."
    },
    "impress": {
      "w": "attract",
      "ar": "يجذب",
      "s": "I want to attract the manager in the interview."
    },
    "impressed": {
      "w": "surprised",
      "ar": "مبهر",
      "s": "She was surprised by the new school."
    },
    "inch": {
      "w": "centimetre",
      "ar": "سنتيمتر",
      "s": "The shelf is one centimetre too long."
    },
    "incident": {
      "w": "accident",
      "ar": "حادثة",
      "s": "The accident happened near the market."
    },
    "income": {
      "w": "salary",
      "ar": "مرتب",
      "s": "His salary grew last year."
    },
    "increasingly": {
      "w": "always",
      "ar": "دايماً",
      "s": "The weather is always hot."
    },
    "industrial": {
      "w": "factory",
      "ar": "مصنع",
      "s": "The factory area is outside the city."
    },
    "infection": {
      "w": "disease",
      "ar": "مرض",
      "s": "The disease is in his leg."
    },
    "inform": {
      "w": "tell",
      "ar": "يقول",
      "s": "Please tell me when the order arrives."
    }
  },
  "b2d10p3": {
    "initial": {
      "w": "first",
      "ar": "أول",
      "s": "My first answer was wrong."
    },
    "initially": {
      "w": "firstly",
      "ar": "في الأول",
      "s": "Firstly, the plan looked simple."
    },
    "initiative": {
      "w": "plan",
      "ar": "خطة",
      "s": "This is a good plan for the school."
    },
    "inner": {
      "w": "inside",
      "ar": "داخلي",
      "s": "The inside room has no window."
    },
    "inquiry": {
      "w": "question",
      "ar": "سؤال",
      "s": "I sent a question about the course."
    },
    "insight": {
      "w": "understanding",
      "ar": "فهم",
      "s": "Her book gives real understanding into the market."
    },
    "insist": {
      "w": "demand",
      "ar": "يطالب",
      "s": "I demand that you take a rest."
    },
    "inspire": {
      "w": "encourage",
      "ar": "يشجع",
      "s": "Good teachers encourage their students."
    },
    "install": {
      "w": "put",
      "ar": "يحط",
      "s": "They will put the new machine on Monday."
    },
    "instance": {
      "w": "example",
      "ar": "مثال",
      "s": "This is one example of a bigger problem."
    }
  },
  "b2d11p1": {
    "institute": {
      "w": "college",
      "ar": "كلية",
      "s": "He teaches at a language college."
    },
    "institution": {
      "w": "organization",
      "ar": "منظمة",
      "s": "The bank is an old organization."
    },
    "insurance": {
      "w": "cover",
      "ar": "تغطية",
      "s": "The car cover costs more this year."
    },
    "intended": {
      "w": "planned",
      "ar": "مخطط",
      "s": "The money was planned for the school."
    },
    "intense": {
      "w": "strong",
      "ar": "قوي",
      "s": "There was strong heat last week."
    },
    "internal": {
      "w": "inside",
      "ar": "داخلي",
      "s": "The inside door is always locked."
    },
    "interpret": {
      "w": "explain",
      "ar": "يشرح",
      "s": "Can you explain this sentence for me?"
    },
    "interrupt": {
      "w": "stop",
      "ar": "يوقف",
      "s": "Please do not stop the speaker."
    },
    "investigation": {
      "w": "search",
      "ar": "بحث",
      "s": "The search took three weeks."
    },
    "investment": {
      "w": "deal",
      "ar": "صفقة",
      "s": "This shop is a good deal."
    }
  },
  "b2d11p2": {
    "joy": {
      "w": "delight",
      "ar": "فرحة",
      "s": "The children jumped with delight."
    },
    "judgement": {
      "w": "opinion",
      "ar": "رأي",
      "s": "I trust her opinion."
    },
    "junior": {
      "w": "young",
      "ar": "صغير",
      "s": "He is a young member of the team."
    },
    "justice": {
      "w": "rights",
      "ar": "حقوق",
      "s": "The family asked for rights."
    },
    "justify": {
      "w": "explain",
      "ar": "يشرح",
      "s": "Nothing can explain this delay."
    },
    "labour": {
      "w": "workers",
      "ar": "عمال",
      "s": "The farm needs more workers in summer."
    },
    "landscape": {
      "w": "view",
      "ar": "منظر",
      "s": "The view here is beautiful."
    },
    "largely": {
      "w": "mostly",
      "ar": "أغلبه",
      "s": "The work is mostly finished."
    },
    "launch": {
      "w": "start",
      "ar": "يبدأ",
      "s": "They will start the new phone in May."
    },
    "leadership": {
      "w": "control",
      "ar": "سيطرة",
      "s": "The team needs strong control."
    }
  },
  "b2d11p3": {
    "league": {
      "w": "competition",
      "ar": "منافسة",
      "s": "Our team is top of the competition."
    },
    "lean": {
      "w": "thin",
      "ar": "نحيف",
      "s": "He is tall and thin."
    },
    "licence": {
      "w": "permit",
      "ar": "تصريح",
      "s": "You need a permit to drive a taxi."
    },
    "limited": {
      "w": "few",
      "ar": "قليل",
      "s": "The seats are few, so book early."
    },
    "lively": {
      "w": "busy",
      "ar": "مشغول",
      "s": "The market is busy on Fridays."
    },
    "load": {
      "w": "weight",
      "ar": "وزن",
      "s": "The truck carried a heavy weight."
    },
    "loan": {
      "w": "debt",
      "ar": "دين",
      "s": "She took a debt to open the shop."
    },
    "logical": {
      "w": "sensible",
      "ar": "منطقي",
      "s": "That is a sensible answer."
    },
    "long-term": {
      "w": "lasting",
      "ar": "دائم",
      "s": "We need a lasting plan for the farm."
    },
    "loose": {
      "w": "free",
      "ar": "فاضي",
      "s": "This button is free."
    }
  },
  "b2d12p1": {
    "lord": {
      "w": "owner",
      "ar": "مالك",
      "s": "The owner owned all the land here."
    },
    "lower": {
      "w": "reduce",
      "ar": "يقلل",
      "s": "Please reduce the price a little."
    },
    "lung": {
      "w": "chest",
      "ar": "صدر",
      "s": "Smoking is bad for the chest."
    },
    "maintain": {
      "w": "keep",
      "ar": "يحافظ",
      "s": "It is hard to keep this old house."
    },
    "majority": {
      "w": "most",
      "ar": "أغلب",
      "s": "The most of students passed."
    },
    "mass": {
      "w": "crowd",
      "ar": "حشد",
      "s": "A crowd of people waited outside."
    },
    "massive": {
      "w": "huge",
      "ar": "ضخم",
      "s": "The new bridge is huge."
    },
    "master": {
      "w": "learn",
      "ar": "يتعلم",
      "s": "It takes years to learn a language."
    },
    "matching": {
      "w": "similar",
      "ar": "متشابه",
      "s": "They wore similar shirts."
    },
    "maximum": {
      "w": "top",
      "ar": "أعلى",
      "s": "The top speed here is sixty."
    }
  },
  "b2d12p2": {
    "means": {
      "w": "way",
      "ar": "طريقة",
      "s": "The bus is the cheapest way of travel."
    },
    "measurement": {
      "w": "size",
      "ar": "مقاس",
      "s": "Take the size of the window."
    },
    "melt": {
      "w": "disappear",
      "ar": "يختفي",
      "s": "The ice will disappear in the sun."
    },
    "military": {
      "w": "army",
      "ar": "جيش",
      "s": "The army built a new road."
    },
    "mineral": {
      "w": "metal",
      "ar": "معدن",
      "s": "This water is full of metal salts."
    },
    "minimum": {
      "w": "lowest",
      "ar": "أقل",
      "s": "The lowest age is eighteen."
    },
    "minister": {
      "w": "official",
      "ar": "مسؤول",
      "s": "The official visited the school."
    },
    "minor": {
      "w": "small",
      "ar": "صغير",
      "s": "It was a small problem."
    },
    "minority": {
      "w": "few",
      "ar": "قليل",
      "s": "Only a few of people agreed."
    },
    "mission": {
      "w": "task",
      "ar": "مهمة",
      "s": "Their task is to save water."
    }
  },
  "b2d12p3": {
    "mixed": {
      "w": "different",
      "ar": "مختلف",
      "s": "The class is different in age."
    },
    "modify": {
      "w": "change",
      "ar": "يغير",
      "s": "We must change the plan a little."
    },
    "monitor": {
      "w": "watch",
      "ar": "يراقب",
      "s": "The doctor will watch his heart."
    },
    "moral": {
      "w": "ethical",
      "ar": "أخلاقي",
      "s": "It is an ethical question, not a legal one."
    },
    "motor": {
      "w": "engine",
      "ar": "محرك",
      "s": "The engine of the fan is broken."
    },
    "mount": {
      "w": "put",
      "ar": "يحط",
      "s": "They will put the new sign today."
    },
    "multiple": {
      "w": "many",
      "ar": "كتير",
      "s": "The word has many meanings."
    },
    "multiply": {
      "w": "increase",
      "ar": "يزود",
      "s": "Increase the number by two."
    },
    "mysterious": {
      "w": "strange",
      "ar": "غريب",
      "s": "A strange man called the office."
    },
    "neat": {
      "w": "tidy",
      "ar": "مرتب",
      "s": "Her desk is always tidy."
    }
  },
  "b2d13p1": {
    "nerve": {
      "w": "bone",
      "ar": "عظمة",
      "s": "The bone in my arm hurts."
    },
    "nevertheless": {
      "w": "still",
      "ar": "برضه",
      "s": "It was raining; still, we walked."
    },
    "nightmare": {
      "w": "disaster",
      "ar": "كارثة",
      "s": "The traffic was a disaster."
    },
    "notion": {
      "w": "idea",
      "ar": "فكرة",
      "s": "I have no idea of the price."
    },
    "numerous": {
      "w": "many",
      "ar": "كتير",
      "s": "Many people came to the opening."
    },
    "obey": {
      "w": "follow",
      "ar": "يتبع",
      "s": "Drivers must follow the rules."
    },
    "objective": {
      "w": "goal",
      "ar": "هدف",
      "s": "Our goal is to finish this week."
    },
    "obligation": {
      "w": "duty",
      "ar": "واجب",
      "s": "It is a duty, not a choice."
    },
    "observation": {
      "w": "note",
      "ar": "ملاحظة",
      "s": "His note about the market was right."
    },
    "observe": {
      "w": "watch",
      "ar": "يراقب",
      "s": "The teacher will watch the class."
    }
  },
  "b2d13p2": {
    "obtain": {
      "w": "get",
      "ar": "ياخد",
      "s": "You must get a permit first."
    },
    "occasionally": {
      "w": "sometimes",
      "ar": "أحياناً",
      "s": "We sometimes eat outside."
    },
    "offence": {
      "w": "crime",
      "ar": "جريمة",
      "s": "It is a crime to park here."
    },
    "offend": {
      "w": "hurt",
      "ar": "يأذي",
      "s": "I did not mean to hurt you."
    },
    "offensive": {
      "w": "rude",
      "ar": "وقح",
      "s": "His words were rude to the family."
    },
    "opening": {
      "w": "start",
      "ar": "بداية",
      "s": "The start of the shop is on Friday."
    },
    "operate": {
      "w": "work",
      "ar": "يشتغل",
      "s": "Two machines work day and night."
    },
    "opponent": {
      "w": "rival",
      "ar": "منافس",
      "s": "My rival played very well."
    },
    "oppose": {
      "w": "refuse",
      "ar": "يرفض",
      "s": "Many people refuse the new road."
    },
    "opposed": {
      "w": "angry",
      "ar": "غضبان",
      "s": "The workers are angry to the plan."
    }
  },
  "b2d13p3": {
    "opposition": {
      "w": "enemies",
      "ar": "أعداء",
      "s": "The enemies asked for a vote."
    },
    "organ": {
      "w": "part",
      "ar": "جزء",
      "s": "The heart is an important part."
    },
    "origin": {
      "w": "start",
      "ar": "بداية",
      "s": "The start of the word is Greek."
    },
    "otherwise": {
      "w": "or",
      "ar": "أو",
      "s": "Write it down; or you will forget."
    },
    "outcome": {
      "w": "result",
      "ar": "نتيجة",
      "s": "The result of the meeting was good."
    },
    "outer": {
      "w": "outside",
      "ar": "خارجي",
      "s": "The outside wall needs paint."
    },
    "outline": {
      "w": "summary",
      "ar": "ملخص",
      "s": "He gave me a summary of the plan."
    },
    "overall": {
      "w": "general",
      "ar": "عام",
      "s": "The general result is positive."
    },
    "owe": {
      "w": "pay",
      "ar": "يدفع",
      "s": "I pay him fifty pounds."
    },
    "pace": {
      "w": "speed",
      "ar": "سرعة",
      "s": "He walked at a slow speed."
    }
  },
  "b2d14p1": {
    "panel": {
      "w": "group",
      "ar": "مجموعة",
      "s": "A group of three teachers read the work."
    },
    "parliament": {
      "w": "council",
      "ar": "مجلس",
      "s": "The council will vote tomorrow."
    },
    "participant": {
      "w": "member",
      "ar": "عضو",
      "s": "Every member received a paper."
    },
    "partly": {
      "w": "almost",
      "ar": "تقريباً",
      "s": "The plan is almost ready."
    },
    "passage": {
      "w": "way",
      "ar": "ممر",
      "s": "There is a narrow way behind the shop."
    },
    "pension": {
      "w": "salary",
      "ar": "مرتب",
      "s": "My father receives a small salary."
    },
    "permanent": {
      "w": "lasting",
      "ar": "دائم",
      "s": "She found a lasting job."
    },
    "permit": {
      "w": "licence",
      "ar": "رخصة",
      "s": "You need a licence to build here."
    },
    "perspective": {
      "w": "view",
      "ar": "رأي",
      "s": "From my view, the plan is fair."
    },
    "phase": {
      "w": "stage",
      "ar": "مرحلة",
      "s": "The first stage of the work is done."
    }
  },
  "b2d14p2": {
    "phenomenon": {
      "w": "event",
      "ar": "حدث",
      "s": "This weather is a strange event."
    },
    "philosophy": {
      "w": "idea",
      "ar": "فكرة",
      "s": "His idea of work is simple."
    },
    "pile": {
      "w": "group",
      "ar": "مجموعة",
      "s": "There is a group of books on the floor."
    },
    "pitch": {
      "w": "field",
      "ar": "ملعب",
      "s": "The players ran onto the field."
    },
    "plain": {
      "w": "clear",
      "ar": "واضح",
      "s": "The answer is clear and simple."
    },
    "pointed": {
      "w": "looked",
      "ar": "بص",
      "s": "She looked at the map."
    },
    "popularity": {
      "w": "fame",
      "ar": "شعبية",
      "s": "The fame of the app grew fast."
    },
    "pose": {
      "w": "create",
      "ar": "يخلق",
      "s": "This question can create a real problem."
    },
    "possess": {
      "w": "own",
      "ar": "يملك",
      "s": "They own two small farms."
    },
    "potential": {
      "w": "promise",
      "ar": "وعد",
      "s": "She has great promise as a writer."
    }
  },
  "b2d14p3": {
    "praise": {
      "w": "thanks",
      "ar": "شكر",
      "s": "The teacher gave him thanks for his work."
    },
    "pregnant": {
      "w": "expecting",
      "ar": "حامل",
      "s": "My sister is expecting and very happy."
    },
    "preparation": {
      "w": "planning",
      "ar": "تخطيط",
      "s": "The planning for the exam took a week."
    },
    "presence": {
      "w": "attendance",
      "ar": "حضور",
      "s": "Your attendance at the meeting is important."
    },
    "preserve": {
      "w": "protect",
      "ar": "يحمي",
      "s": "We must protect the old buildings."
    },
    "prime": {
      "w": "first",
      "ar": "أول",
      "s": "The first minister visited the city."
    },
    "principle": {
      "w": "rule",
      "ar": "قاعدة",
      "s": "Honesty is a rule, not a habit."
    },
    "priority": {
      "w": "need",
      "ar": "حاجة",
      "s": "Safety is our first need."
    },
    "privacy": {
      "w": "quiet",
      "ar": "هدوء",
      "s": "Everyone needs some quiet."
    },
    "procedure": {
      "w": "process",
      "ar": "عملية",
      "s": "The process for a loan is simple."
    }
  },
  "b2d15p1": {
    "proof": {
      "w": "evidence",
      "ar": "دليل",
      "s": "I need evidence that you paid."
    },
    "proposal": {
      "w": "plan",
      "ar": "خطة",
      "s": "The plan was accepted by the manager."
    },
    "propose": {
      "w": "suggest",
      "ar": "يقترح",
      "s": "I suggest a short meeting tomorrow."
    },
    "prospect": {
      "w": "chance",
      "ar": "فرصة",
      "s": "The chance of a new job excited him."
    },
    "protection": {
      "w": "safety",
      "ar": "أمان",
      "s": "The wall gives safety from the wind."
    },
    "psychologist": {
      "w": "doctor",
      "ar": "دكتور",
      "s": "The doctor spoke to the children."
    },
    "psychology": {
      "w": "science",
      "ar": "علم",
      "s": "She studies science at university."
    },
    "publication": {
      "w": "printing",
      "ar": "طباعة",
      "s": "The printing of the book is next month."
    },
    "pupil": {
      "w": "student",
      "ar": "طالب",
      "s": "Every student received a new book."
    },
    "purchase": {
      "w": "order",
      "ar": "طلب",
      "s": "Keep the receipt for your order."
    }
  },
  "b2d15p2": {
    "pure": {
      "w": "clean",
      "ar": "نضيف",
      "s": "This is clean water, not from the tap."
    },
    "pursue": {
      "w": "follow",
      "ar": "يتبع",
      "s": "He wants to follow a career in design."
    },
    "rank": {
      "w": "level",
      "ar": "مستوى",
      "s": "The school is high in the national level."
    },
    "rapid": {
      "w": "fast",
      "ar": "سريع",
      "s": "There was a fast change in the market."
    },
    "rapidly": {
      "w": "quickly",
      "ar": "بسرعة",
      "s": "Prices are rising quickly."
    },
    "raw": {
      "w": "natural",
      "ar": "طبيعي",
      "s": "The factory buys natural materials from the farm."
    },
    "realistic": {
      "w": "practical",
      "ar": "عملي",
      "s": "We need a practical plan, not a dream."
    },
    "reasonable": {
      "w": "fair",
      "ar": "منصف",
      "s": "The price is fair for this quality."
    },
    "recall": {
      "w": "remember",
      "ar": "يتذكر",
      "s": "I cannot remember his name."
    },
    "recover": {
      "w": "improve",
      "ar": "يتحسن",
      "s": "He will improve in two weeks."
    }
  },
  "b2d15p3": {
    "reduction": {
      "w": "discount",
      "ar": "خصم",
      "s": "The shop gave a small discount."
    },
    "regard": {
      "w": "consider",
      "ar": "يعتبر",
      "s": "I consider her as a friend."
    },
    "regional": {
      "w": "local",
      "ar": "محلي",
      "s": "The local office is in Alexandria."
    },
    "register": {
      "w": "record",
      "ar": "يسجل",
      "s": "Please record your name at the desk."
    },
    "regret": {
      "w": "hate",
      "ar": "يكره",
      "s": "I hate my answer at the meeting."
    },
    "regulation": {
      "w": "law",
      "ar": "قانون",
      "s": "The new law starts in June."
    },
    "relatively": {
      "w": "fairly",
      "ar": "نسبياً",
      "s": "The flat is fairly cheap."
    },
    "relevant": {
      "w": "useful",
      "ar": "مفيد",
      "s": "Please send only useful papers."
    },
    "relief": {
      "w": "comfort",
      "ar": "راحة",
      "s": "It was a comfort to hear the news."
    },
    "rely": {
      "w": "depend",
      "ar": "يعتمد",
      "s": "You can depend on this old car."
    }
  },
  "b2d16p1": {
    "remark": {
      "w": "comment",
      "ar": "تعليق",
      "s": "His comment about the price was fair."
    },
    "representative": {
      "w": "agent",
      "ar": "مندوب",
      "s": "The agent of the company called me."
    },
    "reputation": {
      "w": "name",
      "ar": "اسم",
      "s": "The shop has a good name."
    },
    "requirement": {
      "w": "condition",
      "ar": "شرط",
      "s": "Experience is a condition for this job."
    },
    "rescue": {
      "w": "save",
      "ar": "ينقذ",
      "s": "The team will save the lost walkers."
    },
    "reserve": {
      "w": "book",
      "ar": "يحجز",
      "s": "I book a table for Friday."
    },
    "resident": {
      "w": "neighbour",
      "ar": "جار",
      "s": "Every neighbour received a letter."
    },
    "resist": {
      "w": "refuse",
      "ar": "يرفض",
      "s": "I cannot refuse this cake."
    },
    "resolve": {
      "w": "solve",
      "ar": "يحل",
      "s": "We must solve this problem today."
    },
    "resort": {
      "w": "place",
      "ar": "مكان",
      "s": "This town is a summer place."
    }
  },
  "b2d16p2": {
    "retain": {
      "w": "keep",
      "ar": "يحتفظ",
      "s": "The old walls keep the heat."
    },
    "reveal": {
      "w": "show",
      "ar": "يوضح",
      "s": "The report will show the truth."
    },
    "revolution": {
      "w": "war",
      "ar": "حرب",
      "s": "The war changed the country."
    },
    "reward": {
      "w": "prize",
      "ar": "جائزة",
      "s": "He received a prize for his work."
    },
    "rhythm": {
      "w": "beat",
      "ar": "إيقاع",
      "s": "The beat of the song is simple."
    },
    "rid": {
      "w": "free",
      "ar": "يتخلص",
      "s": "We must get free of this old chair."
    },
    "root": {
      "w": "base",
      "ar": "أصل",
      "s": "The base of the tree is deep."
    },
    "rub": {
      "w": "touch",
      "ar": "يلمس",
      "s": "Do not touch your eyes."
    },
    "rubber": {
      "w": "plastic",
      "ar": "بلاستيك",
      "s": "The tyres are made of plastic."
    },
    "rural": {
      "w": "country",
      "ar": "ريفي",
      "s": "Life in country areas is quieter."
    }
  },
  "b2d16p3": {
    "rush": {
      "w": "hurry",
      "ar": "يستعجل",
      "s": "Do not hurry; we have time."
    },
    "satellite": {
      "w": "dish",
      "ar": "دش",
      "s": "The dish sends pictures of the weather."
    },
    "satisfied": {
      "w": "happy",
      "ar": "مبسوط",
      "s": "The customer was happy with the service."
    },
    "satisfy": {
      "w": "please",
      "ar": "يرضي",
      "s": "This answer will not please the teacher."
    },
    "saving": {
      "w": "cut",
      "ar": "تخفيض",
      "s": "The cut on the bill was small."
    },
    "scale": {
      "w": "size",
      "ar": "حجم",
      "s": "The size of the problem is large."
    },
    "scheme": {
      "w": "plan",
      "ar": "خطة",
      "s": "The plan gives free books to pupils."
    },
    "scream": {
      "w": "shout",
      "ar": "يصوت",
      "s": "The children shout with joy."
    },
    "sector": {
      "w": "area",
      "ar": "منطقة",
      "s": "He works in the health area."
    },
    "secure": {
      "w": "safe",
      "ar": "آمن",
      "s": "The building is safe at night."
    }
  },
  "b2d17p1": {
    "seek": {
      "w": "want",
      "ar": "يريد",
      "s": "They want a quiet flat near the school."
    },
    "select": {
      "w": "choose",
      "ar": "يختار",
      "s": "Please choose two photos from the list."
    },
    "selection": {
      "w": "choice",
      "ar": "اختيار",
      "s": "The shop has a wide choice of tea."
    },
    "self": {
      "w": "person",
      "ar": "شخص",
      "s": "The person is not easy to describe."
    },
    "senior": {
      "w": "chief",
      "ar": "رئيس",
      "s": "She is a chief manager in the bank."
    },
    "sensitive": {
      "w": "difficult",
      "ar": "صعب",
      "s": "This is a difficult subject for the family."
    },
    "sequence": {
      "w": "order",
      "ar": "ترتيب",
      "s": "Put the photos in the right order."
    },
    "session": {
      "w": "meeting",
      "ar": "اجتماع",
      "s": "The meeting starts at ten."
    },
    "settle": {
      "w": "live",
      "ar": "يعيش",
      "s": "They want to live in a small town."
    },
    "severe": {
      "w": "strong",
      "ar": "قوي",
      "s": "The storm was strong last night."
    }
  },
  "b2d17p2": {
    "shade": {
      "w": "cover",
      "ar": "غطاء",
      "s": "We sat in the cover of the tree."
    },
    "shadow": {
      "w": "shape",
      "ar": "شكل",
      "s": "The shape of the wall is long."
    },
    "shallow": {
      "w": "low",
      "ar": "منخفض",
      "s": "The water is low near the beach."
    },
    "shame": {
      "w": "pity",
      "ar": "خسارة",
      "s": "It is a pity that he left early."
    },
    "shelter": {
      "w": "cover",
      "ar": "مأوى",
      "s": "The bus stop gives cover from the rain."
    },
    "shock": {
      "w": "surprise",
      "ar": "مفاجأة",
      "s": "The news was a surprise to everyone."
    },
    "shocked": {
      "w": "surprised",
      "ar": "متفاجئ",
      "s": "We were surprised by the price."
    },
    "shooting": {
      "w": "fighting",
      "ar": "قتال",
      "s": "The fighting stopped after one hour."
    },
    "shot": {
      "w": "bullet",
      "ar": "رصاصة",
      "s": "The police heard a bullet at night."
    },
    "significant": {
      "w": "important",
      "ar": "مهم",
      "s": "There was an important change in the plan."
    }
  },
  "b2d17p3": {
    "significantly": {
      "w": "greatly",
      "ar": "بشكل كبير",
      "s": "The price dropped greatly this week."
    },
    "silence": {
      "w": "quiet",
      "ar": "هدوء",
      "s": "There was a long quiet after the question."
    },
    "silk": {
      "w": "cotton",
      "ar": "قطن",
      "s": "She wore a cotton dress."
    },
    "sincere": {
      "w": "honest",
      "ar": "صادق",
      "s": "Please accept my honest thanks."
    },
    "slide": {
      "w": "move",
      "ar": "يتحرك",
      "s": "The children move down the hill."
    },
    "slight": {
      "w": "small",
      "ar": "صغير",
      "s": "There is a small difference between the two."
    },
    "slip": {
      "w": "fall",
      "ar": "يقع",
      "s": "Be careful; the floor is wet and you can fall."
    },
    "slope": {
      "w": "hill",
      "ar": "تلة",
      "s": "The house stands on a steep hill."
    },
    "solar": {
      "w": "sun",
      "ar": "شمس",
      "s": "They installed sun panels on the roof."
    },
    "somewhat": {
      "w": "quite",
      "ar": "شوية",
      "s": "The test was quite difficult."
    }
  },
  "b2d18p1": {
    "soul": {
      "w": "heart",
      "ar": "قلب",
      "s": "Music is good for the heart."
    },
    "specialist": {
      "w": "expert",
      "ar": "خبير",
      "s": "The expert looked at my knee."
    },
    "species": {
      "w": "kind",
      "ar": "نوع",
      "s": "This kind of bird is rare here."
    },
    "spiritual": {
      "w": "holy",
      "ar": "مقدس",
      "s": "The place has a holy feeling."
    },
    "split": {
      "w": "divide",
      "ar": "يقسم",
      "s": "They will divide the bill between them."
    },
    "sponsor": {
      "w": "supporter",
      "ar": "ممول",
      "s": "The bank is the supporter of the match."
    },
    "stable": {
      "w": "firm",
      "ar": "ثابت",
      "s": "The table is firm and strong."
    },
    "stare": {
      "w": "look",
      "ar": "يبص",
      "s": "Do not look at people on the bus."
    },
    "status": {
      "w": "state",
      "ar": "حالة",
      "s": "The state of the order is not clear."
    },
    "steady": {
      "w": "constant",
      "ar": "مستمر",
      "s": "The constant rain lasted two days."
    }
  },
  "b2d18p2": {
    "steel": {
      "w": "iron",
      "ar": "حديد",
      "s": "The bridge is made of iron."
    },
    "steep": {
      "w": "high",
      "ar": "عالي",
      "s": "The street is high near the church."
    },
    "sticky": {
      "w": "wet",
      "ar": "مبلول",
      "s": "The table is wet after the meal."
    },
    "stock": {
      "w": "supply",
      "ar": "مخزون",
      "s": "The shop has no supply of this size."
    },
    "stream": {
      "w": "river",
      "ar": "نهر",
      "s": "A small river runs behind the house."
    },
    "stretch": {
      "w": "extend",
      "ar": "يمد",
      "s": "Extend your arms before you run."
    },
    "strict": {
      "w": "firm",
      "ar": "حازم",
      "s": "The teacher is firm about time."
    },
    "strike": {
      "w": "stop",
      "ar": "يوقف",
      "s": "The workers will stop next week."
    },
    "struggle": {
      "w": "fight",
      "ar": "يحارب",
      "s": "He will fight with the new language."
    },
    "submit": {
      "w": "send",
      "ar": "يبعت",
      "s": "Please send the form before Friday."
    }
  },
  "b2d18p3": {
    "sum": {
      "w": "total",
      "ar": "مجموع",
      "s": "The total of the two numbers is ten."
    },
    "surgery": {
      "w": "operation",
      "ar": "عملية",
      "s": "The operation was a success."
    },
    "surround": {
      "w": "circle",
      "ar": "يطوق",
      "s": "Trees circle the old house."
    },
    "surrounding": {
      "w": "nearby",
      "ar": "قريبة",
      "s": "The nearby villages have no water."
    },
    "suspect": {
      "w": "criminal",
      "ar": "مجرم",
      "s": "The police stopped a criminal near the bank."
    },
    "swear": {
      "w": "promise",
      "ar": "يوعد",
      "s": "I promise that I am telling the truth."
    },
    "sweep": {
      "w": "clean",
      "ar": "ينظف",
      "s": "Please clean the floor after dinner."
    },
    "sympathy": {
      "w": "sadness",
      "ar": "حزن",
      "s": "She sent a message of sadness to the family."
    },
    "tale": {
      "w": "story",
      "ar": "قصة",
      "s": "My grandmother tells a story every night."
    },
    "tank": {
      "w": "container",
      "ar": "خزان",
      "s": "The water container is on the roof."
    }
  },
  "b2d19p1": {
    "tear": {
      "w": "drop",
      "ar": "نقطة",
      "s": "A drop ran down her face."
    },
    "temporary": {
      "w": "short",
      "ar": "قصير",
      "s": "This is a short job for two months."
    },
    "therapy": {
      "w": "treatment",
      "ar": "علاج",
      "s": "He needs treatment for his back."
    },
    "threat": {
      "w": "danger",
      "ar": "خطر",
      "s": "The storm is a danger to the small boats."
    },
    "threaten": {
      "w": "warn",
      "ar": "يحذر",
      "s": "Dark clouds warn rain tonight."
    },
    "thus": {
      "w": "so",
      "ar": "عشان كده",
      "s": "The road was closed; so we took the train."
    },
    "tone": {
      "w": "voice",
      "ar": "صوت",
      "s": "Her voice was calm and clear."
    },
    "tough": {
      "w": "hard",
      "ar": "صعب",
      "s": "The exam was hard this year."
    },
    "transfer": {
      "w": "send",
      "ar": "يبعت",
      "s": "They will send the money on Monday."
    },
    "transform": {
      "w": "change",
      "ar": "يغير",
      "s": "The new lights change the street."
    }
  },
  "b2d19p2": {
    "transition": {
      "w": "change",
      "ar": "تغيير",
      "s": "The change to the new system was smooth."
    },
    "trial": {
      "w": "test",
      "ar": "اختبار",
      "s": "The test starts next week."
    },
    "tropical": {
      "w": "hot",
      "ar": "حار",
      "s": "The city has a hot climate."
    },
    "truly": {
      "w": "really",
      "ar": "بجد",
      "s": "I am really grateful for your help."
    },
    "trust": {
      "w": "believe",
      "ar": "يصدق",
      "s": "You can believe this old doctor."
    },
    "tune": {
      "w": "song",
      "ar": "أغنية",
      "s": "He whistled a simple song."
    },
    "tunnel": {
      "w": "passage",
      "ar": "ممر",
      "s": "The train went through a long passage."
    },
    "ultimately": {
      "w": "finally",
      "ar": "في الآخر",
      "s": "Finally, the choice is yours."
    },
    "unconscious": {
      "w": "sleeping",
      "ar": "نايم",
      "s": "He was sleeping after the fall."
    },
    "unexpected": {
      "w": "sudden",
      "ar": "مفاجئ",
      "s": "The visit was sudden but welcome."
    }
  },
  "b2d19p3": {
    "unique": {
      "w": "special",
      "ar": "مميز",
      "s": "This is a special old building."
    },
    "universe": {
      "w": "space",
      "ar": "فضاء",
      "s": "Space is very large."
    },
    "unknown": {
      "w": "hidden",
      "ar": "مخفي",
      "s": "The writer is hidden in Egypt."
    },
    "upon": {
      "w": "on",
      "ar": "على",
      "s": "On arrival, please call me."
    },
    "upper": {
      "w": "top",
      "ar": "أعلى",
      "s": "The top floor is empty."
    },
    "upwards": {
      "w": "up",
      "ar": "فوق",
      "s": "Prices moved up this month."
    },
    "urban": {
      "w": "city",
      "ar": "مدينة",
      "s": "City life is faster than village life."
    },
    "urge": {
      "w": "ask",
      "ar": "يطلب",
      "s": "I ask you to read the contract."
    },
    "vaccine": {
      "w": "medicine",
      "ar": "دوا",
      "s": "The medicine is free for children."
    },
    "vary": {
      "w": "change",
      "ar": "يتغير",
      "s": "Prices change from shop to shop."
    }
  },
  "b2d20p1": {
    "vast": {
      "w": "huge",
      "ar": "ضخم",
      "s": "A huge desert lies behind the village."
    },
    "venue": {
      "w": "place",
      "ar": "مكان",
      "s": "The place of the match changed."
    },
    "via": {
      "w": "through",
      "ar": "عبر",
      "s": "We sent the papers through email."
    },
    "victory": {
      "w": "win",
      "ar": "فوز",
      "s": "The win came in the last minute."
    },
    "violence": {
      "w": "fighting",
      "ar": "قتال",
      "s": "The film has too much fighting."
    },
    "virtual": {
      "w": "online",
      "ar": "أونلاين",
      "s": "We had an online meeting on Monday."
    },
    "vision": {
      "w": "plan",
      "ar": "خطة",
      "s": "His plan for the city is clear."
    },
    "visual": {
      "w": "clear",
      "ar": "واضح",
      "s": "The display is a clear guide to the lesson."
    },
    "vital": {
      "w": "essential",
      "ar": "أساسي",
      "s": "Sleep is essential for the body."
    },
    "vitamin": {
      "w": "mineral",
      "ar": "معدن",
      "s": "This fruit is full of mineral C."
    }
  },
  "b2d20p2": {
    "volume": {
      "w": "level",
      "ar": "مستوى",
      "s": "The level of the music is too high."
    },
    "wage": {
      "w": "salary",
      "ar": "مرتب",
      "s": "The salary is paid every Friday."
    },
    "weakness": {
      "w": "fault",
      "ar": "عيب",
      "s": "His only fault is sweets."
    },
    "wealth": {
      "w": "money",
      "ar": "فلوس",
      "s": "The money of the country is in its people."
    },
    "wealthy": {
      "w": "rich",
      "ar": "غني",
      "s": "He comes from a rich family."
    },
    "well-being": {
      "w": "health",
      "ar": "صحة",
      "s": "Sleep is good for your health."
    },
    "whereas": {
      "w": "but",
      "ar": "بس",
      "s": "I like tea, but he likes coffee."
    },
    "wherever": {
      "w": "anywhere",
      "ar": "في أي مكان",
      "s": "You can sit anywhere you like."
    },
    "whom": {
      "w": "who",
      "ar": "اللي",
      "s": "The man who I met was a doctor."
    },
    "widely": {
      "w": "often",
      "ar": "كتير",
      "s": "This book is often read in schools."
    }
  },
  "b2d20p3": {
    "wildlife": {
      "w": "nature",
      "ar": "طبيعة",
      "s": "The park protects the local nature."
    },
    "willing": {
      "w": "ready",
      "ar": "مستعد",
      "s": "She is ready to help us today."
    },
    "wire": {
      "w": "cable",
      "ar": "كابل",
      "s": "The cable of the fence is broken."
    },
    "wise": {
      "w": "sensible",
      "ar": "منطقي",
      "s": "It was a sensible decision to wait."
    },
    "witness": {
      "w": "viewer",
      "ar": "مشاهد",
      "s": "A viewer saw the whole accident."
    },
    "wound": {
      "w": "cut",
      "ar": "قطع",
      "s": "The cut on his hand is small."
    },
    "wrap": {
      "w": "cover",
      "ar": "يغطي",
      "s": "Please cover the glass in paper."
    },
    "zone": {
      "w": "area",
      "ar": "منطقة",
      "s": "Parking is not allowed in this area."
    }
  }
};
