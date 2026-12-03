/* ================= MAKMAL UNIT 5: MASA DAN WAKTU =================
   u5jam      : Jam Ajaib. Jam analog (seret jarum) + jam digital + langit (matahari/bulan) + peluncur sepanjang hari.
                so: {t} (minit selepas tengah malam, 0–1439; cth. 450 = 7:30 pagi)
   u5jadual   : Garis Masa. Waktu mula + tempoh → waktu tamat (lompatan +1 jam, +minit), atau mula + tamat → tempoh.
                so: {mula, j, m, mode:'tamat'|'tempoh'}
   u5tukar    : Mesin Tukar Unit. jam↔minit, minit↔saat, minggu↔hari, tahun↔bulan dengan model bar.
                so: {jenis:'jm'|'ms'|'mh'|'tb', a, b, arah:'ke'|'dari'}  (a unit besar, b unit kecil; 'dari' = mula daripada unit kecil)
   u5kira     : Kira Masa. + − × ÷ masa dalam bentuk lazim berunit (jam|minit, minit|saat) dengan kumpul semula / pinjam 60,
                atau satu unit (jam / minit / saat, guna K.lazim) + tukar 60. Operasi bergabung (+/− nilai ketiga).
                so: {op, u:'jm'|'ms'|'j'|'m'|'s', a, b, op2, c}  (a, c = [besar, kecil] untuk jm/ms, nombor untuk j/m/s; b = pendarab/pembahagi bagi × ÷)
   u5kalendar : Kalendar Masihi. Pilih bulan & tahun, klik tarikh, kira hari tertentu, lompat n hari.
                so: {bulan:1–12, tahun, hari, cari:0–6 (0 = Ahad), tambah} */
(function(){
'use strict';
const SC=window.__SCENES;if(!SC)return;

function css(){if(document.getElementById('mku5'))return;const s=document.createElement('style');s.id='mku5';s.textContent=`
.u5-wrap{display:flex;flex-wrap:wrap;gap:1em;align-items:center;justify-content:center}
.u5-clock{width:14em;height:14em;touch-action:none;user-select:none;-webkit-user-select:none;overflow:visible;display:block}
.u5-clock.sm{width:6.4em;height:6.4em}
.u5-face{fill:var(--card);stroke:var(--pv-ratus);stroke-width:8}
.u5-tk{stroke:var(--paper-muted);stroke-width:1.6}.u5-tk.big{stroke:var(--paper-ink);stroke-width:3.6}
.u5-num{font-family:var(--display);font-weight:700;font-size:23px;fill:var(--paper-ink)}
.u5-clock.sm .u5-num{font-size:26px}.u5-clock.sm .u5-tk{display:none}.u5-clock.sm .u5-tk.big{display:inline}
.u5-ring{opacity:0;transition:opacity .3s}.u5-ring.on{opacity:1}
.u5-ring text{font-family:var(--display);font-weight:700;font-size:14px;fill:var(--pv-ratus)}
.u5-hand{stroke-linecap:round;transition:stroke-width .2s}.u5-hand.h{stroke:var(--pv-sa);stroke-width:10}.u5-hand.m{stroke:var(--pv-ratus);stroke-width:6.5}
.u5-hl .u5-hand.h{stroke-width:15}.u5-hl .u5-hand.m{stroke-width:10}
.u5-hl{filter:drop-shadow(0 0 5px #FFC940)}
.u5-knob{fill:var(--pv-ratus)}.u5-pin{fill:var(--paper-ink)}
.u5-hit{stroke:transparent;stroke-width:30;pointer-events:stroke;cursor:grab}
.u5-sky{width:14em;height:7em;border-radius:1em;box-shadow:var(--mk-shadow);display:block;transition:outline-color .2s;outline:4px solid transparent}
.u5-sky.on{outline-color:var(--foil)}
.u5-sky rect.bg{transition:fill .5s}
.u5-dig{display:inline-flex;align-items:baseline;gap:.35em;background:#132033;color:#7CFFB2;font-family:var(--display);font-weight:700;border-radius:.45em;padding:.1em .6em .15em;border:3px solid #33476B;font-variant-numeric:tabular-nums;box-shadow:var(--mk-shadow)}
.u5-dig .t{font-size:2.1em;letter-spacing:.03em}.u5-dig .p{font-size:1em;color:#FFE08A}
.u5-words{font-size:.9em;color:var(--paper-muted);text-align:center;max-width:24em}
.u5-chip{display:inline-block;font-weight:700;border-radius:999px;padding:.1em .7em;color:#fff;background:var(--c,var(--pv-ratus));font-size:.95em}
.u5-side{display:flex;flex-direction:column;align-items:center;gap:.55em}
.u5-bars{display:flex;flex-wrap:wrap;gap:.45em .7em;justify-content:center;align-items:flex-end}
.u5-bar{display:flex;flex-direction:column;align-items:center;gap:.15em}
.u5-cells{display:flex;gap:2px;padding:3px;border:2px solid var(--c);border-radius:.45em;background:var(--card)}
.u5-cells i{display:block;width:.55em;height:1.5em;border-radius:3px;background:linear-gradient(90deg,var(--c) var(--p),var(--cs) var(--p))}
.u5-cells.w i{width:.95em}
.u5-bar b{font-size:.68em;color:var(--paper-muted);font-weight:600;white-space:nowrap}
.u5-bar.new{animation:mkPop .45s cubic-bezier(.3,1.6,.6,1) both}
.u5-mesin{display:flex;align-items:center;gap:.5em;flex-wrap:wrap;justify-content:center;font-weight:700}
.u5-box{background:var(--card);border:3px solid var(--c,var(--pv-ratus));border-radius:.6em;padding:.2em .6em;font-size:1.3em;white-space:nowrap;box-shadow:var(--mk-shadow)}
.u5-box.out{border-style:dashed;background:var(--foil-soft);--c:var(--foil)}
.u5-gear{display:flex;flex-direction:column;align-items:center;font-size:.85em;color:var(--paper-muted)}
.u5-gear span{font-size:2em;line-height:1;display:inline-block;animation:u5spin 4s linear infinite}
@keyframes u5spin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.u5-gear span{animation:none}}
.u5-work{display:flex;flex-direction:column;gap:.2em;font-family:var(--body);font-size:.92em;align-items:flex-start}
.u5-work p{margin:0;opacity:.18;transition:opacity .3s}.u5-work p.on{opacity:1}
.u5-work b{color:var(--pv-ratus)}
.u5-lz .c.nt{font-size:.4em;font-weight:600;color:var(--paper-muted);justify-content:flex-start;white-space:nowrap;padding-left:.3em}
.u5-lz .c{min-width:1.6em}
.u5-wait{opacity:.5}.u5-wait .mk-lz{visibility:hidden}.u5-wait::after{content:"Selesaikan langkah A dahulu";display:block;font-size:.75em;color:var(--paper-muted);text-align:center}
.u5-eqs .mk-eq{font-size:1.15em}.u5-tv .mk-op{font-size:.8em;width:2em;height:2em}.u5-tv .mk-step{font-size:.8em}
.u5-in{display:flex;flex-wrap:wrap;gap:.5em .9em;align-items:center;justify-content:center}
.u5-tv{display:inline-flex;align-items:center;gap:.3em;flex-wrap:wrap;justify-content:center;background:var(--card);border:2px solid var(--card-line);border-radius:1em;padding:.3em .5em}
.u5-tv>em{font-style:normal;font-weight:700;color:var(--paper-muted);font-size:.9em}
.u5-tv .mk-step{font-size:.92em}
.u5-conv{font-weight:700;font-size:1.1em;background:var(--foil-soft);border:2px dashed var(--foil);border-radius:.6em;padding:.2em .7em;transition:opacity .3s}
.u5-conv.hid{opacity:0}
.u5-cal{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px;width:min(100%,27em)}
.u5-cal .h{font-size:.68em;text-align:center;font-weight:700;color:#fff;background:var(--pv-ratus);border-radius:.4em;padding:.25em 0}
.u5-cal .h.sun{background:var(--op-sub)}
.u5-cal button{font:inherit;font-weight:700;font-size:.95em;background:var(--card);border:2px solid var(--card-line);border-radius:.5em;color:var(--paper-ink);display:flex;flex-direction:column;align-items:flex-start;justify-content:flex-start;padding:.1em .3em;cursor:pointer;position:relative;min-height:2.5em;text-align:left;transition:background-color .2s,border-color .2s}
.u5-cal button.sun{color:var(--op-sub)}
.u5-cal button small{font-size:.46em;line-height:1.05;font-weight:600;color:var(--op-sub)}
.u5-cal button.hit{background:var(--pv-puluh-s);border-color:var(--pv-puluh)}
.u5-cal button.hop{background:var(--pv-ratus-s);border-color:var(--pv-ratus)}
.u5-cal button.sel{box-shadow:0 0 0 3px var(--pv-ratus)}
.u5-cal button.tgt{background:var(--foil-soft);border-color:var(--foil);box-shadow:0 0 0 3px var(--foil)}
.u5-cal button[data-n]::after{content:attr(data-n);position:absolute;right:.15em;bottom:.12em;font-size:.55em;background:var(--pv-puluh);color:#fff;border-radius:999px;padding:.05em .45em;font-size:.72em;animation:mkPop .4s both}
.u5-cal .e{visibility:hidden}
.u5-cari{gap:.3em!important}.u5-cari .pill{min-height:0!important;padding:.15em .6em!important;font-size:.8em!important}
.u5-calhd{font-size:1.25em;font-weight:700}
.u5-info{font-family:var(--body);font-size:.88em;line-height:1.45;max-width:27em}
.u5-info b{color:var(--pv-ratus)}
.u5-tbl{border-collapse:collapse;font-size:.85em}
.u5-tbl td,.u5-tbl th{border:2px solid var(--card-line);padding:.2em .6em;text-align:left}
.u5-tbl th{background:var(--pv-ratus);color:#fff;font-weight:600}
.u5-tl .hl{font-size:14px}
`;document.head.append(s);}

/* ---------- utiliti masa ---------- */
const pad=n=>String(n).padStart(2,'0');
const wrap=t=>((t%1440)+1440)%1440;
function per(t){t=wrap(t);if(t===0)return 'tengah malam';const h=Math.floor(t/60);if(h<12)return 'pagi';if(h<14)return 'tengah hari';if(h<20)return 'petang';return 'malam';}
function hm(t){t=wrap(t);const h=Math.floor(t/60),m=t%60;return (h%12||12)+':'+pad(m);}
const fmtT=t=>hm(t)+' '+per(t);
/* "3 jam 20 minit" (tanpa bahagian sifar) */
function mix(x,y,nb,ns){if(!x&&!y)return '0 '+ns;return [x?x+' '+nb:'',y?y+' '+ns:''].filter(Boolean).join(' ');}
const U={jm:{nb:'jam',ns:'minit',f:60},ms:{nb:'minit',ns:'saat',f:60},mh:{nb:'minggu',ns:'hari',f:7},tb:{nb:'tahun',ns:'bulan',f:12}};

/* ---------- jam analog ---------- */
function makeClock(K,sm){const {sv}=K;
  const s=sv('svg',{class:'u5-clock'+(sm?' sm':''),viewBox:sm?'-118 -118 236 236':'-142 -142 284 284',role:'img','aria-label':'Jam analog'});
  s.append(sv('circle',{r:112,class:'u5-face'}));
  for(let i=0;i<60;i++){const a=i*Math.PI/30,big=i%5===0,r1=big?91:98,r2=104;
    s.append(sv('line',{x1:(Math.sin(a)*r1).toFixed(1),y1:(-Math.cos(a)*r1).toFixed(1),x2:(Math.sin(a)*r2).toFixed(1),y2:(-Math.cos(a)*r2).toFixed(1),class:big?'u5-tk big':'u5-tk'}));}
  for(let i=1;i<=12;i++){const a=i*Math.PI/6;s.append(sv('text',{x:(Math.sin(a)*73).toFixed(1),y:(-Math.cos(a)*73+8).toFixed(1),'text-anchor':'middle',class:'u5-num',text:i}));}
  const ring=sv('g',{class:'u5-ring'});
  for(let i=0;i<12;i++){const a=i*Math.PI/6;ring.append(sv('text',{x:(Math.sin(a)*126).toFixed(1),y:(-Math.cos(a)*126+5).toFixed(1),'text-anchor':'middle',text:i?i*5:60}));}
  const mh=sv('g',{class:'u5-mh'}),hh=sv('g',{class:'u5-hh'});
  mh.append(sv('line',{x1:0,y1:16,x2:0,y2:-86,class:'u5-hand m'}),sv('circle',{cx:0,cy:-86,r:sm?0:7,class:'u5-knob'}),sv('line',{x1:0,y1:-20,x2:0,y2:-96,class:'u5-hit'}));
  hh.append(sv('line',{x1:0,y1:12,x2:0,y2:-54,class:'u5-hand h'}),sv('line',{x1:0,y1:-8,x2:0,y2:-58,class:'u5-hit'}));
  if(sm)s.querySelectorAll('.u5-hit').forEach(x=>x.remove());
  s.append(ring,mh,hh,sv('circle',{r:7,class:'u5-pin'}));
  function set(t){t=wrap(t);const h=Math.floor(t/60)%12,m=t%60;hh.setAttribute('transform',`rotate(${h*30+m*.5})`);mh.setAttribute('transform',`rotate(${m*6})`);}
  return {el:s,set,hh,mh,ring};}

/* ---------- langit (matahari / bulan) ---------- */
function makeSky(K){const {sv}=K;const s=sv('svg',{class:'u5-sky',viewBox:'0 0 300 150',role:'img','aria-label':'Langit'});
  const bg=sv('rect',{class:'bg',width:300,height:150,rx:18});
  const stars=sv('g',{fill:'#fff'});[[30,25],[70,50],[120,20],[170,42],[220,18],[262,48],[95,80],[245,85],[150,70],[40,90]].forEach(([x,y],i)=>stars.append(sv('circle',{cx:x,cy:y,r:i%3?1.6:2.4})));
  const sun=sv('g');for(let i=0;i<8;i++){const a=i*Math.PI/4;sun.append(sv('line',{x1:Math.cos(a)*21,y1:Math.sin(a)*21,x2:Math.cos(a)*29,y2:Math.sin(a)*29,stroke:'#FFB300','stroke-width':4,'stroke-linecap':'round'}));}
  sun.append(sv('circle',{r:16,fill:'#FFD43B',stroke:'#FFB300','stroke-width':3}));
  const moon=sv('g');moon.append(sv('path',{d:'M6 -15 A16 16 0 1 0 6 15 A12 12 0 1 1 6 -15Z',fill:'#F4F1DE'}));
  const hill=sv('path',{d:'M0 122 Q70 96 150 118 T300 110 V150 H0Z',fill:'#4FAF5A'});
  const house=sv('g',{transform:'translate(214 96)'});house.append(sv('rect',{x:0,y:8,width:30,height:20,fill:'#F5E6C8'}),sv('path',{d:'M-4 10 L15 -6 L34 10Z',fill:'#D9534F'}));
  const win=sv('rect',{x:11,y:13,width:8,height:8,fill:'#6CB8FF'});house.append(win);
  const clip=sv('clipPath',{id:'u5skyclip'+Math.floor(Math.random()*1e6)});clip.append(sv('rect',{width:300,height:150,rx:18}));
  const g=sv('g',{'clip-path':'url(#'+clip.id+')'});g.append(bg,stars,sun,moon,hill,house);s.append(sv('defs',{},clip),g);
  function set(t){t=wrap(t);
    const col=t<300||t>=1230?'#1B2A4A':t<390?'#F2A65A':t<480?'#9CD3F2':t<1050?'#6EC1F0':t<1140?'#F2955B':'#5A4A8A';
    bg.setAttribute('fill',col);stars.setAttribute('opacity',t<330||t>=1170?1:0);
    win.setAttribute('fill',t<390||t>=1140?'#FFD43B':'#6CB8FF');
    const arc=(f)=>[20+260*f,128-100*Math.sin(Math.PI*f)];
    if(t>=360&&t<=1140){const [x,y]=arc((t-360)/780);sun.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)})`);sun.setAttribute('opacity',1);moon.setAttribute('opacity',0);}
    else{const [x,y]=arc(((t-1140+1440)%1440)/660);moon.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)})`);moon.setAttribute('opacity',1);sun.setAttribute('opacity',0);}}
  return {el:s,set};}

