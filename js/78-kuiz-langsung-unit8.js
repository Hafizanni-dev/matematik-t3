/* ================= KUIZLAH · UNIT 8: KEDUDUKAN =================
   Soalan BAHARU (bukan salinan latihan drag & drop) berdasarkan gaya Modul Masteri PBD Unit 8 (PDF 79–82, jawapan J7).
   Grid gaya modul: lajur berhuruf (A, B, …) pada paksi mengufuk, baris bernombor pada paksi mencancang, objek di dalam petak, titik P di asalan.
   5 MODUL × 17 SOALAN = 85. Setiap modul: 8.1 = 11, 8.2 = 6; pilih 5, isi 4, padan 4, garis 4; setiap soalan bergambar grid.
   Modul 1 tanpa m. Modul 2–5 (m:2…5, setiap soalan berkod SP k), setiap modul dengan grid baharu:
   M2 taman permainan, tempat duduk murid, peta pekan; M3 kebun sayur, ladang haiwan, peta pulau;
   M4 kaunter kantin, bilik muzik, peta sekolah; M5 kedai mainan, gambar langit, pasar malam.
   Kedudukan ditulis huruf lajur + nombor baris (cth. C2); gerakan sentiasa diasingkan: petak ke kanan/kiri dan petak ke atas/bawah.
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

const TAMAN=grid(5,4,{A4:['⛲','Air pancut'],C4:['🌳','Pokok'],B3:['🚲','Basikal'],D3:['🎈','Belon'],A2:['🐱','Kucing'],C2:['🏀','Bola'],E2:['🌸','Bunga'],B1:['🦆','Itik'],D1:['🍦','Aiskrim']});
const KELAS=grid(4,4,{A4:['👧','Siti'],C4:['👦','Kumar'],D4:['👧','Aisyah'],B3:['👦','Aiman'],D3:['👧','Mei Ling'],A2:['👦','Jason'],B2:['👧','Nurul'],D2:['👦','Ravi'],C1:['👧','Farah'],D1:['👦','Hafiz']});
const PEKAN=grid(5,5,{A5:['🏫','Sekolah'],C5:['🚒','Bomba'],B4:['🏦','Bank'],E4:['🌳','Taman'],C3:['📮','Pejabat pos'],A2:['🏠','Rumah'],D2:['🍜','Gerai'],B1:['🏟️','Stadium'],E1:['🚌','Hentian bas']});
const KEBUN=grid(5,4,{A4:['🌽','Jagung'],D4:['🍆','Terung'],B3:['🥕','Lobak'],C3:['🌶️','Cili'],E3:['🍅','Tomato'],A2:['🥒','Timun'],D2:['🎃','Labu'],B1:['🐌','Siput'],E1:['🐛','Ulat']});
const LADANG=grid(4,4,{B4:['🐄','Lembu'],D4:['🐐','Kambing'],A3:['🐓','Ayam'],C3:['🐇','Arnab'],B2:['🐑','Biri-biri'],D2:['🐴','Kuda'],A1:['🐃','Kerbau'],C1:['🐝','Lebah']});
const PULAU=grid(5,5,{B5:['🌋','Gunung'],E5:['🏰','Istana'],A4:['🌴','Pokok'],D4:['⛺','Khemah'],C3:['🦜','Burung'],B2:['🗼','Menara'],E2:['🏖️','Pantai'],A1:['⚓','Jeti'],D1:['🌺','Bunga raya']});
const KANTIN=grid(5,4,{A4:['🍚','Nasi'],C4:['🍜','Mi'],E4:['🥛','Susu'],B3:['🍩','Donut'],D3:['🍪','Biskut'],A2:['🍞','Roti'],E2:['🥚','Telur'],B1:['🍵','Teh'],D1:['🍰','Kek']});
const MUZIK=grid(4,4,{A4:['🎹','Piano'],D4:['🎤','Mikrofon'],B3:['🎸','Gitar'],C3:['🎺','Trompet'],A2:['🥁','Dram'],D2:['🎻','Biola'],B1:['🔔','Loceng'],C1:['🎷','Saksofon']});
const SEKOLAH=grid(5,5,{B5:['⚽','Padang'],E5:['🏀','Gelanggang'],A4:['🚩','Bendera'],D4:['🔬','Makmal'],C3:['🏫','Kelas'],E3:['🍽️','Kantin'],A2:['🕌','Surau'],B1:['🚪','Pintu pagar'],D1:['🌺','Taman']});
const MAINAN=grid(5,4,{A4:['🤖','Robot'],C4:['🎲','Dadu'],E4:['🎁','Hadiah'],B3:['🚂','Kereta api'],D3:['🏓','Pingpong'],A2:['🃏','Kad'],C2:['🎳','Boling'],E2:['🎨','Cat'],B1:['⚽','Bola'],D1:['🚲','Basikal']});
const LANGIT=grid(4,4,{A4:['☀️','Matahari'],C4:['🌙','Bulan'],B3:['⭐','Bintang'],D3:['✈️','Pesawat'],A2:['☁️','Awan'],C2:['🌈','Pelangi'],B1:['🚀','Roket'],D1:['🦅','Helang']});
const PASAR=grid(5,5,{A5:['👕','Baju'],D5:['🍧','Ais kacang'],B4:['🍢','Sate'],E4:['👟','Kasut'],C3:['🎈','Belon'],A2:['🌸','Bunga'],D2:['🍤','Udang'],B1:['🌽','Jagung'],E1:['🚗','Kereta']});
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
{s:'8.2',t:'pilih',q:'Lihat zoo mini. <b>Dua</b> haiwan manakah mempunyai jarak mengufuk dan mencancang yang <b>sama</b> dari singa?',v:ZOO,o:['Gajah','Monyet','Penguin','Harimau'],a:[0,2],ex:'Singa C2. Gajah A3: 2 petak mengufuk, 1 petak mencancang. Penguin E1: 2 petak mengufuk, 1 petak mencancang. Monyet 2 dan 2; harimau 1 dan 1.'},
/* ===================== MODUL 2 ===================== */
/* ---------- 8.1 (taman permainan) ---------- */
{m:2,s:'8.1',k:'8.1.3',t:'pilih',q:'Rajah menunjukkan sebuah taman permainan. Apakah kedudukan <b>belon</b>?',v:TAMAN,o:['D3','3D','C3','D4'],a:0,ex:'Belon di lajur D dan baris 3. Tulis huruf lajur dahulu, kemudian nombor baris: D3.'},
{m:2,s:'8.1',k:'8.1.1',t:'isi',q:'Lihat taman permainan. Lengkapkan ayat.',v:TAMAN,text:'Basikal berada {0} petak ke kanan dan {1} petak ke atas dari titik P.',a:['2','3'],ex:'Basikal di B3: lajur B = 2 petak ke kanan, baris 3 = 3 petak ke atas dari P.'},
{m:2,s:'8.1',k:'8.1.1',t:'garis',q:'Lihat taman permainan. Gariskan jawapan yang betul.',v:TAMAN,text:'Pokok berada 2 petak ke {*kanan|kiri} air pancut. Bola berada 2 petak ke {*bawah|atas} pokok.',ex:'Air pancut A4, pokok C4: pokok di sebelah kanan. Pokok C4, bola C2: bola 2 petak di bawah pokok.'},
{m:2,s:'8.1',k:'8.1.2',t:'padan',q:'Lihat taman permainan. Padankan kedudukan dengan objek.',v:TAMAN,p:[['C2','Bola'],['E2','Bunga'],['B1','Itik'],['A2','Kucing']],x:['Aiskrim'],ex:'C2 bola, E2 bunga, B1 itik, A2 kucing. Aiskrim di D1.'},
{m:2,s:'8.1',k:'8.1.2',t:'pilih',q:'Lihat taman permainan. Objek manakah berada <b>4 petak ke kanan</b> dan <b>1 petak ke atas</b> dari titik P?',v:TAMAN,o:['Aiskrim','Air pancut','Belon','Itik'],a:0,ex:'4 petak ke kanan = lajur D. 1 petak ke atas = baris 1. D1 ialah aiskrim. (Air pancut di A4: 1 ke kanan, 4 ke atas.)'},
{m:2,s:'8.1',k:'8.1.3',t:'garis',q:'Lihat taman permainan. Gariskan <b>semua</b> objek yang berada di <b>lajur C</b>.',v:TAMAN,w:['Pokok','Bola','Belon','Basikal','Kucing'],a:[0,1],ex:'Lajur C: pokok (C4) dan bola (C2). Belon di lajur D, basikal di lajur B, kucing di lajur A.'},
/* ---------- 8.1 (tempat duduk murid) ---------- */
{m:2,s:'8.1',k:'8.1.3',t:'pilih',q:'Rajah menunjukkan tempat duduk murid di dalam kelas. Di manakah <b>Ravi</b> duduk?',v:KELAS,o:['D2','2D','D1','C2'],a:0,ex:'Ravi di lajur D dan baris 2, iaitu D2. Hafiz di D1.'},
{m:2,s:'8.1',k:'8.1.3',t:'padan',q:'Lihat tempat duduk murid. Padankan murid dengan kedudukannya.',v:KELAS,p:[['Siti','A4'],['Nurul','B2'],['Farah','C1'],['Mei Ling','D3']],x:['1C'],ex:'Siti A4, Nurul B2, Farah C1, Mei Ling D3. Huruf lajur ditulis dahulu, jadi "1C" salah.'},
{m:2,s:'8.1',k:'8.1.3',t:'isi',q:'Lihat tempat duduk murid. Nyatakan kedudukan <b>Aiman</b>.',v:KELAS,a:'B3',ex:'Aiman di lajur B dan baris 3, iaitu B3.'},
{m:2,s:'8.1',k:'8.1.1',t:'padan',q:'Jason duduk di A2. Padankan arahan dari Jason dengan murid yang ditemui.',v:KELAS,p:[['1 petak ke kanan','Nurul'],['2 petak ke atas','Siti'],['3 petak ke kanan','Ravi'],['1 ke kanan, 1 ke atas','Aiman']],x:['Farah'],ex:'Dari A2: B2 Nurul, A4 Siti, D2 Ravi, B3 Aiman.'},
{m:2,s:'8.1',k:'8.1.1',t:'garis',q:'Lihat tempat duduk murid. Gariskan jawapan yang betul.',v:KELAS,text:'Murid di sebelah timur Kumar ialah {*Aisyah|Siti}. Murid di sebelah utara Ravi ialah {*Mei Ling|Hafiz}.',ex:'Kumar C4, di timurnya (kanan) D4 Aisyah. Ravi D2, di utaranya (atas) D3 Mei Ling. Hafiz di selatan Ravi.'},
/* ---------- 8.2 PENYELESAIAN MASALAH (peta pekan) ---------- */
{m:2,s:'8.2',k:'8.2.1',t:'pilih',q:'Farid mula di rumahnya. Dia bergerak 2 petak ke timur, kemudian 1 petak ke utara. Ke manakah Farid pergi?',v:PEKAN,o:['Pejabat pos','Bank','Gerai','Stadium'],a:0,ex:'Rumah A2 → 2 petak ke timur → C2 → 1 petak ke utara → C3, iaitu pejabat pos.'},
{m:2,s:'8.2',k:'8.2.1',t:'isi',q:'Lihat peta pekan. Encik Raju berada di rumah. Dia mahu ke balai bomba.',v:PEKAN,text:'Dia bergerak {0} petak ke timur dan {1} petak ke utara.',a:['2','3'],ex:'Rumah A2, bomba C5. Dari A ke C = 2 petak ke timur. Dari baris 2 ke baris 5 = 3 petak ke utara.'},
{m:2,s:'8.2',k:'8.2.1',t:'padan',q:'Semua bermula di hentian bas (E1). Padankan arahan dengan tempat yang dituju.',v:PEKAN,p:[['3 ke barat','Stadium'],['3 ke utara','Taman'],['1 ke barat, 1 ke utara','Gerai'],['3 ke barat, 3 ke utara','Bank']],x:['Pejabat pos'],ex:'Dari E1: B1 stadium, E4 taman, D2 gerai, B4 bank. Barat = ke kiri, utara = ke atas.'},
{m:2,s:'8.2',k:'8.2.1',t:'garis',q:'Ali keluar dari sekolah. Dia bergerak 3 petak ke selatan, kemudian 1 petak ke timur.',v:PEKAN,text:'Ali kini berada di {*B2|A2|B3}. Kedudukan itu berada di sebelah {*timur|barat} rumah.',ex:'Sekolah A5 → 3 petak ke selatan → A2 → 1 petak ke timur → B2. B2 berada di kanan (timur) rumah A2.'},
{m:2,s:'8.2',k:'8.2.1',t:'pilih',q:'Harta karun disorok 2 petak ke barat dan 2 petak ke selatan dari taman. Di manakah harta karun itu?',v:PEKAN,o:['C2','D3','B2','C3'],a:0,ex:'Taman E4 → 2 petak ke barat → C4 → 2 petak ke selatan → C2.'},
{m:2,s:'8.2',k:'8.2.1',t:'isi',q:'Siti mula di stadium. Dia bergerak 1 petak ke utara, 2 petak ke timur, kemudian 1 petak lagi ke utara. Nyatakan kedudukan Siti sekarang.',v:PEKAN,a:'D3',ex:'Stadium B1 → 1 ke utara → B2 → 2 ke timur → D2 → 1 ke utara → D3.'},
/* ===================== MODUL 3 ===================== */
/* ---------- 8.1 (kebun sayur) ---------- */
{m:3,s:'8.1',k:'8.1.2',t:'pilih',q:'Rajah menunjukkan kebun sayur Pak Abu. Sayur apakah yang ditanam di <b>C3</b>?',v:KEBUN,o:['Cili','Lobak','Labu','Terung'],a:0,ex:'Lajur C, baris 3 ialah cili. Lobak di B3, labu di D2, terung di D4.'},
{m:3,s:'8.1',k:'8.1.3',t:'isi',q:'Lihat kebun sayur. Nyatakan kedudukan <b>tomato</b>.',v:KEBUN,a:'E3',ex:'Tomato di lajur E dan baris 3, iaitu E3.'},
{m:3,s:'8.1',k:'8.1.3',t:'padan',q:'Lihat kebun sayur. Padankan dengan kedudukannya.',v:KEBUN,p:[['Jagung','A4'],['Terung','D4'],['Timun','A2'],['Ulat','E1']],x:['4D'],ex:'Jagung A4, terung D4, timun A2, ulat E1. Huruf lajur ditulis dahulu, jadi "4D" salah.'},
{m:3,s:'8.1',k:'8.1.3',t:'garis',q:'Lihat kebun sayur. Gariskan <b>semua</b> sayur yang berada di <b>baris 3</b>.',v:KEBUN,w:['Lobak','Cili','Tomato','Labu','Jagung'],a:[0,1,2],ex:'Baris 3: lobak (B3), cili (C3) dan tomato (E3). Labu di baris 2, jagung di baris 4.'},
{m:3,s:'8.1',k:'8.1.1',t:'pilih',q:'Lihat kebun sayur. Siput berada di B1. Apakah yang berada <b>2 petak ke utara</b> siput?',v:KEBUN,o:['Lobak','Cili','Timun','Ulat'],a:0,ex:'Utara = ke atas. B1 → B2 → B3, iaitu lobak.'},
{m:3,s:'8.1',k:'8.1.1',t:'isi',q:'Lihat kebun sayur. Lengkapkan ayat.',v:KEBUN,text:'Dari titik P, labu berada {0} petak ke timur dan {1} petak ke utara.',a:['4','2'],ex:'Labu di D2: lajur D = 4 petak ke timur (kanan), baris 2 = 2 petak ke utara (atas).'},
/* ---------- 8.1 (ladang haiwan) ---------- */
{m:3,s:'8.1',k:'8.1.3',t:'pilih',q:'Rajah menunjukkan sebuah ladang haiwan. Apakah kedudukan <b>kuda</b>?',v:LADANG,o:['D2','2D','B2','D4'],a:0,ex:'Kuda di lajur D dan baris 2, iaitu D2. B2 biri-biri, D4 kambing.'},
{m:3,s:'8.1',k:'8.1.2',t:'padan',q:'Lihat ladang haiwan. Padankan kedudukan dengan haiwan.',v:LADANG,p:[['B4','Lembu'],['C3','Arnab'],['A1','Kerbau'],['C1','Lebah']],x:['Ayam'],ex:'B4 lembu, C3 arnab, A1 kerbau, C1 lebah. Ayam di A3.'},
{m:3,s:'8.1',k:'8.1.1',t:'garis',q:'Lihat ladang haiwan. Gariskan jawapan yang betul.',v:LADANG,text:'Arnab berada 2 petak ke {*kanan|kiri} ayam. Kuda berada 2 petak ke {*bawah|atas} kambing.',ex:'Ayam A3, arnab C3: arnab di sebelah kanan. Kambing D4, kuda D2: kuda di bawah.'},
{m:3,s:'8.1',k:'8.1.1',t:'padan',q:'Semua bermula di kerbau (A1). Padankan arahan dengan haiwan yang ditemui.',v:LADANG,p:[['2 petak ke timur','Lebah'],['2 petak ke utara','Ayam'],['1 ke timur, 3 ke utara','Lembu'],['3 ke timur, 1 ke utara','Kuda']],x:['Kambing'],ex:'Dari A1: C1 lebah, A3 ayam, B4 lembu, D2 kuda. Timur = kanan, utara = atas.'},
{m:3,s:'8.1',k:'8.1.3',t:'garis',q:'Lihat ladang haiwan. Gariskan <b>semua</b> kedudukan yang <b>kosong</b> (tiada haiwan).',v:LADANG,w:['A4','C2','B4','D1','C3'],a:[0,1,3],ex:'A4, C2 dan D1 kosong. B4 ialah lembu dan C3 ialah arnab.'},
/* ---------- 8.2 PENYELESAIAN MASALAH (peta pulau) ---------- */
{m:3,s:'8.2',k:'8.2.1',t:'pilih',q:'Amir mula di jeti. Dia bergerak 3 petak ke timur, kemudian 3 petak ke utara. Ke manakah Amir pergi?',v:PULAU,o:['Khemah','Burung','Istana','Pantai'],a:0,ex:'Jeti A1 → 3 petak ke timur → D1 → 3 petak ke utara → D4, iaitu khemah.'},
{m:3,s:'8.2',k:'8.2.1',t:'isi',q:'Lihat peta pulau. Mei Ling berada di bunga raya. Dia mahu ke gunung.',v:PULAU,text:'Dia bergerak {0} petak ke barat dan {1} petak ke utara.',a:['2','4'],ex:'Bunga raya D1, gunung B5. Dari D ke B = 2 petak ke barat. Dari baris 1 ke baris 5 = 4 petak ke utara.'},
{m:3,s:'8.2',k:'8.2.1',t:'padan',q:'Semua bermula di menara (B2). Padankan arahan dengan tempat yang dituju.',v:PULAU,p:[['3 ke timur','Pantai'],['3 ke utara','Gunung'],['1 ke barat, 2 ke utara','Pokok'],['1 ke timur, 1 ke utara','Burung']],x:['Khemah'],ex:'Dari B2: E2 pantai, B5 gunung, A4 pokok, C3 burung.'},
{m:3,s:'8.2',k:'8.2.1',t:'garis',q:'Kamal mula di istana. Dia bergerak 4 petak ke barat, kemudian 1 petak ke selatan.',v:PULAU,text:'Kamal kini berada di {*A4|B4|A5}. Dia sampai di {*pokok|khemah|gunung}.',ex:'Istana E5 → 4 petak ke barat → A5 → 1 petak ke selatan → A4, iaitu pokok.'},
{m:3,s:'8.2',k:'8.2.1',t:'pilih',q:'Harta karun disorok 1 petak ke timur dan 2 petak ke utara dari burung. Di manakah harta karun itu?',v:PULAU,o:['D5','E4','C5','D4'],a:0,ex:'Burung C3 → 1 petak ke timur → D3 → 2 petak ke utara → D5.'},
{m:3,s:'8.2',k:'8.2.1',t:'isi',q:'Aiman mula di jeti. Dia bergerak 1 petak ke utara, 2 petak ke timur, kemudian 3 petak ke utara. Nyatakan kedudukan Aiman sekarang.',v:PULAU,a:'C5',ex:'Jeti A1 → 1 ke utara → A2 → 2 ke timur → C2 → 3 ke utara → C5.'},
/* ===================== MODUL 4 ===================== */
/* ---------- 8.1 (kantin) ---------- */
{m:4,s:'8.1',k:'8.1.3',t:'pilih',q:'Rajah menunjukkan makanan di kaunter kantin. Apakah kedudukan <b>donut</b>?',v:KANTIN,o:['B3','3B','C3','B2'],a:0,ex:'Donut di lajur B dan baris 3, iaitu B3.'},
{m:4,s:'8.1',k:'8.1.1',t:'isi',q:'Lihat kaunter kantin. Lengkapkan ayat.',v:KANTIN,text:'Biskut berada {0} petak ke kanan dan {1} petak ke atas dari titik P.',a:['4','3'],ex:'Biskut di D3: lajur D = 4 petak ke kanan, baris 3 = 3 petak ke atas dari P.'},
{m:4,s:'8.1',k:'8.1.2',t:'padan',q:'Lihat kaunter kantin. Padankan kedudukan dengan makanan atau minuman.',v:KANTIN,p:[['A4','Nasi'],['E4','Susu'],['E2','Telur'],['D1','Kek']],x:['Mi'],ex:'A4 nasi, E4 susu, E2 telur, D1 kek. Mi di C4.'},
{m:4,s:'8.1',k:'8.1.2',t:'pilih',q:'Lihat kaunter kantin. Apakah yang berada <b>1 petak ke kanan</b> dan <b>2 petak ke atas</b> dari titik P?',v:KANTIN,o:['Roti','Teh','Donut','Nasi'],a:0,ex:'1 petak ke kanan = lajur A. 2 petak ke atas = baris 2. A2 ialah roti. (Teh di B1: 2 ke kanan, 1 ke atas.)'},
{m:4,s:'8.1',k:'8.1.1',t:'garis',q:'Lihat kaunter kantin. Gariskan jawapan yang betul.',v:KANTIN,text:'Mi berada 2 petak ke {*kanan|kiri} nasi. Kek berada 2 petak ke {*selatan|utara} biskut.',ex:'Nasi A4, mi C4: mi di sebelah kanan. Biskut D3, kek D1: kek di bawah (selatan).'},
{m:4,s:'8.1',k:'8.1.3',t:'garis',q:'Lihat kaunter kantin. Gariskan <b>semua</b> yang berada di <b>lajur E</b>.',v:KANTIN,w:['Susu','Telur','Kek','Mi','Teh'],a:[0,1],ex:'Lajur E: susu (E4) dan telur (E2). Kek di D1, mi di C4, teh di B1.'},
/* ---------- 8.1 (bilik muzik) ---------- */
{m:4,s:'8.1',k:'8.1.2',t:'pilih',q:'Rajah menunjukkan alat muzik di bilik muzik. Alat muzik apakah berada di <b>C3</b>?',v:MUZIK,o:['Trompet','Gitar','Saksofon','Biola'],a:0,ex:'Lajur C, baris 3 ialah trompet. Gitar di B3, saksofon di C1, biola di D2.'},
{m:4,s:'8.1',k:'8.1.3',t:'isi',q:'Lihat bilik muzik. Nyatakan kedudukan <b>biola</b>.',v:MUZIK,a:'D2',ex:'Biola di lajur D dan baris 2, iaitu D2.'},
{m:4,s:'8.1',k:'8.1.3',t:'padan',q:'Lihat bilik muzik. Padankan alat muzik dengan kedudukannya.',v:MUZIK,p:[['Piano','A4'],['Dram','A2'],['Loceng','B1'],['Mikrofon','D4']],x:['4A'],ex:'Piano A4, dram A2, loceng B1, mikrofon D4. Huruf lajur ditulis dahulu, jadi "4A" salah.'},
{m:4,s:'8.1',k:'8.1.1',t:'padan',q:'Semua bermula di loceng (B1). Padankan arahan dengan alat muzik yang ditemui.',v:MUZIK,p:[['1 petak ke timur','Saksofon'],['2 petak ke utara','Gitar'],['2 ke timur, 1 ke utara','Biola'],['1 ke timur, 2 ke utara','Trompet']],x:['Mikrofon'],ex:'Dari B1: C1 saksofon, B3 gitar, D2 biola, C3 trompet.'},
{m:4,s:'8.1',k:'8.1.1',t:'garis',q:'Lihat bilik muzik. Gariskan jawapan yang betul.',v:MUZIK,text:'Gitar berada di sebelah {*kiri|kanan} trompet. Saksofon berada 2 petak ke {*bawah|atas} trompet.',ex:'Gitar B3, trompet C3: gitar di sebelah kiri. Trompet C3, saksofon C1: saksofon 2 petak di bawah.'},
/* ---------- 8.2 PENYELESAIAN MASALAH (peta sekolah) ---------- */
{m:4,s:'8.2',k:'8.2.1',t:'pilih',q:'Siti mula di pintu pagar sekolah. Dia bergerak 1 petak ke timur, kemudian 2 petak ke utara. Ke manakah Siti pergi?',v:SEKOLAH,o:['Kelas','Makmal','Taman','Surau'],a:0,ex:'Pintu pagar B1 → 1 petak ke timur → C1 → 2 petak ke utara → C3, iaitu kelas.'},
{m:4,s:'8.2',k:'8.2.1',t:'isi',q:'Lihat peta sekolah. Kumar berada di surau. Dia mahu ke makmal.',v:SEKOLAH,text:'Dia bergerak {0} petak ke timur dan {1} petak ke utara.',a:['3','2'],ex:'Surau A2, makmal D4. Dari A ke D = 3 petak ke timur. Dari baris 2 ke baris 4 = 2 petak ke utara.'},
{m:4,s:'8.2',k:'8.2.1',t:'padan',q:'Semua bermula di kelas (C3). Padankan arahan dengan tempat yang dituju.',v:SEKOLAH,p:[['2 ke timur','Kantin'],['1 ke barat, 2 ke utara','Padang'],['1 ke timur, 1 ke utara','Makmal'],['2 ke barat, 1 ke utara','Bendera']],x:['Gelanggang'],ex:'Dari C3: E3 kantin, B5 padang, D4 makmal, A4 bendera.'},
{m:4,s:'8.2',k:'8.2.1',t:'garis',q:'Aisyah keluar dari kantin. Dia bergerak 2 petak ke utara, kemudian 3 petak ke barat.',v:SEKOLAH,text:'Aisyah kini berada di {*B5|C5|B3}. Dia sampai di {*padang|bendera|makmal}.',ex:'Kantin E3 → 2 petak ke utara → E5 → 3 petak ke barat → B5, iaitu padang.'},
{m:4,s:'8.2',k:'8.2.1',t:'pilih',q:'Bola Jason tercicir 2 petak ke barat dan 1 petak ke selatan dari makmal. Di manakah bola itu?',v:SEKOLAH,o:['B3','C2','B5','A3'],a:0,ex:'Makmal D4 → 2 petak ke barat → B4 → 1 petak ke selatan → B3.'},
{m:4,s:'8.2',k:'8.2.1',t:'isi',q:'Ravi mula di taman. Dia bergerak 2 petak ke utara, 1 petak ke timur, kemudian 2 petak lagi ke utara. Nyatakan kedudukan Ravi sekarang.',v:SEKOLAH,a:'E5',ex:'Taman D1 → 2 ke utara → D3 → 1 ke timur → E3 → 2 ke utara → E5 (gelanggang).'},
/* ===================== MODUL 5 ===================== */
/* ---------- 8.1 (kedai mainan) ---------- */
{m:5,s:'8.1',k:'8.1.3',t:'pilih',q:'Rajah menunjukkan rak di sebuah kedai mainan. Apakah kedudukan <b>kereta api</b>?',v:MAINAN,o:['B3','3B','B4','C3'],a:0,ex:'Kereta api di lajur B dan baris 3, iaitu B3.'},
{m:5,s:'8.1',k:'8.1.1',t:'isi',q:'Lihat kedai mainan. Lengkapkan ayat.',v:MAINAN,text:'Cat berada {0} petak ke kanan dan {1} petak ke atas dari titik P.',a:['5','2'],ex:'Cat di E2: lajur E = 5 petak ke kanan, baris 2 = 2 petak ke atas dari P.'},
{m:5,s:'8.1',k:'8.1.2',t:'padan',q:'Lihat kedai mainan. Padankan kedudukan dengan mainan.',v:MAINAN,p:[['A4','Robot'],['C2','Boling'],['B1','Bola'],['D3','Pingpong']],x:['Dadu'],ex:'A4 robot, C2 boling, B1 bola, D3 pingpong. Dadu di C4.'},
{m:5,s:'8.1',k:'8.1.1',t:'pilih',q:'Lihat kedai mainan. Bola berada di B1. Mainan apakah berada <b>2 petak ke timur</b> bola?',v:MAINAN,o:['Basikal','Boling','Kereta api','Pingpong'],a:0,ex:'Timur = ke kanan. B1 → C1 → D1, iaitu basikal. (Kereta api di B3: 2 petak ke utara bola.)'},
{m:5,s:'8.1',k:'8.1.3',t:'garis',q:'Lihat kedai mainan. Gariskan <b>semua</b> mainan yang berada di <b>baris 4</b>.',v:MAINAN,w:['Robot','Dadu','Hadiah','Kereta api','Kad','Basikal'],a:[0,1,2],ex:'Baris 4: robot (A4), dadu (C4) dan hadiah (E4). Kereta api di baris 3, kad di baris 2, basikal di baris 1.'},
{m:5,s:'8.1',k:'8.1.2',t:'garis',q:'Lihat kedai mainan. Gariskan jawapan yang betul.',v:MAINAN,text:'Mainan di D3 ialah {*pingpong|basikal|hadiah}. Mainan di A2 ialah {*kad|robot}.',ex:'Lajur D, baris 3 = pingpong. Lajur A, baris 2 = kad. Robot di A4.'},
/* ---------- 8.1 (langit) ---------- */
{m:5,s:'8.1',k:'8.1.2',t:'pilih',q:'Rajah menunjukkan gambar langit. Apakah yang berada <b>3 petak ke kanan</b> dan <b>2 petak ke atas</b> dari titik P?',v:LANGIT,o:['Pelangi','Bintang','Bulan','Awan'],a:0,ex:'3 petak ke kanan = lajur C. 2 petak ke atas = baris 2. C2 ialah pelangi. (Bintang di B3: 2 ke kanan, 3 ke atas.)'},
{m:5,s:'8.1',k:'8.1.3',t:'isi',q:'Lihat gambar langit. Nyatakan kedudukan <b>pesawat</b>.',v:LANGIT,a:'D3',ex:'Pesawat di lajur D dan baris 3, iaitu D3.'},
{m:5,s:'8.1',k:'8.1.3',t:'padan',q:'Lihat gambar langit. Padankan dengan kedudukannya.',v:LANGIT,p:[['Matahari','A4'],['Awan','A2'],['Roket','B1'],['Helang','D1']],x:['1D'],ex:'Matahari A4, awan A2, roket B1, helang D1. Huruf lajur ditulis dahulu, jadi "1D" salah.'},
{m:5,s:'8.1',k:'8.1.1',t:'padan',q:'Semua bermula di roket (B1). Padankan arahan dengan objek yang ditemui.',v:LANGIT,p:[['2 petak ke timur','Helang'],['2 petak ke utara','Bintang'],['1 ke timur, 1 ke utara','Pelangi'],['1 ke timur, 3 ke utara','Bulan']],x:['Pesawat'],ex:'Dari B1: D1 helang, B3 bintang, C2 pelangi, C4 bulan.'},
{m:5,s:'8.1',k:'8.1.3',t:'garis',q:'Lihat gambar langit. Gariskan jawapan yang betul.',v:LANGIT,text:'Bulan dan matahari berada di {*baris|lajur} yang sama. Pelangi dan bulan berada di {*lajur|baris} yang sama.',ex:'Matahari A4 dan bulan C4: nombor sama (4), jadi baris yang sama. Pelangi C2 dan bulan C4: huruf sama (C), jadi lajur yang sama.'},
/* ---------- 8.2 PENYELESAIAN MASALAH (pasar malam) ---------- */
{m:5,s:'8.2',k:'8.2.1',t:'pilih',q:'Ibu mula di kereta. Dia bergerak 2 petak ke barat, kemudian 2 petak ke utara. Gerai manakah yang ibu tuju?',v:PASAR,o:['Belon','Udang','Sate','Jagung'],a:0,ex:'Kereta E1 → 2 petak ke barat → C1 → 2 petak ke utara → C3, iaitu gerai belon.'},
{m:5,s:'8.2',k:'8.2.1',t:'isi',q:'Lihat peta pasar malam. Mei Ling berada di gerai bunga. Dia mahu ke gerai kasut.',v:PASAR,text:'Dia bergerak {0} petak ke timur dan {1} petak ke utara.',a:['4','2'],ex:'Bunga A2, kasut E4. Dari A ke E = 4 petak ke timur. Dari baris 2 ke baris 4 = 2 petak ke utara.'},
{m:5,s:'8.2',k:'8.2.1',t:'padan',q:'Semua bermula di gerai jagung (B1). Padankan arahan dengan gerai yang dituju.',v:PASAR,p:[['3 ke utara','Sate'],['2 ke timur, 1 ke utara','Udang'],['1 ke barat, 4 ke utara','Baju'],['3 ke timur, 3 ke utara','Kasut']],x:['Belon'],ex:'Dari B1: B4 sate, D2 udang, A5 baju, E4 kasut.'},
{m:5,s:'8.2',k:'8.2.1',t:'garis',q:'Ah Seng mula di gerai sate. Dia bergerak 2 petak ke timur, kemudian 2 petak ke selatan.',v:PASAR,text:'Ah Seng kini berada di {*D2|B2|D3}. Dia sampai di gerai {*udang|belon|bunga}.',ex:'Sate B4 → 2 petak ke timur → D4 → 2 petak ke selatan → D2, iaitu gerai udang.'},
{m:5,s:'8.2',k:'8.2.1',t:'pilih',q:'Dompet Aiman tercicir 3 petak ke barat dan 1 petak ke utara dari gerai udang. Di manakah dompet itu?',v:PASAR,o:['A3','B3','C5','A1'],a:0,ex:'Udang D2 → 3 petak ke barat → A2 → 1 petak ke utara → A3.'},
{m:5,s:'8.2',k:'8.2.1',t:'isi',q:'Kumar mula di gerai baju. Dia bergerak 2 petak ke selatan, 2 petak ke timur, kemudian 1 petak lagi ke selatan. Nyatakan kedudukan Kumar sekarang.',v:PASAR,a:'C2',ex:'Baju A5 → 2 ke selatan → A3 → 2 ke timur → C3 → 1 ke selatan → C2.'}
]};
})();
