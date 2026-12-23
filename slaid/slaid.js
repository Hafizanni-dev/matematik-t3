/* ================= ENJIN SLAID MATEMATIK TAHUN 3 =================
   Dikongsi oleh slaid/unitN.html. Memerlukan ../js/21-teras-makmal.js (window.__MK) sebelum fail ini.
   Navigasi: ← / → (atau leret), Home/End, F = skrin penuh. Butang "Langkah" / kekunci → mendedahkan
   langkah dalam slaid semasa dahulu (jalan kira lazim, item .lk) sebelum pergi ke slaid seterusnya.
   Widget (ditulis dalam HTML slaid, dilukis oleh fail ini):
     <div data-lazim="+" data-a="2487" data-b="3643" [data-dp="2" data-pre="RM" data-head="0" data-teks="0" data-kecil="1"]></div>
         bentuk lazim langkah demi langkah (+ - * /), panel teks langkah di bawah (data-teks="0" untuk sembunyi)
     <div data-blok="2356"></div>                       blok asas sepuluh
     <div data-pv="4826" [data-nilai="0"]></div>          jadual nilai tempat
     <div data-garis='{"min":0,"max":100,"tick":10,"label":10,"hops":[[20,50,"+30"]],"marks":[[20,"20"]]}'></div>
                                                         garis nombor; lompatan dimainkan apabila slaid dibuka
     <div data-sempoa="+" data-a="243" data-b="521"></div>  kira dengan sempoa langkah demi langkah (perlu ../js/31-sempoa.js)
     <div data-sempoa-n="2487" data-tiang="4" [data-digit="0"]></div>  sempoa pegun menunjukkan satu nombor
     <div data-kumpulan="3,4,🍎,1"></div>                3 kumpulan × 4 objek, baki 1
     <div data-objek="7,🍎"></div>                       7 objek
     <span data-perkataan="4826"></span>                 nombor dalam perkataan
     class="lk" pada mana-mana elemen: muncul satu demi satu
     <div class="qz"><details><summary>Soalan</summary><p>Jawapan</p></details></div>  kuiz klik untuk jawapan */