/* ---------- model bar (unit besar = bar penuh, unit kecil = bar separa) ---------- */
function bars(K,big,small,u,o){o=o||{};const {el}=K;const seg=u.f===60?12:u.f,per1=u.f/seg;
  const box=el('div',{class:'u5-bars'});
  const one=(fill,label,cls,i)=>{const b=el('div',{class:'u5-bar '+(cls||'')+(o.anim?' new':'')});if(o.anim)b.style.animationDelay=(i*.12)+'s';
    const c=el('div',{class:'u5-cells'+(seg<=12&&u.f!==60?' w':'')});
    for(let j=0;j<seg;j++){const p=Math.max(0,Math.min(1,(fill-j*per1)/per1));const x=el('i');x.style.setProperty('--p',(p*100).toFixed(1)+'%');c.append(x);}
    b.append(c,el('b',{html:label}));return b;};
  const n=Math.min(big,o.max||8);
  for(let i=0;i<n;i++){const b=one(u.f,`1 ${u.nb} = ${u.f} ${u.ns}`,'pv-ratus',i);box.append(b);}
  if(big>n)box.append(el('span',{class:'mk-note',text:'… ('+big+' bar)'}));
  if(small)box.append(one(small,`${small} ${u.ns}`,'pv-sa',n));
  if(!big&&!small)box.append(el('span',{class:'mk-note',text:'0'}));
  return box;}

