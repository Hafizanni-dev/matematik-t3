/* ================= KUIZLAH · UNIT 6: PANJANG, JISIM DAN ISI PADU CECAIR =================
   Soalan BAHARU (bukan salinan latihan drag & drop) berdasarkan gaya Modul Masteri PBD Unit 6 (PDF 64–71; jawapan J6–J7).
   Format: lihat js/65-enjin-kuiz-langsung.js dan _alat/BRIEF-KUIZ-LANGSUNG.md */
window.__KL=window.__KL||{};window.__KL[6]=(function(){
const PQ=(a,b)=>`<div style="display:flex;gap:18px;justify-content:center;align-items:flex-end;text-align:center"><div>${KLV.silinder(a,1000,{unit:'mℓ',langkah:50,saiz:120})}<b>P</b></div><div>${KLV.silinder(b,1000,{unit:'mℓ',langkah:50,saiz:120})}<b>Q</b></div></div>`;
return {
SUBS:[['6.1','6.1 Panjang'],['6.2','6.2 Jisim'],['6.3','6.3 Isi padu cecair'],['6.4','6.4 Penyelesaian masalah']],
Q:[
/* 6.1 Panjang */
{s:'6.1',t:'isi',q:'Tukar unit panjang. (1 m = 100 cm)',text:'5 m 8 cm = {0} cm<br>3 470 cm = {1} m {2} cm',a:['508','34','70'],ex:'5 m 8 cm = 500 + 8 = 508 cm. 3 470 ÷ 100 = 34 baki 70, jadi 34 m 70 cm.'},
{s:'6.1',t:'garis',q:'Gariskan <b>semua</b> panjang yang sama dengan <b>6 m 5 cm</b>.',w:['605 cm','650 cm','65 cm','600 cm + 5 cm','6 005 cm'],a:[0,3],ex:'6 m 5 cm = 600 cm + 5 cm = 605 cm. 650 cm = 6 m 50 cm (bukan 6 m 5 cm).'},
{s:'6.1',t:'pilih',q:'3 m 56 cm + 1 m 72 cm + 2 m 9 cm = ?',o:['7 m 37 cm','6 m 37 cm','6 m 47 cm','8 m 37 cm'],a:0,ex:'56 + 72 + 9 = 137 cm = 1 m 37 cm. 3 + 1 + 2 + 1 = 7 m. Jawapan: 7 m 37 cm.'},
{s:'6.1',t:'isi',q:'Tolak. (Pinjam 1 m = 100 cm jika perlu.)',text:'24 m 15 cm − 8 m 47 cm = {0} m {1} cm',a:['15','68'],ex:'15 cm tidak cukup. Pinjam 1 m: 23 m 115 cm. 115 − 47 = 68 cm; 23 − 8 = 15 m. Jawapan: 15 m 68 cm.'},
{s:'6.1',t:'isi',q:'Pembaris menunjukkan panjang sebatang pensel. Aiman menyusun <b>8</b> batang pensel yang sama dari hujung ke hujung. Berapakah jumlah panjangnya?',v:KLV.pembaris(13,{maks:15,objek:'✏️'}),text:'8 × 13 cm = {0} cm = {1} m {2} cm',a:['104','1','4'],ex:'Pensel 13 cm. 8 × 13 = 104 cm = 100 cm + 4 cm = 1 m 4 cm.'},
{s:'6.1',t:'padan',q:'Padankan setiap ayat matematik dengan jawapannya.',p:[['4 × 25 cm','1 m'],['2 m 40 cm ÷ 3','80 cm'],['96 cm ÷ 4','24 cm'],['5 × 1 m 20 cm','6 m']],x:['1 m 20 cm'],ex:'4 × 25 = 100 cm = 1 m; 240 ÷ 3 = 80 cm; 96 ÷ 4 = 24 cm; 5 × 120 = 600 cm = 6 m.'},
/* 6.2 Jisim */
{s:'6.2',t:'padan',q:'Padankan jisim yang sama. (1 kg = 1 000 g)',p:[['2 kg 50 g','2 050 g'],['2 kg 500 g','2 500 g'],['5 kg','5 000 g'],['2 kg 5 g','2 005 g']],x:['250 g'],ex:'2 kg = 2 000 g. 2 000 + 50 = 2 050 g; 2 000 + 500 = 2 500 g; 5 × 1 000 = 5 000 g; 2 000 + 5 = 2 005 g.'},
{s:'6.2',t:'isi',q:'Penimbang menunjukkan jisim sebiji tembikai. Lengkapkan.',v:KLV.dail(1.4,5,{unit:'kg',langkah:1}),text:'Jisim tembikai = {0} kg {1} g = {2} g',a:['1','400','1 400'],ex:'1 kg dibahagi kepada 5 senggatan kecil, setiap satu 200 g. Jarum melepasi 1 kg sebanyak 2 senggatan: 1 kg 400 g = 1 400 g.'},
{s:'6.2',t:'pilih',q:'1 kg 745 g + 2 kg 380 g = ?',o:['4 kg 125 g','3 kg 125 g','4 kg 25 g','5 kg 125 g'],a:0,ex:'745 + 380 = 1 125 g = 1 kg 125 g. 1 + 2 + 1 = 4 kg. Jawapan: 4 kg 125 g.'},
{s:'6.2',t:'garis',q:'Gariskan jawapan yang betul.',text:'7 kg 40 g − 3 kg 275 g = {*3|4|2} kg {235|*765|775} g',ex:'40 g tidak cukup. Pinjam 1 kg: 6 kg 1 040 g. 1 040 − 275 = 765 g; 6 − 3 = 3 kg. Jawapan: 3 kg 765 g.'},
{s:'6.2',t:'padan',q:'Padankan setiap ayat matematik dengan jawapannya.',p:[['3 × 2 kg 450 g','7 kg 350 g'],['5 × 600 g','3 kg'],['4 kg 800 g ÷ 6','800 g'],['2 kg 100 g ÷ 3','700 g']],x:['6 kg 350 g'],ex:'3 × 2 450 = 7 350 g = 7 kg 350 g; 5 × 600 = 3 000 g = 3 kg; 4 800 ÷ 6 = 800 g; 2 100 ÷ 3 = 700 g.'},
{s:'6.2',t:'pilih',q:'6 kg 300 g ÷ 4 = ?',o:['1 kg 575 g','1 kg 75 g','1 kg 525 g','2 kg 75 g'],a:0,ex:'6 kg ÷ 4 = 1 kg baki 2 kg. 2 kg = 2 000 g; 2 000 + 300 = 2 300 g; 2 300 ÷ 4 = 575 g. Jawapan: 1 kg 575 g.'},
{s:'6.2',k:'6.2.2',t:'isi',q:'Tambah tiga ukuran jisim.',text:'1 kg 350 g + 2 kg 900 g + 480 g = {0} kg {1} g',a:['4','730'],ex:'350 + 900 + 480 = 1 730 g = 1 kg 730 g. 1 + 2 + 1 = 4 kg. Jawapan: 4 kg 730 g.'},
{s:'6.2',k:'6.2.3',t:'pilih',q:'Sebuah kotak berisi <b>5 kg</b> buah. Mak Cik Ros mengambil <b>1 kg 250 g</b> buah, kemudian <b>2 kg 600 g</b> lagi. Berapakah jisim buah yang tinggal?',o:['1 kg 150 g','1 kg 850 g','2 kg 150 g','3 kg 850 g'],a:0,ex:'5 kg − 1 kg 250 g = 3 kg 750 g. 3 kg 750 g − 2 kg 600 g = 1 kg 150 g.'},
/* 6.3 Isi padu cecair */
{s:'6.3',t:'isi',q:'Silinder penyukat di bawah berisi air. Lengkapkan. (1 ℓ = 1 000 mℓ)',v:KLV.silinder(650,1000,{unit:'mℓ',langkah:50}),text:'Isi padu air = {0} mℓ.<br>Air yang perlu ditambah supaya menjadi 1 ℓ = {1} mℓ.',a:['650','350'],ex:'Setiap senggatan = 50 mℓ. Paras air di antara 600 dan 700, iaitu 650 mℓ. 1 000 − 650 = 350 mℓ.'},
{s:'6.3',t:'garis',q:'Gariskan jawapan yang betul.',text:'3 ℓ 75 mℓ = {375|3 750|*3 075} mℓ.<br>6 040 mℓ = {*6 ℓ 40 mℓ|6 ℓ 400 mℓ|60 ℓ 40 mℓ}.',ex:'3 ℓ 75 mℓ = 3 000 + 75 = 3 075 mℓ. 6 040 mℓ = 6 000 mℓ + 40 mℓ = 6 ℓ 40 mℓ.'},
{s:'6.3',t:'pilih',q:'9 ℓ − 3 ℓ 640 mℓ = ?',o:['5 ℓ 360 mℓ','6 ℓ 360 mℓ','6 ℓ 640 mℓ','5 ℓ 460 mℓ'],a:0,ex:'Pinjam 1 ℓ: 8 ℓ 1 000 mℓ. 1 000 − 640 = 360 mℓ; 8 − 3 = 5 ℓ. Jawapan: 5 ℓ 360 mℓ.'},
{s:'6.3',t:'isi',q:'Tambahkan dan kumpul semula.',text:'2 ℓ 480 mℓ + 1 ℓ 750 mℓ + 905 mℓ = {0} ℓ {1} mℓ',a:['5','135'],ex:'480 + 750 + 905 = 2 135 mℓ = 2 ℓ 135 mℓ. 2 + 1 + 2 = 5 ℓ. Jawapan: 5 ℓ 135 mℓ.'},
{s:'6.3',t:'padan',q:'Padankan setiap ayat matematik dengan jawapannya.',p:[['3 × 450 mℓ','1 ℓ 350 mℓ'],['2 × 2 ℓ 600 mℓ','5 ℓ 200 mℓ'],['840 mℓ ÷ 4','210 mℓ'],['7 ℓ 200 mℓ ÷ 6','1 ℓ 200 mℓ']],x:['1 ℓ 35 mℓ'],ex:'3 × 450 = 1 350 mℓ; 2 × 2 600 = 5 200 mℓ; 840 ÷ 4 = 210 mℓ; 7 200 ÷ 6 = 1 200 mℓ.'},
{s:'6.3',k:'6.3.3',t:'isi',q:'Tolak dua nilai isi padu daripada satu nilai isi padu.',text:'7 ℓ 100 mℓ − 2 ℓ 650 mℓ − 1 ℓ 300 mℓ = {0} ℓ {1} mℓ',a:['3','150'],ex:'Pinjam 1 ℓ: 6 ℓ 1 100 mℓ − 2 ℓ 650 mℓ = 4 ℓ 450 mℓ. 4 ℓ 450 mℓ − 1 ℓ 300 mℓ = 3 ℓ 150 mℓ.'},
/* 6.4 Penyelesaian masalah */
{s:'6.4',t:'pilih',q:'Setiap tin cat berisi <b>1 ℓ 200 mℓ</b>. Encik Kumar menggunakan <b>5</b> tin cat untuk mengecat bilik. Ayat matematik manakah yang sesuai untuk mencari jumlah cat yang digunakan?',o:['5 × 1 ℓ 200 mℓ','1 ℓ 200 mℓ + 5 ℓ','1 ℓ 200 mℓ ÷ 5','5 ℓ − 1 ℓ 200 mℓ'],a:0,ex:'5 tin yang sama isi padunya → darab: 5 × 1 ℓ 200 mℓ = 6 ℓ.'},
{s:'6.4',pg:1,t:'isi',q:'Sebuah kotak kosong berjisim <b>350 g</b>. Siti memasukkan <b>6</b> tin susu ke dalam kotak itu. Setiap tin berjisim <b>400 g</b>. Berapakah jisim kotak berisi tin susu itu?',text:'{0} kg {1} g',a:['2','750'],ex:'6 × 400 = 2 400 g. 2 400 + 350 = 2 750 g = 2 kg 750 g.'},
{s:'6.4',pg:1,t:'pilih',q:'Sebuah akuarium perlu diisi dengan <b>20 ℓ</b> air. Kumar sudah menuang <b>3</b> baldi air, setiap baldi <b>4 ℓ 500 mℓ</b>. Berapa banyak air lagi yang perlu dituang?',o:['6 ℓ 500 mℓ','13 ℓ 500 mℓ','7 ℓ 500 mℓ','15 ℓ 500 mℓ'],a:0,ex:'3 × 4 ℓ 500 mℓ = 12 ℓ 1 500 mℓ = 13 ℓ 500 mℓ. 20 ℓ − 13 ℓ 500 mℓ = 6 ℓ 500 mℓ.'},
{s:'6.4',t:'garis',q:'Rajah menunjukkan air di dalam dua silinder penyukat, P dan Q. Gariskan jawapan yang betul.',v:PQ(850,350),text:'Silinder P mempunyai {*lebih|kurang} air daripada silinder Q. Beza isi padu air ialah {*500|550|1 200} mℓ.',ex:'P = 850 mℓ, Q = 350 mℓ. P lebih banyak. Beza: 850 − 350 = 500 mℓ.'}
]};})();
