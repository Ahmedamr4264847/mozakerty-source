# Oxford study page - state

- Live: generation 42, https://files.instinct.com/2b6kfigrlqe5, revision filerevision-01M9AFGQE3WF2ZJW2E936BEY5X.
  Rollback: generation 41 (filerevision-01M9AFF5RC3BVFNPNVX5KD8HB4), then 40 (filerevision-01M9AFCWTG0ZSQBKWXCFD7KGP9), then 39 (filerevision-01M9AFB7GZ2Y8HTC8JAVTC8G0W).
  Rollback: generation 32 (filerevision-01M9ACQQ28R4WN524HWX7E739N), then 31 (filerevision-01M9AC6GVH1VWBGCHGWR434Y4C), then 30 (filerevision-01M9ABDJPHZH4NWG61YNVA5555), then 29 (filerevision-01M9AAA95TYPA8SRYRYREDPMBK), then 28 (filerevision-01M9A9EZH1HMABNZG0A5YV9CFT), then 27 (filerevision-01M9A8PC7WVK7T7SXN4KT54SW7), then 26 (filerevision-01M9A8JD221RRGRRQY1TH2AKXF), then 25 (filerevision-01M9A8AQA4W6MBG8QH12E8JMS3), 24 (filerevision-01M9A86YBT854MYGANGQVW2ZAW), 23 (filerevision-01M9A7V8XBMZCQ7D3Y2AQH7YSJ), then 22, 21, 20, 19, 18.
- Published tracks: A1 28 days / 840 words, A2 26 / 780, B1 23 / 687, B2 20 / 598. 97 days, 2905 words.
- Extra words (band words not in the day progression) live in `src/newdata/extras.json` and render as a
  separate dashed section at the end of each level: A1 56, A2 8, B1 1 (wi-fi), B2 0. They are NOT part of
  LEVEL_INFO counts and never touch day counts or progress. `sex` and `sexual` stay excluded on purpose.
- Each extra has a spoken example sentence: clips at /downloads/audio-cache/passages/x_<LEVEL>_<word>.mp3,
  packed as `x:<word>` keys and exposed as EXTRA_AUDIO in src/audioPacks.ts.
- Regenerate chain: node src/newdata/validate.js -> node src/newdata/audio2.js -> node src/newdata/gen-all.js
  -> tools file build (path /downloads/study-page) -> tools file publish (--generation <current>).
- Never run src/newdata/build.js or src/newdata/audio.js (old 14-day generators).
- Counts rule (generation 27): every number the page shows is computed from the data, never rounded.
  PAGE_WORDS 2970 = TRACK_WORDS 2905 + EXTRA_WORDS 65, PAGE_DAYS 97, per-level 840/780/687/598.
  The counter is global: words from done days across all four tracks out of 2970. Per-day word counts
  are a range per level (A1/A2 30, B1 28-30, B2 28-30). The Oxford 3000 name stays; the intro says
  "2970 بالظبط" next to it, and the 5000 line says it adds 2000 words.
- Generation 28 adds: the earlier-material offer (claim the words before his start, or earn them with a
  25-question test at 80%), the two-half split with a halfway screen and its 15-question test, and the
  end-of-level gates (second-half test 15, level test 25, cumulative test 30 for A2 and up). Gate state
  lives in the level's core as `tests {half, half2, level, cum}`; the earlier-material choice as
  `carry {how}`. The counter is global out of 2970 and tags carried words as بالاختيار or بالاختبار.
- Generation 29 removes the old-code transfer feature entirely: the "حفظ التقدم" group, makeCode/importCode,
  encodeCode/decodeCode, the code/codeMsg state, CopyButton import, hasSomethingToSave, the rts-backup* CSS.
  Do not bring it back; storage moves to Firebase later. The Closing line now says progress saves on this
  device in this browser only.
- Generation 30 adds: a separate counter for his own words under the 2,970 one (Word.own marks manual adds;
  legacy words count when a finished day did not bring them in, via autoWordSet), the "من عندك: N كلمة زيادة
  على القايمة الأساسية" line on the halfway and end-of-level screens, the quiet pointer line to the bottom,
  and the blue EF SET button at the very bottom -> https://www.efset.org/ef-set-50/ (target _blank, noopener).
  Main counter stays 2,970 and never moves for his own words.
- Generation 31 rewrites the intro in plain Arabic: no "كوربس" (Oxford looked at more than two billion words of
  real speech and writing), "وتوصّلك لحد C1" instead of "التغطية", and "مش المستوى نفسه" instead of "مش الشهادة".
- Generation 32: audio loading line "لحظة، بجهّز الصوت..." under the passage button, in the word panel and on extra
  sentence cards (`.rts-loading-note`), a 12s stall guard inside play() in src/audio.ts, and a background
  prefetch (prefetchKeys, 12MB cap, skipped on saveData/2g) started 900ms after a level opens, today's clips
  first. The prefetch useEffect must stay ABOVE the `if (!level || !days.length)` early return in AppInner:
  below it the hook order changes and the app falls back to memory, which looks like the intro screen.
- Generation 33 narrows the prefetch to the half of the level he is in (days 1..ceil(n/2) or the rest), no size
  cap, cached in memory for the session, still skipped on saveData/2g. Per-half cost from the pack index:
  A1 9.0 / 16.6 MB, A2 23.1 / 30.7, B1 27.6 / 36.8, B2 37.1 / 40.3 (word clips are what spread it across packs).

- Generation 34 adds the audio switch "إيقاف تحميل الأصوات": one switch at the bottom of the intro and at the
  bottom of the level list, per browser, default off (= prefetch as before). On = no pack downloads on its own,
  clips only on tap with the loading line; `setWarmEnabled` guards `warm()`.
- Old-version pages rebuilt from held revisions (both ANYONE_WITH_LINK, delete when done):
  gen 7 light 7-day single track https://files.instinct.com/9i7pz6o0kq36-7 (file-01M9ADS42EYDF429KGHQP4X5D0),
  gen 23 four-track https://files.instinct.com/7i5bpyhrmrpj-a1-b2 (file-01M9ADST4AHHW1D91C77KH6K5J).
  Old-version video: /downloads/vid/old-versions-trim.mp4 (14.6s, 382KB, 390x844, gen 7 then gen 23).
  Old sources checked out at /downloads/old/g7 g10 g19 g20 g23 g25 (g7/g10 = 7 passages inline oxfordData,
  g20 = A1+A2 done + B1 2 days, g23 = all four tracks). Generations 1-6 and 11-18 are not held anywhere.
- QA on generation 34 live, all pass: word audio + loading line ("بيجيب الصوت..." -> "بيشتغل... دوس توقف"),
  halfway screen, half test fail (0/15, retry "جرب تاني (15 سؤال جديد)"), half test pass (15/15 -> button
  "كمّل" -> day 15 of 28 unlocked), second-half test 15 then level test 25, end-of-level screen with the
  own-words line, add word by hand (own 0->1, total unchanged), EF SET new tab. NOTE: after a passing test the
  next half opens only when he taps "كمّل" on the score card - a harness that skips that click looks like a bug.
