/* ================= KUIZ LANGSUNG · UNIT 8: KEDUDUKAN =================
   Soalan BAHARU (bukan salinan latihan drag & drop) berdasarkan gaya Modul Masteri PBD Unit 8 (PDF 79–82, jawapan J7).
   Grid gaya modul: lajur berhuruf (A, B, …) pada paksi mengufuk, baris bernombor pada paksi mencancang, objek di dalam petak, titik P di asalan.
   Format: lihat js/65-enjin-kuiz-langsung.js dan _alat/BRIEF-KUIZ-LANGSUNG.md */
(function(){
/* grid(lajur, baris, {'C4':['🦒','Zirafah'],…}) → SVG */
const grid=(L,B,items)=>{const g=58,x0=30,y0=8,W=x0+L*g+10,H=y0+B*g+34;let b='';
  for(let i=0;i<=L;i++)b+=`<line x1="${x0+i*g}" y1="${y0}" x2="${x0+i*g}" y2="${y0+B*g}" stroke="#14233A" stroke-width="1.5"/>`;
  for(let j=0;j<=B;j++)b+=`<line x1="${x0}" y1="${y0+j*g}" x2="${x0+L*g}" y2="${y0+j*g}" stroke="#14233A" stroke-width="1.5"/>`;
  for(let i=0;i<L;i++)b+=`<text x="${x0+i*g+g/2}" y="${y0+B*g+16}" font-size="14" font-weight="700" text-anchor="middle" fill="currentColor">${'ABCDEFG'[i]}</text>`;
  for(let j=0;j<B;j++)b+=`<text x="${x0-10}" y="${y0+B*g-j*g-g/2+5}" font-size="14" font-weight="700" text-anchor="middle" fill="currentColor">${j+1}</text>`;
  b+=`<circle cx="${x0}" cy="${y0+B*g}" r="4" fill="#E8563A"/><text x="${x0-12}" y="${y0+B*g+18}" font-size="14" font-weight="700" font-style="italic" fill="#E8563A" text-anchor="middle">P</text>`;
  Object.entries(items).forEach(([k,[e,n]])=>{const c='ABCDEFG'.indexOf(k[0]),r=+k.slice(1),cx=x0+c*g+g/2,cy=y0+B*g-(r-1)*g-g/2;
    b+=`<text x="${cx}" y="${cy-2}" font-size="26" text-anchor="middle" dominant-baseline="middle">${e}</text>`;
    if(n)b+=`<text x="${cx}" y="${cy+21}" font-size="9" font-weight="700" text-anchor="middle" fill="currentColor">${n}</text>`;});
  return `<svg class="klv petak" viewBox="0 0 ${W} ${H}" style="max-width:${W}px" role="img" xmlns="http://www.w3.org/2000/svg">${b}</svg>`;};
const ZOO=grid(5,4,{A3:['🐘','Gajah'],B1:['🐯','Harimau'],C4:['🦒','Zirafah'],C2:['🦁','Singa'],D2:['🦓','Kuda belang'],E4:['🐒','Monyet'],E1:['🐧','Penguin']});
const KEDAI=grid(4,4,{A4:['🧮','Sempoa'],B4:['📏','Pembaris'],D3:['📚','Buku'],A2:['✏️','Pensel'],B2:['🖍️','Krayon'],C1:['✂️','Gunting'],D1:['🎒','Beg']});
const KAMPUNG=grid(5,5,{A1:['🏠','Rumah'],B4:['🏥','Klinik'],C4:['🕌','Masjid'],D1:['🏪','Kedai'],E2:['🌳','Taman'],E5:['🏫','Sekolah']});

window.__KL=window.__KL||{};window.__KL[8]={
SUBS:[['8.1','8.1 Koordinat sukuan pertama'],['8.2','8.2 Penyelesaian masalah']],
Q:[
/* ---------- 8.1 KOORDINAT PADA SUKUAN PERTAMA (zoo mini) ---------- */
{s:'8.1',t:'pilih',q:'Rajah menunjukkan kedudukan haiwan di sebuah zoo mini. Apakah kedudukan <b>zirafah</b>?',v:ZOO,o:['C4','4C','D3','C3'],a:0,ex:'Zirafah di lajur C dan baris 4. Tulis huruf lajur dahulu, kemudian nombor baris: C4.'},
{s:'8.1',t:'isi',q:'Lihat zoo mini. Lengkapkan ayat.',v:ZOO,text:'Gajah berada {0} petak ke kanan dan {1} petak ke atas dari titik P.',a:['1','3'],ex:'Gajah di A3: lajur A = 1 petak ke kanan, baris 3 = 3 petak ke atas dari P.'},
{s:'8.1',t:'garis',q:'Lihat zoo mini. Gariskan jawapan yang betul.',v:ZOO,text:'Kuda belang terletak di sebelah {kiri|*kanan} singa. Penguin terletak di sebelah {utara|*selatan} monyet.',ex:'Singa C2, kuda belang D2: D di kanan C. Monyet E4, penguin E1: penguin di bawah (selatan) monyet.'},
{s:'8.1',t:'padan',q:'Lihat zoo mini. Padankan kedudukan dengan haiwan.',v:ZOO,p:[['Lajur A, baris 3','Gajah'],['Lajur B, baris 1','Harimau'],['Lajur E, baris 4','Monyet'],['Lajur E, baris 1','Penguin']],x:['Zirafah'],ex:'A3 gajah, B1 harimau, E4 monyet, E1 penguin. Zirafah di C4.'},
{s:'8.1',t:'garis',q:'Lihat zoo mini. Gariskan <b>semua</b> haiwan yang berada di <b>baris ke-4</b>.',v:ZOO,w:['Gajah','Zirafah','Singa','Monyet','Penguin'],a:[1,3],ex:'Baris 4: zirafah (C4) dan monyet (E4). Gajah di baris 3, singa di baris 2, penguin di baris 1.'},
/* ---------- 8.1 (kedai alat tulis) ---------- */
{s:'8.1',t:'padan',q:'Rajah menunjukkan rak di sebuah kedai alat tulis. Padankan barang dengan kedudukannya.',v:KEDAI,p:[['Pensel','A2'],['Krayon','B2'],['Beg','D1'],['Sempoa','A4']],x:['2A'],ex:'Pensel A2, krayon B2, beg D1, sempoa A4. Huruf lajur ditulis dahulu, jadi "2A" salah.'},
{s:'8.1',t:'isi',q:'Lihat rak kedai alat tulis. Nyatakan kedudukan <b>gunting</b>.',v:KEDAI,a:'C1',ex:'Gunting di lajur C dan baris 1, iaitu C1.'},
{s:'8.1',t:'pilih',q:'Lihat rak kedai alat tulis. Barang manakah berada di <b>lajur yang sama</b> dengan beg?',v:KEDAI,o:['Buku','Gunting','Pembaris','Pensel'],a:0,ex:'Beg di D1. Lajur yang sama ialah lajur D, iaitu buku di D3.'},
{s:'8.1',t:'pilih',q:'Lihat rak kedai alat tulis. Pernyataan manakah yang <b>betul</b>?',v:KEDAI,o:['Pembaris berada di B4','Krayon berada di 2B','Pensel berada di baris ke-4','Buku berada di lajur C'],a:0,ex:'Pembaris di B4 (betul). Krayon di B2, pensel di baris 2, buku di lajur D.'},
{s:'8.1',t:'garis',q:'Lihat rak kedai alat tulis. Gariskan jawapan yang betul.',v:KEDAI,text:'Buku berada di {*D3|3D|C3}. Sempoa berada di lajur {*A|B} dan baris ke-{3|*4}.',ex:'Buku: lajur D, baris 3 = D3. Sempoa: lajur A, baris 4 = A4.'},
{s:'8.1',t:'padan',q:'Semua bermula di titik P. Padankan arahan dengan barang yang ditemui.',v:KEDAI,p:[['1 ke kanan, 2 ke atas','Pensel'],['4 ke kanan, 3 ke atas','Buku'],['3 ke kanan, 1 ke atas','Gunting'],['2 ke kanan, 4 ke atas','Pembaris']],x:['Krayon'],ex:'A2 pensel, D3 buku, C1 gunting, B4 pembaris. Kira ke kanan dahulu (lajur), kemudian ke atas (baris).'},
/* ---------- 8.2 PENYELESAIAN MASALAH (peta kampung) ---------- */
{s:'8.2',t:'pilih',q:'Aiman mula di rumahnya. Dia bergerak 2 petak ke timur, kemudian 3 petak ke utara. Ke manakah Aiman pergi?',v:KAMPUNG,o:['Masjid','Klinik','Sekolah','Kedai'],a:0,ex:'Rumah A1 → 2 petak ke timur → C1 → 3 petak ke utara → C4, iaitu masjid.'},
{s:'8.2',t:'padan',q:'Semua bermula di rumah (A1). Padankan arahan dengan tempat yang dituju.',v:KAMPUNG,p:[['4 ke timur, 4 ke utara','Sekolah'],['3 ke timur','Kedai'],['1 ke timur, 3 ke utara','Klinik'],['4 ke timur, 1 ke utara','Taman']],x:['Masjid'],ex:'A1 → E5 sekolah, D1 kedai, B4 klinik, E2 taman. Timur = ke kanan, utara = ke atas.'},
{s:'8.2',t:'isi',q:'Mei Ling berada di kedai. Dia mahu ke sekolah.',v:KAMPUNG,text:'Dia bergerak {0} petak ke timur dan {1} petak ke utara.',a:['1','4'],ex:'Kedai D1, sekolah E5. Dari D ke E = 1 petak ke timur. Dari baris 1 ke baris 5 = 4 petak ke utara.'},
{s:'8.2',t:'garis',q:'Kumar keluar dari klinik. Dia bergerak 1 petak ke barat, kemudian 1 petak ke selatan.',v:KAMPUNG,text:'Kumar kini berada di {*A3|C3|A5}. Kedudukan itu berada di sebelah {*utara|selatan} rumah.',ex:'Klinik B4 → 1 petak ke barat → A4 → 1 petak ke selatan → A3. A3 berada di atas (utara) rumah A1.'},
{s:'8.2',t:'isi',q:'Harta karun disorok 2 petak ke barat dan 1 petak ke utara dari taman. Nyatakan kedudukan harta karun itu.',v:KAMPUNG,a:'C3',ex:'Taman E2 → 2 petak ke barat → C2 → 1 petak ke utara → C3.'},
{s:'8.2',t:'pilih',q:'Lihat zoo mini. <b>Dua</b> haiwan manakah mempunyai jarak mengufuk dan mencancang yang <b>sama</b> dari singa?',v:ZOO,o:['Gajah','Monyet','Penguin','Harimau'],a:[0,2],ex:'Singa C2. Gajah A3: 2 petak mengufuk, 1 petak mencancang. Penguin E1: 2 petak mengufuk, 1 petak mencancang. Monyet 2 dan 2; harimau 1 dan 1.'}
]};
})();
