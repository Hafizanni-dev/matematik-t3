/* ================= KUIZLAH · UNIT 3: PECAHAN, PERPULUHAN DAN PERATUS =================
   Soalan BAHARU (bukan salinan latihan drag & drop) berdasarkan gaya Modul Masteri PBD Unit 3 (PDF 35–44, jawapan J PDF 93–100).
   5 MODUL × 22 SOALAN = 110. Setiap modul: 3.1 = 6, 3.2 = 5, 3.3 = 4, 3.4 = 3, 3.5 = 4; pilih 8, isi 6, padan 4, garis 4.
   Modul 1 (tanpa m): rajah 5. Modul 2–5 (m:2…5, setiap soalan berkod SP k; setiap modul meliputi semua 21 SP): rajah 9, 7, 7, 7.
   Had DSKP: penyebut hingga 10, tambah/tolak pecahan pasangan penyebut yang dibenarkan sahaja, perpuluhan 0.01–0.99, peratus 1%–100%.
   Format: lihat js/65-enjin-kuiz-langsung.js dan _alat/BRIEF-KUIZ-LANGSUNG.md */
(function(){
/* petak seratus: n petak berwarna (diisi lajur demi lajur) */
const ratus=(n,o={})=>{let b='';for(let i=0;i<100;i++){const c=Math.floor(i/10),r=i%10;b+=`<rect x="${2+c*10}" y="${2+r*10}" width="10" height="10" fill="${i<n?(o.warna||'#2E7BE6'):'#fff'}" stroke="#14233A" stroke-width="0.6"/>`;}
  b+=`<rect x="2" y="2" width="100" height="100" fill="none" stroke="#14233A" stroke-width="1.6"/>`;
  return `<svg class="klv" viewBox="0 0 104 104" style="max-width:${o.saiz||170}px" role="img" xmlns="http://www.w3.org/2000/svg">${b}</svg>`;};
/* kumpulan objek: n heksagon, k berlorek */
const kump=(n,k)=>{let b='';for(let i=0;i<n;i++){const cx=24+i*42,cy=26,p=[];for(let j=0;j<6;j++){const a=Math.PI/3*j;p.push((cx+18*Math.cos(a)).toFixed(1)+','+(cy+18*Math.sin(a)).toFixed(1));}
  b+=`<polygon points="${p.join(' ')}" fill="${i<k?'#F2B705':'#fff'}" stroke="#14233A" stroke-width="2"/>`;}
  return `<svg class="klv" viewBox="0 0 ${n*42+6} 52" style="max-width:${n*42+6}px" role="img" xmlns="http://www.w3.org/2000/svg">${b}</svg>`;};
/* teks tersembunyi: pengenal unik bagi pilihan/padanan bergambar */
const H=(h,t)=>h+'<span hidden>'+t+'</span>';
/* kumpulan emoji bercampur: emo(['🍎',3],['🍐',7]) */
const emo=(...g)=>`<div class="klv-emoji">${g.map(([e,n])=>`<span>${e}</span>`.repeat(n)).join('')}</div>`;
/* nombor bercampur: w bulatan penuh + satu bulatan p/s */
const bulat=(w,p,s)=>`<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">${KLV.pecahan(s,s,'bulat',{saiz:96}).repeat(w)}${KLV.pecahan(p,s,'bulat',{saiz:96})}</div>`;
/* dua rajah bersebelahan dengan label */
const dua=(a,b,la,lb)=>`<div style="display:flex;gap:16px;justify-content:center;align-items:flex-end;flex-wrap:wrap"><div style="text-align:center;width:130px">${a}<div><b>${la}</b></div></div><div style="text-align:center;width:130px">${b}<div><b>${lb}</b></div></div></div>`;
/* rajah bertindan (cth. dua jalur pecahan) */
const atas=(...r)=>`<div style="display:grid;gap:8px;justify-items:center">${r.join('')}</div>`;

window.__KL=window.__KL||{};window.__KL[3]={
SUBS:[['3.1','3.1 Pecahan'],['3.2','3.2 Perpuluhan'],['3.3','3.3 Peratus'],['3.4','3.4 Perkaitan'],['3.5','3.5 Penyelesaian masalah']],
Q:[
/* ---------- 3.1 Pecahan ---------- */
{s:'3.1',t:'pilih',q:'Pecahan manakah yang mewakili bahagian <b>berlorek</b> daripada kumpulan ini?',v:kump(7,4),o:['4/7','3/7','4/3','7/4'],a:0,ex:'Ada 7 heksagon (penyebut) dan 4 berlorek (pengangka). Pecahannya 4/7.'},
{s:'3.1',t:'garis',q:'Gariskan <b>semua</b> pecahan yang setara dengan <b>2/6</b>.',w:['1/3','3/9','2/3','1/6','4/9'],a:[0,1],ex:'2/6 = (2 ÷ 2)/(6 ÷ 2) = 1/3. 1/3 = (1 × 3)/(3 × 3) = 3/9.'},
{s:'3.1',t:'isi',q:'Permudahkan pecahan berikut kepada bentuk termudah.',v:KLV.pecahan(8,10,'segi'),text:'8/10 = {0}/{1}',a:['4','5'],ex:'Bahagi pengangka dan penyebut dengan 2: (8 ÷ 2)/(10 ÷ 2) = 4/5.'},
{s:'3.1',t:'padan',q:'Padankan nombor bercampur dengan pecahan tak wajar yang sama nilai.',p:[['1 3/4','7/4'],['2 1/3','7/3'],['1 5/6','11/6'],['3 1/2','7/2']],x:['5/4'],ex:'Darab nombor bulat dengan penyebut, tambah pengangka: 1 3/4 = (4 + 3)/4 = 7/4; 2 1/3 = (6 + 1)/3 = 7/3; 1 5/6 = 11/6; 3 1/2 = 7/2.'},
{s:'3.1',t:'pilih',q:'3/10 + 1/5 = ?<br>Beri jawapan dalam bentuk termudah.',o:['1/2','4/15','4/10','2/5'],a:0,ex:'1/5 = 2/10. 3/10 + 2/10 = 5/10. 5/10 = (5 ÷ 5)/(10 ÷ 5) = 1/2.'},
{s:'3.1',t:'isi',q:'Lengkapkan langkah tolak pecahan.',text:'7/10 − 2/5 = 7/10 − {0}/10 = {1}',a:['4','3/10'],ex:'2/5 = (2 × 2)/(5 × 2) = 4/10. 7/10 − 4/10 = 3/10.'},
/* ---------- 3.2 Perpuluhan ---------- */
{s:'3.2',t:'pilih',q:'Antara berikut, yang manakah <b>sifar perpuluhan sifar enam</b>?',o:['0.06','0.6','6.0','0.16'],a:0,ex:'Sifar perpuluhan sifar enam: digit persepuluh 0, digit perseratus 6, iaitu 0.06.'},
{s:'3.2',t:'pilih',q:'Perpuluhan manakah yang mewakili petak <b>berwarna</b>?',v:ratus(47),o:['0.47','0.53','4.7','47'],a:0,ex:'47 daripada 100 petak berwarna = 47/100 = 0.47.'},
{s:'3.2',t:'garis',q:'Gariskan jawapan yang betul.',text:'0.58 {*lebih kecil daripada|lebih besar daripada} 0.85.<br>0.3 {lebih kecil daripada|*lebih besar daripada} 0.29.',ex:'Banding digit persepuluh dahulu: 5 < 8, jadi 0.58 < 0.85. 0.3 = 0.30 dan 3 > 2, jadi 0.3 > 0.29.'},
{s:'3.2',t:'padan',q:'Padankan setiap ayat matematik dengan hasil tambahnya.',p:[['0.3 + 0.15','0.45'],['0.03 + 0.15','0.18'],['0.13 + 0.5','0.63']],x:['0.65'],ex:'Susun ikut nilai tempat: 0.30 + 0.15 = 0.45; 0.03 + 0.15 = 0.18; 0.13 + 0.50 = 0.63.'},
{s:'3.2',t:'pilih',q:'0.91 − 0.56 = ?',o:['0.35','0.45','0.47','1.47'],a:0,ex:'Pinjam 1 persepuluh: 11 − 6 = 5 perseratus, 8 − 5 = 3 persepuluh. 0.91 − 0.56 = 0.35.'},
/* ---------- 3.3 Peratus ---------- */
{s:'3.3',t:'pilih',q:'Berapakah peratus petak yang <b>berwarna</b>?',v:ratus(73,{warna:'#1FA37A'}),o:['73%','27%','7.3%','0.73%'],a:0,ex:'73 daripada 100 petak berwarna = 73%.'},
{s:'3.3',t:'padan',q:'Padankan peratus dengan cara menyebutnya.',p:[['9%','sembilan peratus'],['90%','sembilan puluh peratus'],['19%','sembilan belas peratus'],['100%','seratus peratus']],x:['sembilan perseratus'],ex:'% dibaca "peratus": 9% sembilan peratus, 90% sembilan puluh peratus, 19% sembilan belas peratus, 100% seratus peratus.'},
{s:'3.3',t:'isi',q:'Berapakah peratus petak yang <b>tidak</b> berwarna?',v:ratus(42,{warna:'#E8563A'}),a:'58',suf:'%',ex:'42 petak berwarna. Tidak berwarna = 100 − 42 = 58 petak = 58%.'},
{s:'3.3',k:'3.3.2',t:'pilih',q:'<b>Enam puluh lima peratus</b> ditulis menggunakan simbol sebagai …',o:['65%','6.5%','56%','65/10'],a:0,ex:'Tulis nombor 65, kemudian simbol % (dibaca peratus): 65%.'},
/* ---------- 3.4 Perkaitan ---------- */
{s:'3.4',t:'padan',q:'Padankan pecahan perseratus dengan perpuluhan yang sama nilai.',p:[['3/100','0.03'],['30/100','0.3'],['33/100','0.33'],['13/100','0.13']],x:['3.0'],ex:'3/100 = 0.03; 30/100 = 0.30 = 0.3; 33/100 = 0.33; 13/100 = 0.13.'},
{s:'3.4',t:'isi',q:'Lengkapkan.',text:'0.6 = {0}%<br>27% = {1} (perpuluhan)',a:['60','0.27'],ex:'0.6 = 0.60 = 60/100 = 60%. 27% = 27/100 = 0.27.'},
{s:'3.4',t:'garis',q:'Gariskan <b>semua</b> nilai yang sama dengan <b>25%</b>.',w:['0.25','2.5','25/100','0.52','5/100'],a:[0,2],ex:'25% = 25/100 = 0.25. 0.52 = 52% dan 5/100 = 5%.'},
/* ---------- 3.5 Penyelesaian masalah ---------- */
{s:'3.5',t:'pilih',q:'Cerita manakah yang sesuai dengan ayat matematik <b>0.85 m − 0.3 m</b>?',o:['Reben 0.85 m. Siti potong 0.3 m. Berapa baki reben?','Reben 0.85 m. Siti sambung 0.3 m lagi. Berapa panjang reben?','Ada reben 0.85 m dan reben 0.3 m. Berapa jumlah panjangnya?'],a:0,ex:'Tolak bermaksud mengambil atau memotong. 0.85 m − 0.3 m ialah baki reben selepas dipotong (0.55 m).'},
{s:'3.5',t:'isi',q:'Sebiji tembikai dipotong kepada 10 bahagian sama besar. Kumar makan <b>2/5</b> daripada tembikai itu. Berapa bahagian yang Kumar makan?',a:'4',suf:'bahagian',ex:'2/5 = (2 × 2)/(5 × 2) = 4/10. Kumar makan 4 bahagian.'},
{s:'3.5',t:'isi',q:'Ada 100 orang murid. <b>0.45</b> daripada mereka suka bola sepak, <b>30%</b> suka badminton dan selebihnya suka bola jaring. Berapa peratus suka bola jaring?',a:'25',suf:'%',ex:'0.45 = 45%. 45% + 30% = 75%. 100% − 75% = 25%.'},
{s:'3.5',t:'garis',q:'Gariskan jawapan yang betul.',text:'Mei Ling ada 1/2 botol jus oren. Dia minum 1/8 botol. Baki jus ialah {1/8|*3/8|1/6|5/8} botol.',ex:'1/2 = 4/8. 4/8 − 1/8 = 3/8 botol.'},

/* ===================== MODUL 2 ===================== */
/* ---------- 3.1 Pecahan ---------- */
{m:2,s:'3.1',k:'3.1.1',t:'pilih',q:'Dalam sebuah bekas ada guli merah dan guli biru. Apakah pecahan guli <b>biru</b> daripada semua guli?',v:emo(['🔴',5],['🔵',4]),o:['4/9','5/9','4/5','9/4'],a:0,ex:'Semua guli = 5 + 4 = 9 (penyebut). Guli biru = 4 (pengangka). Pecahannya 4/9.'},
{m:2,s:'3.1',k:'3.1.2',t:'garis',q:'Gariskan <b>semua</b> pecahan yang setara dengan <b>2/3</b>.',w:['4/6','6/9','3/4','2/6','4/9'],a:[0,1],ex:'2/3 = (2 × 2)/(3 × 2) = 4/6. 2/3 = (2 × 3)/(3 × 3) = 6/9. 2/6 = 1/3, bukan 2/3.'},
{m:2,s:'3.1',k:'3.1.3',t:'isi',q:'Tulis pecahan bahagian <b>berlorek</b> dalam bentuk termudah.',v:KLV.pecahan(6,9,'bulat'),text:'{0}/{1}',a:['2','3'],ex:'6 daripada 9 bahagian berlorek = 6/9. Bahagi dengan 3: (6 ÷ 3)/(9 ÷ 3) = 2/3.'},
{m:2,s:'3.1',k:'3.1.4',t:'pilih',q:'Apakah pecahan perseratus bagi petak yang <b>berwarna</b>?',v:ratus(29,{warna:'#8C5BE8'}),o:['29/100','71/100','29/10','2/9'],a:0,ex:'29 daripada 100 petak berwarna = 29/100 (dua puluh sembilan perseratus).'},
{m:2,s:'3.1',k:'3.1.5,3.1.6',t:'padan',q:'Hitung dan padankan dengan jawapan dalam bentuk termudah.',p:[['1/2 + 1/6','2/3'],['1/3 + 4/9','7/9'],['9/10 − 1/2','2/5'],['3/4 − 3/8','3/8']],x:['5/8'],ex:'1/2 = 3/6, 3/6 + 1/6 = 4/6 = 2/3. 1/3 = 3/9, 3/9 + 4/9 = 7/9. 1/2 = 5/10, 9/10 − 5/10 = 4/10 = 2/5. 3/4 = 6/8, 6/8 − 3/8 = 3/8.'},
{m:2,s:'3.1',k:'3.1.7',t:'pilih',q:'Gambar rajah menunjukkan satu nombor bercampur. Apakah pecahan tak wajar yang sama nilai?',v:bulat(2,3,4),o:['11/4','9/4','8/3','11/3'],a:0,ex:'2 bulatan penuh dan 3/4 = 2 3/4. 2 × 4 + 3 = 11, jadi 2 3/4 = 11/4.'},
/* ---------- 3.2 Perpuluhan ---------- */
{m:2,s:'3.2',k:'3.2.1',t:'padan',q:'Padankan perkataan dengan perpuluhan dalam angka.',p:[['sifar perpuluhan sifar tujuh','0.07'],['sifar perpuluhan tujuh','0.7'],['sifar perpuluhan tujuh satu','0.71'],['sifar perpuluhan satu tujuh','0.17']],x:['0.77'],ex:'Sebut digit selepas titik satu demi satu: 0.07 (sifar, tujuh), 0.7 (tujuh), 0.71 (tujuh, satu), 0.17 (satu, tujuh).'},
{m:2,s:'3.2',k:'3.2.2',t:'isi',q:'Tulis perpuluhan bagi petak yang <b>berwarna</b>.',v:ratus(64),a:'0.64',ex:'64 daripada 100 petak berwarna = 64/100 = 0.64.'},
{m:2,s:'3.2',k:'3.2.3',t:'garis',q:'Lihat dua titik pada garis nombor. Gariskan jawapan yang betul.',v:KLV.garisNombor(0.3,0.4,0.01,{tanda:{0.34:'•',0.38:'•'}}),text:'0.38 {*lebih besar daripada|lebih kecil daripada} 0.34.<br>Pada garis nombor, 0.38 terletak di sebelah {kiri|*kanan} 0.34.',ex:'Nombor di sebelah kanan pada garis nombor lebih besar. Persepuluh sama (3), perseratus 8 > 4, jadi 0.38 > 0.34.'},
{m:2,s:'3.2',k:'3.2.4',t:'pilih',q:'0.36 + 0.47 = ?',o:['0.83','0.73','0.11','0.93'],a:0,ex:'Perseratus: 6 + 7 = 13 (tulis 3, kumpul semula 1). Persepuluh: 3 + 4 + 1 = 8. Jawapan 0.83.'},
{m:2,s:'3.2',k:'3.2.5',t:'isi',q:'Hitung.',text:'0.8 − 0.35 = {0}',a:['0.45'],ex:'Tulis 0.8 sebagai 0.80. Perseratus: pinjam, 10 − 5 = 5. Persepuluh: 7 − 3 = 4. Jawapan 0.45.'},
/* ---------- 3.3 Peratus ---------- */
{m:2,s:'3.3',k:'3.3.3',t:'pilih',q:'Petak yang <b>berwarna</b> mewakili peratus …',v:ratus(18,{warna:'#1FA37A'}),o:['18%','82%','1.8%','81%'],a:0,ex:'18 daripada 100 petak berwarna = 18%.'},
{m:2,s:'3.3',k:'3.3.1,3.3.2',t:'garis',q:'Gariskan jawapan yang betul.',text:'Simbol {*%|#|&} dibaca {*peratus|perseratus|perpuluhan}.<br>34% dibaca {tiga empat peratus|*tiga puluh empat peratus}.',ex:'Simbol % dibaca "peratus". Baca nombornya seperti biasa: 34% = tiga puluh empat peratus.'},
{m:2,s:'3.3',k:'3.3.4',t:'isi',q:'Tulis <b>lapan puluh tujuh peratus</b> menggunakan simbol peratus.',a:'87|87%',suf:'%',ex:'Tulis nombor 87, kemudian simbol %: 87%.'},
{m:2,s:'3.3',k:'3.3.3',t:'padan',q:'Padankan petak seratus dengan peratus bahagian berwarna.',p:[[H(ratus(30,{saiz:76}),'30 petak'),'30%'],[H(ratus(9,{saiz:76}),'9 petak'),'9%'],[H(ratus(75,{saiz:76}),'75 petak'),'75%'],[H(ratus(100,{saiz:76}),'100 petak'),'100%']],x:['90%'],ex:'Kira petak berwarna: 3 lajur = 30%, 9 petak = 9%, 7 lajur dan 5 petak = 75%, semua petak = 100%.'},
/* ---------- 3.4 Perkaitan ---------- */
{m:2,s:'3.4',k:'3.4.1',t:'padan',q:'Padankan pecahan perseratus dengan perpuluhan yang sama nilai.',p:[['4/100','0.04'],['48/100','0.48'],['84/100','0.84'],['40/100','0.4']],x:['4.0'],ex:'4/100 = 0.04; 48/100 = 0.48; 84/100 = 0.84; 40/100 = 0.40 = 0.4.'},
{m:2,s:'3.4',k:'3.4.2',t:'isi',q:'Lengkapkan.',text:'63/100 = {0}%<br>8% = {1}/100',a:['63','8'],ex:'Peratus bermaksud per seratus: 63/100 = 63%. 8% = 8/100.'},
{m:2,s:'3.4',k:'3.4.3',t:'pilih',q:'Antara berikut, yang manakah sama nilai dengan <b>0.7</b>?',o:['70%','7%','0.7%','17%'],a:0,ex:'0.7 = 0.70 = 70/100 = 70%.'},
/* ---------- 3.5 Penyelesaian masalah ---------- */
{m:2,s:'3.5',k:'3.5.1',t:'pilih',q:'Cerita manakah yang sesuai dengan ayat matematik <b>0.25 ℓ + 0.4 ℓ</b>?',o:['Ali minum 0.25 ℓ susu pada waktu pagi dan 0.4 ℓ pada waktu petang. Berapa liter susu yang Ali minum?','Ali ada 0.4 ℓ susu. Dia minum 0.25 ℓ. Berapa liter susu yang tinggal?','Botol A ada 0.4 ℓ susu dan botol B ada 0.25 ℓ. Berapakah beza isi padunya?'],a:0,ex:'Tambah bermaksud jumlah. Susu pagi dan petang dijumlahkan: 0.25 ℓ + 0.40 ℓ = 0.65 ℓ.'},
{m:2,s:'3.5',k:'3.5.2',t:'isi',q:'Ada 10 biji kuih. <b>3/10</b> daripadanya kuih seri muka, <b>1/2</b> kuih lapis dan selebihnya karipap. Berapa biji karipap?',a:'2',suf:'biji',ex:'1/2 = 5/10. 3/10 + 5/10 = 8/10. Karipap = 10/10 − 8/10 = 2/10, iaitu 2 biji daripada 10 biji.'},
{m:2,s:'3.5',k:'3.5.2',t:'pilih',q:'Seutas tali panjangnya 0.95 m. Ravi memotong 0.38 m, kemudian 0.29 m lagi. Berapakah panjang tali yang tinggal?',o:['0.28 m','0.57 m','0.67 m','0.18 m'],a:0,ex:'0.95 − 0.38 = 0.57 m. 0.57 − 0.29 = 0.28 m. (0.67 m ialah jumlah tali yang dipotong.)'},
{m:2,s:'3.5',k:'3.5.2',t:'garis',q:'Ibu memotong sebiji kek kepada 8 bahagian sama besar. Bahagian <b>berlorek</b> telah dimakan. Kemudian, ayah makan <b>1/4</b> daripada kek itu. Gariskan jawapan yang betul.',v:KLV.pecahan(5,8,'bulat'),text:'Pecahan kek yang telah dimakan ialah {*7/8|6/8|6/12}.<br>Baki kek ialah {*1/8|3/8|2/8}.',ex:'Berlorek = 5/8. 1/4 = 2/8. 5/8 + 2/8 = 7/8 dimakan. Baki = 8/8 − 7/8 = 1/8.'},

/* ===================== MODUL 3 ===================== */
/* ---------- 3.1 Pecahan ---------- */
{m:3,s:'3.1',k:'3.1.1',t:'isi',q:'Apakah pecahan heksagon yang <b>tidak berlorek</b> daripada kumpulan ini?',v:kump(8,3),text:'{0}/{1}',a:['5','8'],ex:'Ada 8 heksagon. 3 berlorek, jadi 8 − 3 = 5 tidak berlorek. Pecahannya 5/8.'},
{m:3,s:'3.1',k:'3.1.2',t:'pilih',q:'Pecahan manakah yang setara dengan <b>3/5</b>?',o:['6/10','3/10','5/6','6/5'],a:0,ex:'3/5 = (3 × 2)/(5 × 2) = 6/10.'},
{m:3,s:'3.1',k:'3.1.3,3.1.5',t:'garis',q:'Gariskan jawapan yang betul.',text:'Bentuk termudah bagi 6/8 ialah {*3/4|3/8|2/4}.<br>1/2 + 1/10 = {2/12|*3/5|2/10} (bentuk termudah).',ex:'6/8 = (6 ÷ 2)/(8 ÷ 2) = 3/4. 1/2 = 5/10, 5/10 + 1/10 = 6/10 = 3/5.'},
{m:3,s:'3.1',k:'3.1.4',t:'isi',q:'Tulis pecahan perseratus bagi petak yang <b>tidak</b> berwarna.',v:ratus(35,{warna:'#8C5BE8'}),text:'{0}/100',a:['65'],ex:'35 petak berwarna. Tidak berwarna = 100 − 35 = 65 petak = 65/100.'},
{m:3,s:'3.1',k:'3.1.6',t:'pilih',q:'8/9 − 1/3 = ?',o:['5/9','7/6','7/9','1/2'],a:0,ex:'Tukar 1/3 kepada persembilan: 1/3 = 3/9. 8/9 − 3/9 = 5/9.'},
{m:3,s:'3.1',k:'3.1.7',t:'padan',q:'Padankan pecahan tak wajar dengan nombor bercampur yang sama nilai.',p:[['9/2','4 1/2'],['8/3','2 2/3'],['13/5','2 3/5'],['11/10','1 1/10']],x:['3 1/5'],ex:'9 ÷ 2 = 4 baki 1 → 4 1/2. 8 ÷ 3 = 2 baki 2 → 2 2/3. 13 ÷ 5 = 2 baki 3 → 2 3/5. 11 ÷ 10 = 1 baki 1 → 1 1/10.'},
/* ---------- 3.2 Perpuluhan ---------- */
{m:3,s:'3.2',k:'3.2.1',t:'pilih',q:'Antara berikut, yang manakah <b>sifar perpuluhan lima sembilan</b>?',o:['0.59','0.95','5.9','0.509'],a:0,ex:'Sifar perpuluhan lima sembilan: digit persepuluh 5 dan digit perseratus 9, iaitu 0.59.'},
{m:3,s:'3.2',k:'3.2.2',t:'pilih',q:'Petak seratus manakah yang mewakili <b>0.3</b>?',o:[H(ratus(30,{saiz:100}),'30 petak'),H(ratus(3,{saiz:100}),'3 petak'),H(ratus(33,{saiz:100}),'33 petak')],a:0,ex:'0.3 = 0.30 = 30/100. Warnakan 30 petak (3 lajur penuh).'},
{m:3,s:'3.2',k:'3.2.3',t:'garis',q:'Gariskan <b>semua</b> perpuluhan yang <b>lebih besar</b> daripada 0.5.',v:KLV.garisNombor(0,1,0.1,{tanda:{0.5:'•'}}),w:['0.48','0.6','0.05','0.51','0.39'],a:[1,3],ex:'0.5 = 0.50. 0.6 (0.60) dan 0.51 lebih besar. 0.48, 0.05 dan 0.39 lebih kecil kerana digit persepuluhnya kurang daripada 5.'},
{m:3,s:'3.2',k:'3.2.4',t:'isi',q:'Hitung.',text:'0.58 + 0.27 = {0}',a:['0.85'],ex:'Perseratus: 8 + 7 = 15 (tulis 5, kumpul semula 1). Persepuluh: 5 + 2 + 1 = 8. Jawapan 0.85.'},
{m:3,s:'3.2',k:'3.2.5',t:'padan',q:'Hitung dan padankan dengan hasil tolaknya. Awas nilai tempat!',p:[['0.9 − 0.4','0.5'],['0.9 − 0.04','0.86'],['0.94 − 0.4','0.54'],['0.49 − 0.09','0.4']],x:['0.45'],ex:'0.90 − 0.40 = 0.50; 0.90 − 0.04 = 0.86; 0.94 − 0.40 = 0.54; 0.49 − 0.09 = 0.40.'},
/* ---------- 3.3 Peratus ---------- */
{m:3,s:'3.3',k:'3.3.1,3.3.4',t:'padan',q:'Padankan cara menyebut dengan peratus.',p:[['empat puluh peratus','40%'],['empat peratus','4%'],['empat belas peratus','14%'],['empat puluh satu peratus','41%']],x:['44%'],ex:'empat puluh = 40, empat = 4, empat belas = 14, empat puluh satu = 41. Tambah simbol %.'},
{m:3,s:'3.3',k:'3.3.2',t:'pilih',q:'Simbol <b>%</b> dibaca "peratus". Peratus bermaksud bilangan bahagian daripada …',o:['100 bahagian','10 bahagian','1 000 bahagian','1 bahagian'],a:0,ex:'Peratus = per seratus. 1% ialah 1 bahagian daripada 100 bahagian.'},
{m:3,s:'3.3',k:'3.3.3',t:'isi',q:'Berapakah peratus petak yang <b>berwarna</b>?',v:ratus(91,{warna:'#3BB8D6'}),a:'91|91%',suf:'%',ex:'9 lajur penuh (90) dan 1 petak = 91 petak daripada 100 = 91%.'},
{m:3,s:'3.3',k:'3.3.4,3.3.3',t:'garis',q:'Gariskan jawapan yang betul.',text:'Petak seratus yang <b>semua</b> petaknya berwarna mewakili {10%|*100%|1%}.<br><b>Satu peratus</b> ditulis {*1%|100%|0.1%}.',ex:'Semua 100 petak = 100/100 = 100%. Satu peratus = 1 daripada 100 = 1%.'},
/* ---------- 3.4 Perkaitan ---------- */
{m:3,s:'3.4',k:'3.4.3',t:'padan',q:'Padankan perpuluhan dengan peratus yang sama nilai.',p:[['0.02','2%'],['0.2','20%'],['0.25','25%'],['0.52','52%']],x:['22%'],ex:'0.02 = 2/100 = 2%; 0.2 = 0.20 = 20%; 0.25 = 25%; 0.52 = 52%.'},
{m:3,s:'3.4',k:'3.4.2',t:'pilih',q:'Tukarkan <b>7/100</b> kepada peratus.',v:ratus(7,{warna:'#E36AA4'}),o:['7%','70%','0.07%','17%'],a:0,ex:'7/100 bermaksud 7 daripada 100 = 7%.'},
{m:3,s:'3.4',k:'3.4.1',t:'isi',q:'Lengkapkan.',text:'0.09 = {0}/100<br>72/100 = {1} (perpuluhan)',a:['9','0.72'],ex:'0.09 = 9 perseratus = 9/100. 72/100 = 72 perseratus = 0.72.'},
/* ---------- 3.5 Penyelesaian masalah ---------- */
{m:3,s:'3.5',k:'3.5.1',t:'garis',q:'Lengkapkan cerita bagi ayat matematik <b>4/5 − 3/10</b>.',text:'Siti ada 4/5 meter reben. Dia {*menggunakan|membeli lagi} 3/10 meter reben untuk membalut hadiah. Baki reben ialah {*1/2|1/5|1/10} meter.',ex:'Tolak bermaksud berkurang (menggunakan). 4/5 = 8/10. 8/10 − 3/10 = 5/10 = 1/2 meter.'},
{m:3,s:'3.5',k:'3.5.2',t:'pilih',q:'Encik Lim menanam 100 batang pokok. <b>3/10</b> daripadanya pokok durian, <b>0.52</b> pokok rambutan dan selebihnya pokok manggis. Berapa peratus pokok manggis?',o:['18%','82%','48%','70%'],a:0,ex:'3/10 = 30/100 = 30%. 0.52 = 52%. 30% + 52% = 82%. Manggis = 100% − 82% = 18%.'},
{m:3,s:'3.5',k:'3.5.2',t:'isi',q:'Botol A berisi 0.65 ℓ jus. Botol B berisi 0.28 ℓ jus <b>kurang</b> daripada botol A. Berapakah isi padu jus dalam botol B?',a:'0.37',suf:'ℓ',ex:'Kurang daripada → tolak. 0.65 − 0.28 = 0.37 ℓ.'},
{m:3,s:'3.5',k:'3.5.2',t:'pilih',q:'Sebiji kek lapis dipotong kepada 6 bahagian sama besar. Amin makan bahagian <b>berlorek</b>. Kakak makan <b>1/3</b> daripada kek itu. Berapakah pecahan kek yang dimakan oleh mereka? (bentuk termudah)',v:KLV.pecahan(2,6,'segi'),o:['2/3','3/9','1/2','4/9'],a:0,ex:'Amin = 2/6. Kakak = 1/3 = 2/6. 2/6 + 2/6 = 4/6 = 2/3.'},

/* ===================== MODUL 4 ===================== */
/* ---------- 3.1 Pecahan ---------- */
{m:4,s:'3.1',k:'3.1.1',t:'padan',q:'Dalam sebuah bakul ada epal, pear dan oren. Padankan buah dengan pecahannya daripada semua buah.',v:emo(['🍎',2],['🍐',5],['🍊',3]),p:[['epal','2/10'],['pear','5/10'],['oren','3/10']],x:['3/7'],ex:'Semua buah = 2 + 5 + 3 = 10. Epal 2/10, pear 5/10, oren 3/10.'},
{m:4,s:'3.1',k:'3.1.2,3.1.3',t:'isi',q:'Lengkapkan. Jalur pecahan di bawah menunjukkan 3/4 dan perlapannya.',v:atas(KLV.pecahan(3,4,'segi'),KLV.pecahan(6,8,'segi')),text:'3/4 = {0}/8<br>Bentuk termudah bagi 4/10:<br>4/10 = {1}/{2}',a:['6','2','5'],ex:'3/4 = (3 × 2)/(4 × 2) = 6/8. 4/10 = (4 ÷ 2)/(10 ÷ 2) = 2/5.'},
{m:4,s:'3.1',k:'3.1.7',t:'pilih',q:'Apakah nombor bercampur yang ditunjukkan oleh bahagian berlorek?',v:bulat(1,2,5),o:['1 2/5','2 2/5','1 3/5','2 1/5'],a:0,ex:'1 bulatan penuh dan 2 daripada 5 bahagian berlorek = 1 2/5.'},
{m:4,s:'3.1',k:'3.1.4',t:'padan',q:'Padankan cara menyebut dengan pecahan perseratus.',p:[['dua puluh perseratus','20/100'],['dua perseratus','2/100'],['dua puluh dua perseratus','22/100'],['dua belas perseratus','12/100']],x:['2/10'],ex:'Perseratus bermaksud penyebut 100: 20/100, 2/100, 22/100, 12/100.'},
{m:4,s:'3.1',k:'3.1.5',t:'pilih',q:'1/3 + 1/6 = ?<br>Beri jawapan dalam bentuk termudah.',o:['1/2','2/9','2/6','1/3'],a:0,ex:'1/3 = 2/6. 2/6 + 1/6 = 3/6. 3/6 = (3 ÷ 3)/(6 ÷ 3) = 1/2.'},
{m:4,s:'3.1',k:'3.1.6',t:'garis',q:'Gariskan jawapan yang betul.',text:'5/6 − 1/2 = 5/6 − {*3/6|1/6|2/6} = {*1/3|2/3|1/4} (bentuk termudah)',ex:'1/2 = 3/6. 5/6 − 3/6 = 2/6. 2/6 = (2 ÷ 2)/(6 ÷ 2) = 1/3.'},
/* ---------- 3.2 Perpuluhan ---------- */
{m:4,s:'3.2',k:'3.2.1',t:'isi',q:'Tulis <b>sifar perpuluhan sifar tiga</b> dalam angka.',a:'0.03',ex:'Digit persepuluh 0 dan digit perseratus 3: 0.03.'},
{m:4,s:'3.2',k:'3.2.2',t:'pilih',q:'Petak yang <b>berwarna</b> mewakili perpuluhan …',v:ratus(80,{warna:'#F2B705'}),o:['0.8','0.08','8.0','0.2'],a:0,ex:'8 lajur penuh = 80 petak = 80/100 = 0.80 = 0.8.'},
{m:4,s:'3.2',k:'3.2.3',t:'pilih',q:'Antara berikut, perpuluhan manakah yang <b>paling besar</b>?',o:['0.7','0.69','0.07','0.67'],a:0,ex:'0.7 = 0.70. Bandingkan persepuluh: 7, 6, 0, 6. Bagi 0.70 dan 0.69, persepuluh 7 > 6, jadi 0.7 paling besar.'},
{m:4,s:'3.2',k:'3.2.4',t:'garis',q:'Gariskan <b>semua</b> ayat matematik yang hasil tambahnya <b>0.6</b>.',w:['0.25 + 0.35','0.4 + 0.2','0.33 + 0.37','0.5 + 0.01','0.18 + 0.42'],a:[0,1,4],ex:'0.25 + 0.35 = 0.60; 0.4 + 0.2 = 0.6; 0.18 + 0.42 = 0.60. 0.33 + 0.37 = 0.70 dan 0.5 + 0.01 = 0.51.'},
{m:4,s:'3.2',k:'3.2.5',t:'isi',q:'Hitung.',text:'0.72 − 0.48 = {0}',a:['0.24'],ex:'Perseratus: pinjam, 12 − 8 = 4. Persepuluh: 6 − 4 = 2. Jawapan 0.24.'},
/* ---------- 3.3 Peratus ---------- */
{m:4,s:'3.3',k:'3.3.1',t:'pilih',q:'Bagaimanakah <b>56%</b> disebut?',o:['lima puluh enam peratus','lima enam peratus','enam puluh lima peratus','sifar perpuluhan lima enam'],a:0,ex:'Baca nombor seperti biasa, kemudian sebut "peratus": lima puluh enam peratus.'},
{m:4,s:'3.3',k:'3.3.3,3.3.4',t:'isi',q:'Bahagian berwarna ialah 60%. Berapa peratus lagi perlu diwarnakan supaya semua petak berwarna (100%)?',v:ratus(60,{warna:'#1FA37A'}),a:'40|40%',suf:'%',ex:'Semua petak = 100%. 100% − 60% = 40% (40 petak lagi).'},
{m:4,s:'3.3',k:'3.3.2',t:'isi',q:'Taip <b>simbol</b> yang dibaca "peratus".',a:'%',ex:'Simbol peratus ialah %. Contoh: 25% dibaca dua puluh lima peratus.'},
{m:4,s:'3.3',k:'3.3.3',t:'padan',q:'Setiap petak seratus mempunyai 100 petak kecil. Padankan bilangan petak berwarna dengan peratusnya.',p:[['12 petak','12%'],['21 petak','21%'],['2 petak','2%'],['semua petak','100%']],x:['20%'],ex:'n petak daripada 100 = n%. 12 petak = 12%, 21 petak = 21%, 2 petak = 2%, semua (100) petak = 100%.'},
/* ---------- 3.4 Perkaitan ---------- */
{m:4,s:'3.4',k:'3.4.1',t:'pilih',q:'<b>0.15</b> sama nilai dengan pecahan perseratus …',o:['15/100','15/10','51/100','1/5'],a:0,ex:'0.15 = 15 perseratus = 15/100.'},
{m:4,s:'3.4',k:'3.4.2',t:'padan',q:'Padankan pecahan perseratus dengan peratus yang sama nilai.',p:[['1/100','1%'],['10/100','10%'],['100/100','100%'],['11/100','11%']],x:['0.1%'],ex:'n/100 = n%: 1/100 = 1%, 10/100 = 10%, 100/100 = 100%, 11/100 = 11%.'},
{m:4,s:'3.4',k:'3.4.3',t:'garis',q:'Gariskan jawapan yang betul.',text:'0.03 = {*3%|30%|0.3%}<br>90% = {0.09|*0.9|9.0}',ex:'0.03 = 3/100 = 3%. 90% = 90/100 = 0.90 = 0.9.'},
/* ---------- 3.5 Penyelesaian masalah ---------- */
{m:4,s:'3.5',k:'3.5.1',t:'pilih',q:'Bekas ibu berisi 0.9 kg gula. Ibu menggunakan 0.45 kg gula untuk membuat kuih. Ayat matematik manakah yang sesuai dengan cerita ini?',o:['0.9 kg − 0.45 kg','0.9 kg + 0.45 kg','0.45 kg − 0.9 kg'],a:0,ex:'Gula digunakan, jadi berkurang: tolak. 0.90 kg − 0.45 kg = 0.45 kg gula tinggal.'},
{m:4,s:'3.5',k:'3.5.2',t:'isi',q:'Carta palang menunjukkan buah kegemaran <b>100</b> orang murid. Berapa peratus murid yang memilih durian <b>atau</b> rambutan?',v:KLV.palang([['Durian',30],['Manggis',50],['Rambutan',20]],{langkah:10,paksi:'Bilangan murid'}),a:'50|50%',suf:'%',ex:'Durian 30 + rambutan 20 = 50 orang daripada 100 = 50%.'},
{m:4,s:'3.5',k:'3.5.2',t:'pilih',q:'Ani membeli <b>1/2</b> kg tepung. Dia menggunakan <b>1/10</b> kg untuk membuat roti. Berapa kg tepung yang tinggal? (bentuk termudah)',o:['2/5','3/5','1/5','1/4'],a:0,ex:'1/2 = 5/10. 5/10 − 1/10 = 4/10 = 2/5 kg.'},
{m:4,s:'3.5',k:'3.5.2',t:'garis',q:'Ada 10 biji kek cawan. Mei Ling makan <b>2/10</b> daripadanya. Ravi makan <b>1/5</b> daripadanya. Gariskan jawapan yang betul.',v:KLV.gambar('🧁',10,{baris:5}),text:'Ravi makan {*2|5|1} biji kek cawan.<br>Baki kek cawan ialah {*6|7|4} biji.',ex:'1/5 = 2/10, jadi Ravi makan 2 biji. Mei Ling makan 2 biji. Baki = 10 − 2 − 2 = 6 biji.'},

/* ===================== MODUL 5 ===================== */
/* ---------- 3.1 Pecahan ---------- */
{m:5,s:'3.1',k:'3.1.1',t:'pilih',q:'Apakah pecahan <b>basikal</b> daripada semua kenderaan?',v:emo(['🚗',4],['🚌',2],['🚲',2]),o:['2/8','2/6','6/8','8/2'],a:0,ex:'Semua kenderaan = 4 + 2 + 2 = 8. Basikal = 2. Pecahannya 2/8.'},
{m:5,s:'3.1',k:'3.1.2',t:'padan',q:'Padankan setiap pecahan dengan pecahan yang setara.',p:[['4/5','8/10'],['1/4','2/8'],['1/2','3/6'],['1/3','2/6']],x:['3/8'],ex:'Darab pengangka dan penyebut dengan 2 atau 3: 4/5 = 8/10, 1/4 = 2/8, 1/2 = 3/6, 1/3 = 2/6.'},
{m:5,s:'3.1',k:'3.1.3',t:'isi',q:'Tulis pecahan bahagian <b>berlorek</b> dalam bentuk termudah.',v:KLV.pecahan(2,10,'segi',{warna:'#3BB8D6'}),text:'{0}/{1}',a:['1','5'],ex:'2 daripada 10 bahagian berlorek = 2/10. (2 ÷ 2)/(10 ÷ 2) = 1/5.'},
{m:5,s:'3.1',k:'3.1.4,3.1.7',t:'garis',q:'Gariskan jawapan yang betul.',text:'<b>Tiga puluh lima perseratus</b> ditulis {*35/100|35/10|53/100}.<br>Pecahan tak wajar bagi 2 3/5 ialah {*13/5|11/5|23/5}.',ex:'Tiga puluh lima perseratus = 35/100. 2 3/5 = (2 × 5 + 3)/5 = 13/5.'},
{m:5,s:'3.1',k:'3.1.5',t:'isi',q:'Lengkapkan.',text:'2/9 + 1/3 = 2/9 + {0}/9 = {1}/9',a:['3','5'],ex:'1/3 = (1 × 3)/(3 × 3) = 3/9. 2/9 + 3/9 = 5/9.'},
{m:5,s:'3.1',k:'3.1.6',t:'pilih',q:'7/8 − 1/2 = ?',o:['3/8','6/6','6/8','5/8'],a:0,ex:'1/2 = 4/8. 7/8 − 4/8 = 3/8. (Jangan tolak penyebut: 6/6 salah.)'},
/* ---------- 3.2 Perpuluhan ---------- */
{m:5,s:'3.2',k:'3.2.1',t:'garis',q:'Gariskan <b>semua</b> perpuluhan yang mempunyai digit <b>4</b> di tempat <b>perseratus</b>.',w:['0.04','0.4','0.14','0.41','0.44'],a:[0,2,4],ex:'Digit perseratus ialah digit kedua selepas titik: 0.04, 0.14 dan 0.44. Bagi 0.4 dan 0.41, digit 4 di tempat persepuluh.'},
{m:5,s:'3.2',k:'3.2.2',t:'isi',q:'Tulis perpuluhan bagi petak yang <b>berwarna</b>.',v:ratus(9,{warna:'#E8563A'}),a:'0.09',ex:'9 daripada 100 petak = 9/100 = 0.09.'},
{m:5,s:'3.2',k:'3.2.3',t:'pilih',q:'Petak seratus A dan B diwarnakan. Pernyataan manakah yang betul?',v:dua(ratus(42,{saiz:120}),ratus(24,{saiz:120,warna:'#1FA37A'}),'A','B'),o:['0.42 > 0.24','0.42 < 0.24','0.42 = 0.24'],a:0,ex:'A = 42 petak = 0.42. B = 24 petak = 0.24. Persepuluh 4 > 2, jadi 0.42 > 0.24.'},
{m:5,s:'3.2',k:'3.2.4',t:'padan',q:'Hitung dan padankan dengan hasil tambahnya.',p:[['0.5 + 0.07','0.57'],['0.05 + 0.7','0.75'],['0.5 + 0.17','0.67'],['0.15 + 0.7','0.85']],x:['0.12'],ex:'Jajarkan titik perpuluhan: 0.50 + 0.07 = 0.57; 0.05 + 0.70 = 0.75; 0.50 + 0.17 = 0.67; 0.15 + 0.70 = 0.85.'},
{m:5,s:'3.2',k:'3.2.5',t:'pilih',q:'Berapakah beza antara <b>0.8</b> dan <b>0.26</b>?',o:['0.54','0.66','0.64','1.06'],a:0,ex:'0.80 − 0.26: perseratus pinjam, 10 − 6 = 4; persepuluh 7 − 2 = 5. Jawapan 0.54.'},
/* ---------- 3.3 Peratus ---------- */
{m:5,s:'3.3',k:'3.3.1,3.3.4',t:'isi',q:'Tulis <b>sembilan puluh sembilan peratus</b> menggunakan simbol peratus.',a:'99|99%',suf:'%',ex:'sembilan puluh sembilan = 99. Tambah simbol %: 99%.'},
{m:5,s:'3.3',k:'3.3.3',t:'pilih',q:'Berapakah peratus petak yang <b>tidak</b> berwarna?',v:ratus(66,{warna:'#E36AA4'}),o:['34%','66%','44%','3.4%'],a:0,ex:'66 petak berwarna. Tidak berwarna = 100 − 66 = 34 petak = 34%.'},
{m:5,s:'3.3',k:'3.3.2,3.3.1',t:'garis',q:'Ahmad mendapat 85 markah daripada 100 markah. Gariskan jawapan yang betul.',text:'Markahnya boleh ditulis sebagai {*85%|85#|8.5%}.<br>Markah itu dibaca {lapan lima peratus|*lapan puluh lima peratus}.',ex:'85 daripada 100 = 85%. Simbol % dibaca peratus: lapan puluh lima peratus.'},
{m:5,s:'3.3',k:'3.3.4',t:'pilih',q:'Semua petak dalam sebuah petak seratus diwarnakan. Peratus petak berwarna ialah …',o:['100%','10%','1%','1 000%'],a:0,ex:'100 daripada 100 petak = 100/100 = 100%.'},
/* ---------- 3.4 Perkaitan ---------- */
{m:5,s:'3.4',k:'3.4.1',t:'isi',q:'Lengkapkan.',text:'0.6 = {0}/100<br>11/100 = {1} (perpuluhan)',a:['60','0.11'],ex:'0.6 = 0.60 = 60/100. 11/100 = 11 perseratus = 0.11.'},
{m:5,s:'3.4',k:'3.4.2',t:'padan',q:'Padankan pecahan perseratus dengan peratus yang sama nilai.',p:[['45/100','45%'],['4/100','4%'],['54/100','54%'],['40/100','40%']],x:['4.5%'],ex:'n/100 = n%: 45/100 = 45%, 4/100 = 4%, 54/100 = 54%, 40/100 = 40%.'},
{m:5,s:'3.4',k:'3.4.3',t:'pilih',q:'<b>0.62</b> sama nilai dengan …',o:['62%','6.2%','26%','0.62%'],a:0,ex:'0.62 = 62/100 = 62%.'},
/* ---------- 3.5 Penyelesaian masalah ---------- */
{m:5,s:'3.5',k:'3.5.1',t:'padan',q:'Padankan cerita dengan ayat matematik yang sesuai.',p:[['Siti ada 3/4 kek. Dia makan 1/8 kek.','3/4 − 1/8'],['Siti makan 3/4 kek, kemudian 1/8 kek lagi.','3/4 + 1/8'],['70% murid hadir. Berapa peratus tidak hadir?','100% − 70%']],x:['70% − 100%'],ex:'Makan daripada kek yang ada → tolak (3/4 − 1/8 = 5/8). Makan lagi → jumlah, tambah (3/4 + 1/8 = 7/8). Tidak hadir = 100% − 70% = 30%.'},
{m:5,s:'3.5',k:'3.5.2',t:'pilih',q:'Sebatang coklat dibahagi kepada 10 bahagian sama besar. Daniel makan bahagian <b>berlorek</b>. Adiknya makan <b>2/5</b> daripada coklat itu. Berapakah pecahan coklat yang tinggal?',v:KLV.pecahan(3,10,'segi',{warna:'#8A6A3B'}),o:['3/10','7/10','5/10','1/5'],a:0,ex:'Daniel = 3/10. 2/5 = 4/10. Dimakan = 3/10 + 4/10 = 7/10. Tinggal = 10/10 − 7/10 = 3/10.'},
{m:5,s:'3.5',k:'3.5.2',t:'isi',q:'Beg Arif <b>0.35 kg lebih berat</b> daripada beg Ben. Jisim beg Ben ialah 0.6 kg. Berapakah jisim beg Arif?',a:'0.95',suf:'kg',ex:'Lebih berat → tambah. 0.60 + 0.35 = 0.95 kg.'},
{m:5,s:'3.5',k:'3.5.2',t:'garis',q:'Ada <b>100</b> biji guli di dalam sebuah balang. Jadual menunjukkan bilangan guli mengikut warna. Gariskan jawapan yang betul.',v:KLV.jadual([['Warna guli','Bilangan'],['Merah','32'],['Biru','41'],['Hijau','?']]),text:'Peratus guli merah ialah {*32%|0.32%|68%}.<br>Peratus guli hijau ialah {*27%|73%|37%}.',ex:'Merah 32 daripada 100 = 32%. Hijau = 100 − 32 − 41 = 27 biji = 27%. (73% ialah merah dan biru.)'}
]};
})();