/* ---------- bentuk lazim berunit (jam|minit atau minit|saat), API sama seperti K.lazim ---------- */
function mixCalc(K,o){const {el,OPS}=K;const op=o.op,u=o.u,f=u.f,NB=u.nb,NS=u.ns,A=o.a;
  const cells=[],steps=[''],focus=[];let rows=0,ncols=3;
  const C=(r,c,t,cls,s,extra)=>{const x=Object.assign({r,c,t:String(t),cls:cls||'',s:s||0,ch:[]},extra||{});cells.push(x);rows=Math.max(rows,r+1);ncols=Math.max(ncols,c+1);return x;};
  const S=(t,fc)=>{steps.push(t);focus.push(fc||[]);return steps.length-1;};
  const opc=k=>({oc:'var(--op-'+OPS[k].c+')'});
  C(0,1,NB,'hd pv-ratus');C(0,2,NS,'hd pv-sa');
  let res,rem=0;
  if(op==='+'||op==='-'){const B=o.b;
    const ca=C(2,1,A[0],'pv-ratus'),cb=C(2,2,A[1],'pv-sa');
    C(3,0,OPS[op].s,'ul op',0,opc(op));C(3,1,B[0],'ul pv-ratus');C(3,2,B[1],'ul pv-sa');
    if(op==='+'){const sm=A[1]+B[1],q=Math.floor(sm/f),r=sm%f;
      let k=S(`<span class="k">${NS}</span>${A[1]} + ${B[1]} = <b>${sm} ${NS}</b>.`+(q?'':` Tulis <b>${sm}</b>.`),[2]);
      const rs=C(4,2,sm,'ans dl',k);
      if(q){k=S(`<span class="k">kumpul semula</span>${sm} ${NS} ≥ ${f} ${NS}. ${sm} − ${q*f} = ${r}, jadi ${sm} ${NS} = <b>${q} ${NB} ${r} ${NS}</b>. Tulis <b>${r}</b>, kumpul semula <b>${q}</b> ke lajur ${NB}.`,[2]);rs.ch.push({s:k,t:String(r)});C(1,1,q,'sm',k);}
      const big=A[0]+B[0]+q;k=S(`<span class="k">${NB}</span>${A[0]} + ${B[0]}${q?' + <b>'+q+'</b>':''} = <b>${big}</b>. Tulis <b>${big}</b>.`,[1]);C(4,1,big,'ans dl',k);
      res=[big,r];}
    else{let a0=A[0],a1=A[1];
      if(a1<B[1]){const k=S(`<span class="k">pinjam</span>${a1} ${NS} kurang daripada ${B[1]} ${NS}. Pinjam <b>1 ${NB} = ${f} ${NS}</b>: ${a0} ${NB} menjadi <b>${a0-1}</b>, ${a1} + ${f} = <b>${a1+f}</b> ${NS}.`,[1,2]);
        ca.ch.push({s:k,cls:'x'});cb.ch.push({s:k,cls:'x'});C(1,1,a0-1,'sm br',k);C(1,2,a1+f,'sm br',k);a0--;a1+=f;}
      let k=S(`<span class="k">${NS}</span>${a1} − ${B[1]} = <b>${a1-B[1]}</b>. Tulis <b>${a1-B[1]}</b>.`,[2]);C(4,2,a1-B[1],'ans dl',k);
      k=S(`<span class="k">${NB}</span>${a0} − ${B[0]} = <b>${a0-B[0]}</b>. Tulis <b>${a0-B[0]}</b>.`,[1]);C(4,1,a0-B[0],'ans dl',k);
      res=[a0-B[0],a1-B[1]];}
    C(4,0,'','dl',1);
  }else if(op==='*'){const n=o.b;
    C(2,1,A[0],'pv-ratus');C(2,2,A[1],'pv-sa');C(3,0,'×','ul op',0,opc('*'));C(3,1,'','ul');C(3,2,n,'ul');
    const pm=A[1]*n,q=Math.floor(pm/f),r=pm%f;
    let k=S(`<span class="k">${NS}</span>${A[1]} × ${n} = <b>${pm} ${NS}</b>.`+(q?'':` Tulis <b>${pm}</b>.`),[2]);const rs=C(4,2,pm,'ans dl',k);
    if(q){k=S(`<span class="k">kumpul semula</span>${pm} ${NS} = ${q} × ${f} + ${r} = <b>${q} ${NB} ${r} ${NS}</b>. Tulis <b>${r}</b>, kumpul semula <b>${q}</b> ke lajur ${NB}.`,[2]);rs.ch.push({s:k,t:String(r)});C(1,1,q,'sm',k);}
    const big=A[0]*n+q;k=S(`<span class="k">${NB}</span>${A[0]} × ${n} = ${A[0]*n}${q?', tambah <b>'+q+'</b> = '+big:''}. Tulis <b>${big}</b>.`,[1]);C(4,1,big,'ans dl',k);
    C(4,0,'','dl',1);res=[big,r];
  }else{const n=o.b;
    const q1=Math.floor(A[0]/n),r1=A[0]%n,tot=r1*f+A[1],q2=Math.floor(tot/n),r2=tot%n;
    C(2,0,n,'op brk',0,opc('/'));C(2,1,A[0],'ov pv-ratus');C(2,2,A[1],'ov pv-sa');
    let k=S(`<span class="k">${NB}</span>${A[0]} ÷ ${n} = <b>${q1}</b>${r1?' baki <b>'+r1+'</b>':''}. Tulis <b>${q1}</b> di atas. (${q1} × ${n} = ${q1*n})`,[1]);
    C(1,1,q1,'ans',k);C(3,0,'−','op',k,opc('-'));C(3,1,q1*n,'ul',k);C(4,1,r1,'',k);
    k=S(r1?`<span class="k">tukar baki</span>${r1} ${NB} = ${r1} × ${f} = ${r1*f} ${NS}. Tambah ${A[1]} ${NS}: ${r1*f} + ${A[1]} = <b>${tot} ${NS}</b>.`:`<span class="k">${NS}</span>Tiada baki ${NB}. Bawa turun <b>${A[1]} ${NS}</b>.`,[2]);
    C(4,2,tot,'',k);if(r1)C(4,3,`← ${r1} ${NB} = ${r1*f} ${NS}`,'nt',k);
    k=S(`<span class="k">${NS}</span>${tot} ÷ ${n} = <b>${q2}</b>${r2?' baki <b>'+r2+'</b>':''}. Tulis <b>${q2}</b> di atas. (${q2} × ${n} = ${q2*n})`,[2]);
    C(1,2,q2,'ans',k);C(5,1,'−','op',k,opc('-'));C(5,2,q2*n,'ul',k);C(6,2,r2,'ans',k);
    res=[q1,q2];rem=r2;}
  const answerText=mix(res[0],res[1],NB,NS)+(rem?' baki '+rem+' '+NS:'');
  S(`Jawapan: <b>${answerText}</b>`);
  /* lukis (gaya sama dengan K.lazim) */
  const g=el('div',{class:'mk-lz u5-lz',role:'img','aria-label':'Pengiraan masa bentuk lazim'});
  g.style.gridTemplateColumns=`repeat(${ncols},auto)`;g.style.gridTemplateRows=`repeat(${rows},minmax(1.55em,auto))`;
  [[1,'pv-ratus'],[2,'pv-sa']].forEach(([c,k])=>{const s=el('div',{class:'stripe '+k});s.style.gridColumn=c+1;g.append(s);});
  const fb=el('div',{class:'focus'});fb.style.opacity=0;g.append(fb);
  cells.forEach(x=>{const d=el('div',{class:'c'});d.style.gridRow=x.r+1;d.style.gridColumn=x.c+1;if(x.oc)d.style.setProperty('--oc',x.oc);x.d=d;g.append(d);});
  let k=0;
  function paint(anim){cells.forEach(x=>{let t=x.t,cls=x.cls;let chd=false;x.ch.forEach(c=>{if(c.s<=k){if(c.t!=null){t=c.t;chd=c.s===k;}if(c.cls)cls+=' '+c.cls;}});
      const vis=x.s<=k;x.d.className='c '+cls+(vis?'':' hid')+(anim&&vis&&(x.s===k||chd)&&k>0&&t?' new':'');x.d.textContent=vis?t:t;});
    const fc=focus[k-1]||[];if(fc.length&&k>0){fb.style.gridColumn=(Math.min(...fc)+1)+'/'+(Math.max(...fc)+2);fb.style.opacity=1;}else fb.style.opacity=0;}
  const api={el:g,n:steps.length-1,get k(){return k;},result:res,rem,answerText,onStep:null,
    text:i=>steps[i==null?k:i]||'',
    step(){if(k>=steps.length-1)return false;k++;paint(true);api.onStep&&api.onStep(k,steps[k]);return true;},
    all(){k=steps.length-1;paint(false);},reset(){k=0;paint(false);},done:()=>k>=steps.length-1};
  paint(false);return api;}

/* =====================================================================
   1. JAM AJAIB
   ===================================================================== */