- TODO (asked 11:02, not started): turn the every-5-days مراجعة node into a real review TEST. Today ReviewBlock
  (src/App.tsx ~line 320) renders the CONSOL consolidation passages + a known/unknown marking list only: no
  questions, no exam, no gate. The intro copy already promises "قطع كبيرة من كلمات الخمس أيام + امتحان".
  Shape wanted: 2-3 large passages built from ~75 of the block's 150 words, spread out; comprehension questions
  on the passages; general questions on the words not used in them; medium difficulty; retakeable; fresh
  questions each attempt; never gates the next days.
  Recon for that TODO: src/consolidation.ts holds CONSOL blocks {after,from,to,passages[{id,title,text}]}
  (block after 5 starts at "أسبوع في البيت"), ~4.9KB total, so the big passages already exist for every block.
  ExamBlock (src/App.tsx ~410) is the reusable word-quiz engine: buildQuiz(words,count), retake via restart()
  with a fresh quiz, score screen + wrong-word list, span 10 or 20 questions. Missing piece is comprehension
  questions on the passages, which have to be authored per passage. Plan: (1) add a `qs` array to each
  ConsolPassage (3 questions, 4 Arabic-option choices, answers checkable in code), (2) a ReviewTest component
  that shows the block's passages with their comprehension questions, then ExamBlock-style word questions on
  the ~75 words NOT used in the passages, (3) wire it into the isReview branch above ReviewBlock with its own
  retake, no gate on doneDays, (4) build, exercise at 390 and 320, publish with --generation 34.
- Generation 35 = review-test stage 1. The every-5-days node now renders ReviewTest (src/App.tsx ~323):
  the block's big passages, comprehension questions under each passage (English question, 4 English options,
  instant right/wrong + score line "جاوبت X من Y سؤال، صح منهم Z"), then ExamBlock word questions on the words
  the passages do NOT use, plus "امتحان تاني بأسئلة جديدة" which clears the answers and rebuilds both sets.
  Nothing gates the next days. CONSOL entries are now keyed by level (`level?: 'A1'`) and passages carry
  `qs?: {q, opts[4], a}[]`; App picks CONSOL.find(c => c.after === active.to && (!c.level || c.level === level)).
  DONE so far: A1 block after day 5 only - 3 new passages (a1c5p1..3, "A week at home", "A day in the city",
  "College and work") written from 91 of that block's 150 words (measured against tracks/A1.json days 1-5),
  9 comprehension questions. Block after day 10 still has the OLD 3 passages and no questions.
  LEFT: 17 blocks - A1 after 10/15/20/25, A2 after 5/10/15/20/25, B1 after 5/10/15/20, B2 after 5/10/15/20.
  Recipe per block: pull the block's words from src/newdata/tracks/<LEVEL>.json days from..to, write 2-3
  passages (~350 words total) that use ~75-90 of them, check coverage with a small script (regex tokens vs the
  block's target list), add 3 questions per passage, add the entry to CONSOL with level + from/to + ids
  <level>c<after>p1..3, build, exercise the review node at 390 and 320, publish with the current generation.
- Generation 36 = review-test stage 2: ALL FIVE A1 blocks are authored. Blocks after 5/10/15/20/25 each have
  3 passages and 9 comprehension questions (ids a1c5p1..3, a1c10p1..3, a1c15p1..3, a1c20p1..3, a1c25p1..3).
  Measured word coverage of each block's own 150 words: after 5 = 91, after 10 = 85, after 15 = 79,
  after 20 = 68 (slightly under target, worth topping up), after 25 = 77. Verified on the preview that
  "مراجعة الأيام 16 إلى 20" renders and its first question reads "Where is the mother's new office?".
  STILL LEFT: 13 blocks - A2 after 5/10/15/20/25, B1 after 5/10/15/20, B2 after 5/10/15/20.
- Generation 37 = review-test stage 3: A2 blocks after 5 and after 10 authored (ids a2c5p1..3, a2c10p1..3),
  3 passages + 9 questions each. Verified live at 390 on A2: review node reads "What did Lina's design win?",
  9 comprehension questions, score line and retake both work, word quiz draws unused words ("board").
  MEASURE COVERAGE WITH STEMS, not exact tokens: an exact-token check undercounts badly because the passages
  inflect words (disappears, depends, fails). Stemmed (token == target or startswith(target) up to +3 chars):
  A1 after 5 = 100/150, 10 = 94, 15 = 86, 20 = 77, 25 = 92; A2 after 5 = 65, after 10 = ~68. Exact-token
  numbers in the stage-2 report were 91/85/79/68/77 and understate the real coverage.
  STILL LEFT: 11 blocks - A2 after 15/20/25, B1 after 5/10/15/20, B2 after 5/10/15/20. A2 after 5 is the one
  block under ~75 and is worth a top-up sentence or two.
- Generation 38 = review-test stage 4: ALL FIVE A2 blocks authored (a2c5, a2c10, a2c15, a2c20, a2c25),
  3 passages + 9 questions each. A1 and A2 are now complete: 10 blocks, 30 passages, 90 questions.
  Stemmed coverage of each block's own words: A1 100/94/86/77/92; A2 65/68/69/64/55 (A2 25 covers 55 of 180
  because that block is 6 days = 180 words). A2 is the level that needs topping up to reach ~75.
  STILL LEFT: 8 blocks - B1 after 5/10/15/20, B2 after 5/10/15/20 (B1 23 days, B2 20 days).
- Generation 40 = review-test stage 5: ALL FOUR B1 blocks authored (b1c5, b1c10, b1c15, b1c20). 14 of the 18
  blocks are done: A1 x5, A2 x5, B1 x4 - 42 passages, 126 comprehension questions.
  Stemmed coverage: B1 74/64/64/51 of 150 (B1 20 is the weakest; B1 word lists are abstract and long).
  STILL LEFT: 4 blocks - B2 after 5/10/15/20 (B2 has 20 days). Those are the only blocks with no passages yet.
  Top-up list if time allows, lowest coverage first: B1 after 20 (51), A2 after 25 (55), B1 after 15/10 (64),
  A2 after 20 (64), A2 after 5 (65).
- Generation 42 = review-test stage 6: ALL 18 BLOCKS ARE AUTHORED. A1 x5 (after 5/10/15/20/25), A2 x5, B1 x4
  (after 5/10/15/20), B2 x4 (after 5/10/15/20) = 54 passages, 162 comprehension questions, plus the existing
  10-question meaning quiz on the words the passages do not use, and a retake that rebuilds both sets.
  Verified live: A1 block 5 at 390 (gen 35-38), A2 block 5 at 390 (gen 37), B2 block 5 at 320 (gen 42,
  "What did the council meet to debate?", retake resets, meaning quiz drew "bunch"). A1 block 20 verified
  through the halfway test in gen 36.
  STEM COVERAGE of each block's own words (stemmed): A1 100/94/86/77/92; A2 65/68/69/64/55; B1 74/64/64/51;
  B2 55/62/66/63. Only A1 clears ~75 comfortably. TOP-UP PRIORITY (lowest first): B1 after 20 (51),
  A2 after 25 (55), B2 after 5 (55), B2 after 10 (62), B2 after 20 (63), A2 after 20 / B1 after 10 / B1 after 15 (64).
  Top-up method: add one or two sentences to the passages of that block using the missing words, re-measure with
  the stemmed check, rebuild, publish.
