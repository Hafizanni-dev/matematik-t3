/* ================= MAKMAL UNIT 4: WANG =================
   u4wang   : Dompet Wang. Wang kertas RM100–RM1 dan syiling 50–5 sen; ubah bilangan setiap satu, lihat jumlah (RM dan sen).
              Mod 'kira' (kira jumlah, langkah demi langkah) atau 'bina' (bina satu nilai dengan wang paling sedikit).
              so: {amt (RM), mode:'kira'|'bina', sen:true (papar tukaran sen), wang:{nilai sen:bil} (cth. {10000:6} = 6 × RM100)}
   u4kira   : Mesin Wang. + − × ÷ nilai wang dalam bentuk lazim (K.lazim dp:2 pre:'RM'); nilai ketiga untuk + / −
              (operasi bergabung). Jawapan dipapar sebagai wang kertas dan syiling.
              so: {op:'+'|'-'|'*'|'/', a (RM), b (RM; atau pendarab/pembahagi 2–9, 10, 100, 1000), op2:'+'|'-', c (RM)}
   u4kedai  : Kedai & Baki. Pilih barang (bilangan), jumlah harga, wang dibayar, baki atau kekurangan.
              so: {kedai:'runcit'|'buku'|'elektrik', beli:{id:bil}, bayar (RM)}
   u4asing  : Mata Wang Asing. Bendera negara ASEAN (dan 3 negara lain), mata wang, contoh kadar RM1 (boleh diubah guru).
              so: {negara:'my'|'sg'|'th'|'id'|'ph'|'bn'|'vn'|'la'|'kh'|'mm'|'us'|'kr'|'cn', rm}
   u4simpan : Simpanan. Mod 'pilih' (keperluan atau kehendak) dan mod 'tabung' (simpan RMx setiap minggu/bulan,
              graf bar simpanan terkumpul, garis harga barang idaman, × − ÷).
              so: {mode:'pilih'|'tabung', simpan (RM), kali, harga (RM), tempoh:'minggu'|'bulan'} */