SC.u5jam=function(opt,K){css();const {el,sv}=K;
  const st={t:450};let rd=0,hide=false;
  const clock=makeClock(K),sky=makeSky(K);
  const dig=el('div',{class:'u5-dig','aria-live':'polite'},el('span',{class:'t'}),el('span',{class:'p'}));
  const words=el('div',{class:'u5-words'});
  const perChip=el('span',{class:'u5-chip'});
  const stepsIn=el('div',{class:'u5-in'});
  const side=el('div',{class:'u5-side'},sky.el,perChip,dig,words,stepsIn);
  K.root.append(el('div',{class:'u5-wrap'},clock.el,side));
  K.root.append(el('p',{class:'mk-note',html:'Seret <b style="color:var(--pv-ratus)">jarum panjang (minit)</b> atau <b style="color:var(--pv-sa)">jarum pendek (jam)</b>. Jam digital dan langit berubah bersama.'}));
  const sh=K.stepper('Jam',{values:[1,2,3,4,5,6,7,8,9,10,11,12],val:7,into:stepsIn,fn:v=>{const pm=st.t>=720;setT(((v%12)+(pm?12:0))*60+st.t%60);}});
  const sm=K.stepper('Minit',{min:0,max:59,val:30,into:stepsIn,show:x=>pad(x),fn:v=>{setT(Math.floor(st.t/60)*60+v);}});
  const rg=K.range('Sepanjang hari',0,1435,5,st.t,v=>setT(v),v=>fmtT(v));
  const COL={pagi:'#F2802E','tengah hari':'#E0A800',petang:'#E8384F',malam:'#5A4AB0','tengah malam':'#1B2A4A'};
  function paint(){const t=st.t,h12=Math.floor(t/60)%12||12,m=t%60;clock.set(t);sky.set(t);
    dig.firstChild.textContent=hide?'?:??':hm(t);dig.lastChild.textContent=hide?'':per(t);
    perChip.textContent=hide?'?':(per(t)==='tengah malam'?'🌙 tengah malam':(t>=360&&t<1140?'☀️ ':'🌙 ')+per(t));perChip.style.setProperty('--c',COL[per(t)]);
    words.innerHTML=hide?'':`pukul <b>${K.words(h12)}</b>${m?' '+K.words(m)+' minit':''} ${per(t)}`;
    sh.set(h12,true);sm.set(m,true);rg.set(t);}
  function clearHL(){clock.hh.classList.remove('u5-hl');clock.mh.classList.remove('u5-hl');clock.ring.classList.remove('on');sky.el.classList.remove('on');}
  function setT(t,silent){st.t=wrap(t);rd=0;hide=false;clearHL();K.stepLabel();paint();if(!silent)K.say(`Jam menunjukkan <b>${fmtT(st.t)}</b>.`);}
  /* seret jarum */
  let drag=null;const svg=clock.el;
  function pt(e){const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(svg.getScreenCTM().inverse());}
  function move(e){const q=pt(e);if(Math.hypot(q.x,q.y)<10)return;let ang=Math.atan2(q.x,-q.y)*180/Math.PI;if(ang<0)ang+=360;
    if(drag==='m'){const nm=Math.round(ang/6)%60;let d=nm-st.t%60;if(d<-30)d+=60;if(d>30)d-=60;if(d)setT(st.t+d,true);}
    else{const tg=(Math.round(ang*2/5)*5)%720;let d=tg-st.t%720;if(d<-360)d+=720;if(d>360)d-=720;if(d)setT(st.t+d,true);}}
  svg.addEventListener('pointerdown',e=>{drag=e.target.closest&&e.target.closest('.u5-hh')?'h':'m';try{svg.setPointerCapture(e.pointerId);}catch(x){}e.preventDefault();move(e);});
  svg.addEventListener('pointermove',e=>{if(drag)move(e);});
  ['pointerup','pointercancel'].forEach(ev=>svg.addEventListener(ev,()=>{if(drag){drag=null;K.say(`Jam menunjukkan <b>${fmtT(st.t)}</b>.`,'yes');}}));
  /* langkah membaca jam */
  function readStep(){const t=st.t,h12=Math.floor(t/60)%12||12,m=t%60,f5=Math.floor(m/5);
    if(rd===0){hide=true;paint();}
    rd++;clearHL();
    if(rd===1){clock.hh.classList.add('u5-hl');K.say(m===0?`<b>Jarum pendek</b> menunjuk <b>${h12}</b> dan jarum panjang di 12. Jadi pukul <b>${h12}</b> tepat.`:`<b>Jarum pendek</b> sudah melepasi <b>${h12}</b> (belum sampai ${h12%12+1}). Jadi pukul <b>${h12}</b>.`);}
    else if(rd===2){clock.mh.classList.add('u5-hl');clock.ring.classList.add('on');
      const seq=Array.from({length:Math.min(f5,12)},(_,i)=>(i+1)*5);
      K.say(m===0?'<b>Jarum panjang</b> menunjuk 12, jadi <b>0 minit</b> (tepat).':m%5===0?`<b>Jarum panjang</b> menunjuk ${f5}. Kira lompat 5: ${seq.join(', ')} → <b>${m} minit</b>.`:
        `<b>Jarum panjang</b> melepasi ${f5||12}${f5?`: kira 5, 10, … hingga ${f5*5}`:''}, kemudian tambah ${m%5} garis kecil → <b>${m} minit</b>.`);}
    else if(rd===3){sky.el.classList.add('on');K.say(`Lihat langit: ${t>=360&&t<1140?'matahari':'bulan'} kelihatan. Waktu <b>${per(t)}</b>.`);}
    else{hide=false;paint();K.say(`Waktu ialah <b>${fmtT(t)}</b>. ${K.pick(K.PRAISE)}`,'yes');}
    K.stepLabel(rd>=4?'✅ Selesai':'👣 Langkah '+(rd+1)+'/4');if(rd>=4)rd=0;}
  function rnd(){const h=K.rand(0,23),m=Math.random()<.7?K.rand(0,11)*5:K.rand(0,59);return h*60+m;}
  const api={
    setOpt(o){setT(o.t!=null?o.t:st.t);K.say(`Seret jarum jam atau gerakkan peluncur. Tekan <b>👣 Langkah</b> untuk belajar membaca jam.`);},
    random(){setT(rnd());},
    step(){readStep();},
    reset(){setT(st.t,true);K.say('Mari baca jam sekali lagi. Tekan <b>👣 Langkah</b>.');},
    challenge(){const t=rnd();setT(t,true);hide=true;paint();
      const h=Math.floor(t/60),m=t%60,h12=h%12||12;const opts=new Set([fmtT(t)]);
      const cand=[];if(m%5===0&&m>0&&m/5!==h12){cand.push(fmtT((h-h12%12)*60+(m/5%12)*60+((h12%12)*5)));}
      cand.push(fmtT(t+720),fmtT(t+60),fmtT(t-60),fmtT(t+5),fmtT(t-10),fmtT(t+30));
      K.shuffle(cand).forEach(c=>{if(opts.size<4)opts.add(c);});
      K.ask({sayQ:'Baca soalan, kemudian pilih atau taip jawapan anda.',q:'Pukul berapakah yang ditunjukkan oleh jam ini? Lihat jarum dan langit.',choices:K.shuffle([...opts]),ans:fmtT(t),
        hint:'Jarum pendek = jam, jarum panjang = minit (kira lompat 5). Matahari atau bulan menunjukkan pagi, petang atau malam.',reveal:fmtT(t),
        onRight:()=>{hide=false;paint();},onReveal:()=>{setT(t,true);rd=0;readStep();},next:()=>api.challenge()});}
  };
  return api;};

/* =====================================================================
   2. GARIS MASA (waktu mula + tempoh = waktu tamat)
   ===================================================================== */
