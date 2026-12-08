const fs = require('fs');
const path = require('path');
const dir = __dirname;
const parts = ['part1.json','part2.json','part3.json','part4.json'].map(f => JSON.parse(fs.readFileSync(path.join(dir,f),'utf8')));
const consol = JSON.parse(fs.readFileSync(path.join(dir,'consol.json'),'utf8'));
const levels = JSON.parse(fs.readFileSync('/tmp/ox_levels.json','utf8'));
const days = parts.flatMap(p => p.days).sort((a,b)=>a.n-b.n);

const errs = [], warns = [];
const seen = new Map();
let targetCount = 0;
const tokens = new Set();
for (const d of days) {
  if (d.passages.length !== 3) errs.push(`day ${d.n}: ${d.passages.length} passages`);
  for (const p of d.passages) {
    if (p.targets.length !== 10) errs.push(`${p.id}: ${p.targets.length} targets`);
    const words = p.text.toLowerCase().match(/[a-z][a-z'-]*/g) || [];
    words.forEach(w => tokens.add(w));
    for (const t of p.targets) {
      targetCount++;
      const w = t.w.toLowerCase();
      if (!words.includes(w)) errs.push(`${p.id}: target "${t.w}" not in text`);
      if (seen.has(w)) errs.push(`duplicate target "${t.w}" in ${p.id} and ${seen.get(w)}`);
      seen.set(w, p.id);
      if (!levels[w]) errs.push(`${p.id}: target "${t.w}" not in Oxford 3000`);
      if (!t.ar) errs.push(`${p.id}: target "${t.w}" missing Arabic`);
      if (!t.alt || !t.alt.w) errs.push(`${p.id}: target "${t.w}" missing alternate`);
      else {
        const a = t.alt.w.toLowerCase();
        if (!levels[a]) errs.push(`${p.id}: alternate "${a}" for "${t.w}" not in Oxford 3000`);
        if (!t.alt.ar) errs.push(`${p.id}: alternate "${a}" missing Arabic`);
        if (t.alt.s && !t.alt.s.toLowerCase().includes(a)) errs.push(`${p.id}: alternate sentence for "${t.w}" does not contain "${a}"`);
        if (!t.alt.s && !words.includes(a)) warns.push(`${p.id}: alternate "${a}" for "${t.w}" not in text and no rewrite sentence`);
        tokens.add(a);
      }
    }
  }
}
// per-day spread
const spread = days.map(d => {
  const c = { A2:0, B1:0, B2:0, other:0 };
  d.passages.forEach(p => p.targets.forEach(t => { const lv = levels[t.w.toLowerCase()]; if (c[lv] !== undefined) c[lv]++; else c.other++; }));
  return { day: d.n, ...c, total: d.passages.reduce((n,p)=>n+p.targets.length,0) };
});
// consolidation targets check
for (const b of consol.consol) {
  for (const p of b.passages) {
    const words = p.text.toLowerCase().match(/[a-z][a-z'-]*/g) || [];
    words.forEach(w => tokens.add(w));
  }
}
console.log('days:', days.length, 'passages:', days.reduce((n,d)=>n+d.passages.length,0), 'targets:', targetCount);
console.log('errors:', errs.length); errs.slice(0,20).forEach(e=>console.log('  ERR', e));
console.log('warnings:', warns.length); warns.slice(0,10).forEach(e=>console.log('  WARN', e));
console.log('spread:', JSON.stringify(spread));
console.log('distinct tokens in passages:', tokens.size);
fs.writeFileSync('/tmp/tokens.json', JSON.stringify([...tokens].sort(), null, 0));
fs.writeFileSync('/tmp/alldata.json', JSON.stringify({ days, consol: consol.consol, spread }, null, 1));
