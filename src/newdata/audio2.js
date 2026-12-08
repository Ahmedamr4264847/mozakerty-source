// Records the voice for every target word and every passage, then packs the
// clips into src/audio/packs + src/audioPacks.ts.
//
// Clips are cached outside the project (/downloads/audio-cache) so the Hosted
// File build never sees them: it refuses a source tree over 2000 files.
// Only target words get clips; the alternate words are shown as text.
//
// Google Translate throttles parallel requests and answers with junk, so this
// records one at a time with a small gap, retries each failure on its own, and
// prints the final count.

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const dir = __dirname;
const proj = path.resolve(dir, '..', '..');
const cache = '/downloads/audio-cache';
const wordsDir = path.join(cache, 'words');
const passDir = path.join(cache, 'passages');
fs.mkdirSync(wordsDir, { recursive: true });
fs.mkdirSync(passDir, { recursive: true });

const read = (p) => JSON.parse(fs.readFileSync(path.join(dir, p), 'utf8'));
const tracks = ['A1', 'A2', 'B1', 'B2', 'B2B']
    .map((l) => (fs.existsSync(path.join(dir, 'tracks', l + '.json')) ? read('tracks/' + l + '.json') : null))
    .filter(Boolean);

const words = new Set();
const passages = [];
for (const t of tracks) for (const d of t.days) for (const p of d.passages) {
    passages.push({ id: p.id, text: p.text });
    for (const x of p.targets) words.add(x.w.toLowerCase());
}
const wordList = [...words].sort();
const sanitize = (w) => w.replace(/[^a-z0-9]+/g, '_');
const UA = { 'User-Agent': 'Mozilla/5.0 (Linux; Android 13) Chrome/120 Mobile' };

async function tts(text, out) {
    const u = 'https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=en&ttsspeed=0.9&q=' + encodeURIComponent(text);
    const r = await fetch(u, { headers: UA });
    if (!r.ok) throw new Error(r.status + ' ' + text.slice(0, 30));
    const b = Buffer.from(await r.arrayBuffer());
    if (b.length < 400) throw new Error('short ' + text.slice(0, 30));
    fs.writeFileSync(out, b);
}
function chunks(text, max = 170) {
    const parts = text.match(/[^.,;:!?]+[.,;:!?]*\s*/g) || [text];
    const out = [];
    let cur = '';
    for (const p of parts) { if ((cur + p).length > max && cur) { out.push(cur.trim()); cur = p; } else cur += p; }
    if (cur.trim()) out.push(cur.trim());
    return out;
}
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
    const t0 = Date.now();
    const todo = wordList.filter((w) => !fs.existsSync(path.join(wordsDir, sanitize(w) + '.mp3')));
    console.log('track words', wordList.length, 'to record', todo.length, 'passages', passages.length);

    let errs = [];
    for (const w of todo) {
        try { await tts(w, path.join(wordsDir, sanitize(w) + '.mp3')); } catch (e) { errs.push(w); }
        await wait(120);
    }
    for (let pass = 0; pass < 3 && errs.length; pass++) {
        const again = [];
        for (const w of errs) {
            try { await tts(w, path.join(wordsDir, sanitize(w) + '.mp3')); } catch (e) { again.push(w); }
            await wait(200);
        }
        errs = again;
    }
    const missing = wordList.filter((w) => !fs.existsSync(path.join(wordsDir, sanitize(w) + '.mp3')));
    console.log('word clips', wordList.length, 'failed after retries', missing.length, missing.slice(0, 6));

    const tmp = '/tmp/tts2';
    fs.rmSync(tmp, { recursive: true, force: true });
    fs.mkdirSync(tmp, { recursive: true });
    const pFail = [];
    for (const p of passages) {
        const out = path.join(passDir, p.id + '.mp3');
        if (fs.existsSync(out) && fs.statSync(out).size > 400) continue;
        try {
            const files = [];
            const cs = chunks(p.text);
            for (let i = 0; i < cs.length; i++) {
                const f = path.join(tmp, p.id + '_' + i + '.mp3');
                await tts(cs[i], f);
                files.push(f);
                await wait(120);
            }
            const list = path.join(tmp, p.id + '.txt');
            fs.writeFileSync(list, files.map((f) => "file '" + f + "'").join('\n'));
            execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', out]);
        } catch (e) {
            pFail.push(p.id);
        }
    }
    console.log('passages', passages.length, 'failed', pFail.length, pFail.slice(0, 6));

    // Extra words (function words, numbers, comparatives) are played as their example
    // sentence: the word alone teaches nothing for "the" or "of".
    const extras = fs.existsSync(path.join(dir, 'extras.json'))
        ? JSON.parse(fs.readFileSync(path.join(dir, 'extras.json'), 'utf8'))
        : {};
    const xFail = [];
    for (const lv of Object.keys(extras)) {
        for (const x of extras[lv]) {
            const out = path.join(passDir, 'x_' + lv + '_' + sanitize(x.w) + '.mp3');
            if (fs.existsSync(out) && fs.statSync(out).size > 400) continue;
            try {
                const files = [];
                const cs = chunks(x.ex);
                for (let i = 0; i < cs.length; i++) {
                    const f = path.join(tmp, 'x_' + lv + '_' + sanitize(x.w) + '_' + i + '.mp3');
                    await tts(cs[i], f);
                    files.push(f);
                    await wait(120);
                }
                const list = path.join(tmp, 'x_' + lv + '_' + sanitize(x.w) + '.txt');
                fs.writeFileSync(list, files.map((f) => "file '" + f + "'").join('\n'));
                execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', out]);
            } catch (e) {
                xFail.push(lv + ':' + x.w);
            }
        }
    }
    console.log('extra sentences', Object.values(extras).reduce((n, a) => n + a.length, 0), 'failed', xFail.length, xFail.slice(0, 6));

    execFileSync('node', [path.join(dir, 'pack.js')], { stdio: 'inherit' });
    console.log('audio done in', ((Date.now() - t0) / 1000).toFixed(1), 's');
})();
