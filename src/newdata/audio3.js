// Records the clips the Oxford completion added (the 13 new words and the 20 new
// passages), then repacks every clip into packs in curriculum order. Same voice,
// same request and same packing rules as audio2.js + pack.js; the clip files come
// from /downloads/audio-cache, which is filled from the shipped packs first so no
// existing recording is made again.
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const dir = __dirname;
const proj = path.resolve(dir, '..', '..');
const cache = process.env.AUDIO_CACHE || '/downloads/audio-cache';
const wordsDir = path.join(cache, 'words');
const passDir = path.join(cache, 'passages');
const outDir = path.join(proj, 'src', 'audio', 'packs');
const MAX_PACK = 1200000;

const src = fs.readFileSync(path.join(proj, 'src', 'tracks.ts'), 'utf8');
const HEAD = 'export const TRACKS: Record<Level, OxDay[]> = ';
const a = src.indexOf(HEAD) + HEAD.length;
const b = src.indexOf('export const TEST_Q');
const TRACKS = JSON.parse(src.slice(a, b).trim().replace(/;$/, ''));

const passages = [];
const words = new Set();
for (const lvl of ['A1', 'A2', 'B1', 'B2']) {
    for (const d of TRACKS[lvl]) for (const p of d.passages) {
        passages.push({ id: p.id, text: p.text });
        for (const t of p.targets) words.add(t.toLowerCase());
    }
}
const spSrc = fs.readFileSync(path.join(proj, 'src', 'spaced.ts'), 'utf8');
const SP_HEAD = 'export const SPACED: Record<Level, Record<string, OxPassage>> = ';
const SPACED = JSON.parse(spSrc.slice(spSrc.indexOf(SP_HEAD) + SP_HEAD.length).trim().replace(/;$/, ''));
for (const lvl of Object.keys(SPACED)) for (const n of Object.keys(SPACED[lvl])) {
    const p = SPACED[lvl][n];
    passages.push({ id: p.id, text: p.text });
    for (const t of p.targets) words.add(t.toLowerCase());
}

const sanitize = (w) => w.replace(/[^a-z0-9]+/g, '_');
const UA = { 'User-Agent': 'Mozilla/5.0 (Linux; Android 13) Chrome/120 Mobile' };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function tts(text, out) {
    const u = 'https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=en&ttsspeed=0.9&q=' + encodeURIComponent(text);
    const r = await fetch(u, { headers: UA });
    if (!r.ok) throw new Error(r.status + ' ' + text.slice(0, 30));
    const buf = Buffer.from(await r.arrayBuffer());
    if (buf.length < 400) throw new Error('short ' + text.slice(0, 30));
    fs.writeFileSync(out, buf);
}
function chunks(text, max = 170) {
    const parts = text.match(/[^.,;:!?]+[.,;:!?]*\s*/g) || [text];
    const out = []; let cur = '';
    for (const p of parts) { if ((cur + p).length > max && cur) { out.push(cur.trim()); cur = p; } else cur += p; }
    if (cur.trim()) out.push(cur.trim());
    return out;
}