- Walkthrough video: /downloads/vid/walkthrough.mp4 (390x844, H.264 baseline, 30s, ~400KB), frames + list in
  /downloads/vid/. Recorded with /downloads/v65.js via Page.startScreencast, encoded with ffmpeg concat.


## Vocabulary cleanup (pass started 11:28, in progress)

He asked that every passage be built only from its block's own words. Measured with
`/downloads/vocab-check.py` (prints the table below; `-v` prints the passages too), and
`/downloads/show-violations.py LEVEL AFTER` prints only the sentences that break the rule.

Standard applied: a passage's content words are (a) the block's own 150 words, (b) a published
function-word core, (c) a published ~210-word BASIC list of everyday words (go, want, read, home,
mother, street, water...). Anything else is a violation, split into NOT-YET-TAUGHT (a target of a
block he has not reached - the real flaw) and no-list (props and names). A word he met in an
earlier block is allowed on purpose: it is revision, not new vocabulary.

Status: A1 blocks 5, 10, 15, 20, 25 are clean (0 not-yet-taught, 0 no-list). A2 after 5 is nearly
clean (10 not-yet-taught words left: age, band, design, large, leg, lost, offered, park, report,
voice, plus 'stopped'). Everything from A2 after 10 onward still needs the same pass.

How to continue: for each block, run `python3 /downloads/show-violations.py LEVEL AFTER`, rewrite
only the flagged sentences with block words (patch via the helper at /tmp/patch.py: `rep(block,
old_sentence, new_sentence)` then rewrite src/consolidation.ts as JSON), fix any comprehension
question whose answer changed, re-run the check until it prints 0, then build and publish.

Current table (from /downloads/vocab-check.py):
A1 after  5 | block words 150 | in-block content tokens  118 | NOT-YET-TAUGHT words  0 [] | no-list  0 []
A2 after  5 | block words 150 | in-block content tokens   81 | NOT-YET-TAUGHT words 10 ['age', 'band', 'design', 'large', 'leg', 'lost', 'offered', 'park', 'report', 'voice'] | no-list  1 ['stopped']
B1 after  5 | block words 150 | in-block content tokens   78 | NOT-YET-TAUGHT words 10 ['difficult', 'discount', 'file', 'files', 'folk', 'main', 'recommendation', 'set', 'simply', 'strong'] | no-list  6 ['english', 'honey', 'landlord', 'rana', 'sang', 'tried']
B2 after  5 | block words 150 | in-block content tokens  121 | NOT-YET-TAUGHT words  9 ['estimate', 'impressed', 'judgement', 'original', 'recover', 'temporary', 'threat', 'tone', 'wide'] | no-list  3 ['burden', 'compromise', 'exceed']
A1 after 10 | block words 150 | in-block content tokens   99 | NOT-YET-TAUGHT words  0 [] | no-list  0 []
A2 after 10 | block words 150 | in-block content tokens   96 | NOT-YET-TAUGHT words 22 ['court', 'detail', 'loud', 'main', 'memory', 'noise', 'novel', 'please', 'rent', 'simple', 'simply', 'single', 'step', 'strict', 'strong', 'surprise', 'sweet', 'temperature', 'train', 'unless', 'victim', 'whole'] | no-list  2 ['fingerprint', 'studied']
B1 after 10 | block words 150 | in-block content tokens   81 | NOT-YET-TAUGHT words  9 ['detail', 'disciplined', 'market', 'mud', 'photograph', 'presentation', 'rarely', 'rescue', 'strong'] | no-list  5 ['cities', 'families', 'grew', 'stopped', 'studies']
B2 after 10 | block words 150 | in-block content tokens   89 | NOT-YET-TAUGHT words  6 ['owe', 'praise', 'protection', 'savings', 'species', 'tone'] | no-list 13 ['bay', 'began', 'biologist', 'families', 'fragile', 'hopeless', 'marine', 'paperwork', 'patience', 'stopped', 'stories', 'supplier', 'tap']
A1 after 15 | block words 150 | in-block content tokens   87 | NOT-YET-TAUGHT words  0 [] | no-list  0 []
A2 after 15 | block words 150 | in-block content tokens   86 | NOT-YET-TAUGHT words  9 ['beating', 'classical', 'pain', 'report', 'rest', 'simple', 'stage', 'strong', 'surprise'] | no-list  4 ['clinic', 'drove', 'fell', 'sent']
B1 after 15 | block words 150 | in-block content tokens   88 | NOT-YET-TAUGHT words  8 ['accused', 'industrial', 'investigation', 'opponent', 'private', 'shelter', 'solid', 'trial'] | no-list  6 ['became', 'charm', 'collector', 'nephew', 'patience', 'policies']
B2 after 15 | block words 150 | in-block content tokens   83 | NOT-YET-TAUGHT words  8 ['sector', 'session', 'slope', 'steep', 'submit', 'tank', 'vaccine', 'vast'] | no-list 13 ['chairman', "cousin's", 'exposure', 'generator', 'interruption', 'masks', 'ministry', 'oxygen', 'parliamentary', "patient's", 'sang', 'sunrise', 'villagers']
A1 after 20 | block words 150 | in-block content tokens   81 | NOT-YET-TAUGHT words  0 [] | no-list  0 []
A2 after 20 | block words 150 | in-block content tokens   85 | NOT-YET-TAUGHT words 12 ['age', 'ceremony', 'journal', 'main', 'punish', 'seemed', 'serious', 'simple', 'sky', 'temperature', 'truck', 'win'] | no-list  2 ['drank', 'pavement']
B1 after 20 | block words 148 | in-block content tokens   93 | NOT-YET-TAUGHT words  8 ['budget', 'household', 'match', 'pitch', 'realistic', 'region', 'volunteers', 'youth'] | no-list  1 ['carries']
B2 after 20 | block words 148 | in-block content tokens   85 | NOT-YET-TAUGHT words  0 [] | no-list  6 ['bench', 'mayor', 'sensors', 'trapped', 'unstable', 'willingness']
A1 after 25 | block words 150 | in-block content tokens   85 | NOT-YET-TAUGHT words  0 [] | no-list  0 []
A2 after 25 | block words 180 | in-block content tokens  112 | NOT-YET-TAUGHT words  7 ['band', 'bride', 'dress', 'match', 'regular', 'spend', 'strong'] | no-list 13 ['families', 'groom', 'noon', 'sang', 'stole', 'stopped', 'stories', 'studies', 'threw', 'tidies', 'understood', 'wallet', 'wore']

### Update: strict violation matching

