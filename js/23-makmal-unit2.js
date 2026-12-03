/* ================= MAKMAL UNIT 2: TAMBAH, TOLAK, DARAB DAN BAHAGI =================
   u2mesin  : Mesin Operasi (rujukan kit). Pilih + − × ÷, ubah nombor, lihat bentuk lazim langkah demi langkah,
              gambar blok / kumpulan / garis nombor, dan Cuba sendiri.
              so: {op:'+'|'-'|'*'|'/', a, b, view:'lazim'|'gambar'|'garis'}
   u2tiga   : Tiga Nombor. Tambah tiga nombor, tolak berturut-turut dan operasi bergabung tambah & tolak,
              dikira dalam dua bentuk lazim bersambung (seperti buku).
              so: {mode:'++'|'--'|'+-'|'-+', a, b, c}
   u2cara   : 4 Cara Darab. Nombor yang sama dikira dengan Cara 1 lazim, Cara 2 kekisi, Cara 3 jadual cerakin,
              Cara 4 hasil darab separa (atau semua sekali gus).
              so: {a, b(2–9), cara:0|1|2|3|4}   (0 = semua cara)
   u2sifir  : Sifir & Kongsi. × : susunan titik, tambah berulang, lompatan garis nombor dan senarai sifir 2–9.
              ÷ : kongsi sama rata ke dalam kumpulan (dengan baki) atau kumpul & tolak berulang.
              so: {op:'*', t(2–9), n(1–10)} | {op:'/', a(1–81), b(2–9), mode:'kongsi'|'kumpul'}
   u2anu    : Nombor Hilang (anu). □ di hadapan / di tengah untuk + − × ÷, cerita situasi, model bar,
              operasi songsang dengan bentuk lazim dan semakan.
              so: {op, pos:0|1, k (nombor diketahui), c (jawapan ayat matematik)}
   u2cerita : Cerita Masalah. Cerita harian Malaysia untuk setiap operasi, model bar, langkah
              Fahami → Rancang → Laksana (bentuk lazim) → Semak.
              so: {op, a, b, i (nombor cerita 0–3)} */
