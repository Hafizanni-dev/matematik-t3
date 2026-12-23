/* ================= KUIZLAH · UNIT 1: NOMBOR HINGGA 10 000 =================
   Soalan BAHARU (bukan salinan latihan drag & drop) berdasarkan gaya Modul Masteri PBD Unit 1 (PDF 3–14).
   5 MODUL × 22 SOALAN = 110 (setiap modul: 1.1=3, 1.2=3, 1.3=2, 1.4=3, 1.5=2, 1.6=3, 1.7=2, 1.8=4).
   Modul 1 (tanpa m): pilih 7, isi 6, padan 4, garis 5; rajah 5. M2: pilih 8, isi 6, padan 3, garis 5; rajah 7.
   M3: pilih 7, isi 7, padan 3, garis 5; rajah 7. M4: pilih 7, isi 7, padan 3, garis 5; rajah 6. M5: pilih 7, isi 7, padan 3, garis 5; rajah 7.
   Format: lihat js/65-enjin-kuiz-langsung.js dan _alat/BRIEF-KUIZ-LANGSUNG.md */
window.__KL=window.__KL||{};window.__KL[1]={
SUBS:[['1.1','1.1 Nilai nombor'],['1.2','1.2 Menulis nombor'],['1.3','1.3 Rangkaian nombor'],['1.4','1.4 Nilai tempat'],['1.5','1.5 Menganggar'],['1.6','1.6 Membundarkan'],['1.7','1.7 Pola nombor'],['1.8','1.8 Penyelesaian masalah']],
Q:[
/* ---------- 1.1 Nilai nombor ---------- */
{s:'1.1',t:'pilih',q:'Nombor manakah yang ditunjukkan oleh blok asas sepuluh di bawah?',v:KLV.blok(2,3,0,5),o:['2 305','2 350','235','3 205'],a:0,ex:'2 ribu + 3 ratus + 0 puluh + 5 sa = 2 305.'},
{s:'1.1',t:'garis',q:'Cikgu Aminah: "Nombor saya lebih besar daripada 6 230 tetapi lebih kecil daripada 6 240."<br>Gariskan <b>semua</b> nombor yang mungkin.',w:['6 235','6 325','6 238','6 241','6 229','6 230'],a:[0,2],ex:'Nombor itu mesti di antara 6 230 dan 6 240: 6 235 dan 6 238. 6 230 tidak lebih besar daripada 6 230.'},
{s:'1.1',t:'pilih',q:'Susunan manakah mengikut <b>tertib menaik</b>?',o:['4 087, 4 708, 4 780, 4 870','4 087, 4 780, 4 708, 4 870','4 870, 4 780, 4 708, 4 087','4 708, 4 087, 4 780, 4 870'],a:0,ex:'Digit ribu sama (4). Bandingkan digit ratus: 0 < 7 < 8. Bagi 4 708 dan 4 780, puluh 0 < 8.'},
/* ---------- 1.2 Menulis nombor ---------- */
{s:'1.2',t:'isi',q:'Tulis <b>tujuh ribu empat puluh</b> dalam angka.',a:'7 040|7040',ex:'7 ribu, 0 ratus, 4 puluh, 0 sa = 7 040.'},
{s:'1.2',t:'padan',q:'Padankan perkataan dengan nombor dalam angka.',p:[['tiga ribu sebelas','3 011'],['tiga ribu seratus','3 100'],['tiga ribu sepuluh','3 010']],x:['3 110'],ex:'Tulis 0 bagi nilai tempat yang tiada: 3 011 (tiada ratus), 3 100 (tiada puluh dan sa), 3 010 (tiada ratus dan sa).'},
{s:'1.2',t:'garis',q:'Gariskan jawapan yang betul.',text:'2 906 dalam perkataan ialah {dua ribu sembilan puluh enam|*dua ribu sembilan ratus enam|dua ribu sembilan ratus enam puluh}.',ex:'2 906 = 2 ribu + 9 ratus + 0 puluh + 6 sa = dua ribu sembilan ratus enam (sifar tidak disebut).'},
/* ---------- 1.3 Rangkaian nombor ---------- */
{s:'1.3',t:'isi',q:'Lengkapkan rangkaian nombor.',v:KLV.garisNombor(4560,4600,10,{tanda:{4560:'',4570:'',4580:'?',4590:'?',4600:''},semua:false}),text:'4 560, 4 570, {0}, {1}, 4 600',a:['4 580','4 590'],ex:'Bilang menaik sepuluh-sepuluh: 4 570 + 10 = 4 580; 4 580 + 10 = 4 590.'},
{s:'1.3',t:'pilih',q:'Bilang menurun seratus-seratus.<br>6 240, 6 140, 6 040, <b>?</b>',o:['5 940','6 940','5 040','6 030'],a:0,ex:'6 040 − 100 = 5 940. Digit ratus 0 tidak boleh ditolak 1, jadi digit ribu berkurang: 6 040 → 5 940.'},
/* ---------- 1.4 Nilai tempat ---------- */
{s:'1.4',t:'padan',q:'Padankan nilai digit <b>6</b> dalam setiap nombor.',p:[['6 125','6 000'],['3 641','600'],['2 869','60'],['8 016','6']],ex:'Nilai digit bergantung pada nilai tempat: ribu (6 000), ratus (600), puluh (60), sa (6).'},
{s:'1.4',t:'garis',q:'Gariskan jawapan yang betul.',text:'Dalam nombor 5 382, digit 3 berada di tempat {sa|puluh|*ratus|ribu}. Nilai digitnya ialah {3|30|*300}.',ex:'5 382: 5 ribu, 3 ratus, 8 puluh, 2 sa. Nilai digit 3 = 3 × 100 = 300.'},
{s:'1.4',t:'pilih',q:'Dalam nombor manakah nilai digit bagi digit <b>7</b> ialah <b>70</b>?',o:['2 573','7 215','1 750','3 427'],a:0,ex:'Nilai digit 70 bermaksud 7 di tempat puluh: 2 573. (7 215 → 7 000; 1 750 → 700; 3 427 → 7.)'},
/* ---------- 1.5 Menganggar ---------- */
{s:'1.5',t:'pilih',q:'Kotak kecil berisi <b>300</b> batang pensel. Kotak besar boleh memuatkan 3 kotak kecil. Anggaran bilangan pensel di dalam kotak besar ialah …',v:'<svg class="klv" viewBox="0 0 300 140" width="300"><rect x="20" y="62" width="60" height="50" rx="4" fill="#fde68a" stroke="#92400e" stroke-width="2"/><text x="50" y="92" text-anchor="middle" font-size="14" fill="#92400e">300</text><text x="50" y="132" text-anchor="middle" font-size="13">kotak kecil</text><rect x="120" y="22" width="170" height="90" rx="4" fill="#fef3c7" stroke="#92400e" stroke-width="2"/><rect x="128" y="62" width="50" height="44" rx="3" fill="none" stroke="#d97706" stroke-dasharray="4 3"/><rect x="180" y="62" width="50" height="44" rx="3" fill="none" stroke="#d97706" stroke-dasharray="4 3"/><rect x="232" y="62" width="50" height="44" rx="3" fill="none" stroke="#d97706" stroke-dasharray="4 3"/><text x="205" y="48" text-anchor="middle" font-size="16" font-weight="bold" fill="#92400e">?</text><text x="205" y="132" text-anchor="middle" font-size="13">kotak besar</text></svg>',o:['lebih kurang 900 batang','lebih kurang 300 batang','kurang daripada 300 batang','lebih kurang 9 000 batang'],a:0,ex:'Kotak besar ≈ 3 kotak kecil: 300 + 300 + 300 = 900. Anggaran: lebih kurang 900 batang.'},
{s:'1.5',t:'garis',q:'Bekas P separuh penuh berisi 500 biji manik. Bekas Q sama besar. Gariskan anggaran yang munasabah.',v:'<svg class="klv" viewBox="0 0 260 150" width="260"><rect x="30" y="15" width="70" height="105" rx="8" fill="#fff" stroke="#334155" stroke-width="2"/><rect x="32" y="68" width="66" height="50" rx="6" fill="#93c5fd"/><text x="65" y="138" text-anchor="middle" font-size="13">P: 500 biji</text><rect x="160" y="15" width="70" height="105" rx="8" fill="#fff" stroke="#334155" stroke-width="2"/><rect x="162" y="104" width="66" height="14" rx="5" fill="#93c5fd"/><text x="195" y="138" text-anchor="middle" font-size="13">Q</text></svg>',text:'Bilangan manik di dalam bekas Q {lebih daripada|*kurang daripada|lebih kurang} 500 biji.',ex:'Bekas Q diisi lebih rendah daripada bekas P (separuh penuh), jadi kurang daripada 500 biji.'},
/* ---------- 1.6 Membundarkan ---------- */
{s:'1.6',pg:1,t:'padan',q:'Bundarkan setiap nombor kepada <b>ratus terdekat</b>.',p:[['3 271','3 300'],['5 849','5 800'],['6 950','7 000'],['1 408','1 400']],x:['3 200'],ex:'Lihat digit puluh: 3 271 (7 ≥ 5) → 3 300; 5 849 (4 < 5) → 5 800; 6 950 (5 ≥ 5) → 7 000; 1 408 (0 < 5) → 1 400.'},
{s:'1.6',pg:1,t:'isi',q:'Bundarkan nombor <b>8 465</b>.',text:'Kepada puluh terdekat: {0}<br>Kepada ribu terdekat: {1}',a:['8 470','8 000'],ex:'Puluh terdekat: digit sa 5 ≥ 5 → 8 470. Ribu terdekat: digit ratus 4 < 5 → 8 000.'},
{s:'1.6',t:'garis',q:'Gariskan <b>semua</b> nombor yang menjadi <b>4 000</b> apabila dibundarkan kepada ribu terdekat.',w:['3 499','3 500','4 280','4 501','3 960','4 499'],a:[1,2,4,5],ex:'Nombor dari 3 500 hingga 4 499 dibundarkan kepada 4 000. 3 499 → 3 000; 4 501 → 5 000.'},
/* ---------- 1.7 Pola nombor ---------- */
{s:'1.7',t:'padan',q:'Padankan siri nombor dengan polanya.',p:[['4 512, 4 515, 4 518','menaik tiga-tiga'],['7 340, 7 330, 7 320','menurun sepuluh-sepuluh'],['2 908, 3 008, 3 108','menaik seratus-seratus'],['9 700, 8 700, 7 700','menurun seribu-seribu']],x:['menaik sepuluh-sepuluh'],ex:'Cari beza dua nombor bersebelahan: +3, −10, +100, −1 000.'},
{s:'1.7',t:'isi',q:'Lengkapkan pola nombor menurun lapan-lapan.',text:'3 064, 3 056, 3 048, {0}, {1}',a:['3 040','3 032'],ex:'Tolak 8 setiap kali: 3 048 − 8 = 3 040; 3 040 − 8 = 3 032.'},
/* ---------- 1.8 Penyelesaian masalah ---------- */
{s:'1.8',t:'pilih',q:'Jadual menunjukkan bilangan tin yang dikutip untuk kitar semula. Kelas manakah mengutip tin <b>paling banyak</b>?',v:KLV.jadual([['Kelas','Bilangan tin'],['3 Melur','3 908'],['3 Kenanga','3 980'],['3 Mawar','3 890']]),o:['3 Kenanga','3 Melur','3 Mawar'],a:0,ex:'Ribu sama (3). Ratus: 9 (Melur, Kenanga) > 8 (Mawar). Puluh: 8 > 0, jadi 3 980 (Kenanga) paling banyak.'},
{s:'1.8',t:'pilih',q:'Bilangan penonton perlawanan bola sepak di Stadium Shah Alam dibundarkan kepada ribu terdekat menjadi <b>6 000</b>. Yang manakah mungkin bilangan sebenar penonton?',o:['5 506','5 482','6 517','6 615'],a:0,ex:'Nombor dari 5 500 hingga 6 499 menjadi 6 000. 5 506 → 6 000. (5 482 → 5 000; 6 517 dan 6 615 → 7 000.)'},
{s:'1.8',t:'isi',q:'Sebuah kilang membuat 2 450 paket biskut pada hari Isnin, 2 550 pada hari Selasa dan 2 650 pada hari Rabu. Jika pola sama, berapakah paket biskut pada hari <b>Jumaat</b>?',a:'2 850',suf:'paket',ex:'Pola menaik seratus-seratus: Khamis 2 650 + 100 = 2 750; Jumaat 2 750 + 100 = 2 850.'},
{s:'1.8',t:'isi',q:'Mei Ling memikirkan satu nombor 4 digit. Digit ribu ialah 6, digit ratus ialah 0, digit sa ialah 4, dan digit puluh 3 lebih daripada digit sa. Apakah nombor itu?',a:'6 074',ex:'Digit puluh = 4 + 3 = 7. Nombor: 6 ribu, 0 ratus, 7 puluh, 4 sa = 6 074.'}
]};

