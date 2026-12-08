const fs=require('fs'), path=require('path');
const dir=__dirname;
const A=JSON.parse(fs.readFileSync('/tmp/analysis.json','utf8'));
const lvl=A.lvl; // word -> lowest level
// existing glosses
const src=fs.readFileSync(path.join(dir,'..','oxfordData.ts'),'utf8');
const gloss={};
for (const m of src.matchAll(/"([^"]+)":\s*"([^"]+)"/g)) { const k=m[1].toLowerCase(); if(!gloss[k]) gloss[k]=m[2]; }
const bands={A2:[],B1:[],B2:[]};
for (const [w,l] of Object.entries(lvl)) if (bands[l]) bands[l].push(w);
for (const k of Object.keys(bands)) bands[k].sort();
console.log('band sizes', Object.fromEntries(Object.entries(bands).map(([k,v])=>[k,v.length])));
console.log('have gloss for', Object.values(bands).flat().filter(w=>gloss[w]).length, 'of', Object.values(bands).flat().length);
fs.writeFileSync('/tmp/bands.json', JSON.stringify(bands));
fs.writeFileSync('/tmp/gloss0.json', JSON.stringify(gloss));
