/* ================= KUIZ LANGSUNG · UNIT 9: DATA =================
   Soalan BAHARU (bukan salinan latihan drag & drop) berdasarkan gaya Modul Masteri PBD Unit 9 (PDF 83–89, jawapan J7–J8).
   Gundal: 卌 = 5, | = 1.
   Format: lihat js/65-enjin-kuiz-langsung.js dan _alat/BRIEF-KUIZ-LANGSUNG.md */
(function(){
const G='卌';
const PELIHARA=KLV.jadual([['Haiwan peliharaan','Gundal'],['Kucing',G+' '+G+' |'],['Ikan',G+' ||||'],['Arnab',G+' ||'],['Burung','|||']]);
const MINUM=KLV.pai([['Koko 9',9],['Teh 6',6],['Jus 5',5],['Susu 4',4]],{tajuk:'Minuman kegemaran 24 orang murid',labelDalam:false});
const PARKIR=KLV.pai([['Kereta 15',15],['Van 5',5],['Lori 3',3],['Motosikal 7',7]],{tajuk:'Kenderaan di tempat letak kenderaan',labelDalam:false});
const TIN_D=[['Melur',6],['Kenanga',4],['Mawar',8],['Dahlia',3]];
const TIN=KLV.piktograf(TIN_D,{simbol:'🥫',wakil:1,benda:'tin',tajuk:'Tin kitar semula mengikut kelas'});
const BUKU=KLV.piktograf([['Siti',4],['Kumar',6],['Mei Ling',5],['Jason',3]],{simbol:'📘',wakil:2,benda:'buah buku',tajuk:'Buku yang dibaca dalam Program NILAM'});

window.__KL=window.__KL||{};window.__KL[9]={
SUBS:[['9.1','9.1 Kumpul & susun data'],['9.2','9.2 Carta pai'],['9.3','9.3 Piktograf, palang & pai'],['9.4','9.4 Penyelesaian masalah']],
Q:[
/* ---------- 9.1 MENGUMPUL, MENGELAS DAN MENYUSUN DATA ---------- */
{s:'9.1',t:'isi',q:'Jadual gundal menunjukkan haiwan peliharaan murid Tahun 3 Cempaka. Ingat: '+G+' = 5.',v:PELIHARA,text:'Kucing: {0} orang<br>Ikan: {1} orang',a:['11','9'],ex:'Kucing: 5 + 5 + 1 = 11. Ikan: 5 + 4 = 9.'},
{s:'9.1',t:'padan',q:'Padankan bilangan dengan gundal yang betul.',p:[['7',G+' ||'],['13',G+' '+G+' |||'],['4','||||'],['10',G+' '+G]],x:[G+' |||'],ex:'7 = 5 + 2, 13 = 5 + 5 + 3, 4 = 4 garis, 10 = 5 + 5. '+G+' ||| ialah 8.'},
{s:'9.1',t:'pilih',q:'Nurul mencatat kenderaan yang lalu di hadapan sekolah. Apakah gundal bagi <b>kereta</b>?',v:'<div class="klv-emoji">🚗🚌🚗🏍️🚗🚲<br>🚌🚗🏍️🚗🚲🚗</div>',o:[G+' |',G,G+' ||',G+' |||'],a:0,ex:'Ada 6 buah kereta. 6 = 5 + 1, jadi gundalnya '+G+' |.'},
{s:'9.1',t:'garis',q:'Data warna baju murid: Merah '+G+' |||, Biru '+G+' '+G+'. Gariskan jawapan yang betul.',text:'Warna baju yang lebih ramai ialah {Merah|*Biru}. Bezanya ialah {*2|3|8} orang.',ex:'Merah = 8 orang, biru = 10 orang. 10 − 8 = 2.'},
{s:'9.1',t:'garis',q:'Lihat jadual gundal haiwan peliharaan. Gariskan <b>semua</b> pernyataan yang betul.',v:PELIHARA,w:['Kucing paling ramai','Burung 3 orang','Arnab 8 orang','Jumlah murid 30 orang'],a:[0,1,3],ex:'Kucing 11, ikan 9, arnab 7, burung 3. Jumlah = 11 + 9 + 7 + 3 = 30. Arnab 7 orang, bukan 8.'},
/* ---------- 9.2 CARTA PAI ---------- */
{s:'9.2',t:'pilih',q:'Lihat carta pai. Minuman manakah yang <b>paling kurang</b> digemari?',v:MINUM,o:['Susu','Jus','Teh','Koko'],a:0,ex:'Bahagian susu paling kecil (4 orang), jadi susu paling kurang digemari.'},
{s:'9.2',t:'pilih',q:'Lihat carta pai minuman. Berapakah murid yang menggemari <b>teh</b>?',v:MINUM,o:['6','5','9','4'],a:0,ex:'Bahagian teh menunjukkan 6 orang murid.'},
{s:'9.2',t:'padan',q:'Lihat carta pai. Padankan maklumat dengan jenis kenderaan.',v:PARKIR,p:[['Paling banyak','Kereta'],['Paling sedikit','Lori'],['Ada 7 buah','Motosikal'],['Ada 5 buah','Van']],ex:'Kereta 15 (bahagian paling besar), lori 3 (paling kecil), motosikal 7, van 5.'},
{s:'9.2',t:'garis',q:'Lihat carta pai minuman. Gariskan <b>semua</b> pernyataan yang benar.',v:MINUM,w:['Koko paling digemari','Jumlah murid ialah 24','Susu lebih ramai daripada jus','Teh dan susu berjumlah 10'],a:[0,1,3],ex:'Koko 9 paling ramai. 9 + 6 + 5 + 4 = 24. Teh + susu = 6 + 4 = 10. Susu (4) kurang daripada jus (5).'},
{s:'9.2',t:'isi',q:'Lihat carta pai kenderaan.',v:PARKIR,text:'Jumlah semua kenderaan: {0} buah<br>Kereta lebih {1} buah daripada motosikal.',a:['30','8'],ex:'15 + 5 + 3 + 7 = 30. 15 − 7 = 8.'},
/* ---------- 9.3 PERKAITAN PIKTOGRAF, CARTA PALANG DAN CARTA PAI ---------- */
{s:'9.3',t:'pilih',q:'Data piktograf ini akan dilukis sebagai carta palang. Palang kelas manakah yang <b>paling panjang</b>?',v:TIN,o:['Mawar','Melur','Kenanga','Dahlia'],a:0,ex:'Mawar ada 8 simbol, paling banyak. Jadi palang Mawar paling panjang.'},
{s:'9.3',t:'isi',q:'Carta palang ini dilukis daripada piktograf tin kitar semula, tetapi palang <b>Dahlia</b> belum dilukis. Palang Dahlia patut berhenti pada nombor berapa?',v:TIN+KLV.palang(TIN_D.map(([l,v])=>[l,l==='Dahlia'?0:v]),{maks:8,langkah:1,paksi:'Bilangan tin'}),a:'3',ex:'Dahlia ada 3 simbol 🥫 dan setiap simbol mewakili 1 tin. Jadi palang Dahlia berhenti pada 3.'},
{s:'9.3',t:'padan',q:'Data tin kitar semula dilukis sebagai piktograf, carta palang dan carta pai. Padankan.',v:TIN,p:[['Bahagian pai paling besar','Mawar'],['Palang paling pendek','Dahlia'],['4 simbol dalam piktograf','Kenanga'],['Palang berhenti pada 6','Melur']],ex:'Mawar 8 (paling banyak), Dahlia 3 (paling sedikit), Kenanga 4, Melur 6.'},
{s:'9.3',t:'garis',q:'Lihat piktograf tin kitar semula. Gariskan jawapan yang betul.',v:TIN,text:'Dalam carta pai, bahagian Dahlia ialah bahagian yang paling {besar|*kecil} kerana Dahlia ada {*3|8} simbol dalam piktograf.',ex:'Dahlia hanya 3 tin, paling sedikit. Data paling sedikit diwakili oleh bahagian paling kecil dalam carta pai.'},
{s:'9.3',t:'pilih',q:'Data carta pai ini akan dilukis sebagai piktograf. Jika 📦 mewakili 2 kotak, berapakah simbol yang perlu dilukis bagi <b>rambutan</b>?',v:KLV.pai([['Durian 6',6],['Rambutan 10',10],['Manggis 4',4]],{tajuk:'Kotak buah yang dijual',labelDalam:false}),o:['5','10','20','4'],a:0,ex:'Rambutan 10 kotak. Setiap 📦 mewakili 2 kotak: 10 ÷ 2 = 5 simbol.'},
/* ---------- 9.4 PENYELESAIAN MASALAH ---------- */
{s:'9.4',t:'padan',q:'Lihat piktograf. Padankan murid dengan bilangan buku yang dibacanya.',v:BUKU,p:[['Siti','8'],['Kumar','12'],['Mei Ling','10'],['Jason','6']],x:['4'],ex:'Setiap 📘 mewakili 2 buah buku. Siti 4 × 2 = 8, Kumar 6 × 2 = 12, Mei Ling 5 × 2 = 10, Jason 3 × 2 = 6.'},
{s:'9.4',t:'pilih',q:'Lihat piktograf buku NILAM. Berapakah buku lagi yang perlu Jason baca supaya sama dengan Siti?',v:BUKU,o:['2','1','4','6'],a:0,ex:'Siti 4 × 2 = 8 buah, Jason 3 × 2 = 6 buah. 8 − 6 = 2 buah lagi.'},
{s:'9.4',t:'pilih',q:'Lihat piktograf buku NILAM. Berapakah jumlah buku yang dibaca oleh empat murid itu?',v:BUKU,o:['36','18','32','40'],a:0,ex:'Jumlah simbol = 4 + 6 + 5 + 3 = 18. 18 × 2 = 36 buah buku.'},
{s:'9.4',t:'isi',q:'Carta palang menunjukkan kuih yang dijual oleh Mak Cik Ros. Sasarannya ialah 40 biji dalam 4 hari. Berapakah biji lagi yang perlu dijual untuk mencapai sasaran?',v:KLV.palang([['Isnin',8],['Selasa',12],['Rabu',6],['Khamis',10]],{langkah:2,paksi:'Bilangan kuih'}),a:'4',suf:'biji',ex:'8 + 12 + 6 + 10 = 36 biji. 40 − 36 = 4 biji lagi.'},
{s:'9.4',t:'garis',q:'Carta palang menunjukkan masa larian Ahmad, Ben dan Chong (P, Q, R). Masa Ben paling singkat. Masa Ahmad lebih lama daripada Chong.',v:KLV.palang([['P',7],['Q',4],['R',9]],{langkah:1,paksi:'Masa (minit)'}),text:'Palang P ialah {Ahmad|Ben|*Chong}. Pemenang larian ialah {Ahmad|*Ben|Chong}.',ex:'Ben paling singkat = Q (4 minit). Ahmad lebih lama daripada Chong, jadi Ahmad = R (9) dan Chong = P (7). Masa paling singkat menang: Ben.'},
{s:'9.4',t:'isi',q:'Carta pai menunjukkan 20 biji kuih yang dijual oleh Aiman. Harga sebiji kuih ialah 50 sen. Berapakah wang yang diperoleh daripada jualan <b>donat</b>?',v:KLV.pai([['Karipap 8',8],['Donat 7',7],['Kuih lapis 5',5]],{labelDalam:false}),a:'3.50',pre:'RM',ex:'Donat 7 biji. 7 × 50 sen = 350 sen = RM3.50.'}
]};
})();
