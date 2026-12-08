const fs = require('fs'), path = require('path');
const { execFileSync } = require('child_process');
const dir = __dirname;
const read = f => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
const days = [1,2,3,4].map(i => read(`part${i}.json`).days).flat().sort((a,b)=>a.n-b.n);
const consol = read('consol.json').consol;
const wordsDir = path.join(dir,'..','audio','words');
const passDir = path.join(dir,'..','audio','passages');
fs.mkdirSync(wordsDir,{recursive:true}); fs.mkdirSync(passDir,{recursive:true});

const words = new Set();
for (const d of days) for (const p of d.passages) for (const t of p.targets) { words.add(t.w.toLowerCase()); if (t.alt?.w) words.add(t.alt.w.toLowerCase()); }
const wordList = [...words].sort();
const passages = [];
for (const d of days) for (const p of d.passages) passages.push({ id: p.id, text: p.text });
for (const b of consol) for (const p of b.passages) passages.push({ id: p.id, text: p.text });

const sanitize = w => w.replace(/[^a-z0-9]+/g,'_');
const UA = { 'User-Agent': 'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 Chrome/120 Mobile Safari/537.36' };
async function tts(text, out) {
  const url = 'https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=en&ttsspeed=0.9&q=' + encodeURIComponent(text);
  const r = await fetch(url, { headers: UA });
  if (!r.ok) throw new Error(r.status + ' for ' + text.slice(0,40));
  const b = Buffer.from(await r.arrayBuffer());
  if (b.length < 400) throw new Error('short ' + text.slice(0,40));
  fs.writeFileSync(out, b);
}
async function pool(items, n, fn) {
  let i = 0, done = 0; const errs = [];
  const workers = Array.from({length:n}, async () => {
    while (i < items.length) {
      const k = i++;
      try { await fn(items[k]); } catch (e) { errs.push(String(e.message||e)); }
      done++; if (done % 50 === 0) console.log('  ', done, '/', items.length);
    }
  });
  await Promise.all(workers);
  return errs;
}
function chunks(text, max = 170) {
  const parts = text.match(/[^.,;:!?]+[.,;:!?]*\s*/g) || [text];
  const out = []; let cur = '';
  for (const p of parts) {
    if ((cur + p).length > max && cur) { out.push(cur.trim()); cur = p; } else cur += p;
  }
  if (cur.trim()) out.push(cur.trim());
  return out.flatMap(c => c.length <= max ? [c] : c.split(/\s+/).reduce((acc, w) => { if (acc.length && (acc[acc.length-1] + ' ' + w).length <= max) acc[acc.length-1] += ' ' + w; else acc.push(w); return acc; }, []));
}
(async () => {
  const t0 = Date.now();
  const todo = wordList.filter(w => !fs.existsSync(path.join(wordsDir, sanitize(w) + '.mp3')));
  console.log('words total', wordList.length, 'to record', todo.length);
  let errs = await pool(todo, 6, w => tts(w, path.join(wordsDir, sanitize(w) + '.mp3')));
  console.log('word errors', errs.length, errs.slice(0,5));
  const tmp = '/tmp/ttschunks'; fs.rmSync(tmp,{recursive:true,force:true}); fs.mkdirSync(tmp,{recursive:true});
  const pErrs = [];
  for (const p of passages) {
    const cs = chunks(p.text);
    const files = [];
    for (let i = 0; i < cs.length; i++) {
      const f = path.join(tmp, p.id + '_' + i + '.mp3');
      await tts(cs[i], f); files.push(f);
    }
    const list = path.join(tmp, p.id + '.txt');
    fs.writeFileSync(list, files.map(f => "file '" + f + "'").join('\n'));
    execFileSync('ffmpeg', ['-y','-loglevel','error','-f','concat','-safe','0','-i',list,'-c','copy', path.join(passDir, p.id + '.mp3')]);
  }
  console.log('passages done', passages.length, 'secs', ((Date.now()-t0)/1000).toFixed(1));

  // audioMap.ts
  const wImports = wordList.map((w,i) => `import w${i} from './audio/words/${sanitize(w)}.mp3';`);
  const pImports = passages.map((p,i) => `import p${i} from './audio/passages/${p.id}.mp3';`);
  const body = `// Audio generated from Google Translate speech for every word and passage on the page,
// so the buttons play a real recorded voice instead of depending on the phone.
${wImports.join('\n')}
${pImports.join('\n')}

export const WORD_AUDIO: Record<string, string> = {
${wordList.map((w,i)=>`    ${JSON.stringify(w)}: w${i},`).join('\n')}
};

export const PASSAGE_AUDIO: Record<string, string> = {
${passages.map((p,i)=>`    ${JSON.stringify(p.id)}: p${i},`).join('\n')}
};
`;
  fs.writeFileSync(path.join(dir,'..','audioMap.ts'), body);
  const total = wordList.length + passages.length;
  console.log('audioMap written: words', wordList.length, 'passages', passages.length, 'clips', total);
  const bytes = [...wordList.map(w=>path.join(wordsDir,sanitize(w)+'.mp3')), ...passages.map(p=>path.join(passDir,p.id+'.mp3'))].reduce((n,f)=>n+fs.statSync(f).size,0);
  console.log('total audio MB', (bytes/1048576).toFixed(1), 'elapsed s', ((Date.now()-t0)/1000).toFixed(1));
})();
