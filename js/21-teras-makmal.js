/* ================= TERAS MAKMAL MATEMATIK (2D: HTML + SVG, tanpa three.js) =================
   Setiap fail makmal unit mendaftar aktiviti:
     window.__SCENES.uNkunci = function(opt, K){ ...bina dalam K.root...; return {setOpt(o), random(), step(), reset(), challenge(), dispose()} };
   Semua kaedah pilihan kecuali setOpt. Butang global (Contoh baharu / Langkah / Ulang / Cuba sendiri)
   dimatikan jika aktiviti tiada kaedah random / step / reset / challenge.
   K = window.__MK (kit): lihat senarai di hujung fail. */
(function(){
'use strict';
const $=s=>document.querySelector(s);
const root=$('#mk'),stage=$('#stage'),askBox=$('#mkAsk'),fx=$('#mkFx'),sayEl=$('#caption'),sceneCtl=$('#sceneCtl'),tabs=$('#sceneSel'),starsEl=$('#mkStars'),owl=document.querySelector('.mk-owl');
const SN=window.SCENE_NAMES||{},ORDER=window.ORDER||Object.keys(SN);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const NS='http://www.w3.org/2000/svg';

/* ---------------- utiliti ---------------- */
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
/* 7 635 (ruang tak putus) ; fmt(2.5,2) = 2.50 */
function fmt(n,dp){if(n==null||n===''||isNaN(n))return String(n==null?'':n);const neg=n<0;n=Math.abs(+n);
  let s=dp!=null?n.toFixed(dp):String(Math.round(n*1e6)/1e6);let [i,d]=s.split('.');i=i.replace(/\B(?=(\d{3})+(?!\d))/g,' ');return (neg?'−':'')+i+(d?'.'+d:'');}
const rm=n=>'RM'+fmt(n,2);
const D=['sifar','satu','dua','tiga','empat','lima','enam','tujuh','lapan','sembilan'];
function words(n){n=Math.floor(Math.abs(n));if(n===0)return 'sifar';const p=[];
  const th=Math.floor(n/1000),h=Math.floor(n%1000/100),r=n%100;
  if(th)p.push(th===1?'seribu':words(th)+' ribu');
  if(h)p.push(h===1?'seratus':D[h]+' ratus');
  if(r){if(r<10)p.push(D[r]);else if(r===10)p.push('sepuluh');else if(r===11)p.push('sebelas');else if(r<20)p.push(D[r-10]+' belas');
    else p.push(D[Math.floor(r/10)]+' puluh'+(r%10?' '+D[r%10]:''));}
  return p.join(' ');}
const PV=[{k:'sa',n:'sa',v:1},{k:'puluh',n:'puluh',v:10},{k:'ratus',n:'ratus',v:100},{k:'ribu',n:'ribu',v:1000},{k:'ribu',n:'puluh ribu',v:10000}];
const OPS={'+':{s:'+',n:'Tambah',c:'add',hasil:'hasil tambah'},'-':{s:'−',n:'Tolak',c:'sub',hasil:'beza'},'*':{s:'×',n:'Darab',c:'mul',hasil:'hasil darab'},'/':{s:'÷',n:'Bahagi',c:'div',hasil:'hasil bahagi'}};
const ICONS=['🍎','🍬','⚽','🖍️','🐟','🌸','⭐','🧁','🎈','🥚','🍪','🚗'];
const PRAISE=['Hebat!','Syabas!','Bagus sekali!','Pandai!','Tepat sekali!','Wah, cemerlang!','Betul! Teruskan!'];

/* ---------------- DOM ---------------- */
function setP(e,p){if(!p)return;for(const k in p){const v=p[k];if(v==null||v===false)continue;
  if(k==='class')e.className=v;else if(k==='text')e.textContent=v;else if(k==='html')e.innerHTML=v;
  else if(k==='style'&&typeof v==='object')Object.assign(e.style,v);else if(k==='on'){for(const ev in v)e.addEventListener(ev,v[ev]);}
  else e.setAttribute(k,v===true?'':v);}}
function el(tag,p,...kids){const e=document.createElement(tag);setP(e,p);add(e,kids);return e;}
function sv(tag,p,...kids){const e=document.createElementNS(NS,tag);if(p)for(const k in p){const v=p[k];if(v==null)continue;
  if(k==='text')e.textContent=v;else if(k==='on'){for(const ev in v)e.addEventListener(ev,v[ev]);}else if(k==='class')e.setAttribute('class',v);else e.setAttribute(k,v);}add(e,kids);return e;}
function add(e,kids){kids.flat(9).forEach(k=>{if(k==null||k===false)return;e.append(k.nodeType?k:document.createTextNode(String(k)));});return e;}

/* ---------------- animasi (dibatalkan apabila aktiviti bertukar / K.cancel()) ---------------- */
let token=0;const STOP={stop:true};
function wait(ms){const t=token;return new Promise((res,rej)=>setTimeout(()=>t===token?res():rej(STOP),reduce?Math.min(ms,40):ms));}
function tween(ms,fn,ease){const t=token;ease=ease||(x=>1-Math.pow(1-x,3));return new Promise((res,rej)=>{const t0=performance.now();ms=reduce?1:ms;
  (function f(now){if(t!==token){rej(STOP);return;}const x=Math.min(1,(now-t0)/ms);fn(ease(x));if(x<1)requestAnimationFrame(f);else res();})(t0);});}
function run(fn){return Promise.resolve().then(fn).catch(e=>{if(e!==STOP)console.error(e);});}
function cancel(){token++;}

/* ---------------- kawalan ---------------- */
const into=t=>t||sceneCtl;
function stepper(label,o){o=Object.assign({min:0,max:9999,step:1,val:0,fn(){}},o);
  const wrap=el('div',{class:'mk-step'+(o.big?' big':'')});
  if(label)wrap.append(el('span',{class:'mk-step-l',text:label}));
  const minus=el('button',{class:'mk-sb',type:'button','aria-label':'Kurangkan '+(label||'nombor'),text:'−'});
  const inp=el('input',{class:'mk-si',type:'text',inputmode:'decimal',autocomplete:'off','aria-label':label||'nombor'});
  const plus=el('button',{class:'mk-sb',type:'button','aria-label':'Tambahkan '+(label||'nombor'),text:'+'});
  wrap.append(minus,inp,plus);
  /* o.values = senarai nilai tetap (cth. [1,2,…,9,10,100,1000]); jika tiada, guna min/max/step */
  let v=o.val,vals=o.values||null;const dp=o.dp||((String(o.step).split('.')[1]||'').length);
  const txt=x=>o.show?o.show(x):fmt(x,dp||null);
  const width=()=>{inp.style.setProperty('--w',Math.max(2,vals?Math.max(...vals.map(x=>txt(x).length)):txt(o.max).length,txt(o.min).length));};
  const show=()=>{inp.value=txt(v);if(vals){const i=vals.indexOf(v);minus.disabled=i<=0;plus.disabled=i>=vals.length-1;}else{minus.disabled=v<=o.min;plus.disabled=v>=o.max;}};
  function set(n,silent){n=+n;if(isNaN(n)){show();return;}
    if(vals){if(!vals.includes(n))n=vals.reduce((a,b)=>Math.abs(b-n)<Math.abs(a-n)?b:a);}
    else{n=Math.round(clamp(n,o.min,o.max)/o.step)*o.step;n=+n.toFixed(dp);}
    const ch=n!==v;v=n;show();if(ch&&!silent)o.fn(v);}
  function bump(d,k){if(vals)set(vals[clamp(vals.indexOf(v)+d,0,vals.length-1)]);else set(v+d*o.step*(k||1));}
  let rep=null,t0=0;
  const stop=()=>{clearTimeout(rep);rep=null;};
  const hold=d=>e=>{e.preventDefault();bump(d);t0=performance.now();
    const go=()=>{bump(d,!vals&&performance.now()-t0>1600&&o.max-o.min>200?10:1);rep=setTimeout(go,70);};rep=setTimeout(go,420);};
  minus.addEventListener('pointerdown',hold(-1));plus.addEventListener('pointerdown',hold(1));
  ['pointerup','pointerleave','pointercancel'].forEach(ev=>{minus.addEventListener(ev,stop);plus.addEventListener(ev,stop);});
  [minus,plus].forEach((b,i)=>b.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();bump(i?1:-1);}}));
  inp.addEventListener('change',()=>set(parseFloat(inp.value.replace(/[\s RMrm]/g,''))));
  inp.addEventListener('keydown',e=>{if(e.key==='ArrowUp'){e.preventDefault();bump(1);}else if(e.key==='ArrowDown'){e.preventDefault();bump(-1);}else if(e.key==='Enter')inp.blur();});
  width();show();if(o.into!==null)into(o.into).append(wrap);
  return {el:wrap,get:()=>v,set,
    setMax(m){o.max=m;width();if(!vals&&v>m)set(m);else show();},setMin(m){o.min=m;width();if(!vals&&v<m)set(m);else show();},
    setValues(a){vals=a||null;width();if(vals&&!vals.includes(v))set(vals[0]);else show();}};
}
function ops(list,val,fn,t){const box=el('div',{class:'mk-ops',role:'group','aria-label':'Pilih operasi'});
  const bs=list.map(k=>{const O=OPS[k];const b=el('button',{type:'button',class:'mk-op '+O.c,'aria-label':O.n,title:O.n,'aria-pressed':String(k===val),text:O.s});
    b.onclick=()=>{bs.forEach(x=>x.setAttribute('aria-pressed',x===b));fn(k);};box.append(b);return b;});
  into(t).append(box);return k=>bs.forEach((b,i)=>b.setAttribute('aria-pressed',list[i]===k));}
