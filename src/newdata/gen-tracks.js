const fs=require('fs'), path=require('path');
const dir=__dirname;
const gloss=JSON.parse(fs.readFileSync('/tmp/gloss_full.json','utf8'));
const bands=JSON.parse(fs.readFileSync('/tmp/bands.json','utf8'));
const read=p=>{ try { return JSON.parse(fs.readFileSync(path.join(dir,p),'utf8')); } catch(e){ return null; } };
const tB1=read('tracks/B1.json')||{days:[]};
const INFO={
 A2:{name:'A2',desc:'حياة يومية وسفر وشغل بسيط',words:bands.A2.length},
 B1:{name:'B1',desc:'شغل ودراسة ورأي ومواقف',words:bands.B1.length},
 B2:{name:'B2',desc:'أخبار ومجتمع وأفكار مجردة',words:bands.B2.length},
};
const trackDays={A2:[],B1:tB1.days,B2:[]};
// deterministic pseudo random
let seed=20261208; const rnd=()=>{ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; };
function pick(arr,n){ const a=[...arr]; const out=[]; while(out.length<n&&a.length){ out.push(a.splice(Math.floor(rnd()*a.length),1)[0]); } return out; }
const plan=[['B1',8],['A2',6],['B2',6]];
const Q=[];
for(const [lv,n] of plan){
  const words=pick(bands[lv].filter(w=>gloss[w]&&gloss[w].length>1&&!gloss[w].includes('/')),n);
  for(const w of words){
    const pool=bands[lv].filter(x=>x!==w&&gloss[x]&&gloss[x]!==gloss[w]&&!gloss[x].includes('/'));
    const opts=pick(pool,3).map(x=>gloss[x]);
    const all=pick([gloss[w],...opts],4);
    Q.push({w,ar:gloss[w],opts:all,level:lv});
  }
}
const days=Object.entries(trackDays).reduce((o,[k,v])=>(o[k]=v.length,o),{});
const body=`// Level tracks. Each track only ever uses the words of its own Oxford CEFR band.
export type Level = 'A2' | 'B1' | 'B2';
export type LevelInfo = { name: string; desc: string; words: number; days: number; built: number; ready: boolean };
export type TestQ = { w: string; ar: string; opts: string[]; level: Level };

export const LEVEL_ORDER: Level[] = ['B1', 'A2', 'B2'];

export const LEVEL_INFO: Record<Level, LevelInfo> = ${JSON.stringify({
 A2:{...INFO.A2, days:Math.ceil(bands.A2.length/30), built:0, ready:false},
 B1:{...INFO.B1, days:Math.ceil(bands.B1.length/30), built:trackDays.B1.length, ready:trackDays.B1.length>=Math.ceil(bands.B1.length/30)},
 B2:{...INFO.B2, days:Math.ceil(bands.B2.length/30), built:0, ready:false},
},null,1)};

export const TRACKS: Record<Level, OxDay[]> = ${JSON.stringify(trackDays,null,1)};

export const TEST_Q: TestQ[] = ${JSON.stringify(Q,null,1)};
`.replace('OxDay','OxDay');
const head=`import type { OxDay } from './oxfordData';\n\n`;
fs.writeFileSync(path.join(dir,'..','tracks.ts'), head+body);
console.log('tracks.ts written: B1 days',trackDays.B1.length,'test questions',Q.length, 'levels', JSON.stringify(days));
console.log('B1 day1 targets', trackDays.B1[0] ? trackDays.B1[0].passages.reduce((n,p)=>n+p.targets.length,0) : 0);
