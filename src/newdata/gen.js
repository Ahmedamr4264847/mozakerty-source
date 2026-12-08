const fs = require('fs');
const path = require('path');
const dir = __dirname;
const read = f => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));

const days = [1,2,3,4].map(i => read(`part${i}.json`).days).flat().sort((a,b)=>a.n-b.n);
const consol = read('consol.json').consol;
const plain = read('plain.json');
const oldPlain = JSON.parse(fs.readFileSync('/tmp/oldplain.json','utf8'));

// keep the existing core map
const old = fs.readFileSync(path.join(dir,'..','oxfordData.ts'),'utf8');
const start = old.indexOf('"core": {');
let i = old.indexOf('{', start), depth = 0, end = i;
for (; end < old.length; end++) { if (old[end] === '{') depth++; else if (old[end] === '}') { depth--; if (!depth) break; } }
const core = JSON.parse(old.slice(i, end+1));

const common = {};
for (const [k,v] of Object.entries(plain)) if (v && v !== '—') common[k] = v;
for (const [k,v] of Object.entries(oldPlain)) if (!common[k]) common[k] = v;

const oxDays = days.map(d => ({
  n: d.n, label: d.label, note: d.note,
  passages: d.passages.map(p => {
    const ar = {};
    for (const t of p.targets) { ar[t.w] = t.ar; if (!common[t.w]) common[t.w] = t.ar; }
    return { id: p.id, title: p.title, topic: p.topic || '', text: p.text, targets: p.targets.map(t => t.w), ar };
  })
}));

const OX = { core, common, days: oxDays };
const header = `// Generated from the Oxford 3000 list (oxfordlearnersdictionaries.com). Passages are original.
export type OxPassage = { id: string; title: string; topic: string; text: string; targets: string[]; ar: Record<string, string> };
export type OxDay = { n: number; label: string; note: string; passages: OxPassage[] };
export type OxData = { core: Record<string, string>; common: Record<string, string>; days: OxDay[] };

export const OX: OxData = `;
fs.writeFileSync(path.join(dir,'..','oxfordData.ts'), header + JSON.stringify(OX, null, 2) + ';\n');

// alternates
const ALTS = {};
for (const d of days) for (const p of d.passages) {
  const m = {};
  for (const t of p.targets) if (t.alt && t.alt.w) {
    const a = { w: t.alt.w, ar: t.alt.ar };
    if (t.alt.s) a.s = t.alt.s;
    m[t.w] = a;
  }
  ALTS[p.id] = m;
}
const altHeader = `// Per-slot alternates for the "عارفها" (I know it) button.
// Each alternate is a real word in the same grammatical form as the word it replaces, so
// the sentence still reads as normal English. When a plain swap would break the sentence
// (an article, a plural, a fixed phrase), \`s\` carries the whole sentence rewritten with the
// new word in place.
export type Alt = { w: string; ar: string; s?: string };

export const ALTS: Record<string, Record<string, Alt>> = `;
fs.writeFileSync(path.join(dir,'..','alts.ts'), altHeader + JSON.stringify(ALTS, null, 2) + ';\n');

const consolHeader = `// Big review passages for every 5-day block. Written from the words of the five days
// before the block, so he reads the same vocabulary again inside a longer text.
export type ConsolPassage = { id: string; title: string; text: string };
export type ConsolBlock = { after: number; from: number; to: number; passages: ConsolPassage[] };

export const CONSOL: ConsolBlock[] = `;
fs.writeFileSync(path.join(dir,'..','consolidation.ts'), consolHeader + JSON.stringify(consol, null, 2) + ';\n');

console.log('days', oxDays.length, 'common', Object.keys(common).length, 'alts', Object.values(ALTS).reduce((n,m)=>n+Object.keys(m).length,0), 'consol', consol.length);
// coverage: tokens with no gloss at all
const freq = {};
const bump = t => (t.toLowerCase().match(/[a-z][a-z'-]*/g) || []).forEach(w => freq[w] = (freq[w]||0)+1);
oxDays.forEach(d => d.passages.forEach(p => bump(p.text)));
consol.forEach(b => b.passages.forEach(p => bump(p.text)));
const missing = Object.entries(freq).filter(([w,c]) => c >= 2 && !common[w] && !core[w]).sort((a,b)=>b[1]-a[1]);
console.log('freq>=2 tokens with no gloss:', missing.length, missing.slice(0,25).map(([w,c])=>w).join(' '));