Violation detection now uses a strict matcher (the text's word must BE the target or a regular
inflection of it, never the reverse), so 'train' no longer counts as the target 'training'. Clean
so far: A1 5/10/15/20/25, A2 10. Remaining not-yet-taught words per block:

A1 after  5 | block words 150 | in-block content tokens  118 | NOT-YET-TAUGHT words  0 [] | no-list  0 []
A2 after  5 | block words 150 | in-block content tokens   81 | NOT-YET-TAUGHT words  4 ['band', 'lost', 'offered', 'voice'] | no-list  1 ['stopped']
B1 after  5 | block words 150 | in-block content tokens   78 | NOT-YET-TAUGHT words  7 ['discount', 'file', 'files', 'folk', 'recommendation', 'set', 'simply'] | no-list  6 ['english', 'honey', 'landlord', 'rana', 'sang', 'tried']
B2 after  5 | block words 150 | in-block content tokens  121 | NOT-YET-TAUGHT words  8 ['estimate', 'impressed', 'judgement', 'original', 'recover', 'temporary', 'threat', 'tone'] | no-list  3 ['burden', 'compromise', 'exceed']
A1 after 10 | block words 150 | in-block content tokens   99 | NOT-YET-TAUGHT words  0 [] | no-list  0 []
A2 after 10 | block words 150 | in-block content tokens  105 | NOT-YET-TAUGHT words  0 [] | no-list  0 []
B1 after 10 | block words 150 | in-block content tokens   81 | NOT-YET-TAUGHT words  5 ['disciplined', 'mud', 'presentation', 'rarely', 'rescue'] | no-list  5 ['cities', 'families', 'grew', 'stopped', 'studies']
B2 after 10 | block words 150 | in-block content tokens   89 | NOT-YET-TAUGHT words  6 ['owe', 'praise', 'protection', 'savings', 'species', 'tone'] | no-list 13 ['bay', 'began', 'biologist', 'families', 'fragile', 'hopeless', 'marine', 'paperwork', 'patience', 'stopped', 'stories', 'supplier', 'tap']
A1 after 15 | block words 150 | in-block content tokens   87 | NOT-YET-TAUGHT words  0 [] | no-list  0 []
A2 after 15 | block words 150 | in-block content tokens   86 | NOT-YET-TAUGHT words  7 ['beating', 'classical', 'pain', 'rest', 'simple', 'stage', 'surprise'] | no-list  4 ['clinic', 'drove', 'fell', 'sent']
B1 after 15 | block words 150 | in-block content tokens   88 | NOT-YET-TAUGHT words  8 ['accused', 'industrial', 'investigation', 'opponent', 'private', 'shelter', 'solid', 'trial'] | no-list  6 ['became', 'charm', 'collector', 'nephew', 'patience', 'policies']
B2 after 15 | block words 150 | in-block content tokens   83 | NOT-YET-TAUGHT words  8 ['sector', 'session', 'slope', 'steep', 'submit', 'tank', 'vaccine', 'vast'] | no-list 13 ['chairman', "cousin's", 'exposure', 'generator', 'interruption', 'masks', 'ministry', 'oxygen', 'parliamentary', "patient's", 'sang', 'sunrise', 'villagers']
A1 after 20 | block words 150 | in-block content tokens   81 | NOT-YET-TAUGHT words  0 [] | no-list  0 []
A2 after 20 | block words 150 | in-block content tokens   85 | NOT-YET-TAUGHT words  9 ['ceremony', 'journal', 'punish', 'seemed', 'serious', 'simple', 'sky', 'temperature', 'truck'] | no-list  2 ['drank', 'pavement']
B1 after 20 | block words 148 | in-block content tokens   93 | NOT-YET-TAUGHT words  6 ['budget', 'household', 'pitch', 'realistic', 'volunteers', 'youth'] | no-list  1 ['carries']
B2 after 20 | block words 148 | in-block content tokens   85 | NOT-YET-TAUGHT words  0 [] | no-list  6 ['bench', 'mayor', 'sensors', 'trapped', 'unstable', 'willingness']
A1 after 25 | block words 150 | in-block content tokens   85 | NOT-YET-TAUGHT words  0 [] | no-list  0 []
A2 after 25 | block words 180 | in-block content tokens  112 | NOT-YET-TAUGHT words  2 ['band', 'bride'] | no-list 13 ['families', 'groom', 'noon', 'sang', 'stole', 'stopped', 'stories', 'studies', 'threw', 'tidies', 'understood', 'wallet', 'wore']

### Corrected measurement (this is the one to trust)

Bug fixed: the checker used to skip a word as soon as it was on the everyday-words list, before
asking whether it was also one of the block's own words, so basic block words (day, eat, give,
good, friend, family) were not counted as coverage. Block membership is now checked first. With
that fix every block clears the floor of more than 75 distinct own words: lowest are A1 after 20,
A2 after 20 and B1 after 5 at 76; highest is A2 after 26 at 106 of 180. Run
`python3 /downloads/vocab-check.py` for the table, `-m` to list each block's unused words (for
topping up), `-v` to print the passages.

Remaining work: only the vocabulary rule - 76 not-yet-taught words across 12 blocks, listed per
block in the table below. A1's five blocks and A2 after 10 are clean.

