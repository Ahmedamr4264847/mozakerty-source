# Oxford study page - content handoff (level tracks)

State: PUBLISHED generation 21 (revision filerevision-01M9A588948RZ3QS00R4NAS1R4) at
https://files.instinct.com/2b6kfigrlqe5 . It carries the intro screen, the level chooser, the 20-question
placement test, and complete A1 and A2 tracks. Rollback target: generation 20.

## Tracks
- A1: COMPLETE. 28 days, 840 words, 30 words/day, 3 passages/day. The A1 band has 896 words; the 56
  left over are articles, prepositions, pronouns and auxiliaries (a, the, of, to, in, he, she...) that do
  not work as standalone cards. The track declares "plannedDays": 28 and gen-all.js uses it, so
  ready = built >= plannedDays. gen-all.js also reports `words` as the taught count once a track is ready.
- A2: COMPLETE. 26 days, 780 words. The 8 left in the band: b, worry, worse, worst, wow, yet, yours, zero.
- B1: 23 days, 690 words. Built: 2 days (60 words, from the earlier B1-first order; not selectable).
- B2: 20 days, 598 words. Built: 0.
A track becomes selectable only when built == days (gen-all.js sets ready from that).

## Word bands
src/newdata/bands.json - A1/A2/B1/B2 word lists parsed from the Oxford 3000/5000 CEFR PDFs.
Rule: a day's 30 targets must all come from that level's own band, with no repeats across the track.

## Files
- tracks/<LEVEL>.json - the content as data: days -> passages -> targets {w, ar, alt{w,ar,s}}.
  `alt` is the "recognised it differently" alternate: another way to say the word, plus a rewrite
  of the sentence that still contains the word.
- bands.json, gloss_full.json (bulk Arabic gloss lookup), lvl_clean.json, consol.json (5-day review).
- gen-all.js - reads tracks/*.json, writes src/tracks.ts (level meta + day content) and src/alts.ts,
  sets `ready` from built >= days (or >= the track's own "plannedDays").
- validate.js - loops A1,A2,B1,B2: band membership, no repeats, Arabic present, alternate present,
  alternate sentence contains the word. Exits non-zero on errors.
- audio2.js - records mp3s for every target word and every passage title, sequentially with a gap,
  retries failures individually, prints the final failure count. Writes src/audioMap.ts.
- build.js - bundles to the published page.

## Pipeline to add a day
1. Append a day to tracks/<LEVEL>.json (n, label, note, passages[3]).
2. node src/newdata/validate.js   (must print errors 0)
3. node src/newdata/gen-all.js    (rebuilds tracks.ts + alts.ts, sets ready)
4. node src/newdata/audio2.js     (only new clips get recorded; 0 failures expected)
5. tools file build, then verify the preview at 390 and 320 px (never run src/newdata/build.js - it is the
   old 14-day generator and overwrites tracks.ts and alts.ts).

## Build size limit (important)
The Hosted File build refuses a source tree over 2000 files or 100 MiB. Audio is one mp3 per word plus one
per passage: A1+A2 is already 1848 files. B1 (690 words + 69 passages) would take it to ~2600, so before B1
ships the audio must be packed: concatenate the mp3s into ~20 binary pack files plus a JSON index
(key -> pack, offset, length), fetch a pack on first use and slice it into a Blob. Only target words need
clips; alternate words are text-only (audio2.js was fixed to stop recording them).

## Writing rules learned
- A1 passages: 5-8 words per sentence, present simple, one idea per sentence.
- Every target appears in its passage text; the alternate sentence is a rewrite that keeps the target.
- Do not borrow words from another level's band to fill a day.
