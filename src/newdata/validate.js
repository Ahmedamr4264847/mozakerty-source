const fs=require('fs'), path=require('path');
const dir=__dirname;
const bands=JSON.parse(fs.readFileSync('/tmp/bands.json','utf8'));
const gloss=JSON.parse(fs.readFileSync('/tmp/gloss_full.json','utf8'));
for (const lv of ['A1','A2','B1','B2']) {
  let f=path.join(dir,'tracks',lv+'.json');
  if(!fs.existsSync(f)) { console.log(lv,'no content'); continue; }
  const d=JSON.parse(fs.readFileSync(f,'utf8'));
  const band=new Set(bands[lv]);
  const seen=new Map(); const errs=[];
  let n=0, altMissing=0;
  for(const day of d.days){
    if(day.passages.length!==3) errs.push(`${lv} d${day.n}: ${day.passages.length} passages`);
    for(const p of day.passages){
      const words=p.text.toLowerCase().match(/[a-z][a-z'-]*/g)||[];
      for(const t of p.targets){
        n++;
        const w=t.w.toLowerCase();
        if(!band.has(w)) errs.push(`${p.id}: "${t.w}" not in ${lv} band`);
        if(seen.has(w)) errs.push(`${p.id}: "${t.w}" repeated from ${seen.get(w)}`);
        seen.set(w,p.id);
        if(!words.includes(w)) errs.push(`${p.id}: "${t.w}" not in text`);
        if(!t.ar) errs.push(`${p.id}: "${t.w}" no Arabic`);
        if(!t.alt||!t.alt.w) altMissing++;
        else if(t.alt.s && !t.alt.s.toLowerCase().includes(t.alt.w.toLowerCase())) errs.push(`${p.id}: alt sentence for "${t.w}" lacks "${t.alt.w}"`);
      }
    }
  }
  console.log(lv,'days',d.days.length,'targets',n,'band',bands[lv].length,'left',bands[lv].length-seen.size,'missing alt',altMissing,'errors',errs.length);
  errs.slice(0,8).forEach(e=>console.log('  ERR',e));
}
