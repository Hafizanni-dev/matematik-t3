/* node jana.js <ROOT mt3> : jana slaid setiap subtopik + Pek Ulang Kaji daripada slaid asal, bank soalan modul dan d1..d9.js */
const fs=require('fs'),p=require('path'),vm=require('vm'),R=process.argv[2],A=p.join(__dirname,'asal-slaid');
const TU={1:'Nombor hingga 10 000',2:'Tambah, Tolak, Darab dan Bahagi',3:'Pecahan, Perpuluhan dan Peratus',4:'Wang',5:'Masa dan Waktu',6:'Panjang, Jisim dan Isi Padu Cecair',7:'Bentuk',8:'Kedudukan',9:'Data'};
const PV=['ribu','ratus','puluh','sa','pt'],IC=['🔢','🧮','🍕','💰','🕒','📏','🔷','📍','📊'];
const w={console};w.window=w;vm.createContext(w);
const nb=s=>String(s).split(/(<[^>]*>)/).map((x,i)=>i%2?x:x.replace(/(\d) (?=\d{3}(?!\d))/g,'$1 ').replace(/(\d) (kg|g|m|cm|ℓ|mℓ|jam|minit|saat|sen)(?![a-zA-Zℓ])/g,'$1 $2')).join('');
const fr=(u,s)=>u===3?String(s).split(/(<[^>]*>)/).map((x,i)=>i%2?x:x.replace(/(\d+)\/(\d+)/g,'<b class="f">$1/$2</b>')).join(''):s;
let U=0;const PG='<span class="pg">Pengayaan</span>';const T=s=>fr(U,nb(s)).replace(/\[Pengayaan\]/g,PG);
const S=(t,kick,h,b)=>`<section class="slide baru" data-title="${t}">\n  <p class="kick">${kick}</p>\n  <h2>${T(h)}</h2>\n  ${b.trim()}\n</section>`;
const tajuk=(t,kick,n,nama,d,ic)=>`<section class="slide title" data-title="${t}">
  <div class="row">
    <div class="txt">
      <p class="kick">${kick}</p>
      <div class="big">${n}<br><span class="nm">${nb(nama)}</span></div>
      <p style="font-size:28px">${T(d)}</p>
    </div>
    <div class="fig"><div style="font-size:150px;line-height:1">${ic}</div></div>
  </div>
</section>`;
const C4=['leaf','water','violet','sun','berry','soil'];
const GRID={kenderaan:'data-grid="4,3" data-cs="84" data-o="A3:🚁/helikopter B3:🚀/roket C3:🛵/skuter D3:🚌/bas A2:🏍️/motosikal B2:🚕/teksi C2:🚗/kereta D2:🚲/basikal A1:🚢/kapal B1:🚤/motorbot C1:⛵/perahu_layar D1:🛶/kanu"',
  pasar:'data-grid="5,4" data-cs="72" data-o="A4:🍍/nanas D4:🍇/anggur C3:🍉/tembikai E2:🥥/kelapa A1:🍎/epal B1:🥭/mangga D1:🍌/pisang"',
  akuarium:'data-grid="5,5" data-cs="64" data-o="A5:🐠/ikan E5:🦑/sotong B4:🐚/kerang D4:🐢/penyu D3:🐬/dolfin B2:🦀/ketam E2:🦐/udang C1:⭐/tapak_sulaiman"'};
