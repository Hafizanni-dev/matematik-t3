/* ================= MAKMAL UNIT 9: DATA =================
   Data dikongsi oleh semua aktiviti: tema (senarai kategori + ikon + unit) dan nilai v (satu nombor bagi setiap kategori).
   Tema: buah, kenderaan, haiwan, warna, kuih, bunga, bola, burung, makan, sukan, kad, buku.
   u9gundal   : Kumpul & Gundal. Klik setiap objek di dalam kotak untuk mengelas dan membuat gundal / tanda dalam jadual.
                so: {tema, v:[...], gaya:'gundal'|'tanda'}
   u9piktograf: Bina Piktograf. Tambah/kurang simbol bagi setiap baris; kunci 1 simbol = 1, 2, 5 atau 10.
                so: {tema, s:[bil. simbol...], kunci:1|2|5|10}
   u9palang   : Carta Palang. Palang yang tumbuh (mendatar/menegak), banding dua data dengan + / −, atau jumlah semua.
                so: {tema, v, arah:'h'|'v', a, b, op:'+'|'-', semua:true|false}
   u9pai      : Carta Pai. Bahagian paling besar/kecil, + / − dua data, jumlah, dan cari nilai yang hilang daripada jumlah.
                so: {tema, v, a, b, op:'+'|'-', semua:true|false, sorok:-1|indeks}
   u9tiga     : Tiga Rajah. Data yang sama dalam piktograf, carta palang dan carta pai serentak.
                so: {tema, v, hl:-1|indeks, sorok:-1|indeks} */