SC.u5jadual=function(opt,K){css();const {el}=K;
  const ACT=['Kelas tuisyen','Latihan bola sepak','Lawatan ke zoo','Kem pengakap','Gotong-royong','Pertandingan kuiz','Kelas renang','Sambutan Hari Guru','Latihan koir','Program membaca'];
  const st={mula:450,j:2,m:20,mode:'tamat',act:ACT[0]};
  const eqBox=el('div');const clocks=el('div',{class:'u5-wrap'});
  const c1=makeClock(K,true),c2=makeClock(K,true);
  const t1=el('div',{class:'u5-dig'},el('span',{class:'t'}),el('span',{class:'p'})),t2=el('div',{class:'u5-dig'},el('span',{class:'t'}),el('span',{class:'p'}));
  const durChip=el('span',{class:'u5-chip'});
  clocks.append(el('div',{class:'u5-side'},el('b',{text:'Mula'}),c1.el,t1),el('div',{class:'u5-side'},el('span',{text:'➜',style:{fontSize:'2em',color:'var(--op-add)'}}),durChip),el('div',{class:'u5-side'},el('b',{text:'Tamat'}),c2.el,t2));
  const lineBox=el('div',{class:'mk-card u5-tl',style:{width:'100%',maxWidth:'46em'}});
  const tbl=el('div');
  const inBox=el('div',{class:'u5-in'});
  K.root.append(eqBox,clocks,inBox,lineBox,tbl);
  const sMula=K.stepper('Mula',{min:0,max:1435,step:5,val:st.mula,into:inBox,show:fmtT,fn:v=>{st.mula=v;fix();sync();build();}});
  const sJ=K.stepper('Tempoh: jam',{min:0,max:9,val:st.j,into:inBox,fn:v=>{st.j=v;fix();sync();build();}});
  const sM=K.stepper('minit',{min:0,max:55,step:5,val:st.m,into:inBox,fn:v=>{st.m=v;fix();sync();build();}});
  const sT=K.stepper('Tamat',{min:0,max:1435,step:5,val:st.mula+140,into:inBox,show:fmtT,fn:v=>{const d=Math.max(5,v-st.mula);st.j=Math.floor(d/60);st.m=d%60;fix();sync();build();}});
  const setMode=K.seg([['tamat','Cari waktu tamat'],['tempoh','Cari tempoh']],st.mode,v=>{st.mode=v;sync();build();});
  const end=()=>st.mula+st.j*60+st.m;
  function fix(){st.m=Math.round(st.m/5)*5;if(st.m>=60){st.j+=Math.floor(st.m/60);st.m%=60;}if(st.j*60+st.m<5){st.m=5;}
    if(end()>1435){const d=1435-st.mula;if(d<5){st.mula=1430;st.j=0;st.m=5;}else{st.j=Math.floor(d/60);st.m=Math.floor(d%60/5)*5;}}}
  function sync(){const tp=st.mode==='tempoh';sJ.el.style.display=sM.el.style.display=tp?'none':'';sT.el.style.display=tp?'':'none';
    sMula.set(st.mula,true);sJ.set(st.j,true);sM.set(st.m,true);sT.setMin(0);sT.set(end(),true);sT.setMin(st.mula+5);}
  let hops=[],hi=0,nl=null,eqn=null;
  function digi(d,t,hid){d.firstChild.textContent=hid?'?:??':hm(t);d.lastChild.textContent=hid?'':per(t);}
  function build(){K.cancel();const e=end(),tp=st.mode==='tempoh',D=mix(st.j,st.m,'jam','minit');
    eqn=tp?K.eq([fmtT(e),'−',fmtT(st.mula),'=',{box:'?'}]):K.eq([fmtT(st.mula),'+',D,'=',{box:'?'}]);eqBox.replaceChildren(eqn);
    c1.set(st.mula);c2.set(tp?e:st.mula);digi(t1,st.mula);digi(t2,e,!tp);c2.el.style.opacity=tp?1:.35;
    durChip.textContent=tp?'tempoh ?':'+ '+D;durChip.style.setProperty('--c',tp?'var(--foil)':'var(--op-add)');
    /* garis masa */
    const lo=Math.floor(st.mula/60)*60,hiT=Math.max(Math.ceil(e/60)*60,lo+60),span=(hiT-lo)/60;
    nl=K.numberLine({min:lo,max:hiT,tick:span<=5?15:span<=8?30:60,label:span<=10?60:120,w:760,h:118,fmt:v=>hm(v)});
    nl.mark(st.mula,'','var(--pv-ratus)');
    lineBox.replaceChildren(el('h3',{html:`Garis masa: ${fmtT(lo)} hingga ${fmtT(hiT)}`}),nl);
    hops=[];for(let i=0;i<st.j;i++)hops.push([st.mula+i*60,st.mula+(i+1)*60,'+1 jam','var(--op-add)']);
    if(st.m)hops.push([st.mula+st.j*60,e,'+'+st.m+' minit','var(--pv-sa)']);hi=0;
    /* jadual */
    const t=el('table',{class:'u5-tbl'});t.append(el('tr',{},el('th',{text:'Waktu'}),el('th',{text:'Aktiviti'})),
      el('tr',{},el('td',{text:fmtT(st.mula)}),el('td',{text:st.act+' bermula'})),
      el('tr',{},el('td',{text:tp?fmtT(e):'?'}),el('td',{text:st.act+' tamat'})));
    tbl.replaceChildren(K.card('Jadual aktiviti',t));
    K.stepLabel('👣 Langkah 1/'+hops.length);
    K.say(tp?`${st.act} bermula <b>${fmtT(st.mula)}</b> dan tamat <b>${fmtT(e)}</b>. Berapa lamakah? Tekan 👣 Langkah untuk melompat.`:`${st.act} bermula <b>${fmtT(st.mula)}</b> selama <b>${D}</b>. Bilakah ia tamat? Tekan 👣 Langkah.`);}
  function hop(){if(hi>=hops.length){build();return;}const h=hops[hi++],last=hi>=hops.length,e=end(),tp=st.mode==='tempoh';
    K.stepLabel(last?'✅ Selesai':'👣 Langkah '+(hi+1)+'/'+hops.length);
    K.run(async()=>{c2.set(h[1]);c2.el.style.opacity=1;digi(t2,h[1]);await nl.hop(h[0],h[1],h[2],h[3],500);
      if(last){nl.mark(e,'','var(--pv-pt)');const D=mix(st.j,st.m,'jam','minit');eqn.fill(0,tp?D:fmtT(e));
        tbl.querySelectorAll('td')[2].textContent=fmtT(e);
        K.say(tp?`Lompat ${hops.map(x=>x[2]).join(', ')}. Tempoh ialah <b>${D}</b>.`:`${fmtT(st.mula)} + ${D} = <b>${fmtT(e)}</b>. ${K.pick(K.PRAISE)}`,'yes');}
      else K.say(`${fmtT(h[0])} ${h[2]} → <b>${fmtT(h[1])}</b>.`);});}
  function gen(){st.mula=K.rand(72,240)*5;st.j=K.rand(0,3);st.m=K.rand(st.j?0:2,11)*5;st.act=K.pick(ACT);fix();}
  const api={
    setOpt(o){if(o.mula!=null)st.mula=o.mula;if(o.j!=null)st.j=o.j;if(o.m!=null)st.m=o.m;if(o.mode)st.mode=o.mode;fix();setMode(st.mode);sync();build();},
    random(){gen();sync();build();},
    step(){hop();},
    reset(){build();},
    challenge(){const s0=K.rand(84,216)*5,j=K.rand(0,2),m=K.rand(j?1:3,11)*5,e=s0+j*60+m,act=K.pick(ACT),tp=Math.random()<.4,D=mix(j,m,'jam','minit');
      const set=()=>{st.mula=s0;st.j=j;st.m=m;st.act=act;st.mode=tp?'tempoh':'tamat';fix();setMode(st.mode);sync();build();};
      const ans=tp?D:fmtT(e);const o=new Set([ans]);
      const cand=tp?[mix(j+1,m,'jam','minit'),mix(j,(m+30)%60,'jam','minit'),mix(Math.max(0,j-1)+1,(m+15)%60,'jam','minit'),mix(j,Math.abs(60-m),'jam','minit'),mix(j+2,m,'jam','minit')]:[fmtT(e+60),fmtT(e-60),fmtT(e+720),fmtT(e+10),fmtT(e-30),fmtT(e+30)];
      K.shuffle(cand).forEach(c=>{if(o.size<4&&c!==ans)o.add(c);});
      K.ask({sayQ:'Baca soalan, kemudian pilih atau taip jawapan anda.',q:tp?`${act} bermula pada pukul <b>${fmtT(s0)}</b> dan tamat pada pukul <b>${fmtT(e)}</b>. Berapakah tempohnya?`:`${act} bermula pada pukul <b>${fmtT(s0)}</b> dan mengambil masa <b>${D}</b>. Pukul berapakah ${act.toLowerCase()} tamat?`,
        choices:K.shuffle([...o]),ans,hint:'Lompat +1 jam dahulu, kemudian tambah minit. Ingat 60 minit = 1 jam.',reveal:ans,
        onReveal:()=>{set();for(let i=0;i<hops.length;i++)hop();},next:()=>api.challenge()});}
  };
  return api;};

/* =====================================================================
   3. MESIN TUKAR UNIT
   ===================================================================== */
SC.u5tukar=function(opt,K){css();const {el}=K;
  const st={jenis:'jm',arah:'ke',a:3,b:20};
  const mes=el('div',{class:'u5-mesin'});const barBox=el('div',{class:'mk-card',style:{maxWidth:'44em'}});const work=el('div',{class:'u5-work mk-card'});
  const inBox=el('div',{class:'u5-in'});
  K.root.append(inBox,mes,barBox,work);
  const setJ=K.seg([['jm','jam ↔ minit'],['ms','minit ↔ saat'],['mh','minggu ↔ hari'],['tb','tahun ↔ bulan']],st.jenis,v=>{st.jenis=v;gen(true);sync();build();});
  const setA=K.seg([['ke','besar → kecil'],['dari','kecil → besar']],st.arah,v=>{st.arah=v;sync();build();});
  const sA=K.stepper('',{min:0,max:9,val:st.a,into:inBox,fn:v=>{st.a=v;build();}});const lA=el('b');
  const sB=K.stepper('',{min:0,max:59,val:st.b,into:inBox,fn:v=>{st.b=v;build();}});const lB=el('b');
  const sN=K.stepper('',{min:0,max:599,val:200,into:inBox,fn:v=>{const u=U[st.jenis];st.a=Math.floor(v/u.f);st.b=v%u.f;build();}});const lN=el('b');
  sA.el.after(lA);sB.el.after(lB);sN.el.after(lN);
  function sync(){const u=U[st.jenis],dari=st.arah==='dari';
    [sA.el,lA,sB.el,lB].forEach(x=>x.style.display=dari?'none':'');[sN.el,lN].forEach(x=>x.style.display=dari?'':'none');
    lA.textContent=u.nb;lB.textContent=u.ns;lN.textContent=u.ns;
    sB.set(0,true);sN.set(0,true);sB.setMax(u.f-1);sN.setMax(9*u.f+u.f-1);sA.set(st.a,true);sB.set(st.b,true);sN.set(st.a*u.f+st.b,true);}
  let wk=[],wi=0;
  function build(){K.cancel();const u=U[st.jenis],dari=st.arah==='dari',N=st.a*u.f+st.b,big=mix(st.a,st.b,u.nb,u.ns);
    const inp=el('div',{class:'u5-box',html:dari?`${N} ${u.ns}`:big});const out=el('div',{class:'u5-box out',html:dari?big:`${N} ${u.ns}`});
    const gear=el('div',{class:'u5-gear'},el('span',{text:'⚙️'}),el('div',{html:dari?`÷ ${u.f}`:`× ${u.f}${st.b?' + '+st.b:''}`}));
    mes.replaceChildren(inp,el('b',{text:'➜'}),gear,el('b',{text:'➜'}),out);
    barBox.replaceChildren(el('h3',{html:`Setiap bar penuh = <b>1 ${u.nb}</b> = ${u.f} ${u.ns}`}),bars(K,st.a,st.b,u,{anim:true,max:10}));
    wk=dari?[`Kumpulkan setiap <b>${u.f} ${u.ns}</b> menjadi 1 ${u.nb}: ${N} ÷ ${u.f} = <b>${st.a} baki ${st.b}</b>.`,`${st.a} kumpulan = <b>${st.a} ${u.nb}</b>, baki <b>${st.b} ${u.ns}</b>.`,`Jadi ${N} ${u.ns} = <b>${big}</b>.`]
      :[`1 ${u.nb} = ${u.f} ${u.ns}, jadi ${st.a} ${u.nb} = ${st.a} × ${u.f} = <b>${st.a*u.f} ${u.ns}</b>.`,`Tambah baki: ${st.a*u.f} + ${st.b} = <b>${N} ${u.ns}</b>.`,`Jadi ${big} = <b>${N} ${u.ns}</b>.`];
    wi=0;work.replaceChildren(el('h3',{text:'Jalan kira'}),...wk.map(t=>el('p',{html:t})));
    K.stepLabel('👣 Langkah 1/'+wk.length);
    K.say(dari?`Tukar <b>${N} ${u.ns}</b> kepada ${u.nb} dan ${u.ns}. Ingat: 1 ${u.nb} = ${u.f} ${u.ns}.`:`Tukar <b>${big}</b> kepada ${u.ns}. Ingat: 1 ${u.nb} = ${u.f} ${u.ns}.`);}
  function gen(keepDir){const u=U[st.jenis];st.a=K.rand(1,st.jenis==='tb'?5:6);st.b=K.rand(1,u.f-1);if(u.f===60&&Math.random()<.6)st.b=K.rand(1,11)*5;}
  const api={
    setOpt(o){if(o.jenis)st.jenis=o.jenis;if(o.arah)st.arah=o.arah;if(o.a!=null)st.a=o.a;if(o.b!=null)st.b=o.b;
      if(o.jenis&&o.a==null)gen();st.b=Math.min(st.b,U[st.jenis].f-1);setJ(st.jenis);setA(st.arah);sync();build();},
    random(){gen();sync();build();},
    step(){const ps=work.querySelectorAll('p');if(wi>=ps.length){wi=0;ps.forEach(p=>p.classList.remove('on'));}
      ps[wi].classList.add('on');K.say(wk[wi],wi===ps.length-1?'yes':null);wi++;K.stepLabel(wi>=ps.length?'✅ Selesai':'👣 Langkah '+(wi+1)+'/'+ps.length);},
    reset(){build();},
    challenge(){const jn=K.pick(['jm','jm','ms','mh','tb']),u=U[jn],a=K.rand(1,jn==='tb'?4:5),b=u.f===60?K.rand(1,11)*5:K.rand(1,u.f-1),N=a*u.f+b,dari=Math.random()<.5;
      const set=()=>{st.jenis=jn;st.a=a;st.b=b;st.arah=dari?'dari':'ke';setJ(jn);setA(st.arah);sync();build();};
      if(!dari)K.ask({sayQ:'Baca soalan, kemudian pilih atau taip jawapan anda.',q:`<b>${mix(a,b,u.nb,u.ns)}</b> = ? ${u.ns}`,ans:N,unit:u.ns,hint:`Darab ${a} dengan ${u.f}, kemudian tambah ${b}.`,reveal:N+' '+u.ns,onReveal:()=>{set();for(let i=0;i<3;i++)api.step();},next:()=>api.challenge()});
      else{const ans=mix(a,b,u.nb,u.ns),o=new Set([ans]);K.shuffle([mix(a+1,b,u.nb,u.ns),mix(a-1>0?a-1:a+2,b,u.nb,u.ns),mix(a,(b+u.f/2|0)%u.f||1,u.nb,u.ns),mix(Math.floor(N/10),N%10,u.nb,u.ns)]).forEach(c=>{if(o.size<4&&c!==ans)o.add(c);});
        K.ask({sayQ:'Baca soalan, kemudian pilih atau taip jawapan anda.',q:`<b>${N} ${u.ns}</b> = ?`,choices:K.shuffle([...o]),ans,hint:`Berapa kumpulan ${u.f} dalam ${N}? Bakinya ialah ${u.ns}.`,reveal:ans,onReveal:()=>{set();for(let i=0;i<3;i++)api.step();},next:()=>api.challenge()});}}
  };
  return api;};

