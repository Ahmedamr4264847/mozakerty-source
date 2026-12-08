// The grammar track. One rule per entry, each sitting inside its own level at a day boundary, so
// the rules arrive in the same order the days do: A1 first, then A2, B1 and B2. Each rule carries
// the Arabic explanation, English examples, a video lesson, and practice questions. A1
// A2, B1 and B2 are written; the list is complete.
export type GrammarExample = { en: string; ar: string };
export type GrammarSection = { head: string; body: string; examples?: GrammarExample[] };
export type GrammarQ = { ask: string; en?: string; opts: string[]; right: string; why: string };
export type GrammarVideo = { id: string; title: string; channel: string; why: string };
export type GrammarRule = {
    id: string;
    level: string;
    title: string;
    /** The rule shows up in the day strip right after this day. */
    afterDay: number;
    ready: boolean;
    intro?: string;
    sections?: GrammarSection[];
    quiz?: GrammarQ[];
    video?: GrammarVideo;
};

export const GRAMMAR_RULES: GrammarRule[] = [
    {
        id: 'a1-1',
        level: 'A1',
        title: 'الضمائر و verb to be',
        afterDay: 7,
        ready: true,
        intro: 'أول حاجة في أي لغة: مين اللي بيتكلم، وفين الفعل. الضمائر السبعة، وفعل to be بصوره التلاتة، والنفي والسؤال.',
        video: {
            id: '929jxBdtUSM',
            title: 'How to Use To Be in English - Using Be in English Grammar Lesson',
            channel: 'Oxford Online English',
            why: 'شرح من Oxford Online English بياخد am و is و are بالترتيب اللي في الدرس ده: الإثبات، بعدين النفي، بعدين السؤال، بأمثلة بطيئة ومناسبة لأول مستوى.',
        },
        sections: [
            {
                head: 'الضمائر',
                body: 'الضمائر بتقف مكان الاسم، وفي الإنجليزي سبع ضمائر للفاعل. كل ضمير ليه فعله الخاص، فلو عرفت الضمير عرفت الفعل.',
                examples: [
                    { en: 'I', ar: 'أنا' },
                    { en: 'you', ar: 'انت / انتو' },
                    { en: 'he', ar: 'هو' },
                    { en: 'she', ar: 'هي' },
                    { en: 'it', ar: 'لغير العاقل (حاجة أو حيوان)' },
                    { en: 'we', ar: 'احنا' },
                    { en: 'they', ar: 'هم' },
                ],
            },
            {
                head: 'فعل to be: am / is / are',
                body: 'to be معناه (يكون)، وفي المضارع ليه تلات صور: am مع I، و is مع he و she و it، و are مع you و we و they. في العربي بنقول (هو دكتور) من غير فعل، عشان كده بنسقطه في الإنجليزي، والجملة من غيره مش جملة.',
                examples: [
                    { en: 'I am a student.', ar: 'أنا طالب.' },
                    { en: 'He is my brother.', ar: 'هو أخويا.' },
                    { en: 'She is at home.', ar: 'هي في البيت.' },
                    { en: 'It is cold today.', ar: 'الجو ساقع النهاردة.' },
                    { en: 'We are ready.', ar: 'احنا جاهزين.' },
                    { en: 'They are teachers.', ar: 'هم مدرسين.' },
                ],
            },
            {
                head: 'الاختصار',
                body: 'في الكلام اليومي بنلزق الضمير في الفعل: I am = I\'m، he is = he\'s، she is = she\'s، it is = it\'s، you are = you\'re، we are = we\'re، they are = they\'re. ده الشكل اللي هتسمعه في الأفلام والكلام العادي.',
                examples: [
                    { en: "I'm tired.", ar: 'أنا تعبان.' },
                    { en: "She's a doctor.", ar: 'هي دكتورة.' },
                    { en: "We're late.", ar: 'احنا متأخرين.' },
                ],
            },
            {
                head: 'النفي',
                body: 'بنحط not بعد الفعل على طول: am not، و is not = isn\'t، و are not = aren\'t.',
                examples: [
                    { en: 'I am not late.', ar: 'أنا مش متأخر.' },
                    { en: "He isn't here.", ar: 'هو مش هنا.' },
                    { en: "They aren't ready.", ar: 'هم مش جاهزين.' },
                ],
            },
            {
                head: 'السؤال والجواب القصير',
                body: 'في السؤال بنقدّم الفعل على الفاعل: Are you ready? و Is she a teacher? والجواب القصير بيرجّع الضمير والفعل: Yes, I am. و No, she isn\'t. ومش بنقول Yes, I\'m في الجواب القصير.',
                examples: [
                    { en: 'Are you ready? Yes, I am.', ar: 'انت جاهز؟ أيوه.' },
                    { en: "Is she a teacher? No, she isn't.", ar: 'هي مدرسة؟ لأ.' },
                ],
            },
            {
                head: 'الغلطة الشهيرة',
                body: 'أكتر غلطة في المستوى ده إن الجملة تيجي من غير فعل: (He a doctor) غلط، والصح (He is a doctor). وغلطة تانية إنك تحط am قبل فعل تاني: (I am agree) غلط، لأن agree فعل لوحده، والصح (I agree).',
                examples: [
                    { en: 'He is a doctor.', ar: 'هو دكتور.' },
                    { en: 'I agree.', ar: 'أنا موافق.' },
                ],
            },
        ],
        quiz: [
            { ask: 'اختار الصح.', en: '___ a student.', opts: ['I am', 'I is', 'I are', 'I be'], right: 'I am', why: 'مع I بنستخدم am دايماً.' },
            { ask: 'اختار الصح.', en: 'She ___ my sister.', opts: ['is', 'am', 'are', 'be'], right: 'is', why: 'she بتاخد is.' },
            { ask: 'اختار الصح.', en: 'They ___ from Egypt.', opts: ['are', 'is', 'am', 'be'], right: 'are', why: 'they جمع، فبتاخد are.' },
            { ask: 'اختار الصح.', en: 'It ___ cold today.', opts: ['is', 'are', 'am', 'be'], right: 'is', why: 'it للمفرد غير العاقل، وبياخد is.' },
            { ask: 'اختار النفي الصح.', en: 'He ___ here now.', opts: ["isn't", "aren't", "amn't", 'not is'], right: "isn't", why: 'النفي بيبقى is + not، يعني isn\'t.' },
            { ask: 'اختار السؤال الصح.', en: '___ you tired?', opts: ['Are', 'Is', 'Am', 'Be'], right: 'Are', why: 'في السؤال بنقدّم الفعل: Are you ...?' },
            { ask: 'اختار الصح.', en: 'My brother and I ___ at home.', opts: ['are', 'is', 'am', 'be'], right: 'are', why: 'اتنين مع بعض = we، و we بتاخد are.' },
            { ask: 'This is Rana. ___ is a doctor.', opts: ['She', 'He', 'It', 'They'], right: 'She', why: 'Rana بنت، فبنستخدم she.' },
            { ask: 'اختار الجملة الصح.', opts: ['He is a teacher.', 'He a teacher.', 'He are a teacher.', 'He am a teacher.'], right: 'He is a teacher.', why: 'الجملة في الإنجليزي لازم يكون فيها فعل: he + is.' },
            { ask: 'اختار الصح.', en: 'I ___ not late.', opts: ['am', 'is', 'are', 'be'], right: 'am', why: 'مع I بنقول am not.' },
        ],
    },
    {
        id: 'a1-2',
        level: 'A1',
        title: 'المضارع البسيط',
        afterDay: 14,
        ready: true,
        intro: 'الحاجة اللي بتتكرر: كل يوم، كل أسبوع، أو حقيقة ثابتة. ده أكتر زمن هتستخدمه في الكلام العادي.',
        video: {
            id: 'FWJRwasIWnM',
            title: 'Present simple tense - English grammar lessons',
            channel: 'British Council LearnEnglish Teens',
            why: 'فيديو من British Council مكتوب لمتعلم المستوى الأول: الشكل، بعدين he/she/it، بعدين النفي والسؤال، بنفس ترتيب الدرس هنا ومدة قصيرة.',
        },
        sections: [
            {
                head: 'إمتى بنستخدمه',
                body: 'المضارع البسيط للعادة والحاجة اللي بتتكرر، وللحقيقة الثابتة. مش للحاجة اللي بتحصل دلوقتي، دي ليها زمن تاني.',
                examples: [
                    { en: 'I drink tea every morning.', ar: 'أنا بشرب شاي كل صباح.' },
                    { en: 'She works in a bank.', ar: 'هي بتشتغل في بنك.' },
                    { en: 'The sun rises in the east.', ar: 'الشمس بتشرق من الشرق.' },
                ],
            },
            {
                head: 'الشكل: الفعل زي ما هو',
                body: 'مع I و you و we و they الفعل بيفضل زي ما هو، من غير أي إضافة.',
                examples: [
                    { en: 'I play football.', ar: 'أنا بلعب كورة.' },
                    { en: 'We study English.', ar: 'احنا بندرس إنجليزي.' },
                    { en: 'They live in Cairo.', ar: 'هم عايشين في القاهرة.' },
                ],
            },
            {
                head: 'he / she / it: بنزود s',
                body: 'مع he و she و it بنزود s على الفعل. ولو الفعل خالص بـ o أو sh أو ch أو ss أو x بنزود es. ولو خالص بحرف ساكن + y بنحوّلها ies.',
                examples: [
                    { en: 'He plays tennis.', ar: 'هو بيلعب تنس.' },
                    { en: 'She goes to school.', ar: 'هي بتروح المدرسة.' },
                    { en: 'He watches TV.', ar: 'هو بيتفرج على التلفزيون.' },
                    { en: 'She studies at night.', ar: 'هي بتدرس بالليل.' },
                ],
            },
            {
                head: 'النفي والسؤال: do / does',
                body: 'النفي بـ don\'t مع I/you/we/they، و doesn\'t مع he/she/it، والفعل بيرجع من غير s. والسؤال بنقدّم do أو does، والفعل برضه من غير s.',
                examples: [
                    { en: "I don't like coffee.", ar: 'أنا مش بحب القهوة.' },
                    { en: "She doesn't work on Friday.", ar: 'هي مبتشتغلش يوم الجمعة.' },
                    { en: 'Do you speak English?', ar: 'انت بتتكلم إنجليزي؟' },
                    { en: 'Does he live here?', ar: 'هو عايش هنا؟' },
                ],
            },
        ],
        quiz: [
            { ask: 'اختار الصح.', en: 'She ___ in a bank.', opts: ['works', 'work', 'working', 'is work'], right: 'works', why: 'she بتاخد s على الفعل.' },
            { ask: 'اختار الصح.', en: 'They ___ English every day.', opts: ['study', 'studies', 'studying', 'is study'], right: 'study', why: 'they من غير s.' },
            { ask: 'اختار الصح.', en: 'He ___ TV at night.', opts: ['watches', 'watch', 'watchs', 'watching'], right: 'watches', why: 'الفعل watch خالص بـ ch، فبنزود es.' },
            { ask: 'اختار النفي الصح.', en: 'I ___ like coffee.', opts: ["don't", "doesn't", 'am not', 'not'], right: "don't", why: 'مع I بنستخدم don\'t.' },
            { ask: 'اختار النفي الصح.', en: 'She ___ work on Friday.', opts: ["doesn't", "don't", "isn't", 'not'], right: "doesn't", why: 'مع she بنستخدم doesn\'t، والفعل بيرجع من غير s.' },
            { ask: 'اختار السؤال الصح.', en: '___ you speak English?', opts: ['Do', 'Does', 'Are', 'Is'], right: 'Do', why: 'مع you السؤال بيبدأ بـ Do.' },
            { ask: 'اختار الصح.', en: 'The sun ___ in the east.', opts: ['rises', 'rise', 'rising', 'is rise'], right: 'rises', why: 'the sun = it، فبنزود s: rise ← rises.' },
            { ask: 'اختار الجملة الصح.', opts: ['She goes to school.', 'She go to school.', 'She going to school.', 'She is go to school.'], right: 'She goes to school.', why: 'she + go + es = goes.' },
        ],
    },
    {
        id: 'a1-3',
        level: 'A1',
        title: 'a/an/the والجمع',
        afterDay: 21,
        ready: true,
        intro: 'امتى تقول a، وامتى an، وامتى the، وإزاي تعمل الجمع. الحاجة اللي بتفرق بين جملة صح وجملة شكلها صح.',
        video: {
            id: 'RDkx4J__-QY',
            title: 'Articles – English Grammar Lessons',
            channel: 'Ellii (formerly ESL Library)',
            why: 'شرح من دار نشر متخصصة في تعليم الإنجليزي، بيقارن a و an و the في نفس الفيديو بأمثلة مصورة، مناسب للمستوى ده ومدته قصيرة.',
        },
        sections: [
            {
                head: 'a و an',
                body: 'بنستخدم a أو an قبل الاسم المفرد اللي بنذكره لأول مرة، ومعناها (واحد من كتير). an قبل الحرف اللي بننطقه متحرك (a, e, i, o, u)، و a قبل الباقي. العبرة بالنطق مش بالكتابة.',
                examples: [
                    { en: 'a book', ar: 'كتاب' },
                    { en: 'a car', ar: 'عربية' },
                    { en: 'an apple', ar: 'تفاحة' },
                    { en: 'an hour', ar: 'ساعة (الـ h مش بننطقها)' },
                    { en: 'a university', ar: 'جامعة (بننطقها yu)' },
                ],
            },
            {
                head: 'the',
                body: 'بنستخدم the لما الحاجة معروفة أو اتكلمنا عنها قبل كده، أو لما تبقى واحدة بس في الدنيا.',
                examples: [
                    { en: 'The book on the table is mine.', ar: 'الكتاب اللي على الترابيزة بتاعي.' },
                    { en: 'Close the door.', ar: 'اقفل الباب.' },
                    { en: 'The sun is hot today.', ar: 'الشمس حرّة النهاردة.' },
                ],
            },
            {
                head: 'الجمع',
                body: 'الجمع العادي بنزود s. ولو الاسم خالص بـ s أو sh أو ch أو x بنزود es. ولو خالص بحرف ساكن + y بنحوّل الـ y لـ ies. وفيه جمع شاذ بيتحفظ.',
                examples: [
                    { en: 'book → books', ar: 'كتاب / كتب' },
                    { en: 'box → boxes', ar: 'علبة / علب' },
                    { en: 'city → cities', ar: 'مدينة / مدن' },
                    { en: 'man → men', ar: 'راجل / رجالة' },
                    { en: 'child → children', ar: 'طفل / أطفال' },
                ],
            },
            {
                head: 'اللي مبياخدش a',
                body: 'الأسماء اللي مبتتعدش زي water و rice و money مبتاخدش a. والجمع مش بنحط قبله a، فبنقول a book ومش بنقول a books.',
                examples: [
                    { en: 'I drink water.', ar: 'أنا بشرب مية.' },
                    { en: 'Give me some rice.', ar: 'اديني شوية رز.' },
                    { en: 'She has two books.', ar: 'عندها كتابين.' },
                ],
            },
        ],
        quiz: [
            { ask: 'اختار الصح.', en: 'I have ___ apple.', opts: ['an', 'a', 'the', '—'], right: 'an', why: 'apple بتبدأ بحرف متحرك، فبنستخدم an.' },
            { ask: 'اختار الصح.', en: 'She is ___ teacher.', opts: ['a', 'an', 'the', '—'], right: 'a', why: 'teacher مفرد ومش معروفة، فبنستخدم a.' },
            { ask: 'اختار الصح.', en: '___ sun is hot today.', opts: ['The', 'A', 'An', '—'], right: 'The', why: 'الشمس واحدة بس، فبنستخدم the.' },
            { ask: 'اختار الجمع الصح.', en: 'There are two ___ on the table.', opts: ['boxes', 'boxs', 'boxies', 'box'], right: 'boxes', why: 'box خالص بـ x، فالجمع بـ es.' },
            { ask: 'اختار الجمع الصح.', en: 'One city, two ___.', opts: ['cities', 'citys', 'cityes', 'city'], right: 'cities', why: 'city خالص بحرف ساكن + y، فبنحوّلها ies.' },
            { ask: 'اختار الصح.', en: 'I need ___ water.', opts: ['—', 'a', 'an', 'two'], right: '—', why: 'water مبتتعدش، فمش بنحط a.' },
            { ask: 'اختار الجملة الصح.', opts: ['I have a book.', 'I have book.', 'I have a books.', 'I have an book.'], right: 'I have a book.', why: 'a قبل المفرد، والجمع مش بياخد a.' },
            { ask: 'اختار الصح.', en: 'It took ___ hour.', opts: ['an', 'a', 'the', '—'], right: 'an', why: 'hour بننطقها بحرف متحرك، فبنستخدم an.' },
        ],
    },
    {
        id: 'a1-4',
        level: 'A1',
        title: 'المضارع المستمر',
        afterDay: 28,
        ready: true,
        intro: 'الحاجة اللي بتحصل دلوقتي، في اللحظة اللي بتتكلم فيها. الفرق بينه وبين المضارع البسيط هو أهم حاجة هنا.',
        video: {
            id: 'oBbJNjjSYBo',
            title: 'Present Continuous Tense - English grammar tutorial video lesson',
            channel: 'englishgrammarspot',
            why: 'شرح مباشر لشكل am/is/are + ing وإضافة ing، ببطء وبأمثلة قصيرة، وبيركز على نفس نقط الدرس هنا.',
        },
        sections: [
            {
                head: 'إمتى بنستخدمه',
                body: 'المضارع المستمر للحاجة اللي بتحصل دلوقتي، أو في الفترة دي. ولو بتتكلم عن عادة، استخدم المضارع البسيط.',
                examples: [
                    { en: 'I am writing now.', ar: 'أنا بكتب دلوقتي.' },
                    { en: 'She is working today.', ar: 'هي بتشتغل النهاردة.' },
                    { en: 'Look! It is raining.', ar: 'بص! الدنيا بتمطر.' },
                ],
            },
            {
                head: 'الشكل: am / is / are + الفعل + ing',
                body: 'بنحط am مع I، و is مع he/she/it، و are مع you/we/they، وبعدهم الفعل + ing.',
                examples: [
                    { en: 'He is playing.', ar: 'هو بيلعب.' },
                    { en: 'We are studying.', ar: 'احنا بندرس.' },
                    { en: 'They are eating.', ar: 'هم بياكلوا.' },
                ],
            },
            {
                head: 'إضافة ing',
                body: 'الفعل العادي بنزود ing على طول. ولو خالص بـ e بنشيلها: make ← making. ولو فعل قصير آخره ساكن قبله متحرك، بنضاعف الساكن: run ← running.',
                examples: [
                    { en: 'read → reading', ar: 'يقرا / بيقرا' },
                    { en: 'make → making', ar: 'يعمل / بيعمل' },
                    { en: 'run → running', ar: 'يجري / بيجري' },
                    { en: 'sit → sitting', ar: 'يقعد / بيقعد' },
                ],
            },
            {
                head: 'النفي والسؤال',
                body: 'النفي بنحط not بعد am/is/are، والسؤال بنقدّمهم على الفاعل.',
                examples: [
                    { en: "She isn't sleeping.", ar: 'هي مش نايمة.' },
                    { en: "I'm not working now.", ar: 'أنا مش بشتغل دلوقتي.' },
                    { en: 'Is he coming?', ar: 'هو جاي؟' },
                ],
            },
        ],
        quiz: [
            { ask: 'اختار الصح.', en: 'She ___ reading now.', opts: ['is', 'am', 'are', 'be'], right: 'is', why: 'she بتاخد is.' },
            { ask: 'اختار الصح.', en: 'They ___ playing football.', opts: ['are', 'is', 'am', 'be'], right: 'are', why: 'they بتاخد are.' },
            { ask: 'اختار الصح.', en: 'I ___ writing a letter.', opts: ['am', 'is', 'are', 'be'], right: 'am', why: 'مع I بنستخدم am.' },
            { ask: 'اختار الصح.', en: 'He is ___ TV.', opts: ['watching', 'watch', 'watches', 'watchs'], right: 'watching', why: 'بعد is بنحط الفعل + ing.' },
            { ask: 'اختار الصح.', en: 'The baby is ___.', opts: ['sleeping', 'sleep', 'sleeps', 'slept'], right: 'sleeping', why: 'is + الفعل + ing.' },
            { ask: 'اختار الصح.', en: 'She is ___ a cake.', opts: ['making', 'makeing', 'make', 'makes'], right: 'making', why: 'make بنشيل الـ e ونزود ing.' },
            { ask: 'اختار الصح.', en: 'He is ___ in the park.', opts: ['running', 'runing', 'runs', 'run'], right: 'running', why: 'run ساكن قبله متحرك، فبنضاعف النون.' },
            { ask: 'اختار الجملة الصح.', opts: ["She isn't sleeping.", 'She not sleeping.', "She doesn't sleeping.", "She isn't sleep."], right: "She isn't sleeping.", why: 'النفي: is + not = isn\'t، والفعل بيفضل + ing.' },
        ],
    },
    {
        id: 'a2-1',
        level: 'A2',
        title: 'الماضي البسيط',
        afterDay: 7,
        ready: true,
        intro: 'اللي حصل وخلص في وقت معروف. الفعل المنتظم بياخد ed، والشاذ ليه شكل تاني، والنفي والسؤال بيدخل فيهم did.',
        video: {
            id: 'MI3S3kdkofo',
            title: 'Simple Past – Grammar & Verb Tenses',
            channel: 'Ellii (formerly ESL Library)',
            why: 'Ellii بتشرح المنتظم والشاذ الأول، وبعدهم النفي والسؤال، بنفس ترتيب الأقسام هنا، بأمثلة قصيرة وسرعة مناسبة لمستوى A2.',
        },
        sections: [
            {
                head: 'امتى نستخدمه',
                body: 'لحاجة حصلت وخلصت في وقت معروف في الماضي، والوقت ده إما مذكور في الجملة أو مفهوم من الكلام: امبارح، الأسبوع اللي فات، سنة كذا، من ساعتين.',
                examples: [
                    { en: 'I visited my uncle yesterday.', ar: 'زرت عمي امبارح.' },
                    { en: 'She finished the book last week.', ar: 'هي خلصت الكتاب الأسبوع اللي فات.' },
                    { en: 'We moved to Cairo in 2019.', ar: 'احنا انتقلنا القاهرة سنة 2019.' },
                    { en: 'They arrived two hours ago.', ar: 'هم وصلوا من ساعتين.' },
                ],
            },
            {
                head: 'الفعل المنتظم: + ed',
                body: 'معظم الأفعال بتاخد ed وبس. وفيه تلات حالات في الكتابة: الفعل اللي آخره e بياخد d بس، والفعل اللي آخره y قبله حرف ساكن الـ y بتتحول i، والفعل القصير اللي آخره ساكن قبله متحرك بيتضاعف حرفه الأخير.',
                examples: [
                    { en: 'work → worked', ar: 'اشتغل' },
                    { en: 'live → lived', ar: 'عاش / سكن' },
                    { en: 'study → studied', ar: 'ذاكر' },
                    { en: 'stop → stopped', ar: 'وقف' },
                    { en: 'watch → watched', ar: 'اتفرج' },
                    { en: 'play → played', ar: 'لعب' },
                ],
            },
            {
                head: 'الأفعال الشاذة',
                body: 'الأفعال الشاذة مش بتاخد ed، ولكل واحد شكل بيتحفظ. دول أشهر اللي هتقابلهم كل يوم، ولو حفظتهم هتعدي نص الأسئلة.',
                examples: [
                    { en: 'go → went', ar: 'راح' },
                    { en: 'see → saw', ar: 'شاف' },
                    { en: 'eat → ate', ar: 'أكل' },
                    { en: 'have → had', ar: 'كان معاه / أكل' },
                    { en: 'take → took', ar: 'خد' },
                    { en: 'buy → bought', ar: 'اشترى' },
                    { en: 'come → came', ar: 'جه' },
                    { en: 'send → sent', ar: 'بعت' },
                ],
            },
            {
                head: 'النفي: didn\'t + الفعل الأصلي',
                body: 'في النفي بنحط didn\'t وبعدها الفعل يرجع لشكله الأصلي من غير ed ومن غير تصريف. الـ didn\'t هي اللي شايلة معنى الماضي، فالفعل يبقى مجرد.',
                examples: [
                    { en: 'I didn\'t go to work yesterday.', ar: 'مرحتش الشغل امبارح.' },
                    { en: 'She didn\'t call me.', ar: 'هي مكتبتليش.' },
                    { en: 'They didn\'t finish the project.', ar: 'هم مخلصوش المشروع.' },
                ],
            },
            {
                head: 'السؤال: Did + الفاعل + الفعل الأصلي',
                body: 'السؤال بيبدأ بـ Did، وبعدها الفاعل، وبعدها الفعل الأصلي. والجواب القصير بيدي did أو didn\'t، مش الفعل نفسه.',
                examples: [
                    { en: 'Did you see him?', ar: 'شوفته؟' },
                    { en: 'Did she call you?', ar: 'هي كلمتك؟' },
                    { en: 'Where did you go?', ar: 'رحت فين؟' },
                    { en: 'Yes, I did. / No, I didn\'t.', ar: 'أيوه شفته. / لأ مشوفتوش.' },
                ],
            },
            {
                head: 'الغلطة اللي بتتكرر',
                body: 'أشهر غلطتين: إنك تستخدم الماضي مع did (زي did went)، وإنك تسيب الفعل في الماضي بعد didn\'t (زي didn\'t saw). الاتنين غلط، لأن did لوحدها كفاية تحمل الماضي.',
                examples: [
                    { en: 'I didn\'t see him.', ar: 'صح' },
                    { en: 'I didn\'t saw him.', ar: 'غلط' },
                    { en: 'Did you go out?', ar: 'صح' },
                    { en: 'Did you went out?', ar: 'غلط' },
                ],
            },
        ],
        quiz: [
            { ask: 'اختار الصح.', en: 'I ___ my homework yesterday.', opts: ['finished', 'finish', 'finishing', 'finishes'], right: 'finished', why: 'حدث خلص في الماضي، والفعل المنتظم بياخد ed.' },
            { ask: 'اختار الصح.', en: 'She ___ to Cairo last year.', opts: ['moved', 'move', 'moves', 'moving'], right: 'moved', why: 'فعل منتهي بـ e بياخد d بس: move → moved.' },
            { ask: 'اختار الصح.', en: 'They ___ the film two days ago.', opts: ['saw', 'see', 'seen', 'seeing'], right: 'saw', why: 'see فعل شاذ، وماضيه saw.' },
            { ask: 'اختار الصح.', en: 'He ___ his keys at home.', opts: ['left', 'leave', 'leaves', 'leaving'], right: 'left', why: 'leave شاذ، وماضيه left.' },
            { ask: 'اختار النفي الصح.', en: 'I ___ the meeting.', opts: ["didn't attend", "didn't attended", 'not attended', "don't attended"], right: "didn't attend", why: 'بعد didn\'t الفعل يرجع لأصله من غير ed.' },
            { ask: 'اختار السؤال الصح.', en: '___ you visit your family?', opts: ['Did', 'Do', 'Were', 'Have'], right: 'Did', why: 'السؤال في الماضي البسيط بيبدأ بـ Did وبعده الفعل الأصلي.' },
            { ask: 'اختار الصح.', en: 'We ___ dinner at a restaurant last night.', opts: ['had', 'have', 'has', 'having'], right: 'had', why: 'have شاذ، وماضيه had.' },
            { ask: 'اختار الصح.', en: 'She didn\'t ___ the message.', opts: ['read', 'readed', 'reads', 'reading'], right: 'read', why: 'بعد didn\'t بنستخدم الفعل الأصلي read.' },
            { ask: 'اختار الصح.', en: 'I ___ three emails this morning.', opts: ['sent', 'send', 'sends', 'sending'], right: 'sent', why: 'send شاذ، وماضيه sent.' },
            { ask: 'اختار الجملة الصح.', opts: ['He didn\'t go to school yesterday.', 'He didn\'t went to school yesterday.', 'He not go to school yesterday.', 'He didn\'t goes to school yesterday.'], right: 'He didn\'t go to school yesterday.', why: 'النفي: didn\'t + الفعل الأصلي go، من غير تصريف.' },
        ],
    },
    {
        id: 'a2-2',
        level: 'A2',
        title: 'الماضي المستمر',
        afterDay: 13,
        ready: true,
        intro: 'اللي كان شغال في وقت معين في الماضي، واللي اتقطع بحاجة تانية. was أو were + الفعل + ing.',
        video: {
            id: 'MGLedoA3SSE',
            title: 'The Past Continuous Tense: The Grammar Gameshow Episode 9',
            channel: 'BBC Learning English',
            why: 'حلقة قصيرة من BBC Learning English بتغطي was/were + ing واستخدامه كخلفية بيقطعها حدث تاني، وفيها أسئلة بتثبت الفرق بين الماضي البسيط والمستمر.',
        },
        sections: [
            {
                head: 'التكوين: was / were + ing',
                body: 'was مع I و he و she و it، و were مع you و we و they. وبعدها الفعل بياخد ing.',
                examples: [
                    { en: 'I was studying at 8 o\'clock.', ar: 'كنت بذاكر الساعة 8.' },
                    { en: 'She was cooking when I arrived.', ar: 'هي كانت بتطبخ لما وصلت.' },
                    { en: 'They were playing football.', ar: 'هم كانوا بيلعبوا كورة.' },
                    { en: 'We were waiting outside.', ar: 'احنا كنا مستنيين بره.' },
                ],
            },
            {
                head: 'امتى نستخدمه',
                body: 'لحاجة كانت شغالة في وقت معين في الماضي، مش مهم خلصت امتى. الفرق عن الماضي البسيط إن ده كان مستمر مش لحظة واحدة.',
                examples: [
                    { en: 'At 7 I was having breakfast.', ar: 'الساعة 7 كنت بتفطر.' },
                    { en: 'Last night we were watching a film.', ar: 'امبارح بالليل كنا بنتفرج على فيلم.' },
                    { en: 'I watched a film last night.', ar: 'اتفرجت على فيلم امبارح (خلص).' },
                ],
            },
            {
                head: 'مع الماضي البسيط: حاجة قطعت حاجة',
                body: 'الخلفية اللي كانت مستمرة بتبقى ماضي مستمر، والحاجة اللي قطعتها بتبقى ماضي بسيط. مع while بنستخدم المستمر، ومع when بنستخدم البسيط.',
                examples: [
                    { en: 'I was walking home when it started to rain.', ar: 'كنت ماشي البيت لما الدنيا بدأت تمطر.' },
                    { en: 'While she was cooking, the phone rang.', ar: 'وهي بتطبخ، التليفون رن.' },
                ],
            },
            {
                head: 'النفي والسؤال',
                body: 'النفي بـ wasn\'t أو weren\'t، والسؤال بتقديم was أو were على الفاعل. مفيش did هنا خالص.',
                examples: [
                    { en: 'I wasn\'t sleeping.', ar: 'مكنتش نايم.' },
                    { en: 'They weren\'t listening.', ar: 'هم مكانوش سامعين.' },
                    { en: 'Were you listening?', ar: 'كنت سامع؟' },
                    { en: 'Yes, I was. / No, I wasn\'t.', ar: 'أيوه كنت. / لأ مكنتش.' },
                ],
            },
        ],
        quiz: [
            { ask: 'اختار الصح.', en: 'At 9 o\'clock I ___ dinner.', opts: ['was cooking', 'cooked', 'cook', 'am cooking'], right: 'was cooking', why: 'حدث كان شغال في وقت معين → was + ing.' },
            { ask: 'اختار الصح.', en: 'They ___ football when it started raining.', opts: ['were playing', 'played', 'play', 'are playing'], right: 'were playing', why: 'they بتاخد were، واللعب كان مستمر لما المطر بدأ.' },
            { ask: 'اختار الصح.', en: 'She ___ TV when I called her.', opts: ['was watching', 'watched', 'watches', 'is watching'], right: 'was watching', why: 'she + was + ing، والمكالمة قطعتها.' },
            { ask: 'اختار السؤال الصح.', en: '___ you sleeping at 11?', opts: ['Were', 'Was', 'Did', 'Do'], right: 'Were', why: 'you بتاخد were في السؤال.' },
            { ask: 'اختار الصح.', en: 'I ___ my homework at 6 yesterday.', opts: ['was doing', 'did', 'do', 'does'], right: 'was doing', why: 'حدث مستمر في وقت محدد → was doing.' },
            { ask: 'اختار الصح.', en: 'While we ___ , the lights went out.', opts: ['were eating', 'ate', 'eat', 'are eating'], right: 'were eating', why: 'بعد while بنستخدم الماضي المستمر للخلفية.' },
            { ask: 'اختار النفي الصح.', en: 'He ___ listening to me.', opts: ["wasn't", "weren't", "didn't", "isn't"], right: "wasn't", why: 'he بتاخد wasn\'t، من غير did.' },
            { ask: 'اختار الصح.', en: 'The children ___ in the garden all morning.', opts: ['were playing', 'was playing', 'played', 'play'], right: 'were playing', why: 'children جمع → were + ing.' },
            { ask: 'اختار الجملة الصح.', opts: ['I was walking home when it started to rain.', 'I walked home when it was starting to rain.', 'I was walk home when it started to rain.', 'I were walking home when it started to rain.'], right: 'I was walking home when it started to rain.', why: 'الخلفية ماضي مستمر، واللي قطعها ماضي بسيط.' },
            { ask: 'اختار الصح.', en: 'It ___ when we left the house.', opts: ['was raining', 'rained', 'rains', 'is raining'], right: 'was raining', why: 'المطر كان شغال كخلفية وقت الخروج.' },
        ],
    },
    {
        id: 'a2-3',
        level: 'A2',
        title: 'المقارنة والتفضيل',
        afterDay: 20,
        ready: true,
        intro: 'تقارن حاجتين أو تقول حاجة هي الأكبر في مجموعة. الصفة القصيرة بتاخد er و est، والطويلة بتاخد more و most، وفيه صفات شاذة بتتحفظ.',
        video: {
            id: '13TLUMw6og0',
            title: 'Comparative and Superlative Adjectives - English Grammar Lesson',
            channel: 'Woodward English',
            why: 'Woodward English بياخد er و est و more و most والشاذة والمساواة as ... as بنفس ترتيب الأقسام هنا، وبلوحة واضحة تنفع للمراجعة السريعة.',
        },
        sections: [
            {
                head: 'المقارنة بين اتنين: er أو more',
                body: 'الصفة القصيرة (مقطع واحد غالباً) بتاخد er وبعدها than. والصفة الطويلة بتاخد more قبلها وبعدها than. متجمعش الاتنين مع بعض أبداً.',
                examples: [
                    { en: 'Cairo is bigger than Giza.', ar: 'القاهرة أكبر من الجيزة.' },
                    { en: 'This book is cheaper than that one.', ar: 'الكتاب ده أرخص من ده.' },
                    { en: 'This phone is more expensive than mine.', ar: 'التليفون ده أغلى من تليفوني.' },
                    { en: 'English is easier than Chinese.', ar: 'الإنجليزي أسهل من الصيني.' },
                ],
            },
            {
                head: 'التفضيل: the est أو the most',
                body: 'لما حاجة تبقى الأولى في مجموعة، الصفة القصيرة بتاخد est وقبلها the، والطويلة بتاخد the most. وبعدها بنقول in أو of.',
                examples: [
                    { en: 'The Nile is the longest river in the world.', ar: 'النيل أطول نهر في العالم.' },
                    { en: 'She is the tallest student in the class.', ar: 'هي أطول طالبة في الفصل.' },
                    { en: 'This is the most beautiful place here.', ar: 'ده أجمل مكان هنا.' },
                ],
            },
            {
                head: 'المساواة: as ... as',
                body: 'لو الحاجتين زي بعض، بنقول as + الصفة زي ما هي + as. والصفة بتفضل من غير er. وللنفي بنقول not as ... as، ومعناها إنها أقل.',
                examples: [
                    { en: 'The lake is as salty as the sea.', ar: 'البحيرة مالحة زي البحر.' },
                    { en: 'Siwa isn\'t as big as Cairo.', ar: 'سيوة مش كبيرة زي القاهرة.' },
                ],
            },
            {
                head: 'الصفات الشاذة',
                body: 'شوية صفات مش بتاخد er ولا est، وليها شكل تالت بيتحفظ زي ما هو.',
                examples: [
                    { en: 'good → better → the best', ar: 'كويس → أحسن → الأحسن' },
                    { en: 'bad → worse → the worst', ar: 'وحش → أوحش → الأوحش' },
                    { en: 'far → farther → the farthest', ar: 'بعيد → أبعد → الأبعد' },
                ],
            },
            {
                head: 'قواعد الإملا',
                body: 'الفعل اللي آخره y قبله ساكن: الـ y تتحول i (easy → easier). والصفة القصيرة اللي آخره ساكن قبله متحرك: الحرف الأخير بيتضاعف (big → bigger). والصفة الطويلة بتاخد more ومش بتاخد er.',
                examples: [
                    { en: 'easy → easier → the easiest', ar: 'سهل' },
                    { en: 'big → bigger → the biggest', ar: 'كبير' },
                    { en: 'hot → hotter → the hottest', ar: 'سخن' },
                    { en: 'expensive → more expensive → the most expensive', ar: 'غالي' },
                ],
            },
        ],
        quiz: [
            { ask: 'اختار الصح.', en: 'Cairo is ___ than Giza.', opts: ['bigger', 'more big', 'biggest', 'big'], right: 'bigger', why: 'صفة قصيرة: big بتتضاعف + er، وبعدها than.' },
            { ask: 'اختار الصح.', en: 'This phone is ___ than mine.', opts: ['more expensive', 'expensiver', 'most expensive', 'expensive'], right: 'more expensive', why: 'صفة طويلة بتاخد more، مش er.' },
            { ask: 'اختار الصح.', en: 'She is the ___ student in the class.', opts: ['best', 'better', 'good', 'most good'], right: 'best', why: 'good شاذة: better للمقارنة و the best للتفضيل.' },
            { ask: 'اختار الصح.', en: 'Alexandria isn\'t ___ as Cairo.', opts: ['as big', 'as bigger', 'bigger', 'the biggest'], right: 'as big', why: 'المساواة: as + الصفة زي ما هي + as، من غير er.' },
            { ask: 'اختار الصح.', en: 'This is the ___ film I have ever seen.', opts: ['worst', 'worse', 'bad', 'baddest'], right: 'worst', why: 'bad شاذة: worse للمقارنة و the worst للتفضيل.' },
            { ask: 'اختار الصح.', en: 'My sister is ___ than me.', opts: ['taller', 'tallest', 'more tall', 'tall'], right: 'taller', why: 'tall + er، وبعدها than.' },
            { ask: 'اختار الصح.', en: 'This exercise is ___ than the last one.', opts: ['easier', 'more easy', 'easiest', 'easy'], right: 'easier', why: 'easy → easier، الـ y بتتحول i.' },
            { ask: 'اختار الصح.', en: 'Today is ___ than yesterday.', opts: ['hotter', 'more hot', 'hottest', 'hot'], right: 'hotter', why: 'hot → hotter، الحرف الأخير بيتضاعف.' },
            { ask: 'اختار الصح.', en: 'The Nile is the ___ river in the world.', opts: ['longest', 'longer', 'most long', 'long'], right: 'longest', why: 'التفضيل: the + longest + in the world.' },
            { ask: 'اختار الجملة الصح.', opts: ['The lake is as salty as the sea.', 'The lake is as saltier as the sea.', 'The lake is so salty than the sea.', 'The lake is more salty as the sea.'], right: 'The lake is as salty as the sea.', why: 'المساواة: as + الصفة من غير er + as.' },
        ],
    },
    {
        id: 'a2-4',
        level: 'A2',
        title: 'going to والمستقبل',
        afterDay: 26,
        ready: true,
        intro: 'الكلام عن حاجة لسه مجتش: خطة عملتها، أو توقّع شايفه بعينك. going to للخطة والتوقع، و will للقرار اللحظي.',
        video: {
            id: 'lGcXggbeLH8',
            title: 'Grammar Snacks: Future forms',
            channel: 'British Council | LearnEnglish Teens',
            why: 'فيديو قصير من British Council بيفرّق بين going to للخطة و will للقرار اللحظي، وده بالظبط الفرق اللي القاعدة دي بتشرحه.',
        },
        sections: [
            {
                head: 'going to + الفعل: خطة أو نية',
                body: 'لما تكون قررت حاجة قبل وقت الكلام، بتقول am / is / are going to + الفعل الأصلي. الخطة دي مش لحظية، انت مخططها.',
                examples: [
                    { en: 'I\'m going to study tonight.', ar: 'هذاكر النهاردة بالليل.' },
                    { en: 'We\'re going to travel in July.', ar: 'احنا مسافرين في يوليو.' },
                    { en: 'She\'s going to buy a new laptop.', ar: 'هي هتشتري لابتوب جديد.' },
                ],
            },
            {
                head: 'توقّع شايفه قدامك',
                body: 'لو فيه دليل قدام عينك، بتستخدم going to كمان: السما مكلكعة يعني هتمطر. مش توقع مبني على رأي، ده توقع مبني على حاجة شايفها.',
                examples: [
                    { en: 'Look at those clouds. It\'s going to rain.', ar: 'بص على السحاب ده. الدنيا هتمطر.' },
                    { en: 'He\'s running too fast. He\'s going to fall.', ar: 'هو بيجري بسرعة أوي. هيقع.' },
                ],
            },
            {
                head: 'will مقابل going to',
                body: 'will للقرار اللي بتاخده في نفس لحظة الكلام، وللوعد والطلب. going to للحاجة اللي كانت في دماغك قبلها.',
                examples: [
                    { en: 'The phone is ringing. I\'ll answer it.', ar: 'التليفون بيرن. هرد أنا (قرار لحظي).' },
                    { en: 'I\'m going to help him tomorrow.', ar: 'هساعده بكرة (خطة).' },
                ],
            },
            {
                head: 'النفي والسؤال',
                body: 'النفي بـ am / is / are + not + going to، والسؤال بتقديم am / is / are على الفاعل. مفيش do ولا did هنا.',
                examples: [
                    { en: 'I\'m not going to stay late.', ar: 'مش هقعد لوقت متأخر.' },
                    { en: 'Are you going to travel this summer?', ar: 'هتسافر الصيف ده؟' },
                    { en: 'Yes, I am. / No, I\'m not.', ar: 'أيوه هسافر. / لأ مش هسافر.' },
                ],
            },
            {
                head: 'المضارع المستمر للمواعيد',
                body: 'لو الحاجة موعد محجوز في المفكرة، الإنجليزي بيسيب going to ويستخدم المضارع المستمر: I\'m meeting the dentist at 4. الموعد ثابت، مش نية.',
                examples: [
                    { en: 'I\'m meeting the dentist at 4.', ar: 'عندي موعد عند الدكتور الساعة 4.' },
                    { en: 'We\'re flying on Friday.', ar: 'احنا طايرين الجمعة.' },
                ],
            },
        ],
        quiz: [
            { ask: 'اختار الصح.', en: 'I ___ visit my grandmother tomorrow. (خطة)', opts: ['am going to', 'go to', 'will', 'going'], right: 'am going to', why: 'الخطة المستقبلية: am / is / are going to + الفعل الأصلي.' },
            { ask: 'اختار الصح.', en: 'Look at the sky! It ___ rain.', opts: ['is going to', 'will be', 'goes to', 'is raining'], right: 'is going to', why: 'توقّع مبني على حاجة شايفة → going to.' },
            { ask: 'اختار النفي الصح.', en: 'She ___ come with us.', opts: ["isn't going to", "aren't going to", "doesn't going to", 'not going to'], right: "isn't going to", why: 'she بتاخد isn\'t going to.' },
            { ask: 'اختار السؤال الصح.', en: '___ you going to travel this summer?', opts: ['Are', 'Do', 'Will', 'Is'], right: 'Are', why: 'السؤال: Are you going to + الفعل.' },
            { ask: 'اختار الصح.', en: 'We ___ a new car next year.', opts: ['are going to buy', 'is going to buy', 'going to buy', 'buy'], right: 'are going to buy', why: 'we بتاخد are going to.' },
            { ask: 'اختار الصح.', en: 'The phone is ringing. I ___ answer it.', opts: ['will', 'am going to', 'going to', 'am'], right: 'will', why: 'قرار اتاخد في نفس لحظة الكلام → will.' },
            { ask: 'اختار الصح.', en: 'They ___ move to a new flat in June.', opts: ['are going to', 'is going to', 'will going to', 'going'], right: 'are going to', why: 'they جمع → are going to، وخطة محددة.' },
            { ask: 'الجملة دي معناها إيه؟ I\'m meeting the dentist at 4.', opts: ['موعد محدد في المفكرة', 'نية هعملها بعدين', 'حاجة حصلت في الماضي', 'حاجة مش مؤكدة خالص'], right: 'موعد محدد في المفكرة', why: 'المضارع المستمر بيتستخدم للمواعيد المحجوزة.' },
            { ask: 'اختار الصح.', en: 'It\'s very cold. I ___ close the window.', opts: ['will', 'am going to', 'going', 'am'], right: 'will', why: 'قرار في اللحظة → will.' },
            { ask: 'اختار الجملة الصح.', opts: ["I'm going to study tonight.", "I'm going study tonight.", 'I going to study tonight.', "I'm go to study tonight."], right: "I'm going to study tonight.", why: 'going to + الفعل الأصلي، ومعاها am.' },
        ],
    },
    {
        id: 'b1-1',
        level: 'B1',
        title: 'المضارع التام',
        afterDay: 6,
        ready: true,
        intro: 'حاجة حصلت في وقت مش محدد، أو بدأت في الماضي ولسه مستمرة. have أو has + التصريف التالت.',
        video: {
            id: '553eeL1Dvho',
            title: 'Present Perfect – Grammar & Verb Tenses',
            channel: 'Ellii (formerly ESL Library)',
            why: 'Ellii بتشرح have/has + التصريف التالت واستخداماته: حاجة حصلت ووقتها مش مهم، وحاجة بدأت في الماضي ولسه مستمرة، بنفس ترتيب الأقسام هنا وبأمثلة قصيرة.',
        },
        sections: [
            {
                head: 'التكوين: have / has + التصريف التالت',
                body: 'مع I و you و we و they بنستخدم have، ومع he و she و it بنستخدم has، وبعدهم التصريف التالت للفعل (اللي هو التالت في جدول الأفعال: go → went → gone).',
                examples: [
                    { en: 'I have finished.', ar: 'خلصت.' },
                    { en: 'She has arrived.', ar: 'هي وصلت.' },
                    { en: 'They have eaten.', ar: 'هم أكلوا.' },
                    { en: 'go → went → gone', ar: 'التصريف التالت لـ go' },
                    { en: 'see → saw → seen', ar: 'التصريف التالت لـ see' },
                ],
            },
            {
                head: 'حاجة حصلت ووقتها مش مهم',
                body: 'لو بتقول إن حاجة حصلت ومش مهم امتى بالظبط، بتستخدم المضارع التام. ولو الوقت محدد (امبارح، سنة 2019) بترجع للماضي البسيط.',
                examples: [
                    { en: 'I have visited London.', ar: 'زرت لندن (مش مهم امتى).' },
                    { en: 'I visited London in 2019.', ar: 'زرت لندن سنة 2019 (وقت محدد).' },
                ],
            },
            {
                head: 'حاجة بدأت ولسه مستمرة',
                body: 'لو حاجة بدأت في الماضي ولسه شغالة دلوقتي، المضارع التام هو اللي بيقول كده، ومعاه for للمدة و since لنقطة البداية.',
                examples: [
                    { en: 'I have lived here for five years.', ar: 'ساكن هنا من خمس سنين (ولسه).' },
                    { en: 'She has worked here since 2020.', ar: 'بتشتغل هنا من سنة 2020.' },
                ],
            },
            {
                head: 'just / already / yet / ever / never',
                body: 'الكلمات دي بتقعد بين have والفعل: just لحاجة لسه حاصلة، already لحاجة خلصت بدري، yet في النفي والسؤال معناها لسه، ever في السؤال، never للنفي.',
                examples: [
                    { en: 'I have just finished.', ar: 'خلصت دلوقتي حالاً.' },
                    { en: 'They have already left.', ar: 'هم مشيوا خلاص.' },
                    { en: 'I haven\'t finished yet.', ar: 'لسه مخلصتش.' },
                    { en: 'Have you ever been to Alexandria?', ar: 'رحت اسكندرية قبل كده؟' },
                ],
            },
            {
                head: 'النفي والسؤال',
                body: 'النفي بـ haven\'t أو hasn\'t، والسؤال بتقديم have أو has على الفاعل، وبعدها التصريف التالت.',
                examples: [
                    { en: 'I haven\'t seen him.', ar: 'مشوفتوش.' },
                    { en: 'He hasn\'t called me.', ar: 'هو مكتبش عليا.' },
                    { en: 'Have you finished?', ar: 'خلصت؟' },
                ],
            },
            {
                head: 'الغلطة الشهيرة',
                body: 'غلطتين بيتكرروا: تستخدم الماضي بدل التصريف التالت (have saw)، وتستخدم المضارع التام مع وقت محدد (I have seen him yesterday).',
                examples: [
                    { en: 'I have seen this film.', ar: 'صح' },
                    { en: 'I have saw this film.', ar: 'غلط' },
                    { en: 'I saw him yesterday.', ar: 'صح' },
                    { en: 'I have seen him yesterday.', ar: 'غلط' },
                ],
            },
        ],
        quiz: [
            { ask: 'اختار الصح.', en: 'I ___ finished my homework.', opts: ['have', 'has', 'am', 'did'], right: 'have', why: 'I بتاخد have + التصريف التالت.' },
            { ask: 'اختار الصح.', en: 'She ___ never been to London.', opts: ['has', 'have', 'is', 'was'], right: 'has', why: 'she بتاخد has.' },
            { ask: 'اختار الصح.', en: 'They ___ already eaten.', opts: ['have', 'has', 'had', 'are'], right: 'have', why: 'they جمع → have.' },
            { ask: 'اختار السؤال الصح.', en: '___ you ever tried sushi?', opts: ['Have', 'Has', 'Did', 'Are'], right: 'Have', why: 'السؤال: Have you ever + التصريف التالت.' },
            { ask: 'اختار الصح.', en: 'I have ___ here for five years.', opts: ['lived', 'live', 'living', 'lives'], right: 'lived', why: 'بعد have بنستخدم التصريف التالت lived.' },
            { ask: 'اختار الصح.', en: 'He hasn\'t ___ his work yet.', opts: ['finished', 'finish', 'finishing', 'finishes'], right: 'finished', why: 'بعد hasn\'t التصريف التالت.' },
            { ask: 'اختار الصح.', en: 'I have ___ seen this film. (من لحظة قريبة)', opts: ['just', 'yet', 'already', 'ever'], right: 'just', why: 'just للحاجة اللي لسه حاصلة.' },
            { ask: 'اختار الصح.', en: 'We haven\'t booked the tickets ___.', opts: ['yet', 'already', 'just', 'ever'], right: 'yet', why: 'yet في النفي معناها لسه.' },
            { ask: 'اختار الصح.', en: 'She ___ her keys, so she can\'t open the door.', opts: ['has lost', 'lost', 'loses', 'is losing'], right: 'has lost', why: 'النتيجة لسه موجودة دلوقتي → مضارع تام.' },
            { ask: 'اختار الجملة الصح.', opts: ['I have seen him yesterday.', 'I saw him yesterday.', 'I have saw him yesterday.', 'I seen him yesterday.'], right: 'I saw him yesterday.', why: 'مع وقت محدد زي yesterday بنستخدم الماضي البسيط.' },
        ],
    },
    {
        id: 'b1-2',
        level: 'B1',
        title: 'for و since',
        afterDay: 12,
        ready: true,
        intro: 'الحاجتين اللي بيقولوا الحاجة مستمرة من امتى: for للمدة، و since لنقطة البداية. والاتنين مع المضارع التام.',
        video: {
            id: 'dVvRXsWj93o',
            title: 'Grammar - Using "Since" and "For" with the Present Perfect',
            channel: 'English with Alex · engVid',
            why: 'الدرس ده مخصص للفرق بين for و since مع المضارع التام، اللي هو موضوع القاعدة دي بالظبط، وبيفرّق بين المدة ونقطة البداية بأمثلة واضحة.',
        },
        sections: [
            {
                head: 'الفرق في سطر واحد',
                body: 'for + مدة (خمس سنين، شهرين، أسبوع). since + نقطة بداية (سنة 2020، يوم الاتنين، الأسبوع اللي فات، من وأنا صغير).',
                examples: [
                    { en: 'for three years', ar: 'لمدة تلات سنين' },
                    { en: 'since 2020', ar: 'من سنة 2020' },
                    { en: 'for two months', ar: 'لمدة شهرين' },
                    { en: 'since Monday', ar: 'من يوم الاتنين' },
                ],
            },
            {
                head: 'for: المدة',
                body: 'لو اللي بعد الكلمة مدة (كام يوم، كام سنة، كام شهر)، تبقى for.',
                examples: [
                    { en: 'I have worked here for three years.', ar: 'بشتغل هنا من تلات سنين.' },
                    { en: 'She has studied English for six months.', ar: 'بتدرس إنجليزي من ست شهور.' },
                    { en: 'We have been married for twenty years.', ar: 'احنا متجوزين من عشرين سنة.' },
                ],
            },
            {
                head: 'since: نقطة البداية',
                body: 'لو اللي بعد الكلمة نقطة بداية معروفة (سنة، يوم، شهر، أو جملة كاملة)، تبقى since.',
                examples: [
                    { en: 'I have lived in Cairo since 2019.', ar: 'ساكن القاهرة من 2019.' },
                    { en: 'He has been ill since Monday.', ar: 'هو عيان من يوم الاتنين.' },
                    { en: 'I have studied English since I was ten.', ar: 'بتعلم إنجليزي من وأنا عندي عشر سنين.' },
                ],
            },
            {
                head: 'ليه مع المضارع التام',
                body: 'الاتنين بيقولوا إن الحاجة بدأت في الماضي ولسه مستمرة، فبيجوا مع المضارع التام، مش مع الماضي البسيط.',
                examples: [
                    { en: 'I have known her since 2015.', ar: 'أعرفها من 2015 (ولسه).' },
                    { en: 'I knew her in 2015.', ar: 'كنت أعرفها سنة 2015 (مش شرط لسه).' },
                ],
            },
            {
                head: 'الغلطة الشهيرة',
                body: 'since مع مدة (since three years) غلط، و for مع نقطة بداية (for 2020) غلط. واختبار سريع: لو ينفع تحط رقم + كلمة (سنين/شهور/أيام) تبقى for.',
                examples: [
                    { en: 'I have lived here for three years.', ar: 'صح' },
                    { en: 'I have lived here since three years.', ar: 'غلط' },
                    { en: 'I have lived here since 2021.', ar: 'صح' },
                ],
            },
        ],
        quiz: [
            { ask: 'اختار الصح.', en: 'I have known her ___ 2015.', opts: ['since', 'for', 'from', 'during'], right: 'since', why: '2015 نقطة بداية → since.' },
            { ask: 'اختار الصح.', en: 'We have lived here ___ ten years.', opts: ['for', 'since', 'from', 'at'], right: 'for', why: 'ten years مدة → for.' },
            { ask: 'اختار الصح.', en: 'She has worked at the bank ___ three months.', opts: ['for', 'since', 'from', 'in'], right: 'for', why: 'three months مدة → for.' },
            { ask: 'اختار الصح.', en: 'He has been ill ___ Monday.', opts: ['since', 'for', 'from', 'at'], right: 'since', why: 'Monday نقطة بداية → since.' },
            { ask: 'اختار الصح.', en: 'I have studied English ___ I was ten.', opts: ['since', 'for', 'from', 'during'], right: 'since', why: 'since بتقبل جملة كاملة بعدها، والجملة دي بتحدد نقطة البداية.' },
            { ask: 'اختار الصح.', en: 'They have been married ___ twenty years.', opts: ['for', 'since', 'from', 'by'], right: 'for', why: 'twenty years مدة → for.' },
            { ask: 'اختار الجملة الصح.', opts: ['I have lived here since three years.', 'I have lived here for three years.', 'I live here since three years.', 'I am living here for three years.'], right: 'I have lived here for three years.', why: 'for + مدة، ومعاها مضارع تام لأنها لسه مستمرة.' },
            { ask: 'اختار الصح.', en: 'She hasn\'t called ___ last Friday.', opts: ['since', 'for', 'from', 'ago'], right: 'since', why: 'last Friday نقطة بداية → since.' },
            { ask: 'اختار السؤال الصح.', en: 'How long ___ you known him?', opts: ['have', 'has', 'did', 'do'], right: 'have', why: 'How long مع المضارع التام: have you known.' },
            { ask: 'اختار الصح.', en: 'I have had this phone ___ two years.', opts: ['for', 'since', 'from', 'during'], right: 'for', why: 'two years مدة → for.' },
        ],
    },
    {
        id: 'b1-3',
        level: 'B1',
        title: 'المبني للمجهول',
        afterDay: 18,
        ready: true,
        intro: 'لما الفاعل مش مهم أو مش معروف، بنحط المفعول في أول الجملة: be + التصريف التالت.',
        video: {
            id: 'nkAyggAM1q4',
            title: 'How to use the Passive Voice',
            channel: 'mmmEnglish',
            why: 'mmmEnglish بتشرح ليه بنستخدم المجهول وإزاي بنحوّل الجملة من المعلوم، وبتغطي المضارع والماضي والمضارع التام، بلغة واضحة تناسب B1.',
        },
        sections: [
            {
                head: 'امتى نستخدمه',
                body: 'لما اللي عمل الحاجة مش مهم، أو مش معروف، أو واضح من الكلام. الجملة بتتمحور حول الحاجة اللي حصلت مش اللي عملها.',
                examples: [
                    { en: 'The road was closed.', ar: 'الطريق اتقفل.' },
                    { en: 'English is spoken everywhere.', ar: 'الإنجليزي بيتكلم في كل مكان.' },
                ],
            },
            {
                head: 'التكوين: be + التصريف التالت',
                body: 'الجزء الأول بيتغير حسب الزمن: am/is/are للمضارع، was/were للماضي، has been للمضارع التام، will be للمستقبل. والجزء التاني دايماً التصريف التالت.',
                examples: [
                    { en: 'The room is cleaned every day.', ar: 'الأوضة بتتنضف كل يوم.' },
                    { en: 'The letter was sent yesterday.', ar: 'الخطاب اتبعت امبارح.' },
                    { en: 'The window has been broken.', ar: 'الشباك اتكسر.' },
                    { en: 'The results will be announced tomorrow.', ar: 'النتايج هتعلن بكرة.' },
                ],
            },
            {
                head: 'إزاي تحوّل الجملة',
                body: 'المفعول بيقف مكان الفاعل، والفعل بيبقى be + التصريف التالت. ولو محتاج تقول مين عملها، بتحط by وبعده الفاعل.',
                examples: [
                    { en: 'They built the house. → The house was built.', ar: 'بنوا البيت → البيت اتبنى.' },
                    { en: 'The book was written by Naguib Mahfouz.', ar: 'الكتاب اتكتبه نجيب محفوظ.' },
                ],
            },
            {
                head: 'المضارع التام والمستقبل في المجهول',
                body: 'في المضارع التام: has/have been + التصريف التالت. وفي المستقبل: will be + التصريف التالت.',
                examples: [
                    { en: 'The email has been sent.', ar: 'الإيميل اتبعت خلاص.' },
                    { en: 'The meeting will be held on Sunday.', ar: 'الاجتماع هيتعمل يوم الحد.' },
                ],
            },
            {
                head: 'أفعال مش بتتحول لمجهول',
                body: 'الأفعال اللي مش بتاخد مفعول (زي happen و sleep و arrive) ملهاش مجهول، لأن مفيش حاجة تتحط في أول الجملة.',
                examples: [
                    { en: 'The accident happened yesterday.', ar: 'صح' },
                    { en: 'The accident was happened yesterday.', ar: 'غلط' },
                ],
            },
        ],
        quiz: [
            { ask: 'اختار الصح.', en: 'The letter ___ yesterday.', opts: ['was sent', 'sent', 'is send', 'sends'], right: 'was sent', why: 'ماضي مجهول: was + التصريف التالت sent.' },
            { ask: 'اختار الصح.', en: 'English ___ all over the world.', opts: ['is spoken', 'speaks', 'is speaking', 'spoken'], right: 'is spoken', why: 'مضارع مجهول: is + spoken.' },
            { ask: 'اختار الصح.', en: 'The house ___ in 1990.', opts: ['was built', 'built', 'is built', 'builds'], right: 'was built', why: 'سنة في الماضي → was built.' },
            { ask: 'اختار الصح.', en: 'The results ___ tomorrow.', opts: ['will be announced', 'will announce', 'are announce', 'announced'], right: 'will be announced', why: 'مستقبل مجهول: will be + التصريف التالت.' },
            { ask: 'اختار الصح.', en: 'The window ___ already.', opts: ['has been broken', 'has broke', 'was break', 'is broke'], right: 'has been broken', why: 'مضارع تام مجهول: has been + broken.' },
            { ask: 'اختار الصح.', en: 'The book ___ by Naguib Mahfouz.', opts: ['was written', 'wrote', 'is write', 'written'], right: 'was written', why: 'المجهول مع by: was written by.' },
            { ask: 'اختار الجملة الصح.', opts: ['The accident was happened yesterday.', 'The accident happened yesterday.', 'The accident was happen yesterday.', 'The accident is happened yesterday.'], right: 'The accident happened yesterday.', why: 'happen فعل مش بياخد مفعول، فملهوش مجهول.' },
            { ask: 'اختار الصح.', en: 'These cars ___ in Japan.', opts: ['are made', 'make', 'is made', 'making'], right: 'are made', why: 'cars جمع → are made.' },
            { ask: 'اختار الصح.', en: 'The email ___ to all students last week.', opts: ['was sent', 'sent', 'is sent', 'has sent'], right: 'was sent', why: 'last week وقت ماضي محدد → was sent.' },
            { ask: 'اختار الجملة الصح.', opts: ['The road was closed yesterday.', 'The road was close yesterday.', 'The road closed was yesterday.', 'The road was closing yesterday.'], right: 'The road was closed yesterday.', why: 'مجهول ماضي: was + التصريف التالت closed.' },
        ],
    },
    {
        id: 'b1-4',
        level: 'B1',
        title: 'used to',
        afterDay: 23,
        ready: true,
        intro: 'عادة كانت بتحصل في الماضي وبطلت. used to + الفعل الأصلي، والنفي بـ didn\'t use to.',
        video: {
            id: 'joy2BMGtdwg',
            title: 'USED TO and WOULD | ENGLISH GRAMMAR | Talking about PAST actions and STATES',
            channel: 'Love English with Leila & Sabrah',
            why: 'الفيديو بيفرق بين used to و would في الكلام عن عادات الماضي، وده بيوسّع القاعدة بعد ما تفهم used to نفسها، وبيفرّق كمان بين العادة والحالة.',
        },
        sections: [
            {
                head: 'used to + الفعل الأصلي',
                body: 'لحاجة كنت بتعملها بانتظام في الماضي وبطلتها، أو حالة كانت موجودة وبقت مش موجودة. بعد used to الفعل بيبقى أصلي من غير أي إضافة.',
                examples: [
                    { en: 'I used to play football every Friday.', ar: 'كنت بلعب كورة كل جمعة (وبطلت).' },
                    { en: 'She used to live in Alexandria.', ar: 'كانت ساكنة اسكندرية.' },
                    { en: 'He used to have a bike.', ar: 'كان معاه عجلة.' },
                ],
            },
            {
                head: 'النفي والسؤال',
                body: 'في النفي بنقول didn\'t use to (من غير d)، وفي السؤال Did you use to؟ وبعدها الفعل الأصلي.',
                examples: [
                    { en: 'I didn\'t use to like coffee.', ar: 'مكانش يعجبني القهوة.' },
                    { en: 'Did you use to smoke?', ar: 'كنت بتدخن؟' },
                ],
            },
            {
                head: 'used to مقابل المضارع البسيط',
                body: 'used to بيقول إن الحاجة بطلت. المضارع البسيط بيقول إنها لسه. الفرق ده هو اللي بيحدد أي واحد تختار.',
                examples: [
                    { en: 'I used to walk to school.', ar: 'كنت بمشي المدرسة (وبطلت).' },
                    { en: 'I walk to school.', ar: 'بمشي المدرسة (لسه).' },
                ],
            },
            {
                head: 'be used to + ing: متعود على',
                body: 'دي حاجة تانية خالص: be used to + الفعل + ing معناها إني متعود على حاجة دلوقتي، مش عادة قديمة.',
                examples: [
                    { en: 'I\'m used to waking up early.', ar: 'متعود أصحى بدري.' },
                    { en: 'She is used to working long hours.', ar: 'هي متعودة تشتغل ساعات طويلة.' },
                ],
            },
            {
                head: 'الغلطة الشهيرة',
                body: 'بعد used to الفعل مصدر: مش used to played ولا used to playing. وكتير بيخلط بين used to + فعل و be used to + ing.',
                examples: [
                    { en: 'I used to play tennis.', ar: 'صح' },
                    { en: 'I used to played tennis.', ar: 'غلط' },
                    { en: 'I\'m used to playing tennis.', ar: 'صح (متعود ألعب)' },
                ],
            },
        ],
        quiz: [
            { ask: 'اختار الصح.', en: 'I ___ play tennis when I was young.', opts: ['used to', 'use to', 'am used to', 'used'], right: 'used to', why: 'عادة قديمة بطلت: used to + الفعل الأصلي.' },
            { ask: 'اختار الصح.', en: 'She ___ live in Alexandria.', opts: ['used to', 'use to', 'uses to', 'is used'], right: 'used to', why: 'used to + الفعل الأصلي، ومفيش تصريف تاني.' },
            { ask: 'اختار النفي الصح.', en: 'I didn\'t ___ like coffee.', opts: ['use to', 'used to', 'used', 'using'], right: 'use to', why: 'في النفي: didn\'t use to، من غير d.' },
            { ask: 'اختار السؤال الصح.', en: '___ you use to smoke?', opts: ['Did', 'Do', 'Were', 'Are'], right: 'Did', why: 'السؤال: Did you use to + الفعل الأصلي.' },
            { ask: 'اختار الجملة الصح.', opts: ['I used to played football.', 'I used to play football.', 'I used play football.', 'I am used to play football.'], right: 'I used to play football.', why: 'بعد used to الفعل مصدر من غير ed.' },
            { ask: 'اختار الصح.', en: 'I\'m ___ waking up early now.', opts: ['used to', 'use to', 'used', 'using to'], right: 'used to', why: 'be used to + ing معناها متعود على حاجة دلوقتي.' },
            { ask: 'اختار الصح.', en: 'He ___ have a bike, but he sold it.', opts: ['used to', 'uses to', 'is used to', 'use'], right: 'used to', why: 'حاجة كانت موجودة وبقت مش موجودة → used to.' },
            { ask: 'اختار الصح.', en: 'We didn\'t ___ go out much.', opts: ['use to', 'used to', 'used', 'using'], right: 'use to', why: 'بعد didn\'t بنكتب use to.' },
            { ask: 'اختار الصح.', en: 'My father ___ work in a factory.', opts: ['used to', 'use to', 'used', 'is used to'], right: 'used to', why: 'عادة قديمة بطلت → used to + الفعل.' },
            { ask: 'اختار الصح.', en: 'She ___ getting up at five now.', opts: ['is used to', 'used to', 'use to', 'uses to'], right: 'is used to', why: 'متعودة على حاجة دلوقتي → is used to + ing.' },
        ],
    },
    {
        id: 'b2-1',
        level: 'B2',
        title: 'الشرط التاني والتالت',
        afterDay: 5,
        ready: true,
        intro: 'الشرط التاني خيال في الحاضر: لو الوضع مختلف دلوقتي. والشرط التالت ندم على الماضي: لو كنت عملت حاجة تانية.',
        video: {
            id: 'CjMbA0Z4xzA',
            title: 'Conditionals -- second & third conditionals (English Grammar)',
            channel: 'LEARN ENGLISH NOW · engVid',
            why: 'درس engVid ده مخصص للشرط التاني والتالت مع بعض، وبيوضح الفرق بين الخيال في الحاضر والندم على الماضي، وبنفس ترتيب الأقسام هنا.',
        },
        sections: [
            {
                head: 'الشرط التاني: الوضع مختلف دلوقتي',
                body: 'If + الماضي البسيط، والجزء التاني would + الفعل الأصلي. المعنى إن الحاجة مش حقيقية دلوقتي، أو خيال.',
                examples: [
                    { en: 'If I had more time, I would learn Spanish.', ar: 'لو كان عندي وقت أكتر، كنت هتعلم إسباني (مش عندي).' },
                    { en: 'If it rained tomorrow, we would cancel the trip.', ar: 'لو الدنيا أمطرت بكرة، كنا هنلغي الرحلة.' },
                ],
            },
            {
                head: 'were مع كل الضمائر',
                body: 'في الشرط التاني بنستخدم were مع كل الضمائر، حتى مع I و he و she. و If I were you تعبير ثابت معناه لو كنت مكانك.',
                examples: [
                    { en: 'If I were you, I would apologise.', ar: 'لو كنت مكانك، كنت اعتذرت.' },
                    { en: 'If he were here, he would know what to do.', ar: 'لو كان هنا، كان عرف يعمل إيه.' },
                ],
            },
            {
                head: 'الشرط التالت: ندم على الماضي',
                body: 'If + had + التصريف التالت، والجزء التاني would have + التصريف التالت. المعنى إن الحاجة حصلت خلاص ومستحيل تتغير.',
                examples: [
                    { en: 'If I had studied harder, I would have passed.', ar: 'لو كنت ذاكرت أكتر، كنت نجحت.' },
                    { en: 'If they had left earlier, they would have caught the train.', ar: 'لو كانوا مشيوا بدري، كانوا لحقوا القطر.' },
                ],
            },
            {
                head: 'الفرق بين الاتنين',
                body: 'التاني بيتكلم عن حاضر خيالي (مش حاصل دلوقتي). التالت بيتكلم عن ماضي فات ومش ممكن يتغير. لو الفعل اللي بتتمناه في الحاضر → تاني، ولو في الماضي → تالت.',
                examples: [
                    { en: 'If I knew her number, I would call her.', ar: 'لو كنت أعرف رقمها، كنت كلمتها (دلوقتي).' },
                    { en: 'If I had known her number, I would have called her.', ar: 'لو كنت عرفت رقمها، كنت كلمتها (وقتها).' },
                ],
            },
            {
                head: 'would مش في الجزء الأول',
                body: 'الجزء اللي بعد If مبياخدش would. ولو عايز تخفف التأكيد ينفع could أو might بدل would في الجزء التاني.',
                examples: [
                    { en: 'If I had known, I would have helped.', ar: 'صح' },
                    { en: 'If I would have known, I would have helped.', ar: 'غلط' },
                    { en: 'If I had more money, I could buy it.', ar: 'لو كان معايا فلوس أكتر، كنت قدرت أشتريه.' },
                ],
            },
        ],
        quiz: [
            { ask: 'اختار الصح.', en: 'If I ___ more time, I would learn Spanish.', opts: ['had', 'have', 'would have', 'has'], right: 'had', why: 'الشرط التاني: If + ماضي بسيط + would + مصدر.' },
            { ask: 'اختار الصح.', en: 'If I were you, I ___ apologise.', opts: ['would', 'will', 'had', 'am'], right: 'would', why: 'الجزء التاني في الشرط التاني: would + الفعل الأصلي.' },
            { ask: 'اختار الصح.', en: 'If she ___ harder, she would have passed.', opts: ['had studied', 'studied', 'studies', 'would study'], right: 'had studied', why: 'الشرط التالت: If + had + التصريف التالت.' },
            { ask: 'اختار الصح.', en: 'If they had left earlier, they ___ the train.', opts: ['would have caught', 'would catch', 'caught', 'have caught'], right: 'would have caught', why: 'الجزء التاني في الشرط التالت: would have + التصريف التالت.' },
            { ask: 'اختار الصح.', en: 'If I ___ rich, I would travel the world.', opts: ['were', 'am', 'would be', 'be'], right: 'were', why: 'were مع كل الضمائر في الشرط التاني.' },
            { ask: 'اختار الجملة الصح.', opts: ['If I would have known, I would have helped.', 'If I had known, I would have helped.', 'If I knew, I would have helped.', 'If I have known, I would help.'], right: 'If I had known, I would have helped.', why: 'الشرط التالت: If + had + التصريف التالت، من غير would بعد If.' },
            { ask: 'اختار الصح.', en: 'If it ___ tomorrow, we would cancel the trip.', opts: ['rained', 'rains', 'had rained', 'would rain'], right: 'rained', why: 'خيال في الحاضر أو المستقبل → ماضي بسيط بعد If.' },
            { ask: 'اختار الصح.', en: 'I would have called you if I ___ your number.', opts: ['had had', 'had', 'have', 'would have'], right: 'had had', why: 'الشرط التالت: had + had (التصريف التالت من have).' },
            { ask: 'اختار الصح.', en: 'If he had taken the job, he ___ in Dubai now.', opts: ['would be living', 'would have lived', 'lived', 'will live'], right: 'would be living', why: 'شرط مختلط: الماضي في الشرط والنتيجة في الحاضر → would + مصدر.' },
            { ask: 'اختار الصح.', en: 'If I ___ you, I would say sorry.', opts: ['were', 'was being', 'am', 'be'], right: 'were', why: 'التعبير الثابت If I were you.' },
        ],
    },
    {
        id: 'b2-2',
        level: 'B2',
        title: 'الكلام المنقول',
        afterDay: 10,
        ready: true,
        intro: 'تنقل كلام حد تاني من غير علامات تنصيص، فبتغيّر الضمائر والأزمنة والكلمات اللي بتشاور على الوقت.',
        video: {
            id: 'Vwlm-GoPzJI',
            title: 'Reported (Indirect) Speech: Statements | Part 1',
            channel: 'Anglo-Link',
            why: 'Anglo-Link بيشرح رجوع الأزمنة وتغيير الضمائر خطوة بخطوة، وده أهم جزء في الكلام المنقول وأكتر حاجة بتتلخبط.',
        },
        sections: [
            {
                head: 'إيه هو',
                body: 'بدل ما تكرر كلام حد بين علامات تنصيص، بتنقله في جملة واحدة. الضمائر بتتغير حسب اللي بيتكلم، والزمن بيرجع خطوة للخلف.',
                examples: [
                    { en: '"I am tired." → He said he was tired.', ar: 'قال إنه كان تعبان.' },
                    { en: '"I will help you." → She said she would help me.', ar: 'قالت إنها هتساعدني.' },
                ],
            },
            {
                head: 'الزمن بيرجع خطوة',
                body: 'المضارع البسيط بيرجع ماضي بسيط، والماضي البسيط بيرجع ماضي تام، والمضارع التام بيرجع ماضي تام، و will بترجع would، و can بترجع could.',
                examples: [
                    { en: 'am / is → was', ar: 'مضارع بسيط → ماضي بسيط' },
                    { en: 'saw → had seen', ar: 'ماضي بسيط → ماضي تام' },
                    { en: 'will → would', ar: 'مستقبل → would' },
                    { en: 'can → could', ar: 'قدرة → could' },
                ],
            },
            {
                head: 'say و tell',
                body: 'tell بتاخد الشخص بعدها (told me)، و say مبتاخدش شخص مباشرة (said that). الحاجة اللي بتتنقل بتيجي بعد that أو من غيرها.',
                examples: [
                    { en: 'He told me that he was busy.', ar: 'قاللي إنه كان مشغول.' },
                    { en: 'He said that he was busy.', ar: 'قال إنه كان مشغول.' },
                ],
            },
            {
                head: 'السؤال المنقول',
                body: 'في السؤال المنقول مفيش do ولا did، والترتيب بيبقى عادي (فاعل + فعل)، وسؤال بنعم/لأ بيتحول بـ if أو whether.',
                examples: [
                    { en: '"Where do you live?" → He asked me where I lived.', ar: 'سألني ساكن فين.' },
                    { en: '"Are you ready?" → She asked if I was ready.', ar: 'سألت إذا كنت جاهز.' },
                ],
            },
            {
                head: 'الطلبات والأوامر',
                body: 'الطلب المنقول بيبقى told + الشخص + to + الفعل، والنفي not to + الفعل.',
                examples: [
                    { en: '"Wait here." → He told me to wait there.', ar: 'قاللي استنى هناك.' },
                    { en: '"Don\'t be late." → She told me not to be late.', ar: 'قالتلي متتأخرش.' },
                ],
            },
            {
                head: 'لو الحقيقة لسه صحيحة',
                body: 'لو اللي اتقال لسه صح دلوقتي، ينفع تسيب الزمن زي ما هو بدل ما ترجعه خطوة.',
                examples: [
                    { en: 'He said he lives in Cairo.', ar: 'قال إنه ساكن القاهرة (ولسه).' },
                    { en: 'She said she is tired.', ar: 'قالت إنها تعبانة (ولسه).' },
                ],
            },
        ],
        quiz: [
            { ask: 'حوّل الكلام المنقول.', en: '"I am tired," he said. → He said he ___ tired.', opts: ['was', 'is', 'were', 'has been'], right: 'was', why: 'المضارع البسيط بيرجع ماضي بسيط في الكلام المنقول.' },
            { ask: 'اختار الصح.', en: '"I will call you," she said. → She said she ___ call me.', opts: ['would', 'will', 'can', 'had'], right: 'would', why: 'will بترجع would.' },
            { ask: 'اختار الصح.', en: '"I have finished," he said. → He said he ___ finished.', opts: ['had', 'has', 'have', 'was'], right: 'had', why: 'المضارع التام بيرجع ماضي تام.' },
            { ask: 'اختار الصح.', en: '"Where do you live?" he asked. → He asked me where I ___.', opts: ['lived', 'live', 'do live', 'living'], right: 'lived', why: 'السؤال المنقول: ترتيب عادي + الزمن يرجع خطوة، ومن غير do.' },
            { ask: 'اختار الصح.', en: 'He ___ me that he was busy.', opts: ['told', 'said', 'asked', 'spoke'], right: 'told', why: 'tell بتاخد الشخص بعدها: told me that.' },
            { ask: 'اختار الصح.', en: '"Don\'t be late," she said. → She told me ___ late.', opts: ['not to be', 'to not be', 'not be', 'don\'t be'], right: 'not to be', why: 'الطلب المنفي: told + الشخص + not to + الفعل.' },
            { ask: 'اختار الصح.', en: '"Can you help me?" he asked. → He asked me ___ I could help him.', opts: ['if', 'that', 'what', 'to'], right: 'if', why: 'سؤال بنعم/لأ بيتحول بـ if أو whether.' },
            { ask: 'اختار الصح.', en: 'She said she ___ in Cairo, and she still does.', opts: ['lives', 'lived', 'had lived', 'would live'], right: 'lives', why: 'لو الحقيقة لسه صحيحة ينفع تسيب الزمن زي ما هو.' },
            { ask: 'اختار الصح.', en: '"I saw him yesterday," she said. → She said she ___ him the day before.', opts: ['had seen', 'saw', 'has seen', 'sees'], right: 'had seen', why: 'الماضي البسيط بيرجع ماضي تام، و yesterday بتبقى the day before.' },
            { ask: 'اختار الجملة الصح.', opts: ['He said me that he was tired.', 'He told me that he was tired.', 'He said to me that he is tired yesterday.', 'He told that he was tired me.'], right: 'He told me that he was tired.', why: 'tell بتاخد الشخص بعدها مباشرة.' },
        ],
    },
    {
        id: 'b2-3',
        level: 'B2',
        title: 'relative clauses',
        afterDay: 15,
        ready: true,
        intro: 'جملة صغيرة بتوصف الاسم اللي قبلها: who للناس، which للحاجات، whose للملكية، where للمكان. وساعات المعلومة لازمة وساعات زيادة.',
        video: {
            id: 'ppyws3GdZ2E',
            title: 'GRAMMAR: Using defining and non-defining relative clauses',
            channel: 'BBC Learning English',
            why: 'BBC Learning English بتفرّق بين defining و non-defining وامتى نستخدم that وامتى لأ، وده الفرق اللي القاعدة دي مبنية عليه.',
        },
        sections: [
            {
                head: 'أدوات الوصل',
                body: 'who للناس، which للحاجات، that للاتنين (في الكلام العادي والجمل المحددة)، whose للملكية، where للمكان، when للوقت.',
                examples: [
                    { en: 'the man who called', ar: 'الراجل اللي اتصل' },
                    { en: 'the book which I read', ar: 'الكتاب اللي قريته' },
                    { en: 'the girl whose father is a doctor', ar: 'البنت اللي أبوها دكتور' },
                    { en: 'the city where I was born', ar: 'المدينة اللي اتولدت فيها' },
                ],
            },
            {
                head: 'defining: معلومة لازمة',
                body: 'لو من غير الجملة مش هتعرف مين أو إيه بالظبط، تبقى جملة محددة، ومفيش فاصلتين، و that تنفع فيها.',
                examples: [
                    { en: 'The man who lives next door is a doctor.', ar: 'الراجل اللي ساكن جنبنا دكتور.' },
                    { en: 'The film that we watched was boring.', ar: 'الفيلم اللي اتفرجنا عليه كان ممل.' },
                ],
            },
            {
                head: 'non-defining: معلومة زيادة',
                body: 'لو الاسم معروف خلاص والجملة بتضيف معلومة إضافية، بتبقى بين فاصلتين، وبنسخدم فيها who أو which، ومينفعش that.',
                examples: [
                    { en: 'My brother, who lives in Cairo, is a doctor.', ar: 'أخويا، اللي ساكن القاهرة، دكتور.' },
                    { en: 'The Nile, which is the longest river, runs through Egypt.', ar: 'النيل، اللي هو أطول نهر، بيعدي في مصر.' },
                ],
            },
            {
                head: 'where و when',
                body: 'where بتحل محل مكان، و when بتحل محل وقت. الاتنين بيفضلوا في الجملة بعد الاسم من غير حرف جر.',
                examples: [
                    { en: 'This is the house where I grew up.', ar: 'ده البيت اللي كبرت فيه.' },
                    { en: 'I remember the day when we met.', ar: 'فاكر اليوم اللي اتقابلنا فيه.' },
                ],
            },
            {
                head: 'الغلطة الشهيرة',
                body: 'أشهر غلطة إنك تكرر الضمير بعد أداة الوصل: which I bought it. الأداة نفسها بتحل محل الضمير، فمش بنكرره.',
                examples: [
                    { en: 'The book which I bought was expensive.', ar: 'صح' },
                    { en: 'The book which I bought it was expensive.', ar: 'غلط' },
                ],
            },
        ],
        quiz: [
            { ask: 'اختار الصح.', en: 'The man ___ lives next door is a doctor.', opts: ['who', 'which', 'whose', 'where'], right: 'who', why: 'who للناس.' },
            { ask: 'اختار الصح.', en: 'This is the book ___ I told you about.', opts: ['which', 'who', 'whose', 'where'], right: 'which', why: 'which للحاجات.' },
            { ask: 'اختار الصح.', en: 'That\'s the girl ___ father is a teacher.', opts: ['whose', 'who', 'which', 'where'], right: 'whose', why: 'whose للملكية.' },
            { ask: 'اختار الصح.', en: 'Cairo is the city ___ I was born.', opts: ['where', 'which', 'who', 'when'], right: 'where', why: 'where للمكان.' },
            { ask: 'اختار الصح.', en: 'My brother, ___ lives in Alexandria, is a doctor.', opts: ['who', 'that', 'which', 'whose'], right: 'who', why: 'في الجملة غير المحددة بنستخدم who، ومينفعش that.' },
            { ask: 'اختار الجملة الصح.', opts: ['The book which I bought it was expensive.', 'The book which I bought was expensive.', 'The book who I bought was expensive.', 'The book whose I bought was expensive.'], right: 'The book which I bought was expensive.', why: 'مفيش تكرار للضمير بعد which.' },
            { ask: 'اختار الصح.', en: 'The film ___ we watched last night was boring.', opts: ['that', 'who', 'whose', 'where'], right: 'that', why: 'that تنفع للحاجات في الجملة المحددة.' },
            { ask: 'اختار الصح.', en: 'I remember the day ___ we first met.', opts: ['when', 'which', 'where', 'who'], right: 'when', why: 'when للوقت.' },
            { ask: 'اختار الصح.', en: 'She is the teacher ___ helped me most.', opts: ['who', 'which', 'whose', 'where'], right: 'who', why: 'who للفاعل العاقل.' },
            { ask: 'اختار الصح.', en: 'The house ___ windows are broken is empty.', opts: ['whose', 'which', 'who', 'where'], right: 'whose', why: 'whose للملكية، وبتنفع مع الحاجات كمان.' },
        ],
    },
    {
        "id": "b2b-1",
        "level": "B2",
        "title": "المبني للمجهول في الأزمنة المتقدمة",
        "afterDay": 24,
        "ready": true,
        "intro": "اتعلمت المبني للمجهول في B1 مع المضارع والماضي البسيط. هنا بقى الشكل الكامل: كل الأزمنة، ومع الأفعال المودال، والفرق بين get و be.",
        "video": {
            "id": "Qe6dHB0MC94",
            "title": "Passive voice lesson - English grammar tutorial video lesson",
            "channel": "englishgrammarspot",
            "why": "بيشرح تكوين المبني للمجهول خطوة بخطوة مع كل زمن، وده بالظبط اللي الدرس ده بيبنيه على اللي اتعلمته في B1."
        },
        "sections": [
            {
                "head": "القاعدة الأساسية",
                "body": "بناخد مفعول الفعل ونحطه في أول الجملة، والفعل يبقى be في نفس زمن الجملة الأصلية + التصريف التالت. اللي كان فاعل بنشيله أو بنحطه بعد by لو محتاجين نقوله.",
                "examples": [
                    {
                        "en": "They have repaired the road.",
                        "ar": "صلّحوا الطريق."
                    },
                    {
                        "en": "The road has been repaired.",
                        "ar": "الطريق اتصّلح."
                    },
                    {
                        "en": "Someone will clean the room tomorrow.",
                        "ar": "حد هينضّف الأوضة بكرة."
                    },
                    {
                        "en": "The room will be cleaned tomorrow.",
                        "ar": "الأوضة هتتنضّف بكرة."
                    }
                ]
            },
            {
                "head": "مع المودال",
                "body": "مع can و must و should و might الشكل ثابت: مودال + be + التصريف التالت. المودال ما بيتصرفش، فاللي بيتغير هو الفعل اللي بعده.",
                "examples": [
                    {
                        "en": "The form must be signed by Friday.",
                        "ar": "الفورم لازم يتوقّع قبل الجمعة."
                    },
                    {
                        "en": "This mistake can be fixed in ten minutes.",
                        "ar": "الغلطة دي تتنصلح في عشر دقايق."
                    },
                    {
                        "en": "Nothing could be done.",
                        "ar": "ما كانش ينفع يتعمل حاجة."
                    }
                ]
            },
            {
                "head": "get + التصريف التالت",
                "body": "في الكلام العادي بنسمع get بدل be لما يحصل حاجة مش لطيفة أو مفاجئة، أو لما الشخص يكون هو اللي عملها بنفسه.",
                "examples": [
                    {
                        "en": "He got fired last month.",
                        "ar": "اتفصل الشهر اللي فات."
                    },
                    {
                        "en": "She got her hair cut.",
                        "ar": "قصّت شعرها (هي اللي عملت كده)."
                    },
                    {
                        "en": "We got stuck in traffic.",
                        "ar": "اتزنقنا في الزحمة."
                    }
                ]
            }
        ],
        "quiz": [
            {
                "ask": "اختار الصح.",
                "en": "The report ___ by the manager before the meeting.",
                "opts": [
                    "will sign",
                    "will be signed",
                    "will be signing",
                    "is signed by"
                ],
                "right": "will be signed",
                "why": "مستقبل مجهول: will be + التصريف التالت."
            },
            {
                "ask": "اختار الصح.",
                "en": "This email must ___ today.",
                "opts": [
                    "send",
                    "be sent",
                    "sending",
                    "be send"
                ],
                "right": "be sent",
                "why": "مع المودال: must be + التصريف التالت."
            },
            {
                "ask": "اختار الصح.",
                "en": "He ___ his car washed yesterday.",
                "opts": [
                    "got",
                    "has",
                    "was",
                    "did"
                ],
                "right": "got",
                "why": "get + مفعول + التصريف التالت معناها إنه هو اللي طلب الخدمة."
            },
            {
                "ask": "اختار الصح.",
                "en": "The bridge ___ since 1998.",
                "opts": [
                    "has been closed",
                    "is closed",
                    "was closing",
                    "has closed"
                ],
                "right": "has been closed",
                "why": "مضارع تام مجهول: has been + التصريف التالت."
            },
            {
                "ask": "اختار الصح.",
                "en": "Nothing ___ about the noise so far.",
                "opts": [
                    "has done",
                    "has been done",
                    "was doing",
                    "is doing"
                ],
                "right": "has been done",
                "why": "Nothing هو المفعول اللي بقى فاعل، فالفعل يبقى has been done."
            },
            {
                "ask": "اختار الصح.",
                "en": "The letters are ___ posted tomorrow.",
                "opts": [
                    "being",
                    "been",
                    "be",
                    "—"
                ],
                "right": "being",
                "why": "are being posted = مضارع مستمر مجهول."
            }
        ]
    },
    {
        "id": "b2b-2",
        "level": "B2",
        "title": "أفعال الاستنتاج: must / might / can’t have",
        "afterDay": 28,
        "ready": true,
        "intro": "لما مش متأكد من حاجة، الإنجليزي بيستعمل المودال مش الزمن. الفرق بين must و might و can’t هو مقدار ثقتك، وليس الوقت.",
        "video": {
            "id": "J_8A8a15zEs",
            "title": "PAST MODALS OF DEDUCTION - English Grammar for FCE (B2 First)",
            "channel": "SMASH English",
            "why": "مستوى B2 بالظبط، وبيشرح must have / might have / can’t have بالطريقة اللي بتتسأل في الامتحان."
        },
        "sections": [
            {
                "head": "الحاضر",
                "body": "must = متأكد إن الحاجة صح. might / may / could = ممكن. can’t = مستحيل، متأكد إنها مش صح.",
                "examples": [
                    {
                        "en": "The light is on, so he must be home.",
                        "ar": "النور شغال، أكيد هو في البيت."
                    },
                    {
                        "en": "She might be in a meeting.",
                        "ar": "ممكن تكون في اجتماع."
                    },
                    {
                        "en": "He can’t be serious.",
                        "ar": "مستحيل يكون بجد."
                    }
                ]
            },
            {
                "head": "الماضي",
                "body": "مودال + have + التصريف التالت بيدي استنتاج عن الماضي. must have done = أكيد عملها، might have done = ممكن عملها، can’t have done = مستحيل عملها.",
                "examples": [
                    {
                        "en": "They must have left early.",
                        "ar": "أكيد مشيوا بدري."
                    },
                    {
                        "en": "She might have forgotten the key.",
                        "ar": "ممكن تكون نسيت المفتاح."
                    },
                    {
                        "en": "He can’t have finished already.",
                        "ar": "مستحيل يكون خلّص خلاص."
                    }
                ]
            },
            {
                "head": "الفرق عن should",
                "body": "should have + التصريف التالت مش استنتاج، ده لوم أو نصيحة عن حاجة ما حصلتش.",
                "examples": [
                    {
                        "en": "You should have told me.",
                        "ar": "كان المفروض تقولي."
                    },
                    {
                        "en": "They must have told him.",
                        "ar": "أكيد قالوله."
                    }
                ]
            }
        ],
        "quiz": [
            {
                "ask": "اختار الصح.",
                "en": "The door is open. Somebody ___ come in.",
                "opts": [
                    "must have",
                    "should have",
                    "can’t have",
                    "would have"
                ],
                "right": "must have",
                "why": "دليل واضح في الحاضر عن حاجة حصلت في الماضي: must have."
            },
            {
                "ask": "اختار الصح.",
                "en": "He is in Cairo today, so he ___ have been in London last night.",
                "opts": [
                    "must",
                    "might",
                    "can’t",
                    "should"
                ],
                "right": "can’t",
                "why": "مستحيل: can’t have been."
            },
            {
                "ask": "اختار الصح.",
                "en": "She isn’t answering. She ___ be asleep.",
                "opts": [
                    "must",
                    "can’t",
                    "shouldn’t",
                    "mustn’t"
                ],
                "right": "might",
                "why": "احتمال، مش تأكيد ولا استحالة."
            },
            {
                "ask": "اختار الصح.",
                "en": "You ___ have reminded me, I forgot completely.",
                "opts": [
                    "must",
                    "might",
                    "should",
                    "can’t"
                ],
                "right": "should",
                "why": "لوم على حاجة ما حصلتش: should have."
            },
            {
                "ask": "اختار الصح.",
                "en": "The ground is wet. It ___ rained.",
                "opts": [
                    "must have",
                    "can’t have",
                    "should have",
                    "would have"
                ],
                "right": "must have",
                "why": "دليل ملموس، فالاستنتاج قوي."
            },
            {
                "ask": "اختار الصح.",
                "en": "That ___ be true, the numbers are impossible.",
                "opts": [
                    "must",
                    "can’t",
                    "may",
                    "could"
                ],
                "right": "can’t",
                "why": "استحالة منطقية."
            }
        ]
    },
    {
        "id": "b2b-3",
        "level": "B2",
        "title": "الجراند والإنفينيتيف بعد الأفعال",
        "afterDay": 32,
        "ready": true,
        "intro": "بعض الأفعال بيجي بعدها جراند، وبعضها إنفينيتيف، وبعضها الاتنين بمعنى مختلف. دي مش قاعدة واحدة، دي مجموعات لازم تعرفها.",
        "video": {
            "id": "-s1gu725tA4",
            "title": "Gerunds & Infinitives – English Grammar Lessons",
            "channel": "Ellii (formerly ESL Library)",
            "why": "بيقسّم الأفعال لمجموعتين وبيعطي أمثلة واضحة لكل مجموعة، وده اللي الدرس ده بيعمله بالعربي."
        },
        "sections": [
            {
                "head": "جراند بعد الفعل",
                "body": "أفعال زي enjoy و avoid و suggest و mind و finish و keep بيجي بعدها -ing، لأنها بتتكلم عن نشاط نفسه.",
                "examples": [
                    {
                        "en": "I enjoy reading before sleep.",
                        "ar": "أنا أستمتع بالقراية قبل النوم."
                    },
                    {
                        "en": "She avoided answering the question.",
                        "ar": "تجنبت تجاوب على السؤال."
                    },
                    {
                        "en": "He suggested taking the train.",
                        "ar": "اقترح ناخد القطر."
                    }
                ]
            },
            {
                "head": "إنفينيتيف بعد الفعل",
                "body": "أفعال زي decide و hope و manage و promise و refuse و afford بيجي بعدها to + المصدر، لأنها عن نية أو محاولة.",
                "examples": [
                    {
                        "en": "They decided to sell the flat.",
                        "ar": "قرروا يبيعوا الشقة."
                    },
                    {
                        "en": "I managed to finish on time.",
                        "ar": "قدرت أخلّص في الوقت."
                    },
                    {
                        "en": "He refused to sign.",
                        "ar": "رفض يمضي."
                    }
                ]
            },
            {
                "head": "الاتنين بمعنى مختلف",
                "body": "stop / remember / forget / try / need: الجراند بيتكلم عن حاجة حصلت أو عادة، والإنفينيتيف عن حاجة جاية أو هدف.",
                "examples": [
                    {
                        "en": "He stopped smoking.",
                        "ar": "بطّل السجاير."
                    },
                    {
                        "en": "He stopped to smoke.",
                        "ar": "وقف عشان يدخّن."
                    },
                    {
                        "en": "I remember locking the door.",
                        "ar": "فاكر إني قفلت الباب."
                    },
                    {
                        "en": "Remember to lock the door.",
                        "ar": "افتكر تقفل الباب."
                    }
                ]
            }
        ],
        "quiz": [
            {
                "ask": "اختار الصح.",
                "en": "She suggested ___ a taxi instead.",
                "opts": [
                    "take",
                    "to take",
                    "taking",
                    "taken"
                ],
                "right": "taking",
                "why": "suggest + جراند."
            },
            {
                "ask": "اختار الصح.",
                "en": "They decided ___ the offer.",
                "opts": [
                    "accepting",
                    "to accept",
                    "accept",
                    "accepted"
                ],
                "right": "to accept",
                "why": "decide + إنفينيتيف."
            },
            {
                "ask": "اختار الصح.",
                "en": "I’ll never forget ___ the sea for the first time.",
                "opts": [
                    "to see",
                    "seeing",
                    "see",
                    "saw"
                ],
                "right": "seeing",
                "why": "ذكرى حصلت في الماضي: forget + جراند."
            },
            {
                "ask": "اختار الصح.",
                "en": "Don’t forget ___ the gas off.",
                "opts": [
                    "turning",
                    "to turn",
                    "turn",
                    "turned"
                ],
                "right": "to turn",
                "why": "حاجة لازم تعملها بعدين: forget + إنفينيتيف."
            },
            {
                "ask": "اختار الصح.",
                "en": "He avoided ___ about the money.",
                "opts": [
                    "to talk",
                    "talking",
                    "talk",
                    "talked"
                ],
                "right": "talking",
                "why": "avoid + جراند دايمًا."
            },
            {
                "ask": "اختار الصح.",
                "en": "We managed ___ the last train.",
                "opts": [
                    "catching",
                    "to catch",
                    "catch",
                    "caught"
                ],
                "right": "to catch",
                "why": "manage + إنفينيتيف."
            }
        ]
    },
    {
        "id": "b2b-4",
        "level": "B2",
        "title": "عبارات المشتقات: participle clauses",
        "afterDay": 36,
        "ready": true,
        "intro": "بدل جملة كاملة بـ because أو when، الإنجليزي المتقدم بيختصرها بعبارة قصيرة تبدأ بـ -ing أو بالتصريف التالت. الاختصار ده هو اللي بيخلي الكتابة تبدو طبيعية.",
        "video": {
            "id": "8OMHyyD6TsY",
            "title": "Participial Phrases and Participles as Adjectives. English Grammar Lesson",
            "channel": "mrthot",
            "why": "بيشرح إزاي العبارة القصيرة بالـ -ing أو التصريف التالت بتشتغل جوه الجملة، وده أساس اللي في الدرس."
        },
        "sections": [
            {
                "head": "-ing clause",
                "body": "لما الفاعل واحد والعملين بيحصلوا مع بعض أو السبب واضح، بنشيل الفاعل والفعل المساعد.",
                "examples": [
                    {
                        "en": "Walking home, I saw the accident.",
                        "ar": "وأنا ماشي البيت، شفت الحادثة."
                    },
                    {
                        "en": "Feeling tired, she went to bed early.",
                        "ar": "لأنها كانت تعبانة، نامت بدري."
                    },
                    {
                        "en": "Having finished the report, he left.",
                        "ar": "بعد ما خلّص التقرير، مشي."
                    }
                ]
            },
            {
                "head": "التصريف التالت clause",
                "body": "لما الجملة التانية مبنية للمجهول، أو لما نتكلم عن حاجة حصلت قبل التانية، بنستعمل التصريف التالت أو having been + التصريف التالت.",
                "examples": [
                    {
                        "en": "Written in 1920, the book is still read.",
                        "ar": "الكتاب ده، المكتوب سنة 1920، لسه بيتقرا."
                    },
                    {
                        "en": "Having been warned twice, he stopped.",
                        "ar": "بعد ما اتحذّر مرتين، وقف."
                    }
                ]
            },
            {
                "head": "شرط أساسي",
                "body": "الفاعل لازم يكون واحد في الجملتين. لو الفاعل مختلف، الاختصار ده غلط وبيغيّر المعنى.",
                "examples": [
                    {
                        "en": "Driving home, the rain started.",
                        "ar": "غلط: المطر مش هو اللي كان بيسوق."
                    }
                ]
            }
        ],
        "quiz": [
            {
                "ask": "اختار الصح.",
                "en": "___ the news, she called her mother.",
                "opts": [
                    "Hear",
                    "Hearing",
                    "Heard",
                    "To hear"
                ],
                "right": "Hearing",
                "why": "فاعل واحد وعملين مع بعض: -ing."
            },
            {
                "ask": "اختار الصح.",
                "en": "___ in 1900, the house needs repair.",
                "opts": [
                    "Building",
                    "Built",
                    "To build",
                    "Build"
                ],
                "right": "Built",
                "why": "البيت هو اللي اتبنى، فالتصريف التالت."
            },
            {
                "ask": "اختار الصح.",
                "en": "___ finished the work, they went out.",
                "opts": [
                    "Have",
                    "Having",
                    "Had",
                    "Has"
                ],
                "right": "Having",
                "why": "حاجة خلصت قبل التانية: having + التصريف التالت."
            },
            {
                "ask": "اختار الصح.",
                "en": "___ carefully, the results were clear.",
                "opts": [
                    "Analysing",
                    "Analysed",
                    "Analyse",
                    "To analyse"
                ],
                "right": "Analysed",
                "why": "النتايج هي اللي اتحللت، فالتصريف التالت."
            },
            {
                "ask": "اختار الصح.",
                "en": "He sat by the window, ___ at the sea.",
                "opts": [
                    "look",
                    "looking",
                    "looked",
                    "to look"
                ],
                "right": "looking",
                "why": "وصف عمل مستمر مع الفاعل نفسه."
            },
            {
                "ask": "اختار الصح.",
                "en": "Which is wrong?",
                "opts": [
                    "Walking home, I met Ali.",
                    "Having eaten, he slept.",
                    "Driving fast, the police stopped him.",
                    "Built in 1990, the school is old."
                ],
                "right": "Driving fast, the police stopped him.",
                "why": "الفاعل مختلف: الشرطي مش هو اللي كان بيسوق."
            }
        ]
    },
    {
        "id": "b2b-5",
        "level": "B2",
        "title": "القلب للتأكيد: Inversion",
        "afterDay": 40,
        "ready": true,
        "intro": "لما تحط كلمة سلبية أو شبه سلبية في أول الجملة، الفعل المساعد بيتقدّم على الفاعل، زي السؤال. الشكل ده للكتابة الرسمية والتأكيد، ومش بيتقال في الكلام العادي.",
        "video": {
            "id": "AzNxZGC-Hg0",
            "title": "BBC English Masterclass: Inversion 1: After Negative or Limiting Adverbs",
            "channel": "BBC Learning English",
            "why": "شرح من BBC للقلب بعد الظروف السلبية، بنفس الأمثلة اللي في الدرس وبأمثلة من الأخبار."
        },
        "sections": [
            {
                "head": "بعد الظروف السلبية",
                "body": "Never و rarely و seldom و hardly و not only و little: لو بدأت الجملة بواحد منهم، لازم القلب.",
                "examples": [
                    {
                        "en": "Never have I seen such a mess.",
                        "ar": "عمري ما شفت لخبطة كده."
                    },
                    {
                        "en": "Rarely does he answer his phone.",
                        "ar": "نادراً ما يرد على تليفونه."
                    },
                    {
                        "en": "Not only did she apologise, but she also paid.",
                        "ar": "مش بس اعتذرت، كمان دفعت."
                    }
                ]
            },
            {
                "head": "بعد only و such",
                "body": "Only after / only when / such is + الفعل المساعد قبل الفاعل.",
                "examples": [
                    {
                        "en": "Only then did I understand.",
                        "ar": "ساعتها بس فهمت."
                    },
                    {
                        "en": "Such was the damage that the road closed.",
                        "ar": "كان الدمار لدرجة إن الطريق اتقفل."
                    }
                ]
            },
            {
                "head": "مع should و had",
                "body": "في الشرط الرسمي: Should you need help, call me. وفي الشرط التالت: Had I known, I would have come.",
                "examples": [
                    {
                        "en": "Had I known, I would have come.",
                        "ar": "لو كنت عرفت، كنت جيت."
                    },
                    {
                        "en": "Should you have any questions, write to us.",
                        "ar": "لو عندك أي سؤال، اكتب لنا."
                    }
                ]
            }
        ],
        "quiz": [
            {
                "ask": "اختار الصح.",
                "en": "Never ___ such a storm.",
                "opts": [
                    "I have seen",
                    "have I seen",
                    "I saw",
                    "did I saw"
                ],
                "right": "have I seen",
                "why": "Never في الأول = قلب: have + I + seen."
            },
            {
                "ask": "اختار الصح.",
                "en": "Rarely ___ so early.",
                "opts": [
                    "he comes",
                    "does he come",
                    "he does come",
                    "comes he"
                ],
                "right": "does he come",
                "why": "مضارع بسيط بعد ظرف سلبي: does + الفاعل + المصدر."
            },
            {
                "ask": "اختار الصح.",
                "en": "Only after the meeting ___ the truth.",
                "opts": [
                    "I learned",
                    "did I learn",
                    "I did learn",
                    "learned I"
                ],
                "right": "did I learn",
                "why": "Only after + جملة، وبعدها قلب."
            },
            {
                "ask": "اختار الصح.",
                "en": "Had I known, I ___ differently.",
                "opts": [
                    "would act",
                    "would have acted",
                    "had acted",
                    "will act"
                ],
                "right": "would have acted",
                "why": "Had I known = شرط تالت، والجواب would have + التصريف التالت."
            },
            {
                "ask": "اختار الصح.",
                "en": "Not only ___ late, but he also forgot the file.",
                "opts": [
                    "he was",
                    "was he",
                    "he is",
                    "did he"
                ],
                "right": "was he",
                "why": "Not only في الأول = قلب."
            },
            {
                "ask": "اختار الصح.",
                "en": "Should you ___ help, call me.",
                "opts": [
                    "need",
                    "needs",
                    "needed",
                    "be need"
                ],
                "right": "need",
                "why": "Should you need = If you need، بصيغة رسمية."
            }
        ]
    },
    {
        "id": "b2b-6",
        "level": "B2",
        "title": "المستقبل التام: will have done / will have been doing",
        "afterDay": 44,
        "ready": true,
        "intro": "لما بتتكلم عن وقت في المستقبل وبتقول إيه اللي هيكون خلص قبله، محتاج المستقبل التام. ده الزمن اللي بيفرّق بين خطة وحاجة هتكون انتهت فعلاً.",
        "video": {
            "id": "3GY1pPj-Yuw",
            "title": "Learn English Tenses: FUTURE PERFECT CONTINUOUS",
            "channel": "Learn English with Rebecca",
            "why": "بتشرح الفرق بين المستقبل التام والمستقبل التام المستمر بالمدة والنتيجة، وده بالظبط الفرق اللي في الدرس."
        },
        "sections": [
            {
                "head": "will have + التصريف التالت",
                "body": "حاجة هتكون خلصت قبل وقت معين في المستقبل. غالبًا مع by أو before.",
                "examples": [
                    {
                        "en": "By June I will have finished the course.",
                        "ar": "في يونيو هكون خلّصت الكورس."
                    },
                    {
                        "en": "They will have arrived by now.",
                        "ar": "أكيد وصلوا خلاص."
                    }
                ]
            },
            {
                "head": "will have been + -ing",
                "body": "لما تركز على المدة نفسها، مش على النتيجة.",
                "examples": [
                    {
                        "en": "Next month I will have been working here for ten years.",
                        "ar": "الشهر الجاي هكون كملت عشر سنين شغل هنا."
                    },
                    {
                        "en": "By 8 p.m. she will have been driving for six hours.",
                        "ar": "الساعة 8 هتكون سايقة ست ساعات."
                    }
                ]
            },
            {
                "head": "مع by the time",
                "body": "by the time + مضارع بسيط (مش مستقبل) وبعده مستقبل تام.",
                "examples": [
                    {
                        "en": "By the time you arrive, I will have left.",
                        "ar": "لما توصل، هكون مشيت."
                    }
                ]
            }
        ],
        "quiz": [
            {
                "ask": "اختار الصح.",
                "en": "By next year, he ___ his degree.",
                "opts": [
                    "will finish",
                    "will have finished",
                    "finishes",
                    "has finished"
                ],
                "right": "will have finished",
                "why": "حاجة هتكون خلصت قبل وقت في المستقبل."
            },
            {
                "ask": "اختار الصح.",
                "en": "In July, we ___ married for five years.",
                "opts": [
                    "will be",
                    "will have been",
                    "are",
                    "have been"
                ],
                "right": "will have been",
                "why": "مدة بتكمل لحد وقت في المستقبل."
            },
            {
                "ask": "اختار الصح.",
                "en": "By the time you ___ , I will have left.",
                "opts": [
                    "will arrive",
                    "arrive",
                    "arrived",
                    "are arriving"
                ],
                "right": "arrive",
                "why": "بعد by the time بنستخدم المضارع، مش المستقبل."
            },
            {
                "ask": "اختار الصح.",
                "en": "She ___ for eight hours by the time she stops.",
                "opts": [
                    "will drive",
                    "will have been driving",
                    "drives",
                    "has driven"
                ],
                "right": "will have been driving",
                "why": "تركيز على المدة: will have been + -ing."
            },
            {
                "ask": "اختار الصح.",
                "en": "They will have ___ the report before Friday.",
                "opts": [
                    "finish",
                    "finishing",
                    "finished",
                    "been finishing"
                ],
                "right": "finished",
                "why": "will have + التصريف التالت."
            },
            {
                "ask": "اختار الصح.",
                "en": "Which is correct?",
                "opts": [
                    "By 2030 I will live here ten years.",
                    "By 2030 I will have lived here ten years.",
                    "By 2030 I live here ten years.",
                    "By 2030 I will have living here ten years."
                ],
                "right": "By 2030 I will have lived here ten years.",
                "why": "المدة بتكمل لحد نقطة في المستقبل = will have lived."
            }
        ]
    },
    {
        "id": "c1-1",
        "level": "C1",
        "title": "القلب بعد الظروف المنفية",
        "afterDay": 8,
        "ready": true,
        "intro": "لما تبدأ الجملة بظرف منفي زي Never أو Rarely أو Not only، ترتيب الجملة بيتقلب: الفعل المساعد بييجي قبل الفاعل. الشكل ده بيستخدم في الكتابة الرسمية والكلام القوي.",
        "video": {
            "id": "TJzH1_zq1v0",
            "title": "Inversion after Negative Adverbs - Advanced English Grammar",
            "channel": "English with Em",
            "why": "شرح مباشر لقلب الترتيب بعد الظروف المنفية، بنفس الأمثلة اللي في الدرس هنا وبطريقة واحدة: الظرف في الأول، وبعده الفعل المساعد، وبعده الفاعل."
        },
        "sections": [
            {
                "head": "القاعدة",
                "body": "لو الجملة العادية فيها فعل مساعد (have / be / can / will)، بنحط الظرف المنفي في الأول وبعده الفعل المساعد وبعده الفاعل. لو مفيش فعل مساعد، بنجيب do / does / did.",
                "examples": [
                    {
                        "en": "I have never seen such a crowd.",
                        "ar": "عمري ما شفت زحمة كده."
                    },
                    {
                        "en": "Never have I seen such a crowd.",
                        "ar": "عمري ما شفت زحمة كده."
                    },
                    {
                        "en": "She rarely speaks in public.",
                        "ar": "نادراً ما بتتكلم قدام الناس."
                    },
                    {
                        "en": "Rarely does she speak in public.",
                        "ar": "نادراً ما بتتكلم قدام الناس."
                    }
                ]
            },
            {
                "head": "Not only ... but also",
                "body": "not only في الأول بيقلب الجملة الأولى بس، والجزء التاني بيرجع للترتيب العادي.",
                "examples": [
                    {
                        "en": "Not only did he refuse the offer, but he also published the letter.",
                        "ar": "مش بس رفض العرض، كمان نشر الخطاب."
                    },
                    {
                        "en": "Not until the audit ended did the board meet.",
                        "ar": "مجلس الإدارة ما اجتمعش غير لما المراجعة خلصت."
                    },
                    {
                        "en": "Under no circumstances should you sign this.",
                        "ar": "تحت أي ظرف ما تمضيش الورقة دي."
                    }
                ]
            },
            {
                "head": "الظروف اللي بتعمل كده",
                "body": "Never, rarely, seldom, hardly, scarcely, not only, not until, under no circumstances, on no account, little. أي ظرف منهم في أول الجملة معناها قلب.",
                "examples": [
                    {
                        "en": "Hardly had we sat down when the phone rang.",
                        "ar": "لسه كنا قعدنا لما التليفون رن."
                    },
                    {
                        "en": "Little did she know what was waiting.",
                        "ar": "ما كانتش تعرف إيه اللي مستنيها."
                    },
                    {
                        "en": "Seldom have the numbers been so clear.",
                        "ar": "نادراً ما كانت الأرقام واضحة كده."
                    }
                ]
            }
        ],
        "quiz": [
            {
                "ask": "اختار الصح.",
                "en": "___ have I read a clearer report.",
                "opts": [
                    "Never",
                    "Ever",
                    "Always",
                    "Usually"
                ],
                "right": "Never",
                "why": "الظرف المنفي في الأول مع قلب: Never have I read."
            },
            {
                "ask": "اختار الصح.",
                "en": "Rarely ___ the manager attend these meetings.",
                "opts": [
                    "he does",
                    "does he",
                    "he is",
                    "is he"
                ],
                "right": "does he",
                "why": "مفيش فعل مساعد في الجملة الأصلية، فبنجيب does وبعده الفاعل."
            },
            {
                "ask": "اختار الصح.",
                "en": "Not only ___ the deadline, but she also cut the cost.",
                "opts": [
                    "she met",
                    "did she meet",
                    "she did meet",
                    "met she"
                ],
                "right": "did she meet",
                "why": "not only في الأول بتقلب: did + الفاعل + الفعل."
            },
            {
                "ask": "اختار الصح.",
                "en": "Under no circumstances ___ this door be left open.",
                "opts": [
                    "should",
                    "it should",
                    "should it",
                    "it must"
                ],
                "right": "should",
                "why": "الظرف المنفي في الأول: should + الفاعل (the door)."
            },
            {
                "ask": "اختار الصح.",
                "en": "Hardly ___ the speech when the lights went out.",
                "opts": [
                    "he had finished",
                    "had he finished",
                    "he finished",
                    "did he finished"
                ],
                "right": "had he finished",
                "why": "hardly + had + الفاعل + التصريف التالت."
            }
        ]
    },
    {
        "id": "c1-2",
        "level": "C1",
        "title": "جمل التركيز (Cleft sentences)",
        "afterDay": 16,
        "ready": true,
        "intro": "عشان تبرز حاجة في الجملة، بتقسمها لجزئين: It was ... that، أو What ... is. الشكل ده بيستخدم في الكلام المقنع والكتابة، وبيغير مكان التركيز مش المعنى.",
        "video": {
            "id": "gw4bSeBiFms",
            "title": "Master Cleft Sentences in 5 Minutes - Grammar Made EASY!",
            "channel": "Lingportal Online School of English",
            "why": "بيشرح النوعين اللي هنا بالترتيب: it + be + الجزء المهم + that، وبعده what + الفعل + is، بأمثلة قصيرة وواضحة."
        },
        "sections": [
            {
                "head": "It + be + التركيز + that",
                "body": "بنحط الجزء اللي عايزين نأكد عليه بعد it was / it is، وباقي الجملة بعد that. لو الجزء المهم شخص، ينفع who بدل that.",
                "examples": [
                    {
                        "en": "Ahmed broke the window.",
                        "ar": "أحمد هو اللي كسر الشباك."
                    },
                    {
                        "en": "It was Ahmed who broke the window.",
                        "ar": "أحمد هو اللي كسر الشباك."
                    },
                    {
                        "en": "The delay cost us the contract.",
                        "ar": "التأخير هو اللي ضيّعلنا العقد."
                    },
                    {
                        "en": "It was the delay that cost us the contract.",
                        "ar": "التأخير هو اللي ضيّعلنا العقد."
                    }
                ]
            },
            {
                "head": "What ... is",
                "body": "لما الجزء المهم يكون فعل أو شيء، بنبدأ بـ What وبعده is/was. الشكل ده بيخلي الجملة تبدأ بالحاجة نفسها.",
                "examples": [
                    {
                        "en": "I need a clear answer.",
                        "ar": "اللي محتاجه إجابة واضحة."
                    },
                    {
                        "en": "What I need is a clear answer.",
                        "ar": "اللي محتاجه إجابة واضحة."
                    },
                    {
                        "en": "She said something that changed my mind.",
                        "ar": "اللي قالته هو اللي غيّر رأيي."
                    },
                    {
                        "en": "What she said changed my mind.",
                        "ar": "اللي قالته هو اللي غيّر رأيي."
                    }
                ]
            },
            {
                "head": "The thing that / All that",
                "body": "في الكلام العادي بنسمع the thing that و all that بدل what، وكلهم نفس الوظيفة: بيأخروا الجزء المهم لآخر الجملة.",
                "examples": [
                    {
                        "en": "The thing that worries me is the timing.",
                        "ar": "اللي قلقان منه هو التوقيت."
                    },
                    {
                        "en": "All that matters is the result.",
                        "ar": "كل اللي يهم هو النتيجة."
                    },
                    {
                        "en": "It was in Cairo that they met.",
                        "ar": "في القاهرة كان اللقاء بالظبط."
                    }
                ]
            }
        ],
        "quiz": [
            {
                "ask": "اختار الصح.",
                "en": "___ the audit that exposed the gap.",
                "opts": [
                    "It was",
                    "Was it",
                    "There was",
                    "What was"
                ],
                "right": "It was",
                "why": "تركيز على الحدث: It was + الجزء المهم + that."
            },
            {
                "ask": "اختار الصح.",
                "en": "What we need ___ more time.",
                "opts": [
                    "are",
                    "is",
                    "be",
                    "were"
                ],
                "right": "is",
                "why": "what ... is: الفعل بعد what بيبقى مفرد."
            },
            {
                "ask": "اختار الصح.",
                "en": "It was her assistant ___ signed the form.",
                "opts": [
                    "what",
                    "who",
                    "which",
                    "whose"
                ],
                "right": "who",
                "why": "الجزء المهم شخص، فبنستخدم who."
            },
            {
                "ask": "اختار الصح.",
                "en": "___ that made the difference was the timing.",
                "opts": [
                    "It",
                    "What",
                    "All",
                    "There"
                ],
                "right": "What",
                "why": "التركيز على شيء: What ... was."
            },
            {
                "ask": "اختار الصح.",
                "en": "It was in 2019 ___ they moved to Cairo.",
                "opts": [
                    "when",
                    "that",
                    "which",
                    "where"
                ],
                "right": "that",
                "why": "شكل التركيز بيثبت that حتى مع الزمن والمكان."
            }
        ]
    },
    {
        "id": "c1-3",
        "level": "C1",
        "title": "المودال + have + التصريف التالت",
        "afterDay": 24,
        "ready": true,
        "intro": "لما نتكلم عن الماضي بافتراض: must have (أكيد حصل)، can't have (مستحيل حصل)، might have (ممكن)، should have (كان المفروض)، needn't have (ما كانش لازم).",
        "video": {
            "id": "1PY6xIDkIj4",
            "title": "Modals in the past: BBC English Class",
            "channel": "BBC Learning English",
            "why": "درس قصير من BBC بياخد must have و should have و might have واحدة واحدة، بنفس الترتيب اللي في الدرس هنا."
        },
        "sections": [
            {
                "head": "الاستنتاج عن الماضي",
                "body": "must have + التصريف التالت = أكيد حصل. can't have / couldn't have = مستحيل يكون حصل. might have / may have / could have = ممكن.",
                "examples": [
                    {
                        "en": "The road is wet. It must have rained.",
                        "ar": "الطريق مبلول. أكيد نزل مطر."
                    },
                    {
                        "en": "He can't have finished so fast.",
                        "ar": "مستحيل يكون خلّص بالسرعة دي."
                    },
                    {
                        "en": "She might have missed the train.",
                        "ar": "ممكن تكون فاتتها القطر."
                    }
                ]
            },
            {
                "head": "الندم واللوم",
                "body": "should have + التصريف التالت = كان المفروض، وshouldn't have = ما كانش المفروض. الاتنين بيعبّروا عن ندم أو لوم.",
                "examples": [
                    {
                        "en": "You should have told me earlier.",
                        "ar": "كان المفروض تقولي قبل كده."
                    },
                    {
                        "en": "I shouldn't have signed it.",
                        "ar": "ما كانش المفروض أمضيها."
                    },
                    {
                        "en": "We could have won.",
                        "ar": "كان ينفع نكسب."
                    }
                ]
            },
            {
                "head": "needn't have و didn't need to",
                "body": "needn't have + التصريف التالت = عملته وهو ما كانش لازم. didn't need to = ما عملتهوش لأنه ما كانش لازم.",
                "examples": [
                    {
                        "en": "You needn't have paid. It was free.",
                        "ar": "ما كانش لازم تدفع. كانت ببلاش."
                    },
                    {
                        "en": "I didn't need to pay, so I didn't.",
                        "ar": "ما كنتش محتاج أدفع، فما دفعتش."
                    },
                    {
                        "en": "He must have forgotten the file.",
                        "ar": "أكيد نسى الملف."
                    }
                ]
            }
        ],
        "quiz": [
            {
                "ask": "اختار الصح.",
                "en": "The lights are off. They ___ left.",
                "opts": [
                    "must have",
                    "should have",
                    "needn't have",
                    "can't have"
                ],
                "right": "must have",
                "why": "استنتاج قوي إنهم مشيوا: must have + التصريف التالت."
            },
            {
                "ask": "اختار الصح.",
                "en": "She ___ the email. It never arrived.",
                "opts": [
                    "can't have sent",
                    "must have sent",
                    "should send",
                    "needn't send"
                ],
                "right": "can't have sent",
                "why": "مستحيل تكون بعتته: can't have + التصريف التالت."
            },
            {
                "ask": "اختار الصح.",
                "en": "You ___ me you were coming. I would have waited.",
                "opts": [
                    "should have told",
                    "must tell",
                    "needn't have told",
                    "can't have told"
                ],
                "right": "should have told",
                "why": "لوم على الماضي: should have + التصريف التالت."
            },
            {
                "ask": "اختار الصح.",
                "en": "You ___ lunch. I had already cooked.",
                "opts": [
                    "needn't have bought",
                    "must have bought",
                    "should have bought",
                    "can't have bought"
                ],
                "right": "needn't have bought",
                "why": "عمل حاجة ما كانش لازم يعملها: needn't have + التصريف التالت."
            },
            {
                "ask": "اختار الصح.",
                "en": "They ___ the meeting. Nobody told them it was cancelled.",
                "opts": [
                    "might not have known",
                    "must not know",
                    "should not know",
                    "needn't know"
                ],
                "right": "might not have known",
                "why": "احتمال في الماضي: might not have + التصريف التالت."
            }
        ]
    },
    {
        "id": "c1-4",
        "level": "C1",
        "title": "جمل الـ participle",
        "afterDay": 32,
        "ready": true,
        "intro": "بدل جملة كاملة بـ which أو who، بتختصرها لـ V-ing أو التصريف التالت. الشكل ده بيخلي الكتابة أسرع وأكثف، وبيستخدم كتير في الأخبار والتقارير.",
        "video": {
            "id": "YtRQRYUkkrI",
            "title": "Advanced English Grammar: How to Use Participle Clauses",
            "channel": "English with Em",
            "why": "بيشرح النوعين: الجملة اللي بتبدأ بـ -ing والجملة اللي بتبدأ بالتصريف التالت، وامتى المعنى بيبقى مبني للمجهول."
        },
        "sections": [
            {
                "head": "-ing للفاعل",
                "body": "لو الفاعل واحد، الجملة الأولى بتتحول لـ -ing وبتحل محل because / when / and.",
                "examples": [
                    {
                        "en": "Because he was late, he missed the start.",
                        "ar": "لأنه كان متأخر، فوّت البداية."
                    },
                    {
                        "en": "Being late, he missed the start.",
                        "ar": "لأنه كان متأخر، فوّت البداية."
                    },
                    {
                        "en": "She walked into the room and smiled.",
                        "ar": "دخلت الأوضة وابتسمت."
                    },
                    {
                        "en": "Walking into the room, she smiled.",
                        "ar": "وهي داخلة الأوضة، ابتسمت."
                    }
                ]
            },
            {
                "head": "التصريف التالت للمجهول",
                "body": "لو الجملة معناها مبني للمجهول، الاختصار بيبقى بالتصريف التالت، وممكن نبدأ بـ having been لو الحاجة حصلت قبل كده.",
                "examples": [
                    {
                        "en": "The report, which was written in a week, changed the plan.",
                        "ar": "التقرير، اللي اتكتب في أسبوع، غيّر الخطة."
                    },
                    {
                        "en": "Written in a week, the report changed the plan.",
                        "ar": "اتكتب في أسبوع، والتقرير غيّر الخطة."
                    },
                    {
                        "en": "Having been warned twice, he still signed.",
                        "ar": "بعد ما اتحذّر مرتين، لسه مضى."
                    }
                ]
            },
            {
                "head": "الخطأ الشائع",
                "body": "الفاعل في الجزء المختصر لازم يكون هو نفسه فاعل الجملة الأساسية. لو الفاعلين مختلفين، الاختصار بيبقى غلط وبيغيّر المعنى.",
                "examples": [
                    {
                        "en": "Having finished the report, she left.",
                        "ar": "بعد ما خلّصت التقرير، مشيت."
                    },
                    {
                        "en": "Faced with a clear choice, the board voted.",
                        "ar": "لما اتقابلوا باختيار واضح، المجلس صوّت."
                    },
                    {
                        "en": "Considering the cost, the plan is fair.",
                        "ar": "بالنظر للتكلفة، الخطة عادلة."
                    }
                ]
            }
        ],
        "quiz": [
            {
                "ask": "اختار الصح.",
                "en": "___ the results, the team changed the design.",
                "opts": [
                    "Having seen",
                    "Seen",
                    "To see",
                    "See"
                ],
                "right": "Having seen",
                "why": "الفاعل هو اللي شاف، فبنستخدم having + التصريف التالت."
            },
            {
                "ask": "اختار الصح.",
                "en": "The letter, ___ in 1998, was never published.",
                "opts": [
                    "writing",
                    "written",
                    "write",
                    "wrote"
                ],
                "right": "written",
                "why": "الخطاب اتكتب، فمبني للمجهول: التصريف التالت."
            },
            {
                "ask": "اختار الصح.",
                "en": "___ by the delay, the client asked for a refund.",
                "opts": [
                    "Frustrating",
                    "Frustrated",
                    "To frustrate",
                    "Frustrate"
                ],
                "right": "Frustrated",
                "why": "العميل هو اللي اتضايق: التصريف التالت."
            },
            {
                "ask": "اختار الصح.",
                "en": "___ the report, she noticed a mistake.",
                "opts": [
                    "Reading",
                    "Read",
                    "To read",
                    "Reads"
                ],
                "right": "Reading",
                "why": "هي اللي بتقرا: -ing."
            },
            {
                "ask": "اختار الصح.",
                "en": "___ twice, the plan was finally approved.",
                "opts": [
                    "Revising",
                    "Revised",
                    "To revise",
                    "Revise"
                ],
                "right": "Revised",
                "why": "الخطة اتراجعت: التصريف التالت."
            }
        ]
    },
    {
        "id": "c1-5",
        "level": "C1",
        "title": "الصيغة الشرطية الرسمية (Subjunctive)",
        "afterDay": 40,
        "ready": true,
        "intro": "بعد أفعال الطلب والاقتراح زي recommend و insist و demand، الفعل بييجي في صورته الأساسية من غير s، حتى مع he و she. الشكل ده رسمي وبيستخدم في التقارير والقوانين.",
        "video": {
            "id": "adev01XL_30",
            "title": "The SUBJUNCTIVE in English — Finally Explained Clearly!",
            "channel": "English Speaking 360",
            "why": "بيشرح الصيغة الأساسية بعد أفعال الاقتراح والطلب، و if I were، والفرق بينها وبين should العادية."
        },
        "sections": [
            {
                "head": "بعد أفعال الاقتراح",
                "body": "recommend, suggest, insist, demand, propose, request + that + الفاعل + الفعل الأساسي. مفيش s ومفيش was.",
                "examples": [
                    {
                        "en": "She insists that he be present.",
                        "ar": "بتصر إنه يكون موجود."
                    },
                    {
                        "en": "The board recommended that the report be rewritten.",
                        "ar": "المجلس أوصى إن التقرير يتكتب تاني."
                    },
                    {
                        "en": "They demanded that the fine be cancelled.",
                        "ar": "طالبوا بإلغاء الغرامة."
                    }
                ]
            },
            {
                "head": "It is essential that",
                "body": "نفس الشكل بعد It is essential / vital / important / necessary that، وده اللي بيخلي الكتابة الرسمية دقيقة.",
                "examples": [
                    {
                        "en": "It is essential that every applicant submit the form.",
                        "ar": "ضروري كل متقدم يقدم الفورم."
                    },
                    {
                        "en": "It is vital that the data remain secure.",
                        "ar": "حيوي إن البيانات تفضل آمنة."
                    },
                    {
                        "en": "It was necessary that he attend the hearing.",
                        "ar": "كان لازم يحضر الجلسة."
                    }
                ]
            },
            {
                "head": "were و if I were",
                "body": "مع if في الحالات غير الحقيقية، بنستخدم were لكل الضمائر. وفي الشرط الرسمي ينفع نبدأ بـ Were I / Had I من غير if.",
                "examples": [
                    {
                        "en": "If I were you, I would wait.",
                        "ar": "لو كنت مكانك، كنت استنيت."
                    },
                    {
                        "en": "Were I to accept, the terms would change.",
                        "ar": "لو وافقت، الشروط هتتغير."
                    },
                    {
                        "en": "Had they known, they would have objected.",
                        "ar": "لو كانوا عرفوا، كانوا اعترضوا."
                    }
                ]
            }
        ],
        "quiz": [
            {
                "ask": "اختار الصح.",
                "en": "The committee recommended that the plan ___ revised.",
                "opts": [
                    "is",
                    "be",
                    "was",
                    "will be"
                ],
                "right": "be",
                "why": "بعد recommend that بنستخدم الفعل الأساسي: be."
            },
            {
                "ask": "اختار الصح.",
                "en": "It is essential that she ___ on time.",
                "opts": [
                    "arrives",
                    "arrive",
                    "arrived",
                    "is arriving"
                ],
                "right": "arrive",
                "why": "بعد It is essential that الفعل بيبقى أساسي من غير s."
            },
            {
                "ask": "اختار الصح.",
                "en": "If I ___ you, I would check the numbers again.",
                "opts": [
                    "am",
                    "was",
                    "were",
                    "be"
                ],
                "right": "were",
                "why": "في الحالة غير الحقيقية بنستخدم were مع كل الضمائر."
            },
            {
                "ask": "اختار الصح.",
                "en": "___ they known the cost, they would have refused.",
                "opts": [
                    "If",
                    "Had",
                    "Have",
                    "Were"
                ],
                "right": "Had",
                "why": "شرط رسمي بقلب: Had + الفاعل + التصريف التالت."
            },
            {
                "ask": "اختار الصح.",
                "en": "They insisted that he ___ the room immediately.",
                "opts": [
                    "leaves",
                    "left",
                    "leave",
                    "is leaving"
                ],
                "right": "leave",
                "why": "بعد insist that الفعل أساسي: leave."
            }
        ]
    },
    {
        "id": "c1-6",
        "level": "C1",
        "title": "التحفّظ في الكلام (Hedging)",
        "afterDay": 45,
        "ready": true,
        "intro": "في الكتابة الأكاديمية والرأي المحترم، ما تقولش الكلام كأنه حقيقة مطلقة. بتستخدم أفعال وأدوات بتخفف الحكم: tend to, appear to, it could be argued, arguably.",
        "video": {
            "id": "4O2AA-nNoTQ",
            "title": "Hedging in Academic Writing: Sound Smart Without Overclaiming!",
            "channel": "The English Language Arts Gallery",
            "why": "بيشرح ليه التحفّظ مهم وإزاي بيغيّر قوة الجملة، بأمثلة من الكتابة الأكاديمية زي اللي في الدرس هنا."
        },
        "sections": [
            {
                "head": "أفعال التحفّظ",
                "body": "tend to / appear to / seem to / suggest بتخلي الجملة استنتاج مش حقيقة. الفعل اللي بعدها بييجي في صورته الأساسية.",
                "examples": [
                    {
                        "en": "Prices tend to rise in winter.",
                        "ar": "الأسعار بتميل للارتفاع في الشتا."
                    },
                    {
                        "en": "The data suggest a link.",
                        "ar": "البيانات بتشير لوجود رابط."
                    },
                    {
                        "en": "The results appear to support the claim.",
                        "ar": "النتايج شكلها بتدعم الادعاء."
                    }
                ]
            },
            {
                "head": "عبارات الرأي",
                "body": "It could be argued that / It is likely that / arguably / to some extent. دي بتخلي الرأي مقبول حتى لو القارئ مش متفق.",
                "examples": [
                    {
                        "en": "It could be argued that the policy failed.",
                        "ar": "ينفع نقول إن السياسة فشلت."
                    },
                    {
                        "en": "Arguably, the cost matters more than the speed.",
                        "ar": "من ناحية تانية، التكلفة أهم من السرعة."
                    },
                    {
                        "en": "To some extent, both sides are right.",
                        "ar": "لحد ما، الطرفين صح."
                    }
                ]
            },
            {
                "head": "التوازن",
                "body": "التحفّظ الزيادة بيضعف الجملة. جملة واحدة قوية مع كلمة تحفّظ واحدة أفضل من ثلاث كلمات تحفّظ في نفس الجملة.",
                "examples": [
                    {
                        "en": "The evidence strongly suggests a link.",
                        "ar": "الأدلة بتشير بقوة لوجود رابط."
                    },
                    {
                        "en": "This is unlikely to change soon.",
                        "ar": "ده مش متوقع يتغير قريب."
                    },
                    {
                        "en": "There is little evidence that it works.",
                        "ar": "مفيش أدلة كتير إنه بينفع."
                    }
                ]
            }
        ],
        "quiz": [
            {
                "ask": "اختار الصح.",
                "en": "The findings ___ a strong link between the two.",
                "opts": [
                    "suggest",
                    "suggests",
                    "suggesting",
                    "is suggest"
                ],
                "right": "suggest",
                "why": "findings جمع، والفعل الأساسي suggest."
            },
            {
                "ask": "اختار الصح.",
                "en": "It ___ be argued that the plan was too ambitious.",
                "opts": [
                    "could",
                    "must",
                    "will",
                    "is"
                ],
                "right": "could",
                "why": "عبارة التحفّظ الثابتة: it could be argued that."
            },
            {
                "ask": "اختار الصح.",
                "en": "Consumers tend ___ less in a recession.",
                "opts": [
                    "to spend",
                    "spend",
                    "spending",
                    "spent"
                ],
                "right": "to spend",
                "why": "tend to + الفعل الأساسي."
            },
            {
                "ask": "اختار الصح.",
                "en": "The results ___ to support the first theory.",
                "opts": [
                    "appear",
                    "appears",
                    "appearing",
                    "is appear"
                ],
                "right": "appear",
                "why": "results جمع + appear to."
            },
            {
                "ask": "اختار الصح.",
                "en": "___, the second option is cheaper in the long run.",
                "opts": [
                    "Arguably",
                    "Certainly",
                    "Absolutely",
                    "Definitely"
                ],
                "right": "Arguably",
                "why": "التحفّظ بييجي في أول الجملة: Arguably."
            }
        ]
    }
];

export function rulesOf(level: string): GrammarRule[] {
    return GRAMMAR_RULES.filter(r => r.level === level);
}

export function ruleAt(level: string, day: number): GrammarRule | null {
    return GRAMMAR_RULES.find(r => r.level === level && r.afterDay === day && r.ready) ?? null;
}

export function ruleById(id: string): GrammarRule | null {
    return GRAMMAR_RULES.find(r => r.id === id) ?? null;
}
