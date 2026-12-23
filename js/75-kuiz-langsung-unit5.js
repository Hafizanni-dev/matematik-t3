/* ================= KUIZLAH · UNIT 5: MASA DAN WAKTU =================
   Soalan BAHARU (bukan salinan latihan drag & drop) berdasarkan gaya Modul Masteri PBD Unit 5 (PDF 56–63; jawapan J5–J6).
   Format: lihat js/65-enjin-kuiz-langsung.js dan _alat/BRIEF-KUIZ-LANGSUNG.md */
window.__KL=window.__KL||{};window.__KL[5]=(function(){
const ZOO=KLV.jadual([['Waktu','Aktiviti'],['8:30 pagi','Tiba di Zoo Negara'],['9:00 pagi','Pertunjukan anjing laut'],['10:45 pagi','Menaiki tram'],['12:30 tengah hari','Makan tengah hari'],['2:15 petang','Bertolak pulang']]);
return {
SUBS:[['5.1','5.1 Waktu'],['5.2','5.2 Perkaitan masa'],['5.3','5.3 Kalendar'],['5.4','5.4 Tambah masa'],['5.5','5.5 Tolak masa'],['5.6','5.6 Tambah & tolak'],['5.7','5.7 Darab masa'],['5.8','5.8 Bahagi masa'],['5.9','5.9 Penyelesaian masalah']],
Q:[
/* 5.1 Waktu */
{s:'5.1',t:'pilih',q:'Kumar mula bermain bola sepak pada <b>sebelah petang</b>. Jam di bawah menunjukkan waktu itu. Pukul berapakah dia mula bermain?',v:KLV.jam(4,45),o:['4:45 petang','5:45 petang','9:20 petang','4:45 pagi'],a:0,ex:'Jarum pendek belum sampai 5, jadi pukul 4. Jarum panjang pada 9 → 9 × 5 = 45 minit. Waktunya 4:45 petang.'},
{s:'5.1',t:'isi',q:'Jadual lawatan murid ke Zoo Negara. Lengkapkan.',v:ZOO,text:'Murid menaiki tram pada pukul {0} pagi.',a:['10:45|10.45'],ex:'Cari baris "Menaiki tram" dalam jadual: 10:45 pagi.'},
{s:'5.1',t:'garis',q:'Berdasarkan jadual, gariskan jawapan yang betul.',v:ZOO,text:'Aktiviti selepas menaiki tram ialah {pertunjukan anjing laut|*makan tengah hari|bertolak pulang}. Murid berada di zoo selama {*5 jam 45 minit|6 jam 15 minit|5 jam 15 minit}.',ex:'Selepas tram (10:45 pagi) ialah makan tengah hari (12:30). 8:30 pagi hingga 2:15 petang: 8:30 → 1:30 = 5 jam; 1:30 → 2:15 = 45 minit. Jumlah 5 jam 45 minit.'},
/* 5.2 Perkaitan masa */
{s:'5.2',pg:1,t:'padan',q:'Padankan masa yang sama nilainya.',p:[['2 minggu','14 hari'],['3 tahun','36 bulan'],['5 minit','300 saat'],['2 jam','120 minit']],x:['24 bulan'],ex:'2 × 7 = 14 hari; 3 × 12 = 36 bulan; 5 × 60 = 300 saat; 2 × 60 = 120 minit.'},
{s:'5.2',t:'garis',q:'Gariskan <b>semua</b> yang sama dengan <b>2 jam 10 minit</b>.',w:['130 minit','210 minit','120 minit + 10 minit','2 minit 10 saat','60 minit + 70 minit'],a:[0,2,4],ex:'2 jam 10 minit = 2 × 60 + 10 = 130 minit. 120 + 10 = 130 dan 60 + 70 = 130. 210 minit dan 2 minit 10 saat tidak sama.'},
/* 5.3 Kalendar */
{s:'5.3',t:'isi',q:'Lihat kalendar di bawah. Lengkapkan.',v:KLV.kalendar(5,2026),text:'Bilangan hari Ahad dalam bulan Jun 2026 ialah {0} hari. Hari Ahad yang terakhir ialah pada {1} Jun.',a:['4','28'],ex:'Hari Ahad: 7, 14, 21 dan 28 Jun. Ada 4 hari Ahad; yang terakhir 28 Jun.'},
{s:'5.3',t:'pilih',q:'Hari Sukan sekolah pada hari Jumaat, <b>19 Jun 2026</b>. Latihan rumah sukan diadakan tepat <b>1 minggu lebih awal</b>. Bilakah latihan itu?',v:KLV.kalendar(5,2026,{tanda:[19]}),o:['12 Jun 2026','26 Jun 2026','18 Jun 2026','13 Jun 2026'],a:0,ex:'1 minggu = 7 hari. 19 − 7 = 12. Latihan pada Jumaat, 12 Jun 2026.'},
{s:'5.3',t:'padan',q:'Berdasarkan kalendar, padankan tarikh dengan harinya.',v:KLV.kalendar(5,2026),p:[['3 Jun 2026','Rabu'],['13 Jun 2026','Sabtu'],['21 Jun 2026','Ahad'],['25 Jun 2026','Khamis']],x:['Selasa'],ex:'Lihat lajur setiap tarikh: 3 Jun (Rab), 13 Jun (Sab), 21 Jun (Ahd), 25 Jun (Kha).'},
/* 5.4 Tambah masa */
{s:'5.4',t:'isi',q:'Tambahkan dan kumpul semula.',text:'4 jam 38 minit + 2 jam 47 minit = {0} jam {1} minit',a:['7','25'],ex:'38 + 47 = 85 minit = 1 jam 25 minit. 4 + 2 + 1 = 7 jam. Jawapan: 7 jam 25 minit.'},
{s:'5.4',t:'padan',q:'Padankan setiap ayat matematik dengan jawapannya.',p:[['35 minit + 40 minit','1 jam 15 minit'],['2 jam + 9 jam','11 jam'],['26 saat + 47 saat','1 minit 13 saat'],['1 jam 50 minit + 25 minit','2 jam 15 minit']],x:['1 jam 13 minit'],ex:'75 minit = 1 jam 15 minit; 2 + 9 = 11 jam; 73 saat = 1 minit 13 saat; 50 + 25 = 75 minit → 1 jam + 1 jam 15 minit = 2 jam 15 minit.'},
{s:'5.4',k:'5.4.1',t:'isi',q:'Tambah tiga nilai masa.',text:'1 jam 35 minit + 2 jam 10 minit + 45 minit = {0} jam {1} minit',a:['4','30'],ex:'35 + 10 + 45 = 90 minit = 1 jam 30 minit. 1 + 2 + 1 = 4 jam. Jawapan: 4 jam 30 minit.'},
/* 5.5 Tolak masa */
{s:'5.5',t:'isi',q:'Tolakkan. (Pinjam 1 jam jika perlu.)',text:'8 jam 5 minit − 3 jam 40 minit = {0} jam {1} minit',a:['4','25'],ex:'5 minit tidak cukup. Pinjam 1 jam: 7 jam 65 minit. 65 − 40 = 25 minit; 7 − 3 = 4 jam. Jawapan: 4 jam 25 minit.'},
{s:'5.5',t:'garis',q:'Gariskan jawapan yang betul.',text:'52 minit 14 saat − 27 minit 38 saat = {*24|25|35} minit {24|*36|76} saat',ex:'14 saat tidak cukup. Pinjam 1 minit: 51 minit 74 saat. 74 − 38 = 36 saat; 51 − 27 = 24 minit.'},
{s:'5.5',k:'5.5.1',t:'isi',q:'Tolak dua nilai masa daripada satu nilai masa.',text:'6 jam − 2 jam 40 minit − 1 jam 15 minit = {0} jam {1} minit',a:['2','5'],ex:'Pinjam 1 jam: 5 jam 60 minit − 2 jam 40 minit = 3 jam 20 minit. 3 jam 20 minit − 1 jam 15 minit = 2 jam 5 minit.'},
/* 5.6 Tambah & tolak */
{s:'5.6',t:'isi',q:'Hitung dari kiri ke kanan.',text:'54 saat − 26 saat + 49 saat = {0} saat = {1} minit {2} saat',a:['77','1','17'],ex:'54 − 26 = 28; 28 + 49 = 77 saat. 77 = 60 + 17, jadi 1 minit 17 saat.'},
{s:'5.6',t:'pilih',q:'7 jam − 2 jam 25 minit + 1 jam 50 minit = ?',o:['6 jam 25 minit','5 jam 25 minit','6 jam 35 minit','4 jam 35 minit'],a:0,ex:'7 jam − 2 jam 25 minit = 4 jam 35 minit. 4 jam 35 minit + 1 jam 50 minit = 5 jam 85 minit = 6 jam 25 minit.'},
/* 5.7 Darab masa */
{s:'5.7',t:'isi',q:'Darab dan kumpul semula.',text:'4 × 2 minit 25 saat = {0} minit {1} saat',a:['9','40'],ex:'4 × 2 = 8 minit; 4 × 25 = 100 saat = 1 minit 40 saat. 8 + 1 = 9 minit 40 saat.'},
{s:'5.7',t:'padan',q:'Padankan setiap ayat matematik dengan jawapannya.',p:[['3 × 20 minit','1 jam'],['2 × 45 minit','1 jam 30 minit'],['6 × 15 saat','1 minit 30 saat'],['5 × 3 jam','15 jam']],x:['1 jam 20 minit'],ex:'60 minit = 1 jam; 90 minit = 1 jam 30 minit; 90 saat = 1 minit 30 saat; 5 × 3 = 15 jam.'},
/* 5.8 Bahagi masa */
{s:'5.8',t:'pilih',q:'7 jam 30 minit ÷ 5 = ?',o:['1 jam 30 minit','1 jam 6 minit','1 jam 10 minit','2 jam 30 minit'],a:0,ex:'7 jam ÷ 5 = 1 jam baki 2 jam. 2 jam = 120 minit; 120 + 30 = 150 minit; 150 ÷ 5 = 30 minit. Jawapan: 1 jam 30 minit.'},
{s:'5.8',t:'garis',q:'Gariskan <b>semua</b> ayat matematik yang jawapannya <b>15 minit</b>.',w:['45 minit ÷ 3','60 minit ÷ 4','1 jam ÷ 6','90 minit ÷ 6','75 minit ÷ 3','80 minit ÷ 4'],a:[0,1,3],ex:'45 ÷ 3 = 15; 60 ÷ 4 = 15; 90 ÷ 6 = 15. Yang lain: 1 jam ÷ 6 = 10, 75 ÷ 3 = 25, 80 ÷ 4 = 20.'},
/* 5.9 Penyelesaian masalah */
{s:'5.9',t:'pilih',q:'Kumar ada <b>2 jam</b> untuk menyiapkan kerja rumah. Dia sudah membuat kerja selama <b>50 minit</b>. Ayat matematik manakah yang sesuai untuk mencari baki masa?',o:['2 jam − 50 minit','2 jam + 50 minit','2 × 50 minit','50 minit ÷ 2'],a:0,ex:'Baki masa = jumlah − masa yang sudah digunakan: 2 jam − 50 minit = 120 − 50 = 70 minit = 1 jam 10 minit.'},
{s:'5.9',t:'pilih',q:'Sebuah bas bertolak dari Kuantan pada pukul <b>9:40 pagi</b>. Perjalanan ke Kuala Lumpur mengambil masa <b>3 jam 35 minit</b>. Pukul berapakah bas itu tiba?',o:['1:15 tengah hari','12:15 tengah hari','1:15 pagi','1:25 tengah hari'],a:0,ex:'9:40 pagi + 3 jam = 12:40 tengah hari. 12:40 + 35 minit = 1:15 tengah hari.'},
{s:'5.9',t:'isi',q:'Kedai roti Pak Ali dibuka pada pukul <b>7:45 pagi</b> dan ditutup pada pukul <b>6:30 petang</b>. Berapa lamakah kedai itu dibuka sehari?',text:'{0} jam {1} minit',a:['10','45'],ex:'7:45 pagi → 5:45 petang = 10 jam. 5:45 → 6:30 petang = 45 minit. Jumlah 10 jam 45 minit.'},
{s:'5.9',t:'garis',q:'Jason mengambil masa <b>1 jam 20 minit</b> untuk menyiapkan sebuah model. Beza masa antara Jason dengan Mei Ling ialah <b>35 minit</b>. Gariskan <b>DUA</b> masa yang mungkin diambil oleh Mei Ling.',w:['45 minit','1 jam 55 minit','55 minit','1 jam 45 minit','2 jam 15 minit'],a:[0,1],ex:'1 jam 20 minit = 80 minit. Lebih cepat: 80 − 35 = 45 minit. Lebih lambat: 80 + 35 = 115 minit = 1 jam 55 minit.'}
]};})();
