const fs=require('fs');
const bands=JSON.parse(fs.readFileSync('/tmp/bands.json','utf8'));
const gloss=JSON.parse(fs.readFileSync('/tmp/gloss0.json','utf8'));
const all=Object.values(bands).flat();
const todo=all.filter(w=>!gloss[w]);
const UA={'User-Agent':'Mozilla/5.0 (Linux; Android 13) Chrome/120 Mobile'};
async function tr(w){
  const u=`https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ar&dt=t&dt=bd&q=${encodeURIComponent(w)}`;
  const r=await fetch(u,{headers:UA}); if(!r.ok) throw new Error(r.status);
  const j=await r.json();
  const main=(j&&j[0]&&j[0][0]&&j[0][0][0])||'';
  return String(main).trim();
}
(async()=>{
  const t0=Date.now(); let i=0, ok=0, bad=[];
  await Promise.all(Array.from({length:6},async()=>{
    while(i<todo.length){ const w=todo[i++];
      try{ const a=await tr(w); if(a){ gloss[w]=a; ok++; } else bad.push(w); }catch(e){ bad.push(w); }
    }
  }));
  fs.writeFileSync('/tmp/gloss_full.json', JSON.stringify(gloss));
  console.log('fetched',ok,'failed',bad.length,bad.slice(0,10),'secs',((Date.now()-t0)/1000).toFixed(1));
  const have=all.filter(w=>gloss[w]).length;
  console.log('coverage',have,'/',all.length);
  console.log('samples', ['elect','govern','crisis','cupboard','tidy','invite'].map(w=>w+'='+gloss[w]).join(' | '));
})();