function seg(opts,val,fn,t){const els=opts.map(([v,lab])=>{const b=el('button',{class:'pill',type:'button','aria-pressed':String(v===val),html:lab});b.dataset.v=v;
    b.onclick=()=>{els.forEach(x=>x.setAttribute('aria-pressed',x===b));fn(v);};into(t).append(b);return b;});return v=>els.forEach(x=>x.setAttribute('aria-pressed',x.dataset.v==String(v)));}
function btn(label,fn,cls,t){const b=el('button',{class:'pill '+(cls||''),type:'button',html:label});b.onclick=fn;into(t).append(b);return b;}
function toggle(label,on,fn,t){const b=el('button',{class:'pill',type:'button','aria-pressed':String(!!on),html:label});b.onclick=()=>{const v=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',v);fn(v);};into(t).append(b);return b;}
function range(label,min,max,step,val,fn,show,t){const l=el('label',{class:'rng',html:`${label} <input type="range" min="${min}" max="${max}" step="${step}" value="${val}"><output></output>`});
  const i=l.querySelector('input'),o=l.querySelector('output');const up=()=>{o.textContent=show?show(+i.value):i.value;fn(+i.value);};i.oninput=up;o.textContent=show?show(val):val;into(t).append(l);
  return {el:l,get:()=>+i.value,set(v){i.value=v;o.textContent=show?show(+v):v;}};}
function lbl(text,t){const s=el('span',{class:'mk-lbl',text});into(t).append(s);return s;}

/* ---------------- maskot & ganjaran ---------------- */
function say(html,mood){if(!sayEl)return;sayEl.innerHTML=html||'';if(owl&&mood){owl.classList.remove('hop','shake');void owl.getBoundingClientRect();owl.classList.add(mood==='no'?'shake':'hop');}}
let stars=0;try{stars=+localStorage.getItem('mt3-bintang')||0;}catch(e){}
function paintStars(){if(starsEl)starsEl.textContent='★ '+stars;}paintStars();
function star(n){stars+=n||1;try{localStorage.setItem('mt3-bintang',stars);}catch(e){}paintStars();if(!starsEl)return;starsEl.classList.remove('pop');void starsEl.offsetWidth;starsEl.classList.add('pop');
  if(reduce)return;const r=stage.getBoundingClientRect(),s=starsEl.getBoundingClientRect();const st=el('span',{class:'st',text:'⭐'});
  st.style.left=(r.width/2-20)+'px';st.style.top=(r.height/2-20)+'px';st.style.setProperty('--x',(s.left-r.left-r.width/2+10)+'px');st.style.setProperty('--y',(s.top-r.top-r.height/2+20)+'px');fx.append(st);setTimeout(()=>st.remove(),1200);}
function celebrate(){if(reduce||!fx)return;const cols=['#F2802E','#21A35B','#2F80ED','#8C5BE8','#E8384F','#F5C33B'];
  for(let i=0;i<46;i++){const c=el('i');c.style.left=(Math.random()*100)+'%';c.style.background=pick(cols);c.style.setProperty('--x',(Math.random()*160-80)+'px');
    c.style.setProperty('--r',(Math.random()*900-450)+'deg');c.style.setProperty('--d',(1.1+Math.random()*1.1)+'s');c.style.animationDelay=(Math.random()*.25)+'s';fx.append(c);setTimeout(()=>c.remove(),2600);}}

/* ---------------- Cuba sendiri: soalan + pad nombor ----------------
   K.ask({q:'html atau elemen', ans: 123 | '3/4' | ['80 baki 30', ...], unit:'cm', pre:'RM', keys:['.','/',':',' baki '],
          choices:['A','B',...] (pilihan jawapan, ganti pad), hint:'petunjuk', reveal:'jawapan + penerangan',
          check:(str)=>bool (pilihan), onRight(), onReveal(), next() (butang "Soalan lain") }) */
let askOpen=null;
function norm(s){return String(s).replace(/[\s ]/g,'').replace(/−/g,'-').replace(/^RM/i,'').toLowerCase();}
function same(a,b){const x=norm(a),y=norm(b);if(x===y)return true;const nx=+x,ny=+y;return x!==''&&y!==''&&!isNaN(nx)&&!isNaN(ny)&&Math.abs(nx-ny)<1e-9;}
function ask(o){closeAsk();let tries=0,buf='',done=false;
  const card=el('div',{class:'mk-askc',role:'dialog','aria-label':'Cuba sendiri'});
  const x=el('button',{class:'x',type:'button','aria-label':'Tutup',text:'✕',on:{click:closeAsk}});
  card.append(el('div',{class:'hd'},'✏️ Cuba sendiri',x));
  const q=el('div',{class:'q'});if(o.q&&o.q.nodeType)q.append(o.q);else q.innerHTML=o.q||'';card.append(q);
  const fbk=el('div',{class:'fbk'});
  const acts=el('div',{class:'acts'});
  const ok=v=>o.check?o.check(v):[].concat(o.ans).some(a=>same(v,a));
  function right(){done=true;fbk.className='fbk ok';fbk.textContent=pick(PRAISE)+' +1 bintang';celebrate();star(1);say('<b>'+pick(PRAISE)+'</b> Jawapan anda betul.','yes');o.onRight&&o.onRight();showActs(true);}
  function wrong(){tries++;fbk.className='fbk no';
    if(tries===1){fbk.textContent='Hampir! Cuba lagi.';say('Hampir! Semak semula pengiraan anda.','no');}
    else if(tries===2){fbk.innerHTML='Cuba lagi. '+(o.hint?'<br><b>Petunjuk:</b> '+o.hint:'');say(o.hint?'Petunjuk: '+o.hint:'Cuba sekali lagi.','no');}
    else{done=true;fbk.innerHTML='Jawapannya: <b>'+(o.reveal||[].concat(o.ans)[0])+'</b>';say('Tidak mengapa. Mari lihat jalan kira bersama-sama.','no');showActs(false);}}
  function showActs(good){acts.innerHTML='';
    if(!good&&o.onReveal)acts.append(el('button',{type:'button',text:'👣 Lihat jalan kira',on:{click:()=>{closeAsk();o.onReveal();}}}));
    if(o.next)acts.append(el('button',{type:'button',class:'go',text:'Soalan lain ➜',on:{click:()=>o.next()}}));
    acts.append(el('button',{type:'button',text:'Tutup',on:{click:closeAsk}}));}
  if(o.choices){const box=el('div',{class:'mk-choices'});
    o.choices.forEach(c=>{const b=el('button',{type:'button',html:String(c)});b.onclick=()=>{if(done)return;if(ok(c)){b.classList.add('ok');right();}else{b.classList.add('no');b.disabled=true;wrong();}};box.append(b);});
    card.append(box);}
  else{const disp=el('div',{class:'disp','aria-live':'polite'});
    const paint=()=>{disp.innerHTML=(o.pre?`<span class="u">${o.pre}</span>`:'')+(buf?`<span>${buf.replace(/ /g,' ')}</span>`:'')+'<span class="cur"></span>'+(o.unit?`<span class="u">${o.unit}</span>`:'');};
    const press=k=>{if(done)return;disp.classList.remove('no');if(k==='⌫')buf=buf.slice(0,-1);else if(k==='✓'){if(!buf.trim())return;if(ok(buf)){disp.classList.add('ok');right();}else{disp.classList.add('no');buf='';wrong();}}
      else if(buf.length<14)buf+=k;paint();};
    const pad=el('div',{class:'mk-pad'}),xk=(o.keys||[]).slice(0,3);
    const kb=(k,cls)=>pad.append(el('button',{type:'button',class:(cls||'')+(k.trim().length>1?' w':''),text:k.trim(),on:{click:()=>press(k)}}));
    const blank=()=>pad.append(el('span'));
    ['7','8','9'].forEach(k=>kb(k));pad.append(el('button',{type:'button',class:'del','aria-label':'Padam',text:'⌫',on:{click:()=>press('⌫')}}));
    ['4','5','6'].forEach(k=>kb(k));xk[0]?kb(xk[0]):blank();
    ['1','2','3'].forEach(k=>kb(k));xk[1]?kb(xk[1]):blank();
    kb('0');xk[2]?kb(xk[2]):blank();
    pad.append(el('button',{type:'button',class:'ok',text:'✓ Semak',on:{click:()=>press('✓')}}));
    card.append(disp,pad);paint();
    card._key=e=>{if(/^[0-9.\/:]$/.test(e.key))press(e.key);else if(e.key==='Backspace')press('⌫');else if(e.key==='Enter')press('✓');};}
  card.append(fbk,acts);askBox.replaceChildren(card);askBox.hidden=false;askOpen=card;
  say(o.sayQ||'Kira dan masukkan jawapan anda. Gunakan pad nombor.','yes');
  setTimeout(()=>{const f=card.querySelector('.mk-pad button,.mk-choices button');f&&f.focus();},40);
}
function closeAsk(){askBox.hidden=true;askBox.replaceChildren();askOpen=null;}
addEventListener('keydown',e=>{if(!askOpen)return;if(e.key==='Escape'){closeAsk();return;}if(askOpen._key&&!(e.target&&e.target.tagName==='INPUT')){askOpen._key(e);}});

/* ---------------- komponen visual ---------------- */
function card(title,...kids){const c=el('div',{class:'mk-card'});if(title)c.append(el('h3',{html:title}));add(c,kids);return c;}
function row(...kids){return el('div',{class:'mk-row'},kids);}
function col(...kids){return el('div',{class:'mk-col'},kids);}
/* ayat matematik: eq([2487,'+',3643,'=',{box:'?'}]) ; nombor diformat; operasi diwarna; {box} = petak jawapan; rentetan lain dipapar seadanya */
function eq(parts,o){o=o||{};const e=el('div',{class:'mk-eq'});const boxes=[];
  parts.forEach(p=>{if(p&&typeof p==='object'&&!p.nodeType&&'box' in p){const b=el('span',{class:'box',html:p.box==null?'?':String(p.box)});boxes.push(b);e.append(b);}
    else if(typeof p==='string'&&(OPS[p]||p==='='||p==='×'||p==='÷'||p==='−')){const k=p==='×'?'*':p==='÷'?'/':p==='−'?'-':p;e.append(el('span',{class:'o '+(OPS[k]?OPS[k].c:''),text:OPS[k]?OPS[k].s:p}));}
    else if(typeof p==='number')e.append(el('span',{class:'n',text:o.money?rm(p):fmt(p,o.dp)}));
    else if(p&&p.nodeType)e.append(p);else e.append(el('span',{class:'n',html:String(p)}));});
  e.fill=(i,v,cls)=>{const b=boxes[i];if(!b)return;b.innerHTML=typeof v==='number'?(o.money?rm(v):fmt(v,o.dp)):String(v);b.classList.remove('done');void b.offsetWidth;b.classList.add(cls||'done');};
  e.boxes=boxes;return e;}
/* jadual nilai tempat: pvTable(4826) atau pvTable(4826,{rows:['digit','nilai']}) */
function pvTable(n,o){o=o||{};const len=Math.max(o.cols||String(Math.floor(n)).length,1);const t=el('table',{class:'mk-pv'});
  const ds=String(Math.floor(n)).padStart(len,'0').split('').map(Number);
  const hr=el('tr');const r1=el('tr');const r2=el('tr');
  ds.forEach((d,i)=>{const p=len-1-i,P=PV[p];hr.append(el('th',{class:'pv-'+P.k,text:P.n}));r1.append(el('td',{class:'pv-'+P.k,text:d}));r2.append(el('td',{class:'sm pv-'+P.k,text:fmt(d*P.v)}));});
  t.append(hr,r1);if(o.nilai!==false)t.append(r2);return t;}
/* blok asas sepuluh: blocks(2356) atau blocks({ribu:1,ratus:2,puluh:13,sa:4},{max:20}) */
function bSvg(k){
  if(k==='ribu'){const g=sv('svg',{width:34,height:34,viewBox:'0 0 34 34'});
    g.append(sv('path',{d:'M2 10 L12 2 L32 2 L22 10Z',fill:'var(--pv-ribu-s)',stroke:'var(--pv-ribu)','stroke-width':1.6}),
      sv('path',{d:'M22 10 L32 2 L32 22 L22 32Z',fill:'var(--pv-ribu)',opacity:.55,stroke:'var(--pv-ribu)','stroke-width':1.6}),
      sv('rect',{x:2,y:10,width:20,height:22,fill:'var(--pv-ribu)',stroke:'var(--pv-ribu)','stroke-width':1.6}));
    for(let i=1;i<5;i++){g.append(sv('line',{x1:2+i*4,y1:10,x2:2+i*4,y2:32,stroke:'#fff','stroke-opacity':.45}),sv('line',{x1:2,y1:10+i*4.4,x2:22,y2:10+i*4.4,stroke:'#fff','stroke-opacity':.45}));}return g;}
  if(k==='ratus'){const g=sv('svg',{width:26,height:26,viewBox:'0 0 26 26'});g.append(sv('rect',{x:1,y:1,width:24,height:24,rx:2,fill:'var(--pv-ratus)'}));
    for(let i=1;i<10;i++)g.append(sv('line',{x1:1+i*2.4,y1:1,x2:1+i*2.4,y2:25,stroke:'#fff','stroke-opacity':.4}),sv('line',{x1:1,y1:1+i*2.4,x2:25,y2:1+i*2.4,stroke:'#fff','stroke-opacity':.4}));return g;}
  if(k==='puluh'){const g=sv('svg',{width:7,height:26,viewBox:'0 0 7 26'});g.append(sv('rect',{x:.5,y:1,width:6,height:24,rx:1.5,fill:'var(--pv-puluh)'}));
    for(let i=1;i<10;i++)g.append(sv('line',{x1:.5,y1:1+i*2.4,x2:6.5,y2:1+i*2.4,stroke:'#fff','stroke-opacity':.5}));return g;}
  const g=sv('svg',{width:8,height:8,viewBox:'0 0 8 8'});g.append(sv('rect',{x:.5,y:.5,width:7,height:7,rx:1.5,fill:'var(--pv-sa)'}));return g;}
function blocks(n,o){o=o||{};const c=typeof n==='number'?{ribu:Math.floor(n/1000)%10,ratus:Math.floor(n/100)%10,puluh:Math.floor(n/10)%10,sa:n%10}:Object.assign({ribu:0,ratus:0,puluh:0,sa:0},n);
  const box=el('div',{class:'mk-blocks'});const show=o.places||['ribu','ratus','puluh','sa'];
  show.forEach(k=>{const colEl=el('div',{class:'mk-bcol pv-'+k});const pile=el('div',{class:'mk-bpile'});
    const m=Math.min(c[k],o.max||40);for(let i=0;i<m;i++){const s=bSvg(k);if(o.anim)s.classList.add('new'),s.style.animationDelay=(i*0.05)+'s';pile.append(s);}
    if(c[k]>m)pile.append(el('span',{text:'…'}));
    colEl.append(pile,el('i',{text:c[k]}),el('b',{text:k}));box.append(colEl);});
  return box;}
/* garis nombor: nl=numberLine({min,max,tick,label}); nl.hop(a,b,'+100','#21A35B'); nl.mark(v,'teks','#E8384F') */
function numberLine(o){o=Object.assign({min:0,max:10,tick:1,label:null,w:720,h:120,fmt:v=>fmt(v)},o);const lab=o.label||o.tick*((o.max-o.min)/o.tick>12?Math.ceil((o.max-o.min)/o.tick/10):1);
  const L=30,R=o.w-30,Y=o.h-42,X=v=>L+(v-o.min)/(o.max-o.min)*(R-L);
  const s=sv('svg',{class:'mk-nl',viewBox:`0 0 ${o.w} ${o.h}`,role:'img','aria-label':'Garis nombor'});
  s.append(sv('line',{class:'ax',x1:L-14,y1:Y,x2:R+14,y2:Y}),sv('path',{d:`M${L-20} ${Y} l9 -6 v12z M${R+20} ${Y} l-9 -6 v12z`,fill:'var(--paper-ink)'}));
  const nT=Math.round((o.max-o.min)/o.tick);
  for(let i=0;i<=nT;i++){const v=o.min+i*o.tick,x=X(v),big=Math.abs(((v-o.min)/lab)-Math.round((v-o.min)/lab))<1e-9;
    s.append(sv('line',{class:'tk',x1:x,y1:Y-(big?10:6),x2:x,y2:Y+(big?10:6)}));if(big)s.append(sv('text',{x,y:Y+30,'text-anchor':'middle','font-size':15,text:o.fmt(v)}));}
  const hops=sv('g');s.append(hops);
  s.X=X;s.clear=()=>hops.replaceChildren();
  s.mark=(v,t,c)=>{const g=sv('g');g.append(sv('circle',{cx:X(v),cy:Y,r:7,fill:c||'var(--pv-pt)'}));if(t)g.append(sv('text',{x:X(v),y:Y-16,'text-anchor':'middle','font-size':15,fill:c||'var(--pv-pt)',text:t}));hops.append(g);return g;};
  s.hop=(a,b,t,c,ms)=>{const x1=X(a),x2=X(b),hgt=Math.min(70,Math.max(18,Math.abs(x2-x1)*.45));const p=sv('path',{class:'hop',d:`M${x1} ${Y-3} Q${(x1+x2)/2} ${Y-hgt*2} ${x2} ${Y-3}`,stroke:c||'var(--op-add)'});
    hops.append(p);const len=p.getTotalLength?p.getTotalLength():200;p.style.strokeDasharray=len;p.style.strokeDashoffset=len;
    const tx=sv('text',{class:'hl',x:(x1+x2)/2,y:Y-hgt-6,'text-anchor':'middle',fill:c||'var(--op-add)',text:t||'',opacity:0});hops.append(tx);
    const head=sv('circle',{cx:x2,cy:Y,r:5,fill:c||'var(--op-add)',opacity:0});hops.append(head);
    return tween(ms||550,k=>{p.style.strokeDashoffset=len*(1-k);tx.setAttribute('opacity',k);if(k>=1)head.setAttribute('opacity',1);});};
  return s;}
/* objek: items(7,'🍎') ; kumpulan: groups(3,4,'🍎',{rem:2}) */
function items(n,icon,o){o=o||{};const b=el('div',{class:'mk-items'});for(let i=0;i<n;i++){const s=el('span',{text:icon||'🍎'});if(o.anim){s.classList.add('new');s.style.animationDelay=(i*(o.gap||0.04))+'s';}if(o.out&&i>=n-o.out)s.classList.add('out');b.append(s);}if(o.max)b.style.maxWidth=o.max+'em';return b;}
function groups(g,per,icon,o){o=o||{};const b=el('div',{class:'mk-groups'});
  for(let i=0;i<g;i++){const gr=el('div',{class:'mk-grp'});gr.append(items(per,icon,{anim:o.anim,gap:.03}),el('b',{text:o.lab?o.lab(i):String(per)}));if(o.anim)gr.classList.add('mk-pop'),gr.style.animationDelay=(i*0.08)+'s';b.append(gr);}
  if(o.rem){const r=el('div',{class:'mk-grp rem'});r.append(items(o.rem,icon,{anim:o.anim}),el('b',{text:'baki '+o.rem}));b.append(r);}
  return b;}

/* ---------------- BENTUK LAZIM (kira menegak, langkah demi langkah) ----------------
   lz=K.lazim({op:'+'|'-'|'*'|'/', a, b, dp:0|1|2, pre:'RM', head:true});  root.append(lz.el)
   lz.step() → true jika ada langkah baharu ; lz.all() ; lz.reset() ; lz.k, lz.n (bil. langkah) ; lz.text(k) teks langkah ;
   lz.result (nilai jawapan), lz.rem (baki bagi bahagi), lz.answerText ('80 baki 30') ; lz.onStep=(k,text)=>{}
   + dan − : dua nombor (gunakan dua kali untuk tiga nombor / tolak berturut-turut). × : sebarang nombor × 1 digit,
   10, 100, 1000 atau nombor lain (cara hasil darab separa). ÷ : bahagi panjang (pembahagi 1 digit, 10, 100, 1000…), dengan baki. */
function lazim(o){
  const op=o.op,dp=o.dp||0,S=Math.pow(10,dp);
  const A=Math.round(o.a*S),B=op==='*'||op==='/'?Math.round(o.b):Math.round(o.b*S);
  const cells=[],steps=[''],focus=[];let rows=0,ncols=0;
  const C=(r,c,t,cls,s,extra)=>{const x=Object.assign({r,c,t:String(t),cls:cls||'',s:s||0,ch:[]},extra||{});cells.push(x);rows=Math.max(rows,r+1);ncols=Math.max(ncols,c+1);return x;};
  const dig=n=>String(n).split('').map(Number);
  const placeName=p=>p<dp?(dp-p===1?'persepuluh':'perseratus'):(PV[p-dp]||PV[4]).n;
  const pvCls=p=>p<dp?'pt':(PV[p-dp]||PV[3]).k;
  let result=0,rem=0,answerText='';
  const lead=1;/* lajur 0 untuk tanda operasi */
  if(op==='+'||op==='-'){
    result=op==='+'?A+B:A-B;
    const W=Math.max(String(A).length,String(B).length,String(Math.abs(result)).length,dp+1);
    const ncol=lead+W+(dp?1:0);
    const colOf=p=>{const i=lead+(W-1-p);return dp&&p<dp?i+1:i;};/* p=0 ialah digit paling kanan */
    const ptCol=dp?lead+W-dp:-1;
    const head=o.head!==false&&!dp;const R0=head?1:0;/* baris 0: label nilai tempat */
    if(head)for(let p=0;p<W;p++)C(0,colOf(p),(PV[p]||PV[4]).n.replace('puluh ribu','p.ribu'),'hd pv-'+(PV[p]||PV[3]).k,0);
    const rC=R0,rA=R0+1,rB=R0+2,rR=R0+3;
    const da=dig(A).reverse(),db=dig(B).reverse();
    const pad=(arr,n)=>{while(arr.length<n)arr.push(0);return arr;};
    const nA=Math.max(String(A).length,dp+1),nB=Math.max(String(B).length,dp+1);pad(da,nA);pad(db,nB);
    const cA=[],cB=[];
    for(let p=0;p<nA;p++)cA[p]=C(rA,colOf(p),da[p],'pv-'+pvCls(p));
    for(let p=0;p<nB;p++)cB[p]=C(rB,colOf(p),db[p],'ul pv-'+pvCls(p));
    for(let c=0;c<ncol;c++){if(!cells.some(x=>x.r===rB&&x.c===c))C(rB,c,'','ul');}
    cells.find(x=>x.r===rB&&x.c===0).t=OPS[op].s;cells.find(x=>x.r===rB&&x.c===0).cls='ul op';cells.find(x=>x.r===rB&&x.c===0).oc='var(--op-'+OPS[op].c+')';
    if(dp){C(rA,ptCol,'.','');C(rB,ptCol,'.','ul');}
    const res=dig(Math.abs(result)).reverse();pad(res,Math.max(res.length,dp+1));
    if(op==='+'){let carry=0;
      for(let p=0;p<W;p++){const a=da[p]||0,b=db[p]||0;if(p>=Math.max(nA,nB)&&!carry)break;const s=a+b+carry,k=steps.length;
        let t=`<span class="k">${placeName(p)}</span>${a} + ${b}${carry?' + <b>'+carry+'</b> (kumpul semula)':''} = <b>${s}</b>.`;
        const last=p>=Math.max(nA,nB)-1;
        if(s>=10&&!last){t+=` Tulis <b>${s%10}</b>, kumpul semula <b>1</b> ke lajur ${placeName(p+1)}.`;C(rC,colOf(p+1),'1','sm',k);}
        else if(s>=10&&last){t+=` Tulis <b>${s}</b>.`;}
        else t+=` Tulis <b>${s}</b>.`;
        C(rR,colOf(p),s>=10&&last?s%10:s%10,'ans dl',k);if(s>=10&&last){C(rR,colOf(p+1),Math.floor(s/10),'ans dl',k);}
        if(dp&&p===dp-1)C(rR,ptCol,'.','dl ans',k);
        steps.push(t);focus.push([colOf(p)]);carry=s>=10?1:0;if(last&&!carry)break;if(last)break;}
    }else{/* tolak dengan pinjam */
      const top=da.slice();const shown={};
      for(let p=0;p<W;p++){if(p>=nA)break;const k=steps.length;let t='';const b=db[p]||0;
        if(top[p]<b){let j=p+1;while(top[j]===0)j++;
          const chain=[];top[j]-=1;chain.push(j);for(let m=j-1;m>p;m--){top[m]=9;chain.push(m);}top[p]+=10;
          t=`<span class="k">${placeName(p)}</span>${top[p]-10} kurang daripada ${b}. Pinjam <b>1 ${placeName(j)}</b>`+(j>p+1?` (lajur ${chain.slice(1).map(placeName).join(', ')} menjadi 9)`:'')+` → ${placeName(p)} menjadi <b>${top[p]}</b>. `;
          [j,...chain.slice(1),p].forEach(m=>{if(!shown[m]){cA[m].ch.push({s:k,cls:'x'});shown[m]=C(rC,colOf(m),top[m],'sm br',k);}else shown[m].ch.push({s:k,t:String(top[m])});});
        }else t=`<span class="k">${placeName(p)}</span>`;
        const d=top[p]-b;t+=`${top[p]} − ${b} = <b>${d}</b>. Tulis <b>${d}</b>.`;
        C(rR,colOf(p),d,'ans dl',k);if(dp&&p===dp-1)C(rR,ptCol,'.','dl ans',k);
        steps.push(t);focus.push([colOf(p)]);}
      /* buang sifar di hadapan jawapan (kecuali digit sebelum titik perpuluhan) */
      const rcells=cells.filter(x=>x.r===rR&&x.t!=='.').sort((x,y)=>x.c-y.c);
      for(const x of rcells){if(x.t==='0'&&x.c<colOf(dp)){x.t='';}else break;}
    }
    for(let c=0;c<ncol;c++)if(!cells.some(x=>x.r===rR&&x.c===c))C(rR,c,'','dl',1);
    answerText=(o.pre||'')+fmt(result/S,dp||null);
    steps.push(`Jawapan: ${o.pre||''}${fmt(A/S,dp||null)} ${OPS[op].s} ${o.pre||''}${fmt(B/S,dp||null)} = <b>${answerText}</b>`);focus.push([]);
    result=result/S;
  }else if(op==='*'){
    result=A*B;const W=Math.max(String(result).length,String(A).length,String(B).length+1,dp+1);
    const ncol=lead+W+(dp?1:0);const colOf=p=>{const i=lead+(W-1-p);return dp&&p<dp?i+1:i;};const ptCol=dp?lead+W-dp:-1;
    const head=o.head!==false&&!dp;const R0=head?1:0;
    if(head)for(let p=0;p<W;p++)C(0,colOf(p),(PV[p]||PV[4]).n.replace('puluh ribu','p.ribu'),'hd pv-'+(PV[p]||PV[3]).k,0);
    const rC=R0,rA=R0+1,rB=R0+2;const da=dig(A).reverse();while(da.length<dp+1)da.push(0);
    da.forEach((d,p)=>C(rA,colOf(p),d,'pv-'+pvCls(p)));if(dp)C(rA,ptCol,'.','');
    const db=dig(B).reverse();db.forEach((d,p)=>C(rB,colOf(p+dp),d,'ul'));
    for(let c=0;c<ncol;c++)if(!cells.some(x=>x.r===rB&&x.c===c))C(rB,c,c===0?OPS['*'].s:'',c===0?'ul op':'ul',0,c===0?{oc:'var(--op-mul)'}:null);
    const pow10=B>=10&&/^10+$/.test(String(B));
    if(B<10){const rR=R0+3;let carry=0;
      for(let p=0;p<da.length;p++){const d=da[p],s=d*B+carry,k=steps.length,last=p===da.length-1;
        let t=`<span class="k">${placeName(p)}</span>${d} × ${B} = ${d*B}${carry?' , tambah <b>'+carry+'</b> (kumpul semula) = '+s:''}.`;
        if(!last&&s>=10){t+=` Tulis <b>${s%10}</b>, kumpul semula <b>${Math.floor(s/10)}</b> ke lajur ${placeName(p+1)}.`;C(rC,colOf(p+1),Math.floor(s/10),'sm',k);C(rR,colOf(p),s%10,'ans dl',k);}
        else if(last){t+=` Tulis <b>${s}</b>.`;dig(s).reverse().forEach((x,i)=>C(rR,colOf(p+i),x,'ans dl',k));}
        else{t+=` Tulis <b>${s}</b>.`;C(rR,colOf(p),s,'ans dl',k);}
        if(dp&&p===dp-1)C(rR,ptCol,'.','dl ans',k);
        steps.push(t);focus.push([colOf(p)]);carry=last?0:Math.floor(s/10);}
      for(let c=0;c<ncol;c++)if(!cells.some(x=>x.r===rR&&x.c===c))C(rR,c,'','dl',1);
    }else if(pow10){const rR=R0+3,z=String(B).length-1,k=steps.length;
      steps.push(`Darab dengan <b>${fmt(B)}</b>: setiap digit beralih <b>${z} tempat</b> ke kiri. Tulis <b>${z} sifar</b> di sebelah kanan.`);focus.push(Array.from({length:z},(_,i)=>colOf(i)));
      for(let i=0;i<z;i++)C(rR,colOf(i),'0','ans dl',k);
      da.forEach((d,p)=>C(rR,colOf(p+z),d,'ans dl',k+1));if(dp)C(rR,ptCol,'.','ans dl',k+1);steps.push(`Salin digit ${fmt(A/S,dp||null)} ke lajur yang baharu.`);focus.push(da.map((_,p)=>colOf(p+z)));
      for(let c=0;c<ncol;c++)if(!cells.some(x=>x.r===rR&&x.c===c))C(rR,c,'','dl',1);
    }else{/* hasil darab separa */
      let r=R0+3;const parts=[];
      db.forEach((d,i)=>{if(!d)return;const part=A*d*Math.pow(10,i),k=steps.length;parts.push(part);
        dig(part).reverse().forEach((x,p)=>C(r,colOf(p),x,'ans',k));steps.push(`${fmt(A/S,dp||null)} × ${fmt(d*Math.pow(10,i))} = <b>${fmt(part/S,dp||null)}</b>`);focus.push([]);r++;});
      const k=steps.length;for(let c=0;c<ncol;c++){const x=cells.find(y=>y.r===r-1&&y.c===c);if(x)x.cls+=' ul';else C(r-1,c,c===0?'+':'',c===0?'ul op':'ul',k-1);}
      dig(result).reverse().forEach((x,p)=>C(r,colOf(p),x,'ans dl',k));for(let c=0;c<ncol;c++)if(!cells.some(y=>y.r===r&&y.c===c))C(r,c,'','dl',k);
      steps.push(`Tambah hasil darab separa: <b>${parts.map(p=>fmt(p/S,dp||null)).join(' + ')} = ${fmt(result/S,dp||null)}</b>`);focus.push([]);
    }
    answerText=(o.pre||'')+fmt(result/S,dp||null);result=result/S;
    steps.push(`Jawapan: ${o.pre||''}${fmt(A/S,dp||null)} × ${fmt(B)} = <b>${answerText}</b>`);focus.push([]);
  }else{/* bahagi panjang */
    const q=Math.floor(A/B);rem=A-q*B;result=q;
    const sB=String(B),Ad=dig(A),L=Math.max(Ad.length,dp+1);while(Ad.length<L)Ad.unshift(0);
    const off=sB.length+1;/* lajur pembahagi + kurungan */
    const colOfI=i=>{let c=off+i;if(dp&&i>=L-dp)c++;return c;};const ptCol=dp?off+L-dp:-1;
    sB.split('').forEach((d,i)=>C(1,i,d,'op',0,{oc:'var(--op-div)'}));
    cells[cells.length-1].cls+=' brk';
    Ad.forEach((d,i)=>C(1,colOfI(i),d,'ov'));if(dp)C(1,ptCol,'.','ov');
    let cur=0,started=false,r=2;const lastInt=L-1-dp,skipped=[];
    for(let i=0;i<L;i++){cur=cur*10+Ad[i];
      if(!started&&cur<B&&i<lastInt){skipped.push(cur);continue;}
      const first=!started;started=true;const qd=Math.floor(cur/B),prod=qd*B,rr=cur-prod;
      let k=steps.length;
      C(0,colOfI(i),qd,'ans',k);if(dp&&i===lastInt)C(0,ptCol,'.','ans',k);
      const pre=first&&skipped.length?`${skipped.map(x=>fmt(x)).join(' dan ')} lebih kecil daripada ${fmt(B)}, jadi ambil ${fmt(cur)}. `:'';
      steps.push(`<span class="k">Bahagi</span>${pre}${fmt(cur)} ÷ ${fmt(B)} = <b>${qd}</b>${prod!==cur?' (ada baki)':''}. Tulis <b>${qd}</b> di atas.`);focus.push([colOfI(i)]);
      k=steps.length;const pd=dig(prod),st=i-pd.length+1;
      pd.forEach((x,j)=>C(r,colOfI(st+j),x,'ul',k));C(r,colOfI(st)-1,'−','op',k,{oc:'var(--op-sub)'});
      const rd=String(rr).split('');
      const bring=i<L-1;
      if(!(bring&&rr===0))rd.forEach((x,j)=>C(r+1,colOfI(i-rd.length+1+j),x,bring?'':'ans',k));
      let t=`<span class="k">Darab &amp; tolak</span>${qd} × ${fmt(B)} = <b>${fmt(prod)}</b>, ${fmt(cur)} − ${fmt(prod)} = <b>${fmt(rr)}</b>.`;
      if(bring){C(r+1,colOfI(i+1),Ad[i+1],'new2',k);t+=` Turunkan <b>${Ad[i+1]}</b> → ${fmt(rr*10+Ad[i+1])}.`;}
      steps.push(t);focus.push([colOfI(i)]);cur=rr;r+=2;}
    if(!started){/* A < B */const k=steps.length;C(0,colOfI(L-1),0,'ans',k);steps.push(`${fmt(A)} lebih kecil daripada ${fmt(B)}. Hasil bahagi <b>0</b>, baki <b>${fmt(A)}</b>.`);focus.push([]);}
    for(let c=off;c<=colOfI(L-1);c++)if(!cells.some(x=>x.r===0&&x.c===c))C(0,c,'','',0);
    result=q/S;answerText=(o.pre||'')+fmt(q/S,dp||null)+(rem?' baki '+fmt(rem/S,dp||null):'');
    steps.push(`Jawapan: ${o.pre||''}${fmt(A/S,dp||null)} ÷ ${fmt(B)} = <b>${answerText}</b>`);focus.push([]);
  }
  /* ---- lukis ---- */
  const g=el('div',{class:'mk-lz',role:'img','aria-label':'Pengiraan bentuk lazim'});
  g.style.gridTemplateColumns=`repeat(${ncols},auto)`;g.style.gridTemplateRows=`repeat(${rows},minmax(1.55em,auto))`;
  const pvCols={};cells.forEach(x=>{const m=/pv-(\w+)/.exec(x.cls);if(m)pvCols[x.c]=m[1];});
  if(op!=='/')Object.keys(pvCols).forEach(c=>{const s=el('div',{class:'stripe pv-'+pvCols[c]});s.style.gridColumn=(+c+1);g.append(s);});
  const fb=el('div',{class:'focus'});fb.style.opacity=0;g.append(fb);
  cells.forEach(x=>{const d=el('div',{class:'c'});d.style.gridRow=x.r+1;d.style.gridColumn=x.c+1;if(x.oc)d.style.setProperty('--oc',x.oc);x.d=d;g.append(d);});
  let k=0;
  function paint(anim){cells.forEach(x=>{let t=x.t,cls=x.cls.replace('new2','');x.ch.forEach(c=>{if(c.s<=k){if(c.t!=null)t=c.t;if(c.cls)cls+=' '+c.cls;}});
      const vis=x.s<=k;x.d.className='c '+cls+(vis?'':' hid')+(anim&&vis&&x.s===k&&k>0&&t?' new':'');x.d.textContent=vis?t:(x.t?x.t:'');});
    const f=focus[k-1]||[];if(f.length&&k>0){const a=Math.min(...f),b=Math.max(...f);fb.style.gridColumn=(a+1)+'/'+(b+2);fb.style.opacity=1;}else fb.style.opacity=0;}
  const api={el:g,n:steps.length-1,get k(){return k;},result,rem,answerText,onStep:null,
    text:i=>steps[i==null?k:i]||'',
    step(){if(k>=steps.length-1)return false;k++;paint(true);api.onStep&&api.onStep(k,steps[k]);return true;},
    all(){k=steps.length-1;paint(false);api.onStep&&api.onStep(k,steps[k]);},
    reset(){k=0;paint(false);api.onStep&&api.onStep(0,'');},
    done:()=>k>=steps.length-1};
  paint(false);return api;
}
/* panel langkah yang dipadankan dengan lazim: K.stepsBox(lz) */
function stepsBox(lz,intro){const b=el('div',{class:'mk-steps','aria-live':'polite'});const upd=(k,t)=>{b.innerHTML=k?`<span class="k">${k}/${lz.n}</span>`+t:(intro||'Tekan <b>👣 Langkah</b> untuk melihat jalan kira satu demi satu.');};
  const prev=lz.onStep;lz.onStep=(k,t)=>{upd(k,t);prev&&prev(k,t);};upd(0);return b;}

/* ---------------- pengurus aktiviti (hanya dalam halaman kuiz; halaman slaid guna komponen sahaja) ---------------- */
const SC=window.__SCENES=window.__SCENES||{};
const actB={random:$('#rndBtn'),step:$('#stepBtn'),reset:$('#resetBtn'),challenge:$('#tryBtn')};
let cur=null,curKey=null;
function guard(fn){return(...a)=>{try{return fn(...a);}catch(e){console.error(e);}};}
function stepLabel(t){if(actB.step)actB.step.textContent=t||'👣 Langkah';}
function markTab(k){if(tabs&&tabs.value!==k)tabs.value=k;}
let K=null;
const api={show(key,opt){opt=opt||{};
  if(!SC[key]){root.replaceChildren(el('p',{class:'mk-note',text:'Aktiviti "'+key+'" belum tersedia.'}));return;}
  if(cur&&curKey===key){closeAsk();cur.setOpt&&cur.setOpt(opt);markTab(key);return;}
  if(cur&&cur.dispose)guard(cur.dispose)();
  cancel();closeAsk();root.replaceChildren();sceneCtl.replaceChildren();say('');root.scrollTop=0;
  curKey=key;cur=SC[key](opt,K)||{};
  Object.keys(actB).forEach(m=>{actB[m].disabled=typeof cur[m]!=='function';});
  stepLabel();
  cur.setOpt&&cur.setOpt(opt);markTab(key);
},current:()=>curKey};
if(root&&tabs){
  ORDER.forEach(k=>{const o=document.createElement('option');o.value=k;o.textContent='🧮 '+(SN[k]||k);tabs.appendChild(o);});
  /* dropdown aktiviti di header: pilih → buka makmal (tukar ke tab Makmal pada skrin sempit / hidupkan panel jika tertutup) */
  tabs.addEventListener('change',()=>{const k=tabs.value;api.show(k,{},true);
    const vt=document.querySelector('#viewTabs [data-view="makmal"]');if(vt&&vt.offsetParent)vt.click();
    if(window.__getLay&&window.__getLay()==='soalan'&&!(vt&&vt.offsetParent))window.__setLay('both');});
  window.SIM=api;
  actB.random.onclick=()=>{if(cur&&cur.random){cancel();closeAsk();guard(cur.random)();}};
  actB.step.onclick=()=>{if(cur&&cur.step)guard(cur.step)();};
  actB.reset.onclick=()=>{if(cur&&cur.reset){cancel();closeAsk();guard(cur.reset)();}};
  actB.challenge.onclick=()=>{if(cur&&cur.challenge)guard(cur.challenge)();};
}

K=window.__MK={root,stage,ctl:sceneCtl,reduce,
  clamp,rand,pick,shuffle,fmt,rm,words,PV,OPS,ICONS,PRAISE,
  el,sv,add,wait,tween,run,cancel,STOP,
  stepper,ops,seg,btn,toggle,range,lbl,
  say,star,celebrate,ask,closeAsk,same,
  card,row,col,eq,pvTable,blocks,numberLine,items,groups,lazim,stepsBox,stepLabel};
})();
/* ---------------- muat-skrin: kecilkan isi makmal (--fit) supaya semuanya kelihatan tanpa skrol ---------------- */
(function(){
  const root=document.getElementById('mk');if(!root||!document.getElementById('sceneSel'))return;
  const MIN=.5;let busy=false,raf=0;
  const over=()=>root.scrollHeight>root.clientHeight+2||root.scrollWidth>root.clientWidth+2;
  function fit(){if(busy||!root.clientHeight)return;busy=true;
    root.style.setProperty('--fit',1);
    if(over()){let lo=MIN,hi=1;for(let i=0;i<7;i++){const m=(lo+hi)/2;root.style.setProperty('--fit',m);if(over())hi=m;else lo=m;}
      root.style.setProperty('--fit',lo);}
    busy=false;}
  const later=()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;fit();});};
  new ResizeObserver(later).observe(root);
  new MutationObserver(()=>{if(!busy)later();}).observe(root,{childList:true,subtree:true});
  /* skrin penuh bagi panel makmal */
  const sim=document.getElementById('sim'),fb=document.getElementById('fsBtn');
  if(fb&&sim){if(!sim.requestFullscreen)fb.hidden=true;
    fb.onclick=()=>{document.fullscreenElement?document.exitFullscreen():sim.requestFullscreen().catch(()=>{});};
    document.addEventListener('fullscreenchange',()=>{const on=document.fullscreenElement===sim;fb.setAttribute('aria-pressed',on);fb.textContent=on?'✕ Keluar skrin penuh':'⛶ Skrin penuh';later();});}
})();
