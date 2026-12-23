/* ================= KUIZLAH · UNIT 3: PECAHAN, PERPULUHAN DAN PERATUS =================
   Soalan BAHARU (bukan salinan latihan drag & drop) berdasarkan gaya Modul Masteri PBD Unit 3 (PDF 35–44, jawapan J PDF 93–100).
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
{s:'3.5',t:'garis',q:'Gariskan jawapan yang betul.',text:'Mei Ling ada 1/2 botol jus oren. Dia minum 1/8 botol. Baki jus ialah {1/8|*3/8|1/6|5/8} botol.',ex:'1/2 = 4/8. 4/8 − 1/8 = 3/8 botol.'}
]};
})();