(function(){
const K=window.__MK;
const slides=[...document.querySelectorAll('.slide')],deck=document.getElementById('deck'),stage=document.getElementById('stage');
const pos=document.getElementById('pos'),ttl=document.getElementById('ttl'),prog=document.getElementById('prog'),stp=document.getElementById('step');
slides.forEach((s,i)=>s.dataset.n=(i+1)+' / '+slides.length);
/* ---- lukis widget ---- */
const Q=slides.map(()=>[]);/* barisan langkah setiap slaid */
slides.forEach((s,si)=>{
  if(!K){return;}
  s.querySelectorAll('[data-blok]').forEach(e=>e.replaceChildren(K.blocks(+e.dataset.blok,{max:20})));
  s.querySelectorAll('[data-pv]').forEach(e=>e.replaceChildren(K.pvTable(+e.dataset.pv,{nilai:e.dataset.nilai!=='0'})));
  s.querySelectorAll('[data-perkataan]').forEach(e=>e.textContent=K.words(+e.dataset.perkataan));
  s.querySelectorAll('[data-objek]').forEach(e=>{const [n,ic]=e.dataset.objek.split(',');e.replaceChildren(K.items(+n,ic||'🍎'));});
  s.querySelectorAll('[data-kumpulan]').forEach(e=>{const [g,p,ic,r]=e.dataset.kumpulan.split(',');e.replaceChildren(K.groups(+g,+p,ic||'🍎',{rem:+r||0}));});
  s.querySelectorAll('[data-garis]').forEach(e=>{let o={};try{o=JSON.parse(e.dataset.garis);}catch(x){console.error('data-garis',x);}
    const nl=K.numberLine(o);e.replaceChildren(nl);e._play=()=>{nl.clear();(o.marks||[]).forEach(m=>nl.mark(m[0],m[1],m[2]));
      K.run(async()=>{for(const h of (o.hops||[])){await nl.hop(h[0],h[1],h[2],h[3]);await K.wait(150);}});};});
  const Z=window.__SEMPOA;if(Z)s.querySelectorAll('[data-sempoa-n]').forEach(e=>{const n=+e.dataset.tiang||4,z=Z.lukis({n,kosong:e.dataset.digit==='0'?()=>true:null});z.set(String(+e.dataset.sempoaN).split('').reverse().map(Number));e.replaceChildren(z.el);});
  s.querySelectorAll('[data-lazim],[data-sempoa],.lk').forEach(e=>{
    if(e.classList.contains('lk')){Q[si].push({kind:'lk',e});return;}
    const d=e.dataset,lz=d.sempoa?Z.kira({op:d.sempoa,a:+d.a,b:+d.b}):K.lazim({op:d.lazim,a:+d.a,b:+d.b,dp:+d.dp||0,pre:d.pre||'',head:d.head!=='0'});
    if(d.kecil)lz.el.classList.add('sm');
    const wrap=document.createElement('div');wrap.className='kira';wrap.append(lz.el);
    if(d.teks!=='0'){const sb=K.stepsBox(lz,'Tekan <b>→</b> atau <b>Langkah</b> untuk jalan kira.');wrap.append(sb);}
    e.replaceChildren(wrap);for(let i=0;i<lz.n;i++)Q[si].push({kind:'lz',lz});});
});
const done=slides.map(()=>0);
function pending(i){return Q[i].length-done[i];}
function reveal(){const i=cur,it=Q[i][done[i]];if(!it)return false;done[i]++;if(it.kind==='lk')it.e.classList.add('on');else it.lz.step();paintStep();return true;}
function resetSlide(i){done[i]=0;Q[i].forEach(it=>{if(it.kind==='lk')it.e.classList.remove('on');else it.lz.reset();});}
function paintStep(){const p=pending(cur);if(stp){stp.disabled=!p;stp.textContent=p?'👣 Langkah ('+p+')':'👣 Langkah';}
  let h=slides[cur].querySelector('.hint');if(p&&!h){h=document.createElement('p');h.className='hint';slides[cur].append(h);}if(h)h.innerHTML=p?'Tekan <b>→</b> untuk langkah seterusnya':'';}
/* ---- navigasi ---- */
let cur=0;try{cur=Math.max(0,Math.min(slides.length-1,(+location.hash.slice(1)||1)-1));}catch(e){}
function show(i){const prev=cur;cur=Math.max(0,Math.min(slides.length-1,i));
  if(cur!==prev||!slides[cur].classList.contains('on')){resetSlide(cur);slides[cur].querySelectorAll('[data-garis]').forEach(e=>e._play&&setTimeout(e._play,350));}
  slides.forEach((s,j)=>{s.classList.toggle('on',j===cur);s.setAttribute('aria-hidden',j!==cur);});
  pos.textContent=(cur+1)+' / '+slides.length;ttl.textContent=slides[cur].dataset.title||'';prog.style.width=((cur+1)/slides.length*100)+'%';
  history.replaceState(null,'','#'+(cur+1));paintStep();
  /* Makmal langsung: muat iframe hanya apabila slaidnya dibuka */
  slides[cur].querySelectorAll('iframe[data-src]').forEach(f=>{f.addEventListener('load',()=>{try{f.contentWindow.postMessage({tema:document.documentElement.getAttribute('data-theme')||'auto'},'*');}catch(e){}});f.src=f.dataset.src;f.removeAttribute('data-src');});}
function next(){if(!reveal())show(cur+1);}
function fit(){const r=stage.getBoundingClientRect(),k=Math.min(r.width/1320,r.height/760);deck.style.transform='scale('+k+')';}
addEventListener('resize',fit);fit();slides[cur].classList.remove('on');show(cur);
document.getElementById('prev').onclick=()=>show(cur-1);document.getElementById('next').onclick=()=>show(cur+1);
if(stp)stp.onclick=()=>reveal();
function onKey(k,e){if(['ArrowRight','PageDown',' '].includes(k)){e&&e.preventDefault();next();}else if(['ArrowLeft','PageUp'].includes(k)){e&&e.preventDefault();show(cur-1);}
  else if(k==='Home')show(0);else if(k==='End')show(slides.length-1);else if(k==='f'||k==='F')toggleFs();}
addEventListener('keydown',e=>{if(e.target.closest&&e.target.closest('summary,input,button'))return;onKey(e.key,e);});
/* tema slaid → Makmal langsung (iframe), walau bagaimana pun tema ditukar */
new MutationObserver(()=>{const v=document.documentElement.getAttribute('data-theme')||'auto';document.querySelectorAll('iframe.mkl').forEach(f=>{try{f.contentWindow&&f.contentWindow.postMessage({tema:v},'*');}catch(e){}});}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
/* kekunci daripada Makmal langsung (iframe) */
addEventListener('message',e=>{const d=e.data||{};if(d.slaidKey&&[...document.querySelectorAll('iframe')].some(f=>f.contentWindow===e.source))onKey(d.slaidKey);});
let x0=null;stage.addEventListener('pointerdown',e=>{x0=e.clientX;});stage.addEventListener('pointerup',e=>{if(x0==null)return;const dx=e.clientX-x0;x0=null;if(Math.abs(dx)>60)dx<0?next():show(cur-1);});
function toggleFs(){if(!document.fullscreenElement)document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen().catch(()=>{});else document.exitFullscreen();}
document.getElementById('fs').onclick=toggleFs;
document.getElementById('print').onclick=()=>{slides.forEach((s,i)=>{Q[i].forEach(it=>{if(it.kind==='lk')it.e.classList.add('on');else it.lz.all();});});setTimeout(()=>print(),100);};
const th=document.getElementById('theme');let t='light';try{t=localStorage.getItem('slaid-mt3-tema')||'light';}catch(e){}
function applyT(){if(t==='auto')document.documentElement.removeAttribute('data-theme');else document.documentElement.setAttribute('data-theme',t);th.textContent='Tema: '+({auto:'Auto',light:'Cerah',dark:'Gelap'})[t];document.querySelectorAll('iframe.mkl').forEach(f=>{try{f.contentWindow&&f.contentWindow.postMessage({tema:document.documentElement.getAttribute('data-theme')||'auto'},'*');}catch(e){}});}
th.onclick=()=>{t=({auto:'light',light:'dark',dark:'auto'})[t];try{localStorage.setItem('slaid-mt3-tema',t);}catch(e){}applyT();};applyT();
})();