/* =====================================================================
   4. KIRA MASA (+ − × ÷, bentuk lazim berunit)
   ===================================================================== */
SC.u5kira=function(opt,K){css();const {el,OPS}=K;
  const UNI={jm:U.jm,ms:U.ms,j:{one:'jam'},m:{one:'minit',conv:U.jm},s:{one:'saat',conv:U.ms}};
  const st={op:'+',u:'jm',a:[3,45],b:[2,30],c:null,op2:'-'};
  const isMix=()=>st.u==='jm'||st.u==='ms';const md=()=>st.op==='*'||st.op==='/';
  const tot=v=>Array.isArray(v)?v[0]*60+v[1]:v;const arr=n=>[Math.floor(n/60),n%60];
  const vstr=(v,u)=>Array.isArray(v)?mix(v[0],v[1],UNI[u||st.u].nb,UNI[u||st.u].ns):v+' '+UNI[u||st.u].one;
  const eqBox=el('div',{class:'u5-eqs'});const inBox=el('div',{class:'u5-in'});const work=el('div',{class:'u5-wrap'});const sbox=el('div',{class:'mk-steps'});const after=el('div',{class:'u5-side'});
  K.root.append(eqBox,inBox,work,sbox,after);
  const setOp=K.ops(['+','-','*','/'],st.op,v=>{st.op=v;if(md())st.c=null;gen();rebuild();});
  const setU=K.seg([['jm','jam &amp; minit'],['ms','minit &amp; saat'],['j','jam'],['m','minit'],['s','saat']],st.u,v=>{st.u=v;gen();rebuild();});
  const t3=K.toggle('＋ Nilai ketiga',false,v=>{if(md()){t3.setAttribute('aria-pressed','false');K.say('Nilai ketiga untuk operasi <b>tambah dan tolak</b> sahaja.','no');return;}st.c=v?genC():null;rebuild();});
  /* ---- input ---- */
  function tin(key,label){const v=st[key],box=el('div',{class:'u5-tv'});if(label)box.append(el('em',{html:label}));
    if(Array.isArray(v)){const u=UNI[st.u];
      const s1=K.stepper('',{min:0,max:99,val:v[0],into:box,fn:x=>{st[key][0]=x;fix();refresh();}});box.append(el('em',{text:u.nb}));
      const s2=K.stepper('',{min:0,max:59,val:v[1],into:box,fn:x=>{st[key][1]=x;fix();refresh();}});box.append(el('em',{text:u.ns}));
      box._sync=()=>{s1.set(st[key][0],true);s2.set(st[key][1],true);};}
    else{const s=K.stepper('',{min:0,max:999,val:v,into:box,fn:x=>{st[key]=x;fix();refresh();}});box.append(el('em',{text:UNI[st.u].one}));box._sync=()=>s.set(st[key],true);}
    return box;}
  let boxes=[];
  function rebuild(){fix();inBox.replaceChildren();boxes=[];
    const ba=tin('a');inBox.append(ba);boxes.push(ba);
    inBox.append(el('span',{class:'mk-eq'},el('span',{class:'o '+OPS[st.op].c,text:OPS[st.op].s})));
    if(md()){const bx=el('div',{class:'u5-tv'});const s=K.stepper('',{values:[2,3,4,5,6,7,8,9],val:st.b,into:bx,fn:x=>{st.b=x;fix();refresh();}});bx._sync=()=>s.set(st.b,true);inBox.append(bx);boxes.push(bx);}
    else{const bb=tin('b');inBox.append(bb);boxes.push(bb);}
    if(st.c!=null){const so=el('span',{class:'u5-tv'});K.ops(['+','-'],st.op2,v=>{st.op2=v;fix();refresh();},so);inBox.append(so);const bc=tin('c');inBox.append(bc);boxes.push(bc);}
    t3.setAttribute('aria-pressed',String(st.c!=null));t3.disabled=md();
    refresh();}
  function sync(){boxes.forEach(b=>b._sync&&b._sync());}
  function norm(v){if(!Array.isArray(v))return Math.max(0,Math.min(999,Math.round(v)||0));return [Math.max(0,Math.min(99,v[0])),Math.max(0,Math.min(59,v[1]))];}
  function fix(){const m=isMix();
    const want=(v,dflt)=>m?(Array.isArray(v)?v:arr(dflt)):(Array.isArray(v)?tot(v):v);
    st.a=norm(want(st.a,90));
    if(md()){if(Array.isArray(st.b)||st.b<2||st.b>9)st.b=4;}else st.b=norm(want(st.b,30));
    if(st.c!=null)st.c=norm(want(st.c,20));
    if(st.op==='-'&&tot(st.b)>tot(st.a))st.b=m?arr(tot(st.a)):tot(st.a);
    if(st.op==='+'&&m&&tot(st.a)+tot(st.b)>99*60+59)st.b=arr(99*60+59-tot(st.a));
    if(st.c!=null){const r1=st.op==='+'?tot(st.a)+tot(st.b):tot(st.a)-tot(st.b);if(st.op2==='-'&&tot(st.c)>r1)st.c=m?arr(r1):r1;}}
  /* ---- pengiraan ---- */
  let seq=[],gi=0,total=0,eqn=null,final='';
  function calc(a,op,b,wrap){/* pulang item langkah */
    if(isMix()){const z=mixCalc(K,{op,a,b,u:UNI[st.u]});return {it:z,res:op==='/'?null:z.result,txt:z.answerText,el:z.el};}
    const z=K.lazim({op,a,b}),one=UNI[st.u].one;return {it:z,res:z.result,txt:z.rem?`${z.result} ${one} baki ${z.rem} ${one}`:z.result+' '+one,el:z.el,rem:z.rem};}
  function refresh(){K.cancel();sync();work.replaceChildren();after.replaceChildren();seq=[];gi=0;
    const m=isMix(),u=UNI[st.u];
    const parts=[vstr(st.a),st.op,md()?String(st.b):vstr(st.b)];if(st.c!=null)parts.push(st.op2,vstr(st.c));parts.push('=',{box:'?'});
    eqn=K.eq(parts);eqBox.replaceChildren(eqn);
    const c1=calc(st.a,st.op,st.b);const card1=K.card(st.c!=null?'Langkah A: '+OPS[st.op].n.toLowerCase():OPS[st.op].n+' secara bentuk lazim',c1.el);work.append(card1);seq.push(c1.it);
    let resV=c1.res,resTxt=c1.txt,rem=c1.it.rem||0;
    if(st.c!=null){const a2=m?c1.res:c1.res;const c2=calc(a2,st.op2,st.c);const card2=K.card('Langkah B: '+OPS[st.op2].n.toLowerCase()+' hasil langkah A',c2.el);card2.classList.add('u5-wait');work.append(card2);
      c1.it.onStep=()=>{if(c1.it.done())card2.classList.remove('u5-wait');};seq.push(c2.it);resV=c2.res;resTxt=c2.txt;rem=0;}
    final=resTxt;
    /* tukar 60 bagi minit / saat satu unit */
    if(!m&&u.conv&&resV>=60&&!rem){const cv=u.conv,x=Math.floor(resV/60),y=resV%60;const d=el('div',{class:'u5-conv hid',html:`${resV} ${u.one} = ${x} × 60 + ${y} = <b>${mix(x,y,cv.nb,cv.ns)}</b>`});after.append(d);
      let k=0;seq.push({n:1,get k(){return k;},step(){if(k)return false;k=1;d.classList.remove('hid');return true;},done:()=>k>=1,reset(){k=0;d.classList.add('hid');},text:()=>`<span class="k">tukar</span>${resV} ${u.one} = <b>${mix(x,y,cv.nb,cv.ns)}</b> (60 ${u.one} = 1 ${cv.nb}).`});
      final=resTxt+' = '+mix(x,y,cv.nb,cv.ns);}
    total=seq.reduce((s,x)=>s+x.n,0);
    sbox.innerHTML='Tekan <b>👣 Langkah</b> untuk melihat jalan kira satu demi satu.';
    K.stepLabel('👣 Langkah 1/'+total);
    K.say(m?`Kira masa dalam lajur <b>${u.nb}</b> dan <b>${u.ns}</b>. Ingat: <b>1 ${u.nb} = 60 ${u.ns}</b>.`:`Kira seperti nombor biasa, kemudian tulis unit <b>${u.one}</b>.`+(u.conv?` 60 ${u.one} = 1 ${u.conv.nb}.`:''));}
  function step(){for(const it of seq){if(!it.done()){it.step();gi++;sbox.innerHTML=`<span class="k">${gi}/${total}</span>`+it.text();
        if(gi>=total){eqn.fill(0,final.split(' = ').pop());K.stepLabel('✅ Selesai');K.say(`Jawapan: <b>${final}</b>. ${K.pick(K.PRAISE)}`,'yes');showBars();}
        else K.stepLabel('👣 Langkah '+(gi+1)+'/'+total);return;}}
    refresh();}
  function showBars(){const m=isMix(),u=UNI[st.u];let v=null,uu=null;
    if(m){const last=seq.filter(x=>x.result)[seq.filter(x=>x.result).length-1];if(last&&!last.rem){v=last.result;uu=u;}}
    else if(u.conv){const last=seq.filter(x=>x.result!=null&&x.answerText)[seq.filter(x=>x.result!=null&&x.answerText).length-1];if(last&&!last.rem){v=arr(last.result);uu=u.conv;}}
    if(v&&v[0]<=8)after.append(K.card('Model bar jawapan (1 bar penuh = 1 '+uu.nb+')',bars(K,v[0],v[1],uu,{anim:true})));}
  /* ---- contoh rawak ---- */
  function gen(){const m=isMix(),R=K.rand;
    if(m){const big=st.u==='jm'?[1,6]:[5,40];
      if(st.op==='+'){st.a=[R(big[0],big[1]),R(5,55)];st.b=[R(0,big[1]-1),R(10,55)];}
      else if(st.op==='-'){const a0=R(big[0]+2,big[1]+3);st.a=[a0,R(0,50)];st.b=[R(1,a0-1),R(5,55)];}
      else if(st.op==='*'){st.b=R(2,st.u==='jm'?5:6);st.a=[R(1,st.u==='jm'?4:12),R(5,55)];}
      else{st.b=R(2,7);const q=[R(1,st.u==='jm'?6:9),R(2,55)];const t=tot(q)*st.b;st.a=arr(t);if(st.a[0]>99)st.a=arr(tot([R(1,5),R(2,50)])*st.b);}}
    else{if(st.op==='+'){st.a=st.u==='j'?R(10,60):R(15,59);st.b=st.u==='j'?R(5,40):R(10,59);}
      else if(st.op==='-'){st.a=st.u==='j'?R(20,90):R(30,59);st.b=R(5,st.a-3);}
      else if(st.op==='*'){st.b=R(2,6);st.a=st.u==='j'?R(5,30):R(15,59);}
      else{st.b=R(2,7);st.a=st.b*(st.u==='j'?R(5,30):R(10,59));}}
    if(st.c!=null)st.c=genC();}
  function genC(){const m=isMix();return m?(st.u==='jm'?[K.rand(0,2),K.rand(5,55)]:[K.rand(1,15),K.rand(5,55)]):K.rand(5,40);}
  const api={
    setOpt(o){if(o.op)st.op=o.op;if(o.u)st.u=o.u;
      if(o.a!=null){st.a=Array.isArray(o.a)?o.a.slice():o.a;st.b=Array.isArray(o.b)?o.b.slice():o.b;st.c=o.c!=null?(Array.isArray(o.c)?o.c.slice():o.c):null;if(o.op2)st.op2=o.op2;}
      else if(o.op||o.u){st.c=null;gen();}
      setOp(st.op);setU(st.u);rebuild();},
    random(){gen();rebuild();},
    step(){step();},
    reset(){refresh();},
    challenge(){const keep={op:st.op,u:st.u,a:st.a,b:st.b,c:st.c,op2:st.op2};const sv=JSON.stringify(keep);
      st.c=null;gen();const g={op:st.op,u:st.u,a:st.a,b:st.b};Object.assign(st,JSON.parse(sv));
      const m=isMix(),u=UNI[g.u];let ans,choices=null,txt;
      if(m){const z=mixCalc(K,{op:g.op,a:g.a,b:g.b,u});ans=z.answerText;
        const r=z.result,o=new Set([ans]),f=u.f;
        const wrong=[];if(g.op==='+'){wrong.push(mix(g.a[0]+g.b[0],g.a[1]+g.b[1],u.nb,u.ns),mix(r[0]+1,r[1],u.nb,u.ns),mix(Math.max(0,r[0]-1),r[1],u.nb,u.ns));}
        else if(g.op==='-'){wrong.push(mix(Math.max(0,g.a[0]-g.b[0]),Math.abs(g.a[1]-g.b[1]),u.nb,u.ns),mix(r[0]+1,r[1],u.nb,u.ns),mix(r[0],(r[1]+20)%60,u.nb,u.ns));}
        else if(g.op==='*'){wrong.push(mix(g.a[0]*g.b,g.a[1]*g.b,u.nb,u.ns),mix(r[0]+1,r[1],u.nb,u.ns),mix(r[0],(r[1]+10)%60,u.nb,u.ns));}
        else{wrong.push(mix(r[0],(r[1]+15)%60,u.nb,u.ns),mix(r[0]+1,r[1],u.nb,u.ns),mix(Math.floor(g.a[0]/g.b),Math.floor(g.a[1]/g.b),u.nb,u.ns));}
        K.shuffle(wrong.concat([mix(r[0]+2,r[1],u.nb,u.ns)])).forEach(w=>{if(o.size<4&&w!==ans)o.add(w);});choices=K.shuffle([...o]);
        txt=[vstr(g.a,g.u),OPS[g.op].s,Array.isArray(g.b)?vstr(g.b,g.u):g.b].join(' ');}
      else{const z=K.lazim({op:g.op,a:g.a,b:g.b});ans=z.rem?[z.answerText,z.answerText.replace(' baki ','b')]:z.result;txt=[g.a+' '+u.one,OPS[g.op].s,g.op==='*'||g.op==='/'?g.b:g.b+' '+u.one].join(' ');}
      K.ask({sayQ:'Baca soalan, kemudian pilih atau taip jawapan anda.',q:`<b>${txt}</b> = ?`,choices,ans,unit:m?null:u.one,keys:!m&&g.op==='/'?[' baki ']:[],
        hint:m?(g.op==='+'?`Tambah ${u.ns} dahulu. Jika ${u.ns} 60 atau lebih, kumpul semula 1 ${u.nb}.`:g.op==='-'?`Tolak ${u.ns} dahulu. Pinjam 1 ${u.nb} = 60 ${u.ns} jika tidak cukup.`:g.op==='*'?`Darab ${u.ns} dan ${u.nb}. Tukar 60 ${u.ns} kepada 1 ${u.nb}.`:`Bahagi ${u.nb} dahulu. Tukar baki ${u.nb} kepada ${u.ns}.`):'Kira dalam bentuk lazim.',
        reveal:Array.isArray(ans)?ans[0]:(m?ans:ans+' '+u.one),onReveal:()=>{Object.assign(st,{op:g.op,u:g.u,a:g.a,b:g.b,c:null});setOp(st.op);setU(st.u);rebuild();for(let i=0;i<total;i++)step();},next:()=>api.challenge()});}
  };
  return api;};