/* satu soalan modul → satu slaid, jawapan muncul satu demi satu */
function modul(q,i,kal){
  const jw=k=>T(q.c[k]);let b='';
  const kad=L=>`<p class="pil">${L.map(k=>`<span class="nb">${jw(k)}</span>`).join(' ')}</p>`;
  if(q.t==='fill'){let t=T(q.text).replace(/\{(\d)\}/g,(_,n)=>`<span class="kt"><b class="lk">${jw(q.z[n][1][0])}</b></span>`);
    t=t.replace(/(?:\. |\s{3,})(?=Langkah \d|Bekas ke|Kotak |Jadi, |Baki|Menegak|Nilai |Cerita: |Anu: |Ayat matematik: |Jumlah |Beza |Guli )/g,m=>(m[0]==='.'?'.':'')+'<br>');
    b=`<p class="ms">${t}</p>`;}
  else if(q.t==='match')b=`<table class="t pd">${q.z.map(([l,k])=>`<tr><td>${T(l)}</td><td class="ar">→</td><td><b class="lk jw">${jw(k[0])}</b></td></tr>`).join('')}</table>`;
  else if(q.t==='seq'){const ks=Object.keys(q.c);b=kad(ks.slice(2).concat(ks.slice(0,2)).reverse())+`<ol class="steps">${q.z.map(([l,k])=>`<li class="lk"><span>${jw(k[0])}</span></li>`).join('')}</ol>`;}
  else{const a=Object.keys(q.c).sort(),n=a.length,s=n%3?3:2,r=[];for(let x=0;x<s;x++)for(let j=x;j<n;j+=s)r.push(a[j]);
    b=kad(r)+`<div class="grid g${q.z.length}">${q.z.map(([l,k],j)=>`<div class="card ${C4[j]}"><h3>${T(l)}</h3><ul>${k.map(x=>`<li class="lk">${jw(x)}</li>`).join('')}</ul></div>`).join('')}</div>`;}
  const ex=q.ex&&q.t!=='seq'?`<p class="ex lk">💡 ${T(q.ex)}</p>`:'';
  const g=U===8&&q.so?GRID[q.so.preset]:null,fig=kal?'<div data-kalendar="2026-8"></div>':g?`<div class="u8g" ${g}></div>`:'';
  b=fig?`<div class="row rg"><div class="txt">${b}${ex}</div><div class="fig">${fig}</div></div>`:b+ex;
  return S('Soalan modul '+i,`Soalan modul · SP ${q.k}${q.pg?' · '+PG:''}`,q.q.replace(/ dalam [Mm]akmal/g,''),b.replace(/ dalam Makmal/g,'')).replace('<h2>','<h2 class="kc">');}