(function(){
'use strict';
const SC=window.__SCENES;if(!SC)return;

function css(){if(document.getElementById('mku4'))return;const s=document.createElement('style');s.id='mku4';s.textContent=`
.u4-in{display:flex;flex-wrap:wrap;gap:.5em .8em;align-items:center;justify-content:center}
.u4-mi{display:inline-flex;align-items:center;gap:.25em;flex-wrap:wrap;justify-content:center;background:var(--card);border:2px solid var(--card-line);border-radius:1em;padding:.3em .55em}
.u4-mi>em{font-style:normal;font-weight:700;color:var(--paper-muted);font-size:.9em}
.u4-mi>em.rm{color:var(--pv-ratus);font-size:1.05em}
.u4-mi .mk-step{font-size:.9em}
.u4-mi .mk-step+.mk-step{margin-left:-.1em}
.u4-note{display:block;width:4.6em;height:2.3em;flex:none;filter:drop-shadow(0 2px 0 rgba(0,0,0,.18))}
.u4-coin{display:block;width:2.3em;height:2.3em;flex:none;filter:drop-shadow(0 2px 0 rgba(0,0,0,.2))}
.u4-note text,.u4-coin text{font-family:var(--display);font-weight:700}
.u4-pile{display:flex;flex-wrap:wrap;gap:.7em 1em;justify-content:center;align-items:flex-end}
.u4-grp{display:flex;flex-direction:column;align-items:center;gap:.2em;transition:transform .25s,filter .25s}
.u4-grp .st{display:flex;align-items:center}
.u4-grp .st>svg+svg{margin-left:-3.2em}
.u4-grp .st>svg.u4-coin+svg.u4-coin{margin-left:-1.45em}
.u4-grp b{font-size:.72em;color:var(--paper-muted);white-space:nowrap}
.u4-grp.hl{transform:translateY(-.25em);filter:drop-shadow(0 0 .35em #FFC940)}
.u4-grp.dim{opacity:.35}
.u4-tray{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:.45em;width:min(100%,40em)}
.u4-den{display:flex;flex-direction:column;align-items:center;gap:.25em;background:var(--card);border:2px solid var(--card-line);border-radius:.9em;padding:.35em .2em .3em;cursor:pointer;transition:border-color .2s}
.u4-den:hover{border-color:var(--pv-ratus)}
.u4-den .mk-step{font-size:.62em}
.u4-den .mk-si{--w:2!important}
.u4-den.on{border-color:var(--pv-puluh);background:var(--pv-puluh-s)}
.u4-tot{display:flex;flex-wrap:wrap;gap:.3em .9em;align-items:baseline;justify-content:center;font-weight:700}
.u4-tot .big{font-size:2em;color:var(--pv-ratus);font-variant-numeric:tabular-nums}
.u4-tot .sen{font-size:1.05em;color:var(--paper-muted)}
.u4-target{font-size:1.15em;font-weight:700;background:var(--foil-soft);border:2px dashed var(--foil);border-radius:.7em;padding:.2em .8em;text-align:center}
.u4-target.ok{border-style:solid;border-color:var(--op-add);background:var(--pv-puluh-s)}
.u4-sum{font-family:var(--body);font-size:.88em;line-height:1.5;text-align:center;max-width:36em}
.u4-sum b{color:var(--pv-ratus)}
.u4-work{display:flex;flex-direction:column;gap:.2em;font-family:var(--body);font-size:.9em;align-items:flex-start;min-width:min(100%,22em)}
.u4-work p{margin:0;opacity:.18;transition:opacity .3s}.u4-work p.on{opacity:1}
.u4-work b{color:var(--pv-ratus)}
.u4-wait{opacity:.5}.u4-wait .mk-lz{visibility:hidden}.u4-wait::after{content:"Selesaikan langkah A dahulu";display:block;font-size:.75em;color:var(--paper-muted);text-align:center}
.u4-rows{display:flex;flex-direction:column;align-items:flex-end;gap:.35em}
.u4-r{display:flex;align-items:center;gap:.4em}
.u4-os{display:inline-flex;justify-content:flex-end;min-width:4.6em}
.u4-o2{display:inline-flex;gap:.25em}.u4-o2 .mk-op{font-size:.85em;width:2em;height:2em}
.u4-lzw{display:flex;flex-wrap:wrap;gap:.8em;justify-content:center;align-items:flex-start}
.u4-lzw .mk-lz{font-size:1.4em}
.u4-shelf{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.5em;width:min(100%,38em)}
.u4-item{display:flex;flex-direction:column;align-items:center;gap:.15em;background:var(--card);border:2px solid var(--card-line);border-radius:1em;padding:.35em .3em;transition:border-color .2s,background-color .2s}
.u4-item.on{border-color:var(--pv-ratus);background:var(--pv-ratus-s)}
.u4-item .e{font-size:2em;line-height:1.1}
.u4-item .n{font-size:.8em;font-weight:600;text-align:center;line-height:1.1}
.u4-item .p{font-size:.95em;font-weight:700;color:var(--op-sub);background:var(--foil-soft);border-radius:999px;padding:0 .5em}
.u4-item .mk-step{font-size:.62em}
.u4-rcpt{font-family:var(--body);font-size:.9em;border-collapse:collapse;min-width:min(100%,20em)}
.u4-rcpt td{padding:.12em .5em;border-bottom:1px dashed var(--card-line)}
.u4-rcpt td.r{text-align:right;font-variant-numeric:tabular-nums;font-weight:700;white-space:nowrap}
.u4-rcpt tr.t td{border-top:2px solid var(--paper-ink);border-bottom:none;font-weight:700;font-size:1.08em}
.u4-rcpt tr.t td.r{color:var(--pv-ratus)}
.u4-res{font-size:1.15em;font-weight:700;border-radius:.7em;padding:.25em .8em;text-align:center}
.u4-res.ok{background:var(--pv-puluh-s);border:2px solid var(--pv-puluh)}
.u4-res.no{background:var(--foil-soft);border:2px solid var(--op-sub)}
.u4-flags{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:.45em;width:min(100%,36em)}
.u4-fl{font:inherit;display:flex;flex-direction:column;align-items:center;gap:.15em;background:var(--card);border:2px solid var(--card-line);border-radius:.8em;padding:.3em .2em;cursor:pointer;color:var(--paper-ink);transition:border-color .2s,background-color .2s,transform .2s}
.u4-fl:hover{border-color:var(--pv-ratus)}
.u4-fl[aria-pressed="true"]{border-color:var(--pv-ratus);background:var(--pv-ratus-s);transform:translateY(-2px)}
.u4-fl svg{width:3em;height:2em;border-radius:3px;box-shadow:0 0 0 1px rgba(0,0,0,.25)}
.u4-fl span{font-size:.66em;font-weight:600;line-height:1.05;text-align:center}
.u4-fl.lain{border-style:dashed}
.u4-big{display:flex;flex-wrap:wrap;gap:.8em 1.2em;align-items:center;justify-content:center}
.u4-big svg.f{width:7.5em;height:5em;border-radius:6px;box-shadow:0 0 0 2px rgba(0,0,0,.2),var(--mk-shadow)}
.u4-info{font-family:var(--body);font-size:.95em;line-height:1.55}
.u4-info b{color:var(--pv-ratus);font-size:1.1em}
.u4-cv{display:flex;flex-wrap:wrap;gap:.5em;align-items:center;justify-content:center;font-weight:700}
.u4-fx{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;min-width:6em;min-height:2.6em;border-radius:.5em;color:#fff;padding:.1em .6em;font-size:1.05em;box-shadow:var(--mk-shadow)}
.u4-fx small{font-size:.62em;opacity:.9}
.u4-jars{display:flex;flex-wrap:wrap;gap:.8em;justify-content:center;width:100%}
.u4-jar{flex:1 1 14em;max-width:20em;min-height:7.5em;border:3px solid var(--c);border-radius:.6em .6em 1.6em 1.6em;background:var(--cs);display:flex;flex-direction:column;align-items:center;padding:.3em;cursor:pointer;transition:transform .2s}
.u4-jar:hover{transform:translateY(-2px)}
.u4-jar>b{color:var(--c);font-size:1.05em}
.u4-jar>small{font-size:.66em;color:var(--paper-muted);text-align:center}
.u4-jar .in{display:flex;flex-wrap:wrap;gap:.3em;justify-content:center;margin-top:.3em}
.u4-tk{font:inherit;display:inline-flex;flex-direction:column;align-items:center;gap:0;background:var(--card);border:2px solid var(--card-line);border-radius:.8em;padding:.2em .45em;cursor:pointer;color:var(--paper-ink);min-width:5.2em;transition:transform .2s,border-color .2s}
.u4-tk .e{font-size:1.7em;line-height:1.1}
.u4-tk .n{font-size:.68em;font-weight:600}
.u4-tk.sel{border-color:var(--foil);box-shadow:0 0 0 3px var(--foil);transform:translateY(-3px)}
.u4-tk.ok{border-color:var(--op-add);cursor:default}
.u4-tk.bad{animation:mkWiggle .5s 2;border-color:var(--op-sub)}
.u4-tray2{display:flex;flex-wrap:wrap;gap:.4em;justify-content:center;min-height:3em}
.u4-chart{width:100%;max-width:40em;display:block;overflow:visible}
.u4-chart text{font-family:var(--display);font-weight:600;fill:var(--paper-ink)}
.u4-chart .bar{fill:var(--pv-puluh)}
.u4-chart .bar.new{animation:u4grow .45s cubic-bezier(.3,1.4,.6,1) both;transform-box:fill-box;transform-origin:bottom}
@keyframes u4grow{from{transform:scaleY(0)}to{transform:none}}
.u4-chart .tgt{stroke:var(--op-sub);stroke-width:3;stroke-dasharray:8 6}
.u4-chart .ax{stroke:var(--paper-ink);stroke-width:2.5}
@media (prefers-reduced-motion:reduce){.u4-chart .bar.new{animation:none}}
@media (max-width:560px){.u4-tray{grid-template-columns:repeat(4,minmax(0,1fr))}.u4-shelf{grid-template-columns:repeat(2,minmax(0,1fr))}.u4-flags{grid-template-columns:repeat(4,minmax(0,1fr))}}
`;document.head.append(s);}

/* ---------- utiliti wang (dalam sen untuk elak ralat perpuluhan) ---------- */
const sen=x=>Math.round(x*100);
const pad2=n=>String(n).padStart(2,'0');
/* RM2 997 (tanpa .00) atau RM1 247.50, seperti buku */
function rmS(K,v){const s=sen(v);return (s<0?'−':'')+'RM'+K.fmt(Math.abs(s)/100,Math.abs(s)%100?2:0);}
const DEN=[
  {v:10000,l:'100',c:'#7B4FBF',d:'#4F2D8A'},{v:5000,l:'50',c:'#1E9C9C',d:'#11696A'},{v:2000,l:'20',c:'#F08A24',d:'#B35E0B'},
  {v:1000,l:'10',c:'#D9443B',d:'#99251E'},{v:500,l:'5',c:'#3E9B4F',d:'#22662F'},{v:100,l:'1',c:'#2F6FD0',d:'#1C4A94'},
  {v:50,l:'50',coin:1,c:'#E7B53C',d:'#A57A12'},{v:20,l:'20',coin:1,c:'#E7B53C',d:'#A57A12'},{v:10,l:'10',coin:1,c:'#C9CED6',d:'#7D8591'},{v:5,l:'5',coin:1,c:'#C9CED6',d:'#7D8591'}];
const denName=d=>d.coin?d.l+' sen':'RM'+d.l;
function breakdown(s){const o={};DEN.forEach(d=>{o[d.v]=Math.floor(s/d.v);s-=o[d.v]*d.v;});return o;}
function noteSvg(K,d){const {sv}=K;const s=sv('svg',{class:'u4-note',viewBox:'0 0 96 48',role:'img','aria-label':'wang kertas RM'+d.l});
  s.append(sv('rect',{x:1,y:1,width:94,height:46,rx:5,fill:d.c,stroke:d.d,'stroke-width':2}),
    sv('rect',{x:6,y:6,width:84,height:36,rx:3,fill:'none',stroke:'#fff','stroke-opacity':.45,'stroke-width':1.5}),
    sv('circle',{cx:70,cy:24,r:13,fill:'#fff','fill-opacity':.28}),
    sv('path',{d:'M64 30 q6 -14 12 0',fill:'none',stroke:'#fff','stroke-opacity':.6,'stroke-width':2}),
    sv('text',{x:10,y:19,'font-size':10,fill:'#fff',text:'RM'}),
    sv('text',{x:10,y:39,'font-size':d.l.length>2?20:23,fill:'#fff',text:d.l}));
  return s;}
function coinSvg(K,d){const {sv}=K;const s=sv('svg',{class:'u4-coin',viewBox:'0 0 48 48',role:'img','aria-label':'syiling '+d.l+' sen'});
  s.append(sv('circle',{cx:24,cy:24,r:22,fill:d.c,stroke:d.d,'stroke-width':2.5}),sv('circle',{cx:24,cy:24,r:17,fill:'none',stroke:d.d,'stroke-opacity':.5,'stroke-width':1.5,'stroke-dasharray':'2 2'}),
    sv('text',{x:24,y:27,'text-anchor':'middle','font-size':16,fill:'#3a2a00',text:d.l}),sv('text',{x:24,y:37,'text-anchor':'middle','font-size':7.5,fill:'#3a2a00',text:'sen'}));
  return s;}
const money=(K,d)=>d.coin?coinSvg(K,d):noteSvg(K,d);
/* longgok wang ikut jenis: counts = {sen:bil} */
function pile(K,counts,o){o=o||{};const {el}=K;const box=el('div',{class:'u4-pile'});const grs={};
  DEN.forEach(d=>{const n=counts[d.v]||0;if(!n)return;const st=el('div',{class:'st'});const m=Math.min(n,o.max||8);
    for(let i=0;i<m;i++){st.append(money(K,d));}
    const g=el('div',{class:'u4-grp'},st,el('b',{text:(n>m?'… ':'')+n+' × '+denName(d)+' = '+rmS(K,n*d.v/100)}));grs[d.v]=g;box.append(g);});
  if(!box.children.length)box.append(el('span',{class:'mk-note',text:'Tiada wang.'}));
  box.groups=grs;return box;}
const total=c=>DEN.reduce((s,d)=>s+(c[d.v]||0)*d.v,0);
/* input wang: RM (0–9999) dan sen (0–95, langkah 5) */
function moneyIn(K,label,val,fn,o){o=o||{};const {el}=K;const box=el('div',{class:'u4-mi'});if(label)box.append(el('em',{html:label}));
  box.append(el('em',{class:'rm',text:'RM'}));let s=sen(val);
  const r=K.stepper('',{min:0,max:o.max||9999,val:Math.floor(s/100),into:box,fn:x=>{s=x*100+s%100;fn(s/100);}});
  box.append(el('em',{text:'.'}));
  const c=K.stepper('',{min:0,max:95,step:5,val:s%100-s%5,into:box,show:x=>pad2(x),fn:x=>{s=Math.floor(s/100)*100+x;fn(s/100);}});
  box.append(el('em',{text:'sen'}));
  return {el:box,set(v){s=sen(v);r.set(Math.floor(s/100),true);c.set(s%100-s%5,true);}};}
const R=(K,a,b)=>K.rand(a,b);
const sen5=K=>Math.random()<.35?0:K.rand(1,19)*5;

/* =====================================================================
   1. DOMPET WANG
   ===================================================================== */
SC.u4wang=function(opt,K){css();const {el}=K;
  const st={c:breakdown(23585),mode:'kira',target:63500,showSen:false};
  const tgt=el('div',{class:'u4-target'});
  const tray=el('div',{class:'u4-tray'});
  const pileBox=K.card('Dalam dompet');pileBox.style.width='min(100%,40em)';
  const tot=el('div',{class:'u4-tot','aria-live':'polite'});
  const sum=el('div',{class:'u4-sum'});
  K.root.append(tgt,tray,pileBox,tot,sum);
  const setMode=K.seg([['kira','Kira jumlah'],['bina','Bina nilai']],st.mode,v=>{st.mode=v;if(v==='bina'){st.target=gTarget();st.c=breakdown(0);}paint(true);intro();});
  const steps={};
  DEN.forEach(d=>{const cell=el('div',{class:'u4-den',title:'Klik gambar untuk tambah 1'});const pic=money(K,d);pic.addEventListener('click',()=>{steps[d.v].set((st.c[d.v]||0)+1);});
    cell.append(pic);steps[d.v]=K.stepper('',{min:0,max:20,val:0,into:cell,fn:x=>{st.c[d.v]=x;paint(true);}});tray.append(cell);});
  let si=-1,pb=null;
  function sync(){DEN.forEach(d=>{steps[d.v].set(st.c[d.v]||0,true);steps[d.v].el.parentNode.classList.toggle('on',!!st.c[d.v]);});}
  function paint(user){K.cancel();si=-1;sync();tot.style.visibility='';sum.style.visibility='';const T=total(st.c);
    pb=pile(K,st.c);pileBox.replaceChildren(el('h3',{text:'Dalam dompet'}),pb);
    const bina=st.mode==='bina';tgt.style.display=bina?'':'none';
    tot.replaceChildren(el('span',{text:'Jumlah:'}),el('span',{class:'big',text:rmS(K,T/100)}),el('span',{class:'sen',text:'= '+K.fmt(T)+' sen'}));
    const parts=DEN.filter(d=>st.c[d.v]);
    sum.innerHTML=parts.length?parts.map(d=>`${st.c[d.v]} × ${denName(d)}`).join(' + ')+' = <b>'+rmS(K,T/100)+'</b>'+(st.showSen?`<br>Ingat: <b>100 sen = RM1</b>. ${K.fmt(T)} sen ÷ 100 = <b>${rmS(K,T/100)}</b>`:''):'Tekan gambar wang atau butang + untuk memasukkan wang ke dalam dompet.';
    if(bina){const ok=T===st.target,n=parts.reduce((s,d)=>s+st.c[d.v],0),best=Object.values(breakdown(st.target)).reduce((a,b)=>a+b,0);
      tgt.className='u4-target'+(ok?' ok':'');tgt.innerHTML=`🎯 Bina <b>${rmS(K,st.target/100)}</b>`+(ok?` ✓ (${n} keping)`:` · sekarang ${rmS(K,T/100)}`);
      if(user&&ok){if(n===best)K.say(`Tepat! ${rmS(K,st.target/100)} dengan <b>${n} keping</b> sahaja, paling sedikit. ${K.pick(K.PRAISE)}`,'yes');else K.say(`Nilai betul! Boleh guna lebih sedikit keping? Cuba guna wang yang lebih besar dahulu (${best} keping).`,'yes');}
      else if(user&&T>st.target)K.say(`Terlebih <b>${rmS(K,(T-st.target)/100)}</b>. Kurangkan sedikit.`,'no');}
    K.stepLabel(bina?'👣 Langkah 1/'+DEN.filter(d=>breakdown(st.target)[d.v]).length:'👣 Langkah 1/'+(parts.length+1));}
  function intro(){if(st.mode==='bina')K.say(`Bina <b>${rmS(K,st.target/100)}</b>. Mula dengan wang kertas yang paling besar. Tekan 👣 Langkah untuk bantuan.`);
    else K.say('Ubah bilangan wang kertas dan syiling. Tekan 👣 Langkah untuk mengira jumlah satu demi satu.');}
  function step(){if(st.mode==='bina'){const b=breakdown(st.target),ds=DEN.filter(d=>b[d.v]);
      if(si<0){st.c=breakdown(0);paint();si=0;}
      if(si>=ds.length){paint();return;}
      const d=ds[si];st.c[d.v]=b[d.v];const left=st.target-ds.slice(0,si+1).reduce((s,x)=>s+b[x.v]*x.v,0);sync();
      const keep=si+1;paint();si=keep;
      K.say(`Guna <b>${b[d.v]} × ${denName(d)}</b> = ${rmS(K,b[d.v]*d.v/100)}.`+(left?` Baki untuk dibina: <b>${rmS(K,left/100)}</b>.`:` Siap! ${K.pick(K.PRAISE)}`),left?null:'yes');
      K.stepLabel(si>=ds.length?'✅ Selesai':'👣 Langkah '+(si+1)+'/'+ds.length);return;}
    const ds=DEN.filter(d=>st.c[d.v]);if(!ds.length){K.say('Dompet kosong. Masukkan wang dahulu.','no');return;}
    si++;if(si>ds.length){paint();return;}
    Object.values(pb.groups).forEach(g=>g.classList.remove('hl'));
    if(si<ds.length){const d=ds[si],run=ds.slice(0,si+1).reduce((s,x)=>s+st.c[x.v]*x.v,0);pb.groups[d.v].classList.add('hl');
      K.say(`${st.c[d.v]} × ${denName(d)} = <b>${rmS(K,st.c[d.v]*d.v/100)}</b>. Jumlah setakat ini: <b>${rmS(K,run/100)}</b>.`);}
    else{const T=total(st.c);K.say(`Jumlah wang ialah <b>${rmS(K,T/100)}</b> = ${K.fmt(T)} sen. ${K.pick(K.PRAISE)}`,'yes');}
    K.stepLabel(si>=ds.length?'✅ Selesai':'👣 Langkah '+(si+2)+'/'+(ds.length+1));}
  function gWallet(){const c=breakdown(0);const ds=K.shuffle(DEN).slice(0,R(K,2,5));ds.forEach(d=>c[d.v]=R(K,1,d.coin?5:4));return c;}
  function gTarget(){const r=Math.random();return r<.4?R(K,11,999)*100:r<.75?R(K,101,4999)*100+R(K,1,19)*5:R(K,10,99)*100+R(K,1,19)*5;}
  const api={
    setOpt(o){if(o.mode)st.mode=o.mode;st.showSen=!!o.sen;
      if(o.amt!=null){if(st.mode==='bina'){st.target=sen(o.amt);st.c=breakdown(0);}else st.c=breakdown(sen(o.amt));}
      if(o.wang){st.mode='kira';st.c=breakdown(0);for(const k in o.wang)st.c[k]=o.wang[k];}
      setMode(st.mode);paint();intro();},
    random(){if(st.mode==='bina'){st.target=gTarget();st.c=breakdown(0);}else st.c=gWallet();paint();intro();},
    step,
    reset(){if(st.mode==='bina')st.c=breakdown(0);paint();intro();},
    challenge(){const bina=Math.random()<.3,c=gWallet(),T=total(c);
      if(bina){const t=gTarget(),b=breakdown(t),ans=Object.values(b).reduce((a,x)=>a+x,0);
        K.ask({sayQ:'Kira dan masukkan jawapan anda.',q:`Berapakah bilangan keping wang <b>paling sedikit</b> untuk membina <b>${rmS(K,t/100)}</b>?`,ans,unit:'keping',hint:'Guna wang kertas paling besar dahulu, kemudian yang lebih kecil.',reveal:ans+' keping',
          onReveal:()=>{st.mode='bina';setMode('bina');st.target=t;st.c=breakdown(0);paint();const n=DEN.filter(d=>b[d.v]).length;for(let i=0;i<n;i++)step();},next:()=>api.challenge()});return;}
      st.mode='kira';setMode('kira');st.c=c;paint();tot.style.visibility='hidden';sum.style.visibility='hidden';
      const show=()=>{tot.style.visibility='';sum.style.visibility='';};
      K.ask({sayQ:'Kira wang dalam dompet, kemudian masukkan jumlahnya.',q:'Berapakah jumlah wang dalam dompet?',ans:T/100,pre:'RM',keys:['.'],hint:'Darab bilangan dengan nilai setiap jenis wang, kemudian tambah semuanya.',reveal:rmS(K,T/100),
        onRight:show,onReveal:()=>{show();paint();const n=DEN.filter(d=>c[d.v]).length+1;for(let i=0;i<n;i++)step();},next:()=>{show();api.challenge();}});}
  };
  return api;};

/* =====================================================================
   2. MESIN WANG (+ − × ÷ bentuk lazim)
   ===================================================================== */
SC.u4kira=function(opt,K){css();const {el,OPS}=K;
  const MB=[2,3,4,5,6,7,8,9,10,100,1000];
  const st={op:'+',a:231500,b:68200,op2:'-',c:null};/* a, b, c dalam sen (b = nombor biasa bagi × ÷) */
  const md=()=>st.op==='*'||st.op==='/';
  const eqBox=el('div');const inBox=el('div',{class:'u4-rows'});const work=el('div',{class:'u4-lzw'});const sbox=el('div',{class:'mk-steps'});const after=el('div',{class:'mk-col'});
  K.root.append(eqBox,inBox,work,sbox,after);
  const setOp=K.ops(['+','-','*','/'],st.op,v=>{st.op=v;if(md())st.c=null;gen();rebuild();});
  const t3=K.toggle('＋ Nilai ketiga',false,v=>{if(md()){t3.setAttribute('aria-pressed','false');K.say('Nilai ketiga untuk <b>tambah dan tolak</b> sahaja.','no');return;}st.c=v?genC():null;rebuild();});
  function fix(){const s=st;
    s.a=Math.max(0,Math.min(1000000,s.a));
    if(s.op==='+'){s.a=Math.min(s.a,999995);s.b=Math.max(0,Math.min(s.b,1000000-s.a));}
    else if(s.op==='-'){s.b=Math.max(0,Math.min(s.b,s.a));}
    else{if(!MB.includes(s.b))s.b=s.op==='*'?4:5;if(s.op==='*')s.a=Math.min(s.a,Math.floor(1000000/s.b));}
    if(s.c!=null){const r1=s.op==='+'?s.a+s.b:s.a-s.b;s.c=Math.max(0,s.op2==='+'?Math.min(s.c,1000000-r1):Math.min(s.c,r1));}}
  let ins=[];
  function rebuild(){fix();inBox.replaceChildren();ins=[];
    const rowE=(o,x)=>{const r=el('div',{class:'u4-r'},el('span',{class:'u4-os'},o||''),x);inBox.append(r);};
    const ia=moneyIn(K,'',st.a/100,v=>{st.a=sen(v);fix();refresh();});rowE(null,ia.el);ins.push(()=>ia.set(st.a/100));
    const opE=el('span',{class:'mk-eq'},el('span',{class:'o '+OPS[st.op].c,text:OPS[st.op].s}));
    if(md()){const bx=el('div',{class:'u4-mi'});const s=K.stepper('',{values:MB,val:st.b,into:bx,fn:x=>{st.b=x;fix();refresh();}});rowE(opE,bx);ins.push(()=>s.set(st.b,true));}
    else{const ib=moneyIn(K,'',st.b/100,v=>{st.b=sen(v);fix();refresh();});rowE(opE,ib.el);ins.push(()=>ib.set(st.b/100));}
    if(st.c!=null){const so=el('span',{class:'u4-o2'});K.ops(['+','-'],st.op2,v=>{st.op2=v;fix();refresh();},so);
      const ic=moneyIn(K,'',st.c/100,v=>{st.c=sen(v);fix();refresh();});rowE(so,ic.el);ins.push(()=>ic.set(st.c/100));}
    t3.setAttribute('aria-pressed',String(st.c!=null));t3.disabled=md();
    refresh();}
  let seq=[],gi=0,tot=0,eqn=null,final=null,finalTxt='';
  const bv=()=>md()?String(st.b===1000?'1 000':st.b):rmS(K,st.b/100);
  function refresh(){K.cancel();ins.forEach(f=>f());work.replaceChildren();after.replaceChildren();seq=[];gi=0;
    const parts=[rmS(K,st.a/100),st.op,bv()];if(st.c!=null)parts.push(st.op2,rmS(K,st.c/100));parts.push('=',{box:'?'});
    eqn=K.eq(parts);eqBox.replaceChildren(eqn);
    const z1=K.lazim({op:st.op,a:st.a/100,b:md()?st.b:st.b/100,dp:2,pre:'RM'});
    work.append(K.card(st.c!=null?'Langkah A: '+OPS[st.op].n.toLowerCase():OPS[st.op].n+' wang secara bentuk lazim',z1.el));seq.push(z1);
    final=z1.result;finalTxt=z1.answerText;
    if(st.c!=null){const z2=K.lazim({op:st.op2,a:z1.result,b:st.c/100,dp:2,pre:'RM'});const c2=K.card('Langkah B: '+OPS[st.op2].n.toLowerCase()+' hasil langkah A',z2.el);c2.classList.add('u4-wait');work.append(c2);
      z1.onStep=()=>{if(z1.done())c2.classList.remove('u4-wait');};seq.push(z2);final=z2.result;finalTxt=z2.answerText;}
    tot=seq.reduce((s,x)=>s+x.n,0);
    sbox.innerHTML='Tekan <b>👣 Langkah</b> untuk melihat jalan kira satu demi satu.';
    K.stepLabel('👣 Langkah 1/'+tot);
    const O=OPS[st.op];
    K.say(md()?(st.b>=10?`${O.n} dengan <b>${K.fmt(st.b)}</b>: digit beralih ${String(st.b).length-1} tempat ${st.op==='*'?'ke kiri':'ke kanan'}.`:st.op==='*'?'Darab setiap digit, mula dari <b>sen</b> (kanan). Ingat titik perpuluhan.':'Bahagi dari digit paling kiri. Titik perpuluhan jawapan di atas titik perpuluhan.')
      :'Tulis <b>RM</b> dan susun titik perpuluhan sebaris. Mula dari lajur <b>sen</b> paling kanan.');}
  function step(){for(const it of seq){if(!it.done()){it.step();gi++;sbox.innerHTML=`<span class="k">${gi}/${tot}</span>`+it.text();
        if(gi>=tot)finish();else K.stepLabel('👣 Langkah '+(gi+1)+'/'+tot);return;}}
    refresh();}
  function finish(){const z=seq[seq.length-1];eqn.fill(0,z.rem?finalTxt:rmS(K,final));K.stepLabel('✅ Selesai');
    K.say(`Jawapan: <b>${z.rem?finalTxt:rmS(K,final)}</b>. ${K.pick(K.PRAISE)}`,'yes');
    const s=sen(final);if(s>0&&s<=1000000&&!z.rem){after.append(K.card('Jawapan dalam wang kertas dan syiling',pile(K,breakdown(s))));}
    if(z.rem)after.append(el('p',{class:'mk-note',html:'Ada <b>baki</b> kerana wang tidak dapat dibahagi sama rata hingga sen terakhir.'}));}
  function gen(){const s=st,op=s.op;
    if(op==='+'){s.a=R(K,100,6999)*100+sen5(K);s.b=R(K,50,Math.min(2999,Math.floor((999900-s.a)/100)))*100+sen5(K);}
    else if(op==='-'){s.a=R(K,2000,9999)*100+sen5(K);s.b=R(K,100,Math.floor(s.a/100)-50)*100+sen5(K);}
    else if(op==='*'){s.b=K.pick([2,3,4,5,6,7,8,9,9,8,7,6,10,100,1000]);
      const mx=s.b>=1000?999:s.b>=100?9999:s.b>=10?99999:Math.floor(1000000/s.b);s.a=Math.max(5,Math.floor(R(K,Math.min(500,mx),mx)/5)*5);}
    else{s.b=K.pick([2,3,4,5,6,7,8,9,9,8,7,6,10,100,1000]);
      if(s.b<=9){const q=R(K,200,Math.floor(1000000/s.b/5))*5;s.a=q*s.b;}
      else{const q=R(K,100,Math.floor(1000000/s.b));s.a=q*s.b;}}
    if(s.c!=null)s.c=genC();}
  function genC(){const r1=st.op==='+'?st.a+st.b:st.a-st.b;
    if(st.op2==='+'&&r1>900000)st.op2='-';if(st.op2==='-'&&r1<2000)st.op2='+';
    return st.op2==='+'?R(K,10,Math.max(10,Math.floor((1000000-r1)/100)))*100+sen5(K):R(K,5,Math.max(5,Math.floor(r1/100)-5))*100+sen5(K);}
  const api={
    setOpt(o){if(o.op)st.op=o.op;
      if(o.a!=null)st.a=sen(o.a);
      if(o.b!=null)st.b=(o.op||st.op)==='*'||(o.op||st.op)==='/'?o.b:sen(o.b);
      if(o.op&&o.a==null)gen();
      if(o.c!=null){st.c=sen(o.c);st.op2=o.op2||'+';}else if(o.op)st.c=null;
      setOp(st.op);rebuild();},
    random(){gen();rebuild();},
    step(){step();},
    reset(){refresh();},
    challenge(){const keep={op:st.op,a:st.a,b:st.b,c:st.c,op2:st.op2};st.c=null;gen();const g={op:st.op,a:st.a,b:st.b};Object.assign(st,keep);
      const z=K.lazim({op:g.op,a:g.a/100,b:g.op==='*'||g.op==='/'?g.b:g.b/100,dp:2});
      const qb=g.op==='*'||g.op==='/'?g.b:g.b/100;
      K.ask({sayQ:'Kira dalam buku latihan, kemudian masukkan jawapan.',q:K.eq([rmS(K,g.a/100),g.op,typeof qb==='number'&&(g.op==='*'||g.op==='/')?K.fmt(qb):rmS(K,qb),'=',{box:'?'}]),ans:z.result,pre:'RM',keys:['.'],
        hint:g.op==='+'?'Susun titik perpuluhan sebaris. Tambah dari sen dan ingat kumpul semula.':g.op==='-'?'Susun titik perpuluhan sebaris. Tolak dari sen dan pinjam jika perlu.':g.op==='*'?(g.b>=10?'Digit beralih ke kiri mengikut bilangan sifar.':'Darab setiap digit dari sen. Ingat kumpul semula.'):(g.b>=10?'Digit beralih ke kanan mengikut bilangan sifar.':'Bahagi dari kiri. Letak titik perpuluhan di atas titik perpuluhan.'),
        reveal:rmS(K,z.result),onReveal:()=>{st.op=g.op;st.a=g.a;st.b=g.b;st.c=null;setOp(st.op);rebuild();for(let i=0;i<tot;i++)step();},next:()=>api.challenge()});}
  };
  return api;};

/* =====================================================================
   3. KEDAI & BAKI
   ===================================================================== */
const SHOPS={
  runcit:{n:'Kedai Runcit Pak Ali',items:[['beras','🍚','Beras 5 kg',26.9],['telur','🥚','Telur (30 biji)',12.5],['susu','🥛','Susu',6.85],['roti','🍞','Roti',3.6],['jus','🧃','Jus buah',4.25],['biskut','🍪','Biskut',5.4]]},
  buku:{n:'Kedai Buku Ceria',items:[['cerita','📘','Buku cerita',17.9],['komik','📗','Komik',12.6],['majalah','📰','Majalah',8.5],['pensel','🖍️','Pensel warna',10.9],['beg','🎒','Beg sekolah',89.9],['kasut','👟','Kasut sekolah',35]]},
  elektrik:{n:'Kedai Elektrik Maju',items:[['tva','📺','TV A',1290],['tvb','📺','TV B',2650],['mbp','🧺','Mesin basuh P',1875],['mbq','🧺','Mesin basuh Q',1460],['kipas','🌀','Kipas',189.9],['peti','🧊','Peti sejuk',1365]]}};
SC.u4kedai=function(opt,K){css();const {el}=K;
  const st={kedai:'runcit',beli:{beras:1,susu:2,roti:1},bayar:50};
  const head=el('h3',{style:{margin:0,fontSize:'1.1em'}});
  const shelf=el('div',{class:'u4-shelf'});
  const payBox=el('div',{class:'u4-in'});
  const rc=K.card('Resit');const res=el('div');const work=el('div',{class:'u4-work mk-card'});const after=el('div',{class:'mk-col'});
  K.root.append(head,shelf,payBox,K.row(rc,work),res,after);
  const setShop=K.seg([['runcit','🛒 Runcit'],['buku','📚 Buku'],['elektrik','🔌 Elektrik']],st.kedai,v=>{st.kedai=v;gen();build();});
  const pay=moneyIn(K,'Wang dibayar:',st.bayar,v=>{st.bayar=sen(v)/100;paint();});payBox.append(pay.el);
  const quick=el('div',{class:'u4-in'});payBox.append(quick);
  let steps={},cards={};
  function build(){const S=SHOPS[st.kedai];head.textContent='🏪 '+S.n;shelf.replaceChildren();steps={};cards={};
    S.items.forEach(([id,e,n,p])=>{const c=el('div',{class:'u4-item'},el('span',{class:'e',text:e}),el('span',{class:'n',text:n}),el('span',{class:'p',text:rmS(K,p)}));
      steps[id]=K.stepper('',{min:0,max:9,val:st.beli[id]||0,into:c,fn:x=>{st.beli[id]=x;paint();}});cards[id]=c;shelf.append(c);});
    paint();}
  const items=()=>SHOPS[st.kedai].items.filter(([id])=>st.beli[id]>0);
  const jumlah=()=>items().reduce((s,[id,,,p])=>s+st.beli[id]*sen(p),0);
  let wk=[],wi=0,lz=null;
  function paint(){K.cancel();const S=SHOPS[st.kedai];S.items.forEach(([id])=>{steps[id].set(st.beli[id]||0,true);cards[id].classList.toggle('on',(st.beli[id]||0)>0);});
    pay.set(st.bayar);const J=jumlah(),B=sen(st.bayar);
    quick.replaceChildren(...[J,Math.ceil(J/1000)*1000,Math.ceil(J/5000)*5000,Math.ceil(J/10000)*10000].filter((v,i,a)=>v>0&&a.indexOf(v)===i&&v<=999995).slice(0,3).map(v=>{const b=el('button',{class:'pill',type:'button',text:'Bayar '+rmS(K,v/100)});b.onclick=()=>{st.bayar=v/100;paint();};return b;}));
    const t=el('table',{class:'u4-rcpt'});
    items().forEach(([id,e,n,p])=>t.append(el('tr',{},el('td',{text:e+' '+n}),el('td',{class:'r',text:st.beli[id]+' × '+rmS(K,p)}),el('td',{class:'r',text:rmS(K,st.beli[id]*sen(p)/100)}))));
    if(!items().length)t.append(el('tr',{},el('td',{text:'Belum ada barang. Tekan + pada barang.'})));
    t.append(el('tr',{class:'t'},el('td',{text:'Jumlah'}),el('td',{}),el('td',{class:'r',text:rmS(K,J/100)})));
    t.append(el('tr',{},el('td',{text:'Wang dibayar'}),el('td',{}),el('td',{class:'r',text:rmS(K,B/100)})));
    rc.replaceChildren(el('h3',{text:'Resit'}),t);
    res.replaceChildren();after.replaceChildren();
    wk=items().map(([id,e,n,p])=>st.beli[id]>1?`${n}: ${st.beli[id]} × ${rmS(K,p)} = <b>${rmS(K,st.beli[id]*sen(p)/100)}</b>`:`${n}: <b>${rmS(K,p)}</b>`);
    if(items().length>1)wk.push(`Jumlah: ${items().map(([id,,,p])=>rmS(K,st.beli[id]*sen(p)/100)).join(' + ')} = <b>${rmS(K,J/100)}</b>`);
    wk.push(B>=J?`Baki: ${rmS(K,B/100)} − ${rmS(K,J/100)} = <b>${rmS(K,(B-J)/100)}</b>`:`Tidak cukup: ${rmS(K,J/100)} − ${rmS(K,B/100)} = <b>${rmS(K,(J-B)/100)}</b> lagi`);
    wi=0;work.replaceChildren(el('h3',{text:'Jalan kira'}),...wk.map(x=>el('p',{html:x})));
    lz=null;K.stepLabel('👣 Langkah 1/'+wk.length);
    if(!items().length){K.say('Pilih barang dengan butang <b>+</b>. Kemudian tetapkan wang yang dibayar.');return;}
    K.say(`Jumlah harga <b>${rmS(K,J/100)}</b>. Wang dibayar ${rmS(K,B/100)}. ${B>=J?'Berapakah bakinya?':'Adakah wang itu cukup?'} Tekan 👣 Langkah.`);}
  function showRes(){const J=jumlah(),B=sen(st.bayar);
    if(B>=J){res.replaceChildren(el('div',{class:'u4-res ok',html:`✅ Wang cukup. Baki: <b>${rmS(K,(B-J)/100)}</b>`}));
      lz=K.lazim({op:'-',a:B/100,b:J/100,dp:2,pre:'RM'});lz.all();
      after.replaceChildren(K.row(K.card('Baki secara bentuk lazim',lz.el),B-J>0?K.card('Wang baki yang diterima',pile(K,breakdown(B-J))):el('span')));
      K.say(`Baki ialah <b>${rmS(K,(B-J)/100)}</b>. ${K.pick(K.PRAISE)}`,'yes');}
    else{res.replaceChildren(el('div',{class:'u4-res no',html:`❌ Wang tidak cukup. Perlu lagi <b>${rmS(K,(J-B)/100)}</b>`}));
      lz=K.lazim({op:'-',a:J/100,b:B/100,dp:2,pre:'RM'});lz.all();after.replaceChildren(K.card('Kekurangan secara bentuk lazim',lz.el));
      K.say(`Jumlah harga lebih daripada wang yang ada. Perlu lagi <b>${rmS(K,(J-B)/100)}</b>.`,'no');}}
  function gen(){const S=SHOPS[st.kedai],its=K.shuffle(S.items).slice(0,R(K,st.kedai==='elektrik'?1:2,3));st.beli={};
    its.forEach(([id])=>st.beli[id]=st.kedai==='elektrik'?1:R(K,1,4));
    const J=jumlah();const r=Math.random();st.bayar=(r<.2?Math.max(100,Math.floor(J/1000)*1000):r<.6?Math.ceil(J/1000+.01)*1000:Math.ceil(J/5000+.01)*5000)/100;
    if(st.bayar>9999.95)st.bayar=9999.95;}
  const api={
    setOpt(o){if(o.kedai)st.kedai=o.kedai;if(o.beli)st.beli=Object.assign({},o.beli);else if(o.kedai)gen();if(o.bayar!=null)st.bayar=o.bayar;setShop(st.kedai);build();},
    random(){gen();build();},
    step(){const ps=work.querySelectorAll('p');if(!items().length){K.say('Pilih barang dahulu.','no');return;}
      if(wi>=ps.length){paint();return;}
      ps[wi].classList.add('on');wi++;
      if(wi>=ps.length){showRes();K.stepLabel('✅ Selesai');}else{K.say(wk[wi-1]);K.stepLabel('👣 Langkah '+(wi+1)+'/'+ps.length);}},
    reset(){paint();},
    challenge(){const keep={kedai:st.kedai,beli:st.beli,bayar:st.bayar};gen();let n=0;while(sen(st.bayar)<jumlah()&&n++<5)gen();
      const g={kedai:st.kedai,beli:Object.assign({},st.beli),bayar:st.bayar},J=jumlah(),B=sen(g.bayar);Object.assign(st,keep);
      const S=SHOPS[g.kedai],list=S.items.filter(([id])=>g.beli[id]).map(([id,e,nm,p])=>`${g.beli[id]} × ${e} ${nm} (${rmS(K,p)})`).join('<br>');
      K.ask({sayQ:'Kira jumlah harga dahulu, kemudian baki.',q:`Di ${S.n}, Aina membeli:<br>${list}<br>Dia membayar <b>${rmS(K,B/100)}</b>. Berapakah baki wangnya?`,ans:(B-J)/100,pre:'RM',keys:['.'],
        hint:'Darab bilangan dengan harga, tambah semua, kemudian tolak daripada wang yang dibayar.',reveal:rmS(K,(B-J)/100),
        onReveal:()=>{Object.assign(st,g);setShop(st.kedai);build();for(let i=0;i<wk.length;i++)api.step();},next:()=>api.challenge()});}
  };
  return api;};

/* =====================================================================
   4. MATA WANG ASING
   ===================================================================== */
function star(cx,cy,R1,r,n,rot){const p=[];for(let i=0;i<n*2;i++){const a=(rot||-Math.PI/2)+i*Math.PI/n,rr=i%2?r:R1;p.push((cx+Math.cos(a)*rr).toFixed(2)+','+(cy+Math.sin(a)*rr).toFixed(2));}return p.join(' ');}
function flag(K,code,cls){const {sv}=K;const s=sv('svg',{viewBox:'0 0 60 40',class:cls||'',role:'img','aria-label':'bendera'});const r=(x,y,w,h,f)=>s.append(sv('rect',{x,y,width:w,height:h,fill:f}));
  const stripes=(cols,ws)=>{let y=0;const tot=ws.reduce((a,b)=>a+b,0);cols.forEach((c,i)=>{const h=40*ws[i]/tot;r(0,y,60,h+.2,c);y+=h;});};
  switch(code){
    case 'my':for(let i=0;i<14;i++)r(0,i*40/14,60,40/14+.1,i%2?'#fff':'#CC0001');r(0,0,30,40/14*8,'#010066');
      s.append(sv('circle',{cx:11,cy:11.4,r:7.2,fill:'#FC0'}),sv('circle',{cx:13.3,cy:11.4,r:6.1,fill:'#010066'}),sv('polygon',{points:star(21.5,11.4,5.4,2.4,14),fill:'#FC0'}));break;
    case 'sg':stripes(['#EF3340','#fff'],[1,1]);s.append(sv('circle',{cx:12,cy:10,r:6.5,fill:'#fff'}),sv('circle',{cx:14.6,cy:10,r:6.2,fill:'#EF3340'}));
      [[18,6],[21.5,8.6],[20.2,12.6],[15.8,12.6],[14.5,8.6]].forEach(([x,y])=>s.append(sv('polygon',{points:star(x,y,1.3,.55,5),fill:'#fff'})));break;
    case 'th':stripes(['#A51931','#F4F5F8','#2D2A4A','#F4F5F8','#A51931'],[1,1,2,1,1]);break;
    case 'id':stripes(['#CE1126','#fff'],[1,1]);break;
    case 'ph':stripes(['#0038A8','#CE1126'],[1,1]);s.append(sv('polygon',{points:'0,0 34.6,20 0,40',fill:'#fff'}),sv('circle',{cx:11,cy:20,r:4.2,fill:'#FCD116'}));
      [[3.5,5],[3.5,35],[27,20]].forEach(([x,y])=>s.append(sv('polygon',{points:star(x,y,2,.8,5),fill:'#FCD116'})));break;
    case 'bn':r(0,0,60,40,'#F7E017');s.append(sv('polygon',{points:'0,9 60,25 60,33 0,17',fill:'#fff'}),sv('polygon',{points:'0,17 60,33 60,38 0,22',fill:'#000'}),
      sv('circle',{cx:30,cy:21,r:6.5,fill:'#CF1126'}),sv('path',{d:'M24 23 q6 7 12 0',fill:'none',stroke:'#F7E017','stroke-width':1.6}));break;
    case 'vn':r(0,0,60,40,'#DA251D');s.append(sv('polygon',{points:star(30,21,11,4.3,5),fill:'#FF0'}));break;
    case 'la':stripes(['#CE1126','#002868','#CE1126'],[1,2,1]);s.append(sv('circle',{cx:30,cy:20,r:8,fill:'#fff'}));break;
    case 'kh':stripes(['#032EA1','#E00025','#032EA1'],[1,2,1]);s.append(sv('path',{d:'M17 28 h26 v-3 h-2 v-4 h-2 l-2-6 -2 2 -2-6 -1 0 -2 6 -2-2 -2 6 h-2 v4 h-2 z',fill:'#fff',stroke:'#000','stroke-width':.5}));break;
    case 'mm':stripes(['#FECB00','#34B233','#EA2839'],[1,1,1]);s.append(sv('polygon',{points:star(30,22,14,5.5,5),fill:'#fff'}));break;
    case 'us':for(let i=0;i<13;i++)r(0,i*40/13,60,40/13+.1,i%2?'#fff':'#B22234');r(0,0,24,40/13*7,'#3C3B6E');
      for(let y=0;y<4;y++)for(let x=0;x<5;x++)s.append(sv('circle',{cx:2.6+x*4.7,cy:2.8+y*5.8,r:.9,fill:'#fff'}));break;
    case 'kr':r(0,0,60,40,'#fff');s.append(sv('path',{d:'M20 20 a10 10 0 0 1 20 0 a5 5 0 0 1 -10 0 a5 5 0 0 0 -10 0z',fill:'#CD2E3A'}),sv('path',{d:'M20 20 a10 10 0 0 0 20 0 a5 5 0 0 0 -10 0 a5 5 0 0 1 -10 0z',fill:'#0047A0'}));
      [[8,7,-34],[52,7,34],[8,33,34],[52,33,-34]].forEach(([x,y,a])=>{const g=sv('g',{transform:`translate(${x} ${y}) rotate(${a})`});for(let i=0;i<3;i++)g.append(sv('rect',{x:-5,y:-3.4+i*2.6,width:10,height:1.6,fill:'#000'}));s.append(g);});break;
    case 'cn':r(0,0,60,40,'#DE2910');s.append(sv('polygon',{points:star(10,10,6,2.3,5),fill:'#FFDE00'}));[[20,4],[24,8],[24,14],[20,18]].forEach(([x,y])=>s.append(sv('polygon',{points:star(x,y,2,.8,5),fill:'#FFDE00'})));break;
  }
  return s;}
/* kadar: CONTOH anggaran RM1 ≈ … (berubah setiap hari; guru boleh ubah dalam makmal) */
const NEG=[
  {k:'my',n:'Malaysia',m:'ringgit',kod:'RM',r:1,dp:2,st:.01,fx:'#2F6FD0'},
  {k:'sg',n:'Singapura',m:'dolar Singapura',kod:'SGD',r:.30,dp:2,st:.01,fx:'#C8102E'},
  {k:'bn',n:'Brunei',m:'dolar Brunei',kod:'BND',r:.30,dp:2,st:.01,fx:'#B48F00'},
  {k:'th',n:'Thailand',m:'baht',kod:'THB',r:7.7,dp:1,st:.1,fx:'#7A3E9D'},
  {k:'id',n:'Indonesia',m:'rupiah',kod:'IDR',r:3800,dp:0,st:10,fx:'#C0392B'},
  {k:'ph',n:'Filipina',m:'peso',kod:'PHP',r:13,dp:1,st:.1,fx:'#1F4FA8'},
  {k:'vn',n:'Vietnam',m:'dong',kod:'VND',r:6000,dp:0,st:10,fx:'#2E8B57'},
  {k:'la',n:'Laos',m:'kip',kod:'LAK',r:5000,dp:0,st:10,fx:'#B03A2E'},
  {k:'kh',n:'Kemboja',m:'riel',kod:'KHR',r:950,dp:0,st:1,fx:'#8E5B2B'},
  {k:'mm',n:'Myanmar',m:'kyat',kod:'MMK',r:480,dp:0,st:1,fx:'#2C7A3F'},
  {k:'us',n:'Amerika Syarikat',m:'dolar AS',kod:'USD',r:.23,dp:2,st:.01,fx:'#3C6E47',lain:1},
  {k:'kr',n:'Korea Selatan',m:'won',kod:'KRW',r:320,dp:0,st:1,fx:'#4A5A8C',lain:1},
  {k:'cn',n:'China',m:'yuan (renminbi)',kod:'CNY',r:1.7,dp:2,st:.01,fx:'#C0392B',lain:1}];
SC.u4asing=function(opt,K){css();const {el}=K;
  const st={k:'th',rm:10};const rates={};NEG.forEach(c=>rates[c.k]=c.r);
  const grid=el('div',{class:'u4-flags'});const big=el('div',{class:'u4-big'});const conv=el('div',{class:'mk-card',style:{width:'min(100%,38em)'}});
  K.root.append(grid,big,conv,el('p',{class:'mk-note',html:'⚠️ Kadar di sini ialah <b>contoh anggaran</b>. Nilai mata wang berubah setiap hari. Semak kadar pertukaran semasa (bank atau internet) dan ubah kadar di atas.'}));
  const btns={};
  NEG.forEach(c=>{const b=el('button',{type:'button',class:'u4-fl'+(c.lain?' lain':''),'aria-pressed':'false'},flag(K,c.k),el('span',{text:c.n}));b.onclick=()=>{st.k=c.k;tour=-1;paint();};btns[c.k]=b;grid.append(b);});
  const inBox=el('div',{class:'u4-in'});
  const sRM=K.stepper('RM',{min:1,max:100,val:st.rm,into:inBox,fn:v=>{st.rm=v;paintConv();}});
  let tour=-1;
  const C=()=>NEG.find(c=>c.k===st.k);
  function paint(){const c=C();Object.keys(btns).forEach(k=>btns[k].setAttribute('aria-pressed',String(k===st.k)));
    big.replaceChildren(flag(K,c.k,'f'),el('div',{class:'u4-info',html:`Negara: <b>${c.n}</b>${c.lain?' (bukan ASEAN)':' (ASEAN)'}<br>Mata wang: <b>${c.m}</b> <span class="mk-chipv" style="--c:${c.fx}">${c.kod}</span>`}));
    if(c.k==='my'){conv.replaceChildren(el('h3',{text:'Ringgit Malaysia'}),K.row(noteSvg(K,DEN[5]),el('b',{text:'RM1 = 100 sen ='}),coinSvg(K,DEN[6]),coinSvg(K,DEN[6])));}
    else{const rBox=el('div',{class:'u4-in'});rBox.append(el('b',{text:'Contoh kadar: RM1 ≈'}));
      K.stepper('',{min:c.st,max:+(c.r*3).toFixed(2),step:c.st,val:rates[c.k],into:rBox,fn:x=>{rates[c.k]=x;paintConv();}});rBox.append(el('b',{text:c.m}));
      conv.replaceChildren(el('h3',{html:`Berapakah nilai RM dalam ${c.m}?`}),rBox,inBox,out);paintConv();}
    K.say(c.k==='my'?'Mata wang Malaysia ialah <b>ringgit</b> (RM). RM1 = 100 sen.':`Mata wang ${c.n} ialah <b>${c.m}</b>. Ubah nilai RM untuk melihat anggaran dalam ${c.m}.`,'yes');}
  const out=el('div',{class:'mk-col'});
  function paintConv(){const c=C();if(c.k==='my')return;
    const rate=rates[c.k],v0=Math.round(st.rm*rate*Math.pow(10,c.dp))/Math.pow(10,c.dp),v=v0,vd=Number.isInteger(v0)?null:c.dp;
    const notes=el('div',{class:'u4-cv'});const n=Math.min(st.rm,5);for(let i=0;i<n;i++)notes.append(noteSvg(K,DEN[5]));if(st.rm>5)notes.append(el('span',{text:'… ('+st.rm+' keping)'}));
    const fx=el('div',{class:'u4-fx',style:{background:c.fx}},el('span',{text:K.fmt(v,vd)}),el('small',{text:c.m}));
    out.replaceChildren(el('div',{class:'u4-cv'},notes,el('span',{style:{fontSize:'1.6em'},text:'≈'}),fx),
      el('p',{class:'u4-sum',html:`RM${st.rm} ≈ ${st.rm} × ${K.fmt(rate,c.dp||null)} = <b>${K.fmt(v,vd)} ${c.m}</b>`}));
    sRM.set(st.rm,true);}
  const ASEAN=NEG.filter(c=>!c.lain);
  const api={
    setOpt(o){if(o.negara&&NEG.some(c=>c.k===o.negara))st.k=o.negara;if(o.rm)st.rm=o.rm;tour=-1;paint();K.stepLabel('👣 Langkah 1/'+ASEAN.length);},
    random(){st.k=K.pick(NEG.filter(c=>c.k!=='my')).k;st.rm=K.pick([1,2,5,10,20,50,100]);paint();},
    step(){tour=(tour+1)%ASEAN.length;st.k=ASEAN[tour].k;paint();const c=C();
      K.say(`${tour+1}. <b>${c.n}</b> → <b>${c.m}</b>.`+(tour===ASEAN.length-1?' Itulah 10 negara ASEAN!':''),'yes');K.stepLabel(tour===ASEAN.length-1?'✅ Selesai':'👣 Langkah '+(tour+2)+'/'+ASEAN.length);},
    reset(){st.k='my';tour=-1;paint();K.stepLabel('👣 Langkah 1/'+ASEAN.length);},
    challenge(){const c=K.pick(ASEAN.filter(x=>x.k!=='my')),rev=Math.random()<.4;
      const mOnly=x=>x.m.replace(/ (Singapura|Brunei)$/,'');
      if(!rev){const ans=mOnly(c),o=new Set([ans]);K.shuffle(ASEAN.filter(x=>mOnly(x)!==ans)).forEach(x=>{if(o.size<4)o.add(mOnly(x));});
        K.ask({sayQ:'Pilih jawapan anda.',q:`Apakah mata wang negara <b>${c.n}</b>?`,choices:K.shuffle([...o]),ans,hint:'Klik bendera negara itu dalam makmal.',reveal:ans,onRight:()=>{st.k=c.k;paint();},onReveal:()=>{st.k=c.k;paint();},next:()=>api.challenge()});}
      else{const ok=ASEAN.filter(x=>mOnly(x)===mOnly(c)).map(x=>x.n),o=new Set([c.n]);K.shuffle(ASEAN.filter(x=>!ok.includes(x.n))).forEach(x=>{if(o.size<4)o.add(x.n);});
        K.ask({sayQ:'Pilih jawapan anda.',q:`Mata wang <b>${mOnly(c)}</b> digunakan di negara …`,choices:K.shuffle([...o]),ans:ok,hint:'Klik bendera negara ASEAN satu demi satu.',reveal:ok.join(' / '),onRight:()=>{st.k=c.k;paint();},onReveal:()=>{st.k=c.k;paint();},next:()=>api.challenge()});}}
  };
  return api;};

/* =====================================================================
   5. SIMPANAN (keperluan & kehendak, tabung simpanan)
   ===================================================================== */
const BRG=[['🍚','makanan',1],['👕','pakaian',1],['🏠','tempat tinggal',1],['💧','air bersih',1],['💊','ubat',1],['📚','buku sekolah',1],['🎒','beg sekolah',1],
  ['📱','telefon pintar',0],['🎮','permainan video',0],['⌚','jam tangan mewah',0],['🤖','robot mainan',0],['👟','kasut berjenama',0],['🍦','aiskrim',0],['🎧','fon kepala',0]];
const IDAM=[['🚲','basikal'],['🎒','beg baharu'],['⚽','bola sepak'],['📗','set buku cerita'],['🎸','gitar'],['🛼','kasut roda']];
SC.u4simpan=function(opt,K){css();const {el,sv}=K;
  const st={mode:'pilih',set:[],simpan:15,kali:8,harga:95,tempoh:'minggu',idam:IDAM[1]};
  const area=el('div',{class:'mk-col',style:{width:'100%'}});K.root.append(area);
  const setMode=K.seg([['pilih','Keperluan / kehendak'],['tabung','Tabung simpanan']],st.mode,v=>{st.mode=v;build();});
  const tw=el('span',{class:'u4-in'});K.ctl.append(tw);
  const setT=K.seg([['minggu','Setiap minggu'],['bulan','Setiap bulan']],st.tempoh,v=>{st.tempoh=v;if(st.mode==='tabung')build();},tw);
  /* ---- mod pilih ---- */
  let sel=null,placed={},tray=null,jars={},pi=0;
  function newSet(){const a=K.shuffle(BRG.filter(b=>b[2])).slice(0,3),b=K.shuffle(BRG.filter(x=>!x[2])).slice(0,3);st.set=K.shuffle(a.concat(b));}
  function buildPilih(){placed={};sel=null;pi=0;if(!st.set.length)newSet();
    tray=el('div',{class:'u4-tray2'});
    const mk=(k,t,sub,pv)=>{const j=el('div',{class:'u4-jar '+pv,role:'button',tabindex:'0','aria-label':t},el('b',{text:t}),el('small',{text:sub}),el('div',{class:'in'}));
      j.onclick=()=>drop(k);j.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();drop(k);}};jars[k]=j;return j;};
    area.replaceChildren(K.card('Barang (klik satu barang, kemudian klik balang)',tray),el('div',{class:'u4-jars'},mk(1,'🧺 Keperluan','barang yang mesti ada untuk hidup','pv-puluh'),mk(0,'🎁 Kehendak','barang yang diingini, boleh hidup tanpanya','pv-ratus')));
    st.set.forEach((b,i)=>{const t=el('button',{type:'button',class:'u4-tk'},el('span',{class:'e',text:b[0]}),el('span',{class:'n',text:b[1]}));t.dataset.i=i;
      t.onclick=()=>{if(placed[i]!=null)return;tray.querySelectorAll('.u4-tk').forEach(x=>x.classList.remove('sel'));sel=i;t.classList.add('sel');K.say(`<b>${b[1]}</b>: keperluan atau kehendak? Klik balang yang betul.`);};tray.append(t);});
    K.stepLabel('👣 Langkah 1/6');K.say('Klik satu barang, kemudian klik balang <b>Keperluan</b> atau <b>Kehendak</b>.');}
  function drop(k,auto){if(sel==null){K.say('Klik satu barang dahulu.','no');return;}const b=st.set[sel],t=tray.querySelector(`[data-i="${sel}"]`);
    if(b[2]===k){placed[sel]=k;t.classList.remove('sel');t.classList.add('ok');jars[k].querySelector('.in').append(t);sel=null;
      const n=Object.keys(placed).length;
      if(n>=st.set.length){K.say(`Semua betul! Keperluan diutamakan sebelum kehendak. ${K.pick(K.PRAISE)}`,'yes');if(!auto){K.star(1);K.celebrate();}K.stepLabel('✅ Selesai');}
      else K.say(k?`Betul! <b>${b[1]}</b> ialah keperluan, kita perlukannya untuk hidup.`:`Betul! <b>${b[1]}</b> ialah kehendak, seronok dimiliki tetapi tidak wajib.`,'yes');}
    else{t.classList.remove('bad');void t.offsetWidth;t.classList.add('bad');K.say(k?`Hmm, bolehkah kita hidup tanpa <b>${b[1]}</b>? Cuba balang lain.`:`<b>${b[1]}</b> sangat penting untuk hidup. Cuba balang lain.`,'no');}}
  /* ---- mod tabung ---- */
  let wk=0,chart=null,eqs=null,inp=null;
  function buildTabung(){wk=0;const T=st.tempoh;
    inp=el('div',{class:'u4-in'});
    const a=K.stepper('Simpan RM',{min:1,max:200,val:st.simpan,into:inp,fn:v=>{st.simpan=v;draw();}});
    const b=K.stepper(T==='bulan'?'Bilangan bulan':'Bilangan minggu',{min:1,max:12,val:st.kali,into:inp,fn:v=>{st.kali=v;draw();}});
    const c=K.stepper('Harga '+st.idam[1]+': RM',{min:1,max:2000,val:st.harga,into:inp,fn:v=>{st.harga=v;draw();}});
    chart=el('div',{style:{width:'100%',display:'flex',justifyContent:'center'}});eqs=el('div',{class:'u4-work mk-card'});
    const cc=K.card(`Simpanan terkumpul ${st.idam[0]}`,chart);cc.style.width='min(100%,40em)';area.replaceChildren(inp,cc,eqs);inp._s=[a,b,c];draw();}
  function draw(show){K.cancel();const T=st.tempoh,n=st.kali,s=st.simpan,H=st.harga,tot=s*n;
    inp._s[0].set(s,true);inp._s[1].set(n,true);inp._s[2].set(H,true);
    const W=640,Ht=250,L=56,B=210,top=24,ymax=Math.max(tot,H)*1.12,Y=v=>B-(B-top)*v/ymax,bw=Math.min(40,(W-L-20)/n*.62),X=i=>L+((W-L-20)/n)*(i+.5);
    const g=sv('svg',{class:'u4-chart',viewBox:`0 0 ${W} ${Ht}`,role:'img','aria-label':'Graf simpanan'});
    g.append(sv('line',{class:'ax',x1:L,y1:B,x2:W-10,y2:B}),sv('line',{class:'ax',x1:L,y1:top-8,x2:L,y2:B}));
    const tick=[5,10,20,50,100,200,500,1000].find(t=>ymax/t<=6)||1000;for(let v=0;v<=ymax;v+=tick)g.append(sv('text',{x:L-8,y:Y(v)+5,'text-anchor':'end','font-size':13,text:'RM'+K.fmt(v)}));
    const k=show==null?wk:show;
    for(let i=0;i<n;i++){const v=s*(i+1);g.append(sv('text',{x:X(i),y:B+18,'text-anchor':'middle','font-size':12,text:String(i+1)}));
      if(i<k){const rr=sv('rect',{class:'bar'+(i===k-1&&show==null?' new':''),x:X(i)-bw/2,y:Y(v),width:bw,height:B-Y(v),rx:4});g.append(rr);if(n<=8||i===k-1)g.append(sv('text',{x:X(i),y:Y(v)-5,'text-anchor':'middle','font-size':12,text:'RM'+K.fmt(v)}));}}
    g.append(sv('text',{x:(L+W)/2,y:Ht-2,'text-anchor':'middle','font-size':13,fill:'var(--paper-muted)',text:T==='bulan'?'bulan':'minggu'}));
    g.append(sv('line',{class:'tgt',x1:L,y1:Y(H),x2:W-10,y2:Y(H)}),sv('text',{x:L+6,y:Y(H)-6,'text-anchor':'start','font-size':14,fill:'var(--op-sub)',text:st.idam[0]+' RM'+K.fmt(H)}));
    chart.replaceChildren(g);
    const q=Math.floor(H/s),r=H%s,need=r?q+1:q;
    const lines=[`Simpanan = RM${s} × ${n} = <b>RM${K.fmt(tot)}</b>`,
      tot>=H?`Cukup! Baki selepas membeli ${st.idam[1]}: RM${K.fmt(tot)} − RM${K.fmt(H)} = <b>RM${K.fmt(tot-H)}</b>`:`Belum cukup. Perlu lagi: RM${K.fmt(H)} − RM${K.fmt(tot)} = <b>RM${K.fmt(H-tot)}</b>`,
      `Berapa ${T} diperlukan? RM${K.fmt(H)} ÷ RM${s} = ${q}${r?` baki ${r} → perlu <b>${need} ${T}</b>`:` → <b>${q} ${T}</b>`}`];
    const full=(show==null?wk:show)>=n;
    eqs.replaceChildren(el('h3',{text:'Jalan kira'}),...lines.map(x=>el('p',{class:full?'on':'',html:x})));
    K.stepLabel(full?'✅ Selesai':'👣 Langkah '+(wk+1)+'/'+n);
    if(show==null&&!full&&wk===0)K.say(`Simpan <b>RM${s}</b> setiap ${T}. Tekan 👣 Langkah untuk memasukkan wang ke tabung satu ${T} demi satu ${T}.`);}
  function build(){setMode(st.mode);setT(st.tempoh);tw.style.display=st.mode==='tabung'?'':'none';if(st.mode==='pilih')buildPilih();else buildTabung();}
  const api={
    setOpt(o){if(o.mode)st.mode=o.mode;if(o.simpan)st.simpan=o.simpan;if(o.kali)st.kali=o.kali;if(o.harga)st.harga=o.harga;if(o.tempoh)st.tempoh=o.tempoh;
      if(o.harga&&o.harga>=300)st.idam=IDAM[0];build();},
    random(){if(st.mode==='pilih'){newSet();buildPilih();return;}st.simpan=K.pick([2,5,10,15,20,25,30,50]);st.kali=K.rand(4,12);st.idam=K.pick(IDAM);st.harga=st.simpan*K.rand(3,12)+(Math.random()<.4?K.rand(1,st.simpan-1):0);buildTabung();},
    step(){if(st.mode==='pilih'){const i=st.set.findIndex((b,j)=>placed[j]==null);if(i<0){newSet();buildPilih();return;}
        sel=i;tray.querySelector(`[data-i="${i}"]`).classList.add('sel');drop(st.set[i][2],true);const n=Object.keys(placed).length;if(n<6)K.stepLabel('👣 Langkah '+(n+1)+'/6');return;}
      if(wk>=st.kali){wk=0;draw();return;}wk++;draw();
      const T=st.tempoh,v=st.simpan*wk;
      if(wk>=st.kali){K.say(`Selepas ${st.kali} ${T}, simpanan ialah <b>RM${K.fmt(v)}</b>. ${v>=st.harga?'Cukup untuk membeli '+st.idam[1]+'! 🎉':'Belum cukup untuk '+st.idam[1]+'.'}`,'yes');}
      else K.say(`${T.charAt(0).toUpperCase()+T.slice(1)} ${wk}: RM${st.simpan} × ${wk} = <b>RM${K.fmt(v)}</b>.`+(v>=st.harga&&v-st.simpan<st.harga?` Sudah melepasi harga ${st.idam[1]}!`:''));},
    reset(){if(st.mode==='pilih'){buildPilih();return;}wk=0;draw();},
    challenge(){if(st.mode==='pilih'){const b=K.pick(BRG);K.ask({sayQ:'Pilih jawapan anda.',q:`${b[0]} <b>${b[1]}</b> ialah …`,choices:['Keperluan','Kehendak'],ans:b[2]?'Keperluan':'Kehendak',
        hint:'Bolehkah kita hidup tanpa barang ini?',reveal:b[2]?'Keperluan':'Kehendak',next:()=>api.challenge()});return;}
      const s=K.pick([5,10,15,20,25,50]),n=K.rand(3,10),T=st.tempoh,type=Math.random()<.5;
      if(type){K.ask({sayQ:'Kira dan masukkan jawapan anda.',q:`Danial menyimpan <b>RM${s}</b> setiap ${T}. Berapakah simpanannya selepas <b>${n} ${T}</b>?`,ans:s*n,pre:'RM',hint:`RM${s} × ${n}`,reveal:'RM'+K.fmt(s*n),
          onReveal:()=>{st.simpan=s;st.kali=n;buildTabung();wk=n;draw();},next:()=>api.challenge()});}
      else{const H=s*n;K.ask({sayQ:'Kira dan masukkan jawapan anda.',q:`Harga ${st.idam[1]} ialah <b>RM${K.fmt(H)}</b>. Siti menyimpan <b>RM${s}</b> setiap ${T}. Berapa ${T} dia perlu menyimpan?`,ans:n,unit:T,hint:`RM${K.fmt(H)} ÷ RM${s}`,reveal:n+' '+T,
          onReveal:()=>{st.simpan=s;st.kali=n;st.harga=H;buildTabung();wk=n;draw();},next:()=>api.challenge()});}}
  };
  return api;};
})();
