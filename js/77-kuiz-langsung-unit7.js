/* ================= KUIZLAH · UNIT 7: BENTUK =================
   Soalan BAHARU (bukan salinan latihan drag & drop) berdasarkan gaya Modul Masteri PBD Unit 7 (PDF 74–78, jawapan J7).
   Format: lihat js/65-enjin-kuiz-langsung.js dan _alat/BRIEF-KUIZ-LANGSUNG.md */
(function(){
const ST='stroke="#14233A" stroke-width="2.5"',PX='stroke="#E8563A" stroke-width="2" stroke-dasharray="5 4"';
const sv=(b,s)=>`<svg class="klv bentuk" viewBox="0 0 120 120" style="max-width:${s||90}px" role="img" xmlns="http://www.w3.org/2000/svg">${b}</svg>`;
/* rajah paksi simetri yang SALAH */
const tepatPepenjuru=sv(`<rect x="10" y="30" width="100" height="60" fill="#CFE3FF" ${ST}/><line x1="4" y1="94" x2="116" y2="26" ${PX}/>`);
const samaTepi=sv(`<rect x="20" y="20" width="80" height="80" fill="#CFE3FF" ${ST}/><line x1="42" y1="10" x2="42" y2="110" ${PX}/>`);
const semiMengufuk=sv(`<path d="M10,85 A50,50 0 0 1 110,85 Z" fill="#CFE3FF" ${ST}/><line x1="2" y1="62" x2="118" y2="62" ${PX}/>`);
/* poligon tak sekata */
const takSekata=sv(`<polygon points="18,92 28,30 84,18 110,72 58,106" fill="#CFE3FF" ${ST}/>`,70);
const H=(h,t)=>h+'<span hidden>'+t+'</span>'; /* teks tersembunyi: pengenal unik bagi pilihan bergambar */
/* kuboid berlabel P (bucu), Q (tepi), R (tapak) */
const LB=(x,y,t)=>`<circle cx="${x}" cy="${y}" r="9" fill="#E8563A"/><text x="${x}" y="${y+4}" font-size="12" font-weight="700" text-anchor="middle" fill="#fff">${t}</text>`;
const kuboidLabel=`<svg class="klv bentuk" viewBox="0 0 160 130" style="max-width:170px" role="img" xmlns="http://www.w3.org/2000/svg"><polygon points="20,55 100,55 135,25 55,25" fill="#E4EFFF" ${ST}/><polygon points="100,55 135,25 135,80 100,110" fill="#A9C9F5" ${ST}/><polygon points="20,55 100,55 100,110 20,110" fill="#CFE3FF" ${ST}/><line x1="20" y1="110" x2="55" y2="80" stroke="#14233A" stroke-width="1.5" stroke-dasharray="4 3"/><line x1="55" y1="80" x2="135" y2="80" stroke="#14233A" stroke-width="1.5" stroke-dasharray="4 3"/><line x1="55" y1="25" x2="55" y2="80" stroke="#14233A" stroke-width="1.5" stroke-dasharray="4 3"/><polygon points="20,110 100,110 135,80 55,80" fill="#FFD9A8" fill-opacity=".55"/>${LB(100,55,'P')}<line x1="135" y1="52" x2="150" y2="52" stroke="#E8563A" stroke-width="2"/>${LB(150,52,'Q')}${LB(78,96,'R')}<text x="80" y="126" font-size="10" text-anchor="middle" fill="#14233A">R: permukaan bawah</text></svg>`;
const corakPH=['5','6','6','5','6','6','5'].map(n=>KLV.poligon(+n,{saiz:44})).join('')+'<b style="font-size:28px;align-self:center">?</b>';
const heks3='<div style="display:flex;gap:4px;justify-content:center">'+KLV.poligon(6,{saiz:80}).repeat(3)+'</div>';

window.__KL=window.__KL||{};window.__KL[7]={
SUBS:[['7.1','7.1 Prisma'],['7.2','7.2 Prisma & bukan prisma'],['7.3','7.3 Poligon sekata'],['7.4','7.4 Paksi simetri'],['7.5','7.5 Penyelesaian masalah']],
Q:[
/* ---------- 7.1 PRISMA ---------- */
{s:'7.1',t:'pilih',q:'Apakah nama bentuk tiga dimensi di bawah?',v:KLV.pepejal('prisma segi tiga'),o:['Prisma segi tiga','Piramid','Kuboid','Kon'],a:0,ex:'Bentuk ini ada 2 permukaan segi tiga yang bertentangan dan sama bentuk, jadi ia prisma segi tiga.'},
{s:'7.1',t:'padan',q:'Padankan bentuk dengan nama prisma yang betul.',p:[[H(KLV.pepejal('kuboid',{saiz:80}),'kuboid'),'Prisma segi empat tepat'],[H(KLV.pepejal('kubus',{saiz:80}),'kubus'),'Prisma segi empat sama'],[H(KLV.pepejal('prisma segi tiga',{saiz:80}),'prisma segi tiga'),'Prisma segi tiga']],x:['Piramid'],ex:'Kuboid = prisma segi empat tepat, kubus = prisma segi empat sama. Prisma segi tiga mempunyai tapak segi tiga.'},
{s:'7.1',t:'isi',q:'Berapakah bilangan permukaan rata berbentuk <b>segi empat tepat</b> pada prisma segi tiga ini?',v:KLV.pepejal('prisma segi tiga'),a:'3',ex:'Prisma segi tiga ada 5 permukaan rata: 2 segi tiga dan 3 segi empat tepat.'},
{s:'7.1',t:'garis',q:'Gariskan jawapan yang betul tentang <b>kubus</b>.',text:'Kubus mempunyai {6|*8|12} bucu dan {6|8|*12} tepi. Semua permukaannya berbentuk {segi empat tepat|*segi empat sama|segi tiga}.',ex:'Kubus (prisma segi empat sama) ada 6 permukaan segi empat sama, 8 bucu dan 12 tepi.'},
{s:'7.1',k:'7.1.2',t:'padan',q:'Lihat label pada kuboid. Padankan huruf dengan namanya.',v:kuboidLabel,p:[['P','Bucu'],['Q','Tepi'],['R','Tapak']],x:['Paksi simetri'],ex:'P ialah bucu (titik tempat tepi bertemu), Q ialah tepi (garis) dan R ialah tapak (permukaan bawah, berwarna oren).'},
/* ---------- 7.2 PRISMA DAN BUKAN PRISMA ---------- */
{s:'7.2',t:'garis',q:'Gariskan <b>semua</b> objek yang berbentuk <b>prisma</b>.',w:['Kotak pensel','Tin susu','Sandwic segi tiga','Bola tampar','Kotak jus','Topi hari jadi'],a:[0,2,4],ex:'Kotak pensel dan kotak jus ialah kuboid; sandwic segi tiga ialah prisma segi tiga. Tin (silinder), bola (sfera) dan topi (kon) ada permukaan melengkung.'},
{s:'7.2',t:'pilih',q:'Bentuk manakah <b>bukan</b> prisma?',o:[H(KLV.pepejal('kubus',{saiz:90}),'kubus'),H(KLV.pepejal('kuboid',{saiz:90}),'kuboid'),H(KLV.pepejal('prisma segi tiga',{saiz:90}),'prisma segi tiga'),H(KLV.pepejal('piramid',{saiz:90}),'piramid')],a:3,ex:'Piramid tiada 2 permukaan bertentangan yang sama bentuk, jadi ia bukan prisma.'},
{s:'7.2',t:'pilih',q:'"Tapak saya segi empat sama. Saya ada 5 permukaan rata dan 5 bucu. Saya tiada 2 permukaan bertentangan yang sama bentuk." Siapakah saya?',o:['Piramid tapak segi empat sama','Prisma segi tiga','Kuboid','Kon'],a:0,ex:'Piramid tapak segi empat sama ada 5 permukaan rata, 5 bucu dan 8 tepi. Prisma segi tiga pula ada 6 bucu.'},
{s:'7.2',t:'padan',q:'Padankan bentuk dengan bilangan <b>permukaan rata</b>.',p:[['Sfera','0 permukaan rata'],['Kon','1 permukaan rata'],['Silinder','2 permukaan rata'],['Prisma segi tiga','5 permukaan rata']],x:['3 permukaan rata'],ex:'Sfera 0, kon 1, silinder 2 dan prisma segi tiga 5 permukaan rata.'},
/* ---------- 7.3 POLIGON SEKATA ---------- */
{s:'7.3',t:'padan',q:'Padankan poligon sekata dengan namanya.',p:[[H(KLV.poligon(5,{saiz:70}),'pentagon sekata'),'Pentagon'],[H(KLV.poligon(6,{saiz:70}),'heksagon sekata'),'Heksagon'],[H(KLV.poligon(7,{saiz:70}),'heptagon sekata'),'Heptagon'],[H(KLV.poligon(8,{saiz:70}),'oktagon sekata'),'Oktagon']],ex:'Kira sisi: pentagon 5, heksagon 6, heptagon 7, oktagon 8.'},
{s:'7.3',t:'isi',q:'Lihat poligon sekata ini.',v:KLV.poligon(8),text:'Bilangan bucu: {0}<br>Bilangan sisi yang sama panjang: {1}',a:['8','8'],ex:'Ini oktagon sekata: 8 bucu dan 8 sisi yang sama panjang.'},
{s:'7.3',t:'garis',q:'Gariskan <b>semua</b> poligon sekata.',w:[KLV.poligon(5,{saiz:70}),KLV.bentuk2d('segi empat tepat',{saiz:70}),KLV.poligon(3,{saiz:70}),KLV.bentuk2d('semibulatan',{saiz:70}),KLV.poligon(8,{saiz:70}),takSekata],a:[0,2,4],ex:'Poligon sekata ada 3 atau lebih sisi lurus yang sama panjang. Segi empat tepat dan poligon herot tidak sama sisi; semibulatan ada sisi melengkung.'},
{s:'7.3',t:'isi',q:'Suresh membuat corak dengan 3 heksagon sekata. Berapakah jumlah sisi semua heksagon itu?',v:heks3,a:'18',suf:'sisi',ex:'Heksagon ada 6 sisi. 3 × 6 = 18 sisi.'},
{s:'7.3',k:'7.3.2',t:'pilih',q:'Corak jubin ini berulang. Poligon sekata manakah seterusnya?',v:'<div style="display:flex;gap:3px;justify-content:center;flex-wrap:wrap">'+corakPH+'</div>',o:[H(KLV.poligon(6,{saiz:70}),'heksagon sekata'),H(KLV.poligon(5,{saiz:70}),'pentagon sekata'),H(KLV.poligon(8,{saiz:70}),'oktagon sekata'),H(KLV.poligon(4,{saiz:70}),'segi empat sama')],a:0,ex:'Bahagian berulang ialah pentagon, heksagon, heksagon. Selepas pentagon datang heksagon.'},
/* ---------- 7.4 PAKSI SIMETRI ---------- */
{s:'7.4',t:'pilih',q:'Berapakah bilangan paksi simetri bagi pentagon sekata ini?',v:KLV.poligon(5),o:['5','1','4','10'],a:0,ex:'Poligon sekata 5 sisi mempunyai 5 paksi simetri.'},
{s:'7.4',t:'padan',q:'Padankan bentuk dengan bilangan paksi simetrinya.',p:[[H(KLV.bentuk2d('segi empat tepat',{saiz:70}),'segi empat tepat'),'2'],[H(KLV.bentuk2d('semibulatan',{saiz:70}),'semibulatan'),'1'],[H(KLV.poligon(6,{saiz:70}),'heksagon sekata'),'6'],[H(KLV.bentuk2d('segi empat sama',{saiz:70}),'segi empat sama'),'4']],x:['3'],ex:'Segi empat tepat 2, semibulatan 1, heksagon sekata 6, segi empat sama 4 paksi simetri.'},
{s:'7.4',t:'pilih',q:'Rajah manakah menunjukkan garis putus-putus yang ialah <b>paksi simetri</b>?',o:[H(KLV.bentuk2d('segi empat tepat',{simetri:1,saiz:90}),'segi empat tepat, garis menegak di tengah'),H(tepatPepenjuru,'segi empat tepat, garis pepenjuru'),H(samaTepi,'segi empat sama, garis tidak di tengah'),H(semiMengufuk,'semibulatan, garis mengufuk')],a:0,ex:'Garis menegak di tengah segi empat tepat membahagikannya kepada dua bahagian yang sama saiz dan bentuk. Garis lain tidak.'},
/* ---------- 7.5 PENYELESAIAN MASALAH ---------- */
{s:'7.5',t:'isi',q:'Kumar membina rangka 2 prisma segi tiga dengan straw. Setiap tepi memerlukan 1 straw. Berapakah straw yang diperlukan?',a:'18',suf:'straw',ex:'Prisma segi tiga ada 9 tepi. 2 × 9 = 18 straw.'},
{s:'7.5',t:'pilih',q:'Cikgu Lim menampal 1 pelekat pada setiap permukaan rata 4 buah kubus. Berapakah pelekat yang diperlukan?',o:['24','32','48','20'],a:0,ex:'Kubus ada 6 permukaan rata. 4 × 6 = 24 pelekat.'},
{s:'7.5',t:'garis',q:'Jason melipat sekeping kertas <b>segi empat tepat</b> mengikut garis pepenjurunya.',text:'Dua bahagian kertas itu {bertindih tepat|*tidak bertindih tepat}. Jadi, garis pepenjuru itu {ialah|*bukan} paksi simetri segi empat tepat.',ex:'Apabila dilipat mengikut pepenjuru, bucu segi empat tepat tidak bertemu. Segi empat tepat hanya ada 2 paksi simetri (menegak dan mengufuk).'}
]};
})();