A1 after  5 | block words 150 | DISTINCT covered  94 | in-block tokens  137 | NOT-YET-TAUGHT  0 [] | no-list  0 []
A2 after  5 | block words 150 | DISTINCT covered  80 | in-block tokens   88 | NOT-YET-TAUGHT  4 ['band', 'lost', 'offered', 'voice'] | no-list  1 ['stopped']
B1 after  5 | block words 150 | DISTINCT covered  76 | in-block tokens   79 | NOT-YET-TAUGHT  7 ['discount', 'file', 'files', 'folk', 'recommendation', 'set', 'simply'] | no-list  6 ['english', 'honey', 'landlord', 'rana', 'sang', 'tried']
B2 after  5 | block words 150 | DISTINCT covered  99 | in-block tokens  122 | NOT-YET-TAUGHT  8 ['estimate', 'impressed', 'judgement', 'original', 'recover', 'temporary', 'threat', 'tone'] | no-list  3 ['burden', 'compromise', 'exceed']
A1 after 10 | block words 150 | DISTINCT covered  88 | in-block tokens  131 | NOT-YET-TAUGHT  0 [] | no-list  0 []
A2 after 10 | block words 150 | DISTINCT covered  92 | in-block tokens  112 | NOT-YET-TAUGHT  0 [] | no-list  0 []
B1 after 10 | block words 150 | DISTINCT covered  78 | in-block tokens   83 | NOT-YET-TAUGHT  5 ['disciplined', 'mud', 'presentation', 'rarely', 'rescue'] | no-list  5 ['cities', 'families', 'grew', 'stopped', 'studies']
B2 after 10 | block words 150 | DISTINCT covered  80 | in-block tokens   90 | NOT-YET-TAUGHT  6 ['owe', 'praise', 'protection', 'savings', 'species', 'tone'] | no-list 13 ['bay', 'began', 'biologist', 'families', 'fragile', 'hopeless', 'marine', 'paperwork', 'patience', 'stopped', 'stories', 'supplier', 'tap']
A1 after 15 | block words 150 | DISTINCT covered  91 | in-block tokens  131 | NOT-YET-TAUGHT  0 [] | no-list  0 []
A2 after 15 | block words 150 | DISTINCT covered  80 | in-block tokens   98 | NOT-YET-TAUGHT  7 ['beating', 'classical', 'pain', 'rest', 'simple', 'stage', 'surprise'] | no-list  4 ['clinic', 'drove', 'fell', 'sent']
B1 after 15 | block words 150 | DISTINCT covered  80 | in-block tokens   88 | NOT-YET-TAUGHT  8 ['accused', 'industrial', 'investigation', 'opponent', 'private', 'shelter', 'solid', 'trial'] | no-list  6 ['became', 'charm', 'collector', 'nephew', 'patience', 'policies']
B2 after 15 | block words 150 | DISTINCT covered  83 | in-block tokens   91 | NOT-YET-TAUGHT  8 ['sector', 'session', 'slope', 'steep', 'submit', 'tank', 'vaccine', 'vast'] | no-list 13 ['chairman', "cousin's", 'exposure', 'generator', 'interruption', 'masks', 'ministry', 'oxygen', 'parliamentary', "patient's", 'sang', 'sunrise', 'villagers']
A1 after 20 | block words 150 | DISTINCT covered  76 | in-block tokens   96 | NOT-YET-TAUGHT  0 [] | no-list  0 []
A2 after 20 | block words 150 | DISTINCT covered  76 | in-block tokens   87 | NOT-YET-TAUGHT  9 ['ceremony', 'journal', 'punish', 'seemed', 'serious', 'simple', 'sky', 'temperature', 'truck'] | no-list  2 ['drank', 'pavement']
B1 after 20 | block words 148 | DISTINCT covered  85 | in-block tokens   94 | NOT-YET-TAUGHT  6 ['budget', 'household', 'pitch', 'realistic', 'volunteers', 'youth'] | no-list  1 ['carries']
B2 after 20 | block words 148 | DISTINCT covered  80 | in-block tokens   89 | NOT-YET-TAUGHT  0 [] | no-list  6 ['bench', 'mayor', 'sensors', 'trapped', 'unstable', 'willingness']
A1 after 25 | block words 150 | DISTINCT covered  85 | in-block tokens  105 | NOT-YET-TAUGHT  0 [] | no-list  0 []
A2 after 25 | block words 180 | DISTINCT covered 106 | in-block tokens  123 | NOT-YET-TAUGHT  2 ['band', 'bride'] | no-list 13 ['families', 'groom', 'noon', 'sang', 'stole', 'stopped', 'stories', 'studies', 'threw', 'tidies', 'understood', 'wallet', 'wore']

### Pending before the next figures go out

1. Confirm on the LIVE published page (generation 48, https://files.instinct.com/2b6kfigrlqe5) that
   the A1 after-20 passage on screen is the text that was counted, using cdp.js/v91.js in
   /downloads. Numbers go out only after that check.
2. Hand-check of the counter is done: A1 after 20 = 76 by hand and 76 by script. B2 after 5 = 97-98
   by hand (broad/broader is the borderline) against 99 from the script.
3. Add one sentence to the three blocks sitting exactly on 76: A1 after 20, A2 after 20, B1 after 5.
4. Then the 76 not-yet-taught words across 12 blocks, weakest first, publishing per block.

### Tail blocks added (generation 49-50)

Two small review blocks for track tails, per his approval: A1 after day 28 (days 26-28, 90 words,
2 short passages, 4 questions, covers 49) and B1 after day 23 (days 21-23, 89 words, 2 passages,
4 questions, covers 59). buildNav now pushes a مراجعة node at the end of a track when
days.length % 5 >= 2 (key 'rt'), so A2 (1-day tail) and B2 (0) get none. Both tails are clean on
vocabulary. Also topped up the three blocks that sat exactly on 76: A1 after 20 = 83, A2 after 20
= 81, B1 after 5 = 80.

Live verification harness: /downloads/v97.js (nav labels + range + passage text + question count)
and /downloads/v99.js / v100.js (screenshot of the review card by resizing the iframe and
scrolling inside it). Screenshot evidence: /downloads/shots/a1tail-rev.png.

Remaining: 76 not-yet-taught words over 12 blocks: A2 5/15/20/26, B1 5/10/15/20, B2 5/10/15, plus
stray props in B2 after 10 and 15.

### Update at generation 51

A2 after 5 (79/150) and A2 after 26 (106/180) are now clean on vocabulary as well as coverage.
Left: 9 blocks, 64 not-yet-taught words - B1 after 5 (7: discount, file, files, folk,
recommendation, set, simply), B2 after 5 (8: estimate, impressed, judgement, original, recover,
temporary, threat, tone), B1 after 10 (5: disciplined, mud, presentation, rarely, rescue), B2
after 10 (6: owe, praise, protection, savings, species, tone, plus 12 props), A2 after 15 (7:
beating, classical, pain, rest, simple, stage, surprise), B1 after 15 (8: accused, industrial,
investigation, opponent, private, shelter, solid, trial), B2 after 15 (8: sector, session, slope,
steep, submit, tank, vaccine, vast, plus 13 props), A2 after 20 (9: ceremony, journal, punish,
seemed, serious, simple, sky, temperature, truck), B1 after 20 (6: budget, household, pitch,
realistic, volunteers, youth).

Method that works: `python3 /downloads/show-violations.py LEVEL AFTER` prints only the offending
sentences; rewrite each with a word from that block (day lists print with a one-liner over
src/newdata/tracks/LEVEL.json), fix any question whose answer moved, re-run vocab-check until it
prints 0, build and publish. Note: 'band', 'sister', 'rest', 'simple' recur across blocks; watch
for them.

Update at generation 52: B1 after 10 also clean (78/150). Left: 8 blocks, 59 not-yet-taught words - B1 5 (7), B2 5 (8), B2 10 (6), A2 15 (7), B1 15 (8), B2 15 (8), A2 20 (9), B1 20 (6).

### Update at generation 53 - vocabulary work finished, QA pass done

Generation 53, revision filerevision-01M9AJVD61QTMXBJFB0QE6JH4N, live at
https://files.instinct.com/2b6kfigrlqe5 (ANYONE_WITH_LINK). Rollback chain: 52 =
filerevision-01M9AGJ8DD00ZCG1GFPFFWF00H, 51 = 01M9AGHAS79R2712MQA9YZTRE5, 50 =
01M9AGF070FNYQFVSTP150YE4H, 49 = 01M9AGB3EJ32A5QTPTR9253PBX.

All 20 consolidation blocks are now clean: 0 not-yet-taught words, 0 stray props, 0 no-list words.
`python3 /downloads/vocab-check.py` (run from /downloads/study-page) prints:

A1 5=94/76, A2 5=79/76, B1 5=79/76, B2 5=99/76, A1 10=88/76, A2 10=92/76, B1 10=78/76,
B2 10=78/76, A1 15=91/76, A2 15=82/76, B1 15=80/76, B2 15=83/76, A1 20=83/76, A2 20=81/76,
B1 20=85/75, B2 20=80/75, A1 25=85/76, A2 25=106/91, A1 tail 28=49/46, B1 tail 23=59/45.

The earlier-block-words rule is in force: only a word from a block he has not reached yet is a
violation, so the check is "not-yet-taught", not "not in this block".

QA pass on the live build (generation 53), 390x844, Android Chrome UA, anonymous, driven through
the iframe's own CDP target. Harnesses live in /downloads: v91.js (review test), v94.js (half test
then later review), v104.js (intro toggle, own-word add, EF SET), v105.js (earlier-material carry
test, translation panel), v106.js (audio with --autoplay-policy=no-user-gesture-required),
v107.js (counter after carrying words), v108.js (level switching).

