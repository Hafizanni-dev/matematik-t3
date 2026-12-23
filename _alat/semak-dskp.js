/* Semakan pantas data soalan berbanding DSKP (node, tanpa pelayar).
   Guna (dari folder projek): node _alat/semak-dskp.js [unit ...]      contoh: node _alat/semak-dskp.js 2 3
   Menyemak: drag & drop (js/0N), Kuizlah (js/7N) dan slaid (_alat/slaid-subtopik/dN.js).
   - kod SP (k) wujud dalam _alat/dskp-t3.json; subtopik ada dalam SUBS dan berturutan; UASA di hujung
   - fill: bilangan {n} = bilangan zon; setiap kad dalam zon wujud dalam c; pg (pengayaan) hanya 1 atau teks
   - dN.js: indeks q menunjuk soalan drag & drop subtopik yang sama
   - liputan SP: bilangan soalan DD / KL / slaid bagi setiap SP; "pg" = soalan pengayaan (tidak dikira sebagai liputan) */
const fs=require('fs'),vm=require('vm'),path=require('path');
const R=path.join(__dirname,'..');
const D=JSON.parse(fs.readFileSync(path.join(__dirname,'dskp-t3.json'),'utf8'));
const KLV=new Proxy({},{get:()=>()=>''});
const ctx={window:{},console,document:{},KLV};ctx.window.__CH={};ctx.window.__KL={};ctx.window.KLV=KLV;vm.createContext(ctx);
const H={lz:()=>'',ls:()=>'',gr:()=>'',tb:()=>'',ex:()=>'',dua:()=>''};
const units=process.argv.slice(2).map(Number).filter(Boolean);
let ralat=0;const err=(u,m)=>{ralat++;console.log(`  RALAT U${u}: ${m}`);};
for(const n of (units.length?units:[1,2,3,4,5,6,7,8,9])){
  const sp=D[n].sp,kods=s=>String(s||'').split(/[ ,]+/).filter(Boolean);
  let Q=[],SUBS=[],KL=null,SL=null;
  try{vm.runInContext(fs.readFileSync(path.join(R,'js',`0${n}-data-soalan-unit${n}.js`),'utf8'),ctx);const r=ctx.window.__CH[n]();Q=r.Q;SUBS=r.SUBS;}catch(e){err(n,'DD tidak dapat dimuat: '+e.message);continue;}
  try{vm.runInContext(fs.readFileSync(path.join(R,'js',`7${n}-kuiz-langsung-unit${n}.js`),'utf8'),ctx);KL=ctx.window.__KL[n];}catch(e){err(n,'KL tidak dapat dimuat: '+e.message);}
  try{const f=path.join(__dirname,'slaid-subtopik',`d${n}.js`);delete require.cache[require.resolve(f)];SL=require(f)(H);}catch(e){err(n,'slaid d'+n+'.js tidak dapat dimuat: '+e.message);}
  const subs=new Set(SUBS.map(x=>x[0]));const seen=[];let uasa=false;
  Q.forEach((q,i)=>{const id=`DD#${i} (${q.s} "${String(q.q).slice(0,40)}")`;
    if(q.s==='UASA')uasa=true;else{if(uasa)err(n,id+': subtopik selepas UASA');if(!subs.has(q.s))err(n,id+': s tiada dalam SUBS');if(seen.length&&seen[seen.length-1]!==q.s&&seen.includes(q.s))err(n,id+': subtopik tidak berturutan');if(seen[seen.length-1]!==q.s)seen.push(q.s);}
    if(!q.k)err(n,id+': tiada k');kods(q.k).forEach(k=>{if(!sp[k])err(n,id+': kod '+k+' tiada dalam DSKP');});
    if(q.s!=='UASA'&&!kods(q.k).some(k=>k.startsWith(q.s+'.')))err(n,id+': k tidak sepadan dengan subtopik');
    if(q.pg!=null&&q.pg!==1&&typeof q.pg!=='string')err(n,id+': pg mesti 1 atau teks');
    if(!['match','seq','fill','bucket'].includes(q.t))err(n,id+': jenis t tidak sah');
    if(!q.q||!q.ex||!q.h)err(n,id+': tiada q/h/ex');
    if(q.t==='fill'){const m=(q.text||'').match(/\{\d\}/g)||[];if(m.length!==q.z.length)err(n,id+': bilangan {n} ≠ zon');}
    (q.z||[]).forEach(z=>(z[1]||[]).forEach(c=>{if(!(c in q.c))err(n,id+': kad '+c+' tiada dalam c');}));
    const used=new Set((q.z||[]).flatMap(z=>z[1]||[]));const extra=Object.keys(q.c||{}).filter(c=>!used.has(c));if(extra.length>3)err(n,id+': lebih 3 kad pengganggu');
    if(q.s==='UASA'&&!['K1','K2'].includes(q.p))err(n,id+': UASA tanpa p K1/K2');});
  const KQ=KL?(KL.Q||[]):[];const ksubs=new Set(KL?(KL.SUBS||[]).map(x=>x[0]):[]);
  KQ.forEach((q,i)=>{const id=`KL#${i} (${q.s} "${String(q.q).replace(/<[^>]+>/g,'').slice(0,40)}")`;
    if(!ksubs.has(q.s))err(n,id+': s tiada dalam SUBS');if(!q.ex)err(n,id+': tiada ex');
    if(!['pilih','isi','padan','garis'].includes(q.t))err(n,id+': jenis t tidak sah');
    if(q.t==='pilih'&&!(q.o&&[].concat(q.a).every(a=>Number.isInteger(a)&&a>=0&&a<q.o.length)))err(n,id+': a pilih tidak sah');
    if(q.t==='garis'){if(q.text){const G=[...q.text.matchAll(/\{([^}]*)\}/g)].map(m=>m[1].split('|'));if(!G.length||G.some(g=>g.length<2||g.filter(o=>o.trim().startsWith('*')).length!==1))err(n,id+': setiap {…} garis perlu ≥2 pilihan dan tepat satu *');}else if(!(Array.isArray(q.w)&&Array.isArray(q.a)&&q.a.length&&q.a.every(x=>x>=0&&x<q.w.length)&&q.a.length<q.w.length))err(n,id+': a garis tidak sah');}
    if(q.pg!=null&&q.pg!==1&&typeof q.pg!=='string')err(n,id+': pg mesti 1 atau teks');
    kods(q.k).forEach(k=>{if(!sp[k])err(n,id+': kod '+k+' tiada dalam DSKP');});});
  if(SL)for(const s in SL){(SL[s].q||[]).forEach(i=>{if(!Q[i]||Q[i].s!==s)err(n,`slaid ${s}: q indeks ${i} bukan soalan subtopik ${s} (kemas kini selepas tambah/buang soalan DD)`);});
    const d=SL[s];if(d.p&&d.p.length!==5||d.i&&d.i.length!==5||d.n&&d.n.length!==4||d.w&&d.w.length!==3||d.o&&d.o.length!==3)err(n,'slaid '+s+': bilangan p/i/n/w/o mesti 5/5/4/3/3');
    if(/\[Pengayaan\]/.test(d.t+d.d))err(n,'slaid '+s+': jangan letak [Pengayaan] dalam t/d');}
  /* liputan */
  const cd={},ck={},pd=Q.filter(q=>q.pg).length,pk=KQ.filter(q=>q.pg).length;
  Q.forEach(q=>{if(!q.pg)kods(q.k).forEach(k=>cd[k]=(cd[k]||0)+1);});KQ.forEach(q=>{if(!q.pg)kods(q.k).forEach(k=>ck[k]=(ck[k]||0)+1);});
  console.log(`UNIT ${n}: DD ${Q.length} soalan (pengayaan ${pd}), KL ${KQ.length} soalan (pengayaan ${pk}, berkod SP ${KQ.filter(q=>q.k).length})`);
  for(const k in sp){const a=cd[k]||0,b=ck[k]||0;if(!a)console.log(`  ${k}: DD 0, KL ${b}${a+b?'':'  <-- TIADA SOALAN'}`);}
}
console.log(ralat?`\nKEPUTUSAN: ${ralat} RALAT`:'\nKEPUTUSAN: LULUS');
process.exitCode=ralat?1:0;
