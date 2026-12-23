/* ================= KUIZ: KEADAAN & DRAG-DROP (dipinjam daripada projek Sains) ================= */
(function(){
'use strict';
const $=s=>document.querySelector(s);
const SCENE_NAMES=window.SCENE_NAMES;
const KEY=window.__META.key;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function shuffled(arr,seed){const r=rng(seed),a=arr.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}

function fresh(){return {v:1,cur:0,place:{},locked:{},att:{},done:{},subs:0,fs:16,theme:'light',simW:54,simH:null,simOn:true,fSub:'all',fLv:'all',fTp:'all'};}
let S;
try{S=JSON.parse(localStorage.getItem(KEY)||'null');}catch(e){S=null;}
if(!S||S.v!==1)S=fresh();
if(!S.tm2){if(S.theme==='auto')S.theme='light';S.tm2=1;} /* lalai baharu: Cerah */
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}document.dispatchEvent(new Event('kuiz:progress'));}
function ensure(i){
  if(!S.place[i]){S.place[i]={};Object.keys(Q[i].c).forEach(id=>S.place[i][id]=-1);}
  if(!S.locked[i])S.locked[i]={};
}
function order(i){ // stable shuffled chip order, never identical to answer order
  let o=shuffled(Object.keys(Q[i].c),i*7919+31);
  if(o.join()===Object.keys(Q[i].c).join()) o=o.slice(1).concat(o[0]);
  return o;
}
const ORD=Q.map((q,i)=>order(i));

/* ---------- elements ---------- */
const zonesEl=$('#zones'),bank=$('#bank'),qcard=$('#qcard'),fb=$('#fb'),quiz=$('#quiz');
const scoreNum=$('#scoreNum'),scoreBar=$('#scoreBar');
const NQ=Q.length;scoreBar.style.gridTemplateColumns='repeat('+NQ+',1fr)';for(let i=0;i<NQ;i++)scoreBar.appendChild(document.createElement('i'));