- Review test (A1 after 5): 10 comprehension questions, "Where does he live?", wrong answer
  is-wrong, right is-right, status "جاوبت 2 من 9 سؤال، صح منهم 0.", retake clears the marks.
- Half test: "جبت 15 من 15" -> "كمّل" -> "اليوم 15 من 28", then "مراجعة الأيام 16 إلى 20" with
  10 questions, first "Where is the mother's new office?".
- Earlier-material test: picker offers "من النص (يوم 15/14/13/11)" per level; A1 mid start shows
  "أول 14 يوم من A1 لسه مش محسوبة" + "(420 كلمة) مش في العدّاد" with "ضيف الـ420 كلمة لكلماتي" and
  "اختبرني فيهم (25 سؤال)". Test opens "اختبار: أول 14 يوم من A1 | 25 سؤال · النجاح 20 من 25",
  first question "boyfriend", 4 options, wrong/right/off classes correct, "السؤال اللي بعده" moves
  to "سؤال 2 من 25" (fifth).
- Counter: 0 / 2970 at start; carrying the 420 words by choice moves it to 420 / 2970 with the tag
  "A1 (14 يوم) · بالاختيار" and the card turns to "محسوبة بالاختيار ... مش مذاكرة". Own-words
  counter stays 0, i.e. the two counters are separate.
- Adding his own word: tap a plain word, "ضيفها لكلماتي" -> own counter 0 -> 1, total unchanged.
- Translation panel: plain word "loves" -> "معنى من ترجمة جوجل" -> "يحب / حب، محبة، عشق" plus
  "المعنى ده من ترجمة جوجل، مش من قاموس القطع."
- Audio: word button goes "اسمع النطق" -> "بيجيب الصوت..." with "لحظة، بجهّز الصوت..." -> "بيشتغل...
  دوس توقف" -> back to idle; passage button "اسمع القطعة" -> "بيقرا القطعة... دوس توقف". With a
  plain JS click and no autoplay allowance the clip is blocked and the fallback fires correctly:
  "التسجيل مشتغلش، شغّلت صوت التليفون بدله." So the failure path is real and handled.
- Audio on/off switch (bottom of the intro): aria-checked false -> true -> false, label flips
  between "بيحمّل الأصوات في الخلفية" and "الأصوات بتيجي وقت ما تدوس بس".
- Level switching: chip "مستوى A1", 35 nav items, "اليوم 1 من 28"; switch to B2 -> "مستوى B2",
  25 nav items, "اليوم 1 من 20"; back to A1 restores 35/28. The switch re-renders the intro, so the
  harness must click التالي before the level cards appear.
- EF SET: a.rts-efset-btn -> https://www.efset.org/ef-set-50/, target=_blank.

Known cosmetic issue, not fixed: after a failed word-audio attempt, the note "التسجيل مشتغلش،
سمعتك بصوت التليفون." stays in the meaning panel when he taps a different word, because the
message is not cleared on tap. Only visible when playback fails.

Source archive for this stage: /downloads/archive/revtest-stage7-src.zip (38 files, 561 KB, text
source plus this file; audio binaries excluded).

### Update at generation 54 - word-audio note cleared on tap

Generation 54, revision filerevision-01M9AKDBY0E873KC0QHX9A2CWX, live at
https://files.instinct.com/2b6kfigrlqe5. Rollback: generation 53 =
filerevision-01M9AJVD61QTMXBJFB0QE6JH4N, then 52 = filerevision-01M9AGJ8DD00ZCG1GFPFFWF00H.

Fix: in the passage word panel (OxCard in src/App.tsx) a failed word audio left its note
("التسجيل مشتغلش، سمعتك بصوت التليفون." / "مش قادر أشغّل نطق الكلمة...") in place when he tapped a
different word. Added a useEffect on [tapped] next to the existing setSwap one: it clears wordMsg,
sets wordState to idle, and stops any word clip still running. Nothing else changed.

Verified on the live build at 390x844, default autoplay policy so a plain JS click makes playback
fail: tapped "above", pressed its speaker, got "التسجيل مشتغلش، سمعتك بصوت التليفون." with "فوق"
and "عارفها"; tapped "shop" and the panel read "shop | اسمع النطق | متجر | ضيفها لكلماتي" with no
note and the idle label; pressing shop's speaker produced shop's own failure note; tapping "above"
again cleared it and showed "above | اسمع النطق | فوق | عارفها". Harness: /downloads/v109.js.

Source archive: /downloads/archive/revtest-stage8-src.zip.

### Update at generation 55 - "شرح استخدام القطع" button in the review node

Generation 55, revision filerevision-01M9AKSKS86BFCRDQ4AGA4D1MN, live at
https://files.instinct.com/2b6kfigrlqe5. Rollback: generation 54 =
filerevision-01M9AKDBY0E873KC0QHX9A2CWX (the word-audio note fix), then 53 =
filerevision-01M9AJVD61QTMXBJFB0QE6JH4N.

His request: a medium button "شرح استخدام القطع" above the passages in the review node that opens a
small box with four steps in his words, and hides it again on a second tap.

