/* ================= KUIZLAH · UNIT 4: WANG =================
   Soalan BAHARU (bukan salinan latihan drag & drop) berdasarkan gaya Modul Masteri PBD Unit 4 (PDF 45–52, jawapan J PDF 93–100).
   Format: lihat js/65-enjin-kuiz-langsung.js dan _alat/BRIEF-KUIZ-LANGSUNG.md */
window.__KL=window.__KL||{};window.__KL[4]={
SUBS:[['4.1','4.1 Tambah wang'],['4.2','4.2 Tolak wang'],['4.3','4.3 Tambah & tolak'],['4.4','4.4 Darab wang'],['4.5','4.5 Bahagi wang'],['4.6','4.6 Mata wang asing'],['4.7','4.7 Simpanan'],['4.8','4.8 Penyelesaian masalah']],
Q:[
/* ---------- 4.1 Tambah wang ---------- */
{s:'4.1',t:'isi',q:'RM2 518.35 + RM906 + RM3 247.80 = ?',a:'6 672.15',pre:'RM',ex:'RM2 518.35 + RM906 = RM3 424.35. RM3 424.35 + RM3 247.80 = RM6 672.15.'},
{s:'4.1',t:'pilih',q:'Mei Ling ada wang seperti di bawah. Ibunya memberinya RM1 250.50 lagi. Berapakah jumlah wang Mei Ling sekarang?',v:KLV.wang({100:2,50:1,10:3,1:4,0.5:1}),o:['RM1 535','RM1 534','RM1 485','RM1 525'],a:0,ex:'Wang Mei Ling = RM200 + RM50 + RM30 + RM4 + 50 sen = RM284.50. RM284.50 + RM1 250.50 = RM1 535.'},
/* ---------- 4.2 Tolak wang ---------- */
{s:'4.2',t:'isi',q:'Cari beza.<br>RM8 004 − RM2 657.35 = ?',a:'5 346.65',pre:'RM',ex:'Tulis RM8 004 sebagai RM8 004.00, kemudian tolak: RM8 004.00 − RM2 657.35 = RM5 346.65.'},
{s:'4.2',t:'garis',q:'Gariskan jawapan yang betul.',text:'RM5 000 − 6 480 sen − RM1 205.70 = {RM3 146.30|*RM3 729.50|RM3 739.50}',ex:'6 480 sen = RM64.80. RM5 000 − RM64.80 = RM4 935.20. RM4 935.20 − RM1 205.70 = RM3 729.50.'},
/* ---------- 4.3 Operasi bergabung tambah dan tolak ---------- */
{s:'4.3',t:'isi',q:'Hitung dari kiri ke kanan.<br>RM1 560 + RM4 238.65 − RM2 709.40 = ?',a:'3 089.25',pre:'RM',ex:'RM1 560 + RM4 238.65 = RM5 798.65. RM5 798.65 − RM2 709.40 = RM3 089.25.'},
{s:'4.3',t:'pilih',q:'Cari nilai yang tidak diketahui.<br>RM7 200 − <b>?</b> + RM1 365.50 = RM5 080',o:['RM3 485.50','RM754.50','RM2 120','RM3 714.50'],a:0,ex:'RM7 200 + RM1 365.50 = RM8 565.50. RM8 565.50 − RM5 080 = RM3 485.50. Semak: RM7 200 − RM3 485.50 + RM1 365.50 = RM5 080.'},
{s:'4.3',t:'padan',q:'Padankan ayat matematik dengan jawapannya.',p:[['RM1 000 − RM250 + RM75','RM825'],['RM1 000 + RM250 − RM75','RM1 175'],['RM1 000 − RM250 − RM75','RM675']],x:['RM925'],ex:'Hitung dari kiri ke kanan: RM750 + RM75 = RM825; RM1 250 − RM75 = RM1 175; RM750 − RM75 = RM675.'},
/* ---------- 4.4 Darab wang ---------- */
{s:'4.4',t:'isi',q:'6 × RM1 245.35 = ?',a:'7 472.10',pre:'RM',ex:'6 × RM1 245 = RM7 470. 6 × 35 sen = RM2.10. RM7 470 + RM2.10 = RM7 472.10.'},
{s:'4.4',t:'padan',q:'Padankan setiap ayat matematik dengan hasil darabnya.',p:[['10 × RM38.25','RM382.50'],['100 × RM38.25','RM3 825'],['1 000 × RM3.80','RM3 800'],['10 × RM3.80','RM38']],x:['RM380'],ex:'Darab 10: titik perpuluhan beralih 1 tempat ke kanan; darab 100: 2 tempat; darab 1 000: 3 tempat. 1 000 × RM3.80 = RM3 800.'},
/* ---------- 4.5 Bahagi wang ---------- */
{s:'4.5',t:'pilih',q:'RM6 734.40 ÷ 8 = ?',o:['RM841.80','RM841.08','RM84.18','RM842.80'],a:0,ex:'RM6 734.40 ÷ 8 = RM841.80. Semak: 8 × RM841.80 = RM6 734.40.'},
{s:'4.5',t:'padan',q:'Padankan setiap ayat matematik dengan hasil bahaginya.',p:[['RM2 650 ÷ 100','RM26.50'],['RM4 300 ÷ 1 000','RM4.30'],['RM918 ÷ 9','RM102'],['RM7 450 ÷ 10','RM745']],x:['RM265'],ex:'RM2 650 ÷ 100 = RM26.50; RM4 300 ÷ 1 000 = RM4.30; RM918 ÷ 9 = RM102; RM7 450 ÷ 10 = RM745.'},
/* ---------- 4.6 Mata wang asing ---------- */
{s:'4.6',t:'padan',q:'Padankan negara ASEAN dengan mata wangnya.',p:[['Laos','kip'],['Kemboja','riel'],['Myanmar','kyat'],['Brunei','dolar']],x:['rupiah'],ex:'Laos – kip, Kemboja – riel, Myanmar – kyat, Brunei – dolar. Rupiah ialah mata wang Indonesia.'},
{s:'4.6',t:'pilih',q:'Antara berikut, yang manakah <b>bukan</b> mata wang negara ASEAN?',o:['won','kip','riel','peso'],a:0,ex:'Won ialah mata wang Korea. Kip (Laos), riel (Kemboja) dan peso (Filipina) ialah mata wang negara ASEAN.'},
{s:'4.6',t:'garis',q:'Gariskan jawapan yang betul.',text:'Mata wang Malaysia ialah {dolar|*ringgit|rupiah}.<br>Nilai RM1 berbanding mata wang negara lain {*boleh berubah|tidak pernah berubah} dari hari ke hari.',ex:'Mata wang Malaysia ialah ringgit (RM). Nilai RM1 berbanding mata wang asing berubah mengikut kadar pertukaran semasa.'},
{s:'4.6',k:'4.6.2',t:'isi',q:'Katakan pada hari ini <b>RM1 ≈ 3 800 rupiah</b> (contoh sahaja). Berapakah nilai RM2 dalam rupiah?',a:'7 600',suf:'rupiah',ex:'RM2 ≈ 2 × 3 800 = 7 600 rupiah. Kadar sebenar berubah setiap hari.'},
/* ---------- 4.7 Simpanan dan pelaburan ---------- */
{s:'4.7',t:'garis',q:'Gariskan <b>semua</b> barang <b>keperluan</b>.',w:['beras','ubat','baju sekolah','anak patung','gula-gula','topi berjenama'],a:[0,1,2],ex:'Keperluan ialah barang yang mesti ada: beras, ubat dan baju sekolah. Anak patung, gula-gula dan topi berjenama ialah kehendak.'},
{s:'4.7',t:'isi',q:'Aiman menyimpan RM3.50 setiap minggu di dalam tabung. Berapakah simpanannya selepas 6 minggu?',a:'21',pre:'RM',ex:'6 × RM3.50 = RM21.00. Simpanan Aiman ialah RM21.'},
{s:'4.7',k:'4.7.2',t:'pilih',q:'Hana mendapat duit raya RM150. Apakah tindakan yang <b>paling bijak</b>?',o:['Simpan sebahagian di dalam akaun bank','Belanjakan semua untuk gula-gula','Simpan di bawah bantal','Beri pinjam kepada orang yang tidak dikenali'],a:0,ex:'Wang di dalam akaun bank selamat dan boleh digunakan untuk masa depan atau kecemasan.'},
{s:'4.7',k:'4.7.2',t:'garis',q:'Gariskan <b>semua</b> sebab kita perlu menyimpan wang.',w:['untuk kecemasan','untuk kegunaan masa depan','supaya wang cepat habis','untuk membeli barang yang diperlukan kelak','supaya boleh membazir'],a:[0,1,3],ex:'Kita menyimpan wang untuk kecemasan, kegunaan masa depan dan barang yang diperlukan kelak. Membazir bukan sebab menyimpan.'},
/* ---------- 4.8 Penyelesaian masalah ---------- */
{s:'4.8',t:'pilih',q:'Cerita manakah yang sesuai dengan ayat matematik <b>RM1 840 ÷ 4 = RM460</b>?',o:['Ayah membahagikan RM1 840 sama rata kepada 4 orang anak. Setiap anak mendapat RM460.','Ayah memberi RM1 840 kepada setiap 4 orang anak. Jumlahnya RM460.','Ayah ada RM1 840. Dia membelanjakan RM4. Bakinya RM460.'],a:0,ex:'Bahagi bermaksud kongsi sama rata. RM1 840 dikongsi sama rata oleh 4 orang: RM1 840 ÷ 4 = RM460 seorang.'},
{s:'4.8',t:'isi',q:'Berdasarkan jadual, berapakah jumlah harga sehelai baju dan sehelai seluar?',v:KLV.jadual([['Barang','Harga'],['Kasut','RM89.90'],['Baju','RM45.50 lebih murah daripada kasut'],['Seluar','RM12.30 lebih mahal daripada baju']]),a:'101.10',pre:'RM',ex:'Baju = RM89.90 − RM45.50 = RM44.40. Seluar = RM44.40 + RM12.30 = RM56.70. Jumlah = RM44.40 + RM56.70 = RM101.10.'},
{s:'4.8',t:'pilih',q:'Siti mahu membeli sebuah basikal dan sebuah topi keledar. Dia ada RM700. <b>Pilih DUA</b> pasangan yang boleh dibeli.',v:KLV.jadual([['Barang','Harga'],['Basikal P','RM459'],['Basikal Q','RM620'],['Topi keledar X','RM85'],['Topi keledar Y','RM149']]),o:['P dan X','P dan Y','Q dan X','Q dan Y'],a:[0,1],ex:'P + X = RM544 dan P + Y = RM608 (kurang daripada RM700). Q + X = RM705 dan Q + Y = RM769 melebihi RM700.'},
{s:'4.8',pg:1,t:'garis',q:'Gariskan jawapan yang betul.',text:'Puan Lim ada RM2 000. Dia membeli 4 buah kipas berharga RM135.50 sebuah. Baki wangnya ialah {RM1 864.50|*RM1 458|RM542}.',ex:'4 × RM135.50 = RM542. RM2 000 − RM542 = RM1 458.'},
{s:'4.8',t:'pilih',q:'Encik Ravi membayar RM3 150 untuk 6 buah kerusi yang sama harga. Berapakah harga sebuah kerusi?',o:['RM525','RM520','RM552','RM3 144'],a:0,ex:'RM3 150 ÷ 6 = RM525. Semak: 6 × RM525 = RM3 150.'}
]};
