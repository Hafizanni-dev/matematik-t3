/* ================= PEMUAT UNIT + INFO MODUL (Matematik Tahun 3) =================
   Setiap fail data soalan mendaftar window.__CH[n] = function(){ return {Q, SUBS, SCENE_NAMES}; }.
   Kumpulan navigator dikira secara automatik daripada medan s setiap soalan (mengikut urutan).
   pages.pdf = julat halaman PDF unit itu, pages.hlm = halaman buku, pages.jaw = halaman Jawapan (PDF) yang memuatkan unit itu.
   Halaman buku n = halaman PDF n + 2. */
(function(){
const META={
 1:{title:'Nombor hingga 10 000',bidang:'Nombor dan Operasi',pages:{pdf:[3,14],hlm:'1–12',jaw:[93,93]}},
 2:{title:'Tambah, Tolak, Darab dan Bahagi',bidang:'Nombor dan Operasi',pages:{pdf:[15,32],hlm:'13–30',jaw:[94,95]}},
 3:{title:'Pecahan, Perpuluhan dan Peratus',bidang:'Nombor dan Operasi',pages:{pdf:[35,44],hlm:'33–42',jaw:[95,96]}},
 4:{title:'Wang',bidang:'Nombor dan Operasi',pages:{pdf:[45,52],hlm:'43–50',jaw:[96,97]}},
 5:{title:'Masa dan Waktu',bidang:'Sukatan dan Geometri',pages:{pdf:[56,63],hlm:'54–61',jaw:[97,98]}},
 6:{title:'Panjang, Jisim dan Isi Padu Cecair',bidang:'Sukatan dan Geometri',pages:{pdf:[64,71],hlm:'62–69',jaw:[98,99]}},
 7:{title:'Bentuk',bidang:'Sukatan dan Geometri',pages:{pdf:[74,78],hlm:'72–76',jaw:[99,99]}},
 8:{title:'Kedudukan',bidang:'Perkaitan dan Algebra',pages:{pdf:[79,82],hlm:'77–80',jaw:[99,100]}},
 9:{title:'Data',bidang:'Statistik dan Kebarangkalian',pages:{pdf:[83,89],hlm:'81–87',jaw:[100,100]}}
};
/* Ujian Progresif 1–4 dan Jawapan: dipaparkan sebagai pilihan tambahan dalam paparan modul sahaja. */
const EXTRA=[
 {ch:'UP',title:'Ujian Progresif 1–4',pages:{list:[33,34,53,54,55,72,73,90,91,92],hlm:'31–32, 51–53, 70–71, 88–90'}},
 {ch:'J',title:'Jawapan',pages:{list:[93,94,95,96,97,98,99,100],hlm:'J1–J8'}}
];
const LS='dragdrop-mt3-unit';
const avail=Object.keys(META).map(Number).filter(k=>window.__CH&&window.__CH[k]);
let ch=+((location.hash.match(/unit(\d+)/)||[])[1]||0);
if(!avail.includes(ch)){try{ch=+localStorage.getItem(LS)||1;}catch(e){ch=1;}}
if(!avail.includes(ch))ch=avail[0]||1;
try{localStorage.setItem(LS,ch);}catch(e){}
const M=META[ch],R=window.__CH[ch]();
window.Q=(window.__LIVE_SUB&&window.__LIVE_SUB!=='all')?R.Q.filter(q=>q.s===window.__LIVE_SUB):R.Q;window.SCENE_NAMES=R.SCENE_NAMES;window.SUBS=R.SUBS;window.ORDER=R.ORDER||Object.keys(R.SCENE_NAMES);
/* kumpulan navigator: [label, mula, bilangan] */
const lab=s=>s==='UASA'?'Gaya UASA':((window.SUBS.find(x=>x[0]===s)||[s,s])[1]);
const groups=[];Q.forEach((q,i)=>{const g=groups[groups.length-1];if(g&&g.s===q.s)g.n++;else groups.push({s:q.s,st:i,n:1});});
window.__META={key:(window.__KEYPFX||LS)+ch+'-v1',groups:groups.map(g=>[lab(g.s),g.st,g.n]),ch};
window.__PBD=Object.keys(META).map(k=>({ch:+k,title:META[k].title,pages:META[k].pages})).concat(EXTRA);
document.title='Drag & Drop – Matematik Tahun 3 Unit '+ch+' '+M.title;
/* Tahap Penguasaan: guna q.tp jika diberi (ikut label buku), jika tidak anggaran berdasarkan jenis tugasan */
Q.forEach(q=>{if(q.tp)return;const s=(q.q+' '+(q.text||'')).toLowerCase();let tp;
  if(/reka|cipta|bina soalan/.test(s))tp=6;
  else if(q.lv==='K'&&/selesai|masalah|cerita/.test(s))tp=5;
  else if(q.lv==='K')tp=4;
  else if(/selesai|masalah/.test(s))tp=4;
  else if(q.t==='seq'||/kira|hitung|berapakah|hasil/.test(s))tp=3;
  else if(q.t==='fill')tp=2;
  else tp=1;
  q.tp='TP'+tp;});
const sel=document.getElementById('chSel');
const ONE=window.__SATU_UNIT; /* versi satu unit (unit/drag-drop-unitN.html) */
Object.keys(META).forEach(k=>{const o=document.createElement('option');o.value=k;o.textContent='Unit '+k+': '+META[k].title;if(+k===ch)o.selected=true;if(!ONE&&!avail.includes(+k)){o.disabled=true;o.textContent+=' (belum tersedia)';}sel.appendChild(o);});
sel.onchange=()=>{try{localStorage.setItem(LS,sel.value);}catch(e){}if(ONE){location.href='drag-drop-unit'+sel.value+'.html';return;}location.hash='unit'+sel.value;location.reload();};
const sl=document.getElementById('slaidBtn');if(sl){sl.href=(ONE?'../slaid/':'slaid/')+'index.html#unit'+ch;sl.title='Buka slaid pengajaran Unit '+ch;}
const fs=document.getElementById('fSub');fs.innerHTML='<option value="all">Semua subtopik</option>'+window.SUBS.map(([v,l])=>`<option value="${v}">${l}</option>`).join('')+'<option value="UASA">Gaya UASA</option>';
const cnt={};Q.forEach(q=>cnt[q.tp]=(cnt[q.tp]||0)+1);
const TPD=[['TP1','Mengetahui perkara asas'],['TP2','Menunjukkan kefahaman'],['TP3','Mengaplikasikan kefahaman untuk melaksanakan tugasan mudah'],['TP4','Mengaplikasikan pengetahuan dan kemahiran dalam situasi rutin yang mudah'],['TP5','Menyelesaikan masalah dalam situasi rutin yang kompleks'],['TP6','Menyelesaikan masalah bukan rutin secara kreatif']];
document.getElementById('pbdBody').innerHTML=
 `<p><b>Rujukan:</b> <i>Modul Masteri PBD Matematik Tahun 3</i> (KSSR Semakan, Pelangi), Unit ${ch} ${M.title}: halaman ${M.pages.hlm}. Bidang pembelajaran: ${M.bidang}. <button type="button" class="tbtn" data-open-pdf="${ch}">Buka modul Unit ${ch}</button> <button type="button" class="tbtn" data-open-pdf="J">Halaman jawapan buku</button></p>`+
 (R.INFO?`<p>${R.INFO}</p>`:'')+
 '<ul>'+TPD.map(([t,d])=>`<li><b>${t}</b>: ${d} <span style="opacity:.7">(${cnt[t]||0} soalan)</span></li>`).join('')+'</ul>'+
 '<p style="opacity:.8">Tahap TP mengikut label dalam modul jika ada, selain itu anggaran berdasarkan jenis tugasan. Gaya UASA: Kertas 1 (objektif) dan Kertas 2 (subjektif).</p>';
})();