/* ---------- navigator ---------- */
const navgrid=$('#navgrid');
window.__META.groups.forEach(([lab,st,cnt])=>{
  const gl=document.createElement('div');gl.className='gl';gl.textContent=lab;navgrid.appendChild(gl);
  const row=document.createElement('div');row.className='navrow';
  for(let i=st;i<st+cnt;i++){const b=document.createElement('button');b.className='nc'+(Q[i].lv==='K'?' k':'')+(Q[i].dso?' dso':'')+(Q[i].pg?' pg':'');b.textContent=i+1;b.dataset.i=i;
    b.setAttribute('aria-label','Soalan '+(i+1)+(Q[i].lv==='K'?', KBAT':', sederhana')+(Q[i].dso?', DSO':'')+(Q[i].pg?', pengayaan':''));if(Q[i].dso)b.title='Definisi secara operasi (DSO)';if(Q[i].pg)b.title='Pengayaan: melebihi DSKP Tahun 3';row.appendChild(b);}
  navgrid.appendChild(row);
});
navgrid.addEventListener('click',e=>{const b=e.target.closest('.nc');if(b)go(+b.dataset.i);});
function passes(i){return (S.fSub==='all'||Q[i].s===S.fSub)&&(S.fLv==='all'||Q[i].lv===S.fLv)&&(!S.fTp||S.fTp==='all'||Q[i].tp===S.fTp);}
function visibleList(){const l=[];for(let i=0;i<Q.length;i++)if(passes(i))l.push(i);return l;}
function status(i){ensure(i);if(S.done[i])return 'ok';return Object.keys(S.locked[i]).length?'part':'';}
function refreshNav(){
  navgrid.querySelectorAll('.nc').forEach(b=>{const i=+b.dataset.i;const st=status(i);
    b.classList.toggle('ok',st==='ok');b.classList.toggle('part',st==='part');b.classList.toggle('cur',i===S.cur);b.classList.toggle('dim',!passes(i));
    if(i===S.cur)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');});
  const n=Object.keys(S.done).filter(k=>S.done[k]).length;
  scoreNum.textContent=n+' / '+Q.length+' betul';
  const vt=$('#vtScore');if(vt)vt.textContent=n+'/'+Q.length;
  const g=window.__META.groups.find(([l,st,c])=>S.cur>=st&&S.cur<st+c);
  $('#qPos').innerHTML=`<b>Soalan ${S.cur+1}</b><small> / ${Q.length}${g?' · '+g[0]:''}</small>`;
  [...scoreBar.children].forEach((el,i)=>el.classList.toggle('ok',!!S.done[i]));
  const vl=visibleList(),p=vl.indexOf(S.cur);
  $('#prevBtn').disabled=p<=0&&vl.length>0&&vl[0]===S.cur;
  $('#nextBtn').disabled=p===vl.length-1&&vl.length>0;
}
function setupSeg(el,key){
  el.addEventListener('change',()=>{S[key]=el.value;syncSeg();
    if(!passes(S.cur)){const vl=visibleList();if(vl.length)go(vl[0]);}refreshNav();save();});
}
function syncSeg(){[['#fSub','fSub'],['#fLv','fLv'],['#fTp','fTp']].forEach(([s,k])=>{const el=$(s);
  if(![...el.options].some(o=>o.value===S[k]))S[k]='all';el.value=S[k];el.classList.toggle('on',S[k]!=='all');});}
setupSeg($('#fSub'),'fSub');setupSeg($('#fLv'),'fLv');setupSeg($('#fTp'),'fTp');syncSeg();

/* ---------- render question ---------- */
function mkChip(i,id){
  const b=document.createElement('button');b.type='button';b.className='chip';b.dataset.id=id;b.textContent=Q[i].c[id];
  if(S.locked[i][id]){b.classList.add('locked');b.setAttribute('aria-disabled','true');}
  return b;
}
function mkSlot(zi,cap,ph){const d=document.createElement('div');d.className='slot';d.dataset.z=zi;d.dataset.cap=cap;d.dataset.ph=ph||'Letak di sini';d.tabIndex=0;d.setAttribute('role','button');d.setAttribute('aria-label','Petak jawapan');return d;}
function render(){
  const i=S.cur,q=Q[i];ensure(i);clearSel();
  const tags=`<span class="qnum">Soalan ${i+1}</span><span class="tag">${q.k}</span><span class="tag ${q.lv==='K'?'kbat':''}">${q.lv==='K'?'KBAT':'Sederhana'}</span><span class="tag tp" title="Tahap Penguasaan (anggaran)">${q.tp}</span>${q.dso?'<span class="tag dso" title="Definisi secara operasi">DSO</span>':''}${q.pg?'<span class="tag pg" title="Soalan pengayaan: melebihi Standard Pembelajaran DSKP Tahun 3">Pengayaan</span>':''}${q.p?`<span class="tag spm">Gaya UASA ${q.p==="K1"?"Kertas 1":"Kertas 2"}</span>`:''}`;
  $('#qmeta').innerHTML=tags+`<button class="tosim" id="tosim" type="button">Simulasi: ${SCENE_NAMES[q.sc]}</button>`;
  $('#tosim').onclick=()=>{if(narrow())setView('makmal');else if(!S.simOn)toggleSim(true);window.SIM&&SIM.show(q.sc,q.so||{});};
  $('#qtext').textContent=q.q;
  const zw=$('#zwrap');zw.className='zones-wrap t-'+q.t;
  zonesEl.innerHTML='';
  if(q.t==='fill'){
    const p=document.createElement('p');p.className='fill';
    q.text.split(/(\{\d\})/).forEach(part=>{const m=part.match(/^\{(\d)\}$/);
      if(m){const zi=+m[1];p.appendChild(mkSlot(zi,q.zones[zi].cap,'   '));}else p.appendChild(document.createTextNode(part));});
    zonesEl.appendChild(p);
  }else if(q.t==='bucket'){
    q.zones.forEach((z,zi)=>{const d=document.createElement('div');d.className='bucket';const h=document.createElement('h3');h.textContent=z.l+'  ('+z.cap+')';d.appendChild(h);d.appendChild(mkSlot(zi,z.cap,'Letak '+z.cap+' jawapan di sini'));zonesEl.appendChild(d);});
  }else{
    q.zones.forEach((z,zi)=>{const r=document.createElement('div');r.className='row';const l=document.createElement('div');l.className='zl';
      l.innerHTML=(q.t==='seq'?`<span class="n">${zi+1}</span>`:'')+`<span></span>`;l.lastChild.textContent=z.l;r.appendChild(l);r.appendChild(mkSlot(zi,1));zonesEl.appendChild(r);});
  }
  bank.innerHTML='';
  ORD[i].forEach(id=>{const c=mkChip(i,id);const z=S.place[i][id];if(z>=0)slotEl(z).appendChild(c);else bank.appendChild(c);});
  updSlots();
  updRedo();
  if(S.done[i])showFb('ok','<b>Tepat!</b> '+q.ex);else if((S.att[i]||0)>=2)showFb('info','<b>Petunjuk:</b> '+q.h);else hideFb();
  refreshNav();
  window.SIM&&SIM.show(q.sc,q.so||{});
}
function slotEl(z){return zonesEl.querySelector('.slot[data-z="'+z+'"]');}
function updSlots(){
  zonesEl.querySelectorAll('.slot').forEach(s=>{const n=s.querySelectorAll('.chip').length;s.classList.toggle('full',n>=+s.dataset.cap);});
  const left=bank.querySelectorAll('.chip').length;$('#bankCount').textContent=left?left+' dalam bank':'';
}
function showFb(cls,html){fb.className='fb show '+cls;fb.innerHTML=html;}
function hideFb(){fb.className='fb';fb.innerHTML='';}

/* ---------- FLIP ---------- */
function snap(){const m=new Map();qcard.querySelectorAll('.chip').forEach(c=>m.set(c,c.getBoundingClientRect()));return m;}
function flip(before,skip){
  if(reduce)return;
  qcard.querySelectorAll('.chip').forEach(c=>{if(c===skip)return;const a=before.get(c);if(!a)return;const b=c.getBoundingClientRect();
    const dx=a.left-b.left,dy=a.top-b.top;if(Math.abs(dx)<1&&Math.abs(dy)<1)return;
    c.style.transition='none';c.style.transform=`translate(${dx}px,${dy}px)`;c.offsetWidth;
    c.style.transition='transform 320ms cubic-bezier(.2,.8,.2,1)';c.style.transform='';
    const end=()=>{c.style.transition='';c.removeEventListener('transitionend',end);};c.addEventListener('transitionend',end);});
}
function toBankDom(chip){
  const i=S.cur,idx=ORD[i].indexOf(chip.dataset.id);
  const after=[...bank.children].find(c=>ORD[i].indexOf(c.dataset.id)>idx);
  bank.insertBefore(chip,after||null);
}
/* move a chip; returns true if moved */
function moveChip(chip,dest,skipFlip){
  const i=S.cur,id=chip.dataset.id,src=chip.parentElement;
  if(!dest||dest===src)return false;
  const before=snap();
  if(dest.classList.contains('slot')){
    const cap=+dest.dataset.cap;const inside=[...dest.querySelectorAll('.chip')].filter(c=>c!==chip);
    let disp=null;
    if(inside.length>=cap){const free=inside.filter(c=>!c.classList.contains('locked'));if(!free.length)return false;disp=free[free.length-1];}
    dest.appendChild(chip);S.place[i][id]=+dest.dataset.z;
    if(disp){if(src.classList.contains('slot')){src.appendChild(disp);S.place[i][disp.dataset.id]=+src.dataset.z;}else{toBankDom(disp);S.place[i][disp.dataset.id]=-1;}}
    dest.classList.remove('dock');void dest.offsetWidth;dest.classList.add('dock');
  }else{toBankDom(chip);S.place[i][id]=-1;}
  updSlots();save();flip(before,skipFlip?chip:null);
  if(S.done[i]===undefined&&fb.classList.contains('part'))hideFb();
  return true;
}

/* ---------- selection (tap / keyboard) ---------- */
let sel=null;
function setSel(c){clearSel();sel=c;c.classList.add('sel');c.setAttribute('aria-pressed','true');document.body.classList.add('has-sel');}
function clearSel(){if(sel){sel.classList.remove('sel');sel.removeAttribute('aria-pressed');}sel=null;document.body.classList.remove('has-sel');}
let suppress=false;
qcard.addEventListener('click',e=>{
  if(suppress){suppress=false;return;}
  const chip=e.target.closest('.chip');
  if(chip){if(chip.classList.contains('locked'))return;
    if(sel===chip){clearSel();return;}
    if(sel&&chip.parentElement.classList.contains('slot')&&sel.parentElement!==chip.parentElement){const s=sel;clearSel();moveChip(s,chip.parentElement);return;}
    setSel(chip);return;}
  const tgt=e.target.closest('.slot,.bank');
  if(tgt&&sel){const s=sel;clearSel();moveChip(s,tgt);}
});
qcard.addEventListener('keydown',e=>{
  if((e.key==='Enter'||e.key===' ')&&e.target.classList.contains('slot')){e.preventDefault();if(sel){const s=sel;clearSel();moveChip(s,e.target);}}
  if(e.key==='Escape')clearSel();
});

/* ---------- pointer drag ---------- */
let D=null;
qcard.addEventListener('pointerdown',e=>{
  const chip=e.target.closest('.chip');if(!chip||chip.classList.contains('locked'))return;
  if(e.pointerType==='mouse'&&e.button!==0)return;
  D={chip,x0:e.clientX,y0:e.clientY,px:e.clientX,py:e.clientY,id:e.pointerId,started:false,tilt:0,vx:0,lastX:e.clientX,over:null};
  addEventListener('pointermove',onMove,{passive:false});addEventListener('pointerup',onUp);addEventListener('pointercancel',onUp);
});
function onMove(e){
  if(!D||e.pointerId!==D.id)return;
  if(!D.started){if(Math.hypot(e.clientX-D.x0,e.clientY-D.y0)<6)return;start();}
  e.preventDefault();D.px=e.clientX;D.py=e.clientY;
}
function start(){
  clearSel();const c=D.chip,r=c.getBoundingClientRect();
  const g=c.cloneNode(true);g.classList.add('ghost');g.classList.remove('sel');
  Object.assign(g.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'});
  document.body.appendChild(g);c.classList.add('placeholder');document.body.classList.add('dragging');
  D.g=g;D.r=r;D.ox=D.x0-r.left;D.oy=D.y0-r.top;D.started=true;requestAnimationFrame(tick);
}
function tick(){
  if(!D||!D.started)return;
  const dx=D.px-D.x0,dy=D.py-D.y0;
  D.vx=D.vx*0.8+(D.px-D.lastX)*0.2;D.lastX=D.px;
  const tilt=Math.max(-8,Math.min(8,D.vx*0.9));D.tilt+=(tilt-D.tilt)*0.25;
  D.g.style.transform=`translate3d(${dx}px,${dy}px,0) rotate(${D.tilt.toFixed(2)}deg) scale(1.04)`;
  const el=document.elementFromPoint(D.px,D.py);
  const t=el&&el.closest?el.closest('.slot,.bank'):null;
  if(t!==D.over){D.over&&D.over.classList.remove('hov');t&&t.classList.add('hov');D.over=t;}
  // auto-scroll quiz panel
  const qr=quiz.getBoundingClientRect(),br=bank.closest('.dock-bar').getBoundingClientRect();
  if(D.py<qr.top+56&&D.py>qr.top-40)quiz.scrollTop-=10;
  else if(D.py>br.top-56&&D.py<br.top+4)quiz.scrollTop+=10;
  requestAnimationFrame(tick);
}
function onUp(e){
  if(!D||e.pointerId!==D.id)return;
  removeEventListener('pointermove',onMove);removeEventListener('pointerup',onUp);removeEventListener('pointercancel',onUp);
  const d=D;D=null;
  if(!d.started)return; // click handler handles taps
  suppress=true;setTimeout(()=>suppress=false,0);
  d.over&&d.over.classList.remove('hov');document.body.classList.remove('dragging');
  let target=d.over;
  if(e.type==='pointercancel')target=null;
  if(target)moveChip(d.chip,target,true);
  land(d.g,d.chip,d.r);
}
function land(g,chip,r0){
  const r=chip.getBoundingClientRect();
  const done=()=>{g.remove();chip.classList.remove('placeholder');};
  if(reduce){done();return;}
  g.style.transition='transform 300ms cubic-bezier(.2,.9,.25,1.05), width 300ms ease, height 300ms ease, box-shadow 300ms';
  g.style.width=r.width+'px';g.style.height=r.height+'px';
  g.style.transform=`translate3d(${r.left-r0.left}px,${r.top-r0.top}px,0) rotate(0deg) scale(1)`;
  g.style.boxShadow='0 0 0 0 transparent';
  let fin=false;const f=()=>{if(fin)return;fin=true;done();};
  g.addEventListener('transitionend',ev=>{if(ev.propertyName==='transform')f();});setTimeout(f,420);
}

/* ---------- semak / hantar ---------- */
function evaluate(i){
  ensure(i);const q=Q[i],pl=S.place[i];let placed=0,nC=0;const wrong=[],newly=[];
  for(const id in pl){const z=pl[id];if(z<0)continue;placed++;
    if(q.zones[z].ok.includes(id)){nC++;if(!S.locked[i][id]){S.locked[i][id]=true;newly.push(id);}}else wrong.push(id);}
  wrong.forEach(id=>pl[id]=-1);
  const full=q.zones.every((z,zi)=>Object.keys(S.locked[i]).filter(id=>pl[id]===zi).length===z.cap);
  if(placed>0&&!S.done[i])S.att[i]=(S.att[i]||0)+1;
  if(full)S.done[i]=true;
  return {placed,nC,wrong,newly,full};
}
function applyDom(res){
  const chips=id=>qcard.querySelector('.chip[data-id="'+id+'"]');
  res.newly.forEach(id=>{const c=chips(id);if(c){c.classList.add('locked','lockin');c.setAttribute('aria-disabled','true');setTimeout(()=>c.classList.remove('lockin'),520);}});
  const ws=res.wrong.map(chips).filter(Boolean);
  ws.forEach(c=>c.classList.add('wrong'));
  setTimeout(()=>{const before=snap();ws.forEach(c=>{toBankDom(c);});updSlots();flip(before);setTimeout(()=>ws.forEach(c=>c.classList.remove('wrong')),330);},reduce?0:460);
}
function feedbackFor(i,res){
  const q=Q[i];
  if(S.done[i]){showFb('ok','<b>Tepat!</b> '+q.ex+(document.documentElement.classList.contains('murid')?'':'<br><span style="color:var(--muted)">Tekan Buat semula soalan untuk mencuba sekali lagi.</span>'));return;}
  if(!res.placed){showFb('info','Seret sekurang-kurangnya satu jawapan ke petak, kemudian tekan Semak.');return;}
  const empty=q.zones.reduce((a,z)=>a+z.cap,0)-Object.keys(S.locked[i]).length;
  let m=`<b>${res.nC} betul</b> dan dikunci. `;
  if(res.wrong.length)m+=`<b>${res.wrong.length} salah</b> dikembalikan ke bank, cuba lagi. `;
  m+=`Masih ${empty} petak perlu diisi.`;
  if((S.att[i]||0)>=2)m+=`<br><b>Petunjuk:</b> ${q.h}`;
  showFb('part',m);
}
$('#checkBtn').onclick=()=>{clearSel();const i=S.cur;const res=evaluate(i);save();applyDom(res);feedbackFor(i,res);refreshNav();updRedo();
  if(S.done[i]&&Object.keys(S.done).filter(k=>S.done[k]).length===Q.length)setTimeout(()=>showResults(true),700);};
function updRedo(){const i=S.cur;ensure(i);const has=Object.keys(S.locked[i]).length>0;$('#redoQ').hidden=!has;$('#checkBtn').disabled=!!S.done[i];
  $('#resetQ').hidden=!!S.done[i];}
function redoQ(i){S.place[i]=null;S.locked[i]=null;delete S.done[i];S.att[i]=0;ensure(i);}
$('#redoQ').onclick=()=>{const i=S.cur;const before=snap();
  qcard.querySelectorAll('.chip.locked').forEach(c=>{c.classList.remove('locked');c.removeAttribute('aria-disabled');});
  redoQ(i);qcard.querySelectorAll('.slot .chip').forEach(c=>toBankDom(c));updSlots();flip(before);save();hideFb();updRedo();refreshNav();
  showFb('info','Soalan ini telah dikosongkan. Cuba jawab semula.');};
$('#restartAll').onclick=()=>confirmRestart();
function confirmRestart(){const mb=$('#mbox');
  mb.innerHTML=`<h2 id="mTitle">Mula semula semua soalan?</h2><p style="color:var(--muted)">Semua ${Q.length} jawapan, termasuk yang betul, akan dikosongkan. Tetapan saiz teks, tema dan susun atur tidak berubah.</p>
  <div class="mact"><button class="btn" id="mNo">Batal</button><button class="btn primary" id="mYes">Mula semula</button></div>`;
  $('#modal').classList.add('show');$('#mNo').onclick=closeM;$('#mYes').onclick=restartAll;setTimeout(()=>$('#mNo').focus(),30);}
function restartAll(){const keep={fs:S.fs,theme:S.theme,simW:S.simW,simH:S.simH,simOn:S.simOn,lay:S.lay,fSub:S.fSub,fLv:S.fLv,fTp:S.fTp};S=Object.assign(fresh(),keep);save();closeM();go(0);}
$('#resetQ').onclick=()=>{clearSel();const i=S.cur;const before=snap();
  qcard.querySelectorAll('.slot .chip:not(.locked)').forEach(c=>{toBankDom(c);S.place[i][c.dataset.id]=-1;});updSlots();flip(before);save();hideFb();};
$('#submitBtn').onclick=()=>{
  clearSel();let curRes=null;
  for(let i=0;i<Q.length;i++){if(S.done[i])continue;const res=evaluate(i);if(i===S.cur)curRes=res;}
  S.subs++;save();
  if(curRes){applyDom(curRes);if(curRes.placed)feedbackFor(S.cur,curRes);}updRedo();
  refreshNav();setTimeout(()=>showResults(false),curRes&&curRes.wrong.length?520:0);
};
function showResults(allDone){
  const n=i=>!!S.done[i];const cnt=f=>Q.filter((q,i)=>f(q)&&n(i)).length,tot=f=>Q.filter(f).length;
  const got=cnt(()=>true);const miss=Q.map((q,i)=>i).filter(i=>!n(i));
  const mb=$('#mbox');
  mb.innerHTML=`<h2 id="mTitle">${got===Q.length?'Tahniah, semua betul!':'Keputusan penghantaran'}</h2>
  <p style="margin:0;color:var(--muted)">Penghantaran ke-${S.subs||1}. Jawapan betul kekal dikunci, jawapan salah telah dikembalikan ke bank.</p>
  <div class="mbig">${got}<small> / ${Q.length}</small></div>
  <div class="mgrid">
   ${(window.SUBS||[]).map(([v,l])=>`<div>${l}<b>${cnt(q=>q.s===v)} / ${tot(q=>q.s===v)}</b></div>`).join('')}
   <div>Gaya UASA<b>${cnt(q=>q.s==='UASA')} / ${tot(q=>q.s==='UASA')}</b></div>${['TP1','TP2','TP3','TP4','TP5','TP6'].filter(t=>tot(q=>q.tp===t)).map(t=>`<div>${t}<b>${cnt(q=>q.tp===t)} / ${tot(q=>q.tp===t)}</b></div>`).join('')}
   <div>Sederhana<b>${cnt(q=>q.lv==='S')} / ${tot(q=>q.lv==='S')}</b></div>
   <div>KBAT<b>${cnt(q=>q.lv==='K')} / ${tot(q=>q.lv==='K')}</b></div>${tot(q=>q.pg)?`<div>Pengayaan<b>${cnt(q=>q.pg)} / ${tot(q=>q.pg)}</b></div>`:''}
  </div>
  ${miss.length?`<div style="font-size:.9rem">Soalan yang perlu dibuat semula:</div><div class="mlist">${miss.map(i=>`<button data-go="${i}">${i+1}</button>`).join('')}</div>`:''}
  <div class="mact"><button class="btn" id="mRestart">Mula semula semua</button><button class="btn" id="mClose">Tutup</button>${miss.length?'<button class="btn primary" id="mFix">Buat semula yang salah</button>':''}</div>`;
  $('#modal').classList.add('show');
  mb.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{closeM();S.fSub='all';S.fLv='all';S.fTp='all';syncSeg();go(+b.dataset.go);});
  $('#mClose').onclick=closeM;
  if($('#mFix'))$('#mFix').onclick=()=>{closeM();S.fSub='all';S.fLv='all';S.fTp='all';syncSeg();go(miss[0]);};
  $('#mRestart').onclick=confirmRestart;
  setTimeout(()=>($('#mFix')||$('#mClose')).focus(),30);
}
function closeM(){$('#modal').classList.remove('show');}
$('#modal').addEventListener('click',e=>{if(e.target.id==='modal')closeM();});
addEventListener('keydown',e=>{if(e.key==='Escape')closeM();});

/* ---------- navigation ---------- */
function go(i){S.cur=Math.max(0,Math.min(Q.length-1,i));save();render();quiz.scrollTop=0;}
$('#prevBtn').onclick=()=>{const vl=visibleList(),p=vl.indexOf(S.cur);if(p>0)go(vl[p-1]);else if(p<0&&vl.length)go(vl[0]);};
$('#nextBtn').onclick=()=>{const vl=visibleList(),p=vl.indexOf(S.cur);if(p<vl.length-1)go(vl[p+1]);};

/* ---------- layout controls ---------- */
const work=$('#work'),splitter=$('#splitter');
const narrow=()=>matchMedia('(max-width: 1000px)').matches;
function applySplit(){work.style.setProperty('--sim-w',S.simW+'%');if(S.simH)work.style.setProperty('--sim-h',S.simH+'px');
  splitter.setAttribute('aria-orientation',narrow()?'horizontal':'vertical');}
let sp=false;
splitter.addEventListener('pointerdown',e=>{sp=true;splitter.setPointerCapture(e.pointerId);splitter.classList.add('on');document.body.classList.add('resizing');});
splitter.addEventListener('pointermove',e=>{if(!sp)return;const r=work.getBoundingClientRect();
  if(narrow())S.simH=Math.round(Math.max(110,Math.min(r.height-180,e.clientY-r.top)));else S.simW=Math.max(26,Math.min(74,(e.clientX-r.left)/r.width*100));applySplit();});
const spEnd=()=>{if(!sp)return;sp=false;splitter.classList.remove('on');document.body.classList.remove('resizing');save();};
splitter.addEventListener('pointerup',spEnd);splitter.addEventListener('pointercancel',spEnd);
splitter.addEventListener('keydown',e=>{const d={ArrowLeft:-3,ArrowUp:-3,ArrowRight:3,ArrowDown:3}[e.key];if(!d)return;e.preventDefault();
  if(narrow()){const r=work.getBoundingClientRect();S.simH=Math.max(110,Math.min(r.height-180,(S.simH||r.height*.38)+d*8));}else S.simW=Math.max(26,Math.min(74,S.simW+d));applySplit();save();});
splitter.addEventListener('dblclick',()=>toggleSim(false));
addEventListener('resize',applySplit);
/* susun atur skrin lebar: 'soalan' (soalan sahaja) · 'both' (kedua-dua) · 'makmal' (makmal sahaja) */
function setLay(l){S.lay=l;S.simOn=l!=='soalan';work.classList.toggle('sim-off',l==='soalan');work.classList.toggle('quiz-off',l==='makmal');
  document.querySelectorAll('#laySel [data-lay]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lay===l));
  requestAnimationFrame(()=>dispatchEvent(new Event('resize')));save();}
function toggleSim(on){on=on===undefined?S.lay==='soalan':on;if(on){if(S.lay==='soalan')setLay('both');}else setLay('soalan');}
window.__setLay=setLay;window.__getLay=()=>S.lay;
$('#laySel').addEventListener('click',e=>{const b=e.target.closest('[data-lay]');if(b)setLay(b.dataset.lay);});
function applyFs(){document.documentElement.style.setProperty('--fs',S.fs+'px');}
$('#fsDown').onclick=()=>{S.fs=Math.max(13,S.fs-1);applyFs();save();};
$('#fsUp').onclick=()=>{S.fs=Math.min(21,S.fs+1);applyFs();save();};
function applyTheme(){const r=document.documentElement;if(S.theme==='auto')r.removeAttribute('data-theme');else r.setAttribute('data-theme',S.theme);
  $('#themeBtn').textContent=({auto:'Auto',light:'Cerah',dark:'Gelap'})[S.theme];}
$('#themeBtn').onclick=()=>{S.theme=({auto:'light',light:'dark',dark:'auto'})[S.theme];applyTheme();save();};

applySplit();applyFs();applyTheme();setLay(S.lay||(S.simOn===false?'soalan':'both'));
new ResizeObserver(()=>quiz.classList.toggle('short',quiz.clientHeight<620)).observe(quiz);
/* ---------- paparan tab (skrin ≤1000px): Kuiz | Makmal ---------- */
function setView(v){S.view=v;work.dataset.view=v;
  document.querySelectorAll('#viewTabs [data-view]').forEach(b=>b.setAttribute('aria-selected',b.dataset.view===v));
  if(v==='makmal')requestAnimationFrame(()=>dispatchEvent(new Event('resize')));save();}
$('#viewTabs').addEventListener('click',e=>{const b=e.target.closest('[data-view]');if(b)setView(b.dataset.view);});
setView(S.view==='makmal'?'makmal':'kuiz');
/* ---------- senarai soalan & info (boleh dilipat) ---------- */
const navT=$('#navToggle'),infoB=$('#infoBtn'),pbd=$('#pbd');
function setNav(open){navgrid.classList.toggle('open',open);navT.setAttribute('aria-expanded',open);}
navT.onclick=()=>setNav(!navgrid.classList.contains('open'));
navgrid.addEventListener('click',e=>{if(e.target.closest('.nc')&&navgrid.classList.contains('open')&&narrow())setNav(false);});
infoB.onclick=()=>{pbd.hidden=!pbd.hidden;infoB.setAttribute('aria-expanded',!pbd.hidden);};
/* ---------- menu tetapan ---------- */
const more=$('#moreMenu');
document.addEventListener('click',e=>{if(more.open&&!more.contains(e.target))more.open=false;});
more.addEventListener('keydown',e=>{if(e.key==='Escape'){more.open=false;more.querySelector('summary').focus();}});
$('#restartAll').addEventListener('click',()=>{more.open=false;});
window.QUIZ={render,state:()=>S};
render();
})();
