/* ================= KUIZLAH · UNIT 2: TAMBAH, TOLAK, DARAB DAN BAHAGI =================
   Soalan BAHARU (bukan salinan latihan drag & drop) berdasarkan gaya Modul Masteri PBD Unit 2 (PDF 15–32).
   Format: lihat js/65-enjin-kuiz-langsung.js dan _alat/BRIEF-KUIZ-LANGSUNG.md */
window.__KL=window.__KL||{};window.__KL[2]={
SUBS:[['2.1','2.1 Tambah'],['2.2','2.2 Tolak'],['2.3','2.3 Darab'],['2.4','2.4 Bahagi'],['2.5','2.5 Operasi bergabung'],['2.6','2.6 Anu'],['2.7','2.7 Penyelesaian masalah']],
Q:[
/* ---------- 2.1 Tambah ---------- */
{s:'2.1',t:'isi',q:'Nombor yang ditunjukkan oleh blok asas sepuluh di bawah ditambah dengan <b>1 250</b>. Berapakah hasil tambahnya?',v:KLV.blok(2,4,1,6),a:'3 666',ex:'Blok menunjukkan 2 416. 2 416 + 1 250 = 3 666.'},
{s:'2.1',t:'pilih',q:'4 587 + 2 694 = ?',o:['7 281','6 281','7 271','7 181'],a:0,ex:'Sa: 7 + 4 = 11 (kumpul semula 1). Puluh: 8 + 9 + 1 = 18. Ratus: 5 + 6 + 1 = 12. Ribu: 4 + 2 + 1 = 7. Jawapan 7 281.'},
{s:'2.1',t:'garis',q:'Gariskan <b>semua</b> ayat matematik yang hasil tambahnya <b>5 000</b>.',w:['2 500 + 2 500','3 640 + 1 360','4 275 + 625','1 999 + 3 101','2 348 + 2 652','4 510 + 590'],a:[0,1,4],ex:'2 500 + 2 500, 3 640 + 1 360 dan 2 348 + 2 652 = 5 000. 4 275 + 625 = 4 900; 1 999 + 3 101 = 5 100; 4 510 + 590 = 5 100.'},
/* ---------- 2.2 Tolak ---------- */
{s:'2.2',t:'pilih',q:'6 004 − 2 375 = ?',o:['3 629','4 371','3 739','3 639'],a:0,ex:'Pinjam dari lajur ribu: 6 004 = 5 ribu 9 ratus 9 puluh 14 sa. 14 − 5 = 9; 9 − 7 = 2; 9 − 3 = 6; 5 − 2 = 3. Jawapan 3 629.'},
{s:'2.2',t:'isi',q:'Cari beza antara <b>8 120</b> dan <b>3 465</b>.',a:'4 655',ex:'8 120 − 3 465 = 4 655. Semak: 4 655 + 3 465 = 8 120.'},
{s:'2.2',t:'padan',q:'Hitung dan padankan dengan bezanya.',p:[['5 000 − 1 250','3 750'],['7 300 − 2 840','4 460'],['9 015 − 4 508','4 507'],['4 630 − 875','3 755']],x:['4 470'],ex:'5 000 − 1 250 = 3 750; 7 300 − 2 840 = 4 460; 9 015 − 4 508 = 4 507; 4 630 − 875 = 3 755.'},
/* ---------- 2.3 Darab ---------- */
{s:'2.3',t:'padan',q:'Padankan ayat matematik darab dengan hasil darabnya.',p:[['10 × 78','780'],['100 × 45','4 500'],['1 000 × 6','6 000'],['10 × 605','6 050']],x:['4 050'],ex:'Darab 10: tambah satu sifar. Darab 100: tambah dua sifar. Darab 1 000: tambah tiga sifar. 10 × 605 = 6 050.'},
{s:'2.3',t:'isi',q:'Hitung.',text:'1 327 × 6 = {0}',a:['7 962'],ex:'7 × 6 = 42 (tulis 2, kumpul 4); 2 × 6 + 4 = 16 (tulis 6, kumpul 1); 3 × 6 + 1 = 19 (tulis 9, kumpul 1); 1 × 6 + 1 = 7. Jawapan 7 962.'},
{s:'2.3',t:'garis',q:'Gariskan jawapan yang betul.',text:'6 × 900 = {540|*5 400|54 000}<br>2 × 3 450 = {*6 900|6 800|5 900}',ex:'6 × 9 ratus = 54 ratus = 5 400. 2 × 3 450 = 6 000 + 800 + 100 = 6 900.'},
/* ---------- 2.4 Bahagi ---------- */
{s:'2.4',t:'pilih',q:'30 biji bola dimasukkan sama banyak ke dalam <b>5</b> buah bakul. Berapakah bilangan bola dalam setiap bakul?',v:KLV.gambar('⚽',30,{baris:6}),o:['6','5','25','35'],a:0,ex:'30 ÷ 5 = 6, kerana 5 × 6 = 30.'},
{s:'2.4',t:'isi',q:'Hitung secara bahagi panjang.',text:'2 357 ÷ 4 = {0} baki {1}',a:['589','1'],ex:'4 × 589 = 2 356. 2 357 − 2 356 = 1. Jadi, 2 357 ÷ 4 = 589 baki 1.'},
{s:'2.4',t:'padan',q:'Padankan ayat matematik bahagi dengan hasil bahaginya.',p:[['3 600 ÷ 10','360'],['3 600 ÷ 100','36'],['7 000 ÷ 1 000','7'],['8 400 ÷ 10','840']],x:['84'],ex:'Bahagi 10: buang satu sifar. Bahagi 100: buang dua sifar. Bahagi 1 000: buang tiga sifar.'},
{s:'2.4',t:'garis',q:'Gariskan jawapan yang betul.',text:'1 520 ÷ 8 = {*190|19|180}<br>4 806 ÷ 6 = {81|*801|810}',ex:'8 × 190 = 1 520. 6 × 801 = 4 806 (ingat tulis 0 di tempat puluh kerana 0 ÷ 6 = 0).'},
/* ---------- 2.5 Operasi bergabung ---------- */
{s:'2.5',t:'isi',q:'Selesaikan operasi bergabung ini.',text:'3 250 + 1 875 − 2 960 = {0}',a:['2 165'],ex:'Kira dari kiri: 3 250 + 1 875 = 5 125. 5 125 − 2 960 = 2 165.'},
{s:'2.5',t:'pilih',q:'8 003 − 4 526 + 1 389 = ?',o:['4 866','2 088','4 856','4 876'],a:0,ex:'Kira dari kiri ke kanan: 8 003 − 4 526 = 3 477. 3 477 + 1 389 = 4 866.'},
{s:'2.5',t:'padan',q:'Selesaikan dan padankan dengan jawapannya.',p:[['4 300 + 1 250 − 2 600','2 950'],['6 000 − 3 750 + 980','3 230'],['2 485 + 3 515 − 4 000','2 000'],['9 100 − 6 400 + 1 700','4 400']],x:['1 270'],ex:'5 550 − 2 600 = 2 950; 2 250 + 980 = 3 230; 6 000 − 4 000 = 2 000; 2 700 + 1 700 = 4 400.'},
/* ---------- 2.6 Anu ---------- */
{s:'2.6',t:'pilih',q:'Siti ada beberapa batang pen. Dia membeli 45 batang lagi. Kini dia ada 120 batang pen. Ayat matematik yang betul ialah… (□ ialah anu)',o:['□ + 45 = 120','□ − 45 = 120','45 × □ = 120','120 + 45 = □'],a:0,ex:'Anu ialah bilangan pen asal. Pen asal + 45 = 120, jadi □ + 45 = 120 (□ = 75).'},
{s:'2.6',t:'pilih',q:'□ ÷ 6 = 425<br>Apakah nilai anu □?',o:['2 550','2 450','2 500','431'],a:0,ex:'□ = 425 × 6 = 2 550. Semak: 2 550 ÷ 6 = 425.'},
{s:'2.6',t:'garis',q:'Mei Ling membahagikan 96 biji guli sama banyak kepada beberapa orang kawan. Setiap kawan mendapat 8 biji. Gariskan jawapan yang betul.',text:'Anu: {*bilangan kawan|bilangan guli|guli setiap kawan}<br>Ayat matematik: {*96 ÷ □ = 8|□ ÷ 8 = 96|96 × 8 = □}<br>Nilai anu: {*12|88|768}',ex:'Bilangan kawan tidak diketahui (anu). 96 ÷ □ = 8, maka □ = 96 ÷ 8 = 12 orang.'},
/* ---------- 2.7 Penyelesaian masalah ---------- */
{s:'2.7',k:'2.7.2',t:'pilih',q:'Cerita manakah sesuai dengan ayat matematik <b>2 350 + 1 200 − 875</b>?',o:['Ada 2 350 biji durian. 1 200 biji lagi dipetik. Kemudian 875 biji dijual.','Ada 2 350 biji durian. 1 200 biji dijual. Kemudian 875 biji lagi dipetik.','Ada 2 350 biji durian. 1 200 biji dijual pagi dan 875 biji dijual petang.','Ada 2 350 biji durian. 1 200 biji dan 875 biji lagi dipetik.'],a:0,ex:'+ 1 200 bermaksud durian bertambah (dipetik), − 875 bermaksud durian berkurang (dijual). 2 350 + 1 200 − 875 = 2 675 biji.'},
{s:'2.7',t:'isi',q:'Jadual menunjukkan bilangan botol air mineral yang dijual di dua buah kedai. Berapakah jumlah botol yang dijual oleh kedua-dua kedai?',v:KLV.jadual([['Kedai','Bilangan botol'],['A','3 420'],['B','865 kurang daripada kedai A']]),a:'5 975',suf:'botol',ex:'Kedai B: 3 420 − 865 = 2 555. Jumlah: 3 420 + 2 555 = 5 975 botol.'},
{s:'2.7',pg:1,t:'pilih',q:'Puan Kavitha membeli 4 kotak manik. Setiap kotak ada 1 350 biji. Dia menggunakan 2 875 biji untuk membuat gelang. Berapakah bilangan manik yang tinggal?',o:['2 525','5 400','2 625','3 525'],a:0,ex:'4 × 1 350 = 5 400. 5 400 − 2 875 = 2 525 biji.'},
{s:'2.7',pg:1,t:'isi',q:'Pak Hassan memetik 1 000 biji rambutan. Dia memberi 136 biji kepada jirannya. Bakinya dimasukkan sama banyak ke dalam 8 buah bakul. Berapakah bilangan rambutan dalam setiap bakul?',a:'108',suf:'biji',ex:'1 000 − 136 = 864. 864 ÷ 8 = 108 biji.'}
]};
