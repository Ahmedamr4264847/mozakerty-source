const fs=require('fs'), path=require('path');
const dir=__dirname;
const gloss=JSON.parse(fs.readFileSync('/tmp/gloss_full.json','utf8'));
const bands=JSON.parse(fs.readFileSync('/tmp/bands.json','utf8'));
const read=p=>{ try { return JSON.parse(fs.readFileSync(path.join(dir,p),'utf8')); } catch(e){ return null; } };
const EXTRAS=read('extras.json')||{A1:[],A2:[],B1:[],B2:[]};
const tracks={A1:read('tracks/A1.json'),A2:read('tracks/A2.json'),B1:read('tracks/B1.json'),B2:read('tracks/B2.json')};
const ALTS={};
function norm(days){
  return (days||[]).map(d=>({
    n:d.n, label:d.label, note:d.note,
    passages:(d.passages||[]).map(p=>{
      const ar={}; const targets=[]; const m={};
      for(const t of (p.targets||[])){
        targets.push(t.w); ar[t.w]=t.ar||gloss[t.w]||'';
        if(t.alt&&t.alt.w){ const a={w:t.alt.w, ar:t.alt.ar||''}; if(t.alt.s) a.s=t.alt.s; m[t.w]=a; }
      }
      if(Object.keys(m).length) ALTS[p.id]=m;
      return {id:p.id, title:p.title, topic:p.topic||'', text:p.text, targets, ar};
    })
  })).sort((a,b)=>a.n-b.n);
}
const T={A1:norm(tracks.A1&&tracks.A1.days), A2:norm(tracks.A2&&tracks.A2.days), B1:norm(tracks.B1&&tracks.B1.days), B2:norm(tracks.B2&&tracks.B2.days)};
const INFO={A1:{name:'A1',desc:'بداية من الصفر: كلمات أول مرة وجُمل قصيرة'},A2:{name:'A2',desc:'حياة يومية وسفر وشغل بسيط'},B1:{name:'B1',desc:'شغل ودراسة ورأي ومواقف'},B2:{name:'B2',desc:'أخبار ومجتمع وأفكار مجردة'}};
const info={};
for(const l of ['A1','A2','B1','B2']){
  const days=(tracks[l]&&tracks[l].plannedDays)||Math.ceil(bands[l].length/30);
  const taught=T[l].reduce((n,d)=>n+d.passages.reduce((m,p)=>m+p.targets.length,0),0);
  info[l]={...INFO[l], words:(T[l].length>=days&&taught)?taught:bands[l].length, days, built:T[l].length, ready:T[l].length>=days};
}
// test questions
let seed=20261208; const rnd=()=>{ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; };
function pick(arr,n){ const a=[...arr]; const out=[]; while(out.length<n&&a.length){ out.push(a.splice(Math.floor(rnd()*a.length),1)[0]); } return out; }
const Q=[];
for(const [lv,n] of [['B1',8],['A2',6],['B2',6]]){
  const pool=bands[lv].filter(w=>gloss[w]&&gloss[w].length>1&&!gloss[w].includes('/'));
  for(const w of pick(pool,n)){
    const others=bands[lv].filter(x=>x!==w&&gloss[x]&&gloss[x]!==gloss[w]&&!gloss[x].includes('/'));
    const opts=pick([gloss[w],...pick(others,3).map(x=>gloss[x])],4);
    Q.push({w, ar:gloss[w], opts, level:lv});
  }
}
const body=`import type { OxDay } from './oxfordData';

// Level tracks. Each track only ever uses the words of its own Oxford CEFR band.
export type Level = 'A1' | 'A2' | 'B1' | 'B2';
export type LevelInfo = { name: string; desc: string; words: number; days: number; built: number; ready: boolean };
export type TestQ = { w: string; ar: string; opts: string[]; level: Level };
export type ExtraWord = { w: string; ar: string; ex: string };

export const LEVEL_ORDER: Level[] = ['A1', 'A2', 'B1', 'B2'];

export const LEVEL_INFO: Record<Level, LevelInfo> = ${JSON.stringify(info,null,1)};

export const TRACKS: Record<Level, OxDay[]> = ${JSON.stringify(T,null,1)};

export const TEST_Q: TestQ[] = ${JSON.stringify(Q,null,1)};

// Words from each band that are not in the day progression: function words, numbers,
// comparatives and the like. They sit in their own section, outside the days, and never
// count toward progress. Each one carries an example sentence, because a word like "the"
// teaches nothing on its own.
export const EXTRAS: Record<Level, ExtraWord[]> = ${JSON.stringify(EXTRAS,null,1)};
`;
fs.writeFileSync(path.join(dir,'..','tracks.ts'), body);

// merge alts: keep the old 14-day alts too (harmless) plus the new track alts
let old={};
try{ const s=fs.readFileSync(path.join(dir,'..','alts.ts'),'utf8'); const i=s.indexOf('{'); old=JSON.parse(s.slice(i).replace(/;\s*$/,'')); }catch(e){}
const merged={...old,...ALTS};
const altHead=`// Per-slot alternates for the "عارفها" (I know it) button.
// Each alternate is a real word in the same grammatical form as the word it replaces, so
// the sentence still reads as normal English. When a plain swap would break the sentence
// (an article, a plural, a fixed phrase), \`s\` carries the whole sentence rewritten with the
// new word in place.
export type Alt = { w: string; ar: string; s?: string };

export const ALTS: Record<string, Record<string, Alt>> = `;
fs.writeFileSync(path.join(dir,'..','alts.ts'), altHead+JSON.stringify(merged,null,2)+';\n');
console.log('tracks', Object.entries(T).map(([k,v])=>k+':'+v.length+'d/'+v.reduce((n,d)=>n+d.passages.reduce((m,p)=>m+p.targets.length,0),0)+'w').join(' '));
console.log('alts passages', Object.keys(ALTS).length, 'total', Object.keys(merged).length, 'test q', Q.length);
console.log('info', JSON.stringify(info));