const asal=u=>{const t=fs.readFileSync(p.join(A,`unit${u}.html`),'utf8'),m={};for(const s of t.match(/<section class="slide[\s\S]*?<\/section>/g))m[s.match(/data-title="([^"]*)"/)[1]]=s;
  return {m,style:(t.match(/<style>[\s\S]*?<\/style>/)||[''])[0],js:t.slice(t.indexOf('</nav>')+6,t.lastIndexOf('</body>'))};};
const pos=[1,3,0,2,1, 2,0,3,1,2, 0,2,1,3,0, 3,1,2,0,3];
let kira=0,salah=0,manual=[];
/* ---- semakan jalan kira automatik ---- */
const UN={jam:3600,minit:60,saat:1,m:100,cm:1,kg:1000,g:1,'ℓ':1000,'mℓ':1,sen:1};
const UR='jam|minit|saat|mℓ|ℓ|kg|cm|sen|g|m';
function nilai(s){s=s.replace(/ /g,' ').trim().replace(/[.,;]$/,'');if(!/\d/.test(s))return null;
  let e=s.replace(/(\d) (?=\d{3}(?!\d))/g,'$1').replace(/RM ?(\d+(?:\.\d+)?)/g,'($1*100)');
  e=e.replace(new RegExp(`(?:\\d+(?:\\.\\d+)? ?(?:${UR})(?![a-zA-Zℓ])\\s*)+`,'g'),m=>'('+[...m.matchAll(new RegExp(`(\\d+(?:\\.\\d+)?) ?(${UR})`,'g'))].map(x=>x[1]+'*'+UN[x[2]]).join('+')+')');
  e=e.replace(/−/g,'-').replace(/×/g,'*').replace(/÷/g,'/').replace(/(\d+)%/g,'($1/100)').replace(/(^|[^\d/])(\d+\/\d+)(?![\d/])/g,'$1($2)');
  if(!/^[\d\s.+\-*/()]+$/.test(e))return null;try{const v=Function('return '+e)();return Number.isFinite(v)?v:null;}catch(x){return null;}}
const buang=s=>String(s).replace(/<br>/g,'; ').replace(/<[^>]+>/g,'').replace(/&gt;|&lt;/g,';').replace(/ /g,' ');
const kiri=x=>{let y=x.trim(),v=nilai(y);while(v==null&&/\s/.test(y)){y=y.replace(/^\S+\s+/,'');v=nilai(y);}return v;},kanan=x=>{let y=x.trim(),v=nilai(y);while(v==null&&/\s/.test(y)){y=y.replace(/\s+\S+$/,'');v=nilai(y);}return v;};
function semak(id,txt){const t=buang(txt);for(const seg of t.split(/[;:→?·()]|,(?=\s)|\.(?=\s|$)|\bjadi\b|\bdan\b/)){if(!/=/.test(seg)||/☐|baht/.test(seg)||/\d (ribu|ratus|puluh|sa)\b/.test(seg))continue;const P=seg.split('='),L=P.map((x,i)=>i===0?kiri(x):i===P.length-1?kanan(x):nilai(x));
  for(let i=1;i<L.length;i++)if(L[i-1]!=null&&L[i]!=null&&!/baki/.test(t)){kira++;if(Math.abs(L[i-1]-L[i])>1e-6){salah++;console.log('  SEMAK',id,'|',seg.trim(),'|',L[i-1],L[i]);}}}}
function semakSoal(id,q,a){semak(id,q);semak(id,a);const m=buang(q).match(/([^:]*)= ?\?\s*$/);if(!m)return;const v=kiri(m[1]),b=String(a).match(/^(.*?) baki (\d+)/);
  if(b){const x=buang(m[1]).replace(/(\d) (?=\d{3}(?!\d))/g,'$1').match(/(\d+) ÷ (\d+)\s*$/),h=nilai(b[1]);if(x&&h!=null){kira++;if(h*x[2]+ +b[2]!==+x[1]||+b[2]>=+x[2]){salah++;console.log('  SALAH baki',id,q,a);}return;}}
  const k=nilai(buang(a).split(/[(,;]/)[0]);if(v!=null&&k!=null){kira++;if(Math.abs(v-k)>1e-6){salah++;console.log('  SALAH',id,q,'→',a,v,k);}}else manual.push(id+' '+q+' → '+a);}
function dek(f,title,u,style,js,slides){
  const h=`<!doctype html>
<html lang="ms">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Fredoka:wght@500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../css/matematik.css">
<link rel="stylesheet" href="slaid.css">
<link rel="stylesheet" href="slaid-subtopik.css">
${style}
</head>
<body>
<div class="stage" id="stage"><div class="deck" id="deck">

${slides.join('\n\n')}

</div></div>
<nav class="bar" aria-label="Kawalan slaid">
  <button class="b" id="prev" aria-label="Slaid sebelum">‹</button>
  <span class="pos" id="pos" aria-live="polite"></span>
  <button class="b" id="next" aria-label="Slaid seterusnya">›</button>
  <button class="b stp" id="step" title="Tunjuk langkah seterusnya dalam slaid ini (→)">👣 Langkah</button>
  <span class="ttl" id="ttl"></span>
  <span class="prog" aria-hidden="true"><i id="prog"></i></span>
  <button class="b hide-s" id="theme" title="Tukar tema">Tema</button>
  <button class="b hide-s" id="print" title="Cetak atau simpan sebagai PDF">Cetak</button>
  <button class="b" id="fs" title="Skrin penuh (F)" aria-label="Skrin penuh">⛶</button>
  <a class="b hide-s" href="index.html#unit${u}" title="Senarai slaid semua subtopik">Semua slaid</a>
  <a class="b" href="../index.html#unit${u}" title="Kembali ke latihan dan makmal">Latihan</a>
</nav>
${js.trim()}
</body>
</html>
`;const ids=new Set([...h.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1])),r=[...h.matchAll(/(?:url\(#|href="#)([\w-]+)/g)].map(m=>m[1]).filter(x=>!ids.has(x));if(r.length)console.log('  RUJUKAN HILANG',f,r);
  const lost=h.slice(0,h.indexOf('</nav>')).match(/\{\d\}|undefined/g);if(lost)console.log('  TOKEN',f,lost.length);
  fs.writeFileSync(p.join(R,'slaid',f),h);return slides.length;}
/* pembantu untuk d*.js */
const H={lz:(op,a,b,o={})=>`<div data-lazim="${op}" data-a="${a}" data-b="${b}"${Object.keys(o).map(k=>` data-${k}="${o[k]}"`).join('')}></div>`,
  ls:L=>`<ol class="steps">${L.map(x=>{semak('langkah',x);return `<li class="lk"><span>${T(x)}</span></li>`;}).join('')}</ol>`,
  gr:o=>`<div data-garis='${JSON.stringify(o)}'></div>`,
  tb:(H0,B)=>`<table class="t"><tr>${H0.map(x=>`<th>${T(x)}</th>`).join('')}</tr>${B.map(r=>{r.forEach(c=>semak('jadual',c));return `<tr class="lk">${r.map(c=>`<td>${T(c)}</td>`).join('')}</tr>`;}).join('')}</table>`,
  ex:t=>{semak('ex',t);return `<p class="ex lk">💡 ${T(t)}</p>`;},
  dua:(a,b)=>`<div class="row"><div class="txt">${a}</div><div class="fig">${b}</div></div>`};
const PADAT=new Set(JSON.parse(fs.existsSync(p.join(__dirname,'padat.json'))?fs.readFileSync(p.join(__dirname,'padat.json'),'utf8'):'[]'));
const senarai=[];let jum=0;
for(U=1;U<=9;U++){const fd=p.join(__dirname,`d${U}.js`);if(!fs.existsSync(fd))continue;
  const D=require(fd)(H),O=asal(U),guna=new Set(['Tajuk','Objektif','Penutup']);
  vm.runInContext(fs.readFileSync(p.join(R,`js/0${U}-data-soalan-unit${U}.js`),'utf8'),w);const Q=w.__CH[U]().Q,K=Object.keys(D).sort();
  K.forEach((s,si)=>{const d=D[s],kod=s.replace('.',''),f=`unit${U}-${kod}.html`,fu=`unit${U}-${kod}-ulangkaji.html`,nx=K[si+1]||null;
    const ambil=t=>{if(!O.m[t])throw Error('TIADA '+U+' '+t);guna.add(t);return PADAT.has(U+t)?O.m[t].replace('class="slide"','class="slide kc2"'):O.m[t];},ol=d.s.map(ambil);
    const qs=(d.q||[]).map(i=>{if(!Q[i]||Q[i].s!==s)throw Error('soalan '+s+'#'+i);return Q[i];});
    const X=L=>(L||[]).map(([t,h,b])=>S(t,`${s} ${nb(d.t)}`,h,b));
    /* Makmal langsung: aktiviti makmal subtopik ini (sc/so soalan drag & drop; d.mk = [[sc,so],…] untuk ganti) */
    const mkL=(()=>{const L=d.mk||[];if(!L.length){const seen=new Set();[...qs,...Q.filter(q=>q.s===s)].forEach(q=>{if(q.sc&&!seen.has(q.sc)){seen.add(q.sc);L.push([q.sc,q.so||{}]);}});}
      if(!L.length)return null;const o={};L.forEach(([k,v])=>o[k]=v);
      const src='../makmal.html?s='+encodeURIComponent(L.map(x=>x[0]).join(','))+'&amp;o='+encodeURIComponent(JSON.stringify(o));
      return S('Makmal langsung',`${s} ${nb(d.t)} · Makmal langsung`,'Jom cuba di Makmal Matematik',`<div class="mkl-wrap"><iframe class="mkl" data-src="${src}" title="Makmal Matematik ${s}" allow="fullscreen"></iframe></div><p class="note mkl-note">Tukar nombor, tekan 🎲 Contoh baharu atau ✏️ Cuba sendiri. ${L.length>1?'Pilih aktiviti lain di atas. ':''}Tekan → untuk slaid seterusnya.</p>`).replace('class="slide baru"','class="slide baru mkls"');})();
    const jom=`<section class="slide title" data-title="Jom berlatih">
  <div class="row">
    <div class="txt">
      <p class="kick">Syabas!</p>
      <div class="big">Jom berlatih<br><span class="nm">${s} ${nb(d.t)}</span></div>
      <p style="font-size:26px">Buka latihan, pilih subtopik <b>${s}</b>, kemudian seret jawapan. Main juga di Makmal Matematik.</p>
      <p class="btn"><a class="cta" href="../index.html#unit${U}">✏️ Latihan Unit ${U}</a> <a class="cta b2" href="${fu}">🎯 Ulang Kaji ${s}</a></p>
    </div>
    <div class="fig"><div style="font-size:150px;line-height:1">${d.ic}</div></div>
  </div>
</section>`;
    const A1=[tajuk('Tajuk',`Matematik Tahun 3 · Unit ${U}`,s,d.t,d.d,d.ic),
      S('Objektif','Hari ini kita belajar','Saya boleh…',`<div class="grid g3 ob3">${d.o.map(([h,t],i)=>`<div class="card ${C4[i]}"><h3>${T(h)}</h3><p>${T(t)}</p></div>`).join('')}</div>`),
      ...X(d.x0),...ol,...X(d.x),...(mkL?[mkL]:[]),...qs.map((q,i)=>modul(q,i+1,(d.kal||[]).includes(d.q[i]))),...(d.z||[]).map(ambil),jom];
    const n1=dek(f,`Slaid ${s} ${d.t}`,U,O.style,O.js,A1);
    if(d.p.length!==5||d.i.length!==5||d.n.length!==4||d.w.length!==3||d.o.length!==3||d.c[2].length!==3)throw Error('bilangan '+s+[d.o.length,d.n.length,d.w.length,d.p.length,d.i.length]);
    const off=(U*3+si)%4*5;
    d.p.forEach(([q,o])=>{if(o.length!==4||new Set(o).size!==4)throw Error('pilihan '+s+' '+q);semakSoal(s,q,o[0]);});d.i.forEach(([q,a])=>semakSoal(s,q,a));d.c[2].forEach(([q,a])=>semakSoal(s,q,a));
    [...d.n.flat(),...d.w.map(x=>x[2]),...d.m].forEach(x=>semak(s,x));
    const ob=d.p.map(([q,o],i)=>{const k=pos[(off+i)%20],L=o.slice(1);L.splice(k,0,o[0]);return `<li>${T(q)}<br><span class="pl">${L.map((x,j)=>`<span><b>${'ABCD'[j]}</b> ${T(x)}</span>`).join('')}</span><span class="ans lk">${'ABCD'[k]}</span></li>`;}).join('');
    const B1=[tajuk('Pek Ulang Kaji','Matematik Tahun 3 · Pek Ulang Kaji',s,d.t,'Cuba jawab dahulu. Kemudian semak jawapan.','🎯'),
      S('Nota pantas','Nota pantas','Empat perkara wajib ingat',`<div class="grid g2 nt">${d.n.map(([h,t],i)=>`<div class="card ${C4[i]}"><h3>${T(h)}</h3><p>${T(t)}</p></div>`).join('')}</div>`),
      S('Elakkan silap','Petua dan kesilapan','Petua mudah ingat',`<div class="eq mn"><span>${T(d.m[0])}</span><small>${T(d.m[1])}</small></div><table class="t"><tr><th>✗ Silap</th><th>✓ Betul</th><th>Sebab</th></tr>${d.w.map(r=>`<tr><td>${T(r[0])}</td><td><b class="lk jw">${T(r[1])}</b></td><td><span class="lk">${T(r[2])}</span></td></tr>`).join('')}</table>`),
      S('Latihan objektif','Latihan · 1–5','Pilih jawapan yang betul',`<ol class="obj">${ob}</ol>`),
      S('Latihan klik jawapan','Latihan · 6–10','Klik soalan untuk melihat jawapan',`<div class="qz">${d.i.map(([q,a])=>`<details><summary>${T(q)}</summary><p>${T(a)}</p></details>`).join('')}</div>`),
      S('Fikir dan selesaikan',d.cpg?PG+' Selesaikan masalah':'KBAT · Selesaikan masalah',d.c[0],`<p class="sit">${T(d.c[1])}</p><ol class="steps">${d.c[2].map(([q,a])=>`<li><span>${T(q)} <b class="lk jw">${T(a)}</b></span></li>`).join('')}</ol>`),
      `<section class="slide title" data-title="Penutup">
  <div class="row">
    <div class="txt">
      <p class="kick">Syabas!</p>
      <div class="big">Tamat ulang kaji<br><span class="nm">${s} ${nb(d.t)}</span></div>
      <p class="btn"><a class="cta" href="../index.html#unit${U}">✏️ Latihan Unit ${U}</a> ${nx?`<a class="cta b2" href="unit${U}-${nx.replace('.','')}.html">Seterusnya: ${nx} ›</a>`:`<a class="cta b2" href="index.html#unit${U}">🗂️ Semua slaid</a>`}</p>
    </div>
    <div class="fig"><div style="font-size:150px;line-height:1">🏆</div></div>
  </div>
</section>`];
    const n2=dek(fu,`Ulang Kaji ${s} ${d.t}`,U,O.style,O.js,B1);jum+=n1+n2;senarai.push({U,s,t:d.t,ic:d.ic,f,fu,n1,n2});});
  for(const t of Object.keys(O.m))if(!guna.has(t))console.log('  TIDAK DIPINDAHKAN unit',U,t);
}
fs.writeFileSync(p.join(R,'slaid/slaid-subtopik.css'),`/* Slaid setiap subtopik + Pek Ulang Kaji. Skop .baru supaya slaid asal tidak berubah. Saiz besar untuk dilihat dari belakang kelas. */
.title .big .nm{white-space:normal}
/* Makmal langsung (iframe makmal.html) */
.mkls h2{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.mkls .kick{margin-bottom:12px}
.mkl-wrap{height:600px;border-radius:22px;overflow:hidden;border:3px solid var(--card-line,#d8d2c4);box-shadow:0 6px 18px rgba(0,0,0,.12);background:#fff}
.mkl-wrap iframe{width:100%;height:100%;border:0;display:block}
.slide p.note.mkl-note{margin:.35em 0 0;font-size:17px}
/* label Pengayaan: isi melebihi DSKP Tahun 3 */
.pg{display:inline-block;vertical-align:middle;font:700 .55em/1.2 Fredoka,sans-serif;letter-spacing:.03em;text-transform:none;padding:.15em .6em;border-radius:999px;background:#FDEBDD;color:#8A3A0C;border:2px solid #E8A372;margin:0 .3em}
.kick .pg{font-size:.9em}
/* slaid asal: teks dibesarkan sedikit (kelas .kc2 = kekal saiz asal kerana isinya padat) */
.slide:not(.baru):not(.title):not(.kc2) p:not(.kick):not(.note):not(.hint),.slide:not(.baru):not(.title):not(.kc2) li{font-size:25px}
.slide:not(.baru):not(.title):not(.kc2) .card p,.slide:not(.baru):not(.title):not(.kc2) .card li{font-size:22px}
.slide:not(.baru):not(.title):not(.kc2) table.t{font-size:24px}
.slide:not(.baru):not(.title):not(.kc2) p.big2{font-size:40px}
.slide p.note{font-size:19px}
.jw,.kt b{color:var(--berry)}
.baru p,.baru li{font-size:27px}
.baru p.kick{font-size:17px}.baru p.hint{font-size:15px}
.baru h2.kc{font-size:34px;line-height:1.2;background:none;padding:0}
.baru .card p,.baru .card li{font-size:26px}
.baru .card h3{font-size:28px}
.baru .ob3 .card{min-height:260px;padding:26px 24px}
.baru .nt .card{min-height:205px;padding:20px 24px}
.baru table.t{font-size:26px}.baru table.t th{font-size:17px}.baru table.t td{vertical-align:middle;padding:13px 12px}
.baru table.pd{width:auto;min-width:70%}.baru table.pd .ar{color:var(--muted);width:60px;text-align:center}
.baru .rg table.pd{min-width:100%}
.baru .steps li{font-size:26px;align-items:center}
.baru .ms{font-size:31px;line-height:1.95;background:var(--panel);border:3px solid var(--line);border-radius:22px;padding:18px 28px;margin:0 0 16px}
.baru .rg .ms{font-size:27px}
.kt{display:inline-flex;align-items:center;justify-content:center;min-width:96px;line-height:1.25;padding:2px 14px;border:3px dashed var(--sun);background:var(--sun-soft);border-radius:14px;vertical-align:middle;margin:0 2px}
.kt b{font-family:var(--display)}
.baru .ex{font-size:24px;background:var(--leaf-soft);border-radius:16px;padding:12px 20px;margin:14px 0 0}
.baru .pil{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 18px}.baru .pil .nb{font-size:24px;white-space:normal}
.baru .eq.mn{flex-direction:column;gap:4px;font-size:38px;padding:16px 26px;text-align:center}.eq.mn small{font-family:var(--body);font-weight:400;font-size:24px}
.baru .sit{font-size:28px;background:var(--sun-soft);border:3px solid var(--sun);border-radius:20px;padding:16px 24px;margin:0 0 20px}
.baru .qz{gap:9px}.baru .qz summary,.baru .qz p{font-size:25px;line-height:1.3}.baru .qz details{padding:7px 18px}.baru .qz details p{margin:3px 0 0 42px}
.obj{list-style:none;counter-reset:q;padding:0;margin:0;display:grid;gap:10px}
.baru .obj>li{counter-increment:q;font-size:25px;line-height:1.32;padding-left:50px;position:relative;margin:0}
.obj>li::before{content:counter(q);position:absolute;left:0;top:0;width:36px;height:36px;border-radius:50%;background:var(--ac);color:#fff;font-family:var(--display);font-weight:700;display:flex;align-items:center;justify-content:center;font-size:19px}
.obj .pl{display:inline-flex;flex-wrap:wrap;gap:2px 30px;font-size:25px;color:var(--muted)}.obj .pl b:first-child{font-family:var(--display);color:var(--ac)}
.obj .ans{margin-left:18px;font-family:var(--display);font-weight:700;color:#fff;background:var(--leaf);border-radius:999px;padding:0 16px}
:root[data-theme="dark"] .obj>li::before,:root[data-theme="dark"] .obj .ans,:root[data-theme="dark"] a.cta{color:#101A2C}
.baru .obj .fr,.baru .qz .fr,.baru .pil .fr,.baru .card .fr{font-size:.74em}
.sisi .kira{flex-direction:row;align-items:flex-start;gap:40px}.sisi .kira>*:last-child{flex:1;font-size:26px}
svg.ch{overflow:visible}
.kc2 .qz{gap:8px}.kc2 .qz details{padding:6px 16px}.kc2 .qz summary,.kc2 .qz details p{font-size:20px;line-height:1.3}.kc2 .qz details p{margin:2px 0 0 42px}.kc2 h2{margin-bottom:12px}
.baru .qz .fr{font-size:.62em}
.baru b.lk,.baru span.lk{display:inline-block}
.btn{display:flex;gap:18px;flex-wrap:wrap;margin-top:20px}.btn .cta{font-size:23px}
a.cta.b2{background:var(--water);box-shadow:0 6px 0 #125595}
`);
/* ---- halaman senarai slaid ---- */
let h=fs.readFileSync(p.join(A,'index.html'),'utf8');
const nav='<div class="semua">\n'+Object.keys(TU).map(u=>{const L=senarai.filter(x=>x.U==u);if(!L.length)return '';
  return `  <section class="un pv-${PV[(u-1)%5]}" id="unit${u}">
    <h2><b>Unit ${u}</b> <span>${IC[u-1]} ${nb(TU[u])}</span></h2>
    <div class="st">
${L.map(x=>`      <div class="k"><a class="m" href="${x.f}"><i>${x.ic}</i><span><b>${x.s} ${nb(x.t)}</b><small>${x.n1} slaid pengajaran</small></span></a><a class="u" href="${x.fu}" aria-label="Pek Ulang Kaji ${x.s}">🎯 Ulang Kaji</a></div>`).join('\n')}
${u==2?'      <div class="k"><a class="m" href="sempoa.html"><i>🧮</i><span><b>Kira dengan Sempoa</b><small>Kawan 5, kawan 10, + − × ÷</small></span></a></div>\n':''}    </div>
  </section>`;}).join('\n')+'\n  </div>';
h=h.replace(/<nav class="units"[\s\S]*?<\/nav>/,()=>nav).replace('</style>',`.lompat{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 22px}.lompat a{text-decoration:none;font-family:var(--display);font-weight:600;font-size:16px;color:var(--ink);background:var(--panel);border:2px solid var(--line);border-radius:999px;padding:7px 16px}
.un{scroll-margin-top:16px;margin:0 0 26px}.un h2{font-size:26px;background:none;padding:0;margin:0 0 12px;display:flex;flex-wrap:wrap;gap:6px 12px;align-items:center}.un h2 b{font-size:17px;color:#fff;background:var(--c);padding:3px 14px;border-radius:999px}
.st{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.k{display:flex;flex-direction:column;background:var(--panel);border:3px solid var(--line);border-radius:18px;overflow:hidden;box-shadow:0 4px 0 var(--line)}
.k .m{flex:1;display:flex;gap:12px;align-items:center;padding:12px 14px;text-decoration:none;color:var(--ink)}.k .m:hover,.k .u:hover{background:var(--cs)}
.k .m i{font-style:normal;font-size:32px;line-height:1;flex:none}.k .m b{display:block;font-family:var(--display);font-weight:600;font-size:19px;line-height:1.2}.k .m small{color:var(--muted);font-size:15px}
.k .u{border-top:2px solid var(--line);padding:9px 14px;text-decoration:none;color:var(--ink);font-family:var(--display);font-weight:600;font-size:16px}
@media (max-width:900px){.st{grid-template-columns:1fr 1fr}}@media (max-width:560px){.st{grid-template-columns:1fr}}
</style>`).replace('</header>',()=>`</header>\n  <nav class="lompat" aria-label="Lompat ke unit">${Object.keys(TU).map(u=>`<a href="#unit${u}">Unit ${u}</a>`).join('')}</nav>`).replace('9 unit</p>',`9 unit · ${senarai.length} subtopik</p>`);
fs.writeFileSync(p.join(R,'slaid/index.html'),h);
console.log(senarai.map(x=>`${x.s}:${x.n1}+${x.n2}`).join('  '));console.log('dek',senarai.length*2,'slaid',jum,'| jalan kira disemak',kira,'salah',salah);if(manual.length)console.log('MANUAL\n '+manual.join('\n '));
fs.writeFileSync(p.join(__dirname,'senarai.json'),JSON.stringify(senarai));