(function(){
'use strict';
const SC=window.__SCENES;if(!SC)return;

/* ---------------- gaya & pembantu dikongsi ---------------- */
const PN=['sa','puluh','ratus','ribu','puluh ribu'],PVK=['sa','puluh','ratus','ribu','ribu'];
function css(){if(document.getElementById('mku2'))return;const s=document.createElement('style');s.id='mku2';s.textContent=`
.u2-wide{width:100%;max-width:40em}
.mk-steps.u2-wide{max-width:36em}
.u2-hid{opacity:0!important}
.u2-new{animation:u2pop .45s cubic-bezier(.3,1.6,.6,1) both;transform-box:fill-box;transform-origin:center}
@keyframes u2pop{0%{transform:scale(.4);opacity:0}100%{transform:none;opacity:1}}
.u2-dim{opacity:.45;filter:blur(3px)}
.u2-work{align-items:stretch}
.u2-work>.mk-card{transition:opacity .3s,filter .3s;display:flex;flex-direction:column;align-items:center}
.u2-work .mk-lz{font-size:1.3em}
.u2-arrow{align-self:center;font-size:1.8em;font-weight:700;color:var(--paper-muted)}
.u2-badge{display:inline-flex;align-items:center;justify-content:center;width:1.45em;height:1.45em;border-radius:50%;background:var(--pv-ratus);color:#fff;font-size:.95em;margin-right:.25em}
.u2-lat{max-width:100%;height:auto;overflow:visible}
.u2-lat text{font-family:var(--display);font-weight:700;fill:var(--paper-ink)}
.u2-lat .hd{font-size:26px}.u2-lat .hd.b{fill:var(--op-mul)}
.u2-lat .cell{fill:var(--card);stroke:var(--paper-ink);stroke-width:2}
.u2-lat .cell.b{fill:var(--pv-ratus-s)}
.u2-lat .dg{stroke:var(--paper-muted);stroke-width:2}.u2-lat .dg.ext{stroke-dasharray:4 4}
.u2-lat .pt{font-size:21px;fill:var(--pv-puluh)}.u2-lat .po{font-size:21px;fill:var(--pv-sa)}
.u2-lat .band{fill:var(--foil);opacity:.35}
.u2-lat .ans{font-size:27px;fill:var(--pv-ratus)}.u2-lat .ans.z{fill:var(--paper-muted);opacity:.45}
.u2-lat .cy{font-size:15px;fill:var(--pv-pt)}
.u2-lat .ln{stroke:var(--pv-ratus);stroke-width:3}
table.u2-box{border-collapse:separate;border-spacing:5px;font-family:var(--display);font-weight:700;font-size:1.2em;text-align:center}
table.u2-box th,table.u2-box td{padding:.25em .6em;border-radius:10px;min-width:2.3em;border:2px solid var(--c,var(--card-line))}
table.u2-box th{background:var(--cs,var(--card));color:var(--c,var(--paper-ink))}
table.u2-box th.op{color:var(--op-mul);font-size:1.15em}
table.u2-box th.bv{background:var(--pv-ratus-s);color:var(--op-mul);border-color:var(--op-mul)}
table.u2-box td{background:var(--card);color:var(--pv-ratus)}
.u2-sum{font-family:var(--display);font-weight:700;font-size:1.05em;text-align:center;margin-top:.3em}
.u2-sum b{color:var(--pv-ratus)}
.u2-lz{font-size:1.5em}
.u2-all{display:grid;grid-template-columns:repeat(auto-fit,minmax(14em,1fr));gap:.6em;width:100%;max-width:44em}
.u2-all>.mk-card{display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:.78em}
.u2-all .mk-lz{font-size:1.35em}
.u2-arr{display:flex;flex-direction:column;gap:.22em}
.u2-arow{display:flex;align-items:center;gap:.4em;opacity:.3;transition:opacity .25s}
.u2-arow.on{opacity:1}
.u2-rn{font-size:.7em;color:var(--paper-muted);min-width:1.4em;text-align:right}
.u2-dots{display:flex;gap:.2em}
.u2-dots i{width:.85em;height:.85em;border-radius:50%;background:var(--pv-ratus-s);border:2px solid var(--op-mul)}
.u2-arow.on .u2-dots i{background:var(--op-mul)}
.u2-arow b{min-width:2em;font-size:.9em;color:var(--op-mul);visibility:hidden}
.u2-arow.on b{visibility:visible}
.u2-sifir{display:grid;grid-template-columns:1fr 1fr;gap:.3em}
.u2-fact{font-family:var(--display);font-weight:600;font-size:.85em;border:2px solid var(--card-line);background:var(--paper);color:var(--paper-ink);border-radius:10px;padding:.2em .5em;cursor:pointer;white-space:nowrap}
.u2-fact:hover{border-color:var(--op-mul)}
.u2-fact.on{background:var(--op-mul);border-color:var(--op-mul);color:#fff}
.u2-pool{min-height:1.6em}
.u2-pool .mk-items{max-width:18em}
.mk-card.u2-rem{border-color:var(--op-sub);background:var(--pv-pt-s)}
.u2-plate .mk-items{max-width:5.2em}
.u2-grows{display:flex;flex-direction:column;gap:.25em;align-items:flex-start}
.u2-grow{display:flex;align-items:center;gap:.5em;border:2.5px dashed transparent;border-radius:999px;padding:.05em .55em;transition:background-color .25s,border-color .25s}
.u2-grow .mk-items{max-width:none;flex-wrap:nowrap}
.u2-grow.on{border-color:var(--op-div);background:var(--pv-ribu-s)}
.u2-grow.on .mk-items{opacity:.35}
.u2-grow b{font-size:.8em;color:var(--op-div);visibility:hidden;white-space:nowrap}
.u2-grow.on b{visibility:visible}
.u2-grow.rem.on{border-color:var(--op-sub);background:var(--pv-pt-s)}
.u2-grow.rem.on .mk-items{opacity:1}
.u2-grow.rem b{color:var(--op-sub)}
.u2-cnt{font-family:var(--display);font-weight:700;font-size:1.05em;text-align:center}
.u2-cnt b{color:var(--op-div);font-size:1.3em}
.u2-bar{width:100%;max-width:34em;height:auto;overflow:visible}
.u2-bar text{font-family:var(--display);font-weight:700;fill:var(--paper-ink);font-size:17px}
.u2-bar .sg{stroke-width:2.5}
.u2-bar .sg.a{fill:var(--pv-ratus-s);stroke:var(--pv-ratus)}
.u2-bar .sg.b{fill:var(--pv-puluh-s);stroke:var(--pv-puluh)}
.u2-bar .sg.q{fill:var(--foil-soft);stroke:var(--foil);stroke-dasharray:7 4}
.u2-bar .sg.out{fill:var(--pv-pt-s);stroke:var(--op-sub);stroke-dasharray:7 4}
.u2-bar .sg.rem{fill:var(--card);stroke:var(--paper-muted)}
.u2-bar .sg.gap{fill:none;stroke:none}
.u2-bar .br{fill:none;stroke:var(--paper-ink);stroke-width:2.5;stroke-linecap:round}
.u2-bar .bt{font-size:19px}.u2-bar .bb{font-size:15px;fill:var(--paper-muted)}
.u2-story{font-family:var(--body);font-size:1em;line-height:1.5;max-width:34em;text-align:left;margin:0}
.u2-story .u2-n{font-family:var(--display);color:var(--pv-ratus);background:var(--pv-ratus-s);border-radius:6px;padding:0 .22em;white-space:nowrap}
.u2-story .q{display:block;margin-top:.35em;font-weight:700}
.u2-anu{font-size:.85em;color:var(--paper-muted);margin:.3em 0 0}
.u2-anu b{color:var(--foil)}
.u2-ans{font-family:var(--display);font-weight:700;font-size:1.1em;color:var(--op-add);text-align:center}
.u2-plan{font-family:var(--body);font-size:.95em;text-align:center}
.u2-plan b{color:var(--pv-ratus)}
.mk-step.u2-sm{font-size:.95em}
`;document.head.append(s);}
/* pelangkah: tukar had tanpa mencetuskan fn (elak bina berganda) */
function setLim(s,o,v){s.setValues(null);s.setMin(-1e9);s.setMax(1e9);s.set(v,true);if(o.values)s.setValues(o.values);else{s.setMin(o.min);s.setMax(o.max);}}
/* langkah generik: elemen dengan data-s="k" muncul pada langkah k (data-only: hanya pada langkah k) */
function seqApi(root,texts){let k=0;
  function paint(anim){root.querySelectorAll('[data-s]').forEach(e=>{const s=+e.getAttribute('data-s'),vis=e.hasAttribute('data-only')?s===k:s<=k;
    e.classList.toggle('u2-hid',!vis);e.classList.remove('u2-new');if(anim&&vis&&s===k&&k>0){void e.getBoundingClientRect();e.classList.add('u2-new');}});}
  const api={el:root,n:texts.length-1,onStep:null,get k(){return k;},text:i=>texts[i==null?k:i]||'',
    step(){if(k>=api.n)return false;k++;paint(true);api.onStep&&api.onStep(k,texts[k]);return true;},
    all(){k=api.n;paint(false);api.onStep&&api.onStep(k,texts[k]);},
    reset(){k=0;paint(false);api.onStep&&api.onStep(0,'');},done:()=>k>=api.n};
  paint(false);return api;}
/* model bar: segs [{v,t,kind:'a'|'b'|'q'|'out'|'rem'|'gap'}], top = label kurungan atas, bottom = nota bawah */
function barModel(K,o){const W=620,L=12,R=W-12,Y=52,BH=44,H=Y+BH+(o.bottom?40:14);
  const tot=o.segs.reduce((s,x)=>s+Math.max(+x.v||0,0),0)||1;
  let ws=o.segs.map(x=>x.kind==='gap'?34:Math.max(54,(R-L)*(Math.max(+x.v||0,0))/tot));const f=(R-L)/ws.reduce((a,b)=>a+b,0);ws=ws.map(w=>w*f);
  const s=K.sv('svg',{class:'u2-bar',viewBox:`0 0 ${W} ${H}`,role:'img','aria-label':'Model bar'});
  const m=(L+R)/2,y0=Y-8,y1=Y-22;
  s.append(K.sv('path',{class:'br',d:`M${L} ${y0} Q${L} ${y1} ${L+12} ${y1} H${m-12} Q${m} ${y1} ${m} ${y1-10} Q${m} ${y1} ${m+12} ${y1} H${R-12} Q${R} ${y1} ${R} ${y0}`}),
    K.sv('text',{class:'bt',x:m,y:y1-16,'text-anchor':'middle',text:o.top}));
  let x=L;o.segs.forEach((g,i)=>{const w=ws[i];s.append(K.sv('rect',{class:'sg '+g.kind,x:x+1.5,y:Y,width:Math.max(4,w-3),height:BH,rx:9}),
    K.sv('text',{x:x+w/2,y:Y+BH/2+6,'text-anchor':'middle',text:g.t==null?'':g.t}));x+=w;});
  if(o.bottom)s.append(K.sv('text',{class:'bb',x:m,y:Y+BH+28,'text-anchor':'middle',text:o.bottom}));
  return s;}
/* n segmen sama (maks 10 dilukis) */
function eqSegs(n,t,kind,fmt){if(n<=10)return Array.from({length:n},()=>({v:1,t,kind}));
  return [{v:1,t,kind},{v:1,t,kind},{v:1,t,kind},{v:.5,t:'…',kind:'gap'},{v:1,t,kind}];}
const NAMES=['Amir','Mei Ling','Kavitha','Hafiz','Siti','Ravi','Ah Kow','Farah','Aiman','Nurul'];
const ITEMS=[['guli','biji'],['setem','keping'],['buku cerita','buah'],['kuih','biji'],['pensel','batang'],['kad bergambar','keping'],['limau','biji'],['manik','biji']];

SC.u2mesin=function(opt,K){
  const {el,fmt,rand,pick,OPS}=K;
  const MB=[1,2,3,4,5,6,7,8,9,10,100,1000];/* pendarab / pembahagi */
  const st={op:'+',a:2487,b:3643,view:'lazim'};
  /* had nombor ikut operasi (DSKP Tahun 3: dalam lingkungan 10 000) */
  function fix(){const s=st;
    if(s.op==='+'){s.a=K.clamp(s.a,0,9999);s.b=K.clamp(s.b,0,10000-s.a);}
    else if(s.op==='-'){s.a=K.clamp(s.a,1,10000);s.b=K.clamp(s.b,0,s.a);}
    else if(s.op==='*'){if(!MB.includes(s.b))s.b=7;s.a=K.clamp(s.a,0,Math.floor(10000/s.b));}
    else{if(!MB.includes(s.b))s.b=5;s.a=K.clamp(s.a,0,10000);}}
  /* ---- susun atur ---- */
  const top=el('div',{class:'mk-row'});
  const opBox=el('div');const nums=el('div',{class:'mk-row'});
  top.append(opBox);K.root.append(top,nums);
  const setOp=K.ops(['+','-','*','/'],st.op,v=>{st.op=v;fix();syncSteppers();build();},opBox);
  const sa=K.stepper('',{min:0,max:9999,val:st.a,big:true,into:nums,fn:v=>{st.a=v;fix();syncSteppers();build();}});
  const opLbl=el('span',{class:'mk-eq'},el('span',{class:'o'}));nums.append(opLbl);
  const sb=K.stepper('',{min:0,max:9999,val:st.b,big:true,into:nums,fn:v=>{st.b=v;fix();syncSteppers();build();}});
  const eqBox=el('div');const view=el('div',{class:'mk-col'});K.root.append(eqBox,view);
  const setView=K.seg([['lazim','Bentuk lazim'],['gambar','Gambar'],['garis','Garis nombor']],st.view,v=>{st.view=v;build();});
  function syncSteppers(){const md=st.op==='*'||st.op==='/';
    opLbl.firstChild.className='o '+OPS[st.op].c;opLbl.firstChild.textContent=OPS[st.op].s;
    sa.setMax(st.op==='*'?Math.floor(10000/st.b):st.op==='+'?9999:10000);sa.set(st.a,true);
    /* × dan ÷ : nombor kedua daripada senarai 1–9, 10, 100, 1000 */
    if(md){sb.setValues(MB);}else{sb.setValues(null);sb.setMax(st.op==='+'?10000-st.a:st.a);}sb.set(st.b,true);}

  let lz=null,eqn=null;
  function build(){K.cancel();
    const s=st,O=OPS[s.op];
    eqn=K.eq([s.a,s.op,s.b,'=',{box:'?'}]);eqBox.replaceChildren(eqn);
    lz=K.lazim({op:s.op,a:s.a,b:s.b});
    view.replaceChildren();K.stepLabel();
    if(s.view==='lazim'){
      const box=K.stepsBox(lz);view.append(K.card(O.n+' secara bentuk lazim',lz.el),box);
      lz.onStep=(k,t)=>{box.innerHTML=k?`<span class="k">${k}/${lz.n}</span>`+t:'Tekan <b>👣 Langkah</b> untuk melihat jalan kira satu demi satu.';
        K.stepLabel(lz.done()?'✅ Selesai':'👣 Langkah '+(k+1)+'/'+lz.n);
        if(lz.done()){eqn.fill(0,lz.answerText);K.say(`<b>${fmt(s.a)} ${O.s} ${fmt(s.b)} = ${lz.answerText}</b>. ${pick(K.PRAISE)}`,'yes');}};
      K.say(`Mari ${O.n.toLowerCase()} <b>${fmt(s.a)}</b> ${O.s} <b>${fmt(s.b)}</b>. Mula dari lajur <b>${s.op==='/'?'paling kiri':'sa'}</b>. Tekan 👣 Langkah.`);
      K.stepLabel('👣 Langkah 1/'+lz.n);
    }else if(s.view==='gambar')picture();else line();
  }
  /* ---- gambar ---- */
  function picture(){const s=st;
    if(s.op==='+'){const c={};['ribu','ratus','puluh','sa'].forEach((k,i)=>{const v=[1000,100,10,1][i];c[k]=Math.floor(s.a/v)%10+Math.floor(s.b/v)%10;});
      const total=K.blocks(s.a+s.b,{anim:true});
      view.append(K.row(K.card(fmt(s.a),K.blocks(s.a)),el('span',{class:'mk-eq'},el('span',{class:'o add',text:'+'})),K.card(fmt(s.b),K.blocks(s.b))),
        K.card('Gabungkan semua blok',K.blocks(c,{max:20})),
        K.card('Kumpul semula (10 sa = 1 puluh, 10 puluh = 1 ratus, 10 ratus = 1 ribu)',total));
      eqn.fill(0,s.a+s.b);K.say('Gabungkan blok yang sama. Jika ada <b>10 atau lebih</b>, tukar 10 blok kecil kepada 1 blok besar.');}
    else if(s.op==='-'){/* blok selepas pinjam, yang dikeluarkan dipudarkan */
      const da=[1,10,100,1000].map(v=>Math.floor(s.a/v)%10),db=[1,10,100,1000].map(v=>Math.floor(s.b/v)%10),t=da.slice();
      for(let p=0;p<4;p++)if(t[p]<db[p]){let j=p+1;while(t[j]===0)j++;t[j]--;for(let m=j-1;m>p;m--)t[m]+=9;t[p]+=10;}
      const names=['sa','puluh','ratus','ribu'],box=el('div',{class:'mk-blocks'});
      [3,2,1,0].forEach(p=>{const k=names[p];const one=K.blocks({[k]:t[p]},{places:[k],max:20}).firstChild;
        const svgs=one.querySelectorAll('svg');for(let i=0;i<db[p]&&i<svgs.length;i++)svgs[svgs.length-1-i].classList.add('out');
        one.querySelector('i').textContent=t[p]+' − '+db[p]+' = '+(t[p]-db[p]);box.append(one);});
      view.append(K.card('Mula dengan '+fmt(s.a),K.blocks(s.a)),K.card('Pinjam jika tidak cukup, kemudian keluarkan '+fmt(s.b)+' (blok pudar)',box),K.card('Baki',K.blocks(s.a-s.b,{anim:true})));
      eqn.fill(0,s.a-s.b);K.say('Jika blok tidak cukup, <b>pinjam</b>: tukar 1 blok besar kepada 10 blok kecil.');}
    else if(s.op==='*'){
      if(s.b<=9&&s.a<=999){const g=el('div',{class:'mk-groups'});for(let i=0;i<s.b;i++){const c=el('div',{class:'mk-grp mk-pop'});c.style.animationDelay=(i*.08)+'s';c.append(K.blocks(s.a,{places:s.a>=100?['ratus','puluh','sa']:['puluh','sa'],max:9}),el('b',{text:'kumpulan '+(i+1)}));g.append(c);}
        view.append(K.card(`${s.b} kumpulan, setiap kumpulan ${fmt(s.a)}`,g),K.card('Jumlah',K.blocks(s.a*s.b,{anim:true})));
        K.say(`<b>${fmt(s.a)} × ${s.b}</b> bermaksud ${s.b} kumpulan ${fmt(s.a)}. Tambah berulang: ${Array(Math.min(s.b,9)).fill(fmt(s.a)).join(' + ')}.`);}
      else if(s.b>=10){view.append(K.card('Darab dengan '+fmt(s.b),K.pvTable(s.a,{nilai:false}),el('div',{class:'mk-eq',text:'↓'}),K.pvTable(s.a*s.b,{nilai:false})));
        K.say(`Darab dengan ${fmt(s.b)}: setiap digit beralih <b>${String(s.b).length-1} tempat</b> ke kiri.`);}
      else{view.append(el('p',{class:'mk-note',text:'Gambar kumpulan dipaparkan untuk nombor hingga 999. Kecilkan nombor pertama atau tekan Contoh baharu.'}));}
      eqn.fill(0,s.a*s.b);}
    else{
      if(s.a<=60&&s.b<=9&&s.b>0){const q=Math.floor(s.a/s.b),r=s.a%s.b,ic=pick(K.ICONS);
        view.append(K.card(`${s.a} biji dikongsi sama banyak kepada ${s.b} kumpulan`,K.groups(s.b,q,ic,{rem:r,anim:true})));
        K.say(`Setiap kumpulan dapat <b>${q}</b>${r?`, baki <b>${r}</b> kerana tidak cukup untuk semua kumpulan`:''}.`);}
      else{view.append(el('p',{class:'mk-note',html:'Gambar kumpulan dipaparkan untuk nombor hingga 60 dibahagi 1–9.'}),K.btn('Guna contoh kecil',()=>{st.a=rand(12,60);st.b=rand(2,9);syncSteppers();build();},'',view));}
      eqn.fill(0,lz.answerText);}
  }
  /* ---- garis nombor (lompat ikut nilai tempat) ---- */
  function line(){const s=st;
    if(s.op!=='+'&&s.op!=='-'){
      if(s.op==='*'&&s.b<=9&&s.a*s.b<=100){const nl=K.numberLine({min:0,max:Math.max(10,Math.ceil(s.a*s.b/10)*10),tick:1,label:s.a*s.b>50?10:5});view.append(K.card(`${s.b} lompatan ${s.a}`,nl));
        K.run(async()=>{for(let i=0;i<s.b;i++){await nl.hop(i*s.a,(i+1)*s.a,'+'+s.a,'var(--op-mul)',380);}eqn.fill(0,s.a*s.b);K.say(`${s.b} lompatan ${s.a} sampai ke <b>${s.a*s.b}</b>.`,'yes');});}
      else if(s.op==='/'&&s.b<=9&&s.a<=100&&s.b>0){const q=Math.floor(s.a/s.b),r=s.a%s.b;const nl=K.numberLine({min:0,max:Math.max(10,Math.ceil(s.a/10)*10),tick:1,label:s.a>50?10:5});view.append(K.card(`Lompat ke belakang ${s.b}-${s.b} dari ${s.a}`,nl));
        K.run(async()=>{for(let i=0;i<q;i++){await nl.hop(s.a-i*s.b,s.a-(i+1)*s.b,'−'+s.b,'var(--op-div)',330);}eqn.fill(0,lz.answerText);K.say(`${q} lompatan${r?', baki '+r:''}. Jadi ${s.a} ÷ ${s.b} = <b>${lz.answerText}</b>.`,'yes');});}
      else view.append(el('p',{class:'mk-note',text:'Garis nombor dipaparkan untuk darab dan bahagi dengan nombor kecil (hingga 100). Pilih Bentuk lazim atau kecilkan nombor.'}));
      return;}
    const sign=s.op==='+'?1:-1,res=s.a+sign*s.b;
    const parts=[1000,100,10,1].map(v=>Math.floor(s.b/v)%10*v).filter(Boolean);
    const lo=Math.min(s.a,res),hi=Math.max(s.a,res),span=Math.max(10,hi-lo);
    const tick=[1,2,5,10,20,50,100,200,500,1000,2000].find(t=>span/t<=12)||1000;
    const min=Math.floor(lo/tick)*tick,max=Math.max(Math.ceil(hi/tick)*tick,min+tick);
    const nl=K.numberLine({min,max,tick,label:tick});view.append(K.card(`Mula di ${fmt(s.a)}, lompat ${s.op==='+'?'ke hadapan':'ke belakang'} ikut nilai tempat`,nl));
    nl.mark(s.a,fmt(s.a),'var(--pv-ratus)');
    K.run(async()=>{let x=s.a;for(const p of parts){const y=x+sign*p;await nl.hop(x,y,(sign>0?'+':'−')+fmt(p),sign>0?'var(--op-add)':'var(--op-sub)',520);x=y;await K.wait(120);}
      nl.mark(res,fmt(res),'var(--pv-pt)');eqn.fill(0,res);K.say(`Lompat ${parts.map(p=>fmt(p)).join(', ')}. Sampai di <b>${fmt(res)}</b>.`,'yes');});
  }
  /* ---- soalan rawak ---- */
  function gen(op){
    if(op==='+'){const a=rand(1000,6999);return {a,b:rand(100,Math.min(2999,9999-a))};}
    if(op==='-'){const a=rand(2000,9999);return {a,b:rand(100,a-1)};}
    if(op==='*'){const b=pick([2,3,4,5,6,7,8,9,9,8,7,6,10,100,1000]);return {a:rand(b>=10?2:12,Math.min(b>=1000?9:b>=100?99:b>=10?999:1200,Math.floor(10000/b))),b};}
    const b=pick([2,3,4,5,6,7,8,9,10,100]);const q=rand(b>=10?2:12,Math.floor(9999/b));return {a:q*b+(Math.random()<.35?rand(1,b-1):0),b};}
  const api={
    setOpt(o){Object.assign(st,{op:o.op||st.op,a:o.a!=null?o.a:st.a,b:o.b!=null?o.b:st.b,view:o.view||st.view});
      if(o.op&&o.a==null){const g=gen(st.op);st.a=g.a;st.b=g.b;}
      fix();setOp(st.op);setView(st.view);syncSteppers();build();},
    random(){Object.assign(st,gen(st.op));fix();syncSteppers();build();},
    step(){if(st.view!=='lazim'){st.view='lazim';setView('lazim');build();}lz.step();},
    reset(){build();},
    challenge(){const op=st.op,g=gen(op),z=K.lazim({op,a:g.a,b:g.b});
      K.ask({q:K.eq([g.a,op,g.b,'=',{box:'?'}]),ans:op==='/'&&z.rem?[z.answerText,z.answerText.replace(' baki ','b')]:z.result,keys:op==='/'?[' baki ']:[],
        hint:op==='+'?'Mula dari lajur sa. Ingat kumpul semula.':op==='-'?'Mula dari lajur sa. Pinjam jika digit atas lebih kecil.':op==='*'?'Darab setiap digit, mula dari sa.':'Bahagi dari digit paling kiri. Tulis baki jika ada (gunakan butang baki).',
        reveal:z.answerText,onReveal:()=>{Object.assign(st,g);st.view='lazim';setView('lazim');syncSteppers();build();},next:()=>api.challenge()});}
  };
  return api;
};

/* =============== u2tiga : Tiga Nombor (tambah tiga nombor, tolak berturut-turut, operasi bergabung) =============== */
SC.u2tiga=function(opt,K){
  css();const {el,fmt,rand,OPS,clamp}=K;
  const MODES={'++':['+','+'],'--':['-','-'],'+-':['+','-'],'-+':['-','+']};
  const NAMA={'++':'Tambah tiga nombor','--':'Tolak berturut-turut','+-':'Tambah, kemudian tolak','-+':'Tolak, kemudian tambah'};
  const st={mode:'++',a:3893,b:46,c:4509};
  const ap=(x,o,y)=>o==='+'?x+y:x-y;
  function fix(){const [p,q]=MODES[st.mode]||MODES['++'];st.a=clamp(Math.round(st.a)||0,1,9999);
    const bMax=p==='+'?10000-st.a:st.a;st.b=clamp(Math.round(st.b)||0,0,bMax);
    const r=ap(st.a,p,st.b),cMax=q==='+'?10000-r:r;st.c=clamp(Math.round(st.c)||0,0,cMax);return {bMax,cMax};}
  const setMode=K.seg(Object.keys(MODES).map(m=>[m,{'++':'+ +','--':'− −','+-':'+ −','-+':'− +'}[m]+' '+NAMA[m]]),st.mode,v=>{st.mode=v;Object.assign(st,gen(v));sync();build();});
  const nums=el('div',{class:'mk-row'});
  const sa=K.stepper('',{min:1,max:9999,val:st.a,big:true,into:nums,fn:v=>{st.a=v;sync();build();}});
  const o1=el('span',{class:'mk-eq'},el('span',{class:'o'}));nums.append(o1);
  const sb=K.stepper('',{min:0,max:9999,val:st.b,big:true,into:nums,fn:v=>{st.b=v;sync();build();}});
  const o2=el('span',{class:'mk-eq'},el('span',{class:'o'}));nums.append(o2);
  const sc=K.stepper('',{min:0,max:9999,val:st.c,big:true,into:nums,fn:v=>{st.c=v;sync();build();}});
  const eqBox=el('div'),work=el('div',{class:'mk-row u2-work'}),box=el('div',{class:'mk-steps u2-wide'}),tip=el('p',{class:'mk-note'});
  K.root.append(nums,eqBox,work,box,tip);
  function sync(){const L=fix(),[p,q]=MODES[st.mode];
    [[o1,p],[o2,q]].forEach(([e,o])=>{e.firstChild.className='o '+OPS[o].c;e.firstChild.textContent=OPS[o].s;});
    setLim(sa,{min:1,max:9999},st.a);setLim(sb,{min:0,max:L.bMax},st.b);setLim(sc,{min:0,max:L.cMax},st.c);}
  let z1=null,z2=null,eqn=null;
  function build(){K.cancel();const [p,q]=MODES[st.mode],r=ap(st.a,p,st.b),fin=ap(r,q,st.c);
    eqn=K.eq([st.a,p,st.b,q,st.c,'=',{box:'?'}]);eqBox.replaceChildren(eqn);
    z1=K.lazim({op:p,a:st.a,b:st.b});z2=K.lazim({op:q,a:r,b:st.c});
    const c1=K.card('<span class="u2-badge">1</span>'+fmt(st.a)+' '+OPS[p].s+' '+fmt(st.b),z1.el);
    const c2=K.card('<span class="u2-badge">2</span>Hasil langkah 1 '+OPS[q].s+' '+fmt(st.c),z2.el);c2.classList.add('u2-dim');
    work.replaceChildren(c1,el('div',{class:'u2-arrow',text:'➜'}),c2);
    const N=z1.n+z2.n,lab=()=>K.stepLabel(z2.done()?'✅ Selesai':'👣 Langkah '+(z1.k+z2.k+1)+'/'+N);
    const intro='Tekan <b>👣 Langkah</b>. Kira <b>dari kiri ke kanan</b>: langkah 1 dahulu, kemudian langkah 2.';
    box.innerHTML=intro;
    z1.onStep=(k,t)=>{box.innerHTML=k?`<span class="k">Langkah 1 · ${k}/${z1.n}</span>`+t:intro;lab();
      if(z1.done()){c2.classList.remove('u2-dim');K.say(`Langkah 1 selesai: <b>${fmt(r)}</b>. Bawa ${fmt(r)} ke langkah 2, kemudian ${q==='+'?'tambah':'tolak'} <b>${fmt(st.c)}</b>.`,'yes');}};
    z2.onStep=(k,t)=>{box.innerHTML=`<span class="k">Langkah 2 · ${k}/${z2.n}</span>`+t;lab();
      if(z2.done()){eqn.fill(0,fin);K.say(`<b>${fmt(st.a)} ${OPS[p].s} ${fmt(st.b)} ${OPS[q].s} ${fmt(st.c)} = ${fmt(fin)}</b>. ${K.pick(K.PRAISE)}`,'yes');}};
    tip.innerHTML=st.mode==='++'?'Tambah tiga nombor: tambah dua nombor dahulu, kemudian tambah nombor ketiga.':st.mode==='--'?'Tolak berturut-turut: tolak nombor kedua dahulu, kemudian tolak nombor ketiga daripada bakinya.':'Operasi bergabung tambah dan tolak: kira mengikut urutan <b>dari kiri ke kanan</b>.';
    K.say(`${NAMA[st.mode]}. Mula dengan <b>${fmt(st.a)} ${OPS[p].s} ${fmt(st.b)}</b>. Tekan 👣 Langkah.`);lab();}
  function gen(m){
    if(m==='++'){const a=rand(1000,5999),b=Math.random()<.3?rand(12,99):rand(100,2499);return {a,b,c:rand(100,Math.min(3999,9999-a-b))};}
    if(m==='--'){const a=rand(4000,9999),b=Math.random()<.3?rand(12,999):rand(1000,Math.floor(a/2));return {a,b,c:rand(100,a-b-1)};}
    if(m==='+-'){const a=rand(200,5999),b=rand(100,3999);return {a,b,c:rand(100,a+b-1)};}
    const a=rand(2000,9999),b=rand(100,a-100);return {a,b,c:rand(100,Math.min(3999,9999-(a-b)))};}
  const api={
    setOpt(o){if(o.mode&&MODES[o.mode])st.mode=o.mode;
      if(o.a!=null){['a','b','c'].forEach(k=>{if(o[k]!=null)st[k]=o[k];});}else if(o.mode)Object.assign(st,gen(st.mode));
      setMode(st.mode);sync();build();},
    random(){Object.assign(st,gen(st.mode));sync();build();},
    step(){if(!z1.done())z1.step();else z2.step();},
    reset(){build();},
    challenge(){const m=st.mode,g=gen(m),[p,q]=MODES[m],ans=ap(ap(g.a,p,g.b),q,g.c);
      K.ask({q:K.eq([g.a,p,g.b,q,g.c,'=',{box:'?'}]),ans,hint:'Kira dua langkah dari kiri ke kanan. Langkah 1: '+fmt(g.a)+' '+OPS[p].s+' '+fmt(g.b)+' = '+fmt(ap(g.a,p,g.b))+'.',
        reveal:fmt(ans),onReveal:()=>{Object.assign(st,g);sync();build();},next:()=>api.challenge()});}
  };
  return api;
};

/* =============== u2cara : 4 Cara Darab =============== */
SC.u2cara=function(opt,K){
  css();const {el,sv,fmt,rand,pick}=K;
  const B=[2,3,4,5,6,7,8,9];
  const NM={1:'Cara 1: Bentuk lazim',2:'Cara 2: Kaedah kekisi',3:'Cara 3: Jadual cerakin',4:'Cara 4: Hasil darab separa'};
  const st={a:145,b:7,cara:1};
  function fix(){if(!B.includes(st.b))st.b=7;st.a=K.clamp(Math.round(st.a)||1,1,Math.floor(10000/st.b));if(![0,1,2,3,4].includes(+st.cara))st.cara=1;st.cara=+st.cara;}
  const nums=el('div',{class:'mk-row'});
  const sa=K.stepper('',{min:1,max:9999,val:st.a,big:true,into:nums,fn:v=>{st.a=v;fix();sync();build();}});
  nums.append(el('span',{class:'mk-eq'},el('span',{class:'o mul',text:'×'})));
  const sb=K.stepper('',{values:B,val:st.b,big:true,into:nums,fn:v=>{st.b=v;fix();sync();build();}});
  const eqBox=el('div'),view=el('div',{class:'mk-col u2-wide'});K.root.append(nums,eqBox,view);
  const setC=K.seg([[1,'Cara 1 Lazim'],[2,'Cara 2 Kekisi'],[3,'Cara 3 Cerakin'],[4,'Cara 4 Separa'],[0,'Semua cara']],st.cara,v=>{st.cara=+v;build();});
  function sync(){setLim(sa,{min:1,max:Math.floor(10000/st.b)},st.a);sb.set(st.b,true);}
  /* ---- Cara 2: kekisi ---- */
  function cara2(a,b){const ds=String(a).split('').map(Number),n=ds.length,s=64,L=78,T=50,W=L+(n+1)*s+14,H=T+s+64;
    const g=sv('svg',{class:'u2-lat',viewBox:`0 0 ${W} ${H}`,width:W,height:H,role:'img','aria-label':'Kaedah kekisi'});
    const texts=[''],bands=[];
    for(let j=0;j<=n;j++){const i=n-1-j;let p;
      if(j===0)p=[[L+i*s,T+s],[L+(i+1)*s,T],[L+(i+1)*s,T+s]];
      else if(j===n)p=[[L,T],[L+s,T],[L,T+s]];
      else p=[[L+i*s,T+s],[L+(i+1)*s,T],[L+(i+2)*s,T],[L+(i+1)*s,T+s]];
      bands[j]=sv('polygon',{class:'band',points:p.map(q=>q.join(',')).join(' ')});g.append(bands[j]);}
    for(let i=0;i<=n;i++)g.append(sv('rect',{class:i===n?'cell b':'cell',x:L+i*s,y:T,width:s,height:s}));
    for(let i=0;i<n;i++)g.append(sv('line',{class:'dg',x1:L+i*s,y1:T+s,x2:L+(i+1)*s,y2:T}),sv('line',{class:'dg ext',x1:L+i*s,y1:T+s,x2:L+i*s-20,y2:T+s+20}));
    ds.forEach((d,i)=>g.append(sv('text',{class:'hd',x:L+(i+.5)*s,y:T-14,'text-anchor':'middle',text:d})));
    g.append(sv('text',{class:'hd b',x:L+(n+.5)*s,y:T+s/2+9,'text-anchor':'middle',text:b}));
    for(let i=n-1;i>=0;i--){const d=ds[i],pr=d*b,t=Math.floor(pr/10),o=pr%10,k=texts.length,x=L+i*s;
      g.append(sv('text',{class:'pt',x:x+s*.3,y:T+s*.43,'text-anchor':'middle','data-s':k,text:t}),sv('text',{class:'po',x:x+s*.71,y:T+s*.88,'text-anchor':'middle','data-s':k,text:o}));
      texts.push(`<span class="k">Petak ${PN[n-1-i]}</span>${d} × ${b} = <b>${pr}</b>. Tulis <b>${t}</b> di atas garis serong dan <b>${o}</b> di bawahnya.`);}
    let carry=0;const ax=j=>j<n?L+(n-1-j+.5)*s:L-s*.45;
    for(let j=0;j<=n;j++){const i=n-1-j,terms=[];if(j<n)terms.push(ds[i]*b%10);if(j>0)terms.push(Math.floor(ds[i+1]*b/10));
      const sum=terms.reduce((x,y)=>x+y,0)+carry,k=texts.length,dg=sum%10,lead=j===n&&sum===0;
      g.append(sv('text',{class:'ans'+(lead?' z':''),x:ax(j),y:T+s+46,'text-anchor':'middle','data-s':k,text:dg}));
      bands[j].setAttribute('data-s',k);bands[j].setAttribute('data-only','');
      if(sum>=10&&j<n)g.append(sv('text',{class:'cy',x:ax(j+1)+15,y:T+s+26,'text-anchor':'middle','data-s':k,text:'1'}));
      const parts=terms.map(String).concat(carry?['<b>'+carry+'</b>']:[]);
      texts.push(lead?`<span class="k">Jalur ${j+1}</span>Tiada nilai (0). Sifar di hadapan tidak perlu ditulis.`:
        parts.length<2?`<span class="k">Jalur ${j+1}</span>Jalur serong paling kanan hanya ada <b>${sum}</b>. Tulis <b>${dg}</b>.`:
        `<span class="k">Jalur ${j+1}</span>Tambah mengikut jalur serong: ${parts.join(' + ')} = <b>${sum}</b>. Tulis <b>${dg}</b>${sum>=10?', kumpul semula <b>1</b> ke jalur sebelah kiri':''}.`);
      carry=Math.floor(sum/10);}
    const k=texts.length,lead0=String(a*b).length<=n;
    g.append(sv('line',{class:'ln',x1:(lead0?ax(n-1):ax(n))-16,y1:T+s+54,x2:ax(0)+16,y2:T+s+54,'data-s':k}));
    texts.push(`Baca jawapan dari kiri ke kanan: ${fmt(a)} × ${b} = <b>${fmt(a*b)}</b>.`);
    return seqApi(g,texts);}
  /* ---- Cara 3: jadual cerakin ---- */
  function cara3(a,b){const ds=String(a).split('').map(Number),n=ds.length,parts=[];ds.forEach((d,i)=>{const v=d*Math.pow(10,n-1-i);if(v)parts.push(v);});
    const texts=['',`Cerakinkan ${fmt(a)} mengikut nilai tempat: <b>${parts.map(v=>fmt(v)).join(' + ')}</b>.`];
    const t=el('table',{class:'u2-box'}),h=el('tr'),r=el('tr');
    h.append(el('th',{class:'op',text:'×'}));r.append(el('th',{class:'bv',text:b}));
    parts.forEach(v=>h.append(el('th',{class:'pv-'+PVK[String(v).length-1],'data-s':1,text:fmt(v)})));
    parts.forEach(v=>{const k=texts.length;r.append(el('td',{'data-s':k,text:fmt(v*b)}));texts.push(`${fmt(v)} × ${b} = <b>${fmt(v*b)}</b>`);});
    t.append(h,r);const k=texts.length,sum=parts.map(v=>fmt(v*b)).join(' + ');
    const s=el('div',{class:'u2-sum','data-s':k,html:`${fmt(a)} × ${b} = ${sum}<br>= <b>${fmt(a*b)}</b>`});
    texts.push(parts.length>1?`Tambah semua hasil darab: ${sum} = <b>${fmt(a*b)}</b>.`:`Hanya satu bahagian, jadi jawapannya <b>${fmt(a*b)}</b>.`);
    return seqApi(el('div',{class:'mk-col'},t,s),texts);}
  /* ---- Cara 4: hasil darab separa ---- */
  function cara4(a,b){const res=a*b,W=Math.max(String(res).length,String(a).length)+1;
    const g=el('div',{class:'mk-lz u2-lz',role:'img','aria-label':'Hasil darab separa'});g.style.gridTemplateColumns=`repeat(${W},auto)`;
    const cells={};const C=(r,c,t,cls,s,oc)=>{const d=el('div',{class:'c '+(cls||''),text:t});d.style.gridRow=r+1;d.style.gridColumn=c+1;if(s)d.setAttribute('data-s',s);if(oc)d.style.setProperty('--oc',oc);g.append(d);cells[r+','+c]=d;return d;};
    const col=p=>W-1-p;
    String(a).split('').reverse().forEach((d,p)=>C(0,col(p),d,'pv-'+PVK[p]));
    for(let c=0;c<W;c++)C(1,c,c===0?'×':c===W-1?String(b):'',c===0?'ul op':'ul',0,c===0?'var(--op-mul)':null);
    let r=2;const texts=[''],parts=[];
    String(a).split('').reverse().map(Number).forEach((d,p)=>{if(!d)return;const v=d*Math.pow(10,p),part=v*b,k=texts.length;parts.push(part);
      String(part).split('').reverse().forEach((x,q)=>C(r,col(q),x,'ans',k));
      texts.push(`<span class="k">${PN[p]}</span>${fmt(v)} × ${b} = <b>${fmt(part)}</b>. Tulis di baris baharu.`);r++;});
    const lr=r-1,kl=texts.length-1;
    for(let c=0;c<W;c++){const x=cells[lr+','+c];if(x)x.classList.add('ul');else C(lr,c,c===0&&parts.length>1?'+':'',c===0?'ul op':'ul',kl,c===0?'var(--op-add)':null);}
    const k=texts.length;String(res).split('').reverse().forEach((x,q)=>C(r,col(q),x,'ans dl',k));
    for(let c=0;c<W;c++)if(!cells[r+','+c])C(r,c,'','dl',k);
    texts.push(parts.length>1?`Tambah hasil darab separa: ${parts.map(v=>fmt(v)).join(' + ')} = <b>${fmt(res)}</b>.`:`Hasil darab ialah <b>${fmt(res)}</b>.`);
    return seqApi(g,texts);}
  const MAKE={1:(a,b)=>K.lazim({op:'*',a,b}),2:cara2,3:cara3,4:cara4};
  const TIP={1:b=>'Cara 1: darab setiap digit dengan '+b+', mula dari lajur <b>sa</b>. Ingat kumpul semula.',
    2:()=>'Cara 2 (kekisi): darab dalam setiap petak, kemudian <b>tambah mengikut jalur serong</b>.',
    3:()=>'Cara 3: pecahkan nombor kepada ribu, ratus, puluh dan sa. Darab setiap bahagian, kemudian tambah.',
    4:()=>'Cara 4: darab setiap nilai tempat secara berasingan, kemudian <b>tambah hasil darab separa</b>.'};
  let cur=null,eqn=null;
  function build(){K.cancel();fix();view.replaceChildren();const a=st.a,b=st.b,res=a*b;
    eqn=K.eq([a,'*',b,'=',{box:'?'}]);eqBox.replaceChildren(eqn);
    if(!st.cara){cur=null;const grid=el('div',{class:'u2-all'});
      [1,2,3,4].forEach(i=>{const m=MAKE[i](a,b);m.all();grid.append(K.card(NM[i],m.el));});
      view.append(grid);eqn.fill(0,res);K.stepLabel('👣 Mula Cara 1');
      K.say(`Empat cara, satu jawapan: <b>${fmt(a)} × ${b} = ${fmt(res)}</b>. Cara mana kegemaran anda?`,'yes');return;}
    cur=MAKE[st.cara](a,b);const box=K.stepsBox(cur);const prev=cur.onStep;
    cur.onStep=(k,t)=>{prev&&prev(k,t);K.stepLabel(cur.done()?'✅ Selesai':'👣 Langkah '+(k+1)+'/'+cur.n);
      if(cur.done()){eqn.fill(0,res);K.say(`<b>${fmt(a)} × ${b} = ${fmt(res)}</b>. Cuba cara lain, jawapannya tetap sama!`,'yes');}};
    view.append(K.card(NM[st.cara],cur.el),box);K.stepLabel('👣 Langkah 1/'+cur.n);K.say(TIP[st.cara](b));}
  function gen(){const b=pick(B),r=Math.random();const max=Math.floor(9999/b);
    return {a:r<.25?rand(12,99):r<.65?rand(100,999):rand(1000,Math.max(1000,Math.min(max,2400))),b};}
  const api={
    setOpt(o){if(o.a!=null)st.a=o.a;if(o.b!=null)st.b=o.b;if(o.cara!=null)st.cara=+o.cara;fix();setC(st.cara);sync();build();},
    random(){Object.assign(st,gen());fix();sync();build();},
    step(){if(!cur){st.cara=1;setC(1);build();}cur.step();},
    reset(){build();},
    challenge(){const g=gen();fix();
      K.ask({q:K.eq([g.a,'*',g.b,'=',{box:'?'}]),ans:g.a*g.b,hint:'Pilih mana-mana cara. Darab setiap nilai tempat dengan '+g.b+', kemudian tambah.',
        reveal:fmt(g.a*g.b),onReveal:()=>{Object.assign(st,g);if(!st.cara)st.cara=1;fix();setC(st.cara);sync();build();},next:()=>api.challenge()});}
  };
  return api;
};

/* =============== u2sifir : Sifir & Kongsi (× tambah berulang, ÷ kongsi sama rata / kumpul) =============== */
SC.u2sifir=function(opt,K){
  css();const {el,fmt,rand,pick}=K;
  const ICS=['🍎','🍬','⚽','🐟','🌸','⭐','🧁','🎈','🥚','🍪','🍊','🥭'];
  const st={op:'*',t:6,n:4,a:40,b:5,mode:'kongsi',ic:'🍎'};
  const top=el('div',{class:'mk-row'});K.root.append(top);
  const setOp=K.ops(['*','/'],st.op,v=>{st.op=v;controls();build();},top);
  const ctl=el('div',{class:'mk-row'}),eqBox=el('div'),view=el('div',{class:'mk-col u2-wide'}),box=el('div',{class:'mk-steps u2-wide'});
  K.root.append(ctl,eqBox,view,box);
  let s1=null,s2=null,setMode=null;
  function fix(){st.t=K.clamp(st.t|0,2,9);st.n=K.clamp(st.n|0,1,10);st.a=K.clamp(st.a|0,1,81);st.b=K.clamp(st.b|0,2,9);if(st.mode!=='kumpul')st.mode='kongsi';}
  function controls(){ctl.replaceChildren();fix();
    if(st.op==='*'){s1=K.stepper('Kumpulan',{min:1,max:10,val:st.n,big:true,into:ctl,fn:v=>{st.n=v;build();}});
      ctl.append(el('span',{class:'mk-eq'},el('span',{class:'o mul',text:'×'})));
      s2=K.stepper('Sifir',{min:2,max:9,val:st.t,big:true,into:ctl,fn:v=>{st.t=v;build();}});setMode=null;}
    else{s1=K.stepper('Objek',{min:1,max:81,val:st.a,big:true,into:ctl,fn:v=>{st.a=v;build();}});
      ctl.append(el('span',{class:'mk-eq'},el('span',{class:'o div',text:'÷'})));
      s2=K.stepper(st.mode==='kongsi'?'Kumpulan':'Saiz kumpulan',{min:2,max:9,val:st.b,big:true,into:ctl,fn:v=>{st.b=v;build();}});
      const sg=el('div',{class:'mk-row'});ctl.append(sg);
      setMode=K.seg([['kongsi','🤲 Kongsi sama rata'],['kumpul','⭕ Kumpul &amp; tolak berulang']],st.mode,v=>{st.mode=v;controls();build();},sg);}}
  let k=0,N=0,paint=()=>{},eqn=null,ans='';
  const speed=()=>K.clamp(Math.round(2600/Math.max(N,1)),140,520);
  function autoplay(){K.run(async()=>{await K.wait(450);for(let i=k+1;i<=N;i++){paint(i,true);await K.wait(speed());}});}
  function build(){K.cancel();fix();view.replaceChildren();box.innerHTML='';
    if(st.op==='*')mul();else if(st.mode==='kongsi')share();else grp();
    autoplay();}
  /* ---- darab: susunan titik + lompatan + sifir ---- */
  function mul(){const {n,t}=st,res=n*t;eqn=K.eq([n,'*',t,'=',{box:'?'}]);eqBox.replaceChildren(eqn);ans=res;
    const arr=el('div',{class:'u2-arr'}),rows=[];
    for(let i=0;i<n;i++){const d=el('div',{class:'u2-dots'});for(let j=0;j<t;j++)d.append(el('i'));
      const r=el('div',{class:'u2-arow'},el('span',{class:'u2-rn',text:i+1}),d,el('b',{text:fmt((i+1)*t)}));rows.push(r);arr.append(r);}
    const nl=K.numberLine({min:0,max:10*t,tick:t,label:t,h:110});
    const list=el('div',{class:'u2-sifir'});
    for(let i=1;i<=10;i++){const b=el('button',{type:'button',class:'u2-fact'+(i===n?' on':''),html:`${i} × ${t} = <b>${i*t}</b>`});b.onclick=()=>{st.n=i;s1&&s1.set(i,true);build();};list.append(b);}
    view.append(K.row(K.card(`${n} kumpulan, setiap kumpulan ${t}`,arr),K.card('Sifir '+t+' (klik untuk tukar)',list)),K.card(`Lompat ${t}-${t} pada garis nombor`,nl));
    N=n;k=0;
    paint=(kk,anim)=>{k=kk;rows.forEach((r,i)=>r.classList.toggle('on',i<k));nl.clear();
      for(let i=0;i<k;i++){const f=i*t,g=(i+1)*t,ms=anim&&i===k-1?Math.min(380,speed()-40):1;K.run(()=>nl.hop(f,g,'+'+t,'var(--op-mul)',ms));}
      box.innerHTML=k?`<span class="k">${k}/${N}</span>Tambah berulang: ${Array(k).fill(t).join(' + ')} = <b>${k*t}</b>`+(k===N?` → <b>${n} × ${t} = ${res}</b>`:''):'Darab ialah <b>tambah berulang</b>. Perhatikan setiap kumpulan ditambah.';
      K.stepLabel(k>=N?'✅ Selesai':'👣 Tambah '+t+' ('+(k+1)+'/'+N+')');
      if(k>=N){eqn.fill(0,res);K.say(`<b>${n} × ${t} = ${res}</b>. ${n} kumpulan ${t} sama dengan ${res}.`,'yes');}};
    paint(0);K.say(`<b>${n} × ${t}</b> bermaksud <b>${n} kumpulan ${t}</b>. Lihat titik bertambah satu kumpulan demi satu kumpulan.`);}
  /* ---- bahagi: kongsi sama rata ---- */
  function share(){const {a,b,ic}=st,q=Math.floor(a/b),r=a%b;ans=q+(r?' baki '+r:'');
    eqn=K.eq([a,'/',b,'=',{box:'?'}]);eqBox.replaceChildren(eqn);
    const pool=el('div',{class:'u2-pool'}),poolCard=K.card('Belum dikongsi',pool),pl=el('div',{class:'mk-groups'}),plates=[];
    for(let i=0;i<b;i++){const hold=el('div'),lb=el('b',{text:'0'}),g=el('div',{class:'mk-grp u2-plate'},hold,lb);plates.push({hold,lb});pl.append(g);}
    view.append(poolCard,K.card(`${b} kumpulan (kongsi sama banyak)`,pl));
    N=q+1;k=0;
    paint=(kk,anim)=>{k=kk;const given=Math.min(k,q),left=a-given*b,fin=k>=N;
      pool.replaceChildren(left?K.items(left,ic):el('span',{class:'mk-note',text:'Semua sudah dikongsi.'}));
      poolCard.firstChild.innerHTML=fin&&r?`Baki: <b>${r}</b> (tidak cukup untuk ${b} kumpulan)`:'Belum dikongsi: <b>'+left+'</b>';
      poolCard.classList.toggle('u2-rem',fin&&r>0);
      plates.forEach(p=>{const it=K.items(given,ic);if(anim&&given&&k<=q&&it.lastChild)it.lastChild.classList.add('new');p.hold.replaceChildren(it);p.lb.textContent=given;});
      box.innerHTML=!k?`Kongsi <b>${a}</b> objek sama banyak kepada <b>${b}</b> kumpulan. Beri 1 kepada setiap kumpulan, pusingan demi pusingan.`:
        k<=q?`<span class="k">Pusingan ${k}</span>Setiap kumpulan dapat 1 lagi → setiap kumpulan ada <b>${k}</b>. Tinggal <b>${left}</b>.`:
        (r?`<span class="k">Baki</span>Tinggal <b>${r}</b>, kurang daripada ${b}. Tidak cukup untuk semua kumpulan → <b>baki ${r}</b>.`:`<span class="k">Selesai</span>Tiada yang tinggal. Setiap kumpulan dapat <b>${q}</b>.`);
      K.stepLabel(fin?'✅ Selesai':'👣 Pusingan '+(k+1));
      if(fin){eqn.fill(0,ans);K.say(`<b>${a} ÷ ${b} = ${ans}</b>. Setiap kumpulan dapat ${q}${r?`, baki ${r}`:''}.`,'yes');}};
    paint(0);K.say(`Kongsi sama rata: <b>${a} ÷ ${b}</b>. Berapa setiap kumpulan dapat?`);}
  /* ---- bahagi: kumpul & tolak berulang ---- */
  function grp(){const {a,b,ic}=st,q=Math.floor(a/b),r=a%b;ans=q+(r?' baki '+r:'');
    eqn=K.eq([a,'/',b,'=',{box:'?'}]);eqBox.replaceChildren(eqn);
    const rows=[],gs=el('div',{class:'u2-grows'});
    for(let i=0;i<q;i++){const row=el('div',{class:'u2-grow'},K.items(b,ic),el('b',{text:`− ${b}  (${i+1} kali)`}));rows.push(row);gs.append(row);}
    let remRow=null;if(r){remRow=el('div',{class:'u2-grow rem'},K.items(r,ic),el('b',{text:'baki '+r}));gs.append(remRow);}
    const cnt=el('div',{class:'u2-cnt'});
    const nl=K.numberLine({min:0,max:Math.max(10,Math.ceil(a/10)*10),tick:a>50?2:1,label:a>40?10:5,h:110});
    view.append(K.row(K.card(`Kumpulkan ${b}-${b} daripada ${a}`,gs),K.card('Tolak berulang',cnt)),K.card(`Lompat ke belakang ${b}-${b} dari ${a}`,nl));
    N=q+1;k=0;
    paint=(kk,anim)=>{k=kk;const done=Math.min(k,q),left=a-done*b,fin=k>=N;
      rows.forEach((x,i)=>x.classList.toggle('on',i<done));if(remRow)remRow.classList.toggle('on',fin);
      cnt.innerHTML=`Tinggal<br><b>${left}</b><br>Tolak <b>${done}</b> kali`;
      nl.clear();nl.mark(a,String(a),'var(--pv-ratus)');
      for(let i=0;i<done;i++){const f=a-i*b,g=a-(i+1)*b,ms=anim&&i===done-1&&k<=q?Math.min(330,speed()-40):1;K.run(()=>nl.hop(f,g,'−'+b,'var(--op-div)',ms));}
      box.innerHTML=!k?`Tolak <b>${b}</b> berulang kali daripada <b>${a}</b>. Kira berapa kali kita boleh tolak.`:
        k<=q?`<span class="k">${k} kali</span>${a-(k-1)*b} − ${b} = <b>${a-k*b}</b>`:
        (r?`<span class="k">Baki</span>Tinggal <b>${r}</b>, kurang daripada ${b}. Tolak <b>${q} kali</b>, <b>baki ${r}</b>.`:`<span class="k">Selesai</span>Sampai 0. Tolak <b>${q} kali</b>.`);
      K.stepLabel(fin?'✅ Selesai':'👣 Tolak '+b+' ('+(k+1)+'/'+N+')');
      if(fin){eqn.fill(0,ans);K.say(`<b>${a} ÷ ${b} = ${ans}</b>. Kita boleh tolak ${b} sebanyak ${q} kali${r?', baki '+r:''}.`,'yes');}};
    paint(0);K.say(`<b>${a} ÷ ${b}</b>: berapa kumpulan ${b} ada dalam ${a}? Tolak ${b} berulang kali.`);}
  function gen(op){if(op==='*')return {t:rand(2,9),n:rand(2,10)};
    const b=rand(2,9),q=rand(2,Math.min(12,Math.floor(81/b)));let a=q*b;if(Math.random()<.4&&a+b-1<=81)a+=rand(1,b-1);return {a,b,ic:pick(ICS)};}
  const api={
    setOpt(o){const opChange=o.op&&o.op!==st.op;if(o.op==='*'||o.op==='/')st.op=o.op;
      ['t','n','a','b'].forEach(x=>{if(o[x]!=null)st[x]=o[x];});if(o.mode)st.mode=o.mode;
      if(opChange&&o.a==null&&o.t==null)Object.assign(st,gen(st.op));
      setOp(st.op);controls();build();},
    random(){Object.assign(st,gen(st.op));controls();build();},
    step(){K.cancel();paint(k>=N?1:k+1,true);},
    reset(){build();},
    challenge(){const g=gen(st.op);
      if(st.op==='*')K.ask({q:K.eq([g.n,'*',g.t,'=',{box:'?'}]),ans:g.n*g.t,hint:`Sifir ${g.t}: tambah ${g.t} sebanyak ${g.n} kali.`,reveal:String(g.n*g.t),
        onReveal:()=>{Object.assign(st,g);controls();build();},next:()=>api.challenge()});
      else{const q=Math.floor(g.a/g.b),r=g.a%g.b,txt=q+(r?' baki '+r:'');
        K.ask({q:K.eq([g.a,'/',g.b,'=',{box:'?'}]),ans:r?[txt,q+'b'+r]:q,keys:[' baki '],hint:`Fikir sifir ${g.b}: ${g.b} × ? hampir dengan ${g.a}. Jika ada lebihan, tekan "baki".`,reveal:txt,
          onReveal:()=>{Object.assign(st,g);controls();build();},next:()=>api.challenge()});}}
  };
  return api;
};

/* =============== u2anu : Nombor Hilang (anu) =============== */
SC.u2anu=function(opt,K){
  css();const {el,fmt,rand,pick,OPS,clamp}=K;
  const MB=[2,3,4,5,6,7,8,9,10,100,1000],MS=[2,3,4,5,6,7,8,9,10,100,1000];
  const st={op:'+',pos:1,k:24,c:56,who:0,it:0};
  const range=(a,b)=>{const r=[];for(let i=a;i<=b;i++)r.push(i);return r;};
  const near=(arr,v)=>arr.reduce((p,q)=>Math.abs(q-v)<Math.abs(p-v)?q:p,arr[0]);
  const cVals=()=>st.pos?MS.map(m=>st.k*m).filter(v=>v<=10000):range(1,Math.floor(10000/st.k)).map(m=>m*st.k);
  const kVals=()=>range(2,Math.floor(10000/st.c)).map(m=>m*st.c);
  function fix(){const s=st;s.pos=s.pos?1:0;if(!OPS[s.op])s.op='+';s.k=Math.round(+s.k)||1;s.c=Math.round(+s.c)||0;
    if(s.op==='+'){s.k=clamp(s.k,1,9999);s.c=clamp(s.c,s.k,10000);}
    else if(s.op==='-'){if(!s.pos){s.k=clamp(s.k,1,9999);s.c=clamp(s.c,0,10000-s.k);}else{s.k=clamp(s.k,1,10000);s.c=clamp(s.c,0,s.k);}}
    else if(s.op==='*'){s.k=s.pos?clamp(s.k,2,2500):near(MB,s.k);s.c=near(cVals(),s.c);}
    else if(!s.pos){s.k=near(MB,s.k);s.c=clamp(s.c,1,Math.floor(10000/s.k));}
    else{s.c=clamp(s.c,2,5000);s.k=near(kVals(),s.k);}}
  function cfg(){const s=st;
    if(s.op==='+')return {k:{min:1,max:9999},c:{min:s.k,max:10000},lk:'Nombor diketahui',lc:'Hasil tambah'};
    if(s.op==='-')return s.pos?{k:{min:1,max:10000},c:{min:0,max:s.k},lk:'Nombor asal',lc:'Beza'}:{k:{min:1,max:9999},c:{min:0,max:10000-s.k},lk:'Nombor ditolak',lc:'Beza'};
    if(s.op==='*')return {k:s.pos?{min:2,max:2500}:{values:MB},c:{values:cVals()},lk:'Nombor diketahui',lc:'Hasil darab'};
    return s.pos?{k:{values:kVals()},c:{min:2,max:5000},lk:'Nombor dibahagi',lc:'Hasil bahagi'}:{k:{values:MB},c:{min:1,max:Math.floor(10000/s.k)},lk:'Pembahagi',lc:'Hasil bahagi'};}
  function solve(){const {op,pos,k,c}=st;
    if(op==='+')return {x:c-k,inv:{op:'-',a:c,b:k}};
    if(op==='-')return pos?{x:k-c,inv:{op:'-',a:k,b:c}}:{x:c+k,inv:{op:'+',a:c,b:k}};
    if(op==='*')return {x:c/k,inv:{op:'/',a:c,b:k}};
    return pos?{x:k/c,inv:{op:'/',a:k,b:c}}:{x:c*k,inv:{op:'*',a:c,b:k}};}
  const parts=(o,x)=>{const B={box:x==null?'?':x};return o.pos?[o.k,o.op,B,'=',o.c]:[B,o.op,o.k,'=',o.c];};
  /* ---- susun atur ---- */
  const top=el('div',{class:'mk-row'});K.root.append(top);
  const setOp=K.ops(['+','-','*','/'],st.op,v=>{st.op=v;Object.assign(st,gen(v,st.pos));sync();build();},top);
  const pb=el('div',{class:'mk-row'});top.append(pb);
  const setPos=K.seg([['0','□ di hadapan'],['1','□ di tengah']],String(st.pos),v=>{st.pos=+v;Object.assign(st,gen(st.op,st.pos));sync();build();},pb);
  const nums=el('div',{class:'mk-row'});
  const sk=K.stepper('Nombor',{min:1,max:9999,val:st.k,into:nums,fn:v=>{st.k=v;sync();build();}});
  const sc=K.stepper('Jawapan',{min:0,max:10000,val:st.c,into:nums,fn:v=>{st.c=v;sync();build();}});
  [sk,sc].forEach(s=>s.el.classList.add('u2-sm'));
  const eqBox=el('div'),view=el('div',{class:'mk-col u2-wide'});K.root.append(eqBox,nums,view);
  function sync(){fix();const C=cfg();
    if(st.op==='/'&&st.pos){setLim(sc,C.c,st.c);setLim(sk,C.k,st.k);}else{setLim(sk,C.k,st.k);setLim(sc,C.c,st.c);}
    sk.el.querySelector('.mk-step-l').textContent=C.lk;sc.el.querySelector('.mk-step-l').textContent=C.lc;}
  function story(){const N=NAMES[st.who%NAMES.length],[it,u]=ITEMS[st.it%ITEMS.length],k=`<span class="u2-n">${fmt(st.k)}</span>`,c=`<span class="u2-n">${fmt(st.c)}</span>`;
    const S={'+0':[`${N} ada beberapa ${u} ${it}. Ibunya memberi ${k} ${u} lagi. Sekarang ${N} ada ${c} ${u} ${it}.`,`bilangan ${it} asal ${N}`],
      '+1':[`${N} ada ${k} ${u} ${it}. Dia membeli beberapa ${u} lagi. Sekarang dia ada ${c} ${u} ${it}.`,`bilangan ${it} yang dibeli`],
      '-0':[`${N} ada beberapa ${u} ${it}. Dia memberi ${k} ${u} kepada adiknya. Tinggal ${c} ${u}.`,`bilangan ${it} asal ${N}`],
      '-1':[`${N} ada ${k} ${u} ${it}. Dia memberi beberapa ${u} kepada kawannya. Tinggal ${c} ${u}.`,`bilangan ${it} yang diberi`],
      '*0':[`${N} ada beberapa kotak ${it}. Setiap kotak ada ${k} ${u}. Jumlahnya ${c} ${u}.`,'bilangan kotak'],
      '*1':[`${N} ada ${k} kotak ${it}. Setiap kotak ada bilangan ${it} yang sama. Jumlahnya ${c} ${u}.`,`bilangan ${it} dalam setiap kotak`],
      '/0':[`${N} membahagikan beberapa ${u} ${it} sama banyak kepada ${k} orang kawan. Setiap kawan dapat ${c} ${u}.`,`jumlah ${it} asal`],
      '/1':[`${N} membahagikan ${k} ${u} ${it} sama banyak kepada beberapa orang kawan. Setiap kawan dapat ${c} ${u}.`,'bilangan kawan']};
    return S[st.op+st.pos];}
  function bar(x){const {op,pos,k,c}=st,F=fmt;
    if(op==='+')return barModel(K,{top:F(c),segs:pos?[{v:k,t:F(k),kind:'a'},{v:x,t:'?',kind:'q'}]:[{v:x,t:'?',kind:'q'},{v:k,t:F(k),kind:'a'}]});
    if(op==='-')return pos?barModel(K,{top:F(k),segs:[{v:c,t:F(c),kind:'a'},{v:x,t:'?',kind:'out'}],bottom:'Bahagian bergaris merah = yang diambil'}):barModel(K,{top:'?',segs:[{v:c,t:F(c),kind:'a'},{v:k,t:F(k),kind:'out'}],bottom:'Bahagian bergaris merah = yang diambil'});
    if(op==='*')return pos?barModel(K,{top:F(c),segs:eqSegs(k,'?','q'),bottom:F(k)+' kumpulan, setiap kumpulan ?'}):barModel(K,{top:F(c),segs:eqSegs(5,F(k),'a').map((g,i)=>i===3?{v:.5,t:'…',kind:'gap'}:g),bottom:'? kumpulan, setiap kumpulan '+F(k)});
    return pos?barModel(K,{top:F(k),segs:eqSegs(5,F(c),'a').map((g,i)=>i===3?{v:.5,t:'…',kind:'gap'}:g),bottom:'? kumpulan, setiap kumpulan '+F(c)}):barModel(K,{top:'?',segs:eqSegs(k,F(c),'a'),bottom:F(k)+' kumpulan, setiap kumpulan '+F(c)});}
  const INV={'+':'tolak','-':'tambah','*':'bahagi','/':'darab'};
  let lz=null,eqn=null;
  function build(){K.cancel();fix();const {x,inv}=solve(),O=OPS[st.op],I=OPS[inv.op];
    eqn=K.eq(parts(st));eqBox.replaceChildren(eqn);view.replaceChildren();
    const [stTxt,anu]=story();
    view.append(K.card('📖 Situasi',el('p',{class:'u2-story',html:stTxt}),el('p',{class:'u2-anu',html:`Anu (□) = <b>${anu}</b>`})));
    view.append(K.card('Model bar',bar(x)));
    const ruleTxt=st.op==='-'&&st.pos?`Nombor asal − beza = □`:st.op==='/'&&st.pos?`Nombor dibahagi ÷ hasil bahagi = □`:`Songsang bagi <b>${O.n.toLowerCase()}</b> ialah <b>${INV[st.op]}</b>`;
    lz=K.lazim({op:inv.op,a:inv.a,b:inv.b});const sb=K.stepsBox(lz);
    const check=el('div',{class:'u2-ans'});
    view.append(K.card('🔁 Guna operasi songsang',el('p',{class:'u2-plan',html:ruleTxt}),K.eq([{box:'□'},'=',inv.a,inv.op,inv.b]),lz.el),sb,check);
    const prev=lz.onStep;lz.onStep=(kk,t)=>{prev&&prev(kk,t);K.stepLabel(lz.done()?'✅ Selesai':'👣 Langkah '+(kk+1)+'/'+lz.n);
      if(lz.done()){eqn.fill(0,x);const e=K.eq(parts(st,fmt(x)));e.prepend(el('small',{text:'Semak: '}));e.append(el('span',{class:'o add',text:' ✓'}));check.replaceChildren(e);
        K.say(`□ = <b>${fmt(x)}</b>. Masukkan semula ke dalam ayat matematik untuk menyemak. ${pick(K.PRAISE)}`,'yes');}else check.replaceChildren();};
    K.stepLabel('👣 Langkah 1/'+lz.n);
    K.say(`Cari nombor yang hilang. Gunakan operasi songsang: <b>${INV[st.op]}</b>. Tekan 👣 Langkah.`);}
  function gen(op,pos){const g={who:rand(0,99),it:rand(0,99)};
    if(op==='+'){g.k=rand(20,5000);g.c=g.k+rand(15,Math.min(4000,10000-g.k));}
    else if(op==='-'){if(!pos){const x=rand(200,9000);g.k=rand(15,x-10);g.c=x-g.k;}else{g.k=rand(200,9999);g.c=g.k-rand(15,g.k-1);}}
    else if(op==='*'){if(!pos){g.k=pick([2,3,4,5,6,7,8,9,10,100]);const x=g.k>=100?rand(2,99):g.k>=10?rand(2,999):rand(12,Math.min(1200,Math.floor(9999/g.k)));g.c=x*g.k;}
      else{const m=pick([2,3,4,5,6,7,8,9]);g.k=rand(12,Math.min(1200,Math.floor(9999/m)));g.c=g.k*m;}}
    else{if(!pos){g.k=pick([2,3,4,5,6,7,8,9,10,100]);g.c=rand(12,Math.min(1200,Math.floor(9999/g.k)));}
      else{const m=pick([2,3,4,5,6,7,8,9]);g.c=rand(12,Math.min(999,Math.floor(9999/m)));g.k=g.c*m;}}
    return g;}
  const api={
    setOpt(o){const ch=(o.op&&o.op!==st.op)||(o.pos!=null&&+o.pos!==st.pos);if(o.op)st.op=o.op;if(o.pos!=null)st.pos=+o.pos?1:0;
      if(o.k!=null||o.c!=null){if(o.k!=null)st.k=o.k;if(o.c!=null)st.c=o.c;}else if(ch)Object.assign(st,gen(st.op,st.pos));
      setOp(st.op);setPos(String(st.pos));sync();build();},
    random(){Object.assign(st,gen(st.op,st.pos));sync();build();},
    step(){lz.step();},
    reset(){build();},
    challenge(){const op=st.op,pos=st.pos,g=gen(op,pos),o=Object.assign({},st,g,{op,pos});
      const x=op==='+'?o.c-o.k:op==='-'?(pos?o.k-o.c:o.c+o.k):op==='*'?o.c/o.k:(pos?o.k/o.c:o.c*o.k);
      K.ask({q:el('div',{},el('p',{text:'Cari nilai □.'}),K.eq(parts(o,'□'))),ans:x,hint:'Gunakan operasi songsang: '+INV[op]+'.',reveal:fmt(x),
        onReveal:()=>{Object.assign(st,g);sync();build();},next:()=>api.challenge()});}
  };
  return api;
};

/* =============== u2cerita : Cerita Masalah (Fahami → Rancang → Laksana → Semak) =============== */
SC.u2cerita=function(opt,K){
  css();const {el,fmt,rand,pick,OPS,clamp}=K;
  /* A, B = nombor berwarna (html); a, b = nilai; X = jawapan; R = baki */
  const T={
    '+':[
      {la:'Gerai Pak Abu',lb:'Lebih',s:(A,B)=>`Gerai Pak Abu menjual ${A} cawan air tebu. Gerai Mak Som menjual ${B} cawan <u>lebih daripada</u> gerai Pak Abu.`,q:'Berapakah cawan air tebu yang dijual oleh gerai Mak Som?',ans:X=>`Gerai Mak Som menjual ${X} cawan air tebu.`},
      {la:'Buku cerita',lb:'Buku sains',s:(A,B)=>`Perpustakaan sekolah ada ${A} buah buku cerita dan ${B} buah buku sains.`,q:'Berapakah jumlah buku itu?',ans:X=>`Jumlah buku ialah ${X} buah.`},
      {la:'Murid',lb:'Ibu bapa',s:(A,B)=>`Pada Hari Sukan, ${A} orang murid dan ${B} orang ibu bapa hadir ke padang sekolah.`,q:'Berapakah jumlah orang yang hadir?',ans:X=>`Seramai ${X} orang hadir.`},
      {la:'Jun',lb:'Julai',s:(A,B)=>`Dusun Encik Ravi menghasilkan ${A} biji durian pada bulan Jun dan ${B} biji durian pada bulan Julai.`,q:'Berapakah jumlah durian dalam dua bulan itu?',ans:X=>`Jumlah durian ialah ${X} biji.`}],
    '-':[
      {la:'Telur',lb:'Dijual',s:(A,B)=>`Kedai runcit Pak Mat ada ${A} biji telur. Sebanyak ${B} biji telur telah dijual.`,q:'Berapakah biji telur yang tinggal?',ans:X=>`Telur yang tinggal ialah ${X} biji.`},
      {la:'Seri Mawar',lb:'Seri Melati',s:(A,B)=>`Sekolah Seri Mawar ada ${A} orang murid. Sekolah Seri Melati ada ${B} orang murid.`,q:'Berapakah beza bilangan murid dua buah sekolah itu?',ans:X=>`Beza bilangan murid ialah ${X} orang.`},
      {la:'Setem',lb:'Diberi',s:(A,B)=>`Mei Ling menyimpan ${A} keping setem. Dia memberi ${B} keping setem kepada sepupunya.`,q:'Berapakah keping setem Mei Ling sekarang?',ans:X=>`Mei Ling ada ${X} keping setem sekarang.`},
      {la:'Kerusi',lb:'Sudah siap',s:(A,B)=>`Sebuah kilang perlu membuat ${A} buah kerusi. Sebanyak ${B} buah kerusi sudah siap.`,q:'Berapa buah kerusi lagi yang perlu dibuat?',ans:X=>`${X} buah kerusi lagi perlu dibuat.`}],
    '*':[
      {la:'Setiap lori',lb:'Lori',s:(A,B)=>`Sebuah lori membawa ${A} biji tembikai. Ada ${B} buah lori yang membawa bilangan tembikai yang sama.`,q:'Berapakah jumlah tembikai yang dibawa?',ans:X=>`Jumlah tembikai ialah ${X} biji.`},
      {la:'Setiap rak',lb:'Rak',s:(A,B)=>`Setiap rak di kedai buku ada ${A} buah buku. Kedai itu ada ${B} buah rak.`,q:'Berapakah jumlah buku di semua rak?',ans:X=>`Jumlah buku ialah ${X} buah.`},
      {la:'Setiap pek',lb:'Pek',s:(A,B)=>`Satu pek kertas ada ${A} helai. Cikgu Aminah membeli ${B} pek kertas.`,q:'Berapakah helai kertas yang dibeli?',ans:X=>`Cikgu Aminah membeli ${X} helai kertas.`},
      {la:'Setiap kotak',lb:'Kotak',s:(A,B)=>`Sebuah kotak boleh diisi ${A} biji guli. Ali ada ${B} buah kotak yang penuh dengan guli.`,q:'Berapakah jumlah guli Ali?',ans:X=>`Jumlah guli Ali ialah ${X} biji.`}],
    '/':[
      {la:'Telur',lb:'Kedai',s:(A,B)=>`Sebanyak ${A} biji telur ayam dibahagikan sama banyak kepada ${B} buah kedai kek.`,q:'Berapakah biji telur yang diterima oleh setiap kedai? Adakah baki?',ans:(X,R)=>`Setiap kedai menerima ${X} biji telur${R?`, baki ${R} biji`:', tiada baki'}.`},
      {la:'Jumlah guli',lb:'Bahagian',parts:true,s:(A,B,b)=>`Jumlah guli merah dan guli biru ialah ${A} biji. Bilangan guli biru ialah ${b-1===1?'sama dengan':`<b>${b-1} kali</b>`} bilangan guli merah.`,q:'Berapakah bilangan guli merah?',ans:(X,R)=>`Bilangan guli merah ialah ${X} biji${R?` (baki ${R})`:''}.`},
      {la:'Kertas',lb:'Kumpulan',s:(A,B)=>`Cikgu Lim ada ${A} helai kertas warna. Dia membahagikan kertas itu sama banyak kepada ${B} kumpulan.`,q:'Berapakah helai kertas yang diterima oleh setiap kumpulan?',ans:(X,R)=>`Setiap kumpulan menerima ${X} helai kertas${R?`, baki ${R} helai`:''}.`},
      {la:'Murid',lb:'Rumah sukan',s:(A,B)=>`Seramai ${A} orang murid dibahagikan sama banyak kepada ${B} rumah sukan.`,q:'Berapakah bilangan murid dalam setiap rumah sukan?',ans:(X,R)=>`Setiap rumah sukan ada ${X} orang murid${R?`, baki ${R} orang`:''}.`}]};
  const PLAN={'+':'Gabungkan dua kuantiti → <b>tambah</b>','-':'Cari baki / beza → <b>tolak</b>','*':'Kumpulan yang sama banyak → <b>darab</b>','/':'Kongsi sama banyak → <b>bahagi</b>'};
  const st={op:'+',i:0,a:1426,b:1258};
  function fix(){const s=st;if(!T[s.op])s.op='+';s.i=((+s.i||0)%4+4)%4;s.a=Math.round(+s.a)||1;s.b=Math.round(+s.b)||0;
    if(s.op==='+'){s.a=clamp(s.a,1,9999);s.b=clamp(s.b,1,10000-s.a);}
    else if(s.op==='-'){s.a=clamp(s.a,2,10000);s.b=clamp(s.b,1,s.a);}
    else if(s.op==='*'){s.b=clamp(s.b,2,9);s.a=clamp(s.a,1,Math.floor(10000/s.b));}
    else{s.b=clamp(s.b,2,9);s.a=clamp(s.a,2,9999);}}
  function lims(){const s=st;return s.op==='+'?[{min:1,max:9999},{min:1,max:10000-s.a}]:s.op==='-'?[{min:2,max:10000},{min:1,max:s.a}]:
    s.op==='*'?[{min:1,max:Math.floor(10000/s.b)},{min:2,max:9}]:[{min:2,max:9999},{min:2,max:9}];}
  const top=el('div',{class:'mk-row'});K.root.append(top);
  const setOp=K.ops(['+','-','*','/'],st.op,v=>{st.op=v;Object.assign(st,gen(v));sync();build();},top);
  K.btn('📖 Cerita lain',()=>{st.i=(st.i+1)%4;Object.assign(st,gen(st.op,st.i));sync();build();});
  const nums=el('div',{class:'mk-row'});top.append(nums);
  const sa=K.stepper('A',{min:1,max:9999,val:st.a,into:nums,fn:v=>{st.a=v;sync();build();}});
  const sb=K.stepper('B',{min:1,max:9999,val:st.b,into:nums,fn:v=>{st.b=v;sync();build();}});
  [sa,sb].forEach(s=>s.el.classList.add('u2-sm'));
  const view=el('div',{class:'mk-col u2-wide'});K.root.append(view);
  function sync(){fix();const L=lims(),t=T[st.op][st.i];
    if(st.op==='*'){setLim(sb,L[1],st.b);setLim(sa,L[0],st.a);}else{setLim(sa,L[0],st.a);setLim(sb,L[1],st.b);}
    sa.el.querySelector('.mk-step-l').textContent=t.la;sb.el.querySelector('.mk-step-l').textContent=t.lb;}
  function bar(t,a,b,X,R){const F=fmt;
    if(st.op==='+')return barModel(K,{top:'?',segs:[{v:a,t:F(a),kind:'a'},{v:b,t:F(b),kind:'b'}]});
    if(st.op==='-')return barModel(K,{top:F(a),segs:[{v:X,t:'?',kind:'q'},{v:b,t:F(b),kind:'out'}],bottom:'Bahagian bergaris merah = '+F(b)+' (dikeluarkan / dibandingkan)'});
    if(st.op==='*')return barModel(K,{top:'?',segs:eqSegs(b,F(a),'a'),bottom:b+' kumpulan, setiap kumpulan '+F(a)});
    if(t.parts)return barModel(K,{top:F(a),segs:[{v:1,t:'merah ?',kind:'q'}].concat(Array.from({length:b-1},()=>({v:1,t:'biru',kind:'b'}))),bottom:`merah 1 bahagian + biru ${b-1} bahagian = ${b} bahagian sama`});
    const segs=eqSegs(b,'?','q');if(R)segs.push({v:Math.max(.35,R/Math.max(X,1)),t:'baki',kind:'rem'});
    return barModel(K,{top:F(a),segs,bottom:b+' kumpulan sama banyak'+(R?' + baki':'')});}
  let k=0,N=0,lz=null,api;
  function build(){K.cancel();fix();const t=T[st.op][st.i],a=st.a,b=st.b,O=OPS[st.op];
    lz=K.lazim({op:st.op,a,b});const X=st.op==='/'?Math.floor(a/b):lz.result,R=st.op==='/'?a%b:0;
    const A=`<span class="u2-n">${fmt(a)}</span>`,Bn=`<span class="u2-n">${fmt(b)}</span>`;
    view.replaceChildren();
    view.append(K.card(`📖 Cerita ${st.i+1} (${O.n})`,el('p',{class:'u2-story',html:t.s(A,Bn,b)+`<span class="q">${t.q}</span>`})));
    const fah=el('p',{class:'u2-plan',html:`Diberi: <b>${fmt(a)}</b> dan <b>${fmt(b)}</b>${t.parts?` (${b} bahagian sama)`:''}. Ditanya: ${t.q.replace(/\?.*$/,'?')}`});
    const ran=el('div',{class:'mk-col'},el('p',{class:'u2-plan',html:t.parts?`Merah 1 bahagian, biru ${b-1} bahagian → ${b} bahagian sama → <b>bahagi</b>`:PLAN[st.op]}),K.eq([a,st.op,b,'=',{box:'?'}]));
    const lzCard=K.card('Laksana: bentuk lazim',lz.el),sbx=K.stepsBox(lz,'Kira menggunakan bentuk lazim.');
    const Xs=fmt(X),jaw=el('div',{class:'u2-ans',html:'✅ '+t.ans(Xs,R)});
    const c1=K.card('1. Fahami',fah),c2=K.card('2. Rancang',ran),c4=K.card('4. Semak &amp; jawapan',jaw);
    view.append(K.card('Model bar',bar(t,a,b,X,R)),c1,c2,lzCard,sbx,c4);
    const S=[c1,c2,lzCard,sbx,c4];
    N=2+lz.n+1;k=0;
    const show=()=>{c1.hidden=k<1;c2.hidden=k<2;lzCard.hidden=sbx.hidden=k<3;c4.hidden=k<N;
      K.stepLabel(k>=N?'✅ Selesai':'👣 '+(k<1?'Fahami':k<2?'Rancang':k<N-1?'Laksana':'Semak')+' ('+(k+1)+'/'+N+')');};
    lz.onStep=((p)=>(kk,tx)=>{p&&p(kk,tx);})(lz.onStep);
    api._step=()=>{if(k>=N)return;k++;
      if(k===1)K.say('<b>Fahami</b>: apakah maklumat yang diberi dan apakah yang ditanya?');
      else if(k===2)K.say('<b>Rancang</b>: pilih operasi dan tulis ayat matematik.');
      else if(k<N)lz.step();
      else{const e=S[1].querySelector('.mk-eq');e&&e.fill&&e.fill(0,lz.answerText);K.say('<b>Semak</b>: '+t.ans(Xs,R)+' '+pick(K.PRAISE),'yes');}
      show();const tgt=S[Math.min(k-1,4)];if(tgt&&tgt.scrollIntoView)tgt.scrollIntoView({block:'nearest',behavior:'smooth'});};
    show();K.say('Baca cerita. Lihat model bar. Tekan 👣 untuk menyelesaikan langkah demi langkah.');}
  function gen(op,i){const g={i:i!=null?i:rand(0,3)};
    if(op==='+'){g.a=rand(500,6000);g.b=rand(100,Math.min(3500,9999-g.a));}
    else if(op==='-'){g.a=rand(1500,9999);g.b=rand(100,g.a-100);}
    else if(op==='*'){g.b=rand(2,9);g.a=rand(12,Math.min(2400,Math.floor(9999/g.b)));}
    else{g.b=rand(2,9);const q=rand(12,Math.min(2400,Math.floor(9999/g.b)));g.a=q*g.b+(g.i!==1&&Math.random()<.4?rand(1,g.b-1):0);}
    return g;}
  api={
    setOpt(o){const ch=o.op&&o.op!==st.op;if(o.op)st.op=o.op;if(o.i!=null)st.i=o.i;
      if(o.a!=null){st.a=o.a;if(o.b!=null)st.b=o.b;}else if(ch||o.i!=null)Object.assign(st,gen(st.op,o.i!=null?o.i:null));
      setOp(st.op);sync();build();},
    random(){Object.assign(st,gen(st.op));sync();build();},
    step(){api._step();},
    reset(){build();},
    challenge(){const op=st.op,g=gen(op),t=T[op][g.i],X=op==='+'?g.a+g.b:op==='-'?g.a-g.b:op==='*'?g.a*g.b:Math.floor(g.a/g.b),R=op==='/'?g.a%g.b:0;
      const A=`<span class="u2-n">${fmt(g.a)}</span>`,Bn=`<span class="u2-n">${fmt(g.b)}</span>`;
      K.ask({q:el('div',{class:'u2-story',html:t.s(A,Bn,g.b)+`<span class="q">${t.q}</span>`}),ans:R?[X+' baki '+R,X+'b'+R]:X,keys:op==='/'?[' baki ']:[],
        hint:'Pilih operasi: '+PLAN[op].replace(/<[^>]+>/g,'')+'.',reveal:fmt(X)+(R?' baki '+R:''),
        onReveal:()=>{Object.assign(st,g);sync();build();for(let j=0;j<N;j++)api._step();},next:()=>api.challenge()});}
  };
  return api;
};

})();
