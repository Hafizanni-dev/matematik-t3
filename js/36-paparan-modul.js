/* ================= PAPARAN MODUL MASTERI PBD =================
   Memaparkan halaman buku bagi unit yang dipilih (imej pdf/halaman/pNNN.jpg, dibina oleh _alat/bina-imej.ps1),
   jadi paparan berfungsi walaupun index.html dibuka terus (file://) tanpa Live Server atau internet.
   Butang "Jawapan" menunjuk/menyembunyi jawapan merah di atas ruang kosong (js/37-lapisan-jawapan.js + js/41–50-jawapan-*.js).
   Butang "Halaman J" menambah halaman Jawapan buku (J1–J8) bagi unit itu di hujung senarai dan melompat ke situ.
   Halaman buku n = halaman PDF n + 2 ; Jawapan J1–J8 = PDF 93–100. */
(function(){
const SRC='pdf/matematik-t3.pdf';
const IMG=p=>'pdf/halaman/p'+String(p).padStart(3,'0')+'.jpg';
const ZOOMS=[.6,.8,1,1.25,1.5,2];
const $=id=>document.getElementById(id);
const box=$('pdfv'),body=$('pdfBody'),chips=$('pdfChips'),pgOut=$('pdfPg');
const UNITS=window.__PBD||[];
let cur=null,zi=2,figs=[],idx=0,lastFocus=null,withAns=false;
const chipLab=b=>b.ch==='UP'?'Ujian Progresif':b.ch==='J'?'Jawapan':'Unit '+b.ch;
const pgLab=p=>p>=93?'Jawapan J'+(p-92):'Halaman buku '+(p-2);

function renderChips(){chips.innerHTML=UNITS.map(b=>`<button type="button" class="tbtn" data-ch="${b.ch}" aria-pressed="${b===cur}" title="${b.title} · halaman ${b.pages.hlm}">${chipLab(b)}</button>`).join('');}
function pageW(){return Math.round(Math.min(body.clientWidth-32,860)*ZOOMS[zi]);}
function setPg(){const n=figs.length;pgOut.textContent=n?`${idx+1} / ${n}`:'–';
  $('pdfPrev').disabled=!n||idx<=0;$('pdfNext').disabled=!n||idx>=n-1;$('pdfOut').disabled=!n||zi<=0;$('pdfIn').disabled=!n||zi>=ZOOMS.length-1;
  const jb=$('pdfJ');jb.hidden=!cur||!cur.pages.jaw;jb.setAttribute('aria-pressed',withAns);}
function list(b){if(b.pages.list)return b.pages.list.slice();const [a,z]=b.pages.pdf;const l=Array.from({length:z-a+1},(_,i)=>a+i);
  if(withAns&&b.pages.jaw){for(let p=b.pages.jaw[0];p<=b.pages.jaw[1];p++)l.push(p);}return l;}
function show(ch,jumpAns){
  const b=UNITS.find(x=>String(x.ch)===String(ch));cur=b;renderChips();figs=[];idx=0;body.scrollTop=0;
  if(!b){body.innerHTML='<p class="pdfv-msg">Pilih unit di atas.</p>';setPg();return;}
  $('pdfTitle').innerHTML=typeof b.ch==='number'?`Unit ${b.ch}: ${b.title}<small>Modul Masteri PBD Matematik Tahun 3 · halaman ${b.pages.hlm}${withAns&&b.pages.jaw?' + Jawapan':''}</small>`:`${b.title}<small>Modul Masteri PBD Matematik Tahun 3 · halaman ${b.pages.hlm}</small>`;
  const l=list(b);$('pdfTab').hidden=false;$('pdfTab').href=SRC+'#page='+l[0];
  build(b,l);
  if(jumpAns&&b.pages.jaw){const k=l.indexOf(b.pages.jaw[0]);if(k>=0)setTimeout(()=>{idx=k;figs[k]&&figs[k].scrollIntoView({block:'start'});setPg();},60);}
}
function build(b,l){
  body.innerHTML='';const w=pageW(),n=l.length;
  l.forEach((p,k)=>{
    const f=document.createElement('figure');f.className='pdfv-page';f.dataset.p=p;f.style.width=w+'px';
    f.innerHTML=`<div class="sheet" style="--pw:${w}px"><img alt="Modul Masteri PBD Matematik Tahun 3, ${pgLab(p)}" decoding="async"${k>1?' loading="lazy"':''}><div class="ans"></div></div><figcaption>${pgLab(p)} · ${k+1} daripada ${n} · PDF ${p}</figcaption>`;
    const img=f.querySelector('img');
    img.onload=()=>f.firstElementChild.style.setProperty('--ar',img.naturalWidth/img.naturalHeight);
    img.onerror=()=>{if(cur===b&&figs.length)fallback(l[0]);};
    img.src=IMG(p);
    window.PBDJawapan&&PBDJawapan.lukis(f.querySelector('.ans'),p);
    body.appendChild(f);
  });
  figs=[...body.children];setPg();
}
function fallback(a){figs=[];
  body.innerHTML=`<p class="pdfv-note">Imej halaman tiada dalam folder <b>pdf/halaman</b> (jalankan <b>_alat/bina-imej.ps1</b>). Modul dibuka pada PDF halaman ${a}.</p><iframe src="${SRC}#page=${a}" title="Modul"></iframe>`;setPg();}
function relayout(){if(!figs.length)return;const keep=figs[idx],w=pageW();
  figs.forEach(f=>{f.style.width=w+'px';f.firstElementChild.style.setProperty('--pw',w+'px');});keep&&keep.scrollIntoView({block:'start'});setPg();}
function track(){if(!figs.length)return;const y=body.scrollTop+body.clientHeight*.3;let i=0;
  while(i<figs.length-1&&figs[i].offsetTop+figs[i].offsetHeight<y)i++;if(i!==idx){idx=i;setPg();}}
function go(d){const f=figs[idx+d];if(f){idx+=d;f.scrollIntoView({block:'start',behavior:'smooth'});setPg();}}
function open(ch){lastFocus=document.activeElement;box.hidden=false;if(!cur||String(cur.ch)!==String(ch)||!figs.length)show(ch);$('pdfClose').focus();}
function close(){box.hidden=true;lastFocus&&lastFocus.focus&&lastFocus.focus();}

$('pdfBtn').onclick=()=>open(window.__META.ch);
const key=v=>/^\d+$/.test(v)?+v:v;
document.addEventListener('click',e=>{const t=e.target.closest('[data-open-pdf]');if(t)open(key(t.dataset.openPdf));});
chips.onclick=e=>{const t=e.target.closest('button[data-ch]');if(t)show(key(t.dataset.ch));};
$('pdfPrev').onclick=()=>go(-1);
$('pdfNext').onclick=()=>go(1);
$('pdfOut').onclick=()=>{if(zi>0){zi--;relayout();}};
$('pdfIn').onclick=()=>{if(zi<ZOOMS.length-1){zi++;relayout();}};
$('pdfClose').onclick=close;
$('pdfJ').onclick=()=>{withAns=!withAns;if(cur)show(cur.ch,withAns);};
/* Mod jawapan: 'off' (sembunyi) · 'all' (semua ditunjuk) · 'one' (satu-satu: hover soalan + klik, untuk mengajar) */
const LSA='dragdrop-mt3-pbd-jawapan',MODES={0:'off',1:'all',2:'one'};
let mode='all';
const layers=()=>[...body.querySelectorAll('.ans')];
function setMode(m){mode=m;box.classList.toggle('show-ans',m==='all');box.classList.toggle('one-ans',m==='one');
  $('pdfAns').setAttribute('aria-pressed',m==='all');$('pdfOne').setAttribute('aria-pressed',m==='one');
  if(m==='one'&&window.PBDJawapan)layers().forEach(l=>PBDJawapan.sembunyi(l));
  try{localStorage.setItem(LSA,{off:'0',all:'1',one:'2'}[m]);}catch(e){}}
try{setMode(MODES[localStorage.getItem(LSA)]||'all');}catch(e){setMode('all');} /* lalai: semua jawapan ditunjuk */
$('pdfAns').onclick=()=>setMode(mode==='all'?'off':'all');
$('pdfOne').onclick=()=>setMode(mode==='one'?'off':'one');
/* ▶ Seterusnya: jawapan tersembunyi pertama pada halaman semasa, kemudian halaman berikutnya */
function nextAns(){if(mode!=='one'||!window.PBDJawapan)return;
  for(let k=Math.max(0,idx);k<figs.length;k++){const l=figs[k].querySelector('.ans');const h=l&&PBDJawapan.seterusnya(l);
    if(h){if(k!==idx){idx=k;setPg();}h.scrollIntoView({block:'nearest',behavior:'smooth'});return;}}
  pgOut.textContent='Semua jawapan ditunjuk';}
$('pdfStep').onclick=nextAns;
$('pdfHide').onclick=()=>layers().forEach(l=>PBDJawapan.sembunyi(l));
let raf=0;body.addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;track();});},{passive:true});
addEventListener('resize',()=>{if(!box.hidden)relayout();});
box.addEventListener('keydown',e=>{
  if(e.key==='Escape'){e.stopPropagation();close();}
  else if(mode==='one'&&(e.key==='j'||e.key==='J')&&e.target.tagName!=='INPUT'){e.preventDefault();nextAns();}
  else if(e.target.tagName!=='INPUT'&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){e.preventDefault();go(e.key==='ArrowRight'?1:-1);}
});
})();