/* KUIZLAH · UNIT 1: Modul 2–5 (soalan baharu; tidak menyalin Modul 1 atau js/01-data-soalan-unit1.js).
   Setiap modul 22 soalan dengan taburan subtopik sama seperti Modul 1: 1.1=3, 1.2=3, 1.3=2, 1.4=3, 1.5=2, 1.6=3, 1.7=2, 1.8=4.
   Had DSKP: nombor ≤ 10 000; membundarkan kepada ribu terdekat sahaja; pola satu-satu hingga sepuluh-sepuluh, seratus-seratus, seribu-seribu. */
(function(){
var K=window.__KL[1];
/* ---------- rajah ---------- */
/* balang sama besar: [[label, aras isi 0–1],…] */
function JARS(L){var w=L.length*100+10,s='';L.forEach(function(j,i){var x=20+i*100,h=Math.round(101*j[1]);
  s+='<rect x="'+x+'" y="15" width="70" height="105" rx="8" fill="#fff" stroke="#334155" stroke-width="2"/>'+(h?'<rect x="'+(x+2)+'" y="'+(118-h)+'" width="66" height="'+h+'" rx="6" fill="#93c5fd"/>':'')+'<text x="'+(x+35)+'" y="140" text-anchor="middle" font-size="13">'+j[0]+'</text>';});
  return '<svg class="klv" viewBox="0 0 '+w+' 150" width="'+w+'">'+s+'</svg>';}
/* kad digit */
function KAD(d){var s='',w=d.length*62+8;d.forEach(function(n,i){var x=10+i*62;
  s+='<rect x="'+x+'" y="8" width="50" height="64" rx="8" fill="#fef3c7" stroke="#b45309" stroke-width="2"/><text x="'+(x+25)+'" y="52" text-anchor="middle" font-size="30" font-weight="bold" fill="#92400e">'+n+'</text>';});
  return '<svg class="klv" viewBox="0 0 '+w+' 80" width="'+w+'">'+s+'</svg>';}
/* abakus 4 batang: ribu, ratus, puluh, sa */
function ABAKUS(ri,ra,pu,sa){var D=[ri,ra,pu,sa],L=['Ribu','Ratus','Puluh','Sa'],C=['#f87171','#facc15','#4ade80','#60a5fa'],s='<rect x="10" y="150" width="260" height="12" rx="3" fill="#92400e"/>';
  D.forEach(function(n,i){var x=45+i*63;s+='<line x1="'+x+'" y1="20" x2="'+x+'" y2="150" stroke="#78350f" stroke-width="4"/>';
    for(var k=0;k<n;k++)s+='<ellipse cx="'+x+'" cy="'+(141-k*13)+'" rx="18" ry="6.5" fill="'+C[i]+'" stroke="#1f2937" stroke-width="1"/>';
    s+='<text x="'+x+'" y="180" text-anchor="middle" font-size="13">'+L[i]+'</text>';});
  return '<svg class="klv" viewBox="0 0 280 190" width="280">'+s+'</svg>';}

K.Q.push(
/* ===================== MODUL 2 ===================== */
/* ---------- 1.1 ---------- */
{m:2,s:'1.1',k:'1.1.2',t:'pilih',q:'Nombor manakah yang ditunjukkan oleh blok asas sepuluh di bawah?',v:KLV.blok(3,0,4,2),o:['3 042','3 420','342','3 402'],a:0,ex:'3 ribu + 0 ratus + 4 puluh + 2 sa = 3 042. Tiada blok ratus, jadi tulis 0 di tempat ratus.'},
{m:2,s:'1.1',k:'1.1.2',t:'pilih',q:'Antara nombor berikut, yang manakah <b>paling besar</b>?',o:['9 120','9 012','9 102','9 021'],a:0,ex:'Digit ribu sama (9). Bandingkan digit ratus: 1 (9 120, 9 102) > 0. Kemudian puluh: 2 > 0, jadi 9 120 paling besar.'},
{m:2,s:'1.1',k:'1.1.2',t:'pilih',q:'Susunan manakah mengikut <b>tertib menurun</b>?',o:['8 530, 8 503, 8 350, 8 305','8 503, 8 530, 8 350, 8 305','8 305, 8 350, 8 503, 8 530','8 530, 8 350, 8 503, 8 305'],a:0,ex:'Tertib menurun: besar ke kecil. Ratus: 5 > 3. 8 530 > 8 503 (puluh 3 > 0) dan 8 350 > 8 305.'},
/* ---------- 1.2 ---------- */
{m:2,s:'1.2',k:'1.2.1',t:'isi',q:'Tulis <b>sembilan ribu enam</b> dalam angka.',a:'9 006',ex:'9 ribu, 0 ratus, 0 puluh, 6 sa = 9 006.'},
{m:2,s:'1.2',k:'1.2.1',t:'garis',q:'Gariskan jawapan yang betul.',text:'4 015 dalam perkataan ialah {empat ribu lima puluh satu|*empat ribu lima belas|empat ribu seratus lima}.',ex:'4 015 = 4 ribu + 0 ratus + 1 puluh + 5 sa. 15 dibaca "lima belas": empat ribu lima belas.'},
{m:2,s:'1.2',k:'1.2.1',t:'padan',q:'Padankan perkataan dengan nombor dalam angka.',p:[['enam ribu dua ratus','6 200'],['enam ribu dua puluh','6 020'],['enam ribu dua','6 002']],x:['6 220'],ex:'Tulis 0 bagi nilai tempat yang tiada: 6 200 (tiada puluh dan sa), 6 020 (tiada ratus dan sa), 6 002 (tiada ratus dan puluh).'},
/* ---------- 1.3 ---------- */
{m:2,s:'1.3',k:'1.3.2',t:'isi',q:'Lengkapkan rangkaian nombor menaik seribu-seribu.',v:KLV.garisNombor(2475,6475,1000,{tanda:{2475:'',3475:'',4475:'?',5475:'?',6475:''},semua:false}),text:'2 475, 3 475, {0}, {1}, 6 475',a:['4 475','5 475'],ex:'Tambah 1 000 setiap kali (digit ribu bertambah 1): 3 475 → 4 475 → 5 475.'},
{m:2,s:'1.3',k:'1.3.1',t:'pilih',q:'Bilang menurun sepuluh-sepuluh.<br>7 030, 7 020, 7 010, <b>?</b>',o:['7 000','7 100','6 990','7 009'],a:0,ex:'7 010 − 10 = 7 000.'},
/* ---------- 1.4 ---------- */
{m:2,s:'1.4',k:'1.4.1',t:'garis',q:'Gariskan <b>semua</b> nombor yang nilai digit bagi digit 4 ialah <b>400</b>.',w:['3 482','4 238','1 849','7 450','6 904','2 413'],a:[0,3,5],ex:'Nilai digit 400 bermaksud 4 di tempat ratus: 3 482, 7 450, 2 413. (4 238 → 4 000; 1 849 → 40; 6 904 → 4.)'},
{m:2,s:'1.4',k:'1.4.2',t:'pilih',q:'6 000 + 50 + 8 = <b>?</b>',o:['6 058','6 508','6 580','658'],a:0,ex:'6 000 (ribu) + 0 ratus + 50 (puluh) + 8 (sa) = 6 058.'},
{m:2,s:'1.4',k:'1.4.2',t:'padan',q:'Padankan cerakinan dengan nombornya.',p:[['5 000 + 600 + 7','5 607'],['5 000 + 60 + 7','5 067'],['500 + 60 + 7','567'],['5 000 + 600 + 70','5 670']],x:['5 076'],ex:'Letakkan setiap nilai digit di tempatnya. Tempat yang tiada ditulis 0: 5 607, 5 067, 5 670. 500 + 60 + 7 = 567 (tiada ribu).'},
/* ---------- 1.5 ---------- */
{m:2,s:'1.5',k:'1.5.1',t:'pilih',q:'Balang A penuh berisi <b>1 000</b> biji gula-gula. Balang B sama besar diisi separuh. Anggaran gula-gula di dalam balang B ialah …',v:JARS([['A: 1 000 biji',1],['B',0.5]]),o:['lebih kurang 500 biji','lebih kurang 1 000 biji','lebih daripada 1 000 biji','lebih kurang 2 000 biji'],a:0,ex:'Separuh balang ≈ separuh daripada 1 000. 500 + 500 = 1 000, jadi balang B lebih kurang 500 biji.'},
{m:2,s:'1.5',k:'1.5.1',t:'garis',q:'Satu rak penuh memuatkan lebih kurang <b>200</b> buah buku. Perpustakaan mempunyai 5 rak penuh yang sama. (📚 = satu rak penuh)',v:KLV.gambar('📚',5),text:'Anggaran bilangan buku ialah {lebih kurang 200|*lebih kurang 1 000|lebih kurang 5 000} buah.',ex:'Bilang dua ratus-dua ratus bagi 5 rak: 200, 400, 600, 800, 1 000. Lebih kurang 1 000 buah.'},
/* ---------- 1.6 ---------- */
{m:2,s:'1.6',k:'1.6.1',t:'padan',q:'Bundarkan setiap nombor kepada <b>ribu terdekat</b>.',p:[['2 499','2 000'],['2 500','3 000'],['7 815','8 000'],['9 360','9 000']],x:['7 000'],ex:'Lihat digit ratus: 2 499 (4 < 5) → 2 000; 2 500 (5) → 3 000; 7 815 (8 ≥ 5) → 8 000; 9 360 (3 < 5) → 9 000.'},
{m:2,s:'1.6',k:'1.6.1',t:'pilih',q:'Titik <b>•</b> pada garis nombor mewakili satu nombor. Nombor itu dibundarkan kepada ribu terdekat menjadi …',v:KLV.garisNombor(5000,6000,100,{tanda:{5000:'',5500:'',5700:'•',6000:''},semua:false}),o:['6 000','5 000','5 700','5 500'],a:0,ex:'Titik itu (5 700) terletak selepas 5 500, lebih dekat dengan 6 000. Jadi dibundarkan menjadi 6 000.'},
{m:2,s:'1.6',k:'1.6.1',t:'isi',q:'Bundarkan <b>3 950</b> kepada ribu terdekat.',a:'4 000',ex:'Digit ratus ialah 9 (≥ 5), jadi digit ribu bertambah 1: 3 950 → 4 000.'},
/* ---------- 1.7 ---------- */
{m:2,s:'1.7',k:'1.7.1',t:'garis',q:'Gariskan jawapan yang betul.',text:'6 105, 6 109, 6 113, 6 117<br>Pola nombor ini ialah {menaik tiga-tiga|*menaik empat-empat|menurun empat-empat}.',ex:'Beza dua nombor bersebelahan: 6 109 − 6 105 = 4, dan nombor semakin besar. Pola: menaik empat-empat.'},
{m:2,s:'1.7',k:'1.7.2',t:'isi',q:'Lengkapkan pola nombor menurun seratus-seratus.',text:'4 320, 4 220, {0}, 4 020, {1}',a:['4 120','3 920'],ex:'Tolak 100 setiap kali: 4 220 − 100 = 4 120; 4 020 − 100 = 3 920.'},
/* ---------- 1.8 ---------- */
{m:2,s:'1.8',k:'1.8.1',t:'pilih',q:'Jadual menunjukkan bilangan anak pokok yang ditanam oleh tiga kampung. Kampung manakah menanam anak pokok <b>paling sedikit</b>?',v:KLV.jadual([['Kampung','Anak pokok'],['Kampung Baru','2 765'],['Kampung Paya','2 756'],['Kampung Hulu','2 675']]),o:['Kampung Hulu','Kampung Baru','Kampung Paya'],a:0,ex:'Ribu sama (2). Ratus: 6 (Hulu) < 7 (Baru, Paya). Jadi 2 675 (Kampung Hulu) paling sedikit.'},
{m:2,s:'1.8',k:'1.8.1',t:'isi',q:'Kumar ada empat kad digit di bawah. Dia menyusun semua kad untuk membina nombor 4 digit yang <b>paling besar</b>. Apakah nombor itu?',v:KAD([5,0,8,2]),a:'8 520',ex:'Susun digit dari besar ke kecil: 8, 5, 2, 0. Nombor paling besar ialah 8 520.'},
{m:2,s:'1.8',k:'1.8.1',t:'garis',q:'Bilangan peserta larian amal di Putrajaya ialah <b>7 000</b> apabila dibundarkan kepada ribu terdekat. Gariskan <b>semua</b> nombor yang mungkin bilangan sebenar peserta.',w:['7 480','6 500','6 499','7 501','6 812','7 050'],a:[0,1,4,5],ex:'Nombor dari 6 500 hingga 7 499 menjadi 7 000. 6 499 → 6 000; 7 501 → 8 000.'},
{m:2,s:'1.8',k:'1.8.1',t:'isi',q:'Sebuah kedai buku menjual 1 245 buah buku pada bulan Januari. Setiap bulan, jualan bertambah 1 000 buah. Berapakah buku yang dijual pada bulan <b>April</b>?',a:'4 245',suf:'buah',ex:'Menaik seribu-seribu: Februari 2 245, Mac 3 245, April 4 245.'},

/* ===================== MODUL 3 ===================== */
/* ---------- 1.1 ---------- */
{m:3,s:'1.1',k:'1.1.1',t:'padan',q:'Padankan nama nombor dengan angkanya.',p:[['empat ribu sembilan','4 009'],['empat ribu sembilan puluh','4 090'],['empat ribu sembilan ratus','4 900']],x:['4 990'],ex:'4 009: tiada ratus dan puluh. 4 090: tiada ratus dan sa. 4 900: tiada puluh dan sa.'},
{m:3,s:'1.1',k:'1.1.2',t:'isi',q:'Tulis nombor yang ditunjukkan oleh blok asas sepuluh.',v:KLV.blok(4,1,2,7),a:'4 127',ex:'4 ribu + 1 ratus + 2 puluh + 7 sa = 4 127.'},
{m:3,s:'1.1',k:'1.1.2',t:'garis',q:'Bandingkan nombor. Gariskan jawapan yang betul.',text:'6 709 {*lebih besar daripada|lebih kecil daripada} 6 097.<br>3 450 {lebih besar daripada|*lebih kecil daripada} 3 504.',ex:'6 709 dan 6 097: ratus 7 > 0, jadi 6 709 lebih besar. 3 450 dan 3 504: ratus 4 < 5, jadi 3 450 lebih kecil.'},
/* ---------- 1.2 ---------- */
{m:3,s:'1.2',k:'1.2.1',t:'pilih',q:'Tulis <b>8 060</b> dalam perkataan.',o:['lapan ribu enam puluh','lapan ribu enam ratus','lapan ribu enam','lapan ribu enam belas'],a:0,ex:'8 060 = 8 ribu + 0 ratus + 6 puluh + 0 sa = lapan ribu enam puluh.'},
{m:3,s:'1.2',k:'1.2.1',t:'isi',q:'Tulis <b>lima ribu tiga ratus empat belas</b> dalam angka.',a:'5 314',ex:'5 ribu, 3 ratus, empat belas (1 puluh 4 sa) = 5 314.'},
{m:3,s:'1.2',k:'1.2.1',t:'isi',q:'Tulis dalam angka.',text:'dua ribu tujuh puluh = {0}<br>sembilan ribu empat ratus = {1}',a:['2 070','9 400'],ex:'2 ribu, 0 ratus, 7 puluh, 0 sa = 2 070. 9 ribu, 4 ratus, 0 puluh, 0 sa = 9 400.'},
/* ---------- 1.3 ---------- */
{m:3,s:'1.3',k:'1.3.1',t:'pilih',q:'Bilang menaik satu-satu. Nombor manakah di tempat <b>?</b>',v:KLV.garisNombor(3996,4001,1,{tanda:{3996:'',3997:'',3998:'',3999:'',4000:'?',4001:''},semua:false}),o:['4 000','3 900','4 100','3 910'],a:0,ex:'3 999 + 1 = 4 000. Selepas 9 sa, 9 puluh dan 9 ratus, digit ribu bertambah 1.'},
{m:3,s:'1.3',k:'1.3.2',t:'isi',q:'Lengkapkan rangkaian nombor menurun lima-lima.',text:'8 040, 8 035, {0}, {1}, 8 020',a:['8 030','8 025'],ex:'Tolak 5 setiap kali: 8 035 − 5 = 8 030; 8 030 − 5 = 8 025.'},
/* ---------- 1.4 ---------- */
{m:3,s:'1.4',k:'1.4.1',t:'padan',q:'Jadual nilai tempat menunjukkan nombor 9 584. Padankan setiap digit dengan nilai digitnya.',v:KLV.jadual([['Ribu','Ratus','Puluh','Sa'],['9','5','8','4']]),p:[['digit 9','9 000'],['digit 5','500'],['digit 8','80'],['digit 4','4']],x:['50'],ex:'Nilai digit = digit × nilai tempat: 9 × 1 000 = 9 000; 5 × 100 = 500; 8 × 10 = 80; 4 × 1 = 4.'},
{m:3,s:'1.4',k:'1.4.1',t:'pilih',q:'Apakah nilai tempat bagi digit <b>0</b> dalam nombor 3 607?',o:['puluh','ratus','sa','ribu'],a:0,ex:'3 607: 3 ribu, 6 ratus, 0 puluh, 7 sa. Digit 0 di tempat puluh.'},
{m:3,s:'1.4',k:'1.4.2',t:'garis',q:'Gariskan jawapan yang betul.',text:'2 958 = 2 000 + {9|90|*900} + 50 + 8',ex:'Digit 9 dalam 2 958 berada di tempat ratus, jadi nilainya 900. 2 000 + 900 + 50 + 8 = 2 958.'},
/* ---------- 1.5 ---------- */
{m:3,s:'1.5',k:'1.5.1',t:'pilih',q:'Balang X yang separuh penuh berisi 400 biji guli. Semua balang sama besar. Balang manakah berisi <b>lebih kurang 800</b> biji guli?',v:JARS([['X: 400 biji',0.5],['Y',1],['Z',0.15]]),o:['Y','Z','X'],a:0,ex:'Balang penuh ≈ 2 kali balang separuh penuh: 400 + 400 = 800. Balang Y penuh.'},
{m:3,s:'1.5',k:'1.5.1',t:'garis',q:'Satu bakul 🧺 berisi lebih kurang <b>100</b> biji rambutan. Pak Samad ada 6 bakul penuh.',v:KLV.gambar('🧺',6),text:'Anggaran bilangan rambutan ialah {lebih kurang 100|*lebih kurang 600|lebih kurang 6 000} biji.',ex:'Bilang seratus-seratus bagi 6 bakul: 100, 200, 300, 400, 500, 600. Lebih kurang 600 biji.'},
/* ---------- 1.6 ---------- */
{m:3,s:'1.6',k:'1.6.1',t:'isi',q:'Bundarkan kepada <b>ribu terdekat</b>.',text:'6 481 → {0}<br>8 703 → {1}',a:['6 000','9 000'],ex:'6 481: digit ratus 4 < 5 → 6 000. 8 703: digit ratus 7 ≥ 5 → 9 000.'},
{m:3,s:'1.6',k:'1.6.1',t:'garis',q:'Gariskan jawapan yang betul.',text:'5 500 dibundarkan kepada ribu terdekat ialah {5 000|*6 000}.<br>5 499 dibundarkan kepada ribu terdekat ialah {*5 000|6 000}.',ex:'5 500: digit ratus 5 → bundarkan ke atas, 6 000. 5 499: digit ratus 4 → kekal 5 000.'},
{m:3,s:'1.6',k:'1.6.1',t:'pilih',q:'Nombor manakah menjadi <b>9 000</b> apabila dibundarkan kepada ribu terdekat?',o:['8 612','8 461','9 532','8 499'],a:0,ex:'8 612: digit ratus 6 ≥ 5 → 9 000. (8 461 dan 8 499 → 8 000; 9 532 → 10 000.)'},
/* ---------- 1.7 ---------- */
{m:3,s:'1.7',k:'1.7.1',t:'padan',q:'Padankan siri nombor dengan polanya.',p:[['1 205, 1 207, 1 209','menaik dua-dua'],['6 450, 6 445, 6 440','menurun lima-lima'],['3 100, 4 100, 5 100','menaik seribu-seribu'],['8 920, 8 820, 8 720','menurun seratus-seratus']],x:['menaik lima-lima'],ex:'Cari beza dua nombor bersebelahan: +2, −5, +1 000, −100.'},
{m:3,s:'1.7',k:'1.7.2',t:'isi',q:'Lengkapkan pola nombor menaik sembilan-sembilan.',text:'2 118, 2 127, {0}, 2 145, {1}',a:['2 136','2 154'],ex:'Tambah 9 setiap kali: 2 127 + 9 = 2 136; 2 145 + 9 = 2 154.'},
/* ---------- 1.8 ---------- */
{m:3,s:'1.8',k:'1.8.1',t:'pilih',q:'Jadual menunjukkan bilangan pengunjung Zoo Negara. Bundarkan bilangan pengunjung hari <b>Ahad</b> kepada ribu terdekat.',v:KLV.jadual([['Hari','Pengunjung'],['Sabtu','5 380'],['Ahad','5 830'],['Isnin','3 580']]),o:['6 000','5 000','5 800','5 900'],a:0,ex:'Ahad: 5 830. Digit ratus 8 ≥ 5, jadi dibundarkan menjadi 6 000.'},
{m:3,s:'1.8',k:'1.8.1',t:'isi',q:'Aiman memikirkan satu nombor 4 digit. Digit ribu ialah 3. Digit ratus 2 lebih daripada digit ribu. Digit puluh ialah 0. Digit sa sama dengan digit ratus. Apakah nombor itu?',a:'3 505',ex:'Ribu 3; ratus 3 + 2 = 5; puluh 0; sa 5. Nombor itu ialah 3 505.'},
{m:3,s:'1.8',k:'1.8.1',t:'pilih',q:'Jadual menunjukkan simpanan Siti. Simpanannya bertambah dengan pola yang sama setiap bulan. Berapakah simpanannya pada bulan <b>Mei</b>?',v:KLV.jadual([['Bulan','Simpanan'],['Januari','RM1 250'],['Februari','RM1 350'],['Mac','RM1 450']]),o:['RM1 650','RM1 550','RM1 750','RM2 250'],a:0,ex:'Pola menaik seratus-seratus: April RM1 450 + RM100 = RM1 550; Mei RM1 550 + RM100 = RM1 650.'},
{m:3,s:'1.8',k:'1.8.1',t:'garis',q:'Nombor tiket bertuah lebih besar daripada 7 450 dan digit sanya ialah 6. Gariskan <b>semua</b> nombor tiket bertuah.',w:['7 456','7 446','8 016','7 506','7 465','6 996'],a:[0,2,3],ex:'7 456, 8 016 dan 7 506 lebih besar daripada 7 450 dan berakhir dengan 6. (7 446 dan 6 996 lebih kecil; 7 465 digit sanya 5.)'},

/* ===================== MODUL 4 ===================== */
/* ---------- 1.1 ---------- */
{m:4,s:'1.1',k:'1.1.1',t:'garis',q:'Gariskan sebutan yang betul.',text:'Nombor 6 014 disebut {enam ribu seratus empat|*enam ribu empat belas|enam ribu empat puluh satu}.',ex:'6 014 = 6 ribu + 0 ratus + 1 puluh + 4 sa. 14 disebut "empat belas": enam ribu empat belas.'},
{m:4,s:'1.1',k:'1.1.2',t:'pilih',q:'Blok asas sepuluh menunjukkan satu nombor. Nombor manakah <b>lebih besar</b> daripada nombor itu?',v:KLV.blok(2,0,6,3),o:['2 360','2 036','2 060','2 003'],a:0,ex:'Blok menunjukkan 2 063. Bandingkan ratus: 2 360 mempunyai 3 ratus, 2 063 tiada ratus. Jadi 2 360 > 2 063.'},
{m:4,s:'1.1',k:'1.1.2',t:'isi',q:'Susun nombor 5 609, 5 069 dan 5 690 mengikut <b>tertib menaik</b>.',text:'{0}, {1}, {2}',a:['5 069','5 609','5 690'],ex:'Ribu sama (5). Ratus: 0 < 6, jadi 5 069 paling kecil. 5 609 dan 5 690: puluh 0 < 9.'},
/* ---------- 1.2 ---------- */
{m:4,s:'1.2',k:'1.2.1',t:'padan',q:'Padankan nombor dengan perkataannya.',p:[['3 008','tiga ribu lapan'],['3 080','tiga ribu lapan puluh'],['3 800','tiga ribu lapan ratus']],x:['tiga ribu lapan belas'],ex:'3 008: 8 di tempat sa. 3 080: 8 di tempat puluh. 3 800: 8 di tempat ratus. (Tiga ribu lapan belas = 3 018.)'},
{m:4,s:'1.2',k:'1.2.1',t:'garis',q:'Gariskan jawapan yang betul.',text:'<b>Sepuluh ribu</b> dalam angka ialah {1 000|*10 000|10 100}.',ex:'Sepuluh ribu = 10 000, iaitu 1 lebih daripada 9 999.'},
{m:4,s:'1.2',k:'1.2.1',t:'pilih',q:'Harga sebuah peti sejuk ialah RM2 999. Bagaimanakah 2 999 ditulis dalam perkataan?',o:['dua ribu sembilan ratus sembilan puluh sembilan','dua ribu sembilan puluh sembilan','dua ribu sembilan ratus sembilan belas','dua ribu sembilan ratus sembilan'],a:0,ex:'2 999 = 2 ribu + 9 ratus + 9 puluh + 9 sa = dua ribu sembilan ratus sembilan puluh sembilan.'},
/* ---------- 1.3 ---------- */
{m:4,s:'1.3',k:'1.3.1',t:'isi',q:'Bilang menaik seratus-seratus. Lengkapkan.',v:KLV.garisNombor(6700,7100,100,{tanda:{6700:'',6800:'?',6900:'',7000:'?',7100:''},semua:false}),text:'6 700, {0}, 6 900, {1}, 7 100',a:['6 800','7 000'],ex:'Tambah 100 setiap kali: 6 700 + 100 = 6 800; 6 900 + 100 = 7 000.'},
{m:4,s:'1.3',k:'1.3.2',t:'garis',q:'Rangkaian nombor menurun dua-dua. Gariskan nombor seterusnya.',text:'9 006, 9 004, 9 002, {9 001|*9 000|8 999}',ex:'Tolak 2 setiap kali: 9 002 − 2 = 9 000.'},
/* ---------- 1.4 ---------- */
{m:4,s:'1.4',k:'1.4.1',t:'pilih',q:'Abakus menunjukkan satu nombor. Apakah nilai digit bagi digit di tempat <b>ratus</b>?',v:ABAKUS(5,3,0,8),o:['300','3','30','3 000'],a:0,ex:'Abakus menunjukkan 5 308. Digit di tempat ratus ialah 3, nilainya 3 × 100 = 300.'},
{m:4,s:'1.4',k:'1.4.2',t:'isi',q:'Lengkapkan cerakinan nilai digit.',text:'4 650 = {0} + 600 + {1}',a:['4 000','50'],ex:'4 650 = 4 000 (ribu) + 600 (ratus) + 50 (puluh). Digit sa ialah 0.'},
{m:4,s:'1.4',k:'1.4.1',t:'garis',q:'Gariskan <b>semua</b> nombor yang mempunyai digit 8 di tempat <b>puluh</b>.',w:['3 182','8 314','5 087','2 806','1 288','6 830'],a:[0,2,4],ex:'Tempat puluh ialah digit kedua dari kanan: 3 182, 5 087, 1 288. (8 314: 8 di tempat ribu; 2 806 dan 6 830: 8 di tempat ratus.)'},
/* ---------- 1.5 ---------- */
{m:4,s:'1.5',k:'1.5.1',t:'pilih',q:'Balang P yang separuh penuh berisi 300 biji guli. Semua balang sama besar. Balang manakah berisi <b>kurang daripada 300</b> biji guli?',v:JARS([['P: 300 biji',0.5],['Q',0.9],['R',0.2]]),o:['R','Q','P'],a:0,ex:'Balang R diisi lebih rendah daripada balang P, jadi kurang daripada 300 biji. Balang Q lebih tinggi (lebih daripada 300).'},
{m:4,s:'1.5',k:'1.5.1',t:'padan',q:'Satu kotak penuh berisi lebih kurang <b>1 000</b> helai kertas. Padankan anggaran yang munasabah.',p:[['2 kotak penuh','lebih kurang 2 000 helai'],['separuh kotak','lebih kurang 500 helai'],['5 kotak penuh','lebih kurang 5 000 helai']],x:['lebih kurang 10 000 helai'],ex:'Bilang seribu-seribu: 2 kotak ≈ 2 000; 5 kotak ≈ 5 000. Separuh kotak ≈ 500 (500 + 500 = 1 000).'},
/* ---------- 1.6 ---------- */
{m:4,s:'1.6',k:'1.6.1',t:'pilih',q:'Bundarkan <b>7 499</b> kepada ribu terdekat.',o:['7 000','8 000','7 500','7 400'],a:0,ex:'Digit ratus ialah 4 (< 5), jadi digit ribu kekal: 7 499 → 7 000.'},
{m:4,s:'1.6',k:'1.6.1',t:'padan',q:'Bundarkan setiap nombor kepada <b>ribu terdekat</b>.',p:[['1 530','2 000'],['4 096','4 000'],['8 501','9 000'],['9 712','10 000']],x:['8 000'],ex:'Lihat digit ratus: 1 530 (5) → 2 000; 4 096 (0) → 4 000; 8 501 (5) → 9 000; 9 712 (7) → 10 000.'},
{m:4,s:'1.6',k:'1.6.1',t:'isi',q:'Satu nombor menjadi <b>5 000</b> apabila dibundarkan kepada ribu terdekat.',text:'Nombor terkecil yang mungkin: {0}<br>Nombor terbesar yang mungkin: {1}',a:['4 500','5 499'],ex:'Nombor dari 4 500 hingga 5 499 dibundarkan menjadi 5 000. 4 499 → 4 000 dan 5 500 → 6 000.'},
/* ---------- 1.7 ---------- */
{m:4,s:'1.7',k:'1.7.1',t:'pilih',q:'Apakah pola bagi siri nombor ini?<br>8 615, 7 615, 6 615, 5 615',o:['menurun seribu-seribu','menurun seratus-seratus','menaik seribu-seribu','menurun sepuluh-sepuluh'],a:0,ex:'Digit ribu berkurang 1 setiap kali (8, 7, 6, 5): menurun seribu-seribu.'},
{m:4,s:'1.7',k:'1.7.2',t:'isi',q:'Lengkapkan pola nombor menaik tiga-tiga.',text:'1 093, 1 096, 1 099, {0}, {1}, 1 108',a:['1 102','1 105'],ex:'Tambah 3 setiap kali: 1 099 + 3 = 1 102; 1 102 + 3 = 1 105; 1 105 + 3 = 1 108.'},
/* ---------- 1.8 ---------- */
{m:4,s:'1.8',k:'1.8.1',t:'pilih',q:'Jadual menunjukkan bilangan buku yang dibaca dalam program NILAM. Kelas manakah membaca buku <b>paling sedikit</b>?',v:KLV.jadual([['Kelas','Buku dibaca'],['3 Bestari','1 208'],['3 Cemerlang','1 280'],['3 Dinamik','1 082']]),o:['3 Dinamik','3 Bestari','3 Cemerlang'],a:0,ex:'Ribu sama (1). Ratus: 0 (3 Dinamik) < 2. Jadi 1 082 paling sedikit.'},
{m:4,s:'1.8',k:'1.8.1',t:'isi',q:'Mei Ling menyusun semua kad digit di bawah untuk membina nombor 4 digit yang <b>paling kecil</b>. Apakah nombor itu?',v:KAD([3,9,1,6]),a:'1 369',ex:'Susun digit dari kecil ke besar: 1, 3, 6, 9. Nombor paling kecil ialah 1 369.'},
{m:4,s:'1.8',k:'1.8.1',t:'garis',q:'Encik Rahman menternak <b>2 846</b> ekor ayam. Gariskan jawapan yang betul.',text:'Dibundarkan kepada ribu terdekat, bilangan ayam ialah {2 000|*3 000|2 800} ekor.<br>Nilai digit bagi digit 8 ialah {8|80|*800}.',ex:'2 846: digit ratus 8 ≥ 5, jadi 3 000. Digit 8 di tempat ratus: 8 × 100 = 800.'},
{m:4,s:'1.8',k:'1.8.1',t:'isi',q:'Pada jam 8 pagi, 2 340 botol kicap telah diisi di sebuah kilang. Setiap jam, 1 000 botol lagi diisi. Berapakah jumlah botol yang telah diisi pada jam <b>12 tengah hari</b>?',a:'6 340',suf:'botol',ex:'Menaik seribu-seribu: jam 9 → 3 340, jam 10 → 4 340, jam 11 → 5 340, jam 12 → 6 340.'},

/* ===================== MODUL 5 ===================== */
/* ---------- 1.1 ---------- */
{m:5,s:'1.1',k:'1.1.1',t:'pilih',q:'Bagaimanakah nombor <b>9 470</b> disebut?',o:['sembilan ribu empat ratus tujuh puluh','sembilan ribu empat puluh tujuh','sembilan ribu tujuh ratus empat puluh','sembilan ribu empat ratus tujuh'],a:0,ex:'9 470 = 9 ribu + 4 ratus + 7 puluh + 0 sa = sembilan ribu empat ratus tujuh puluh.'},
{m:5,s:'1.1',k:'1.1.2',t:'garis',q:'Gariskan <b>semua</b> nombor yang <b>lebih kecil</b> daripada nombor yang ditunjukkan oleh blok di bawah.',v:KLV.blok(3,2,0,0),w:['3 020','3 210','2 999','3 202','3 199','4 000'],a:[0,2,4],ex:'Blok menunjukkan 3 200. Lebih kecil: 3 020, 2 999, 3 199. (3 210, 3 202 dan 4 000 lebih besar.)'},
{m:5,s:'1.1',k:'1.1.2',t:'padan',q:'Susun nombor 7 104, 7 410, 7 140, 7 401 mengikut <b>tertib menurun</b>. Padankan.',p:[['Paling besar','7 410'],['Kedua','7 401'],['Ketiga','7 140'],['Paling kecil','7 104']],ex:'Ratus: 4 > 1. 7 410 > 7 401 (puluh 1 > 0). 7 140 > 7 104 (puluh 4 > 0).'},
/* ---------- 1.2 ---------- */
{m:5,s:'1.2',k:'1.2.1',t:'isi',q:'Tulis dalam angka.',text:'empat ribu tujuh = {0}<br>empat ribu tujuh puluh = {1}',a:['4 007','4 070'],ex:'Empat ribu tujuh: 7 di tempat sa = 4 007. Empat ribu tujuh puluh: 7 di tempat puluh = 4 070.'},
{m:5,s:'1.2',k:'1.2.1',t:'pilih',q:'Jason menulis 5 090 sebagai "lima ribu sembilan ratus". Tulisan itu salah. Apakah tulisan yang betul?',o:['lima ribu sembilan puluh','lima ribu sembilan','lima ribu sembilan belas','lima ribu sembilan ratus'],a:0,ex:'5 090 = 5 ribu + 0 ratus + 9 puluh + 0 sa = lima ribu sembilan puluh.'},
{m:5,s:'1.2',k:'1.2.1',t:'padan',q:'Padankan perkataan dengan nombor dalam angka.',p:[['tujuh ribu enam ratus lima','7 605'],['tujuh ribu enam puluh lima','7 065'],['tujuh ribu lima ratus enam','7 506']],x:['7 650'],ex:'7 605: tiada puluh. 7 065: tiada ratus. 7 506: tiada puluh.'},
/* ---------- 1.3 ---------- */
{m:5,s:'1.3',k:'1.3.1',t:'pilih',q:'Lompat seribu-seribu bermula dari 4 258. Nombor manakah di tempat <b>?</b>',v:KLV.garisNombor(4258,7258,1000,{tanda:{4258:'',5258:'',6258:'',7258:'?'},semua:false}),o:['7 258','6 258','4 558','8 258'],a:0,ex:'Tambah 1 000 setiap lompatan: 4 258 → 5 258 → 6 258 → 7 258.'},
{m:5,s:'1.3',k:'1.3.2',t:'isi',q:'Lengkapkan rangkaian nombor menurun satu-satu.',text:'6 002, 6 001, {0}, {1}, 5 998',a:['6 000','5 999'],ex:'Tolak 1 setiap kali: 6 001 − 1 = 6 000; 6 000 − 1 = 5 999.'},
/* ---------- 1.4 ---------- */
{m:5,s:'1.4',k:'1.4.2',t:'padan',q:'Padankan cerakinan nilai tempat dengan nombornya.',p:[['3 ribu + 5 puluh','3 050'],['3 ribu + 5 ratus','3 500'],['3 ribu + 5 sa','3 005'],['5 ribu + 3 puluh','5 030']],x:['3 550'],ex:'Tempat yang tiada ditulis 0: 3 050, 3 500, 3 005 dan 5 030.'},
{m:5,s:'1.4',k:'1.4.1',t:'isi',q:'Jadual nilai tempat menunjukkan satu nombor.',v:KLV.jadual([['Ribu','Ratus','Puluh','Sa'],['6','0','9','2']]),text:'Nombor itu ialah {0}.<br>Nilai digit bagi digit 9 ialah {1}.',a:['6 092','90'],ex:'6 ribu, 0 ratus, 9 puluh, 2 sa = 6 092. Digit 9 di tempat puluh: 9 × 10 = 90.'},
{m:5,s:'1.4',k:'1.4.1',t:'pilih',q:'Abakus menunjukkan satu nombor. Digit <b>7</b> berada di tempat …',v:ABAKUS(2,7,4,1),o:['ratus','puluh','ribu','sa'],a:0,ex:'Abakus menunjukkan 2 741. Digit 7 berada pada batang ratus.'},
/* ---------- 1.5 ---------- */
{m:5,s:'1.5',k:'1.5.1',t:'garis',q:'Balang A penuh berisi lebih kurang <b>800</b> biji kacang. Balang B sama besar. Gariskan anggaran yang munasabah.',v:JARS([['A: 800 biji',1],['B',0.2]]),text:'Balang B berisi {*kurang daripada|lebih kurang|lebih daripada} 800 biji kacang.',ex:'Balang B diisi jauh lebih rendah daripada balang A yang penuh, jadi kurang daripada 800 biji.'},
{m:5,s:'1.5',k:'1.5.1',t:'pilih',q:'Dewan sekolah yang penuh memuatkan lebih kurang <b>500</b> orang. Pada Hari Kantin, dewan itu penuh dalam dua sesi. Anggaran jumlah pengunjung ialah …',o:['lebih kurang 1 000 orang','lebih kurang 500 orang','lebih kurang 5 000 orang','kurang daripada 500 orang'],a:0,ex:'Dua sesi penuh: 500 + 500 = 1 000. Lebih kurang 1 000 orang.'},
/* ---------- 1.6 ---------- */
{m:5,s:'1.6',k:'1.6.1',t:'garis',q:'Gariskan <b>semua</b> nombor yang menjadi <b>10 000</b> apabila dibundarkan kepada ribu terdekat.',w:['9 500','9 499','9 815','9 050','9 999','8 900'],a:[0,2,4],ex:'Nombor dari 9 500 hingga 9 999 menjadi 10 000. 9 499 dan 9 050 → 9 000; 8 900 → 9 000.'},
{m:5,s:'1.6',k:'1.6.1',t:'pilih',q:'Nombor manakah <b>tidak</b> menjadi 3 000 apabila dibundarkan kepada ribu terdekat?',o:['3 510','2 563','3 049','2 500'],a:0,ex:'3 510: digit ratus 5 → 4 000. Yang lain (2 563, 3 049, 2 500) semuanya menjadi 3 000.'},
{m:5,s:'1.6',k:'1.6.1',t:'isi',q:'Bundarkan kepada <b>ribu terdekat</b>.',text:'1 450 → {0}<br>7 500 → {1}',a:['1 000','8 000'],ex:'1 450: digit ratus 4 < 5 → 1 000. 7 500: digit ratus 5 → 8 000.'},
/* ---------- 1.7 ---------- */
{m:5,s:'1.7',k:'1.7.1',t:'garis',q:'Gariskan <b>semua</b> siri nombor yang <b>menaik sepuluh-sepuluh</b>.',w:['2 340, 2 350, 2 360','5 910, 5 920, 5 930','4 100, 4 200, 4 300','7 095, 7 105, 7 115','8 050, 8 040, 8 030'],a:[0,1,3],ex:'Tambah 10 setiap kali: 2 340 → 2 350; 5 910 → 5 920; 7 095 → 7 105. (4 100, 4 200: menaik seratus-seratus; 8 050, 8 040: menurun.)'},
{m:5,s:'1.7',k:'1.7.2',t:'isi',q:'Lengkapkan pola nombor menurun tujuh-tujuh.',text:'5 060, 5 053, {0}, {1}, 5 032',a:['5 046','5 039'],ex:'Tolak 7 setiap kali: 5 053 − 7 = 5 046; 5 046 − 7 = 5 039; 5 039 − 7 = 5 032.'},
/* ---------- 1.8 ---------- */
{m:5,s:'1.8',k:'1.8.1',t:'pilih',q:'Jadual menunjukkan bilangan tiket bas yang dijual di Terminal Bersepadu Selatan. Susun hari mengikut <b>tertib menaik</b> bilangan tiket.',v:KLV.jadual([['Hari','Tiket dijual'],['Jumaat','4 518'],['Sabtu','4 851'],['Ahad','4 815']]),o:['Jumaat, Ahad, Sabtu','Jumaat, Sabtu, Ahad','Sabtu, Ahad, Jumaat','Ahad, Jumaat, Sabtu'],a:0,ex:'4 518 < 4 815 < 4 851. Tertib menaik: Jumaat, Ahad, Sabtu.'},
{m:5,s:'1.8',k:'1.8.1',t:'isi',q:'Stok beras di sebuah kedai ialah 8 450 kg. Setiap hari, 1 000 kg beras dijual. Berapakah baki stok beras selepas <b>3 hari</b>?',a:'5 450',suf:'kg',ex:'Menurun seribu-seribu: hari 1 → 7 450, hari 2 → 6 450, hari 3 → 5 450 kg.'},
{m:5,s:'1.8',k:'1.8.1',t:'isi',q:'Saya nombor 4 digit di antara 6 000 dan 7 000. Digit ratus saya ialah 0. Digit puluh saya ialah 9. Digit sa saya 1 kurang daripada digit puluh. Apakah nombor itu?',a:'6 098',ex:'Di antara 6 000 dan 7 000: digit ribu 6. Ratus 0, puluh 9, sa 9 − 1 = 8. Nombor itu 6 098.'},
{m:5,s:'1.8',k:'1.8.1',t:'garis',q:'Siti membina nombor 4 digit dengan kad di bawah (setiap kad sekali). Gariskan <b>semua</b> nombor yang menjadi <b>5 000</b> apabila dibundarkan kepada ribu terdekat.',v:KAD([2,7,0,5]),w:['5 027','5 270','5 702','5 207','2 750','7 025'],a:[0,1,3],ex:'Nombor dari 4 500 hingga 5 499 menjadi 5 000: 5 027, 5 270, 5 207. (5 702 → 6 000; 2 750 → 3 000; 7 025 → 7 000.)'}
);
})();