(function(){'use strict';const SC=window.__SCENES;if(!SC)return;

function css(){if(document.getElementById('mku9'))return;const s=document.createElement('style');s.id='mku9';s.textContent=`
.u9-wrap{display:flex;flex-wrap:wrap;gap:.8em;justify-content:center;align-items:flex-start;width:100%}
.u9-ttl{font-weight:700;text-align:center;font-size:1em;margin:0 0 .3em}
.u9-ttl small{display:block;font-size:.72em;color:var(--paper-muted);font-weight:600}
.u9-board{display:grid;grid-template-columns:repeat(8,2em);gap:.25em;justify-content:center;padding:.4em;border:3px solid var(--pv-ratus);border-radius:14px;background:var(--paper)}
.u9-it{font-size:1.25em;width:1.55em;height:1.55em;line-height:1;border:2px solid var(--card-line);border-radius:10px;background:var(--card);cursor:pointer;padding:0;display:flex;align-items:center;justify-content:center;transition:transform .15s,opacity .3s}
.u9-it:hover{transform:scale(1.1)}
.u9-it.done{opacity:.28;cursor:default;transform:none;position:relative}
.u9-it.done::after{content:"✓";position:absolute;font-size:.6em;color:var(--op-add);font-weight:700;right:.05em;bottom:0}
.u9-it.now{box-shadow:0 0 0 3px var(--foil);animation:mkPop .4s both}
.u9-tbl{border-collapse:collapse;font-size:.95em;background:var(--card)}
.u9-tbl th,.u9-tbl td{border:2px solid var(--card-line);padding:.2em .55em;text-align:left;vertical-align:middle}
.u9-tbl th{background:var(--pv-ratus);color:#fff;font-weight:600;font-size:.9em}
.u9-tbl td.n{text-align:center;font-weight:700;font-size:1.15em;min-width:2.4em}
.u9-tbl td.g{min-width:7em}
.u9-tbl tr.hl td{background:var(--foil-soft)}
.u9-tbl td.tot{font-weight:700;text-align:right}
.u9-tally{display:block;height:1.5em;overflow:visible}
.u9-tally line{stroke:var(--paper-ink);stroke-width:3;stroke-linecap:round}
.u9-tally line.new{stroke:var(--op-add);animation:u9mark .45s both}
@keyframes u9mark{from{stroke-width:8}}
.u9-tanda{color:var(--op-add);font-weight:700;letter-spacing:.05em;word-break:break-all;max-width:12em;display:inline-block;line-height:1.1}
.u9-dot{display:inline-block;width:.75em;height:.75em;border-radius:50%;background:var(--c);margin-right:.3em;vertical-align:-.05em}
.u9-data{display:flex;flex-wrap:wrap;gap:.35em .8em;justify-content:center}
.u9-data .mk-step{background:var(--card);border:2px solid var(--c,var(--card-line));border-radius:999px;padding:.1em .3em .1em .6em}
.u9-data .mk-step-l{color:var(--paper-ink)}
.u9-pic{border-collapse:collapse;background:var(--card)}
.u9-pic td,.u9-pic th{border:2px solid var(--card-line);padding:.15em .5em;vertical-align:middle}
.u9-pic th{text-align:left;font-weight:700;white-space:nowrap;font-size:.92em}
.u9-pic td.sy{min-width:8em;font-size:1.25em;line-height:1.15;letter-spacing:.04em}
.u9-pic td.sy span{display:inline-block}
.u9-pic td.sy span.new{animation:mkPop .4s cubic-bezier(.3,1.6,.6,1) both}
.u9-pic td.val{font-weight:700;white-space:nowrap;text-align:center;min-width:4.5em}
.u9-pic tr.hl th,.u9-pic tr.hl td{background:var(--foil-soft)}
.u9-pic tr.dim{opacity:.35}
.u9-pic .mk-step{font-size:.8em}
.u9-key{font-weight:700;font-size:.95em;margin-top:.35em;text-align:center}
.u9-key span{font-size:1.25em}
.u9-chart{display:block;width:100%;height:auto;overflow:visible}
.u9-chart text{font-family:var(--display);fill:var(--paper-ink)}
.u9-chart .gl{stroke:var(--card-line);stroke-width:1.5}
.u9-chart .ax{stroke:var(--paper-ink);stroke-width:3}
.u9-chart .tn{font-size:18px;font-weight:600}
.u9-chart .nm{font-size:19px;font-weight:700}
.u9-chart .vl{font-size:21px;font-weight:700}
.u9-chart .at{font-size:17px;font-weight:600;fill:var(--paper-muted)}
.u9-chart .bar{stroke:var(--paper-ink);stroke-width:1.5;transform-box:fill-box}
.u9-chart .bar.gh{animation:u9gh .7s cubic-bezier(.2,.9,.3,1.15) both;transform-origin:left center}
.u9-chart .bar.gv{animation:u9gv .7s cubic-bezier(.2,.9,.3,1.15) both;transform-origin:center bottom}
@keyframes u9gh{from{transform:scaleX(var(--f,0))}}
@keyframes u9gv{from{transform:scaleY(var(--f,0))}}
.u9-chart .dim{opacity:.28}
.u9-chart .hl{stroke-width:4}
.u9-chart .rd{stroke:var(--op-sub);stroke-width:2.5;stroke-dasharray:6 5}
.u9-chart .df{fill:var(--op-sub);opacity:.25;stroke:var(--op-sub);stroke-width:2;stroke-dasharray:5 4}
.u9-chart .sl{stroke:var(--card);stroke-width:3;cursor:pointer;transition:opacity .3s}
.u9-chart .sl.hl{stroke:var(--paper-ink);stroke-width:4}
.u9-chart .ld{stroke:var(--paper-muted);stroke-width:1.6}
.u9-chart .sl.pop{animation:u9pop .5s both;transform-box:view-box;transform-origin:center}
@keyframes u9pop{50%{transform:scale(1.05)}}
.u9-bw{width:36em;max-width:100%}
.u9-pw{width:30em;max-width:100%}
.u9-sm .u9-bw,.u9-sm .u9-pw{width:24em}
.u9-sm .mk-card{padding:.5em .6em}
.u9-cmp{display:flex;flex-direction:column;gap:.3em;align-items:center}
.u9-pr{display:flex;flex-wrap:wrap;gap:.3em;align-items:center;justify-content:center}
.u9-pr>b{font-size:.9em;color:var(--paper-muted);min-width:1.2em}
.u9-pr .pill{min-height:0;padding:.15em .6em;font-size:.82em}
.u9-eqw{display:flex;flex-direction:column;align-items:center;gap:.15em}
.u9-eqw small{color:var(--paper-muted);font-size:.8em;font-weight:600;text-align:center}
.u9-tot{font-weight:700;background:var(--foil-soft);border:2px dashed var(--foil);border-radius:.6em;padding:.1em .7em}
.u9-q{display:flex;flex-direction:column;align-items:center;gap:.3em}.u9-q p{margin:0}.u9-q .u9-tbl,.u9-q .u9-pic{font-size:.78em}.u9-q .u9-key{font-size:.8em}.u9-qf{width:100%}
.u9-leg{display:flex;flex-wrap:wrap;gap:.2em .7em;justify-content:center;font-size:.82em;font-weight:600}
.u9-leg span{cursor:pointer;white-space:nowrap}
.u9-leg span.hl{text-decoration:underline;text-decoration-thickness:3px;text-decoration-color:var(--foil)}
`;document.head.append(s);}

/* ---------------- tema data ---------------- */
const TEMA={
  buah:{t:'Buah-buahan kegemaran murid Tahun 3 Orked',u:'murid',x:'Jenis buah',n:['Oren','Kiwi','Pisang','Tembikai','Mangga'],ic:['🍊','🥝','🍌','🍉','🥭'],sym:'🙂'},
  kenderaan:{t:'Cara murid datang ke sekolah',u:'murid',x:'Kenderaan',n:['Kereta','Bas','Basikal','Motosikal','Van'],ic:['🚗','🚌','🚲','🏍️','🚐'],sym:'🙂'},
  haiwan:{t:'Haiwan peliharaan murid Tahun 3',u:'murid',x:'Haiwan',n:['Kucing','Ikan','Arnab','Burung','Kura-kura'],ic:['🐱','🐟','🐰','🐦','🐢'],sym:'🙂'},
  warna:{t:'Warna kegemaran murid',u:'murid',x:'Warna',n:['Merah','Oren','Hijau','Ungu','Kuning'],ic:['🔴','🟠','🟢','🟣','🟡'],sym:'🙂'},
  kuih:{t:'Kuih yang dijual oleh Puan Minah',u:'biji',x:'Jenis kuih',n:['Karipap','Donut','Seri muka','Kek lapis','Apam'],ic:['🥟','🍩','🍮','🍰','🧁'],sym:'🍪'},
  bunga:{t:'Bunga untuk menghias pentas Hari Guru',u:'kuntum',x:'Jenis bunga',n:['Mawar','Orkid','Tulip','Melur','Raya'],ic:['🌹','🌸','🌷','🌼','🌺'],sym:'🌼'},
  bola:{t:'Bilangan bola di dalam stor sukan',u:'biji',x:'Jenis bola',n:['Bola sepak','Bola jaring','Bola tampar','Bola keranjang','Bola hoki'],ic:['⚽','🥎','🏐','🏀','🏑'],sym:'⚽'},
  burung:{t:'Burung kertas yang dilipat oleh Alia',u:'ekor',x:'Warna',n:['Kuning','Hijau','Jingga','Merah','Biru'],ic:['🟡','🟢','🟠','🔴','🔵'],sym:'🕊️'},
  makan:{t:'Makanan minum petang kegemaran murid',u:'murid',x:'Makanan',n:['Kek','Roti','Sandwic','Biskut','Pisang goreng'],ic:['🍰','🍞','🥪','🍪','🍌'],sym:'🙂'},
  sukan:{t:'Permainan kegemaran murid',u:'murid',x:'Permainan',n:['Bola sepak','Badminton','Sepak takraw','Bola keranjang','Futsal'],ic:['⚽','🏸','🏐','🏀','🥅'],sym:'🙂'},
  kad:{t:'Kad berwarna di dalam sebuah kotak',u:'keping',x:'Warna',n:['Biru','Merah','Perang','Kuning','Hijau'],ic:['🟦','🟥','🟫','🟨','🟩'],sym:'🃏'},
  buku:{t:'Buku yang dibaca dalam Program NILAM',u:'buah',x:'Jenis buku',n:['Cerita','Sains','Komik','Sejarah','Puisi'],ic:['📕','📗','📘','📙','📓'],sym:'📖'},
  peserta:{t:'Masa memasang set lego',u:'minit',x:'Nama peserta',ax:'Masa (minit)',n:['Gopal','Kelvin','Haikal','Mei Ling','Siti'],ic:['👦','🧒','👦','👧','👧'],sym:'⏱️'}
};
const TK=Object.keys(TEMA).filter(k=>k!=='peserta');
const COL=['ratus','sa','puluh','ribu','pt'];
const C=i=>`var(--pv-${COL[i%5]})`,CS=i=>`var(--pv-${COL[i%5]}-s)`;
const sum=a=>a.reduce((x,y)=>x+y,0);
const nm=(st,i)=>TEMA[st.tema].n[i];
const lab=(st,i)=>TEMA[st.tema].ic[i]+' '+TEMA[st.tema].n[i];
function maxI(v){let m=0;v.forEach((x,i)=>{if(x>v[m])m=i;});return m;}
function minI(v){let m=0;v.forEach((x,i)=>{if(x<v[m])m=i;});return m;}
function qb(K,html,fig){return K.el('div',{class:'u9-q'},K.el('p',{html}),fig);}
const uniq=v=>{const a=v[maxI(v)],b=v[minI(v)];return v.filter(x=>x===a).length===1&&v.filter(x=>x===b).length===1;};
/* nilai rawak dengan paling banyak & paling sedikit yang unik */
function rndVals(K,k,lo,hi,mul){mul=mul||1;let v;let g=0;do{v=Array.from({length:k},()=>K.rand(lo,hi)*mul);g++;}while(!uniq(v)&&g<60);return v;}
function setTema(st,o,def){if(o.tema&&TEMA[o.tema])st.tema=o.tema;if(o.v)st.v=o.v.slice(0,5);else if(o.tema&&def)st.v=def.slice(0,5);}

/* ---------------- gundal (SVG) ---------------- */
function tally(K,n,newest){const g5=Math.floor(n/5),r=n%5,H=30,W=Math.max(12,g5*46+r*9+6);
  const s=K.sv('svg',{class:'u9-tally',viewBox:`0 0 ${W} ${H}`,role:'img','aria-label':'Gundal '+n});s.style.width=(W/H*1.5)+'em';
  let k=0;const L=(x1,y1,x2,y2)=>{k++;s.append(K.sv('line',{x1,y1,x2,y2,class:k===n&&newest?'new':''}));};
  for(let g=0;g<g5;g++){const x0=6+g*46;for(let i=0;i<4;i++)L(x0+i*8,4,x0+i*8,26);L(x0-4,22,x0+28,8);}
  for(let i=0;i<r;i++){const x=6+g5*46+i*8;L(x,4,x,26);}
  return s;}

/* ---------------- carta palang (SVG) ----------------
   o: {arah:'h'|'v', hl:[i], hide:-1, prev:[nilai lama] (untuk animasi tumbuh), diff:[i,j], read:[i], unit, x} */
function scale(mx){if(mx<=12)return {top:Math.max(8,mx),st:1};if(mx<=24)return {top:Math.ceil(mx/2)*2,st:2};if(mx<=60)return {top:Math.ceil(mx/5)*5,st:5};return {top:Math.ceil(mx/10)*10,st:10};}
function split2(s){if(s.length<=8||s.indexOf(' ')<0)return [s];const i=s.indexOf(' ');return [s.slice(0,i),s.slice(i+1)];}
function barChart(K,names,vals,o){o=o||{};const {sv}=K;const n=names.length,sc=scale(Math.max(1,...vals.map(v=>v||0))),top=sc.top,hl=o.hl||[],prev=o.prev||[];
  const nT=top/sc.st,lblEvery=nT>12?2:1;
  if((o.arah||'h')==='h'){
    const LW=165,PW=470,RH=48,T=10,W=LW+PW+40,H=T+n*RH+64,X=v=>LW+v/top*PW;
    const s=sv('svg',{class:'u9-chart',viewBox:`0 0 ${W} ${H}`,role:'img','aria-label':'Carta palang'});
    for(let i=0;i<=nT;i++){const v=i*sc.st,x=X(v);s.append(sv('line',{class:'gl',x1:x,y1:T,x2:x,y2:T+n*RH}));
      if(i%lblEvery===0)s.append(sv('text',{class:'tn',x,y:T+n*RH+22,'text-anchor':'middle',text:v}));}
    for(let i=0;i<=n;i++)s.append(sv('line',{class:'gl',x1:LW,y1:T+i*RH,x2:X(top),y2:T+i*RH}));
    names.forEach((nmS,i)=>{const v=vals[i]||0,y=T+i*RH+9,h=RH-18,dim=hl.length&&!hl.includes(i);
      const tl=sv('text',{class:'nm'+(dim?' dim':''),x:LW-10,y:y+h/2+6,'text-anchor':'end',text:nmS});s.append(tl);
      if(v>0&&i!==o.hide){const b=sv('rect',{class:'bar gh'+(dim?' dim':'')+(hl.includes(i)?' hl':''),x:LW,y,width:X(v)-LW,height:h,rx:3,fill:C(i)});
        const pv=prev[i];if(pv===v)b.classList.remove('gh');else b.style.setProperty('--f',pv>0?Math.min(4,pv/v).toFixed(3):0);s.append(b);
        if(o.vals!==false)s.append(sv('text',{class:'vl'+(dim?' dim':''),x:X(v)+6,y:y+h/2+6,text:v}));}
      else if(i===o.hide)s.append(sv('text',{class:'vl',x:LW+8,y:y+h/2+6,text:'?'}));});
    (o.read||[]).forEach(i=>{const v=vals[i];if(!v)return;s.append(sv('line',{class:'rd',x1:X(v),y1:T+i*RH+RH-9,x2:X(v),y2:T+n*RH+6}));});
    if(o.diff){const [i,j]=o.diff,a=vals[i],b=vals[j];if(a!==b){const lo=Math.min(a,b),hi=Math.max(a,b),r=a<b?i:j;s.append(sv('rect',{class:'df',x:X(lo),y:T+r*RH+9,width:X(hi)-X(lo),height:RH-18}));}}
    s.append(sv('line',{class:'ax',x1:LW,y1:T-6,x2:LW,y2:T+n*RH}),sv('line',{class:'ax',x1:LW,y1:T+n*RH,x2:X(top)+22,y2:T+n*RH}),
      sv('path',{d:`M${X(top)+30} ${T+n*RH} l-11 -6 v12z`,fill:'var(--paper-ink)'}),
      sv('text',{class:'at',x:LW+PW/2,y:T+n*RH+48,'text-anchor':'middle',text:o.axis||('Bilangan '+(o.unit||''))}));
    return s;}
  /* menegak */
  const LW=56,CW=Math.max(96,Math.min(130,520/n)),PH=280,T=16,W=LW+n*CW+30,H=T+PH+84,Y=v=>T+PH-v/top*PH;
  const s=sv('svg',{class:'u9-chart',viewBox:`0 0 ${W} ${H}`,role:'img','aria-label':'Carta palang'});
  for(let i=0;i<=nT;i++){const v=i*sc.st,y=Y(v);s.append(sv('line',{class:'gl',x1:LW,y1:y,x2:LW+n*CW,y2:y}));
    if(i%lblEvery===0)s.append(sv('text',{class:'tn',x:LW-10,y:y+5,'text-anchor':'end',text:v}));}
  for(let i=0;i<=n;i++)s.append(sv('line',{class:'gl',x1:LW+i*CW,y1:Y(top),x2:LW+i*CW,y2:T+PH}));
  names.forEach((nmS,i)=>{const v=vals[i]||0,x=LW+i*CW+CW*.2,w=CW*.6,dim=hl.length&&!hl.includes(i);
    split2(nmS).forEach((ln,k)=>s.append(sv('text',{class:'nm'+(dim?' dim':''),x:x+w/2,y:T+PH+24+k*19,'text-anchor':'middle',text:ln})));
    if(v>0&&i!==o.hide){const b=sv('rect',{class:'bar gv'+(dim?' dim':'')+(hl.includes(i)?' hl':''),x,y:Y(v),width:w,height:T+PH-Y(v),rx:3,fill:C(i)});
      const pv=prev[i];if(pv===v)b.classList.remove('gv');else b.style.setProperty('--f',pv>0?Math.min(4,pv/v).toFixed(3):0);s.append(b);
      if(o.vals!==false)s.append(sv('text',{class:'vl'+(dim?' dim':''),x:x+w/2,y:Y(v)-7,'text-anchor':'middle',text:v}));}
    else if(i===o.hide)s.append(sv('text',{class:'vl',x:x+w/2,y:T+PH-8,'text-anchor':'middle',text:'?'}));});
  (o.read||[]).forEach(i=>{const v=vals[i];if(!v)return;s.append(sv('line',{class:'rd',x1:LW-6,y1:Y(v),x2:LW+i*CW+CW*.2,y2:Y(v)}));});
  if(o.diff){const [i,j]=o.diff,a=vals[i],b=vals[j];if(a!==b){const lo=Math.min(a,b),hi=Math.max(a,b),r=a<b?i:j;s.append(sv('rect',{class:'df',x:LW+r*CW+CW*.2,y:Y(hi),width:CW*.6,height:Y(lo)-Y(hi)}));}}
  s.append(sv('line',{class:'ax',x1:LW,y1:T+PH,x2:LW+n*CW+12,y2:T+PH}),sv('line',{class:'ax',x1:LW,y1:T+PH,x2:LW,y2:Y(top)-14}),
    sv('path',{d:`M${LW} ${Y(top)-22} l-6 11 h12z`,fill:'var(--paper-ink)'}),
    sv('text',{class:'at',x:LW-36,y:T+PH/2,'text-anchor':'middle',transform:`rotate(-90 ${LW-36} ${T+PH/2})`,text:o.axis||('Bilangan '+(o.unit||''))}));
  return s;}

/* ---------------- carta pai (SVG) ----------------
   o: {hl:[i], hide:-1 (nilai jadi ?), pop:i, click(i)} */
function pieChart(K,names,vals,o){o=o||{};const {sv}=K;const R=118,hl=o.hl||[];const tot=sum(vals);
  const s=sv('svg',{class:'u9-chart',viewBox:'-255 -155 510 310',role:'img','aria-label':'Carta pai'});
  if(!tot){s.append(sv('circle',{r:R,fill:'none',stroke:'var(--card-line)','stroke-width':3,'stroke-dasharray':'8 6'}),sv('text',{class:'nm','text-anchor':'middle',y:6,text:'Tiada data'}));return s;}
  let a0=-Math.PI/2,lastOut=-9,lastR=0;const P=(a,r)=>[(Math.cos(a)*r).toFixed(1),(Math.sin(a)*r).toFixed(1)];
  const labels=sv('g');
  vals.forEach((v,i)=>{if(!v)return;const sw=v/tot*Math.PI*2,a1=a0+sw,am=a0+sw/2,dim=hl.length&&!hl.includes(i);
    let sl;if(v===tot)sl=sv('circle',{r:R});else{const [x0,y0]=P(a0,R),[x1,y1]=P(a1,R);sl=sv('path',{d:`M0 0 L${x0} ${y0} A${R} ${R} 0 ${sw>Math.PI?1:0} 1 ${x1} ${y1}Z`});}
    sl.setAttribute('class','sl'+(dim?' dim':'')+(hl.includes(i)?' hl':'')+(o.pop===i?' pop':''));sl.setAttribute('fill',CS(i));
    if(o.click)sl.addEventListener('click',()=>o.click(i));s.append(sl);
    const vt=i===o.hide?'?':String(v),nmS=names[i],est=Math.max(nmS.length*9.6,vt.length*11);
    const inside=v===tot||(sw>=0.6&&sw*R*.6>=est*.8);
    const g=sv('g',{class:dim?'dim':''});
    if(inside){const [x,y]=v===tot?[0,0]:P(am,R*.6);g.append(sv('text',{class:'nm',x,y:+y-3,'text-anchor':'middle',text:nmS}),sv('text',{class:'vl',x,y:+y+17,'text-anchor':'middle',text:vt}));}
    else{let rr=R+30;if(am-lastOut<0.5)rr=lastR+24;lastOut=am;lastR=rr;const [lx1,ly1]=P(am,R*.88),[lx2,ly2]=P(am,rr-12),[x,y]=P(am,rr),c=Math.cos(am),anc=c>0.25?'start':c<-0.25?'end':'middle';
      g.append(sv('line',{class:'ld',x1:lx1,y1:ly1,x2:lx2,y2:ly2}),sv('text',{class:'nm',x,y:+y-2,'text-anchor':anc,text:nmS}),sv('text',{class:'vl',x,y:+y+17,'text-anchor':anc,text:vt}));}
    labels.append(g);a0=a1;});
  s.append(sv('circle',{r:R,fill:'none',stroke:'var(--paper-ink)','stroke-width':2.5,'pointer-events':'none'}),labels);
  return s;}

/* ---------------- piktograf (jadual HTML) ---------------- */
function picto(K,st,s,kunci,o){o=o||{};const {el}=K;const T=TEMA[st.tema];const t=el('table',{class:'u9-pic'});const rows=[];
  s.forEach((cnt,i)=>{const tr=el('tr',{class:(o.hl===i?'hl':'')+(o.hl>=0&&o.hl!==i&&o.dim?' dim':'')});const sy=el('td',{class:'sy'});
    for(let j=0;j<cnt;j++){const sp=el('span',{text:T.sym});if(o.grow===i&&j===cnt-1)sp.classList.add('new');sy.append(sp);}
    if(!cnt)sy.append(el('span',{text:'—',style:{opacity:.4}}));
    tr.append(el('th',{html:`<span class="u9-dot" style="--c:${C(i)}"></span>${T.n[i]}`}),sy);
    if(o.ctl)tr.append(o.ctl(i));
    if(o.val)tr.append(el('td',{class:'val',html:o.val(i)}));
    rows.push(tr);t.append(tr);});
  const key=el('div',{class:'u9-key',html:`<span>${T.sym}</span> mewakili ${kunci} ${T.u}`});
  return {el:el('div',{},t,key),rows};}

/* ---------------- kotak stepper data ---------------- */
function dataBox(K,st,o,onCh){const box=K.el('div',{class:'u9-data'});let sts=[];
  function build(){box.replaceChildren();sts=st.v.map((v,i)=>{const s=K.stepper(lab(st,i),{min:0,max:o.max,step:o.step||1,val:v,into:box,fn:x=>{st.v[i]=x;onCh(i);}});s.el.style.setProperty('--c',C(i));return s;});}
  return {el:box,build,sync(){st.v.forEach((v,i)=>sts[i]&&sts[i].set(v,true));}};}

/* ---------------- panel banding (A, B, + / −, jumlah) ---------------- */
function cmpPanel(K,st,onCh){const {el}=K;const box=el('div',{class:'u9-cmp'});
  function build(){box.replaceChildren();const k=st.v.length;st.a=Math.min(st.a,k-1);st.b=Math.min(st.b,k-1);if(st.a===st.b)st.b=(st.a+1)%k;
    const ra=el('div',{class:'u9-pr'},el('b',{text:'A'})),rb=el('div',{class:'u9-pr'},el('b',{text:'B'}));
    const opts=st.v.map((_,i)=>[i,lab(st,i)]);
    K.seg(opts,st.a,v=>{st.a=+v;if(st.b===st.a)st.b=(st.a+1)%k;st.semua=false;build();onCh();},ra);
    K.seg(opts,st.b,v=>{st.b=+v;if(st.b===st.a)st.a=(st.b+1)%k;st.semua=false;build();onCh();},rb);
    box.append(el('small',{class:'mk-note',text:'Pilih dua data untuk dibanding:'}),ra,rb);}
  return {el:box,build};}
/* ayat matematik banding / jumlah */
function cmpEq(K,st){const v=st.v;let parts,ans,cap;
  if(st.semua){parts=[];v.forEach((x,i)=>{if(i)parts.push('+');parts.push(x);});parts.push('=',{box:'?'});ans=sum(v);cap='Jumlah '+TEMA[st.tema].u+' bagi semua data';}
  else if(st.op==='+'){parts=[v[st.a],'+',v[st.b],'=',{box:'?'}];ans=v[st.a]+v[st.b];cap=`Jumlah ${nm(st,st.a)} dan ${nm(st,st.b)}`;}
  else{const big=v[st.a]>=v[st.b]?st.a:st.b,sm=big===st.a?st.b:st.a;parts=[v[big],'−',v[sm],'=',{box:'?'}];ans=v[big]-v[sm];cap=`Beza ${nm(st,big)} dan ${nm(st,sm)} (besar − kecil)`;}
  const e=K.eq(parts);return {el:K.el('div',{class:'u9-eqw'},e,K.el('small',{text:cap})),eq:e,ans};}

/* ---------------- enjin langkah ringkas ---------------- */
function stepper(K){let L=[],i=0;return {set(list){L=list;i=0;K.stepLabel(L.length?'👣 Langkah 1/'+L.length:null);},
  next(){if(i>=L.length)return false;const f=L[i++];f();K.stepLabel(i>=L.length?'✅ Selesai':'👣 Langkah '+(i+1)+'/'+L.length);return true;},
  all(){while(i<L.length){L[i++]();}K.stepLabel('✅ Selesai');},get i(){return i;},get n(){return L.length;}};}

/* =====================================================================
   1. KUMPUL & GUNDAL
   ===================================================================== */
SC.u9gundal=function(opt,K){css();const {el}=K;
  const TEMAS=['buah','kenderaan','haiwan','warna','kuih','bunga'];
  const st={tema:'buah',v:[2,8,9,5,6],gaya:'gundal'};let items=[],cnt=[],hide=-2;
  const board=el('div',{class:'u9-board'});const tbl=el('div');
  const bCard=K.card('',board),tCard=K.card('Jadual data',tbl);
  const db=dataBox(K,st,{max:25},()=>{build();K.say('Isi kotak bertukar. Klik setiap objek untuk mengira semula.');});
  K.root.append(el('div',{class:'u9-wrap'},bCard,tCard),K.card('Ubah isi kotak (bilangan setiap jenis)',db.el));
  K.root.append(el('p',{class:'mk-note',html:'Klik setiap objek satu demi satu. Setiap klik = <b>satu garis gundal</b>. Garis kelima melintang: <b>卌 = 5</b>.'}));
  const setG=K.seg([['gundal','Gundal'],['tanda','Tanda ✓']],st.gaya,v=>{st.gaya=v;paintT();});
  const setT=K.seg(TEMAS.slice(0,4).map(k=>[k,TEMA[k].ic[0]+' '+k[0].toUpperCase()+k.slice(1)]),st.tema,v=>{st.tema=v;st.v=rndVals(K,K.rand(4,5),1,9);db.build();build();});
  function build(){const T=TEMA[st.tema];items=[];st.v.forEach((v,i)=>{for(let j=0;j<v;j++)items.push({i,done:false});});items=K.shuffle(items);cnt=st.v.map(()=>0);hide=-2;
    bCard.querySelector('h3')||bCard.prepend(el('h3'));bCard.querySelector('h3').innerHTML=T.t;
    board.replaceChildren();board.style.gridTemplateColumns=`repeat(${Math.min(10,Math.max(5,Math.ceil(Math.sqrt(items.length*1.6))))},2em)`;
    items.forEach((it,k)=>{const b=el('button',{type:'button',class:'u9-it','aria-label':T.n[it.i],text:T.ic[it.i]});b.onclick=()=>tick(k);it.b=b;board.append(b);});
    if(!items.length)board.append(el('span',{class:'mk-note',text:'Kotak kosong. Tambah objek di bawah.'}));
    paintT();K.stepLabel('👣 Kira satu');}
  function paintT(newI){const T=TEMA[st.tema];const t=el('table',{class:'u9-tbl'});
    t.append(el('tr',{},el('th',{text:T.x}),el('th',{text:st.gaya==='gundal'?'Gundal':'Tanda'}),el('th',{text:'Bilangan'})));
    st.v.forEach((_,i)=>{const g=el('td',{class:'g'});
      if(st.gaya==='gundal'){if(cnt[i])g.append(tally(K,cnt[i],newI===i));}else g.append(el('span',{class:'u9-tanda',text:'✓'.repeat(cnt[i])}));
      const hid=hide===-1||hide===i;
      t.append(el('tr',{class:newI===i?'hl':''},el('td',{html:`<span class="u9-dot" style="--c:${C(i)}"></span>${T.ic[i]} ${T.n[i]}`}),g,el('td',{class:'n',text:hid?'?':cnt[i]})));});
    const all=items.length&&items.every(x=>x.done);
    t.append(el('tr',{},el('td',{class:'tot',text:'Jumlah',colspan:2}),el('td',{class:'n',text:hide===-1?'?':(all?sum(cnt):sum(cnt)+' …')})));
    tbl.replaceChildren(t);}
  function tick(k){const it=items[k];if(!it||it.done)return;it.done=true;cnt[it.i]++;items.forEach(x=>x.b.classList.remove('now'));it.b.classList.add('done','now');paintT(it.i);
    const T=TEMA[st.tema];const left=items.filter(x=>!x.done).length;
    if(left)K.say(`${T.ic[it.i]} <b>${T.n[it.i]}</b>: ${cnt[it.i]}. Tinggal ${left} objek lagi.`);
    else{const v=cnt,mi=maxI(v),ni=minI(v);K.say(`Selesai! Jumlah <b>${sum(v)} ${T.u}</b>. Paling banyak: <b>${T.n[mi]} (${v[mi]})</b>. Paling sedikit: <b>${T.n[ni]} (${v[ni]})</b>.`,'yes');K.stepLabel('✅ Selesai');}}
  function finish(){items.forEach((x,k)=>{if(!x.done){x.done=true;cnt[x.i]++;x.b.classList.add('done');}});paintT();}
  const api={
    setOpt(o){setTema(st,o,null);if(o.gaya)st.gaya=o.gaya;if(o.tema&&!o.v)st.v=rndVals(K,5,1,9);setG(st.gaya);setT(st.tema);db.build();build();
      K.say('Klik setiap objek di dalam kotak untuk <b>mengelas</b> dan <b>membuat gundal</b>. Atau tekan <b>👣 Kira satu</b>.');},
    random(){st.tema=K.pick(TEMAS);st.v=rndVals(K,K.rand(4,5),1,10);setT(st.tema);db.build();build();K.say('Kotak baharu! Kelaskan objek dan kira dengan gundal.');},
    step(){const k=items.findIndex(x=>!x.done);if(k<0){build();K.say('Mari kira sekali lagi.');return;}tick(k);},
    reset(){build();K.say('Gundal dikosongkan. Mula mengira semula.');},
    challenge(){const tema=K.pick(TEMAS),v=rndVals(K,4,3,14),T=TEMA[tema],j=K.rand(0,3),tot=Math.random()<.35;
      const load=()=>{st.tema=tema;st.v=v.slice();setT(tema);db.build();build();finish();};load();hide=tot?-1:j;paintT();
      K.ask({sayQ:'Baca gundal dalam jadual, kemudian taip jawapan.',q:qb(K,tot?`Lihat gundal dalam jadual. Berapakah <b>jumlah</b> ${T.u} semuanya?`:`Lihat gundal bagi <b>${T.ic[j]} ${T.n[j]}</b>. Berapakah bilangannya?`,
          K.el('table',{class:'u9-tbl'},...v.map((x,i)=>K.el('tr',{class:!tot&&i===j?'hl':''},K.el('td',{text:T.ic[i]+' '+T.n[i]}),K.el('td',{class:'g'},tally(K,x)))))),
        ans:tot?sum(v):v[j],hint:'Setiap kumpulan 卌 = 5. Kira lompat 5, kemudian tambah garis yang tinggal.',
        reveal:tot?`${v.join(' + ')} = ${sum(v)}`:v[j]<5?`${v[j]} garis = ${v[j]}`:`${Math.floor(v[j]/5)} kumpulan 5 + ${v[j]%5} = ${v[j]}`,
        onRight:()=>{hide=-2;paintT();},onReveal:()=>{hide=-2;paintT();K.say(tot?`Jumlah: ${v.join(' + ')} = <b>${sum(v)}</b>.`:`${T.n[j]}: ${Math.floor(v[j]/5)} × 5 + ${v[j]%5} = <b>${v[j]}</b>.`,'yes');},next:()=>api.challenge()});}
  };
  return api;};

/* =====================================================================
   2. BINA PIKTOGRAF
   ===================================================================== */
SC.u9piktograf=function(opt,K){css();const {el}=K;
  const st={tema:'bola',s:[8,4,6,2],kunci:1,v:[8,4,6,2]};let hl=-1,grow=-1;const ST=stepper(K);
  const head=el('div',{class:'u9-ttl'});const box=el('div');const eqBox=el('div',{class:'u9-eqw'});
  K.root.append(eqBox,K.card('',head,box));
  K.root.append(el('p',{class:'mk-note',html:'Tekan <b>−</b> / <b>+</b> pada setiap baris untuk membuang atau menambah simbol. Tukar <b>kunci</b> di bawah.'}));
  K.lbl('Kunci: 1 simbol =');
  const setK=K.seg([[1,'1'],[2,'2'],[5,'5'],[10,'10']],st.kunci,v=>{st.kunci=+v;hl=-1;build();K.say(`Sekarang setiap ${TEMA[st.tema].sym} mewakili <b>${st.kunci} ${TEMA[st.tema].u}</b>. Nilai setiap baris = bilangan simbol × ${st.kunci}.`);});
  const val=i=>st.s[i]*st.kunci;
  let rowsR=[];const vh=i=>st.kunci===1?`${val(i)}`:`${st.s[i]} × ${st.kunci} = <b>${val(i)}</b>`;
  function upd(i,up){const T=TEMA[st.tema],tr=rowsR[i];if(!tr)return;const sy=tr.children[1];sy.replaceChildren();
    for(let j=0;j<st.s[i];j++){const sp=el('span',{text:T.sym});if(up&&j===st.s[i]-1)sp.classList.add('new');sy.append(sp);}
    if(!st.s[i])sy.append(el('span',{text:'—',style:{opacity:.4}}));tr.lastChild.innerHTML=vh(i);st.v=st.s.map((_,k)=>val(k));eqBox.replaceChildren();repaint();plan();}
  function build(){const T=TEMA[st.tema];st.v=st.s.map((_,i)=>val(i));
    head.innerHTML=`${T.t}<small>Piktograf</small>`;
    const p=picto(K,st,st.s,st.kunci,{hl,grow,dim:true,
      ctl:i=>{const td=el('td');K.stepper('',{min:0,max:10,val:st.s[i],into:td,fn:x=>{const up=x>st.s[i];st.s[i]=x;hl=i;upd(i,up);
        K.say(`${T.n[i]}: <b>${x} simbol</b> × ${st.kunci} = <b>${x*st.kunci} ${T.u}</b>.`);}});return td;},
      val:vh});
    box.replaceChildren(p.el);rowsR=p.rows;grow=-1;
    eqBox.replaceChildren();plan();}
  function plan(){const T=TEMA[st.tema],v=st.v,k=v.length,mi=maxI(v),ni=minI(v),L=[];
    L.push(()=>{hl=-1;box.querySelector('.u9-key').style.outline='3px solid var(--foil)';K.say(`Baca <b>kunci</b> dahulu: 1 ${T.sym} mewakili <b>${st.kunci} ${T.u}</b>.`);});
    for(let i=0;i<k;i++)L.push(()=>{hl=i;repaint();K.say(`<b>${T.n[i]}</b>: ${st.s[i]} simbol${st.kunci>1?' × '+st.kunci:''} = <b>${v[i]} ${T.u}</b>.`);});
    L.push(()=>{hl=mi;repaint();K.say(`Paling banyak: <b>${T.n[mi]}</b> (${v[mi]}) – barisnya paling panjang. Paling sedikit: <b>${T.n[ni]}</b> (${v[ni]}).`);});
    L.push(()=>{hl=-1;repaint();const e=K.eq([...v.flatMap((x,i)=>i?['+',x]:[x]),'=',{box:'?'}]);eqBox.replaceChildren(e,el('small',{text:'Jumlah semua'}));e.fill(0,sum(v));K.say(`Jumlah: ${v.join(' + ')} = <b>${sum(v)} ${T.u}</b>.`,'yes');});
    ST.set(L);}
  function repaint(){const rows=box.querySelectorAll('tr');rows.forEach((r,i)=>{r.classList.toggle('hl',i===hl);r.classList.toggle('dim',hl>=0&&i!==hl);});const kk=box.querySelector('.u9-key');if(kk)kk.style.outline='';}
  const api={
    setOpt(o){if(o.tema&&TEMA[o.tema])st.tema=o.tema;if(o.s)st.s=o.s.slice(0,5);else if(o.tema)st.s=rndVals(K,4,1,8);if(o.kunci)st.kunci=o.kunci;setK(st.kunci);hl=-1;build();
      K.say('Bina piktograf! Tambah simbol dengan <b>+</b>. Tekan <b>👣 Langkah</b> untuk membaca piktograf.');},
    random(){st.tema=K.pick(TK);st.s=rndVals(K,K.rand(3,5),1,8);st.kunci=K.pick([1,1,2,5,10]);setK(st.kunci);hl=-1;build();K.say('Piktograf baharu. Baca kuncinya dahulu!');},
    step(){if(!ST.next()){build();ST.next();}},
    reset(){hl=-1;build();K.say('Mari baca piktograf ini semula.');},
    challenge(){const tema=K.pick(TK),T=TEMA[tema],kunci=K.pick([1,2,2,5,10]),s=rndVals(K,4,1,7),v=s.map(x=>x*kunci),j=K.rand(0,3),typ=K.pick(['nilai','nilai','beza','jumlah']);
      const mi=maxI(v),ni=minI(v);const load=()=>{st.tema=tema;st.s=s.slice();st.kunci=kunci;setK(kunci);hl=-1;build();};load();
      const q=typ==='nilai'?`Berapakah bilangan <b>${T.n[j]}</b>?`:typ==='beza'?`Berapakah beza bilangan <b>${T.n[mi]}</b> dan <b>${T.n[ni]}</b>?`:`Berapakah <b>jumlah</b> ${T.u} semuanya?`;
      const ans=typ==='nilai'?v[j]:typ==='beza'?v[mi]-v[ni]:sum(v);
      box.querySelectorAll('td.val').forEach(td=>td.textContent='?');
      K.ask({sayQ:'Lihat piktograf dan kuncinya.',q:qb(K,`Piktograf: ${T.t}. ${q}`,picto(K,{tema},s,kunci).el),ans,
        hint:`Darab bilangan simbol dengan ${kunci}.`+(typ==='beza'?' Kemudian tolak.':typ==='jumlah'?' Kemudian tambah semua.':''),
        reveal:typ==='nilai'?`${s[j]} × ${kunci} = ${ans}`:typ==='beza'?`${v[mi]} − ${v[ni]} = ${ans}`:`${v.join(' + ')} = ${ans}`,
        onRight:()=>{build();},onReveal:()=>{build();ST.all();if(typ==='nilai'){hl=j;repaint();}},next:()=>api.challenge()});}
  };
  return api;};

/* =====================================================================
   3. CARTA PALANG
   ===================================================================== */
SC.u9palang=function(opt,K){css();const {el}=K;
  const st={tema:'sukan',v:[6,9,7,8],arah:'h',a:0,b:1,op:'+',semua:false};let prev=[],view={};const ST=stepper(K);let cq=null;
  const head=el('div',{class:'u9-ttl'});const chartBox=el('div',{class:'u9-bw'});const eqBox=el('div');
  const cp=cmpPanel(K,st,()=>{setOp(st.op);tog.setAttribute('aria-pressed','false');draw();});
  const db=dataBox(K,st,{max:40},i=>{view={hl:[i]};draw();K.say(`${lab(st,i)}: palang kini <b>${st.v[i]}</b>.`);});
  K.root.append(eqBox,K.card('',head,chartBox),el('div',{class:'u9-wrap'},K.card('Banding',cp.el),K.card('Ubah data',db.el)));
  const setA=K.seg([['h','▬ Mendatar'],['v','▮ Menegak']],st.arah,v=>{st.arah=v;prev=[];draw();});
  const setOp=K.ops(['+','-'],st.op,v=>{st.op=v;st.semua=false;tog.setAttribute('aria-pressed','false');draw();});
  const tog=K.toggle('Σ Jumlah semua',st.semua,v=>{st.semua=v;draw();});
  function chart(){const T=TEMA[st.tema];const s=barChart(K,T.n.slice(0,st.v.length),st.v,Object.assign({arah:st.arah,prev,unit:T.u,axis:T.ax},view));prev=st.v.slice();chartBox.replaceChildren(s);}
  function draw(){const T=TEMA[st.tema];head.innerHTML=`${T.t}<small>Carta palang</small>`;chart();
    cq=cmpEq(K,st);eqBox.replaceChildren(cq.el);plan();}
  function plan(){const T=TEMA[st.tema],v=st.v,L=[];
    if(st.semua){v.forEach((x,i)=>L.push(()=>{view={hl:v.map((_,j)=>j).filter(j=>j<=i),read:[i]};chart();K.say(`Palang <b>${T.n[i]}</b> berhenti pada <b>${x}</b>.`);}));
      L.push(()=>{view={};chart();cq.eq.fill(0,cq.ans);K.say(`Jumlah: ${v.join(' + ')} = <b>${cq.ans} ${T.u}</b>.`,'yes');});}
    else{const a=st.a,b=st.b;
      L.push(()=>{view={hl:[a],read:[a]};chart();K.say(`Palang <b>${T.n[a]}</b> berhenti pada <b>${v[a]}</b>. Ikut garis putus-putus ke paksi.`);});
      L.push(()=>{view={hl:[a,b],read:[a,b]};chart();K.say(`Palang <b>${T.n[b]}</b> berhenti pada <b>${v[b]}</b>.`);});
      L.push(()=>{view=st.op==='-'?{hl:[a,b],read:[a,b],diff:[a,b]}:{hl:[a,b]};chart();cq.eq.fill(0,cq.ans);
        K.say(st.op==='-'?`Beza = palang panjang − palang pendek = ${Math.max(v[a],v[b])} − ${Math.min(v[a],v[b])} = <b>${cq.ans}</b>. Lihat bahagian merah.`:`${v[a]} + ${v[b]} = <b>${cq.ans} ${T.u}</b>.`,'yes');});}
    const mi=maxI(v),ni=minI(v);
    L.push(()=>{view={hl:[mi]};chart();K.say(`Palang paling panjang: <b>${T.n[mi]}</b> (${v[mi]}) – paling banyak. Palang paling pendek: <b>${T.n[ni]}</b> (${v[ni]}) – paling sedikit.`);});
    ST.set(L);}
  const api={
    setOpt(o){setTema(st,o,null);if(o.tema&&!o.v)st.v=rndVals(K,4,2,12);['arah','op'].forEach(k=>{if(o[k])st[k]=o[k];});if(o.a!=null)st.a=o.a;if(o.b!=null)st.b=o.b;st.semua=!!o.semua;
      setA(st.arah);setOp(st.op);tog.setAttribute('aria-pressed',String(st.semua));view={};prev=[];db.build();cp.build();draw();
      K.say('Ubah data dan lihat palang tumbuh. Pilih A, B dan <b>+</b> atau <b>−</b>, kemudian tekan <b>👣 Langkah</b>.');},
    random(){st.tema=K.pick(TK);const k=K.rand(3,5);st.v=rndVals(K,k,1,Math.random()<.6?12:20);st.a=K.rand(0,k-1);st.b=(st.a+K.rand(1,k-1))%k;st.op=K.pick(['+','-']);st.semua=false;
      setOp(st.op);tog.setAttribute('aria-pressed','false');view={};prev=[];db.build();cp.build();draw();K.say('Carta palang baharu. Baca tajuk dan paksi dahulu.');},
    step(){if(!ST.next()){view={};draw();ST.next();}},
    reset(){view={};prev=[];draw();K.say('Palang tumbuh semula. Tekan <b>👣 Langkah</b>.');},
    challenge(){const tema=K.pick(TK),T=TEMA[tema],k=4,v=rndVals(K,k,2,12),mi=maxI(v),ni=minI(v),typ=K.pick(['banyak','sedikit','nilai','beza','jumlah']),j=K.rand(0,k-1);
      let a=mi,b=ni;
      const load=(op,sm)=>{st.tema=tema;st.v=v.slice();st.a=a;st.b=b;st.op=op;st.semua=sm;setOp(op);tog.setAttribute('aria-pressed',String(sm));view={};prev=[];db.build();cp.build();draw();};
      load('-',false);
      const fig=()=>K.el('div',{class:'u9-qf'},barChart(K,T.n.slice(0,k),v,{arah:'h',prev:v,unit:T.u,axis:T.ax,vals:false}));
      const base={sayQ:'Baca carta palang, kemudian jawab.',next:()=>api.challenge(),hint:'Ikut hujung setiap palang ke paksi nombor.'};
      if(typ==='banyak'||typ==='sedikit'){const r=typ==='banyak'?mi:ni;
        K.ask(Object.assign(base,{q:qb(K,`Berdasarkan carta palang, ${T.x.toLowerCase()} manakah yang <b>paling ${typ}</b>?`,fig()),choices:K.shuffle(T.n.slice(0,k)),ans:T.n[r],reveal:`${T.n[r]} (${v[r]})`,
          hint:typ==='banyak'?'Cari palang yang paling panjang.':'Cari palang yang paling pendek.',onReveal:()=>{view={hl:[r]};chart();}}));}
      else if(typ==='nilai')K.ask(Object.assign(base,{q:qb(K,`Berapakah bilangan <b>${T.n[j]}</b>?`,fig()),ans:v[j],reveal:String(v[j]),onReveal:()=>{view={hl:[j],read:[j]};chart();}}));
      else if(typ==='beza')K.ask(Object.assign(base,{q:qb(K,`Berapakah <b>beza</b> bilangan ${T.n[mi]} dan ${T.n[ni]}?`,fig()),ans:v[mi]-v[ni],reveal:`${v[mi]} − ${v[ni]} = ${v[mi]-v[ni]}`,onReveal:()=>{load('-',false);ST.all();}}));
      else K.ask(Object.assign(base,{q:qb(K,`Berapakah <b>jumlah</b> ${T.u} semuanya?`,fig()),ans:sum(v),reveal:`${v.join(' + ')} = ${sum(v)}`,onReveal:()=>{load('+',true);ST.all();}}));}
  };
  return api;};

/* =====================================================================
   4. CARTA PAI
   ===================================================================== */
SC.u9pai=function(opt,K){css();const {el}=K;
  const st={tema:'bunga',v:[40,20,30,10],a:0,b:3,op:'-',semua:false,sorok:-1};let view={};const ST=stepper(K);let cq=null;
  const head=el('div',{class:'u9-ttl'});const pieBox=el('div',{class:'u9-pw'});const totBox=el('div',{class:'u9-tot'});const eqBox=el('div');
  const cp=cmpPanel(K,st,()=>{setOp(st.op);tS.setAttribute('aria-pressed','false');tH.setAttribute('aria-pressed','false');st.sorok=-1;draw();});
  const db=dataBox(K,st,{max:50},i=>{view={hl:[i],pop:i};draw();K.say(`${lab(st,i)}: <b>${st.v[i]}</b>. Jumlah kini ${sum(st.v)}.`);});
  K.root.append(eqBox,K.card('',head,pieBox,el('div',{class:'mk-row'},totBox)),el('div',{class:'u9-wrap'},K.card('Banding',cp.el),K.card('Ubah data',db.el)));
  const setOp=K.ops(['+','-'],st.op,v=>{st.op=v;st.semua=false;st.sorok=-1;tS.setAttribute('aria-pressed','false');tH.setAttribute('aria-pressed','false');draw();});
  const tS=K.toggle('Σ Jumlah',st.semua,v=>{st.semua=v;st.sorok=-1;tH.setAttribute('aria-pressed','false');draw();});
  const tH=K.toggle('❓ Nilai hilang',false,v=>{st.sorok=v?K.rand(0,st.v.length-1):-1;st.semua=false;tS.setAttribute('aria-pressed','false');draw();});
  function pie(){const T=TEMA[st.tema];pieBox.replaceChildren(pieChart(K,T.n.slice(0,st.v.length),st.v,Object.assign({hide:st.sorok,click:i=>{view={hl:[i],pop:i};pie();
    const v=st.v,tag=i===maxI(v)&&uniq(v)?' Bahagian ini <b>paling besar</b> – paling banyak.':i===minI(v)&&uniq(v)?' Bahagian ini <b>paling kecil</b> – paling sedikit.':'';
    K.say(`${lab(st,i)}: <b>${st.sorok===i?'?':v[i]} ${T.u}</b>.${tag}`);}},view)));}
  function draw(){const T=TEMA[st.tema];head.innerHTML=`${T.t}<small>Carta pai</small>`;pie();totBox.innerHTML=`Jumlah: ${sum(st.v)} ${T.u}`;
    if(st.sorok>=0){const v=st.v,o=v.filter((_,i)=>i!==st.sorok);const e=K.eq([sum(v),...o.flatMap(x=>['−',x]),'=',{box:'?'}]);cq={el:el('div',{class:'u9-eqw'},e,el('small',{text:`Bilangan ${nm(st,st.sorok)} = jumlah − data lain`})),eq:e,ans:v[st.sorok]};}
    else cq=cmpEq(K,st);
    eqBox.replaceChildren(cq.el);plan();}
  function plan(){const T=TEMA[st.tema],v=st.v,L=[],mi=maxI(v),ni=minI(v);
    if(st.sorok>=0){const h=st.sorok,o=v.map((x,i)=>i).filter(i=>i!==h);
      L.push(()=>{view={};pie();K.say(`Jumlah semua ialah <b>${sum(v)}</b>. Bilangan <b>${T.n[h]}</b> tidak diketahui.`);});
      L.push(()=>{view={hl:o};pie();K.say(`Data lain: ${o.map(i=>T.n[i]+' '+v[i]).join(', ')}. Tolak semuanya daripada jumlah.`);});
      L.push(()=>{view={hl:[h],pop:h};st.sorok=-1;pie();st.sorok=h;cq.eq.fill(0,v[h]);K.say(`${sum(v)} − ${o.map(i=>v[i]).join(' − ')} = <b>${v[h]}</b>. Jadi ${T.n[h]} ada <b>${v[h]} ${T.u}</b>.`,'yes');});
      ST.set(L);return;}
    L.push(()=>{view={hl:[mi],pop:mi};pie();K.say(`Bahagian <b>paling besar</b>: ${T.n[mi]} (${v[mi]}) – paling banyak.`);});
    L.push(()=>{view={hl:[ni],pop:ni};pie();K.say(`Bahagian <b>paling kecil</b>: ${T.n[ni]} (${v[ni]}) – paling sedikit.`);});
    if(st.semua)L.push(()=>{view={};pie();cq.eq.fill(0,cq.ans);K.say(`Jumlah: ${v.join(' + ')} = <b>${cq.ans} ${T.u}</b>.`,'yes');});
    else L.push(()=>{view={hl:[st.a,st.b]};pie();cq.eq.fill(0,cq.ans);K.say(st.op==='-'?`Beza ${T.n[st.a]} dan ${T.n[st.b]}: ${Math.max(v[st.a],v[st.b])} − ${Math.min(v[st.a],v[st.b])} = <b>${cq.ans}</b>.`:`${T.n[st.a]} + ${T.n[st.b]}: ${v[st.a]} + ${v[st.b]} = <b>${cq.ans}</b>.`,'yes');});
    L.push(()=>{const ord=v.map((x,i)=>i).sort((x,y)=>v[y]-v[x]);view={};pie();K.say('Tertib paling banyak → paling sedikit: '+ord.map(i=>`${T.n[i]} (${v[i]})`).join(' → ')+'.');});
    ST.set(L);}
  const api={
    setOpt(o){setTema(st,o,null);if(o.tema&&!o.v)st.v=rndVals(K,4,2,12);if(o.a!=null)st.a=o.a;if(o.b!=null)st.b=o.b;if(o.op)st.op=o.op;st.semua=!!o.semua;st.sorok=o.sorok!=null?o.sorok:-1;
      setOp(st.op);tS.setAttribute('aria-pressed',String(st.semua));tH.setAttribute('aria-pressed',String(st.sorok>=0));view={};db.build();cp.build();draw();
      K.say('Klik mana-mana bahagian carta pai. Bahagian besar = bilangan banyak. Tekan <b>👣 Langkah</b> untuk membaca carta.');},
    random(){st.tema=K.pick(TK);const k=K.rand(3,5);st.v=rndVals(K,k,1,Math.random()<.5?12:25);st.a=maxI(st.v);st.b=minI(st.v);st.op=K.pick(['+','-']);st.semua=false;st.sorok=-1;
      setOp(st.op);tS.setAttribute('aria-pressed','false');tH.setAttribute('aria-pressed','false');view={};db.build();cp.build();draw();K.say('Carta pai baharu. Cari bahagian paling besar dan paling kecil.');},
    step(){if(!ST.next()){view={};draw();ST.next();}},
    reset(){view={};draw();K.say('Mari baca carta pai semula.');},
    challenge(){const tema=K.pick(TK),T=TEMA[tema],k=K.rand(4,5),v=rndVals(K,k,2,15),mi=maxI(v),ni=minI(v),typ=K.pick(['banyak','sedikit','beza','jumlah','hilang','hilang']),h=K.rand(0,k-1);
      const load=(o)=>{st.tema=tema;st.v=v.slice();st.a=mi;st.b=ni;st.op=o.op||'-';st.semua=!!o.semua;st.sorok=o.sorok!=null?o.sorok:-1;setOp(st.op);
        tS.setAttribute('aria-pressed',String(st.semua));tH.setAttribute('aria-pressed',String(st.sorok>=0));view={};db.build();cp.build();draw();};
      load(typ==='hilang'?{sorok:h}:{});
      const fig=()=>K.el('div',{class:'u9-qf'},pieChart(K,T.n.slice(0,k),v,{hide:typ==='hilang'?h:-1}));
      const base={sayQ:'Baca carta pai, kemudian jawab.',next:()=>api.challenge()};
      if(typ==='banyak'||typ==='sedikit'){const r=typ==='banyak'?mi:ni;K.ask(Object.assign(base,{q:qb(K,`Carta pai: ${T.t}. ${T.x} manakah yang <b>paling ${typ}</b>?`,fig()),choices:K.shuffle(T.n.slice(0,k)),ans:T.n[r],
        hint:typ==='banyak'?'Bahagian paling besar.':'Bahagian paling kecil.',reveal:`${T.n[r]} (${v[r]})`,onReveal:()=>{view={hl:[r],pop:r};pie();}}));}
      else if(typ==='beza')K.ask(Object.assign(base,{q:qb(K,`Berapakah <b>beza</b> bilangan ${T.n[mi]} dan ${T.n[ni]}?`,fig()),ans:v[mi]-v[ni],hint:'Nombor besar − nombor kecil.',reveal:`${v[mi]} − ${v[ni]} = ${v[mi]-v[ni]}`,onReveal:()=>{load({op:'-'});ST.all();}}));
      else if(typ==='jumlah')K.ask(Object.assign(base,{q:qb(K,`Berapakah <b>jumlah</b> ${T.u} dalam carta pai ini?`,fig()),ans:sum(v),hint:'Tambah semua nombor dalam carta pai.',reveal:`${v.join(' + ')} = ${sum(v)}`,onReveal:()=>{load({semua:true});ST.all();}}));
      else{totBox.innerHTML=`Jumlah: ${sum(v)} ${T.u}`;K.ask(Object.assign(base,{q:qb(K,`Jumlah ${T.u} ialah <b>${sum(v)}</b>. Berapakah bilangan <b>${T.n[h]}</b>?`,fig()),ans:v[h],
        hint:'Jumlah − semua nombor lain.',reveal:`${sum(v)} − ${v.filter((_,i)=>i!==h).join(' − ')} = ${v[h]}`,onRight:()=>{st.sorok=-1;tH.setAttribute('aria-pressed','false');draw();},onReveal:()=>{ST.all();}}));}}
  };
  return api;};

/* =====================================================================
   5. TIGA RAJAH (piktograf ↔ carta palang ↔ carta pai)
   ===================================================================== */
SC.u9tiga=function(opt,K){css();const {el}=K;
  const st={tema:'bola',v:[8,4,6,2],hl:-1,sorok:-1};let prev=[],skipTo=0;
  const head=el('div',{class:'u9-ttl'});const pB=el('div'),bB=el('div',{class:'u9-bw'}),cB=el('div',{class:'u9-pw'});const leg=el('div',{class:'u9-leg'});
  const db=dataBox(K,st,{max:12},i=>{st.hl=i;st.sorok=-1;draw();K.say(`${lab(st,i)} = <b>${st.v[i]}</b>: ${st.v[i]} simbol, palang ${st.v[i]} unit, dan bahagian pai berubah.`);});
  K.root.append(head,leg,el('div',{class:'u9-wrap u9-sm'},K.card('Piktograf',pB),K.card('Carta palang',bB),K.card('Carta pai',cB)),K.card('Ubah data (ketiga-tiga rajah berubah)',db.el));
  function draw(){const T=TEMA[st.tema],names=T.n.slice(0,st.v.length),h=st.hl>=0?[st.hl]:[];
    head.innerHTML=`${T.t}<small>Data yang sama, tiga cara persembahan</small>`;
    pB.replaceChildren(picto(K,st,st.v,1,{hl:st.hl,dim:true}).el);
    bB.replaceChildren(barChart(K,names,st.v,{arah:'h',hl:h,prev,unit:T.u,axis:T.ax,hide:st.sorok,read:h}));prev=st.v.slice();
    cB.replaceChildren(pieChart(K,names,st.v,{hl:h,hide:st.sorok,pop:st.hl,click:i=>{st.hl=i;draw();say1(i);}}));
    leg.replaceChildren(...names.map((n,i)=>{const s=el('span',{class:i===st.hl?'hl':'',html:`<span class="u9-dot" style="--c:${C(i)}"></span>${T.ic[i]} ${n}`});s.onclick=()=>{st.hl=i;draw();say1(i);};return s;}));
    K.stepLabel(skipTo>=st.v.length+2?'✅ Selesai':'👣 Langkah '+(skipTo+1)+'/'+(st.v.length+2));}
  function say1(i){const T=TEMA[st.tema],v=st.v,tag=i===maxI(v)&&uniq(v)?' Paling banyak!':i===minI(v)&&uniq(v)?' Paling sedikit!':'';
    K.say(`<b>${T.n[i]}</b>: ${v[i]} simbol = palang ${v[i]} unit = bahagian pai ${v[i]}.${tag}`);}
  const api={
    setOpt(o){setTema(st,o,null);if(o.tema&&!o.v)st.v=rndVals(K,4,1,10);st.hl=o.hl!=null?o.hl:-1;st.sorok=o.sorok!=null?o.sorok:-1;prev=[];skipTo=0;db.build();draw();
      K.say(st.sorok>=0?`Satu data hilang dalam carta palang dan carta pai. Cari nilainya daripada <b>piktograf</b>.`:'Data yang sama dalam tiga rajah. Ubah data atau klik nama untuk melihat perkaitannya.');},
    random(){st.tema=K.pick(TK);st.v=rndVals(K,K.rand(3,5),1,10);st.hl=-1;st.sorok=-1;prev=[];skipTo=0;db.build();draw();K.say('Data baharu dalam tiga rajah.');},
    step(){if(skipTo>=st.v.length+2){skipTo=0;st.hl=-1;}const T=TEMA[st.tema],v=st.v,n=v.length,mi=maxI(v),ni=minI(v),k=skipTo++;
      if(k<n){st.hl=k;st.sorok=-1;redraw();say1(k);}
      else if(k===n){st.hl=mi;redraw();K.say(`<b>${T.n[mi]}</b> paling banyak: simbol paling banyak, palang paling panjang, bahagian pai paling besar.`,'yes');}
      else{st.hl=ni;redraw();K.say(`<b>${T.n[ni]}</b> paling sedikit: simbol paling sedikit, palang paling pendek, bahagian pai paling kecil.`,'yes');}
      const tot=n+2;K.stepLabel(skipTo>=tot?'✅ Selesai':'👣 Langkah '+(skipTo+1)+'/'+tot);},
    reset(){st.hl=-1;st.sorok=-1;prev=[];skipTo=0;draw();K.say('Tekan <b>👣 Langkah</b> untuk melihat setiap data dalam tiga rajah.');},
    challenge(){const tema=K.pick(TK),T=TEMA[tema],v=rndVals(K,4,1,10),h=K.rand(0,3);
      st.tema=tema;st.v=v.slice();st.hl=-1;st.sorok=h;prev=[];skipTo=0;db.build();draw();
      K.ask({sayQ:'Bandingkan tiga rajah.',q:qb(K,`Data <b>${T.n[h]}</b> hilang dalam carta palang dan carta pai. Gunakan piktograf ini. Berapakah bilangan ${T.n[h]}?`,picto(K,{tema},v,1).el),ans:v[h],
        hint:'Kira simbol pada baris yang sama dalam piktograf. 1 simbol = 1.',reveal:String(v[h]),
        onRight:()=>{st.sorok=-1;st.hl=h;draw();},onReveal:()=>{st.sorok=-1;st.hl=h;draw();say1(h);},next:()=>api.challenge()});}
  };
  function redraw(){const keep=skipTo;draw();skipTo=keep;}
  return api;};
})();
