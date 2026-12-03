/* ================= MAKMAL UNIT 6: PANJANG, JISIM DAN ISI PADU CECAIR =================
   u6pembaris : Pita Ukur. Mod 'pembaris' (pembaris 30 cm, objek boleh mula bukan pada 0) atau mod 'pita'
                (pita ukur hingga 9 m 99 cm: gambaran penuh + zum satu meter). Seret pada pita untuk mengubah panjang.
                so: {mode:'pita'|'pembaris', cm, mula}
   u6timbang  : Penimbang. Penimbang dail 1 kg / 5 kg / 10 kg; seret jarum atau ubah jisim; baca kg dan g.
                so: {g, dail:1000|5000|10000}
   u6jag      : Jag Penyukat. Jag 1 000 mℓ + botol 1 ℓ penuh; sela skala 10/50/100 mℓ; mod dua jag (beza & jumlah).
                so: {ml, sela, ml2}  (ml2 = isi padu jag B → mod dua jag)
   u6tukar    : Mesin Tukar Unit. m↔cm, kg↔g, ℓ↔mℓ dengan model (bar/pemberat/botol) dan jadual nilai tempat.
                so: {jenis:'mcm'|'kgg'|'lml', a, b, arah:'ke'|'dari'}  (a unit besar, b unit kecil; 'ke' = tukar kepada
                unit kecil, 'dari' = mula daripada unit kecil a×f+b)
   u6kira     : Kira Ukuran. + − × ÷ bentuk lazim berunit (m|cm, kg|g, ℓ|mℓ) dengan kumpul semula / pinjam 100 atau 1 000,
                atau satu unit (cm / g / mℓ, guna K.lazim) + tukar unit. Nilai ketiga (+/−) untuk operasi bergabung.
                so: {op, u:'mcm'|'kgg'|'lml'|'cm'|'g'|'ml'|'m'|'kg'|'l', a, b, op2, c}  (a, c = [besar, kecil] bagi unit
                campuran, nombor bagi satu unit; b = pendarab/pembahagi bagi × ÷) */
