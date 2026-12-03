/* Pengesah data soalan + simulasi bab semasa. Dinilai oleh _alat/uji.ps1; memulangkan laporan teks. */
(()=>{const out=[],err=m=>out.push('  RALAT '+m),Q=window.Q||[],ch=window.__META&&window.__META.ch,SN=window.SCENE_NAMES||{},SC=window.__SCENES||{},SUBS=(window.SUBS||[]).map(x=>x[0]);
const by={};Q.forEach(q=>by[q.s]=(by[q.s]||0)+1);
out.push(`Unit ${ch}: ${Q.length} soalan | ikut subtopik ${JSON.stringify(by)} | DSO ${Q.filter(q=>q.dso).length} | KBAT ${Q.filter(q=>q.lv==='K').length} | UASA K1 ${Q.filter(q=>q.p==='K1').length} K2 ${Q.filter(q=>q.p==='K2').length}`);
const tps={};Q.forEach(q=>tps[q.tp]=(tps[q.tp]||0)+1);out.push('TP: '+JSON.stringify(tps)+' | jenis: '+JSON.stringify(Q.reduce((a,q)=>(a[q.t]=(a[q.t]||0)+1,a),{})));
Q.forEach((q,i)=>{const n='S'+(i+1)+': ';
  if(!['match','seq','fill','bucket'].includes(q.t))err(n+'t tidak sah '+q.t);
  if(!q.q||!q.h||!q.ex||!q.k)err(n+'medan q/h/ex/k tiada');
  if(!['S','K'].includes(q.lv))err(n+'lv tidak sah');
  if(q.s!=='UASA'&&!SUBS.includes(q.s))err(n+'s tiada dalam SUBS: '+q.s);
  if(q.s==='UASA'&&!['K1','K2'].includes(q.p))err(n+'soalan UASA perlu p K1/K2');
  if(!SN[q.sc])err(n+'sc tiada dalam SCENE_NAMES: '+q.sc);else if(typeof SC[q.sc]!=='function')err(n+'simulasi belum didaftar: '+q.sc);
  const ids=Object.keys(q.c||{}),used=[];
  (q.z||[]).forEach(([l,ok])=>{if(!Array.isArray(ok)||!ok.length)err(n+'zon tanpa jawapan');(ok||[]).forEach(a=>{if(!ids.includes(a))err(n+'jawapan '+a+' tiada dalam c');if(used.includes(a))err(n+'jawapan '+a+' berulang');used.push(a);});});
  if(q.t==='fill'){const m=(q.text||'').match(/\{\d+\}/g)||[];if(m.length!==q.z.length)err(n+'bil. {n} dalam text ('+m.length+') != bil. zon ('+q.z.length+')');}
  else if((q.z||[]).some(z=>!z[0]))err(n+'label zon kosong');
  if(q.t!=='bucket'&&(q.z||[]).some(z=>z[1].length!==1))err(n+'zon bukan bucket perlu tepat 1 jawapan');
  if(!q.zones)err(n+'q.zones tiada (tambah baris Q.forEach(q=>q.zones=...) di hujung fail data)');
  if(ids.length-used.length>3)err(n+'terlalu banyak pengalih ('+(ids.length-used.length)+')');
  if(q.t==='seq'&&ids.length!==used.length)out.push('  nota '+n+'seq dengan pengalih');
});
Object.keys(SN).forEach(k=>{if(!String(k).startsWith('u'+ch))err('kunci simulasi '+k+' patut bermula dengan u'+ch);if(typeof SC[k]!=='function')err('SCENE_NAMES '+k+' tiada fungsi SC');});
const seen=new Set();
Object.keys(SN).forEach(k=>{if(typeof SC[k]!=='function')return;try{SIM.show(k,{},true);}catch(e){err('simulasi '+k+' gagal dibina: '+(e&&e.stack||e));}});
Q.forEach((q,i)=>{if(typeof SC[q.sc]!=='function')return;const key=q.sc+JSON.stringify(q.so||{});if(seen.has(key))return;seen.add(key);try{SIM.show(q.sc,q.so||{});}catch(e){err('S'+(i+1)+' SIM.show('+q.sc+','+JSON.stringify(q.so||{})+') gagal: '+(e&&e.message||e));}});
try{SIM.show(Object.keys(SN)[0],{},true);}catch(e){}
out.push(out.some(l=>l.includes('RALAT'))?'KEPUTUSAN: ADA RALAT':'KEPUTUSAN: LULUS');
return out.join('\n');})()