Built in ReviewTest (src/App.tsx): a `help` state, a `.rts-help-row` with a non-compact
(medium) FileButton, and when open a `.rts-help` box holding `.rts-help-steps` with his four lines
verbatim ("١. اسمع القطعة الأول وكلماتها مخفية." / "٢. اسمع القطعة تاني وافتح كلماتها." / "٣. لو حابب
تضيف كلمات من عندك تفيد المعنى، ضيفها." / "٤. بعد كده اختبر نفسك."). The button label stays the same
in both states, so tapping it again hides the box. It sits before "قطع كبيرة من كلمات الأيام دي" and
therefore before the first passage. Styles in src/style.css: .rts-help-row, .rts-help, .rts-help-steps
(40px min height on the button, hairline border, 14px radius, 13px steps, no horizontal overflow at
390 or 320).

Bug found while verifying this, and fixed in the same generation: tapping any word inside a review
passage threw the app back to the level picker. It was pre-existing, confirmed on the live generation
54 before this change. Cause: ReviewTest rendered OxCard without the `p0` prop (the untouched copy of
the passage), and OxCard reads `ALTS[p0.id]` as soon as a word is tapped, so the render threw. Fix:
pass `p0={p}` in the review call site and guard the lookup as `tapped && p0 && ALTS[p0.id]`. Review
passages now show meanings on tap, which they never did before.

Verified on the live generation 55 at 390x844 (harness /downloads/v110.js): button present and
closed at first; one tap opened the box with exactly the four lines above; a second tap closed it;
the box sits before the first passage in document order; no horizontal overflow at 390 (doc 390) or
320 (doc 320, box 270); tapping "apartment" in the review passage showed "apartment | اسمع النطق |
شقة"; answering a comprehension question marked is-right with the status line "جاوبت 1 من 9 سؤال،
صح منهم 1."; the day-1 word panel and the note-clearing fix from generation 54 still behave
(/downloads/v109.js). Screenshots: /downloads/shots/live55-open.png, live55-closed.png, live55-320.png.

Source archive: /downloads/archive/revtest-stage9-src.zip.

### Update at generation 56 - back button ("عودة"), per-level last day, help box trimmed

Generation 56, revision filerevision-01M9AMZCV2Y5Z3TSVF4VHNJV3P, live at
https://files.instinct.com/2b6kfigrlqe5. Rollback: generation 55 =
filerevision-01M9AKSKS86BFCRDQ4AGA4D1MN, then 54 = filerevision-01M9AKDBY0E873KC0QHX9A2CWX.

1. Back button. `BackButton` in src/App.tsx renders a small pill labelled "عودة" (with the hamza),
   styled like the day chips: 999px radius, hairline border, --rts-field fill, 13px semibold, 32px
   tall. It sits in a `.rts-backrow` at the very top of the card, right-aligned, and the row is
   `position: sticky; top: 0` so the pill stays visible while scrolling; the row background is the
   card colour, so no band shows. Inside a level it calls goBack() (setLevel(null) with a flag), on
   the level picker it returns to LevelIntro, and LevelIntro itself renders no back button.
2. Per-level last day. HostStore.setLevel now leaves `sel`/`oxDay` alone when it is called without a
   start day, so entering a level reopens the day he was on; the picker's main button reads
   "كمّل من يوم N" when that level has a saved day above 1 and "من الأول" otherwise, and it calls
   onPick(l) with no start day. The AppInner sel-sync effect now also depends on `level`, so switching
   levels reads that level's saved day instead of keeping the previous level's key.
3. The "شرح استخدام القطع" box is down to three lines: "١. اسمع القطعة الأول وكلماتها مخفية." /
   "٢. اسمع القطعة تاني وافتح كلماتها." / "٣. بعد كده اختبر نفسك." (he removed the line about
   adding his own words: that was his explanation to main, not copy for the page).

Verified on the live generation 56 at 390x844 (/downloads/v112.js, v114.js, v115.js): intro has no
back button; picker has it (56x32, 24px from the right, 26px from the top); A2 opened, day 4 picked,
back -> picker with A2 showing "كمّل من يوم 4", back again -> intro with no button, forward -> A2
button still "كمّل من يوم 4" -> landed on "اليوم 4 من 26"; A1 still opens "اليوم 1 من 28" and its
button still reads "من الأول"; no overlap between the pill and the level bar or the day grid. The
help box shows exactly the three lines and still opens and closes.

Known limit: in the anonymous test browser the File's saved storage is not available, so a page
reload always starts at the intro and the picker shows no saved day. The last day lives in the same
saved record as his progress (data.sel), so on a device where progress saves it comes back with it;
a reload restore could not be verified there. Screenshots: /downloads/shots/L1.png (picker),
L1-level.png (inside a level), L1-crop.png (pill close-up).

Source archive: /downloads/archive/revtest-stage10-src.zip.

### Update at generation 57 - pinned عودة attempt, and what the published build actually is

Generation 57, revision filerevision-01M9AP9H4FCRGEN44M7N0RXDZ7, live at
https://files.instinct.com/2b6kfigrlqe5. Rollback: generation 56 =
filerevision-01M9AMZCV2Y5Z3TSVF4VHNJV3P.

Pin attempt: `.rts-backrow` is now `position: fixed; top: 0; left/right: 0; height: 48px` with the
page colour as its background, plus a `.rts-backspace` spacer of 48px in flow after it on both the
picker and the level screen, so nothing starts under the band. On any page where the document
itself scrolls, the pill stays on screen. It does NOT pin on the Instinct File page: the app runs in
an iframe sized to its content (measured 12,341 px tall inside a 844 px viewport) and the viewer
page scrolls, so everything inside the frame scrolls away. Measured on the live page: the pill sat
at 272 px on screen at the top, -928 px after scrolling 1,200 and -3,728 after 4,000. All seven
behaviour checks from the earlier test still pass on generation 57.

What the published build is, for anyone who wants to host it: the app is served as index.html
(28.8 KB) + main.js (2.0 MB) + main.css (146 KB) + assets/ (63 mp3 audio packs, 70.8 MB, and 13 font
files, 0.6 MB), 73.8 MB in total, audio included. index.html is not a plain page: it is the Instinct
File runtime shim, which expects the Instinct host to hand it a lease and a postMessage channel, and
the app's saved progress goes through that channel. Copied as a folder and served by a plain static
server it does not boot (blank page; the style/host handshake fails). A patched copy (host set to
its own origin, no lease, script loaded directly, CSS urls rewritten relative) did render once but
not reliably, and progress saving would need a storage adapter on top of browser storage. Do not
hand out a standalone copy without building and testing that adapter.

## Standalone build (Dec 8, after generation 57)

Built and verified from the live generation 57. Two artifacts:

- `/downloads/standalone2/` : `index.html` (2,146,593 bytes: main.css inline in a `<style>`, then a shim
  `<script>` setting `window.configuration` and `window.instinctFile`, then `main.js` inline as a module)
  plus `assets/` (63 mp3 packs, 13 fonts, 76 files). 71 MB. Zipped to `/downloads/mozakerty-standalone.zip`
  (69,436,982 bytes, 79 entries) with an Arabic `README.txt` of hosting steps.
- `/downloads/standalone-single/index.html` : 97,763,777 bytes, audio and fonts inlined as data URLs,
  opens straight from disk with recorded audio working.

Shim contract that matters: `request('local.read', {key})` must resolve `{status:'memory'|'saved', value}`.
Returning any other status leaves the app's `hydrated` flag false and nothing is ever written (that was the
first bug: progress looked saved and vanished on reload). `local.write` resolves `{status:'saved'}`.

Deliberately not copied from the runtime shim: the style that forces `html,body,#root` to
`position:static;height:auto;overflow:visible`. That override is why the عودة pill cannot pin on the Instinct
page; without it the app's own `#root` scroller runs and the fixed bar stays put (measured: bar [0,0,390,48]
and pill [8,322,56,32] at scroll 0/900/2400 on the grid and 0/1400/3200 on a review).

