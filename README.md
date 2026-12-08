# mozakerty — source of the Oxford-words study page

The app that runs at https://ahmedamr4264847.github.io/mozakerty/ .
The built site (what GitHub Pages serves) lives in its own repo:
https://github.com/Ahmedamr4264847/mozakerty

## What is in here

- `src/App.tsx` — the whole app: levels, days, passages, word taps, the counter, review blocks, the carry ("الكلمات الي فاتت" / "حذف كلمات مستوى") controls.
- `src/style.css` — all styling.
- `src/*.ts`, `src/*.json` — the data: `oxfordData.ts`, `tracks.ts`, `consolidation.ts`, `alts.ts`, `audioPacks.ts`, `audio.ts`, `speech.ts`.
- `src/newdata/` — the generators that produced that data and the audio packs (`pack.js`, `gen-all.js`, `build.js`, `validate.js`).
- `src/audio/packs/` — empty on purpose, see Audio below.
- `NEXT.md` — the running notes: what was built, what was checked, what was decided and why. Read this first.
- `preview/` — the preview images used on the hosted File page.
- `scripts/` — restore-audio, the standalone assembler, the runtime shim, the audio manifest.
- `standalone/README.txt` — the Arabic instructions that ship inside the zip.

## Audio

The 63 audio packs are 68 MB and are **not** stored here. They are byte-identical to files in the
site repo's `assets/`, so this repo points at them instead of duplicating them:

```bash
git clone https://github.com/Ahmedamr4264847/mozakerty ../mozakerty
./scripts/restore-audio.sh ../mozakerty      # copies 63 packs into src/audio/packs, checks sha256
```

`scripts/audio-manifest.json` holds the pack name → sha256 → asset name mapping.

## Rebuilding

1. **The app bundle.** `src/main.tsx` is a React/TSX entry that imports `FileRouter` from the
   `@instinct/files` runtime and `./style.css`. There is no `package.json` here: the bundle is
   produced by the Instinct hosted-File build service, which compiles the TSX, inlines the CSS and
   hashes the assets. Its output is a directory containing `index.html`, `main.js`, `main.css` and
   `assets/`. `@instinct/files` is not a public package, so to build this app outside Instinct you
   have to either keep using that build service or replace `FileRouter`/`FileCard`/`FileButton`
   with plain React equivalents (they are thin wrappers: a card, a button, a router).
2. **The standalone.** Assemble the single-file site from a build directory:

   ```bash
   python3 scripts/make-standalone.py --site <build-dir> --out <out-dir> --readme standalone/README.txt
   ```

   That inlines `main.css` in `<style>`, inlines `main.js` in `<script type="module">`, puts the
   runtime shim (`scripts/shim.js`) in a plain `<script>` before it, and copies `assets/` next to
   the page as relative files. Verified: run on the generation 59 build it reproduces the published
   standalone byte for byte (`index.html` 2,160,737 bytes, identical `assets/`).
3. **The zip and the deploy.** `zip index.html README.txt assets`, which is exactly what the site
   repo contains. GitHub Pages serves that repo from `main` / `(root)` with `.nojekyll` present so
   nothing is run through Jekyll.

## Things worth knowing before changing it

- No regex lookbehind anywhere: mobile Chrome kills the page on it.
- The hosted File page runs the app in an iframe with `media-src 'self' blob:`, so audio must be
  bundled and played from a fetched blob URL, which is what `src/audio.ts` does.
- Every count on the page is computed from the data, never typed in. The counter's denominator is
  the page total (2,970).
- React hooks in `AppInner` must stay above the early `return <LevelPicker …>`, or the page looks
  like it lost his progress.
- `position: fixed` only pins inside the standalone build; the hosted File page sizes the frame to
  its content, so the back pill is pinned by layout instead.