(function(){
'use strict';
const SC=window.__SCENES;if(!SC)return;

function css(){if(document.getElementById('mku6'))return;const s=document.createElement('style');s.id='mku6';s.textContent=`
.u6-wrap{display:flex;flex-wrap:wrap;gap:.8em 1.2em;align-items:center;justify-content:center;width:100%}
.u6-in{display:flex;flex-wrap:wrap;gap:.5em .9em;align-items:center;justify-content:center}
.u6-svg{display:block;width:100%;max-width:46em;height:auto;touch-action:none;user-select:none;-webkit-user-select:none}
.u6-svg text{font-family:var(--display);font-weight:700}
.u6-read{display:flex;flex-wrap:wrap;gap:.4em .8em;align-items:center;justify-content:center;font-family:var(--display);font-weight:700;font-size:1.25em}
.u6-chip{display:inline-block;border-radius:.6em;padding:.12em .7em;background:var(--card);border:3px solid var(--c,var(--pv-ratus));box-shadow:var(--mk-shadow);white-space:nowrap}
.u6-chip.big{font-size:1.15em}
.u6-chip.q{border-style:dashed;--c:var(--foil);background:var(--foil-soft)}
.u6-eqv{color:var(--paper-muted);font-size:.9em}
.u6-work{display:flex;flex-direction:column;gap:.2em;font-family:var(--body);font-size:.92em;align-items:flex-start}
.u6-work p{margin:0;opacity:.18;transition:opacity .3s}.u6-work p.on{opacity:1}
.u6-work b{color:var(--pv-ratus)}
.u6-hl{animation:u6glow 1s ease-in-out infinite alternate}
@keyframes u6glow{from{opacity:.45}to{opacity:1}}
@media (prefers-reduced-motion:reduce){.u6-hl{animation:none}.u6-gear span{animation:none!important}}
.u6-model{display:flex;flex-wrap:wrap;gap:.45em .6em;justify-content:center;align-items:flex-end}
.u6-ic{display:flex;flex-direction:column;align-items:center;gap:.15em}
.u6-ic svg{display:block;overflow:visible}
.u6-ic b{font-size:.68em;color:var(--paper-muted);font-weight:600;white-space:nowrap}
.u6-ic.new{animation:mkPop .45s cubic-bezier(.3,1.6,.6,1) both}
.u6-mesin{display:flex;align-items:center;gap:.5em;flex-wrap:wrap;justify-content:center;font-weight:700}
.u6-box{background:var(--card);border:3px solid var(--c,var(--pv-ratus));border-radius:.6em;padding:.2em .6em;font-size:1.3em;white-space:nowrap;box-shadow:var(--mk-shadow)}
.u6-box.out{border-style:dashed;background:var(--foil-soft);--c:var(--foil)}
.u6-gear{display:flex;flex-direction:column;align-items:center;font-size:.85em;color:var(--paper-muted)}
.u6-gear span{font-size:2em;line-height:1;display:inline-block;animation:u6spin 4s linear infinite}
@keyframes u6spin{to{transform:rotate(360deg)}}
.u6-pv{border-collapse:separate;border-spacing:3px;font-family:var(--display);font-weight:700;text-align:center}
.u6-pv th{font-size:.62em;font-weight:600;color:#fff;border-radius:.4em;padding:.2em .5em;background:var(--paper-muted)}
.u6-pv td{font-size:1.6em;min-width:1.4em;border-radius:.4em;padding:0 .2em;border:2px solid var(--card-line);background:var(--card)}
.u6-pv .B{background:var(--pv-ratus-s);border-color:var(--pv-ratus)}.u6-pv th.B{background:var(--pv-ratus)}
.u6-pv .S{background:var(--pv-sa-s);border-color:var(--pv-sa)}.u6-pv th.S{background:var(--pv-sa)}
.u6-pv td.br{font-size:.8em;border:none;background:none;padding-top:.1em}
.u6-pv td.br span{display:block;border-top:4px solid var(--c);border-radius:2px;padding-top:.1em;color:var(--c)}
.u6-lz .c.nt{font-size:.4em;font-weight:600;color:var(--paper-muted);justify-content:flex-start;white-space:nowrap;padding-left:.3em}
.u6-lz .c{min-width:1.6em}
.u6-wait{opacity:.5}.u6-wait .mk-lz{visibility:hidden}.u6-wait::after{content:"Selesaikan langkah A dahulu";display:block;font-size:.75em;color:var(--paper-muted);text-align:center}
.u6-eqs .mk-eq{font-size:1.1em}
.u6-tv{display:inline-flex;align-items:center;gap:.3em;flex-wrap:wrap;justify-content:center;background:var(--card);border:2px solid var(--card-line);border-radius:1em;padding:.3em .5em}
.u6-tv>em{font-style:normal;font-weight:700;color:var(--paper-muted);font-size:.9em}
.u6-tv .mk-step{font-size:.88em}.u6-tv .mk-op{font-size:.8em;width:2em;height:2em}
.u6-conv{font-weight:700;font-size:1.1em;background:var(--foil-soft);border:2px dashed var(--foil);border-radius:.6em;padding:.2em .7em;transition:opacity .3s}
.u6-conv.hid{opacity:0}
.u6-side{display:flex;flex-direction:column;align-items:center;gap:.55em}
.u6-scale{width:17em;max-width:100%}
.u6-jug{width:11em;max-width:46%}
.u6-uni .pill{min-height:0!important;padding:.2em .65em!important}
`;document.head.append(s);}

/* ---------- unit & utiliti ---------- */
const U={mcm:{k:'mcm',nb:'m',ns:'cm',f:100,c:'#2F80ED'},kgg:{k:'kgg',nb:'kg',ns:'g',f:1000,c:'#8C5BE8'},lml:{k:'lml',nb:'ℓ',ns:'mℓ',f:1000,c:'#0FA3B1'}};
const ONE={m:{one:'m'},cm:{one:'cm',conv:U.mcm},kg:{one:'kg'},g:{one:'g',conv:U.kgg},l:{one:'ℓ'},ml:{one:'mℓ',conv:U.lml}};
const fm=n=>window.__MK.fmt(n);
/* "4 m 6 cm" (tanpa bahagian sifar) */
function mix(x,y,u){if(!x&&!y)return '0 '+u.ns;return [x?fm(x)+' '+u.nb:'',y?fm(y)+' '+u.ns:''].filter(Boolean).join(' ');}
const tot=(v,f)=>Array.isArray(v)?v[0]*f+v[1]:v;
const arr=(n,f)=>[Math.floor(n/f),n%f];
let uid=0;

/* ---------- ikon model: 1 m (bar 10 × 10 cm), 1 kg (pemberat), 1 ℓ (botol); frac = bahagian berisi ---------- */
function icon(K,key,frac,label,o){o=o||{};const {el,sv}=K;const id='u6k'+(++uid);frac=Math.max(0,Math.min(1,frac));const c=U[key].c;
  let s;
  if(key==='mcm'){const w=o.w||7;s=sv('svg',{viewBox:'0 0 104 22',style:`width:${w}em;height:${w*22/104}em`});
    s.append(sv('rect',{x:2,y:2,width:100,height:18,rx:3,fill:'var(--card)'}),sv('rect',{x:2,y:2,width:100*frac,height:18,rx:3,fill:c,opacity:.85}));
    for(let i=1;i<10;i++)s.append(sv('line',{x1:2+i*10,y1:12,x2:2+i*10,y2:20,stroke:'var(--paper-ink)','stroke-width':1,opacity:.55}));
    s.append(sv('rect',{x:2,y:2,width:100,height:18,rx:3,fill:'none',stroke:c,'stroke-width':2.5}));
    if(frac>=1)s.append(sv('text',{x:52,y:16,'text-anchor':'middle','font-size':12,fill:'#fff',text:'1 m'}));}
  else if(key==='kgg'){const w=o.w||3.2;s=sv('svg',{viewBox:'0 0 60 60',style:`width:${w}em;height:${w}em`});
    const d='M15 20 H45 L57 57 H3 Z';const cp=sv('clipPath',{id});cp.append(sv('path',{d}));
    s.append(sv('defs',{},cp),sv('path',{d:'M22 20 Q30 2 38 20',fill:'none',stroke:'#6B5B8C','stroke-width':5}),sv('path',{d,fill:'var(--card)'}),
      sv('rect',{x:0,y:57-37*frac,width:60,height:37*frac+1,fill:c,'clip-path':`url(#${id})`}),sv('path',{d,fill:'none',stroke:'#6B5B8C','stroke-width':2.5}));
    if(frac>=1)s.append(sv('text',{x:30,y:47,'text-anchor':'middle','font-size':14,fill:'#fff',text:'1 kg'}));}
  else{const w=o.w||2.3;s=sv('svg',{viewBox:'0 0 40 70',style:`width:${w}em;height:${w*70/40}em`});
    const d='M15 3 H25 V13 Q36 18 36 28 V64 Q36 68 32 68 H8 Q4 68 4 64 V28 Q4 18 15 13 Z';const cp=sv('clipPath',{id});cp.append(sv('path',{d}));
    s.append(sv('defs',{},cp),sv('path',{d,fill:'var(--card)'}),sv('rect',{x:0,y:68-50*frac,width:40,height:50*frac+1,fill:c,opacity:.85,'clip-path':`url(#${id})`}),
      sv('path',{d,fill:'none',stroke:'#0B7C87','stroke-width':2.5}),sv('rect',{x:13,y:0,width:14,height:5,rx:1.5,fill:'#0B7C87'}));
    if(frac>=1)s.append(sv('text',{x:20,y:50,'text-anchor':'middle','font-size':12,fill:'#fff',text:'1 ℓ'}));}
  const b=el('div',{class:'u6-ic'+(o.anim?' new':'')},s);if(label)b.append(el('b',{html:label}));return b;}
function model(K,key,big,small,o){o=o||{};const u=U[key];const box=K.el('div',{class:'u6-model'});const n=Math.min(big,o.max||10);
  for(let i=0;i<n;i++){const ic=icon(K,key,1,`1 ${u.nb} = ${fm(u.f)} ${u.ns}`,{anim:o.anim});if(o.anim)ic.style.animationDelay=(i*.1)+'s';box.append(ic);}
  if(big>n)box.append(K.el('span',{class:'mk-note',text:'… ('+big+' '+u.nb+')'}));
  if(small){const ic=icon(K,key,small/u.f,`${fm(small)} ${u.ns}`,{anim:o.anim});if(o.anim)ic.style.animationDelay=(n*.1)+'s';box.append(ic);}
  if(!big&&!small)box.append(K.el('span',{class:'mk-note',text:'0'}));
  return box;}

/* ---------- senarai langkah teks (dedah satu demi satu) ---------- */
function workList(K,box,lines,title){box.replaceChildren(K.el('h3',{text:title||'Jalan kira'}),...lines.map(t=>K.el('p',{html:t})));let i=0;
  return {n:lines.length,get i(){return i;},step(){const ps=box.querySelectorAll('p');if(i>=ps.length){i=0;ps.forEach(p=>p.classList.remove('on'));}ps[i].classList.add('on');i++;return lines[i-1];},
    all(){box.querySelectorAll('p').forEach(p=>p.classList.add('on'));i=lines.length;},done:()=>i>=lines.length};}

/* ---------- bentuk lazim berunit (m|cm, kg|g, ℓ|mℓ), API sama seperti K.lazim ---------- */
function mixCalc(K,o){const {el,OPS}=K;const op=o.op,u=o.u,f=u.f,NB=u.nb,NS=u.ns,A=o.a;
  const cells=[],steps=[''],focus=[];let rows=0,ncols=3;
  const C=(r,c,t,cls,s,extra)=>{const x=Object.assign({r,c,t:typeof t==='number'?fm(t):String(t),cls:cls||'',s:s||0,ch:[]},extra||{});cells.push(x);rows=Math.max(rows,r+1);ncols=Math.max(ncols,c+1);return x;};
  const S=(t,fc)=>{steps.push(t);focus.push(fc||[]);return steps.length-1;};
  const opc=k=>({oc:'var(--op-'+OPS[k].c+')'});
  C(0,1,NB,'hd pv-ratus');C(0,2,NS,'hd pv-sa');
  let res,rem=0,extra=null;
  if(op==='+'||op==='-'){const B=o.b;
    const ca=C(2,1,A[0],'pv-ratus'),cb=C(2,2,A[1],'pv-sa');
    C(3,0,OPS[op].s,'ul op',0,opc(op));C(3,1,B[0],'ul pv-ratus');C(3,2,B[1],'ul pv-sa');
    if(op==='+'){const sm=A[1]+B[1],q=Math.floor(sm/f),r=sm%f;
      let k=S(`<span class="k">${NS}</span>${fm(A[1])} + ${fm(B[1])} = <b>${fm(sm)} ${NS}</b>.`+(q?'':` Tulis <b>${fm(sm)}</b>.`),[2]);
      const rs=C(4,2,sm,'ans dl',k);
      if(q){k=S(`<span class="k">kumpul semula</span>${fm(sm)} ${NS} ≥ ${fm(f)} ${NS}. ${fm(sm)} − ${fm(q*f)} = ${fm(r)}, jadi ${fm(sm)} ${NS} = <b>${q} ${NB} ${fm(r)} ${NS}</b>. Tulis <b>${fm(r)}</b>, kumpul semula <b>${q}</b> ke lajur ${NB}.`,[2]);rs.ch.push({s:k,t:fm(r)});C(1,1,q,'sm',k);}
      const big=A[0]+B[0]+q;k=S(`<span class="k">${NB}</span>${A[0]} + ${B[0]}${q?' + <b>'+q+'</b>':''} = <b>${fm(big)}</b>. Tulis <b>${fm(big)}</b>.`,[1]);C(4,1,big,'ans dl',k);
      res=[big,r];}
    else{let a0=A[0],a1=A[1];
      if(a1<B[1]){const k=S(`<span class="k">pinjam</span>${fm(a1)} ${NS} kurang daripada ${fm(B[1])} ${NS}. Pinjam <b>1 ${NB} = ${fm(f)} ${NS}</b>: ${a0} ${NB} menjadi <b>${a0-1}</b>, ${fm(a1)} + ${fm(f)} = <b>${fm(a1+f)}</b> ${NS}.`,[1,2]);
        ca.ch.push({s:k,cls:'x'});cb.ch.push({s:k,cls:'x'});C(1,1,a0-1,'sm br',k);C(1,2,a1+f,'sm br',k);a0--;a1+=f;}
      let k=S(`<span class="k">${NS}</span>${fm(a1)} − ${fm(B[1])} = <b>${fm(a1-B[1])}</b>. Tulis <b>${fm(a1-B[1])}</b>.`,[2]);C(4,2,a1-B[1],'ans dl',k);
      k=S(`<span class="k">${NB}</span>${a0} − ${B[0]} = <b>${a0-B[0]}</b>. Tulis <b>${a0-B[0]}</b>.`,[1]);C(4,1,a0-B[0],'ans dl',k);
      res=[a0-B[0],a1-B[1]];}
    C(4,0,'','dl',1);
  }else if(op==='*'){const n=o.b;
    C(2,1,A[0],'pv-ratus');C(2,2,A[1],'pv-sa');C(3,0,'×','ul op',0,opc('*'));C(3,1,'','ul');C(3,2,n,'ul');
    const pm=A[1]*n,q=Math.floor(pm/f),r=pm%f;
    let k=S(`<span class="k">${NS}</span>${fm(A[1])} × ${n} = <b>${fm(pm)} ${NS}</b>.`+(q?'':` Tulis <b>${fm(pm)}</b>.`),[2]);const rs=C(4,2,pm,'ans dl',k);
    if(q){k=S(`<span class="k">kumpul semula</span>${fm(pm)} ${NS} = <b>${q} ${NB} ${fm(r)} ${NS}</b> (${fm(f)} ${NS} = 1 ${NB}). Tulis <b>${fm(r)}</b>, kumpul semula <b>${q}</b> ke lajur ${NB}.`,[2]);rs.ch.push({s:k,t:fm(r)});C(1,1,q,'sm',k);}
    const big=A[0]*n+q;k=S(`<span class="k">${NB}</span>${A[0]} × ${n} = ${A[0]*n}${q?', tambah <b>'+q+'</b> = '+big:''}. Tulis <b>${fm(big)}</b>.`,[1]);C(4,1,big,'ans dl',k);
    C(4,0,'','dl',1);res=[big,r];
  }else{const n=o.b;
    const q1=Math.floor(A[0]/n),r1=A[0]%n,tt=r1*f+A[1],q2=Math.floor(tt/n),r2=tt%n;
    C(2,0,n,'op brk',0,opc('/'));C(2,1,A[0],'ov pv-ratus');C(2,2,A[1],'ov pv-sa');
    let k=S(`<span class="k">${NB}</span>${A[0]} ÷ ${n} = <b>${q1}</b>${r1?' baki <b>'+r1+'</b>':''}. Tulis <b>${q1}</b> di atas. (${q1} × ${n} = ${q1*n})`,[1]);
    C(1,1,q1,'ans',k);C(3,0,'−','op',k,opc('-'));C(3,1,q1*n,'ul',k);C(4,1,r1,'',k);
    k=S(r1?`<span class="k">tukar baki</span>${r1} ${NB} = ${r1} × ${fm(f)} = ${fm(r1*f)} ${NS}. Tambah ${fm(A[1])} ${NS}: ${fm(r1*f)} + ${fm(A[1])} = <b>${fm(tt)} ${NS}</b>.`:`<span class="k">${NS}</span>Tiada baki ${NB}. Bawa turun <b>${fm(A[1])} ${NS}</b>.`,[2]);
    C(4,2,tt,'',k);if(r1)C(4,3,`← ${r1} ${NB} = ${fm(r1*f)} ${NS}`,'nt',k);
    k=S(`<span class="k">${NS}</span>${fm(tt)} ÷ ${n} = <b>${fm(q2)}</b>${r2?' baki <b>'+r2+'</b>':''}. Tulis <b>${fm(q2)}</b> di atas. (${fm(q2)} × ${n} = ${fm(q2*n)})`,[2]);
    C(1,2,q2,'ans',k);C(5,1,'−','op',k,opc('-'));C(5,2,q2*n,'ul',k);C(6,2,r2,'ans',k);
    res=[q1,q2];rem=r2;if(tt>=10*n)extra={a:tt,b:n};}
  const answerText=mix(res[0],res[1],u)+(rem?' baki '+rem+' '+NS:'');
  S(`Jawapan: <b>${answerText}</b>`);
  const g=el('div',{class:'mk-lz u6-lz',role:'img','aria-label':'Pengiraan bentuk lazim berunit'});
  g.style.gridTemplateColumns=`repeat(${ncols},auto)`;g.style.gridTemplateRows=`repeat(${rows},minmax(1.55em,auto))`;
  [[1,'pv-ratus'],[2,'pv-sa']].forEach(([c,k])=>{const s=el('div',{class:'stripe '+k});s.style.gridColumn=c+1;g.append(s);});
  const fb=el('div',{class:'focus'});fb.style.opacity=0;g.append(fb);
  cells.forEach(x=>{const d=el('div',{class:'c'});d.style.gridRow=x.r+1;d.style.gridColumn=x.c+1;if(x.oc)d.style.setProperty('--oc',x.oc);x.d=d;g.append(d);});
  let k=0;
  function paint(anim){cells.forEach(x=>{let t=x.t,cls=x.cls;let chd=false;x.ch.forEach(c=>{if(c.s<=k){if(c.t!=null){t=c.t;chd=c.s===k;}if(c.cls)cls+=' '+c.cls;}});
      const vis=x.s<=k;x.d.className='c '+cls+(vis?'':' hid')+(anim&&vis&&(x.s===k||chd)&&k>0&&t?' new':'');x.d.textContent=t;});
    const fc=focus[k-1]||[];if(fc.length&&k>0){fb.style.gridColumn=(Math.min(...fc)+1)+'/'+(Math.max(...fc)+2);fb.style.opacity=1;}else fb.style.opacity=0;}
  const api={el:g,n:steps.length-1,get k(){return k;},result:res,rem,answerText,extra,onStep:null,
    text:i=>steps[i==null?k:i]||'',
    step(){if(k>=steps.length-1)return false;k++;paint(true);api.onStep&&api.onStep(k,steps[k]);return true;},
    all(){k=steps.length-1;paint(false);},reset(){k=0;paint(false);},done:()=>k>=steps.length-1};
  paint(false);return api;}

/* =====================================================================
   1. PITA UKUR / PEMBARIS
   ===================================================================== */
SC.u6pembaris=function(opt,K){css();const {el,sv}=K;
  const ITEMS=[['reben','#E8384F'],['tali','#A0522D'],['kain','#2F80ED'],['paip getah','#21A35B'],['wayar','#8C5BE8']];
  const PEN=[['pensel','#F5C33B'],['krayon','#E8384F'],['berus','#2F80ED'],['pemadam panjang','#21A35B'],['straw','#F2802E']];
  const st={mode:'pita',cm:145,mula:0,item:0,hide:false,rd:0};
  const svgBox=el('div',{style:{width:'100%',display:'flex',justifyContent:'center'}});const read=el('div',{class:'u6-read','aria-live':'polite'});
  const inBox=el('div',{class:'u6-in'});const note=el('p',{class:'mk-note'});
  K.root.append(inBox,svgBox,read,note);
  const setMode=K.seg([['pita','📏 Pita ukur (m, cm)'],['pembaris','📐 Pembaris 30 cm']],st.mode,v=>{st.mode=v;st.mula=0;if(v==='pembaris')st.cm=Math.min(st.cm,30)||12;else if(st.cm<=30)st.cm=K.rand(101,350);sync();draw();});
  let lock=false;const sCm=K.stepper('Panjang (cm)',{min:1,max:999,val:st.cm,into:inBox,fn:v=>{if(lock)return;st.cm=v;st.rd=0;st.hide=false;draw(true);}});
  const sMula=K.stepper('Mula pada',{min:0,max:10,val:0,into:inBox,fn:v=>{if(lock)return;st.mula=v;st.cm=Math.min(st.cm,30-v);st.rd=0;st.hide=false;sync();draw(true);}});
  function sync(){lock=true;const p=st.mode==='pembaris';sMula.el.style.display=p?'':'none';sCm.setMax(p?30-st.mula:999);sCm.set(st.cm,true);sMula.set(st.mula,true);sCm.set(st.cm,true);lock=false;}
  let svg=null,meta=null;
  /* ---- pembaris ---- */
  function drawRuler(){const X=v=>40+v*23,c=PEN[st.item%PEN.length],a=st.mula,b=st.mula+st.cm;
    svg=sv('svg',{class:'u6-svg',viewBox:'0 0 780 200',role:'img','aria-label':'Pembaris 30 cm'});
    svg.append(sv('rect',{x:20,y:100,width:740,height:82,rx:8,fill:'#FBE7A1',stroke:'#C9A227','stroke-width':3}));
    for(let i=0;i<=300;i++){const x=X(i/10),cmk=i%10===0,half=i%5===0;svg.append(sv('line',{x1:x,y1:100,x2:x,y2:100+(cmk?26:half?17:9),stroke:'#3A2C00','stroke-width':cmk?2:1}));
      if(cmk)svg.append(sv('text',{x,y:146,'text-anchor':'middle','font-size':17,fill:'#3A2C00',text:i/10}));}
    svg.append(sv('text',{x:742,y:172,'text-anchor':'end','font-size':14,fill:'#7A5C00',text:'cm'}));
    const hlA=sv('g',{opacity:.25}),hlB=sv('g',{opacity:.25});
    hlA.append(sv('line',{x1:X(a),y1:28,x2:X(a),y2:130,stroke:'var(--op-add)','stroke-width':3,'stroke-dasharray':'6 4'}));
    hlB.append(sv('line',{x1:X(b),y1:28,x2:X(b),y2:130,stroke:'var(--op-sub)','stroke-width':3,'stroke-dasharray':'6 4'}));
    const w=X(b)-X(a),tip=Math.min(26,w*.25),er=Math.min(14,w*.15);
    const obj=sv('g');obj.append(sv('rect',{x:X(a)+er,y:52,width:Math.max(0,w-er-tip),height:30,fill:c[1],stroke:'#333','stroke-width':1.5}),
      sv('rect',{x:X(a),y:52,width:er,height:30,rx:3,fill:'#F7A1C4',stroke:'#333','stroke-width':1.5}),
      sv('path',{d:`M${X(b)-tip} 52 L${X(b)} 67 L${X(b)-tip} 82 Z`,fill:'#F3D9B1',stroke:'#333','stroke-width':1.5}));
    svg.append(hlA,hlB,obj);
    const brace=sv('g',{opacity:0});brace.append(sv('path',{d:`M${X(a)} 40 V34 H${X(b)} V40`,fill:'none',stroke:'var(--pv-ratus)','stroke-width':3}),sv('text',{x:(X(a)+X(b))/2,y:26,'text-anchor':'middle','font-size':18,fill:'var(--pv-ratus)',text:st.cm+' cm'}));
    svg.append(brace);meta={hlA,hlB,brace,X,min:0,max:30};}
  /* ---- pita ukur ---- */
  function drawTape(){const M=st.cm>500?10:5,OX=30,OW=720,OX_=v=>OX+v/(M*100)*OW;const c=ITEMS[st.item%ITEMS.length];
    let base=Math.floor(st.cm/100)*100;if(st.cm%100===0)base=st.cm-100;const ZX=v=>30+(v-base)*7.2;
    svg=sv('svg',{class:'u6-svg',viewBox:'0 0 780 262',role:'img','aria-label':'Pita ukur'});
    /* gambaran penuh */
    for(let m=0;m<M;m++)svg.append(sv('rect',{x:OX_(m*100),y:34,width:OW/M,height:26,fill:m%2?'#FFE58A':'#FFD43B',stroke:'#B38600','stroke-width':1.5}));
    for(let m=0;m<=M;m++){svg.append(sv('line',{x1:OX_(m*100),y1:34,x2:OX_(m*100),y2:64,stroke:'#3A2C00','stroke-width':2.5}),sv('text',{x:OX_(m*100),y:80,'text-anchor':'middle','font-size':15,fill:'var(--paper-ink)',text:m?m+' m':'0'}));}
    const win=sv('rect',{x:OX_(base),y:30,width:OX_(base+100)-OX_(base),height:34,fill:'none',stroke:'var(--foil)','stroke-width':3,rx:3});
    const rib=sv('rect',{x:OX,y:24,width:OX_(st.cm)-OX,height:8,rx:3,fill:c[1]});
    const metres=sv('g',{opacity:0});const wm=Math.floor(st.cm/100);for(let m=0;m<wm;m++)metres.append(sv('rect',{x:OX_(m*100)+2,y:20,width:OW/M-4,height:16,rx:5,fill:'none',stroke:'var(--pv-ratus)','stroke-width':3}));
    svg.append(rib,win,metres,sv('path',{d:`M${OX_(st.cm)} 22 l-6 -10 h12z`,fill:'var(--op-sub)'}));
    /* garis zum */
    svg.append(sv('path',{d:`M${OX_(base)} 64 L30 120 M${OX_(base+100)} 64 L750 120`,stroke:'var(--foil)','stroke-width':2,'stroke-dasharray':'5 4',fill:'none'}));
    /* zum: satu meter */
    svg.append(sv('rect',{x:24,y:150,width:732,height:66,rx:6,fill:'#FFD43B',stroke:'#B38600','stroke-width':2}));
    for(let i=0;i<=100;i++){const x=ZX(base+i),t=i%10===0,h=i%5===0;svg.append(sv('line',{x1:x,y1:150,x2:x,y2:150+(t?26:h?17:9),stroke:'#3A2C00','stroke-width':t?2:1}));
      if(t&&i>0&&i<100)svg.append(sv('text',{x,y:196,'text-anchor':'middle','font-size':15,fill:'#3A2C00',text:base+i}));}
    [[base,0],[base+100,1]].forEach(([v,r])=>{const g=sv('g');const x=ZX(v);g.append(sv('rect',{x:x-(r?54:0)-(r?0:6),y:186,width:60,height:24,rx:6,fill:'#E8384F'}),sv('text',{x:x+(r?-24:24),y:203,'text-anchor':'middle','font-size':15,fill:'#fff',text:v?(v/100)+' m':'0'}));svg.append(g);});
    const zr=sv('g');const zx2=ZX(st.cm);zr.append(sv('path',{d:`M30 128 l8 -6 l-8 -6 l8 -6`,stroke:c[1],'stroke-width':3,fill:'none'}),sv('rect',{x:36,y:116,width:Math.max(0,zx2-36),height:16,rx:4,fill:c[1]}));
    const endL=sv('line',{x1:zx2,y1:110,x2:zx2,y2:222,stroke:'var(--op-sub)','stroke-width':3});
    const part=sv('g',{opacity:0});part.append(sv('path',{d:`M${ZX(base)} 106 V100 H${zx2} V106`,fill:'none',stroke:'var(--pv-sa)','stroke-width':3}),sv('text',{x:(ZX(base)+zx2)/2,y:96,'text-anchor':'middle','font-size':17,fill:'var(--pv-sa)',text:'+ '+(st.cm-base)+' cm'}));
    svg.append(zr,endL,part,sv('text',{x:750,y:240,'text-anchor':'end','font-size':13,fill:'var(--paper-muted)',text:'zum: '+(base/100)+' m hingga '+((base+100)/100)+' m (setiap garis = 1 cm)'}));
    meta={metres,part,OX_,ZX,base,M};}
  function readout(){const p=st.mode==='pembaris',it=p?PEN[st.item%PEN.length][0]:ITEMS[st.item%ITEMS.length][0];
    if(st.hide){read.replaceChildren(el('span',{class:'u6-chip q big',text:'Panjang '+it+' = ?'}));return;}
    if(p)read.replaceChildren(el('span',{class:'u6-chip big',html:`Panjang ${it} = ${st.mula?`${st.mula+st.cm} − ${st.mula} = `:''}<b>${st.cm} cm</b>`}));
    else read.replaceChildren(el('span',{class:'u6-chip big',html:`${it}: <b>${mix(Math.floor(st.cm/100),st.cm%100,U.mcm)}</b>`}),el('span',{text:'='}),el('span',{class:'u6-chip big',style:{'--c':'var(--pv-sa)'},html:`<b>${fm(st.cm)} cm</b>`}));}
  function draw(silent){K.cancel();(st.mode==='pembaris'?drawRuler:drawTape)();svgBox.replaceChildren(svg);readout();
    note.innerHTML=st.mode==='pembaris'?'Seret pada pembaris untuk mengubah panjang. Ubah <b>Mula pada</b> jika objek tidak bermula pada 0.':'Seret pada pita untuk mengubah panjang. Kotak jingga = bahagian yang dizum. <b>1 m = 100 cm</b>.';
    K.stepLabel('👣 Langkah 1/3');
    if(!silent)K.say(st.mode==='pembaris'?'Letakkan hujung objek pada tanda <b>0</b>. Baca tanda pada hujung yang satu lagi.':'Baca pita ukur: kira <b>meter</b> dahulu, kemudian <b>sentimeter</b>. Tekan <b>👣 Langkah</b>.');
    attach();}
  /* seret */
  function attach(){let on=false;const pt=e=>{const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(svg.getScreenCTM().inverse());};
    svg.addEventListener('pointerdown',e=>{on=true;try{svg.setPointerCapture(e.pointerId);}catch(x){}e.preventDefault();drag(e);});
    svg.addEventListener('pointermove',e=>{if(on)drag(e);});
    ['pointerup','pointercancel'].forEach(ev=>svg.addEventListener(ev,()=>{if(on){on=false;finish();}}));
    function drag(e){const q=pt(e);let v;
      if(st.mode==='pembaris'){v=K.clamp(Math.round((q.x-40)/23)-st.mula,1,30-st.mula);}
      else if(q.y<100){v=K.clamp(Math.round((q.x-30)/720*meta.M*100/5)*5,1,999);}
      else{v=K.clamp(meta.base+Math.round((q.x-30)/7.2),Math.max(1,meta.base),meta.base+100);}
      if(v===st.cm)return;st.cm=v;st.rd=0;st.hide=false;sCm.set(v,true);
      const old=svg;(st.mode==='pembaris'?drawRuler:drawTape)();old.replaceChildren(...svg.childNodes);old.setAttribute('viewBox',svg.getAttribute('viewBox'));svg=old;readout();K.stepLabel('👣 Langkah 1/3');}}
  function finish(){K.say(st.mode==='pembaris'?`Panjang ${PEN[st.item%PEN.length][0]} ialah <b>${st.cm} cm</b>.`:`Panjang ${ITEMS[st.item%ITEMS.length][0]} ialah <b>${mix(Math.floor(st.cm/100),st.cm%100,U.mcm)}</b> = <b>${fm(st.cm)} cm</b>.`,'yes');}
  function step(){st.rd++;const m=Math.floor(st.cm/100),c=st.cm%100;
    if(st.mode==='pembaris'){
      if(st.rd===1){meta.hlA.setAttribute('opacity',1);meta.hlA.classList.add('u6-hl');K.say(`Hujung kiri berada pada tanda <b>${st.mula}</b>.`+(st.mula?' Bukan 0! Kita perlu tolak.':''));}
      else if(st.rd===2){meta.hlB.setAttribute('opacity',1);meta.hlB.classList.add('u6-hl');K.say(`Hujung kanan berada pada tanda <b>${st.mula+st.cm}</b>.`);}
      else{st.hide=false;meta.brace.setAttribute('opacity',1);readout();K.say(st.mula?`Panjang = ${st.mula+st.cm} − ${st.mula} = <b>${st.cm} cm</b>. ${K.pick(K.PRAISE)}`:`Panjang = <b>${st.cm} cm</b>. ${K.pick(K.PRAISE)}`,'yes');}}
    else{
      if(st.rd===1){meta.metres.setAttribute('opacity',1);meta.metres.classList.add('u6-hl');K.say(m?`Reben melepasi <b>${m}</b> tanda meter penuh → <b>${m} m</b> = ${m*100} cm.`:'Reben belum sampai 1 m. Jadi <b>0 m</b>.');}
      else if(st.rd===2){meta.part.setAttribute('opacity',1);const p=st.cm-meta.base;K.say(`Selepas tanda ${meta.base?meta.base/100+' m':'0'}, kira lagi <b>${p} cm</b> pada pita zum.`);}
      else{st.hide=false;readout();K.say(`${m?m+' m = '+m*100+' cm. ':''}${m*100} + ${c} = <b>${fm(st.cm)} cm</b> = <b>${mix(m,c,U.mcm)}</b>. ${K.pick(K.PRAISE)}`,'yes');}}
    K.stepLabel(st.rd>=3?'✅ Selesai':'👣 Langkah '+(st.rd+1)+'/3');if(st.rd>=3)st.rd=0;}
  function gen(){st.item=K.rand(0,9);if(st.mode==='pembaris'){st.mula=Math.random()<.4?K.rand(1,5):0;st.cm=K.rand(3,30-st.mula-2);}else{st.cm=Math.random()<.3?K.rand(1,9)*100+K.rand(0,9):K.rand(101,520);}}
  const api={
    setOpt(o){if(o.mode)st.mode=o.mode;if(o.mula!=null)st.mula=o.mode==='pita'?0:o.mula;if(o.cm!=null)st.cm=o.cm;if(st.mode==='pembaris'){st.mula=Math.min(st.mula,10);st.cm=K.clamp(st.cm,1,30-st.mula);}else st.mula=0;
      st.rd=0;st.hide=false;setMode(st.mode);sync();draw();},
    random(){gen();st.rd=0;st.hide=false;sync();draw();},
    step(){if(st.rd===0)draw(true);step();},
    reset(){st.rd=0;st.hide=false;draw();},
    challenge(){const p=st.mode==='pembaris';const sv0={cm:st.cm,mula:st.mula};gen();const cm=st.cm,mula=st.mula;st.rd=0;st.hide=true;sync();draw(true);void sv0;
      const it=p?PEN[st.item%PEN.length][0]:ITEMS[st.item%ITEMS.length][0];
      const back=()=>{st.hide=false;readout();};
      if(p)K.ask({sayQ:'Lihat pembaris, kemudian taip jawapan.',q:`Berapakah panjang ${it} itu?`+(mula?' <small>(Hujung kiri tidak bermula pada 0!)</small>':''),ans:cm,unit:'cm',hint:mula?`Hujung kanan tolak hujung kiri: ${mula+cm} − ${mula}.`:'Baca tanda pada hujung kanan objek.',reveal:cm+' cm',onRight:back,onReveal:()=>{st.rd=0;step();step();step();},next:()=>api.challenge()});
      else{const m=Math.floor(cm/100),c=cm%100;
        if(Math.random()<.5)K.ask({sayQ:'Lihat pita ukur, kemudian taip jawapan.',q:`Berapakah panjang ${it} itu dalam <b>cm</b>?`,ans:cm,unit:'cm',hint:`Setiap 1 m = 100 cm. ${m} m = ${m*100} cm, tambah cm selebihnya.`,reveal:fm(cm)+' cm',onRight:back,onReveal:()=>{st.rd=0;step();step();step();},next:()=>api.challenge()});
        else{const ans=mix(m,c,U.mcm),o=new Set([ans]);K.shuffle([mix(m,c*10%100||c+10,U.mcm),mix(m+1,c,U.mcm),mix(c,m,U.mcm),mix(Math.max(1,m-1),c,U.mcm),mix(m,(c+5)%100,U.mcm)]).forEach(x=>{if(o.size<4&&x!==ans)o.add(x);});
          K.ask({sayQ:'Lihat pita ukur, kemudian pilih jawapan.',q:`Berapakah panjang ${it} itu dalam <b>m dan cm</b>?`,choices:K.shuffle([...o]),ans,hint:'Kira tanda meter penuh dahulu, kemudian kira cm pada pita zum.',reveal:ans,onRight:back,onReveal:()=>{st.rd=0;step();step();step();},next:()=>api.challenge()});}}}
  };
  return api;};

/* =====================================================================
   2. PENIMBANG (dail)
   ===================================================================== */
SC.u6timbang=function(opt,K){css();const {el,sv}=K;
  const ITEMS=[['🍉','tembikai'],['🎃','labu'],['🍍','nanas'],['🥔','kentang'],['🍌','pisang'],['🥥','kelapa'],['🍠','ubi keledek'],['🛍️','tepung'],['📚','buku'],['🍎','epal']];
  const DIAL={1000:{tick:10,lab:100,step:10},5000:{tick:50,lab:1000,step:50},10000:{tick:100,lab:1000,step:100}};
  const st={g:2300,dial:5000,item:7,hide:false,rd:0};let ang=0;
  const box=el('div',{class:'u6-wrap'});const side=el('div',{class:'u6-side'});const read=el('div',{class:'u6-read','aria-live':'polite'});const work=el('div',{class:'u6-work mk-card'});
  const inBox=el('div',{class:'u6-in'});
  K.root.append(inBox,box,el('p',{class:'mk-note',html:'Seret <b style="color:#E8384F">jarum merah</b> atau ubah jisim. <b>1 kg = 1 000 g</b>.'}));
  const setD=K.seg([['1000','Dail 1 kg'],['5000','Dail 5 kg'],['10000','Dail 10 kg']],String(st.dial),v=>{st.dial=+v;st.g=Math.min(st.g,st.dial-DIAL[st.dial].step);st.g=Math.round(st.g/DIAL[st.dial].step)*DIAL[st.dial].step;sync();build();});
  let lock=false;const sG=K.stepper('Jisim (g)',{min:0,max:4950,step:50,val:st.g,into:inBox,fn:v=>{if(lock)return;st.g=v;st.rd=0;st.hide=false;paint();sayRead();}});
  const sI=K.stepper('Barang',{values:ITEMS.map((_,i)=>i),val:st.item,into:inBox,show:i=>ITEMS[i][0],fn:v=>{st.item=v;build();}});
  function sync(){lock=true;const d=DIAL[st.dial],vs=[];for(let v=0;v<st.dial;v+=d.step)vs.push(v);sG.setValues(vs);sG.set(st.g,true);setD(String(st.dial));sI.set(st.item,true);lock=false;}
  /* ---- lukis penimbang ---- */
  const CX=160,CY=228,R=118;let needle,itemTxt,hlKg,hlG,face;
  const pol=(a,r)=>[CX+Math.sin(a*Math.PI/180)*r,CY-Math.cos(a*Math.PI/180)*r];
  function arc(a1,a2,r){if(a2-a1<0.01)return '';const [x1,y1]=pol(a1,r),[x2,y2]=pol(a2,r);return `M${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 ${a2-a1>180?1:0} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`;}
  function build(){K.cancel();const d=DIAL[st.dial];
    const s=sv('svg',{class:'u6-svg u6-scale',viewBox:'0 0 320 380',role:'img','aria-label':'Penimbang dail'});
    s.append(sv('rect',{x:150,y:62,width:20,height:40,fill:'#9AA5B1'}),sv('path',{d:'M40 58 Q160 74 280 58 L270 70 Q160 84 50 70 Z',fill:'#B8C2CC',stroke:'#6B7785','stroke-width':2}));
    itemTxt=sv('text',{x:160,y:56,'text-anchor':'middle','font-size':58,text:ITEMS[st.item][0]});s.append(itemTxt);
    s.append(sv('rect',{x:22,y:92,width:276,height:280,rx:40,fill:'#E8384F'}),sv('circle',{cx:CX,cy:CY,r:R+8,fill:'#F2F4F7',stroke:'#7A1020','stroke-width':4}));
    face=sv('g');s.append(face);
    hlKg=sv('path',{fill:'none',stroke:'var(--pv-ratus)','stroke-width':14,opacity:0,'stroke-linecap':'round'});hlG=sv('path',{fill:'none',stroke:'var(--pv-sa)','stroke-width':14,opacity:0,'stroke-linecap':'round'});face.append(hlKg,hlG);
    const n=st.dial/d.tick;
    for(let i=0;i<n;i++){const v=i*d.tick,a=v/st.dial*360,big=v%d.lab===0,mid=!big&&(st.dial===1000?v%50===0:v%500===0);
      const [x1,y1]=pol(a,R),[x2,y2]=pol(a,R-(big?18:mid?12:7));face.append(sv('line',{x1:x1.toFixed(1),y1:y1.toFixed(1),x2:x2.toFixed(1),y2:y2.toFixed(1),stroke:'#1A2433','stroke-width':big?3:mid?1.8:1}));
      if(big){const [tx,ty]=pol(a,R-36);face.append(sv('text',{x:tx.toFixed(1),y:(ty+6).toFixed(1),'text-anchor':'middle','font-size':st.dial===1000?14:17,fill:'#1A2433',text:v===0?'0':st.dial===1000?fm(v)+' g':(v/1000)+' kg'}));}}
    s.append(sv('text',{x:CX,y:368,'text-anchor':'middle','font-size':13,fill:'#fff',text:st.dial===1000?'setiap garis = 10 g':st.dial===5000?'setiap garis = 50 g':'setiap garis = 100 g'}));
    needle=sv('g');needle.append(sv('line',{x1:CX,y1:CY+18,x2:CX,y2:CY-R+6,stroke:'#E8384F','stroke-width':4,'stroke-linecap':'round'}),sv('circle',{cx:CX,cy:CY,r:9,fill:'#E8384F'}),sv('line',{x1:CX,y1:CY,x2:CX,y2:CY-R+6,stroke:'transparent','stroke-width':30}));
    face.append(needle);
    box.replaceChildren(s,side);side.replaceChildren(read,work);
    attach(s);ang=st.g/st.dial*360;needle.setAttribute('transform',`rotate(${ang} ${CX} ${CY})`);st.rd=0;paint(true);sayRead();}
  function paint(noAnim){const to=st.g/st.dial*360;itemTxt.setAttribute('font-size',Math.round(36+Math.min(st.g/st.dial,1)*36));
    if(noAnim||K.reduce){ang=to;needle.setAttribute('transform',`rotate(${ang} ${CX} ${CY})`);}
    else{const from=ang;K.run(()=>K.tween(450,k=>{ang=from+(to-from)*k;needle.setAttribute('transform',`rotate(${ang} ${CX} ${CY})`);}));}
    hlKg.setAttribute('opacity',0);hlG.setAttribute('opacity',0);
    const kg=Math.floor(st.g/1000),g=st.g%1000,nm=ITEMS[st.item][1];
    if(st.hide)read.replaceChildren(el('span',{class:'u6-chip q big',text:'Jisim '+nm+' = ?'}));
    else read.replaceChildren(el('span',{class:'u6-chip big',html:`<b>${mix(kg,g,U.kgg)}</b>`}),el('span',{text:'='}),el('span',{class:'u6-chip big',style:{'--c':'var(--pv-sa)'},html:`<b>${fm(st.g)} g</b>`}));
    wl=workList(K,work,st.dial===1000?[`Nombor pada dail ialah gram. Jarum melepasi <b>${fm(Math.floor(g/100)*100)} g</b>.`,`Kira garis kecil (10 g) selepas itu: <b>${g%100} g</b> lagi.`,`Jisim ${nm} = <b>${fm(st.g)} g</b>.`]
      :[`Jarum melepasi <b>${kg} kg</b> (${fm(kg*1000)} g).`,`Selepas ${kg} kg, kira garis kecil: setiap garis ${DIAL[st.dial].tick} g → <b>${fm(g)} g</b>.`,`Jisim ${nm} = <b>${mix(kg,g,U.kgg)}</b> = ${fm(kg*1000)} + ${fm(g)} = <b>${fm(st.g)} g</b>.`],'Cara membaca');
    K.stepLabel('👣 Langkah 1/3');}
  let wl=null;
  function sayRead(){K.say(`Jarum menunjuk <b>${mix(Math.floor(st.g/1000),st.g%1000,U.kgg)}</b>. Tekan <b>👣 Langkah</b> untuk belajar membaca dail.`);}
  function attach(s){let on=false;const pt=e=>{const p=s.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(s.getScreenCTM().inverse());};
    const mv=e=>{const q=pt(e);if(Math.hypot(q.x-CX,q.y-CY)<12)return;let a=Math.atan2(q.x-CX,-(q.y-CY))*180/Math.PI;if(a<0)a+=360;
      const d=DIAL[st.dial];let v=Math.round(a/360*st.dial/d.step)*d.step;if(v>=st.dial)v=Math.abs(v-st.g)<st.dial/2?st.dial-d.step:0;
      if(v!==st.g){st.g=v;st.hide=false;sG.set(v,true);paint(true);}};
    s.addEventListener('pointerdown',e=>{{const q=pt(e);if(Math.hypot(q.x-CX,q.y-CY)>R+10)return;}on=true;try{s.setPointerCapture(e.pointerId);}catch(x){}e.preventDefault();mv(e);});
    s.addEventListener('pointermove',e=>{if(on)mv(e);});
    ['pointerup','pointercancel'].forEach(ev=>s.addEventListener(ev,()=>{if(on){on=false;K.say(`Jisim ${ITEMS[st.item][1]}: <b>${mix(Math.floor(st.g/1000),st.g%1000,U.kgg)}</b> = <b>${fm(st.g)} g</b>.`,'yes');}}));}
  function step(){if(wl.done())paint(true);const kg=Math.floor(st.g/1000),i=wl.i;const t=wl.step();
    if(i===0){const a=st.dial===1000?Math.floor(st.g/100)*100/st.dial*360:kg*1000/st.dial*360;hlKg.setAttribute('d',arc(0.5,a,R-60));hlKg.setAttribute('opacity',a>1?.55:0);}
    if(i===1){const a0=(st.dial===1000?Math.floor(st.g/100)*100:kg*1000)/st.dial*360,a1=st.g/st.dial*360;hlG.setAttribute('d',arc(a0,a1,R-60));hlG.setAttribute('opacity',a1-a0>.5?.7:0);}
    if(i===2&&st.hide){st.hide=false;const keep=wl.i;paint(true);for(let j=0;j<keep;j++)wl.step();}
    K.say(t,wl.done()?'yes':null);K.stepLabel(wl.done()?'✅ Selesai':'👣 Langkah '+(wl.i+1)+'/'+wl.n);}
  function gen(){st.item=K.rand(0,ITEMS.length-1);st.dial=K.pick([1000,5000,5000,10000]);const d=DIAL[st.dial];st.g=st.dial===1000?K.rand(5,95)*10:K.rand(1,st.dial/d.step-1)*d.step;}
  const api={
    setOpt(o){if(o.g!=null){st.g=o.g;st.dial=o.dial||(o.g<1000?1000:o.g<5000?5000:10000);}else if(o.dial)st.dial=o.dial;
      const d=DIAL[st.dial];st.g=K.clamp(Math.round(st.g/d.step)*d.step,0,st.dial-d.step);st.hide=false;sync();build();},
    random(){gen();st.hide=false;sync();build();},
    step(){step();},
    reset(){st.hide=false;build();},
    challenge(){gen();if(st.dial===1000)st.dial=5000;st.g=K.rand(1,49)*100;const g=st.g,kg=Math.floor(g/1000),r=g%1000;st.hide=true;sync();build();
      const back=()=>{st.hide=false;paint(true);};const nm=ITEMS[st.item][1];
      if(Math.random()<.5)K.ask({sayQ:'Baca dail penimbang, kemudian taip jawapan.',q:`Berapakah jisim ${nm} itu dalam <b>g</b>?`,ans:g,unit:'g',hint:`Jarum melepasi ${kg} kg = ${fm(kg*1000)} g. Setiap garis kecil = 50 g.`,reveal:fm(g)+' g',onRight:back,onReveal:()=>{for(let i=0;i<3;i++)step();},next:()=>api.challenge()});
      else{const ans=mix(kg,r,U.kgg),o=new Set([ans]);K.shuffle([mix(kg+1,r,U.kgg),mix(kg,r/10,U.kgg),mix(Math.max(1,kg-1),r,U.kgg),mix(kg,(r+500)%1000,U.kgg),mix(kg,r+50,U.kgg)]).forEach(x=>{if(o.size<4&&x!==ans)o.add(x);});
        K.ask({sayQ:'Baca dail penimbang, kemudian pilih jawapan.',q:`Berapakah jisim ${nm} itu?`,choices:K.shuffle([...o]),ans,hint:'Lihat nombor kg yang dilepasi jarum, kemudian kira garis kecil (50 g).',reveal:ans,onRight:back,onReveal:()=>{for(let i=0;i<3;i++)step();},next:()=>api.challenge()});}}
  };
  return api;};

/* =====================================================================
   3. JAG PENYUKAT
   ===================================================================== */
SC.u6jag=function(opt,K){css();const {el,sv}=K;
  const DR=[['air','#4FC3F7'],['jus oren','#FFA62B'],['air sirap','#F06292'],['susu','#ECEFF1'],['air teh','#C47A3D'],['jus tembikai','#EF5350']];
  const st={ml:1250,ml2:0,two:false,sela:50,dr:0,hide:false};
  const Y0=360,PX=.3,y=v=>Y0-v*PX;
  const box=el('div',{class:'u6-wrap'});const read=el('div',{class:'u6-read','aria-live':'polite'});const work=el('div',{class:'u6-work mk-card'});
  const inBox=el('div',{class:'u6-in'});
  K.root.append(inBox,box,read,work,el('p',{class:'mk-note',html:'Seret pada jag untuk menuang. Baca skala pada <b>aras mata</b>. <b>1 ℓ = 1 000 mℓ</b>.'}));
  const setS=K.seg([['10','sela 10 mℓ'],['50','sela 50 mℓ'],['100','sela 100 mℓ']],'50',v=>{st.sela=+v;snap();sync();build();});
  const tTwo=K.toggle('🥛 Dua jag',false,v=>{st.two=v;if(v){st.ml=Math.min(st.ml,1000);if(!st.ml2)st.ml2=Math.round(K.rand(1,9)*100/st.sela)*st.sela;}sync();build();});
  let lock=false;const sA=K.stepper('Isi padu (mℓ)',{min:0,max:5000,step:50,val:st.ml,into:inBox,fn:v=>{if(lock)return;const from=st.ml;st.ml=v;st.hide=false;update(from);}});
  const sB=K.stepper('Jag B (mℓ)',{min:0,max:1000,step:50,val:0,into:inBox,fn:v=>{if(lock)return;const from=st.ml2;st.ml2=v;update(null,from);}});
  function snap(){const s=st.sela;st.ml=Math.round(st.ml/s)*s;st.ml2=Math.round(st.ml2/s)*s;}
  function sync(){lock=true;const s=st.sela;    sA.setValues(null);sA.setMax(st.two?1000:5000);sA.set(st.ml,true);sB.setMax(1000);sB.set(st.ml2,true);sB.el.style.display=st.two?'':'none';
    sA.el.querySelector('.mk-step-l').textContent=st.two?'Jag A (mℓ)':'Isi padu (mℓ)';
    /* step stepper ikut sela: guna nilai tetap */
    const va=[];for(let v=0;v<=(st.two?1000:5000);v+=s)va.push(v);if(!va.includes(st.ml)){va.push(st.ml);va.sort((x,y)=>x-y);}sA.setValues(va);sA.set(st.ml,true);
    const vb=[];for(let v=0;v<=1000;v+=s)vb.push(v);if(!vb.includes(st.ml2)){vb.push(st.ml2);vb.sort((x,y)=>x-y);}sB.setValues(vb);sB.set(st.ml2,true);
    setS(String(s));tTwo.setAttribute('aria-pressed',String(st.two));lock=false;}
  let jugs=[];
  function jug(label,col){const id='u6j'+(++uid);const s=sv('svg',{class:'u6-svg u6-jug',viewBox:'0 0 250 400',role:'img','aria-label':'Jag penyukat'});
    const body='M50 30 L50 372 Q50 388 66 388 L184 388 Q200 388 200 372 L200 30 Z';const cp=sv('clipPath',{id});cp.append(sv('path',{d:body}));
    s.append(sv('defs',{},cp),sv('path',{d:'M200 80 Q246 86 246 170 Q246 252 200 262',fill:'none',stroke:'#90A4AE','stroke-width':12}),sv('path',{d:body,fill:'#EEF6FA'}));
    const water=sv('rect',{x:40,y:Y0,width:170,height:40,fill:col,opacity:.8,'clip-path':`url(#${id})`});const top=sv('line',{x1:50,y1:Y0,x2:200,y2:Y0,stroke:col,'stroke-width':4});
    s.append(water,top);
    const sc=sv('g');for(let v=st.sela;v<=1000;v+=st.sela){const big=v%100===0,mid=!big&&v%50===0;sc.append(sv('line',{x1:50,y1:y(v),x2:50+(big?34:mid?22:12),y2:y(v),stroke:'#1A2433','stroke-width':big?2.5:1.3}));
      if(big)sc.append(sv('text',{x:90,y:y(v)+5,'font-size':15,fill:'#1A2433',text:fm(v)}));}
    sc.append(sv('text',{x:150,y:y(1000)-8,'text-anchor':'middle','font-size':15,fill:'#1A2433',text:'mℓ'}));
    s.append(sc,sv('path',{d:body,fill:'none',stroke:'#546E7A','stroke-width':4}),sv('path',{d:'M50 30 L34 18 M200 30 L210 22',stroke:'#546E7A','stroke-width':4}));
    const eye=sv('g',{opacity:0});eye.append(sv('line',{x1:6,y1:Y0,x2:244,y2:Y0,stroke:'#E8384F','stroke-width':2.5,'stroke-dasharray':'7 5'}),sv('text',{x:4,y:Y0-6,'font-size':22,text:'👁️'}));s.append(eye);
    if(label)s.append(sv('text',{x:125,y:16,'text-anchor':'middle','font-size':17,fill:'var(--paper-ink)',text:label}));
    const set=v=>{water.setAttribute('y',y(v));water.setAttribute('height',Y0-y(v)+40);top.setAttribute('y1',y(v));top.setAttribute('y2',y(v));top.setAttribute('opacity',v>0?1:0);
      eye.querySelectorAll('line').forEach(l=>{l.setAttribute('y1',y(v));l.setAttribute('y2',y(v));});eye.querySelector('text').setAttribute('y',y(v)-6);};
    set(0);return {el:s,set,eye,cur:0};}
  const split=ml=>{if(ml<=1000)return [0,ml];const full=Math.floor((ml-1)/1000);return [full,ml-full*1000];};
  let bottles=null;
  function build(){K.cancel();const col=DR[st.dr%DR.length][1];jugs=[];
    bottles=el('div',{class:'u6-model'});
    const A=jug(st.two?'Jag A':'',col);jugs.push(A);
    if(st.two){const B=jug('Jag B',DR[(st.dr+1)%DR.length][1]);jugs.push(B);box.replaceChildren(A.el,B.el);}
    else box.replaceChildren(bottles,A.el);
    jugs.forEach((j,i)=>attach(j,i));
    update(0,0,true);}
  function update(fromA,fromB,silent){K.cancel();const [full,part]=split(st.ml);
    if(!st.two){bottles.replaceChildren(...Array.from({length:full},(_,i)=>{const b=icon(K,'lml',1,'1 ℓ = 1 000 mℓ',{w:4.6,anim:true});b.style.animationDelay=(i*.1)+'s';return b;}));bottles.style.display=full?'':'none';}
    const targets=[st.two?st.ml:part,st.ml2];
    jugs.forEach((j,i)=>{const from=j.cur,to=targets[i];j.cur=to;if(K.reduce||silent)j.set(to);else K.run(()=>K.tween(500,k=>j.set(from+(to-from)*k)));j.eye.setAttribute('opacity',0);});
    readout();say0();}
  let wl=null;
  function readout(){const nm=DR[st.dr%DR.length][0];
    if(st.two){const a=st.ml,b=st.ml2,big=Math.max(a,b),sm=Math.min(a,b),sum=a+b;
      read.replaceChildren(el('span',{class:'u6-chip',html:`A: <b>${fm(a)} mℓ</b>`}),el('span',{class:'u6-chip',style:{'--c':'var(--pv-sa)'},html:`B: <b>${fm(b)} mℓ</b>`}));
      wl=workList(K,work,[`Baca jag A: <b>${fm(a)} mℓ</b>. Baca jag B: <b>${fm(b)} mℓ</b>.`,`Beza = ${fm(big)} − ${fm(sm)} = <b>${fm(big-sm)} mℓ</b>. ${a===b?'Sama banyak!':'Jag '+(a>b?'A':'B')+' lebih banyak.'}`,
        `Jumlah = ${fm(a)} + ${fm(b)} = <b>${fm(sum)} mℓ</b>${sum>=1000?' = <b>'+mix(Math.floor(sum/1000),sum%1000,U.lml)+'</b>':''}.`],'Bandingkan dua jag');}
    else{const [full,part]=split(st.ml),l=Math.floor(st.ml/1000),r=st.ml%1000;
      if(st.hide)read.replaceChildren(el('span',{class:'u6-chip q big',text:'Isi padu '+nm+' = ?'}));
      else read.replaceChildren(el('span',{class:'u6-chip big',html:`<b>${fm(st.ml)} mℓ</b>`}),el('span',{text:'='}),el('span',{class:'u6-chip big',style:{'--c':'var(--pv-sa)'},html:`<b>${mix(l,r,U.lml)}</b>`}));
      wl=workList(K,work,(full?[`Ada <b>${full}</b> botol penuh. ${full} × 1 000 mℓ = <b>${fm(full*1000)} mℓ</b>.`]:[]).concat([`Baca jag pada aras mata: paras ${nm} di tanda <b>${fm(part)} mℓ</b>.`,
        full?`Jumlah = ${fm(full*1000)} + ${fm(part)} = <b>${fm(st.ml)} mℓ</b> = <b>${mix(l,r,U.lml)}</b>.`:(st.ml>=1000?`${fm(st.ml)} mℓ = <b>1 ℓ</b> (jag penuh!).`:`Isi padu ${nm} = <b>${fm(st.ml)} mℓ</b>. Kurang daripada 1 ℓ.`)]),'Cara membaca');}
    K.stepLabel('👣 Langkah 1/'+wl.n);}
  function say0(){K.say(st.two?'Dua jag! Bandingkan isi padu. Tekan <b>👣 Langkah</b> untuk mencari beza dan jumlah.':`Ada <b>${fm(st.ml)} mℓ</b> ${DR[st.dr%DR.length][0]}. Tekan <b>👣 Langkah</b> untuk belajar membaca jag.`);}
  function attach(j,i){let on=false;const s=j.el;const pt=e=>{const p=s.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(s.getScreenCTM().inverse());};
    const mv=e=>{const q=pt(e);let v=Math.round((Y0-q.y)/PX/st.sela)*st.sela;v=K.clamp(v,0,1000);
      if(i===1){if(v!==st.ml2){st.ml2=v;sB.set(v,true);j.cur=v;j.set(v);readout();}}
      else{const full=st.two?0:split(st.ml)[0];const nv=st.two?v:full*1000+v;if(nv!==st.ml){st.ml=nv;st.hide=false;sA.set(nv,true);j.cur=v;j.set(v);readout();}}};
    s.addEventListener('pointerdown',e=>{on=true;try{s.setPointerCapture(e.pointerId);}catch(x){}e.preventDefault();mv(e);});
    s.addEventListener('pointermove',e=>{if(on)mv(e);});
    ['pointerup','pointercancel'].forEach(ev=>s.addEventListener(ev,()=>{if(on){on=false;update(null,null,true);}}));}
  function step(){if(wl.done())readout();const t=wl.step();jugs.forEach(j=>j.eye.setAttribute('opacity',1));
    if(wl.done()&&st.hide){st.hide=false;const n=wl.i;readout();for(let j=0;j<n;j++)wl.step();}
    K.say(t,wl.done()?'yes':null);K.stepLabel(wl.done()?'✅ Selesai':'👣 Langkah '+(wl.i+1)+'/'+wl.n);}
  function gen(){st.dr=K.rand(0,DR.length-1);st.sela=K.pick([50,100,50,10]);const s=st.sela;
    if(st.two){st.ml=K.rand(1,1000/s-1)*s;st.ml2=K.rand(1,1000/s-1)*s;}else st.ml=K.rand(1,Math.min(3000,5000)/s)*s;}
  const api={
    setOpt(o){if(o.ml!=null){st.ml=o.ml;st.two=o.ml2!=null;st.ml2=o.ml2||0;st.sela=o.sela||(o.ml%100===0&&st.ml2%100===0?100:o.ml%50===0&&st.ml2%50===0?50:10);}
      else if(o.sela){st.sela=o.sela;snap();}if(st.two)st.ml=Math.min(st.ml,1000);st.hide=false;sync();build();},
    random(){gen();st.hide=false;sync();build();},
    step(){step();},
    reset(){st.hide=false;build();},
    challenge(){st.two=Math.random()<.3;gen();st.hide=!st.two;sync();build();const nm=DR[st.dr%DR.length][0];
      const back=()=>{st.hide=false;readout();};
      if(st.two){const a=st.ml,b=st.ml2;K.ask({sayQ:'Baca kedua-dua jag, kemudian taip jawapan.',q:`Berapakah <b>beza</b> isi padu dalam jag A dan jag B?`,ans:Math.abs(a-b),unit:'mℓ',hint:'Baca setiap jag, kemudian tolak yang kecil daripada yang besar.',reveal:fm(Math.abs(a-b))+' mℓ',onReveal:()=>{while(!wl.done())step();},next:()=>api.challenge()});}
      else if(st.ml>=1000&&Math.random()<.5){const l=Math.floor(st.ml/1000),r=st.ml%1000,ans=mix(l,r,U.lml),o=new Set([ans]);
        K.shuffle([mix(l+1,r,U.lml),mix(l,r/10,U.lml),mix(Math.max(1,l-1),r,U.lml),mix(l,(r+500)%1000,U.lml),mix(l,r+100,U.lml)]).forEach(x=>{if(o.size<4&&x!==ans)o.add(x);});
        K.ask({sayQ:'Kira botol penuh dan baca jag, kemudian pilih jawapan.',q:`Berapakah jumlah isi padu ${nm}?`,choices:K.shuffle([...o]),ans,hint:'Setiap botol penuh = 1 ℓ. Kemudian baca jag dalam mℓ.',reveal:ans,onRight:back,onReveal:()=>{while(!wl.done())step();},next:()=>api.challenge()});}
      else K.ask({sayQ:'Baca jag penyukat, kemudian taip jawapan.',q:`Berapakah isi padu ${nm} dalam <b>mℓ</b>?`,ans:st.ml,unit:'mℓ',hint:`Setiap garis kecil = ${st.sela} mℓ. Botol penuh = 1 000 mℓ.`,reveal:fm(st.ml)+' mℓ',onRight:back,onReveal:()=>{while(!wl.done())step();},next:()=>api.challenge()});}
  };
  return api;};

/* =====================================================================
   4. MESIN TUKAR UNIT
   ===================================================================== */
SC.u6tukar=function(opt,K){css();const {el}=K;
  const st={jenis:'mcm',arah:'ke',a:4,b:6};
  const mes=el('div',{class:'u6-mesin'});const modBox=el('div',{class:'mk-card',style:{maxWidth:'46em'}});const pvBox=el('div',{class:'mk-card'});const work=el('div',{class:'u6-work mk-card'});
  const inBox=el('div',{class:'u6-in'});const row2=el('div',{class:'u6-wrap'},pvBox,work);
  K.root.append(inBox,mes,modBox,row2);
  const setJ=K.seg([['mcm','m ↔ cm'],['kgg','kg ↔ g'],['lml','ℓ ↔ mℓ']],st.jenis,v=>{st.jenis=v;gen();sync();build();});
  const setA=K.seg([['ke','besar → kecil'],['dari','kecil → besar']],st.arah,v=>{st.arah=v;sync();build();});
  let lock=false;const sA=K.stepper('',{min:0,max:99,val:st.a,into:inBox,fn:v=>{if(lock)return;st.a=v;build();}});const lA=el('b');
  const sB=K.stepper('',{min:0,max:99,val:st.b,into:inBox,fn:v=>{if(lock)return;st.b=v;build();}});const lB=el('b');
  const sN=K.stepper('',{min:0,max:9999,val:406,into:inBox,fn:v=>{if(lock)return;const u=U[st.jenis];st.a=Math.floor(v/u.f);st.b=v%u.f;build();}});const lN=el('b');
  sA.el.after(lA);sB.el.after(lB);sN.el.after(lN);
  const maxA=()=>st.jenis==='mcm'?99:50;
  function sync(){lock=true;const u=U[st.jenis],dari=st.arah==='dari';st.a=Math.min(st.a,maxA());st.b=Math.min(st.b,u.f-1);
    [sA.el,lA,sB.el,lB].forEach(x=>x.style.display=dari?'none':'');[sN.el,lN].forEach(x=>x.style.display=dari?'':'none');
    lA.textContent=u.nb;lB.textContent=u.ns;lN.textContent=u.ns;
    sA.setMax(maxA());sB.setMax(u.f-1);sN.setMax(maxA()*u.f+u.f-1);sA.set(st.a,true);sB.set(st.b,true);sN.set(st.a*u.f+st.b,true);setJ(st.jenis);setA(st.arah);lock=false;}
  function pvTable(N,u){const z=String(u.f).length-1,len=Math.max(String(N).length,z+1),ds=String(N).padStart(len,'0').split('');
    const t=el('table',{class:'u6-pv'});const hr=el('tr'),dr=el('tr'),br=el('tr');
    ds.forEach((d,i)=>{const p=len-1-i,B=p>=z;hr.append(el('th',{class:B?'B':'S',text:K.PV[Math.min(p,4)].n}));dr.append(el('td',{class:B?'B':'S',text:d}));});
    const nb=len-z,bigTxt=ds.slice(0,nb).join('').replace(/^0+(?=\d)/,''),smTxt=ds.slice(nb).join('');
    br.append(el('td',{class:'br',colspan:nb,html:`<span style="--c:var(--pv-ratus)">${bigTxt} ${u.nb}</span>`}),el('td',{class:'br',colspan:z,html:`<span style="--c:var(--pv-sa)">${smTxt} ${u.ns}</span>`}));
    t.append(hr,dr,br);return t;}
  let wl=null;
  function build(){K.cancel();const u=U[st.jenis],dari=st.arah==='dari',N=st.a*u.f+st.b,big=mix(st.a,st.b,u),z=String(u.f).length-1;
    const inp=el('div',{class:'u6-box',html:dari?`${fm(N)} ${u.ns}`:big});const out=el('div',{class:'u6-box out',html:dari?big:`${fm(N)} ${u.ns}`});
    const gear=el('div',{class:'u6-gear'},el('span',{text:'⚙️'}),el('div',{html:dari?`÷ ${fm(u.f)}`:`× ${fm(u.f)}${st.b?' + '+fm(st.b):''}`}));
    mes.replaceChildren(inp,el('b',{text:'➜'}),gear,el('b',{text:'➜'}),out);
    modBox.replaceChildren(el('h3',{html:`Ingat: <b>1 ${u.nb} = ${fm(u.f)} ${u.ns}</b>`}),model(K,st.jenis,st.a,st.b,{anim:true,max:10}));
    pvBox.replaceChildren(el('h3',{text:'Jadual nilai tempat'}),pvTable(N,u),el('p',{class:'mk-note',style:{margin:'.3em 0 0',fontSize:'.8em'},html:`${z} digit terakhir = <b>${u.ns}</b>. Digit lain = <b>${u.nb}</b>.`}));
    const sp=st.b&&st.b<u.f/10?` Perhatikan sifar: ${fm(st.b)} ${u.ns} ditulis <b>${String(st.b).padStart(z,'0')}</b>.`:'';
    wl=workList(K,work,dari?[`Setiap <b>${fm(u.f)} ${u.ns}</b> = 1 ${u.nb}. ${fm(N)} ÷ ${fm(u.f)} = <b>${st.a} baki ${fm(st.b)}</b>.`,`${st.a} kumpulan = <b>${st.a} ${u.nb}</b>, baki <b>${fm(st.b)} ${u.ns}</b>.${sp}`,`Jadi ${fm(N)} ${u.ns} = <b>${big}</b>.`]
      :[`1 ${u.nb} = ${fm(u.f)} ${u.ns}, jadi ${st.a} ${u.nb} = ${st.a} × ${fm(u.f)} = <b>${fm(st.a*u.f)} ${u.ns}</b>.`,`Tambah: ${fm(st.a*u.f)} + ${fm(st.b)} = <b>${fm(N)} ${u.ns}</b>.${sp}`,`Jadi ${big} = <b>${fm(N)} ${u.ns}</b>.`]);
    K.stepLabel('👣 Langkah 1/3');
    K.say(dari?`Tukar <b>${fm(N)} ${u.ns}</b> kepada ${u.nb} dan ${u.ns}. Ingat: 1 ${u.nb} = ${fm(u.f)} ${u.ns}.`:`Tukar <b>${big}</b> kepada ${u.ns}. Ingat: 1 ${u.nb} = ${fm(u.f)} ${u.ns}.`);}
  function gen(){const u=U[st.jenis];st.a=K.rand(1,9);const r=Math.random();st.b=r<.25?K.rand(1,9):r<.4?0:r<.6?K.rand(1,9)*(u.f/10):K.rand(10,u.f-1);}
  const api={
    setOpt(o){if(o.jenis)st.jenis=o.jenis;if(o.arah)st.arah=o.arah;if(o.a!=null)st.a=o.a;if(o.b!=null)st.b=o.b;
      if(o.jenis&&o.a==null)gen();sync();build();},
    random(){gen();sync();build();},
    step(){const t=wl.step();K.say(t,wl.done()?'yes':null);K.stepLabel(wl.done()?'✅ Selesai':'👣 Langkah '+(wl.i+1)+'/'+wl.n);},
    reset(){build();},
    challenge(){const jn=K.pick(['mcm','kgg','lml']),u=U[jn],a=K.rand(1,9),r=Math.random(),b=r<.3?K.rand(1,9):r<.5?K.rand(1,9)*(u.f/10):K.rand(10,u.f-1),N=a*u.f+b,dari=Math.random()<.5;
      const set=()=>{st.jenis=jn;st.a=a;st.b=b;st.arah=dari?'dari':'ke';sync();build();};
      if(!dari)K.ask({sayQ:'Baca soalan, kemudian taip jawapan.',q:`<b>${mix(a,b,u)}</b> = ? ${u.ns}`,ans:N,unit:u.ns,hint:`Darab ${a} dengan ${fm(u.f)}, kemudian tambah ${fm(b)}. Hati-hati dengan sifar!`,reveal:fm(N)+' '+u.ns,onReveal:()=>{set();for(let i=0;i<3;i++)api.step();},next:()=>api.challenge()});
      else{const ans=mix(a,b,u),o=new Set([ans]),z=String(u.f).length-1;
        K.shuffle([mix(a+1,b,u),mix(a,b*10<u.f?b*10:b+1,u),mix(Math.floor(N/Math.pow(10,z-1)),N%Math.pow(10,z-1),u),mix(a*10+Math.floor(b/Math.pow(10,z-1)),b%Math.pow(10,z-1),u),mix(Math.max(1,a-1),b,u)]).forEach(c=>{if(o.size<4&&c!==ans)o.add(c);});
        K.ask({sayQ:'Baca soalan, kemudian pilih jawapan.',q:`<b>${fm(N)} ${u.ns}</b> = ?`,choices:K.shuffle([...o]),ans,hint:`${z} digit terakhir ialah ${u.ns}. Digit lain ialah ${u.nb}.`,reveal:ans,onReveal:()=>{set();for(let i=0;i<3;i++)api.step();},next:()=>api.challenge()});}}
  };
  return api;};

/* =====================================================================
   5. KIRA UKURAN (+ − × ÷, bentuk lazim berunit)
   ===================================================================== */
SC.u6kira=function(opt,K){css();const {el,OPS}=K;
  const UNI=Object.assign({},U,ONE);
  const st={op:'+',u:'mcm',a:[4,28],b:[2,85],c:null,op2:'-'};
  const isMix=()=>!!UNI[st.u].f;const md=()=>st.op==='*'||st.op==='/';const F=()=>UNI[st.u].f;
  const vstr=(v,u)=>{const U2=UNI[u||st.u];return Array.isArray(v)?mix(v[0],v[1],U2):fm(v)+' '+U2.one;};
  const eqBox=el('div',{class:'u6-eqs'});const inBox=el('div',{class:'u6-in'});const work=el('div',{class:'u6-wrap'});const sbox=el('div',{class:'mk-steps'});const after=el('div',{class:'u6-side'});
  const uniBox=el('div',{class:'mk-row u6-uni'});
  K.root.append(uniBox,eqBox,inBox,work,sbox,after);
  const setOp=K.ops(['+','-','*','/'],st.op,v=>{st.op=v;if(md())st.c=null;gen();rebuild();});
  const setU=K.seg([['mcm','m &amp; cm'],['kgg','kg &amp; g'],['lml','ℓ &amp; mℓ'],['cm','cm'],['g','g'],['ml','mℓ']],st.u,v=>{st.u=v;gen();rebuild();},uniBox);
  const t3=K.toggle('＋ Nilai ketiga',false,v=>{if(md()){t3.setAttribute('aria-pressed','false');K.say('Nilai ketiga untuk operasi <b>tambah dan tolak</b> sahaja.','no');return;}st.c=v?genC():null;rebuild();});
  function tin(key,label){const v=st[key],box=el('div',{class:'u6-tv'});if(label)box.append(el('em',{html:label}));
    if(Array.isArray(v)){const u=UNI[st.u];
      const s1=K.stepper('',{min:0,max:99,val:v[0],into:box,fn:x=>{st[key][0]=x;fix();refresh();}});box.append(el('em',{text:u.nb}));
      const s2=K.stepper('',{min:0,max:u.f-1,val:v[1],into:box,fn:x=>{st[key][1]=x;fix();refresh();}});box.append(el('em',{text:u.ns}));
      box._sync=()=>{s1.set(st[key][0],true);s2.set(st[key][1],true);};}
    else{const s=K.stepper('',{min:0,max:9999,val:v,into:box,fn:x=>{st[key]=x;fix();refresh();}});box.append(el('em',{text:UNI[st.u].one}));box._sync=()=>s.set(st[key],true);}
    return box;}
  let boxes=[];
  function rebuild(){fix();inBox.replaceChildren();boxes=[];
    const ba=tin('a');inBox.append(ba);boxes.push(ba);
    inBox.append(el('span',{class:'mk-eq'},el('span',{class:'o '+OPS[st.op].c,text:OPS[st.op].s})));
    if(md()){const bx=el('div',{class:'u6-tv'});const s=K.stepper('',{values:[2,3,4,5,6,7,8,9],val:st.b,into:bx,fn:x=>{st.b=x;fix();refresh();}});bx._sync=()=>s.set(st.b,true);inBox.append(bx);boxes.push(bx);}
    else{const bb=tin('b');inBox.append(bb);boxes.push(bb);}
    if(st.c!=null){const so=el('span',{class:'u6-tv'});K.ops(['+','-'],st.op2,v=>{st.op2=v;fix();refresh();},so);inBox.append(so);const bc=tin('c');inBox.append(bc);boxes.push(bc);}
    t3.setAttribute('aria-pressed',String(st.c!=null));t3.disabled=md();
    refresh();}
  function sync(){boxes.forEach(b=>b._sync&&b._sync());}
  function norm(v){if(!Array.isArray(v))return K.clamp(Math.round(v)||0,0,9999);return [K.clamp(v[0],0,99),K.clamp(v[1],0,F()-1)];}
  function fix(){const m=isMix(),f=F();
    const want=(v,d)=>m?(Array.isArray(v)?v:arr(d,f)):(Array.isArray(v)?d:v);
    st.a=norm(want(st.a,m?f*3+f/4:250));
    if(md()){if(Array.isArray(st.b)||st.b<2||st.b>9)st.b=4;}else st.b=norm(want(st.b,m?f+f/2:120));
    if(st.c!=null)st.c=norm(want(st.c,m?f/2:50));
    const T=v=>tot(v,f);
    if(st.op==='-'&&T(st.b)>T(st.a))st.b=m?arr(T(st.a),f):T(st.a);
    if(st.op==='+'&&T(st.a)+T(st.b)>(m?99*f+f-1:9999))st.b=m?arr(99*f+f-1-T(st.a),f):9999-T(st.a);
    if(st.op==='*'&&(m?T(st.a)*st.b>99*f+f-1:T(st.a)*st.b>99999))st.a=m?arr(Math.floor((99*f)/st.b),f):Math.floor(99999/st.b);
    if(st.c!=null){const r1=st.op==='+'?T(st.a)+T(st.b):T(st.a)-T(st.b);if(st.op2==='-'&&T(st.c)>r1)st.c=m?arr(r1,f):r1;
      if(st.op2==='+'&&r1+T(st.c)>(m?99*f+f-1:9999))st.c=m?arr(Math.max(0,99*f-r1),f):Math.max(0,9999-r1);}}
  let seq=[],gi=0,total=0,eqn=null,final='',lastRes=null;
  function calc(a,op,b){
    if(isMix()){const z=mixCalc(K,{op,a,b,u:UNI[st.u]});return {it:z,res:z.result,txt:z.answerText,el:z.el,rem:z.rem,extra:z.extra};}
    const z=K.lazim({op,a,b}),one=UNI[st.u].one;return {it:z,res:z.result,txt:z.rem?`${fm(z.result)} ${one} baki ${z.rem} ${one}`:fm(z.result)+' '+one,el:z.el,rem:z.rem};}
  function refresh(){K.cancel();sync();work.replaceChildren();after.replaceChildren();seq=[];gi=0;
    const m=isMix(),u=UNI[st.u];
    const parts=[vstr(st.a),st.op,md()?String(st.b):vstr(st.b)];if(st.c!=null)parts.push(st.op2,vstr(st.c));parts.push('=',{box:'?'});
    eqn=K.eq(parts);eqBox.replaceChildren(eqn);
    const c1=calc(st.a,st.op,st.b);const card1=K.card(st.c!=null?'Langkah A: '+OPS[st.op].n.toLowerCase():OPS[st.op].n+' secara bentuk lazim',c1.el);work.append(card1);seq.push(c1.it);
    let resV=c1.res,resTxt=c1.txt,rem=c1.rem||0,extra=c1.extra;
    if(st.c!=null){const c2=calc(c1.res,st.op2,st.c);const card2=K.card('Langkah B: '+OPS[st.op2].n.toLowerCase()+' hasil langkah A',c2.el);card2.classList.add('u6-wait');work.append(card2);
      c1.it.onStep=()=>{if(c1.it.done())card2.classList.remove('u6-wait');};seq.push(c2.it);resV=c2.res;resTxt=c2.txt;rem=0;extra=null;}
    final=resTxt;lastRes=null;
    if(m){if(!rem)lastRes={key:st.u,v:resV};}
    else if(u.conv&&!rem){const cv=u.conv;if(resV>=cv.f){const x=Math.floor(resV/cv.f),y=resV%cv.f;
        const d=el('div',{class:'u6-conv hid',html:`${fm(resV)} ${u.one} = ${fm(x*cv.f)} ${u.one} + ${fm(y)} ${u.one} = <b>${mix(x,y,cv)}</b>`});after.append(d);
        let k=0;seq.push({n:1,get k(){return k;},step(){if(k)return false;k=1;d.classList.remove('hid');return true;},done:()=>k>=1,reset(){k=0;d.classList.add('hid');},text:()=>`<span class="k">tukar unit</span>${fm(cv.f)} ${cv.ns} = 1 ${cv.nb}. ${fm(resV)} ${u.one} = <b>${mix(x,y,cv)}</b>.`});
        final=resTxt+' = '+mix(x,y,cv);}
      lastRes={key:cv.k,v:arr(resV,cv.f)};}
    if(extra){const lz=K.lazim({op:'/',a:extra.a,b:extra.b});lz.all();const cd=K.card(`Bantuan: ${fm(extra.a)} ÷ ${extra.b} (bahagi panjang)`,lz.el);cd.style.display='none';cd.classList.add('u6-help');after.append(cd);}
    total=seq.reduce((s,x)=>s+x.n,0);
    sbox.innerHTML='Tekan <b>👣 Langkah</b> untuk melihat jalan kira satu demi satu.';
    K.stepLabel('👣 Langkah 1/'+total);
    K.say(m?`Kira dalam lajur <b>${u.nb}</b> dan <b>${u.ns}</b>. Ingat: <b>1 ${u.nb} = ${fm(u.f)} ${u.ns}</b>.`:`Kira seperti nombor biasa, kemudian tulis unit <b>${u.one}</b>.`+(u.conv?` ${fm(u.conv.f)} ${u.one} = 1 ${u.conv.nb}.`:''));}
  function step(){for(const it of seq){if(!it.done()){it.step();gi++;sbox.innerHTML=`<span class="k">${gi}/${total}</span>`+it.text();
        if(gi>=total){eqn.fill(0,final.split(' = ').pop());K.stepLabel('✅ Selesai');K.say(`Jawapan: <b>${final}</b>. ${K.pick(K.PRAISE)}`,'yes');showModel();}
        else K.stepLabel('👣 Langkah '+(gi+1)+'/'+total);return;}}
    refresh();}
  function showModel(){const h=after.querySelector('.u6-help');if(h)h.style.display='';
    if(lastRes&&Array.isArray(lastRes.v)&&lastRes.v[0]<=10&&(lastRes.v[0]||lastRes.v[1]))after.append(K.card('Model jawapan',model(K,lastRes.key,lastRes.v[0],lastRes.v[1],{anim:true})));}
  function gen(){const m=isMix(),R=K.rand,f=F();
    const sm=()=>f===100?R(5,95):(Math.random()<.3?R(1,9)*100+R(0,9)*10:R(15,985));
    if(m){if(st.op==='+'){st.a=[R(1,9),sm()];st.b=[R(1,8),sm()];}
      else if(st.op==='-'){const a0=R(3,20);st.a=[a0,sm()];st.b=[R(1,a0-1),sm()];}
      else if(st.op==='*'){st.b=R(2,9);st.a=[R(1,6),sm()];}
      else{st.b=R(2,9);const q=[R(1,5),R(1,f-1)];st.a=arr(tot(q,f)*st.b,f);if(st.a[0]>99)st.a=arr(tot([1,R(10,f-1)],f)*st.b,f);}}
    else{const big=st.u==='cm'?[100,950]:[250,4500];
      if(st.op==='+'){st.a=R(big[0],big[1]);st.b=R(50,big[1]);}
      else if(st.op==='-'){st.a=R(big[0]+100,big[1]);st.b=R(20,st.a-10);}
      else if(st.op==='*'){st.b=R(2,9);st.a=st.u==='cm'?R(15,250):R(120,950);}
      else{st.b=R(2,9);st.a=st.b*(st.u==='cm'?R(12,120):R(25,700));}}
    if(st.c!=null)st.c=genC();}
  function genC(){const f=F();return isMix()?[K.rand(0,3),K.rand(5,f-5)]:K.rand(20,300);}
  const api={
    setOpt(o){if(o.op)st.op=o.op;if(o.u)st.u=UNI[o.u]?o.u:'mcm';
      if(o.a!=null){st.a=Array.isArray(o.a)?o.a.slice():o.a;st.b=Array.isArray(o.b)?o.b.slice():o.b;st.c=o.c!=null?(Array.isArray(o.c)?o.c.slice():o.c):null;if(o.op2)st.op2=o.op2;}
      else if(o.op||o.u){st.c=null;gen();}
      setOp(st.op);setU(st.u);rebuild();},
    random(){gen();rebuild();},
    step(){step();},
    reset(){refresh();},
    challenge(){const keep=JSON.stringify({op:st.op,u:st.u,a:st.a,b:st.b,c:st.c,op2:st.op2});
      st.c=null;gen();const g={op:st.op,u:st.u,a:st.a,b:st.b};Object.assign(st,JSON.parse(keep));
      const m=!!UNI[g.u].f,u=UNI[g.u];let ans,choices=null,txt;
      if(m){const z=mixCalc(K,{op:g.op,a:g.a,b:g.b,u});ans=z.answerText;const r=z.result,o=new Set([ans]),f=u.f;
        const w=[];if(g.op==='+')w.push(mix(g.a[0]+g.b[0],g.a[1]+g.b[1],u),mix(r[0]+1,r[1],u),mix(Math.max(0,r[0]-1),r[1],u));
        else if(g.op==='-')w.push(mix(Math.max(0,g.a[0]-g.b[0]),Math.abs(g.a[1]-g.b[1]),u),mix(r[0]+1,r[1],u),mix(r[0],(r[1]+f/2)%f,u));
        else if(g.op==='*')w.push(mix(g.a[0]*g.b,g.a[1]*g.b,u),mix(r[0]+1,r[1],u),mix(r[0],(r[1]+f/10)%f,u));
        else w.push(mix(r[0],(r[1]+f/10)%f,u),mix(r[0]+1,r[1],u),mix(Math.floor(g.a[0]/g.b),Math.floor(g.a[1]/g.b),u));
        K.shuffle(w.concat([mix(r[0]+2,r[1],u)])).forEach(x=>{if(o.size<4&&x!==ans)o.add(x);});choices=K.shuffle([...o]);
        txt=[vstr(g.a,g.u),OPS[g.op].s,Array.isArray(g.b)?vstr(g.b,g.u):g.b].join(' ');}
      else{const z=K.lazim({op:g.op,a:g.a,b:g.b});ans=z.rem?[z.answerText,z.answerText.replace(' baki ','b')]:z.result;txt=[fm(g.a)+' '+u.one,OPS[g.op].s,g.op==='*'||g.op==='/'?g.b:fm(g.b)+' '+u.one].join(' ');}
      K.ask({sayQ:'Baca soalan, kemudian pilih atau taip jawapan anda.',q:`<b>${txt}</b> = ?`,choices,ans,unit:m?null:u.one,keys:!m&&g.op==='/'?[' baki ']:[],
        hint:m?(g.op==='+'?`Tambah ${u.ns} dahulu. Jika ${fm(u.f)} ${u.ns} atau lebih, kumpul semula 1 ${u.nb}.`:g.op==='-'?`Tolak ${u.ns} dahulu. Pinjam 1 ${u.nb} = ${fm(u.f)} ${u.ns} jika tidak cukup.`:g.op==='*'?`Darab ${u.ns} dan ${u.nb}. Tukar ${fm(u.f)} ${u.ns} kepada 1 ${u.nb}.`:`Bahagi ${u.nb} dahulu. Tukar baki ${u.nb} kepada ${u.ns}.`):'Kira dalam bentuk lazim.',
        reveal:Array.isArray(ans)?ans[0]:(m?ans:fm(ans)+' '+u.one),onReveal:()=>{Object.assign(st,{op:g.op,u:g.u,a:g.a,b:g.b,c:null});setOp(st.op);setU(st.u);rebuild();for(let i=0;i<total;i++)step();},next:()=>api.challenge()});}
  };
  return api;};
})();