Parity vs the live page: 16/16 groups identical (intro, picker labels, grid, day words+audio, review, help
box, comprehension marking, retake, carry block, counters, audio toggle, EF SET, pill text, last-day memory).
Audio verified by patching `HTMLMediaElement.prototype.play` and reading the resolved promise.

Harnesses: `/downloads/v124.js` (parity fingerprint, `mode` live|direct), `/downloads/v125.js` (pin + fonts +
audio), `/downloads/v128.js` (EF SET, audio, progress persistence across reload), `/downloads/v129.js`
(pull a missing asset by exact CDN path). `cdp.js` now launches with
`--autoplay-policy=no-user-gesture-required`, so synthetic clicks can prove playback.

Open: delivery. Zip 69.4 MB and single file 97.8 MB both exceed the 20 MB attachment cap, so neither can be
handed to the parent directly. Options put to the parent: public file-host link (user's call), GitHub Pages
on his account, or re-encode audio so one file fits under 20 MB.

## Generation 58 (Dec 8): help button on day pages

Source change in `src/App.tsx`: a `dayHelp` state in AppInner (added next to `mine`, above the early
`LevelPicker` return so the hook order stays legal) and, in the day branch right after `{day.note}`, the same
`.rts-help-row` button plus the same three-line `.rts-help` box the review block uses. Review pages untouched.
Placement is in the flow above the first passage: about 40 px, nothing fixed-position, so the pinned pill and
the Netlify badge are unaffected.

There is no local build toolchain in `/downloads/study-page` (no package.json, no node_modules), so the bundle
for the standalone was patched by hand in `/downloads/site/main.js` at the compiled `day.note` paragraph, using
`import_jsx_runtime27` and `ne2` (FileButton), then re-inlined into `/downloads/standalone2/index.html`. The
canonical build comes from the File: build with `tools file build`, exercise the preview, then `tools file publish`.

Published: generation 58, revision `filerevision-01M9ARX3G8NV9AWXJK121NTYQG`, rollback 57
`filerevision-01M9AP9H4FCRGEN44M7N0RXDZ7`, link https://files.instinct.com/2b6kfigrlqe5 (ANYONE_WITH_LINK).

Standalone zip rebuilt and delivered to main in five 13.9 MB parts: 69,437,160 bytes, sha256
56bb3f2ff368976ddac10c874d5acada147768537e9ad2003665a831db526f57. `/downloads/standalone-single/index.html`
(97.8 MB) was NOT rebuilt with this change, so it is now one generation behind.

Next: full four-level check against the live Netlify deploy once main confirms it is live. Cover per level: a
day page (passage count, highlighted targets, passage audio, word audio), a review block (three passages, the
big-passage header, comprehension questions and marking, retake), the help button and box on day and review
pages, counters, audio toggle, EF SET link, عودة pill on a day page and a review page while scrolling, and
last-day memory across a reload.

## Live deploy verified (Dec 8, deploy 6b17f3592780853b35442f4d)

Hosted at https://mozakerty-ahmed.netlify.app/ from the rebuilt zip (sha256 56bb3f2f...). Full four-level
sweep with `/downloads/v142.js <url> <levelIndex> <tag>`: PASS on A1, A2, B1, B2. 97 day pages and 20 review
blocks opened one by one; every day page has 3 passages, at least 27 highlighted day words, and the help button
plus three-line box; every review block has 3 passages, the "قطع كبيرة من كلمات الأيام دي" header, 10 questions,
retake, and the help button. Passage audio, word audio, marking, retake clearing, pill pinning on day and review
pages, and last-day memory across reload all verified per level. Wrong-answer marking proved separately with
`/downloads/v143.js` (deliberately wrong clicks get is-wrong, the correct option is-right).

Expected, not defects: the "مراجعة ختامية" tile is locked with the "مراجعة الشهر لسه" callout until every day of
that level is marked done; the free Netlify badge floats bottom right over the last line of long paragraphs.

Harness gotchas that produced false failures until fixed: the first tap on اسمع القطعة needs up to ~10 s for the
pack download (poll for a resolved play, do not assume 2.5 s is enough), and the reload memory test must compare
against the screen that was last open, which is the review page, not day 1.

## 2026-12-08 (later): two counter controls, and the move to GitHub Pages

Two things he asked for on WhatsApp, both shipped in generation 59:

- حذف كلمات مستوى: a small button above the counter on the level page. It lists only the levels that actually carry
  counted words, then confirms with the exact cascade ("هتحذف كلمات A1 وA2 وB1 وB2 من العدّاد.") and a احذف / إلغاء
  pair. Deleting clears the carry flag for that level and every level after it in A1 → A2 → B1 → B2 order; his own
  words, studied days and day marks are untouched, and the add / test / بعدين message comes back so he can add or
  test it again later.
- بعدين: a third choice in the add-previous-words message. It stores carryLater on that level, hides the message, and
  shows "الكلمات الي فاتت" in the same place above the counter; tapping that reopens the same three choices. carryLater
  is saved with the level, so it survives a reload.

Verified with `/downloads/v148.js` (per-level sweep plus the two controls) on all four levels: A1 28 day pages / 6
review blocks, A2 26/5, B1 23/5, B2 20/4 (97 and 20 in total), all PASS, with the cascade text confirmed per level:
A1 clears all four, A2 clears A2/B1/B2, B1 clears B1/B2, B2 clears only B2. The standalone was tested at 390 and 320,
then the published page anonymously.

Hosting: the Netlify deploy `6b17f3592780853b35442f4d` was live and verified; he then chose GitHub Pages, and the
site now lives at https://ahmedamr4264847.github.io/mozakerty/ from the repo `Ahmedamr4264847/mozakerty` (public,
index.html at the root next to assets/, `.nojekyll`, Pages on main / (root), one commit). Verified there: index 200,
a Range request on an mp3 returns 206, the day 15 page shows 3 passages and 30 words, passage audio plays, both new
controls work end to end, عودة stays pinned, no badge or watermark anywhere.

Next, unfinished: Firebase. He wants a sign-in step after التالي on the intro page (nothing on the intro itself),
Google sign-in, progress saved per account in Firestore so it follows him between phone and computer, a بعدين button
on that step hidden by default and shown only if sign-in fails, if he closes the popup, or after 15 seconds, existing
local progress merged with the account rather than overwritten, and ahmedamr4264847.github.io added to the authorized
domains. Blocked on access: the cloud browser has no Google session for ahmedamrhassan38@gmail.com and the vault has
no Google credential, so the Firebase project does not exist yet. Two routes are with him: (A) he creates the project,
enables Google sign-in, adds the authorized domain, creates the Firestore database and sends the public
firebaseConfig object, then we write the code and he pastes the rules; (B) he saves his Google password in the vault
and approves the device prompt so the console can be driven directly. Route A needs no secret at all. Do not reset his
Google password: recovery is not a sign-in method.

Rebuild instructions are in README.md at the repo root.