(async () => {
    const wordList = [...words].sort();
    const todo = wordList.filter((w) => !fs.existsSync(path.join(wordsDir, sanitize(w) + '.mp3')));
    console.log('words', wordList.length, 'to record', todo.length, todo.join(', '));
    const wFail = [];
    for (const w of todo) {
        try { await tts(w, path.join(wordsDir, sanitize(w) + '.mp3')); } catch (e) { wFail.push(w); }
        await wait(150);
    }
    const pTodo = passages.filter((p) => {
        const f = path.join(passDir, p.id + '.mp3');
        return !(fs.existsSync(f) && fs.statSync(f).size > 400);
    });
    console.log('passages', passages.length, 'to record', pTodo.length);
    const tmp = '/tmp/tts3';
    fs.rmSync(tmp, { recursive: true, force: true });
    fs.mkdirSync(tmp, { recursive: true });
    const pFail = [];
    for (const p of pTodo) {
        try {
            const files = [];
            const cs = chunks(p.text);
            for (let i = 0; i < cs.length; i++) {
                const f = path.join(tmp, p.id + '_' + i + '.mp3');
                await tts(cs[i], f); files.push(f); await wait(150);
            }
            const list = path.join(tmp, p.id + '.txt');
            fs.writeFileSync(list, files.map((f) => "file '" + f + "'").join('\n'));
            execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', path.join(passDir, p.id + '.mp3')]);
        } catch (e) { pFail.push(p.id + ':' + e.message); }
    }
    console.log('word failures', wFail.length, wFail.slice(0, 5), 'passage failures', pFail.length, pFail.slice(0, 3));

    // --- pack, in curriculum order (same rule as pack.js) ---
    const fileFor = new Map();
    for (const p of passages) fileFor.set('p:' + p.id, path.join(passDir, p.id + '.mp3'));
    for (const w of words) fileFor.set('w:' + w, path.join(wordsDir, sanitize(w) + '.mp3'));
    const order = []; const seen = new Set();
    const push = (k) => { if (!seen.has(k)) { seen.add(k); order.push(k); } };
    for (const p of passages) {
        push('p:' + p.id);
        const t = p.text.toLowerCase();
        const day = [];
        for (const w of words) if (!seen.has('w:' + w) && t.includes(w)) day.push(w);
        day.sort();
        for (const w of day) push('w:' + w);
    }
    for (const w of [...words].sort()) push('w:' + w);

    fs.rmSync(outDir, { recursive: true, force: true });
    fs.mkdirSync(outDir, { recursive: true });
    const index = {}; const packs = []; let buf = []; let size = 0; let offset = 0;
    const flush = () => {
        if (!buf.length) return;
        const name = 'p' + String(packs.length).padStart(2, '0') + '.mp3';
        fs.writeFileSync(path.join(outDir, name), Buffer.concat(buf));
        packs.push(name); buf = []; size = 0; offset = 0;
    };
    const missing = [];
    for (const key of order) {
        const f = fileFor.get(key);
        if (!f || !fs.existsSync(f)) { missing.push(key); continue; }
        const bb = fs.readFileSync(f);
        if (!bb.length) { missing.push(key); continue; }
        if (size + bb.length > MAX_PACK) flush();
        index[key] = [packs.length, offset, bb.length];
        buf.push(bb); size += bb.length; offset += bb.length;
    }
    flush();

    const imps = packs.map((n, i) => `import p${i} from './audio/packs/${n}';`);
    const wordKeys = order.filter((k) => k.startsWith('w:')).map((k) => [k.slice(2), k]);
    const passKeys = order.filter((k) => k.startsWith('p:')).map((k) => [k.slice(2), k]);
    fs.writeFileSync(path.join(proj, 'src', 'audioPacks.ts'), `// Generated by src/newdata/audio3.js - do not edit by hand.
// Every clip is packed into a few container files; the app fetches one pack on
// first use and slices the clip out of it. See src/audio.ts.
${imps.join('\n')}

export const PACKS: string[] = [${packs.map((_, i) => 'p' + i).join(', ')}];

// key -> [pack index, byte offset, byte length]
export const INDEX: Record<string, [number, number, number]> = {
${order.filter((k) => index[k]).map((k) => `    ${JSON.stringify(k)}: [${index[k].join(', ')}],`).join('\n')}
};

export const WORD_AUDIO: Record<string, string> = {
${wordKeys.filter(([, k]) => index[k]).map(([w, k]) => `    ${JSON.stringify(w)}: ${JSON.stringify(k)},`).join('\n')}
};

export const PASSAGE_AUDIO: Record<string, string> = {
${passKeys.filter(([, k]) => index[k]).map(([p, k]) => `    ${JSON.stringify(p)}: ${JSON.stringify(k)},`).join('\n')}
};

// The extra section is empty now, so nothing is played as a bare extra sentence.
export const EXTRA_AUDIO: Record<string, string> = {
};
`);
    fs.writeFileSync(path.join(dir, 'audioIndex.json'), JSON.stringify({ packs, index }, null, 0));
    const bytes = Object.values(index).reduce((n, e) => n + e[2], 0);
    console.log('packs', packs.length, 'clips', Object.keys(index).length, 'MB', (bytes / 1048576).toFixed(1), 'missing', missing.length, missing.slice(0, 5));
})();
