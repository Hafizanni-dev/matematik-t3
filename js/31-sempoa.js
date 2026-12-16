/* ================= SEMPOA 4:1 (Tahun 3, Unit 2) =================
   Digunakan oleh index.html (3 aktiviti makmal) dan slaid/sempoa.html (widget data-sempoa).
   Bahagian sempoa: bingkai, palang, tiang, manik atas (nilai 5), manik bawah (nilai 1 setiap satu).
   Manik dikira apabila RAPAT KE PALANG. Kira dari kiri (nilai tempat terbesar) ke kanan.

   window.__SEMPOA
     .lukis({n, nilai, label, klik, kecil})  → {el, set(nilai, {p:[...]}), get()}      nilai[0] = sa
     .kira({op, a, b})  → {el, n, step(), all(), reset(), done(), onStep, result, rem, answerText, rules, langkah}
   Aktiviti:
     u2sempoa : Kenal Sempoa.  so: {n:2487, sasaran:4072}
     u2kawan  : Kawan 5 & Kawan 10.  so: {kawan:5|10, d:3, op:'+'|'-'}
     u2kira   : Kira dengan Sempoa.  so: {op:'+'|'-'|'*'|'/', a, b} */
(function(){
'use strict';
const K=window.__MK;if(!K)return;
const {el,sv,fmt,rand,pick,clamp,OPS}=K;
const PN=['sa','puluh','ratus','ribu','puluh ribu'],PC=['sa','puluh','ratus','ribu','pt'],PV=[1,10,100,1000,10000];
const dig=(n,p)=>Math.floor(n/PV[p])%10;

function css(){if(document.getElementById('mksp'))return;const s=document.createElement('style');s.id='mksp';s.textContent=`
.sp{display:block;height:auto;overflow:visible;margin:0 auto}
.sp text{font-family:var(--display);font-weight:700}
.sp .bk{fill:#9A5B2C}.sp .dl{fill:#FFF6E6}.sp .pl{fill:#5B3214}.sp .tg{stroke:#B98A5B;stroke-width:6}
.sp .mn{transition:transform .38s cubic-bezier(.3,1.2,.5,1)}
.sp .mn path{fill:#D8BE98;stroke:#8A6238;stroke-width:2.5;transition:fill .25s}
.sp .mn line{stroke:rgba(0,0,0,.22);stroke-width:2}
.sp .mn.on path{fill:var(--c);stroke:rgba(0,0,0,.45)}
.sp .mn.gr path{stroke:#FFB300;stroke-width:5}
.sp .lj{fill:var(--c);opacity:0;transition:opacity .25s}.sp .ak .lj{opacity:.2}
.sp .lb{fill:var(--c);font-size:19px}.sp .dg{fill:currentColor;font-size:36px}.sp .ak .dg{fill:var(--c)}
.sp .klik{cursor:pointer}.sp [role=spinbutton]:focus-visible{outline:3px solid var(--foil,#FFB300);outline-offset:2px;border-radius:8px}
.sp-tag{display:inline-block;font-family:var(--display);font-weight:700;font-size:.82em;border-radius:999px;padding:.1em .7em;margin-right:.4em;color:#fff;background:#1F8A4C}
.sp-tag.k5{background:#B45309}.sp-tag.k10{background:#6D3BD6}.sp-tag.it{background:#3B5B7E}
.sp-kad{display:flex;flex-direction:column;align-items:center;gap:.5em}
.sp-prt{display:flex;flex-wrap:wrap;gap:.4em;justify-content:center}
.sp-prt span{font-weight:700;border-radius:.6em;padding:.15em .6em;color:var(--c);background:var(--cs)}
.sp-sas{font-weight:700;border:2px dashed var(--foil);border-radius:1em;padding:.3em .9em;background:var(--foil-soft)}
.sp-sas.ok{border-style:solid;border-color:#1F8A4C;background:var(--pv-puluh-s)}
.sp-biji{display:flex;gap:.3em;justify-content:center;flex-wrap:wrap}
.sp-biji i{width:1.5em;height:1.5em;border-radius:50%;background:var(--pv-ratus);border:2px solid transparent}
.sp-biji i.k{background:none;border:2.5px dashed var(--pv-sa)}
.sp-rumus{display:flex;gap:.6em;flex-wrap:wrap;justify-content:center}
.sp-rumus b{border-radius:.6em;padding:.3em .8em;border:2px solid var(--card-line);background:var(--card)}
.sp-rumus b.on{border-color:var(--foil);background:var(--foil-soft)}
@media (prefers-reduced-motion:reduce){.sp .mn{transition:none}}`;document.head.append(s);}

/* ---------------- lukisan sempoa ---------------- */
const G={sp:66,top:12,ya:40,yb:75,pal:90,palH:12,y0:117,dy:28,gap:32,bot:262};   /* ukuran dalam unit SVG */
const MANIK='M-27 0L-12 -13H12L27 0L12 13H-12Z';
function lukis(o){css();o=o||{};const n=o.n||5,W=n*G.sp+36,v=Array(n).fill(0),labels=o.label||PN,cls=o.kelas||PC;
  const svg=sv('svg',{class:'sp',viewBox:`0 0 ${W} 338`,role:o.klik?'group':'img','aria-label':'Sempoa'});
  svg.style.width=o.lebar||`min(100%,${(W/21).toFixed(1)}em)`;
  svg.append(sv('rect',{class:'bk',x:2,y:2,width:W-4,height:272,rx:16}),sv('rect',{class:'dl',x:14,y:14,width:W-28,height:248,rx:8}));
  const rods=[];
  for(let p=0;p<n;p++){const x=W-18-G.sp/2-p*G.sp,g=sv('g',{class:'pv-'+(cls[p]||'sa')});
    g.append(sv('rect',{class:'lj',x:x-G.sp/2+2,y:14,width:G.sp-4,height:248}),sv('line',{class:'tg',x1:x,x2:x,y1:14,y2:262}));
    const mk=(y)=>{const m=sv('g',{class:'mn'},sv('path',{d:MANIK}),sv('line',{x1:-24,x2:24,y1:0,y2:0}));m.style.transform=`translate(${x}px,${y}px)`;g.append(m);return m;};
    const atas=mk(G.ya),bawah=[0,1,2,3].map(i=>mk(G.y0+i*G.dy+G.gap));
    if(labels[p])g.append(sv('text',{class:'lb',x,y:296,'text-anchor':'middle',text:labels[p]==='puluh ribu'?'p. ribu':labels[p]}));
    const t=sv('text',{class:'dg',x,y:331,'text-anchor':'middle',text:'0'});g.append(t);
    if(o.klik){atas.classList.add('klik');atas.addEventListener('click',()=>ubah(p,v[p]>=5?v[p]-5:v[p]+5));
      bawah.forEach((m,i)=>{m.classList.add('klik');m.addEventListener('click',()=>{const h=v[p]>=5?5:0,e=v[p]%5;ubah(p,h+(i<e?i:i+1));});});
      g.setAttribute('tabindex','0');g.setAttribute('role','spinbutton');g.setAttribute('aria-label','Tiang '+labels[p]);g.setAttribute('aria-valuemin','0');g.setAttribute('aria-valuemax','9');
      g.addEventListener('keydown',e=>{const d={ArrowUp:1,ArrowDown:-1}[e.key];if(d){e.preventDefault();ubah(p,clamp(v[p]+d,0,9));}else if(/^[0-9]$/.test(e.key))ubah(p,+e.key);});}
    rods.push({g,x,atas,bawah,t});svg.append(g);}
  svg.append(sv('rect',{class:'pl',x:8,y:G.pal,width:W-16,height:G.palH}));
  for(let p=0;p<n;p+=3)if(!o.hasil)svg.append(sv('circle',{cx:rods[p].x,cy:G.pal+G.palH/2,r:3.6,fill:'#fff'}));
  const put=(m,x,y,on,gr)=>{m.style.transform=`translate(${x}px,${y}px)`;m.classList.toggle('on',on);m.classList.toggle('gr',!!gr);};
  function paint(hi,old){rods.forEach((r,p)=>{const h=v[p]>=5,e=v[p]%5,b=hi&&hi.includes(p),oh=old&&old[p]>=5,oe=old?old[p]%5:0;
      put(r.atas,r.x,h?G.yb:G.ya,h,b&&old&&oh!==h);
      r.bawah.forEach((m,i)=>{const on=i<e;put(m,r.x,G.y0+i*G.dy+(on?0:G.gap),on,b&&old&&(i<oe)!==on);});
      r.t.textContent=o.kosong&&o.kosong(p,v)?'':v[p];r.g.classList.toggle('ak',!!b);if(o.klik)r.g.setAttribute('aria-valuenow',v[p]);});
    svg.setAttribute('aria-label','Sempoa menunjukkan '+v.slice().reverse().join(' '));}
  function ubah(p,x){const old=v.slice();v[p]=x;paint([p],old);o.klik(v.slice(),p);}
  paint();
  return {el:svg,get:()=>v.slice(),set(a,hi){const old=v.slice();for(let p=0;p<n;p++)v[p]=a[p]||0;paint(hi||null,hi?old:null);}};}

/* ---------------- petua jari ---------------- */
const naik=k=>`naikkan <b>${k}</b> manik bawah`,turun=k=>`turunkan <b>${k}</b> manik bawah`;
const A5='turunkan <b>manik 5</b>',B5='naikkan <b>manik 5</b>';
const besar=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* tambah d pada digit x (x+d ≤ 9) / tolak d daripada x (x ≥ d) → {t, r} */
function gTambah(x,d){const e=x%5;
  if(d<5)return e+d<=4?{t:naik(d),r:'terus'}:{t:`${A5}, kemudian ${turun(5-d)}`,r:'5',k:5-d};
  return {t:d===5?A5:`${A5} dan ${naik(d-5)}`,r:'terus'};}
function gTolak(x,d){const e=x%5;
  if(d<5)return e>=d?{t:turun(d),r:'terus'}:{t:`${naik(5-d)}, kemudian ${B5}`,r:'5',k:5-d};
  return {t:d===5?B5:`${B5} dan ${turun(d-5)}`,r:'terus'};}
const TAG={terus:'<span class="sp-tag">Terus</span>','5':'<span class="sp-tag k5">Kawan 5</span>','10':'<span class="sp-tag k10">Kawan 10</span>',it:''};
const nota5=(op,d)=>op==='+'?`Manik bawah tidak cukup. +${d} = +5 − ${5-d}. `:`Manik bawah tidak cukup. −${d} = −5 + ${5-d}. `;

/* bina senarai langkah; v = nilai tiang (diubah) */
function pelan(v,nama){const out=[];
  const push=(p,r,t)=>out.push({v:v.slice(),p:[].concat(p),r,t});
  function tambah(p,d,awal){if(!d)return;const x=v[p];
    if(x+d<=9){const g=gTambah(x,d);v[p]+=d;push(p,g.r,`${awal||''}Tiang <b>${nama(p)}</b>: +${d}. ${g.r==='5'?nota5('+',d):''}${besar(g.t)}.`);return;}
    const c=10-d,g=gTolak(x,c);v[p]-=c;
    push(p,'10',`${awal||''}Tiang <b>${nama(p)}</b>: +${d} tidak muat. Kawan 10 bagi ${d} ialah <b>${c}</b>, jadi +${d} = −${c} + 10. Tolak ${c} dahulu: ${g.r==='5'?`−${c} = −5 + ${5-c}, `:''}${g.t}.`);
    tambah(p+1,1,`Sekarang tambah 10 ${nama(p)}, iaitu 1 ${nama(p+1)}. `);}
  function tolak(p,d,awal){if(!d)return;const x=v[p];
    if(x>=d){const g=gTolak(x,d);v[p]-=d;push(p,g.r,`${awal||''}Tiang <b>${nama(p)}</b>: −${d}. ${g.r==='5'?nota5('-',d):''}${besar(g.t)}.`);return;}
    const c=10-d;
    tolak(p+1,1,`${awal||''}Tiang <b>${nama(p)}</b>: ${x} tidak cukup untuk −${d}. Kawan 10 bagi ${d} ialah <b>${c}</b>, jadi −${d} = −10 + ${c}. Tolak 10 ${nama(p)} dahulu, iaitu 1 ${nama(p+1)}. `);
    out[out.length-1].r='10';
    const g=gTambah(v[p],c);v[p]+=c;push(p,'10',`Sekarang tambah <b>${c}</b> di tiang <b>${nama(p)}</b>: ${g.r==='5'?`+${c} = +5 − ${5-c}, `:''}${g.t}.`);}
  return {out,push,tambah,tolak};}

const digs=n=>String(n).split('').map(Number);
const tempat=n=>{const d=digs(n);return d.map((x,i)=>x?`${x} ${PN[d.length-1-i]}`:'').filter(Boolean).join(', ')||'0';};
/* ---------------- kira: satu jalan kira penuh ---------------- */
function kira(q){const {op,a,b}=q;let L,n=5,label=PN,kelas=PC,result,rem=0,kosong=null,hasil=false;
  const nama=p=>PN[p];
  if(op==='+'||op==='-'){const v=Array(n).fill(0);L=pelan(v,nama);digs(a).reverse().forEach((d,p)=>v[p]=d);
    L.push(digs(a).map((d,i)=>i).filter(p=>v[p]),'it',`Masukkan <b>${fmt(a)}</b> pada sempoa: ${tempat(a)}.`);
    const ds=digs(b);ds.forEach((d,i)=>{const p=ds.length-1-i;if(!d)return;(op==='+'?L.tambah:L.tolak)(p,d,`<b>${op==='+'?'+':'−'}${fmt(d*PV[p])}</b> `);});
    result=op==='+'?a+b:a-b;}
  else if(op==='*'){const v=Array(n).fill(0);L=pelan(v,nama);
    const ds=digs(a);ds.forEach((d,i)=>{const p=ds.length-1-i;if(!d)return;const h=d*b,t=`<b>${d} ${PN[p]} × ${b} = ${h} ${PN[p]}</b> (${fmt(h*PV[p])}). `;
      if(h>=10){L.tambah(p+1,Math.floor(h/10),t);L.tambah(p,h%10,`Tambah ${h%10} ${PN[p]} lagi. `);}else L.tambah(p,h,t);});
    result=a*b;}
  else{const nd=digs(a).length;n=nd*2+1;const v=Array(n).fill(0);hasil=true;
    label=[];kelas=[];for(let p=0;p<nd;p++){label[p]=PN[p];kelas[p]=PC[p];label[nd+1+p]=PN[p];kelas[nd+1+p]=PC[p];}label[nd]='';kelas[nd]='sa';
    kosong=p=>p===nd;L=pelan(v,nama);const ds=digs(a);ds.forEach((d,i)=>v[nd-1-i]=d);
    L.push(ds.map((d,i)=>i).filter(p=>v[p]),'it',`Masukkan <b>${fmt(a)}</b> di sebelah kanan. Hasil bahagi akan ditulis di sebelah kiri.`);
    let r=0,mula=false;ds.forEach((d,i)=>{const p=nd-1-i,c=r*10+d,qd=Math.floor(c/b);
      if(!qd){L.push([p],'it',mula?`<b>${c} ${PN[p]} ÷ ${b}</b>: tidak cukup. Hasil di tempat ${PN[p]} ialah <b>0</b>, biarkan tiang itu kosong.`:`<b>${c} ${PN[p]} ÷ ${b}</b>: tidak cukup. Lihat digit seterusnya.`);r=c;return;}
      mula=true;v[nd+1+p]=qd;L.push([nd+1+p],'it',`<b>${c} ${PN[p]} ÷ ${b} = ${qd}</b>${c%b?`, kerana ${qd} × ${b} = ${qd*b}`:''}. Letak ${qd} di tiang <b>${PN[p]}</b> bahagian hasil (kiri).`);
      const h=qd*b,aw=`Keluarkan ${qd} × ${b} = <b>${h} ${PN[p]}</b> dari sebelah kanan. `;
      if(h>=10){L.tolak(p+1,Math.floor(h/10),aw);L.tolak(p,h%10,'');}else L.tolak(p,h,aw);
      r=c-h;});
    result=Math.floor(a/b);rem=a%b;}
  const answerText=fmt(result)+(rem?' baki '+rem:'');
  const out=L.out,last=out[out.length-1].v;
  out.push({v:last.slice(),p:[],r:'it',t:op==='/'?`Baca jawapan di sebelah kiri${rem?' dan baki di sebelah kanan':''}: ${fmt(a)} ÷ ${b} = <b>${answerText}</b>`:`Baca sempoa dari kiri: ${fmt(a)} ${OPS[op].s} ${fmt(b)} = <b>${answerText}</b>`});
  const S=lukis({n,label,kelas,kosong,hasil,lebar:q.lebar}),w=el('div',{class:'sp-kad'});
  if(hasil){const t=el('div',{style:{display:'flex',width:'100%',justifyContent:'space-around',fontWeight:'700',fontFamily:'var(--display)'}},el('span',{text:'◀ Hasil'}),el('span',{text:'Nombor dibahagi ▶'}));w.append(t);}
  w.append(S.el);
  let k=0;const z={el:w,n:out.length,onStep:null,result,rem,answerText,langkah:out,rules:[...new Set(out.map(x=>x.r))],get k(){return k;},
    step(){if(k>=z.n)return false;const s=out[k++];S.set(s.v,s.p);z.onStep&&z.onStep(k,TAG[s.r]+s.t);return true;},
    all(){while(z.step());},done:()=>k>=z.n,
    reset(){k=0;S.set([]);z.onStep&&z.onStep(0,'');}};
  return z;}

window.__SEMPOA={lukis,kira};

/* ================= AKTIVITI MAKMAL ================= */
const SC=window.__SCENES;if(!SC||!K.root)return;
/* pautan ke slaid sempoa (fail satu-halaman berada dalam dist/ atau unit/) */
function pautSlaid(K){const a=el('a',{class:'pill',href:(/\/(dist|unit)\//.test(location.pathname)?'../':'')+'slaid/sempoa.html',target:'_blank',rel:'noopener',style:{textDecoration:'none',display:'inline-flex',alignItems:'center'},text:'📽️ Slaid sempoa'});K.ctl.append(a);}
const tandaiLangkah=z=>K.stepLabel(z.done()?'✅ Selesai':`👣 Langkah ${z.k+1}/${z.n}`);
function had(s,min,max,v){s.setMin(-1e9);s.setMax(1e9);s.set(v,true);s.setMin(min);s.setMax(max);}

/* ---------- Kenal Sempoa ---------- */
SC.u2sempoa=function(opt,K){
  let n=2487,sas=null,menang=false;
  const sb=K.stepper('Nombor',{min:0,max:9999,val:n,big:true,into:K.root,fn:v=>{n=v;papar();}});
  const S=lukis({n:4,klik:v=>{n=v.reduce((t,d,p)=>t+d*PV[p],0);sb.set(n,true);papar(true);}});
  const prt=el('div',{class:'sp-prt'}),kata=el('div',{style:{fontWeight:'700',textAlign:'center'}}),sasEl=el('div',{class:'sp-sas',hidden:true});
  K.root.append(sasEl,K.card('Klik manik, atau tukar nombor',S.el),prt,kata);
  K.btn('🎯 Bina nombor',()=>sasar(rand(Math.random()<.4?12:101,9999)));
  K.btn('0️⃣ Kosongkan',()=>{n=0;sb.set(0,true);papar();});
  pautSlaid(K);
  function sasar(t){sas=t;menang=false;n=0;sb.set(0,true);sasEl.hidden=false;papar();K.say(`Klik manik untuk membina <b>${fmt(t)}</b>. Mula dari tiang paling kiri.`,'yes');}
  function papar(klik){if(!klik)S.set([0,1,2,3].map(p=>dig(n,p)));
    prt.replaceChildren(...[3,2,1,0].filter(p=>n>=PV[p]||!p).map(p=>{const d=dig(n,p);return el('span',{class:'pv-'+PC[p],text:`${d} ${PN[p]}${d>5?` (5 + ${d-5})`:''}`});}));
    kata.textContent=fmt(n)+' : '+K.words(n);sb.el.style.visibility=sas==null?'':'hidden';
    if(sas!=null){const ok=n===sas;sasEl.className='sp-sas'+(ok?' ok':'');sasEl.textContent=ok?`✅ Betul! Ini ${fmt(sas)}`:`🎯 Bina ${fmt(sas)}`;
      if(ok&&!menang){menang=true;K.celebrate();K.star(1);K.say(`<b>${pick(K.PRAISE)}</b> Anda membina ${fmt(sas)}. Tekan 🎯 untuk nombor lain.`,'yes');}}
    else if(klik)K.say('Manik dikira apabila <b>rapat ke palang</b>. Manik atas = 5, manik bawah = 1.');}
  function tamat(){sas=null;sasEl.hidden=true;}
  const api={setOpt(o){tamat();if(o.n!=null)n=clamp(o.n,0,9999);sb.set(n,true);papar();if(o.sasaran)sasar(o.sasaran);
      else K.say('Ini sempoa 4:1. Manik yang <b>rapat ke palang</b> dikira: manik atas bernilai 5, setiap manik bawah bernilai 1.');},
    random(){tamat();n=rand(100,9999);sb.set(n,true);papar();},
    reset(){if(sas!=null)sasar(sas);else{n=0;sb.set(0,true);papar();}},
    challenge(){const t=rand(Math.random()<.3?100:1000,9999),D2=lukis({n:4,kosong:()=>true});D2.set([0,1,2,3].map(p=>dig(t,p)));D2.el.style.width='min(100%,9.5em)';
      D2.el.setAttribute('aria-label','Sempoa untuk dibaca');
      K.ask({q:el('div',{},el('div',{text:'Nombor berapakah ini?'}),D2.el),ans:t,hint:'Manik atas rapat ke palang = 5. Tambah manik bawah yang rapat ke palang.',reveal:fmt(t),
        onReveal:()=>{tamat();n=t;sb.set(n,true);papar();},next:()=>api.challenge()});}};
  return api;};

/* ---------- Kawan 5 & Kawan 10 ---------- */
SC.u2kawan=function(opt,K){
  const st={kw:5,d:3,op:'+'};let z=null,x=0;
  const view=el('div',{class:'mk-col'});
  const ds=K.stepper('Nombor',{min:1,max:4,val:3,big:true,into:K.root,fn:v=>{st.d=v;bina();}});K.root.append(view);
  const setKw=K.seg([[5,'Kawan 5'],[10,'Kawan 10']],st.kw,v=>{st.kw=v;st.d=v===5?3:7;had(ds,1,v-1,st.d);bina();});
  const setOp=K.seg([['+','➕ Tambah'],['-','➖ Tolak']],st.op,v=>{st.op=v;bina();});
  pautSlaid(K);
  /* contoh yang memerlukan kawan itu: digit mula x dan nombor puluh jika perlu */
  function contoh(){const {kw,d,op}=st;
    if(kw===5)return op==='+'?rand(5-d,4):rand(5,4+d);
    if(op==='+'){const c=[];for(let y=10-d;y<=9;y++)if(gTolak(y,10-d).r==='terus')c.push(y);return pick(c);}
    const c=[];for(let y=0;y<d;y++)if(gTambah(y,10-d).r==='terus')c.push(y);return 10+pick(c);}
  function bina(sama){const {kw,d,op}=st,k=kw-d;if(!sama)x=contoh();
    z=kira({op,a:x,b:d,lebar:'min(100%,14em)'});z.el.querySelector('svg').style.width='min(100%,15em)';
    const biji=el('div',{class:'sp-biji'});for(let i=0;i<kw;i++)biji.append(el('i',{class:i<d?'':'k'}));
    const box=K.stepsBox(z);
    view.replaceChildren(K.card(`Kawan ${kw} bagi ${d} ialah <b>${k}</b>`,biji,el('div',{style:{textAlign:'center',fontWeight:'700',margin:'.3em 0'},text:`${d} + ${k} = ${kw}`}),
      el('div',{class:'sp-rumus'},el('b',{class:op==='+'?'on':'',text:`+${d} = +${kw} − ${k}`}),el('b',{class:op==='-'?'on':'',text:`−${d} = −${kw} + ${k}`}))),
      K.card(`Cuba: ${x} ${OPS[op].s} ${d}`,z.el),box);
    const p=z.onStep;z.onStep=(a,t)=>{p(a,t);tandaiLangkah(z);if(z.done())K.say(`<b>${x} ${OPS[op].s} ${d} = ${z.answerText}</b>. Kita guna kawan ${kw}.`,'yes');};
    tandaiLangkah(z);K.say(kw===5?'Guna <b>kawan 5</b> apabila manik bawah tidak cukup.':'Guna <b>kawan 10</b> apabila tiang itu tidak muat atau tidak cukup.');}
  const api={setOpt(o){if(o.kawan)st.kw=o.kawan;if(o.op)st.op=o.op;st.d=clamp(o.d||st.d,1,st.kw-1);had(ds,1,st.kw-1,st.d);setKw(st.kw);setOp(st.op);bina();},
    random(){st.d=rand(1,st.kw-1);st.op=pick(['+','-']);had(ds,1,st.kw-1,st.d);setOp(st.op);bina();},
    step(){z.step();},reset(){bina(true);},
    challenge(){const d=rand(1,st.kw-1);K.ask({q:`Kawan ${st.kw} bagi <b>${d}</b> ialah?`,ans:st.kw-d,hint:`${d} + ? = ${st.kw}`,reveal:String(st.kw-d),next:()=>api.challenge()});}};
  return api;};

/* ---------- Kira dengan Sempoa ---------- */
SC.u2kira=function(opt,K){
  const st={op:'+',a:243,b:521,tahap:'terus'};let z=null,eqn=null;
  const top=el('div',{class:'mk-row'}),nums=el('div',{class:'mk-row'}),eqB=el('div'),view=el('div',{class:'mk-col'});
  K.root.append(top,nums,eqB,view);
  const setOp=K.ops(['+','-','*','/'],st.op,v=>{st.op=v;rawak();},top);
  const sa=K.stepper('',{min:0,max:9999,val:st.a,big:true,into:nums,fn:v=>{st.a=v;semak();bina();}});
  const o=el('span',{class:'mk-eq'},el('span',{class:'o'}));nums.append(o);
  const sb=K.stepper('',{min:0,max:9999,val:st.b,big:true,into:nums,fn:v=>{st.b=v;semak();bina();}});
  const TH=[['terus','Terus'],['5','Kawan 5'],['10','Kawan 10'],['semua','Campur']];
  const mula=K.ctl.childElementCount;K.lbl('Tahap:');const setTh=K.seg(TH,st.tahap,v=>{st.tahap=v;rawak();});
  const kawal=[...K.ctl.children].slice(mula);
  pautSlaid(K);
  function semak(){const s=st;
    if(s.op==='+'){s.a=clamp(s.a,0,9999);s.b=clamp(s.b,0,10000-s.a);had(sa,0,9999,s.a);had(sb,0,Math.min(9999,10000-s.a),s.b);}
    else if(s.op==='-'){s.a=clamp(s.a,1,9999);s.b=clamp(s.b,0,s.a);had(sa,1,9999,s.a);had(sb,0,s.a,s.b);}
    else if(s.op==='*'){s.b=clamp(s.b,1,9);s.a=clamp(s.a,1,Math.min(9999,Math.floor(10000/s.b)));had(sb,1,9,s.b);had(sa,1,Math.min(9999,Math.floor(10000/s.b)),s.a);}
    else{s.b=clamp(s.b,1,9);s.a=clamp(s.a,1,9999);had(sb,1,9,s.b);had(sa,1,9999,s.a);}
    o.firstChild.className='o '+OPS[s.op].c;o.firstChild.textContent=OPS[s.op].s;kawal.forEach(e=>e.style.display=s.op==='*'||s.op==='/'?'none':'');}
  /* nombor rawak yang betul-betul menggunakan petua tahap itu sahaja */
  function jana(op,th){for(let i=0;i<900;i++){let a,b;
      if(op==='+'){a=rand(101,i%2?999:6999);b=rand(11,i%2?899:2999);if(a+b>10000)continue;}
      else if(op==='-'){a=rand(201,i%2?999:9999);b=rand(11,a-1);}
      else if(op==='*'){b=rand(2,9);a=rand(12,Math.min(i%2?499:2499,Math.floor(10000/b)));return {a,b};}
      else{b=rand(2,9);a=Math.random()<.6?b*rand(12,Math.floor(999/b)):rand(101,999);return {a,b};}
      const r=kira({op,a,b}).rules,k5=r.includes('5'),k10=r.includes('10');
      if(th==='semua'?k5||k10:th==='terus'?!k5&&!k10:th==='5'?k5&&!k10:k10&&!k5)return {a,b};}
    return op==='+'?{a:243,b:521}:{a:768,b:512};}
  function rawak(){Object.assign(st,jana(st.op,st.tahap));semak();bina();}
  function bina(){const s=st,O=OPS[s.op];eqn=K.eq([s.a,s.op,s.b,'=',{box:'?'}]);eqB.replaceChildren(eqn);
    z=kira({op:s.op,a:s.a,b:s.b});const box=K.stepsBox(z,'Tekan <b>👣 Langkah</b>. Lihat manik yang bergerak (garis kuning).');view.replaceChildren(K.card('',z.el),box);
    const p=z.onStep;z.onStep=(k,t)=>{p(k,t);tandaiLangkah(z);if(z.done()){eqn.fill(0,z.answerText);K.say(`<b>${fmt(s.a)} ${O.s} ${fmt(s.b)} = ${z.answerText}</b>. ${pick(K.PRAISE)}`,'yes');}};
    tandaiLangkah(z);K.say({'+':'Tambah dari <b>kiri ke kanan</b>: nilai tempat terbesar dahulu.','-':'Tolak dari <b>kiri ke kanan</b>: nilai tempat terbesar dahulu.','*':'Darab setiap digit dari kiri, kemudian tambah pada sempoa.','/':'Bahagi dari digit paling kiri. Hasil di kiri, baki di kanan.'}[s.op]);}
  const api={setOpt(q){if(q.op)st.op=q.op;if(q.a!=null){st.a=q.a;st.b=q.b!=null?q.b:st.b;}else if(q.op)Object.assign(st,jana(st.op,st.tahap));setOp(st.op);setTh(st.tahap);semak();bina();},
    random:rawak,step(){z.step();},reset(){bina();},
    challenge(){const g=jana(st.op,st.tahap),t=kira({op:st.op,a:g.a,b:g.b});
      K.ask({q:K.eq([g.a,st.op,g.b,'=',{box:'?'}]),ans:t.rem?[t.answerText,t.result+'b'+t.rem]:t.result,keys:st.op==='/'?[' baki ']:[],hint:'Guna sempoa anda. Kira dari kiri ke kanan.',reveal:t.answerText,
        onReveal:()=>{Object.assign(st,g);semak();bina();},next:()=>api.challenge()});}};
  return api;};
})();