/* =====================================================================
   5. KALENDAR
   ===================================================================== */
SC.u5kalendar=function(opt,K){css();const {el}=K;
  const BLN=['Januari','Februari','Mac','April','Mei','Jun','Julai','Ogos','September','Oktober','November','Disember'];
  const HARI=['Ahad','Isnin','Selasa','Rabu','Khamis','Jumaat','Sabtu'],HP=['Ahd','Isn','Sel','Rab','Kha','Jum','Sab'];
  const EV={'1-1':'Tahun Baharu','1-5':'Hari Pekerja','16-5':'Hari Guru','31-8':'Hari Kebangsaan','16-9':'Hari Malaysia','25-12':'Krismas'};
  const st={bulan:8,tahun:2026,hari:null,cari:null,tambah:0};
  const days=(m,y)=>new Date(y,m,0).getDate();const dow=(d,m,y)=>new Date(y,m-1,d).getDay();
  const hd=el('div',{class:'u5-calhd'});const cariBox=el('div',{class:'mk-row u5-cari'});const grid=el('div',{class:'u5-cal'});const info=el('div',{class:'u5-info mk-card'});
  K.root.append(hd,cariBox,grid,info);
  cariBox.append(el('span',{class:'mk-lbl',text:'Kira hari:'}));
  const setCari=K.seg([['-1','Tiada']].concat(HP.map((h,i)=>[String(i),h])),'-1',v=>{st.cari=+v<0?null:+v;build();},cariBox);
  const sB=K.stepper('Bulan',{values:[1,2,3,4,5,6,7,8,9,10,11,12],val:st.bulan,show:x=>BLN[x-1]||'September',fn:v=>{st.bulan=v;st.hari=st.hari&&Math.min(st.hari,days(v,st.tahun));build();}});
  const sY=K.stepper('Tahun',{min:2019,max:2030,val:st.tahun,show:x=>String(x),fn:v=>{st.tahun=v;st.hari=st.hari&&Math.min(st.hari,days(st.bulan,v));build();}});
  const sT=K.stepper('Lompat (hari)',{min:0,max:28,val:0,fn:v=>{st.tambah=v;if(v&&!st.hari)st.hari=1;build();}});
  let btns=[],seq=[],si=0;
  function dstr(d,m,y){return `${d} ${BLN[m-1]} ${y}`;}
  function build(){K.cancel();const m=st.bulan,y=st.tahun,n=days(m,y),f=dow(1,m,y);
    sB.set(m,true);sY.set(y,true);sT.set(st.tambah,true);setCari(st.cari==null?'-1':String(st.cari));
    hd.innerHTML=`📅 ${BLN[m-1]} ${y}`;
    grid.replaceChildren(...HARI.map((h,i)=>el('div',{class:'h'+(i===0?' sun':''),text:h})));btns=[];
    for(let i=0;i<f;i++)grid.append(el('div',{class:'e'}));
    for(let d=1;d<=n;d++){const w=(f+d-1)%7,ev=EV[d+'-'+m];const b=el('button',{type:'button',class:(w===0?'sun':''),'aria-label':dstr(d,m,y)+', '+HARI[w]+(ev?', '+ev:'')});
      b.append(el('span',{text:d}));if(ev)b.append(el('small',{text:ev}));
      b.onclick=()=>{st.hari=d;build();K.say(`<b>${dstr(d,m,y)}</b> jatuh pada hari <b>${HARI[w]}</b>.${ev?' Hari ini ialah <b>'+ev+'</b>.':''}`,'yes');};
      grid.append(b);btns[d]=b;}
    /* sorotan */
    const lines=[`Bulan <b>${BLN[m-1]} ${y}</b> ada <b>${n} hari</b>. 1 ${BLN[m-1]} jatuh pada hari <b>${HARI[f]}</b>.`];
    seq=[];si=0;
    if(st.cari!=null){const list=[];for(let d=1;d<=n;d++)if((f+d-1)%7===st.cari){list.push(d);btns[d].classList.add('hit');}
      lines.push(`Hari <b>${HARI[st.cari]}</b>: ${list.join(', ')} → <b>${list.length} kali</b>.`);
      list.forEach((d,i)=>seq.push(()=>{btns[d].dataset.n=i+1;K.say(`Hari ${HARI[st.cari]} ke-<b>${i+1}</b>: ${d} ${BLN[m-1]}.`+(i===list.length-1?` Jumlah <b>${list.length}</b> hari ${HARI[st.cari]}.`:''),i===list.length-1?'yes':null);}));}
    if(st.hari){btns[st.hari].classList.add('sel');lines.push(`Tarikh dipilih: <b>${dstr(st.hari,m,y)}</b>, hari <b>${HARI[dow(st.hari,m,y)]}</b>.`);
      if(st.tambah){const T=new Date(y,m-1,st.hari+st.tambah),td=T.getDate(),tm=T.getMonth()+1,ty=T.getFullYear();
        lines.push(`${st.tambah} hari selepas ${st.hari} ${BLN[m-1]}: <b>${dstr(td,tm,ty)}</b>, hari <b>${HARI[T.getDay()]}</b>.`+(st.tambah%7===0?` (${st.tambah/7} minggu kemudian, hari yang sama!)`:''));
        if(tm===m)btns[td].classList.add('tgt');
        let cur=st.hari,left=st.tambah;while(left>0){const j=left>=7?7:1;const a=cur,b=cur+j;left-=j;cur=b;const last=left===0;
          seq.push(()=>{for(let d=a+1;d<=Math.min(b,n);d++)btns[d]&&btns[d].classList.add('hop');K.say(`+${j} hari → ${b<=n?'<b>'+b+' '+BLN[m-1]+'</b>':'bulan seterusnya'}.`+(last?` Jawapan: <b>${dstr(td,tm,ty)}</b>, ${HARI[T.getDay()]}.`:''),last?'yes':null);});}}}
    info.innerHTML=lines.map(l=>'<div>• '+l+'</div>').join('');
    K.stepLabel(seq.length?'👣 Langkah 1/'+seq.length:'👣 Langkah');}
  const api={
    setOpt(o){if(o.bulan)st.bulan=o.bulan;if(o.tahun)st.tahun=o.tahun;st.hari=o.hari!=null?o.hari:(o.bulan?null:st.hari);st.cari=o.cari!=null?o.cari:(o.bulan?null:st.cari);st.tambah=o.tambah!=null?o.tambah:(o.bulan?0:st.tambah);
      build();K.say('Pilih bulan dan tahun. Klik tarikh, pilih hari untuk dikira, atau lompat beberapa hari.');},
    random(){st.bulan=K.rand(1,12);st.tahun=K.rand(2024,2028);st.hari=K.rand(1,20);st.cari=K.rand(0,6);st.tambah=K.pick([0,7,14,K.rand(2,9)]);build();K.say('Kalendar baharu! Tekan <b>👣 Langkah</b> untuk mengira.');},
    step(){if(!seq.length){K.say('Pilih hari untuk dikira (Ahd–Sab) atau tetapkan <b>Lompat</b> dahulu.');return;}if(si>=seq.length)build();seq[si++]();K.stepLabel(si>=seq.length?'✅ Selesai':'👣 Langkah '+(si+1)+'/'+seq.length);},
    reset(){build();},
    challenge(){const m=K.rand(1,12),y=K.rand(2024,2028),n=days(m,y),f=dow(1,m,y),type=K.pick(['bil','cari','hari','tambah']);
      let o;if(type==='bil')o={q:`Berapakah bilangan hari dalam bulan <b>${BLN[m-1]} ${y}</b>?`,ans:n,unit:'hari',so:{bulan:m,tahun:y},hint:'Lihat tarikh terakhir dalam kalendar.'};
      else if(type==='cari'){const w=K.rand(0,6);let c=0;for(let d=1;d<=n;d++)if((f+d-1)%7===w)c++;o={q:`Berapakah bilangan hari <b>${HARI[w]}</b> pada bulan ${BLN[m-1]} ${y}?`,ans:c,unit:'hari',so:{bulan:m,tahun:y,cari:w},hint:`Kira tarikh dalam lajur ${HARI[w]}.`};}
      else if(type==='hari'){const d=K.rand(1,n),w=dow(d,m,y),ch=new Set([HARI[w]]);K.shuffle(HARI).forEach(h=>{if(ch.size<4)ch.add(h);});o={q:`${dstr(d,m,y)} jatuh pada hari apa?`,choices:K.shuffle([...ch]),ans:HARI[w],so:{bulan:m,tahun:y,hari:d},hint:'Cari tarikh itu dan lihat nama hari di atas lajurnya.'};}
      else{const j=K.pick([7,14,K.rand(3,10)]),d=K.rand(1,n-j);o={q:`Hari ini ${dstr(d,m,y)}. Apakah tarikh <b>${j} hari</b> lagi? (tulis nombor tarikh)`,ans:d+j,unit:BLN[m-1],so:{bulan:m,tahun:y,hari:d,tambah:j},hint:`${d} + ${j} = ?`};}
      K.ask({sayQ:'Baca soalan, kemudian pilih atau taip jawapan anda.',q:o.q+`<br><small>Gunakan kalendar ${BLN[m-1]} ${y} di belakang.</small>`,ans:o.ans,choices:o.choices,unit:o.unit,hint:o.hint,reveal:String(o.ans)+(o.unit&&!o.choices?' '+o.unit:''),
        onReveal:()=>{api.setOpt(o.so);while(si<seq.length)api.step();},next:()=>api.challenge()});
      st.bulan=m;st.tahun=y;st.hari=null;st.cari=null;st.tambah=0;build();}
  };
  return api;};
})();
