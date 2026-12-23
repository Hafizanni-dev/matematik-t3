/* ================= KUIZLAH: ENJIN KUIZ (soalan baharu, bukan latihan drag & drop) =================
   Data: window.__KL[unit] = {SUBS:[[kod,label],…], Q:[…]} daripada js/71–79-kuiz-langsung-unitN.js
   Jenis soalan (medan sepunya: s subtopik, q soalan (HTML), v gambar (HTML/SVG, pilihan), ex penerangan selepas menjawab):
     pilih : o:[pilihan…], a: indeks betul (atau [i,j] untuk "pilih DUA"); tetap:true = jangan kocok pilihan
     isi   : a:'jawapan' (alternatif dipisah '|'), pre/suf teks di kiri/kanan kotak; ATAU text:'… {0} … {1}' dengan a:['…','…']
     padan : p:[[kiri,kanan],…], x:[kanan pengganggu…] (pilihan)
     garis : text:'3 450 {*lebih besar|lebih kecil} daripada 3 405'  (satu kumpulan = satu pilihan, * = betul)
             ATAU w:['345','450',…], a:[indeks betul…] (gariskan semua yang betul); ayat:true = papar sebagai ayat
   Satu percubaan setiap soalan: Semak → betul/salah + jawapan betul + penerangan → Seterusnya.
   window.QUIZ.state() → {res, done, att, cur, subs} untuk 61-langsung-murid.js; acara 'kuiz:progress' selepas setiap perubahan.
   Rentak (window.__LIVE_PACE, daripada meta bilik):
     'murid' : murid bergerak sendiri; setiap soalan ada had masa window.__LIVE_TMR saat (0 = tiada), dikira dari kali pertama soalan dibuka.
     'guru'  : guru memimpin; QUIZ.setGuru({q, qAt, rev}) daripada meta → murid hanya melihat soalan q; masa dikira dari qAt (jam pelayan);
               jawapan betul dipaparkan apabila masa tamat atau guru menekan "Tunjuk jawapan" (rev). Pratonton: ?masa=60.
   Kocok susunan soalan (window.__LIVE_KOCOK / ?kocok=1, rentak murid sahaja): hanya SUSUNAN PAPARAN berubah (ORD, berbiji S.seed);
     indeks soalan (S.res[i], d, analisis guru) kekal ikut susunan asal.
   Anti-meniru (61-langsung-murid.js): QUIZ.batal() = soalan semasa yang terbuka dikira salah (S.bt[i]=1);
     QUIZ.kunci() = semua soalan belum dijawab dikira salah dan kuiz dikunci (S.kunci). window.__LIVE_TAB = {act, max} untuk notis. */
(function(){
const P=new URLSearchParams(location.search);
const PREVIEW=P.get('pratonton');
const unit=+(PREVIEW||(location.hash.match(/unit(\d+)/)||[])[1]||0);
const sub=window.__LIVE_SUB||P.get('sub')||'all';
/* Modul (set soalan) 1–5: medan q.m (tiada = Modul 1); bilik: meta.mod, pratonton: ?modul=N */
const mod=Math.max(1,Math.round(+(window.__LIVE_MOD||P.get('modul')||1))||1);
const SJ=window.__KL_SUBJEK||{lab:'Unit',titles:{}},TITLES=SJ.titles,LAB=SJ.lab;
const D=(window.__KL||{})[unit];
const SUBSET=sub==='all'?null:String(sub).split(',');   /* sub boleh jadi beberapa subtopik: '2.1,2.3' */
const Q=D?D.Q.filter(q=>(q.m||1)===mod&&(!SUBSET||SUBSET.includes(q.s))):[];
window.Q=Q;const N=Q.length;
if(unit)document.title='Kuizlah – '+LAB+' '+unit+': '+(TITLES[unit]||'');
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------- simpanan ---------- */
const KEY=(window.__KEYPFX||'mt3-kl-pratonton-')+'kl-'+unit+(mod>1?'-m'+mod:'')+'-'+sub;
const store=PREVIEW?sessionStorage:localStorage;
let S=null;try{S=JSON.parse(store.getItem(KEY)||'null');}catch(e){}
if(!S||!Array.isArray(S.res)||S.res.length!==N)S={res:Array(N).fill(null),ans:Array(N).fill(null),cur:0,seed:Math.floor(Math.random()*1e9)};
if(!S.t0)S.t0={};if(!S.to)S.to={};if(!S.tm)S.tm={};if(!S.bt)S.bt={};if(!S.kx)S.kx={};   /* kx: soalan belum dijawab semasa kuiz dikunci */   /* bt: soalan dibatalkan kerana keluar tab */   /* tm: masa diambil (ms) bagi setiap soalan, untuk 5 terbaik */   /* t0: masa soalan mula dibuka (rentak murid) · to: soalan yang tamat masa */
const save=()=>{try{store.setItem(KEY,JSON.stringify(S));}catch(e){}document.dispatchEvent(new Event('kuiz:progress'));};

/* ---------- rentak dan pemasa ---------- */
const PACE=PREVIEW?'murid':(window.__LIVE_PACE==='guru'?'guru':'murid');
const KOCOK=PACE==='murid'&&(PREVIEW?P.get('kocok')==='1':!!window.__LIVE_KOCOK);
const TAB=window.__LIVE_TAB||{act:0,max:0};
/* TJUM: kira detik keseluruhan kuiz (saat, rentak murid sahaja; bermula apabila guru tekan Mula kuiz = meta.go, sama bagi semua murid).
   Jika TJUM aktif, tiada had masa setiap soalan (TMR = 0). Pratonton: ?jum=1800 */
const TJUM=PACE==='guru'?0:Math.max(0,+(PREVIEW?(P.get('jum')??0):(window.__LIVE_TJUM??0))||0);
const TMR=TJUM?0:Math.max(0,+(PREVIEW?(P.get('masa')??60):(window.__LIVE_TMR??60))||0);
let G={q:-1,qAt:0,rev:false},gReady=false;
let GO=PREVIEW?true:null;   /* rentak murid: true selepas guru tekan "Mula kuiz" (meta.go), null = belum tahu */
let GOAT=0;                 /* cap masa pelayan meta.go (untuk TJUM) */
const fmtT=s=>s>=60?Math.floor(s/60)+' minit'+(s%60?' '+s%60+' saat':''):s+' saat';
const tabDesc=()=>TAB.act?'<br><b class="kl-amaran">⚠ Jangan keluar dari halaman kuiz.</b> Soalan yang sedang dijawab akan dibatalkan dan dikira salah'+(TAB.act>=2&&TAB.max?', dan anda akan <b>disekat</b> daripada kuiz ini selepas <b>'+TAB.max+' kali</b> keluar.':'.'):'';
const masaDesc=()=>tabDesc()+(TJUM?' Kuiz ini ada masa keseluruhan <b>'+fmtT(TJUM)+'</b> (kira detik bermula apabila guru menekan Mula).':TMR?' Setiap soalan ada masa <b>'+fmtT(TMR)+'</b>.':'');
function endAt(){if(!TJUM)return null;const st=GOAT>0?GOAT:S.st0;return st?st+TJUM*1000:null;}
const clockAll=()=>GOAT>0?now():Date.now();
const allOver=()=>{const e=endAt();return e!=null&&clockAll()>=e;};
const now=()=>window.LIVE&&LIVE.now?LIVE.now():Date.now();
function deadline(qi){if(!TMR)return null;
  if(PACE==='guru')return qi===G.q&&G.qAt?G.qAt+TMR*1000:null;
  return S.t0[qi]?S.t0[qi]+TMR*1000:null;}
const clockNow=()=>PACE==='guru'?now():Date.now();
const expired=qi=>{const d=deadline(qi);return d!=null&&clockNow()>=d;};
/* rentak guru: jawapan betul hanya ditunjuk selepas masa tamat / guru tekan "Tunjuk jawapan" */
const revealed=qi=>PACE==='murid'||(qi===G.q?(G.rev||expired(qi)):true);
const fmt=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');

/* jawapan murid dalam bentuk kanonik (bebas daripada kocokan) untuk analisis guru:
   pilih/garis = indeks asal; isi = teks; padan = indeks dalam [kanan pasangan…, pengganggu x…] */
function canon(qi){const q=Q[qi],a=S.ans[qi];if(a==null)return null;
  if(q.t!=='padan')return a;const R=rightList(q),all=q.p.map(p=>p[1]).concat(q.x||[]);
  return a.map(j=>j==null?null:all.findIndex(x=>normT(x)===normT(R[j])));}
window.QUIZ={state:()=>({res:S.res.slice(),done:S.res.map(r=>r===1),att:S.res.map(r=>r==null?0:1),cur:S.cur,subs:S.res.filter(r=>r!=null).length,ms:Object.values(S.tm).reduce((a,b)=>a+b,0),
    resp:S.res.map((r,i)=>r==null?null:[canon(i),Math.round((S.tm[i]||0)/1000),S.to[i]?1:0,S.bt[i]?1:S.kx[i]?2:0]),bt:Object.keys(S.bt).length,kunci:!!S.kunci}),render:()=>render(),
  /* soalan semasa sedang terbuka dan belum dijawab → dikira salah. Pulangkan nombor paparan soalan, atau null jika tiada yang dibatalkan. */
  batal(){if(PREVIEW||!N||S.view==='hasil')return null;const qi=S.cur;if(qi<0||qi>=N||S.res[qi]!=null)return null;
    if(PACE==='guru'&&(!gReady||qi!==G.q))return null;if(PACE==='murid'&&(GO!==true||!S.t0[qi]))return null;
    S.ans[qi]=defaultAns(Q[qi]);S.res[qi]=0;S.bt[qi]=1;S.tm[qi]=TMR?Math.min(took(qi),TMR*1000):took(qi);if(draft&&draft.qi===qi)draft=null;sel=null;save();
    const y=window.scrollY;render();window.scrollTo(0,y);return pos(qi)+1;},
  kunci(){if(PREVIEW)return;for(let qi=0;qi<N;qi++){if(S.res[qi]!=null)continue;S.ans[qi]=defaultAns(Q[qi]);S.res[qi]=0;S.kx[qi]=1;S.tm[qi]=0;}
    draft=null;sel=null;S.kunci=1;if(PACE==='murid')S.view='hasil';save();render();},
  pace:PACE,tmr:TMR,tjum:TJUM,mod,
  setGo(v,at){if(typeof at==='number'&&at>0)GOAT=at;v=!!v;if(GO===v)return;GO=v;render();scrollTop();},
  setGuru(m){const q=typeof m.q==='number'?m.q:-1,ch=!gReady||q!==G.q||!!m.rev!==G.rev||(m.qAt||0)!==G.qAt;
    G={q,qAt:typeof m.qAt==='number'?m.qAt:0,rev:!!m.rev};gReady=true;if(!ch)return;
    const moved=q!==S.cur;if(q>=0&&q<N){if(moved){draft=null;sel=null;}S.cur=q;S.view='';}render();if(moved)scrollTop();}};

/* ---------- kocok berbiji (tetap bagi setiap murid) ---------- */
function rng(seed){let t=seed>>>0;return()=>{t+=0x6D2B79F5;let r=Math.imul(t^t>>>15,1|t);r^=r+Math.imul(r^r>>>7,61|r);return((r^r>>>14)>>>0)/4294967296;};}
function perm(n,seed){const a=[...Array(n).keys()],r=rng(seed);for(let i=n-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
  if(n>1&&a.every((v,i)=>v===i))a.push(a.shift());return a;}

/* susunan paparan soalan: ORD[k] = indeks soalan di kedudukan k; pos(qi) = kedudukan (0-based) */
const ORD=KOCOK?perm(N,S.seed+99991):[...Array(N).keys()];
const pos=qi=>ORD.indexOf(qi);
if(N&&S.res.every(r=>r==null)&&!S.started){S.cur=ORD[0];S.started=1;}

/* ---------- semak jawapan isi ---------- */
function toNum(s){s=String(s).toLowerCase().replace(/[\s   ]/g,'').replace(/^rm/,'').replace(/−/g,'-');
  if(/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(s))s=s.replace(/,/g,'');else s=s.replace(',','.');
  return /^-?\d*\.?\d+$/.test(s)?parseFloat(s):null;}
const normT=s=>String(s).toLowerCase().replace(/<[^>]+>/g,'').replace(/[\s   ]+/g,'').replace(/[−–]/g,'-').replace(/[.。]$/,'');
function sama(user,key){const alts=String(key).split('|');return alts.some(k=>{const a=toNum(user),b=toNum(k);if(a!==null&&b!==null)return Math.abs(a-b)<1e-9;return normT(user)===normT(k)&&normT(user)!=='';});}
const isNumKey=k=>String(k).split('|').every(x=>toNum(x)!==null);

/* ---------- huraian setiap jenis ---------- */
const keyArr=q=>Array.isArray(q.a)?q.a:[q.a];
function garisGroups(text){const g=[];const re=/\{([^}]+)\}/g;let m;while((m=re.exec(text)))g.push(m[1].split('|').map(s=>({t:s.replace(/^\*/,''),ok:s.startsWith('*')})));return g;}
function correct(q,ans){
  if(ans==null)return false;
  if(q.t==='pilih'){const k=keyArr(q).slice().sort(),a=ans.slice().sort();return k.length===a.length&&k.every((v,i)=>v===a[i]);}
  if(q.t==='isi'){const k=keyArr(q);return k.every((kk,i)=>sama(ans[i]??'',kk));}
  if(q.t==='padan'){return q.p.every(([,r],i)=>ans[i]!=null&&normT(rightList(q)[ans[i]])===normT(r));}
  if(q.t==='garis'){if(q.text){return garisGroups(q.text).every((g,i)=>ans[i]!=null&&g[ans[i]].ok);}
    const k=q.a.slice().sort(),a=ans.slice().sort();return k.length===a.length&&k.every((v,i)=>v===a[i]);}
  return false;}
function complete(q,ans){if(ans==null)return false;
  if(q.t==='pilih')return ans.length===keyArr(q).length;
  if(q.t==='isi')return keyArr(q).every((_,i)=>String(ans[i]??'').trim()!=='');
  if(q.t==='padan')return q.p.every((_,i)=>ans[i]!=null);
  if(q.t==='garis')return q.text?garisGroups(q.text).every((_,i)=>ans[i]!=null):ans.length>0;
  return false;}
const rightCache=new Map();
function rightList(q){/* senarai kanan (pasangan + pengganggu) dalam susunan kocok */
  if(rightCache.has(q))return rightCache.get(q);const qi=Q.indexOf(q);const all=q.p.map(p=>p[1]).concat(q.x||[]);
  const L=perm(all.length,S.seed+qi*7919).map(i=>all[i]);rightCache.set(q,L);return L;}
function answerText(q){/* jawapan betul sebagai teks HTML */
  if(q.t==='pilih')return keyArr(q).map(i=>q.o[i]).join(' ; ');
  if(q.t==='isi'){const k=keyArr(q).map(x=>String(x).split('|')[0]);if(q.text){let i=0;return q.text.replace(/\{\d+\}/g,()=>`<b class="kl-key">${esc(k[i++])}</b>`);}return `${q.pre?esc(q.pre)+' ':''}<b class="kl-key">${esc(k[0])}</b>${q.suf?' '+esc(q.suf):''}`;}
  if(q.t==='padan')return q.p.map(([l,r])=>`${l} → <b>${r}</b>`).join('<br>');
  if(q.t==='garis'){if(q.text)return q.text.replace(/\{([^}]+)\}/g,(_,g)=>`<u class="kl-key">${g.split('|').find(s=>s.startsWith('*')).slice(1)}</u>`);return q.a.map(i=>`<u class="kl-key">${q.w[i]}</u>`).join(', ');}
  return '';}

/* ---------- paparan ---------- */
/* "4 600", "RM 12", "30 minit": jangan pecah baris di antara kumpulan digit / nombor dan unit (teks sahaja, bukan dalam tag) */
const nb=h=>h.split(/(<[^>]*>)/).map((p,i)=>i%2?p:p.replace(/(\d) (?=\d{3}(?!\d))/g,'$1 ').replace(/\b(RM) (?=\d)/g,'$1 ')).join('');
let draft=null;   /* jawapan sementara bagi soalan semasa (sebelum Semak) */
let sel=null;     /* padan: item yang sedang dipilih {side,i} */
const main=()=>$('#klMain');
function render(){
  if(!D||!N){main().innerHTML=`<div class="kl-card kl-empty"><h2>Tiada soalan</h2><p>${unit?'Soalan Kuizlah bagi '+LAB+' '+unit+(sub!=='all'?' ('+esc(sub)+')':'')+' belum disediakan.':'Pautan tidak lengkap.'}</p></div>`;return;}
  drawDots();updateScore();
  if(PACE==='guru'&&(!gReady||G.q<0||G.q>=N)){shown=null;
    main().innerHTML=`<article class="kl-card kl-wait"><div class="lv-logo">⏳</div><h2>${gReady?'Tunggu guru memulakan soalan…':'Menyambung…'}</h2>
      <p class="lv-sub">Guru akan memaparkan soalan satu demi satu.${masaDesc()}</p></article>`;return;}
  if(PACE==='murid'&&GO!==true){shown=null;
    main().innerHTML=`<article class="kl-card kl-wait"><div class="lv-logo">⏳</div><h2>${GO===false?'Tunggu guru memulakan kuiz…':'Menyambung…'}</h2>
      <p class="lv-sub">Anda sudah masuk. Soalan akan dibuka apabila guru menekan <b>Mula</b>.${masaDesc()}</p></article>`;return;}
  if(S.cur>=N||S.cur<0)S.cur=ORD[0];
  if(PACE==='murid'&&TJUM){if(!GOAT&&!S.st0){S.st0=Date.now();save();}if(allOver()&&S.res.some(r=>r==null))return finishAll();}
  if(PACE==='murid'&&S.res.every(r=>r!=null)&&S.view==='hasil'){shown=null;return drawResult();}
  const qi=S.cur,q=Q[qi];
  if(S.res[qi]==null&&(expired(qi)||(PACE==='guru'&&G.rev&&qi===G.q))){timeout(qi);return;}
  const locked=S.res[qi]!=null,mark=locked&&revealed(qi);
  if(PACE==='murid'&&!locked&&!S.t0[qi]){S.t0[qi]=Date.now();save();}
  if(!locked&&(draft==null||draft.qi!==qi)){draft={qi,ans:defaultAns(q)};sel=null;}
  const ans=locked?S.ans[qi]:draft.ans;
  const tag={pilih:'Pilih jawapan',isi:'Isi jawapan',padan:'Padankan',garis:'Gariskan'}[q.t]||'';
  const act=!locked?`<button class="btn primary kl-check" id="klCheck" ${complete(q,ans)?'':'disabled'}>${PACE==='guru'?'Hantar jawapan':'Semak jawapan'}</button>`
    :PACE==='guru'?(mark?'<p class="kl-waitnext">Tunggu guru memaparkan soalan seterusnya…</p>':''):nextBtn(qi);
  main().innerHTML=nb(`<article class="kl-card kl-q" data-t="${q.t}">
    <div class="kl-qhead"><span class="kl-num">Soalan ${pos(qi)+1} <small>/ ${N}</small></span>${TJUM&&endAt()!=null?`<span class="kl-tmr jum" id="klTmr" title="Baki masa kuiz"><i></i><b></b></span>`:deadline(qi)!=null&&!locked?`<span class="kl-tmr" id="klTmr"><i></i><b></b></span>`:''}${q.pg?'<span class="kl-tag pg" title="Melebihi DSKP Tahun 3">Pengayaan</span>':''}<span class="kl-tag t-${q.t}">${tag}</span></div>
    <div class="kl-text">${q.q}</div>
    ${q.v?`<div class="kl-vis">${q.v}</div>`:''}
    <div class="kl-body">${body(q,qi,ans,locked,mark)}</div>
    <div class="kl-fb" id="klFb">${mark?feedback(q,qi):locked&&S.bt[qi]?`<div class="kl-res bad"><b>🚫 Soalan dibatalkan</b><div class="kl-ex">Anda keluar dari halaman kuiz semasa soalan ini dibuka, jadi soalan ini dikira salah.</div></div>`:locked?`<div class="kl-res sent"><b>✓ Jawapan dihantar</b><div class="kl-ex">Tunggu masa tamat. Jawapan betul akan dipaparkan selepas itu.</div></div>`:''}</div>
    <div class="kl-act">${act}</div>
  </article>`);
  shown={qi,locked,mark};tick();
  wire(q,qi,locked);
  if(q.t==='padan')requestAnimationFrame(()=>drawLines(q,ans,mark));
  const first=main().querySelector('input.kl-in:not([disabled])');if(first&&!('ontouchstart' in window))first.focus({preventScroll:true});
}
function defaultAns(q){if(q.t==='pilih')return [];if(q.t==='isi')return keyArr(q).map(()=> '');if(q.t==='padan')return q.p.map(()=>null);if(q.t==='garis')return q.text?garisGroups(q.text).map(()=>null):[];return null;}
const L='ABCDEFGH';
function body(q,qi,ans,locked,mark){
  if(q.t==='pilih'){const ord=q.tetap?[...q.o.keys()]:perm(q.o.length,S.seed+qi*104729),key=keyArr(q),multi=key.length>1;
    const short=q.o.every(o=>String(o).replace(/<[^>]+>/g,'').length<=14&&!/<svg|klv-/.test(o)),pic=q.o.some(o=>/<svg|klv-/.test(o));
    return (multi?`<p class="kl-hint">Pilih <b>${key.length}</b> jawapan.</p>`:'')+`<div class="kl-opts ${pic?'pic':short?'grid':''}">`+ord.map((oi,k)=>{const on=ans.includes(oi);
      let c=on?' on':'';if(mark){if(key.includes(oi))c+=' ok';else if(on)c+=' bad';}
      return `<button class="kl-opt${c}" data-o="${oi}" ${locked?'disabled':''} aria-pressed="${on}"><span class="kl-L">${L[k]}</span><span class="kl-ot">${q.o[oi]}</span></button>`;}).join('')+'</div>';}
  if(q.t==='isi'){const keys=keyArr(q),num=keys.every(isNumKey);
    const inp=i=>{const v=ans[i]??'',st=mark?(sama(v,keys[i])?' ok':' bad'):'';const w=Math.max(3,...String(keys[i]).split('|').map(s=>s.length))+1;
      return `<input class="kl-in${st}" data-i="${i}" value="${esc(v)}" ${locked?'disabled':''} inputmode="${num?'decimal':'text'}" autocomplete="off" autocapitalize="off" spellcheck="false" style="--w:${Math.min(w,16)}ch" aria-label="Jawapan ${i+1}">`;};
    if(q.text){let i=0;return `<div class="kl-isi ayat">${q.text.replace(/\{\d+\}/g,()=>inp(i++))}</div>`;}
    return `<div class="kl-isi"><span class="kl-pre">${q.pre?esc(q.pre):''}</span>${inp(0)}<span class="kl-suf">${q.suf?esc(q.suf):''}</span></div>`;}
  if(q.t==='padan'){const R=rightList(q),used=new Set(ans.filter(v=>v!=null));
    return `<p class="kl-hint">Tekan satu kotak di kiri, kemudian kotak padanannya di kanan.</p><div class="kl-padan" id="klPadan">
      <div class="kl-col">${q.p.map(([l],i)=>{const pc=ans[i]!=null?` pc${i%6}`:'',ok=mark?(normT(R[ans[i]]??'')===normT(q.p[i][1])?' ok':' bad'):'';
        return `<button class="kl-pi L${pc}${ok}${sel&&sel.side==='L'&&sel.i===i?' sel':''}" data-side="L" data-i="${i}" ${locked?'disabled':''}>${l}<i class="kl-dot"></i></button>`;}).join('')}</div>
      <div class="kl-col">${R.map((r,j)=>{const li=ans.indexOf(j),pc=li>=0?` pc${li%6}`:'';
        return `<button class="kl-pi R${pc}${sel&&sel.side==='R'&&sel.i===j?' sel':''}" data-side="R" data-i="${j}" ${locked?'disabled':''}><i class="kl-dot"></i>${r}</button>`;}).join('')}</div>
      <svg class="kl-lines" id="klLines"></svg></div>`;}
  if(q.t==='garis'){
    if(q.text){let gi=-1;const G=garisGroups(q.text);
      return `<p class="kl-hint">Tekan jawapan yang betul dalam kurungan untuk menggariskannya.</p><div class="kl-garis ayat">`+q.text.replace(/\{([^}]+)\}/g,()=>{gi++;const g=G[gi];
        return '<span class="kl-kur">( '+g.map((o,k)=>{const on=ans[gi]===k;let c=on?' on':'';if(mark){if(o.ok)c+=on?' ok':' miss';else if(on)c+=' bad';}
          return `<button class="kl-gw${c}" data-g="${gi}" data-k="${k}" ${locked?'disabled':''}>${o.t}</button>`;}).join('<span class="kl-sl"> / </span>')+' )</span>';})+'</div>';}
    return `<p class="kl-hint">Tekan untuk menggariskan${q.a.length>1?' <b>semua</b> jawapan yang betul':' jawapan yang betul'}. Tekan sekali lagi untuk padam.</p><div class="kl-garis ${q.ayat?'ayat':'senarai'}">`+q.w.map((w,i)=>{const on=ans.includes(i);let c=on?' on':'';
      if(mark){if(q.a.includes(i))c+=on?' ok':' miss';else if(on)c+=' bad';}
      return `<button class="kl-gw${c}" data-w="${i}" ${locked?'disabled':''}>${w}</button>`;}).join(q.ayat?' ':'')+'</div>';}
  return '<p>Jenis soalan tidak dikenali.</p>';}
function feedback(q,qi){if(S.bt[qi])return `<div class="kl-res bad"><b>🚫 Soalan dibatalkan: anda keluar dari halaman kuiz</b><div class="kl-ans">Jawapan betul: ${answerText(q)}</div>${q.ex?`<div class="kl-ex">${q.ex}</div>`:''}</div>`;
  const ok=S.res[qi]===1,to=S.to[qi]?(complete(q,S.ans[qi])?'⏰ Masa tamat: jawapan anda dihantar secara automatik. ':'⏰ Masa tamat. '):'';
  return `<div class="kl-res ${ok?'ok':'bad'}"><b>${to}${ok?'✓ Betul!':to&&!complete(q,S.ans[qi])?'':'✗ Belum tepat'}</b>${ok?'':`<div class="kl-ans">Jawapan betul: ${answerText(q)}</div>`}${q.ex?`<div class="kl-ex">${q.ex}</div>`:''}</div>`;}
function nextUnanswered(from){const p=pos(from);for(let k=1;k<=N;k++){const i=ORD[(p+k)%N];if(S.res[i]==null)return i;}return -1;}
function nextBtn(qi){const nx=nextUnanswered(qi);return nx<0?`<button class="btn primary kl-next" data-go="hasil">Lihat keputusan 🏁</button>`:`<button class="btn primary kl-next" data-go="${nx}">Seterusnya ▶</button>`;}

/* ---------- interaksi ---------- */
function refreshCheck(q){const b=$('#klCheck');if(b)b.disabled=!complete(q,draft.ans);}
function wire(q,qi,locked){
  const m=main();
  m.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{const g=b.dataset.go;if(g==='hasil'){S.view='hasil';}else{S.cur=+g;S.view='';}save();render();scrollTop();});
  if(locked)return;
  const chk=$('#klCheck');if(chk)chk.onclick=()=>submit(q,qi);
  if(q.t==='pilih'){const multi=keyArr(q).length>1;m.querySelectorAll('.kl-opt').forEach(b=>b.onclick=()=>{const o=+b.dataset.o,a=draft.ans;
    if(multi){const i=a.indexOf(o);if(i>=0)a.splice(i,1);else{if(a.length>=keyArr(q).length)a.shift();a.push(o);}}else{a.length=0;a.push(o);}
    m.querySelectorAll('.kl-opt').forEach(x=>{const on=a.includes(+x.dataset.o);x.classList.toggle('on',on);x.setAttribute('aria-pressed',on);});refreshCheck(q);});}
  if(q.t==='isi'){m.querySelectorAll('.kl-in').forEach(inp=>{inp.oninput=()=>{draft.ans[+inp.dataset.i]=inp.value;refreshCheck(q);};
    inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();const all=[...m.querySelectorAll('.kl-in')],i=all.indexOf(inp);if(i<all.length-1)all[i+1].focus();else if(complete(q,draft.ans))submit(q,qi);}};});}
  if(q.t==='padan'){m.querySelectorAll('.kl-pi').forEach(b=>b.onclick=()=>{const side=b.dataset.side,i=+b.dataset.i,a=draft.ans;
    if(sel&&sel.side!==side){const li=side==='L'?i:sel.i,rj=side==='R'?i:sel.i;const prev=a.indexOf(rj);if(prev>=0)a[prev]=null;a[li]=rj;sel=null;}
    else if(sel&&sel.side===side&&sel.i===i){sel=null;}
    else{/* pilih item; jika sudah berpasangan, leraikan dahulu */if(side==='L'&&a[i]!=null)a[i]=null;if(side==='R'){const p=a.indexOf(i);if(p>=0)a[p]=null;}sel={side,i};}
    const y=window.scrollY;render();window.scrollTo(0,y);});}
  if(q.t==='garis'){m.querySelectorAll('.kl-gw').forEach(b=>b.onclick=()=>{const a=draft.ans;
    if(q.text){const g=+b.dataset.g,k=+b.dataset.k;a[g]=a[g]===k?null:k;m.querySelectorAll(`.kl-gw[data-g="${g}"]`).forEach(x=>x.classList.toggle('on',a[g]===+x.dataset.k));}
    else{const w=+b.dataset.w,i=a.indexOf(w);if(i>=0)a.splice(i,1);else a.push(w);b.classList.toggle('on',i<0);}
    refreshCheck(q);});}
}
function drawLines(q,ans,mark){const box=$('#klPadan'),svg=$('#klLines');if(!box||!svg)return;const r0=box.getBoundingClientRect();
  svg.setAttribute('viewBox',`0 0 ${r0.width} ${r0.height}`);const R=rightList(q);let s='';
  ans.forEach((rj,li)=>{if(rj==null)return;const a=box.querySelector(`.kl-pi.L[data-i="${li}"] .kl-dot`),b=box.querySelector(`.kl-pi.R[data-i="${rj}"] .kl-dot`);if(!a||!b)return;
    const ra=a.getBoundingClientRect(),rb=b.getBoundingClientRect();const x1=ra.left+ra.width/2-r0.left,y1=ra.top+ra.height/2-r0.top,x2=rb.left+rb.width/2-r0.left,y2=rb.top+rb.height/2-r0.top;
    const cls=mark?(normT(R[rj])===normT(q.p[li][1])?'ok':'bad'):'pc'+(li%6);s+=`<line class="${cls}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;});
  svg.innerHTML=s;}
addEventListener('resize',()=>{const q=Q[S.cur];if(q&&q.t==='padan'&&S.view!=='hasil')drawLines(q,S.res[S.cur]!=null?S.ans[S.cur]:draft&&draft.ans||[],S.res[S.cur]!=null&&revealed(S.cur));});
/* masa tamat: hantar jawapan yang lengkap (dinilai), jika tidak dikira salah */
function timeout(qi){if(S.res[qi]!=null)return;const q=Q[qi],a=draft&&draft.qi===qi?draft.ans:defaultAns(q);
  S.ans[qi]=JSON.parse(JSON.stringify(a));S.res[qi]=complete(q,a)&&correct(q,a)?1:0;S.to[qi]=1;S.tm[qi]=TMR*1000||took(qi);if(draft&&draft.qi===qi)draft=null;save();
  if(qi===S.cur&&S.view!=='hasil'){const y=window.scrollY;render();window.scrollTo(0,y);}}
/* kira detik keseluruhan tamat: soalan yang belum dihantar → jawapan semasa yang lengkap dinilai, selebihnya salah; papar keputusan */
function finishAll(){if(S.over&&S.res.every(r=>r!=null))return;
  for(let qi=0;qi<N;qi++){if(S.res[qi]!=null)continue;const q=Q[qi],a=draft&&draft.qi===qi?draft.ans:defaultAns(q);
    S.ans[qi]=JSON.parse(JSON.stringify(a));S.res[qi]=complete(q,a)&&correct(q,a)?1:0;S.to[qi]=1;S.tm[qi]=S.t0[qi]?Math.max(0,Date.now()-S.t0[qi]):0;}
  draft=null;S.over=1;S.view='hasil';save();render();scrollTop();}
let shown=null;
function tick(){
  if(PACE==='murid'&&TJUM&&GO===true){if(allOver()&&S.res.some(r=>r==null))return finishAll();}
  if(PACE==='murid'&&TMR)for(const k in S.t0){const i=+k;if(S.res[i]==null&&i!==S.cur&&expired(i))timeout(i);}   /* soalan yang ditinggalkan */
  if(!shown)return;const qi=shown.qi;
  if(!shown.locked&&S.res[qi]==null&&(expired(qi)||(PACE==='guru'&&G.rev&&qi===G.q)))return timeout(qi);
  if(shown.locked&&!shown.mark&&revealed(qi)){const y=window.scrollY;render();window.scrollTo(0,y);return;}
  const el=$('#klTmr');if(!el)return;
  if(TJUM){const e=endAt();if(e==null)return;const left=Math.max(0,e-clockAll()),s=Math.ceil(left/1000);
    el.querySelector('b').textContent=fmt(s);el.querySelector('i').style.width=(left/(TJUM*10))+'%';el.classList.toggle('low',s<=60);return;}
  const d=deadline(qi);if(d==null)return;
  const left=Math.max(0,d-clockNow()),s=Math.ceil(left/1000);
  el.querySelector('b').textContent=fmt(s);el.querySelector('i').style.width=(left/(TMR*10))+'%';
  el.classList.toggle('low',s<=10);}
setInterval(tick,250);
function took(qi){const st=PACE==='guru'?G.qAt:S.t0[qi];return st?Math.max(0,Math.round(clockNow()-st)):(TMR*1000||0);}
function submit(q,qi){if(S.res[qi]!=null||!complete(q,draft.ans))return;S.tm[qi]=TMR?Math.min(took(qi),TMR*1000):took(qi);S.ans[qi]=JSON.parse(JSON.stringify(draft.ans));S.res[qi]=correct(q,draft.ans)?1:0;draft=null;save();
  const y=window.scrollY;render();window.scrollTo(0,y);const fb=$('#klFb');if(fb&&fb.scrollIntoView)fb.scrollIntoView({block:'nearest',behavior:'smooth'});}
const scrollTop=()=>window.scrollTo({top:0,behavior:'smooth'});

/* ---------- jalur nombor soalan / markah / keputusan ---------- */
function drawDots(){const nav=$('#klDots');if(!nav)return;
  const st=i=>S.res[i]==null?'':!revealed(i)?'sent':S.res[i]===1?'ok':'bad';
  nav.innerHTML=ORD.map((i,k)=>`<button class="kl-d ${st(i)}${i===S.cur&&S.view!=='hasil'?' cur':''}" data-i="${i}" aria-label="Soalan ${k+1}">${k+1}</button>`).join('')+
    (PACE==='murid'&&S.res.every(r=>r!=null)?`<button class="kl-d fin${S.view==='hasil'?' cur':''}" data-h="1" aria-label="Keputusan">🏁</button>`:'');
  if(PACE==='guru'){nav.classList.add('kunci');nav.onclick=null;const c=nav.querySelector('.cur');if(c&&c.scrollIntoView)c.scrollIntoView({block:'nearest',inline:'center'});return;}
  nav.onclick=e=>{const b=e.target.closest('.kl-d');if(!b)return;if(b.dataset.h){S.view='hasil';}else{S.cur=+b.dataset.i;S.view='';}save();render();scrollTop();};
  const c=nav.querySelector('.cur');if(c&&c.scrollIntoView)c.scrollIntoView({block:'nearest',inline:'center'});}
function updateScore(){const n=S.res.filter((r,i)=>r===1&&revealed(i)).length,a=S.res.filter(r=>r!=null).length,el=$('#klScore');if(el)el.innerHTML=`<b>${n}</b> betul · ${a}/${N} dijawab`;}
function drawResult(){const n=S.res.filter(r=>r===1).length,p=Math.round(n/N*100);const star=p>=90?'⭐⭐⭐':p>=70?'⭐⭐':p>=40?'⭐':'';
  main().innerHTML=`<article class="kl-card kl-hasil"><div class="lv-logo">${S.kunci?'⛔':S.over?'⏰':p>=70?'🏆':'🏁'}</div><h2>${S.kunci?'Anda disekat daripada kuiz ini kerana keluar dari halaman kuiz 3 kali.':S.over?'Masa tamat! Jawapan anda telah dihantar.':'Tahniah, anda telah menjawab semua soalan!'}</h2>
    <div class="lv-big">${n}<small> / ${N}</small></div><p class="lv-sub">soalan betul (${p}%) ${star}</p>
    <p>${p>=90?'Cemerlang!':p>=70?'Bagus! Teruskan usaha.':p>=40?'Baik. Semak semula soalan yang salah.':'Jangan putus asa. Minta bantuan guru dan cuba lagi.'}</p>
    <ol class="kl-list">${ORD.map(i=>[Q[i],i]).map(([q,i])=>`<li class="${S.res[i]?'ok':'bad'}"><button data-i="${i}"><span>${S.bt[i]?'🚫':S.kx[i]?'⛔':S.res[i]?'✓':'✗'}</span> ${q.q.replace(/<[^>]+>/g,'').slice(0,70)}${q.q.replace(/<[^>]+>/g,'').length>70?'…':''}</button></li>`).join('')}</ol>
    <p class="lv-sub">Tekan soalan untuk melihat semula jawapan. Tunggu arahan guru.</p></article>`;
  main().querySelectorAll('.kl-list [data-i]').forEach(b=>b.onclick=()=>{S.cur=+b.dataset.i;S.view='';save();render();scrollTop();});}

/* ---------- ujian automatik (_alat/uji-kl.ps1) ---------- */
function keyAnswer(q){
  if(q.t==='pilih')return keyArr(q).slice();
  if(q.t==='isi')return keyArr(q).map(k=>String(k).split('|')[0]);
  if(q.t==='padan'){const R=rightList(q);return q.p.map(([,r])=>R.findIndex(x=>normT(x)===normT(r)));}
  if(q.t==='garis')return q.text?garisGroups(q.text).map(g=>g.findIndex(o=>o.ok)):q.a.slice();}
function wrongAnswer(q){const k=keyAnswer(q);
  if(q.t==='pilih'){const w=[...q.o.keys()].find(i=>!keyArr(q).includes(i));return k.length>1?[k[0],w]:[w];}
  if(q.t==='isi')return k.map(()=> '999999');
  if(q.t==='padan'){const a=k.slice();[a[0],a[1]]=[a[1],a[0]];return a;}
  if(q.t==='garis'){if(q.text)return garisGroups(q.text).map(g=>g.findIndex(o=>!o.ok));const w=[...q.w.keys()].find(i=>!q.a.includes(i));return w==null?[]:[w];}}
function validate(){const err=[],T=['pilih','isi','padan','garis'],subs=new Set((D&&D.SUBS||[]).map(s=>s[0])),cnt={};
  if(!D)return ['__KL['+unit+'] tiada'];
  D.Q.forEach((q,i)=>{const e=m=>err.push('S'+(i+1)+' ['+q.t+']: '+m);cnt[q.t]=(cnt[q.t]||0)+1;
    if(!T.includes(q.t))return e('jenis tidak sah');if(!subs.has(q.s))e('subtopik "'+q.s+'" tiada dalam SUBS');if(!q.q)e('tiada q');if(!q.ex)e('tiada ex (penerangan)');if(q.m!=null&&!(Number.isInteger(q.m)&&q.m>=1&&q.m<=5))e('m (modul) mesti 1–5');
    if(q.t==='pilih'){if(!Array.isArray(q.o)||q.o.length<2)e('o mesti ≥2 pilihan');else{keyArr(q).forEach(a=>{if(!(a>=0&&a<q.o.length))e('a luar julat');});
      const t=q.o.map(normT);if(new Set(t).size!==t.length)e('pilihan berulang');}}
    if(q.t==='isi'){const k=keyArr(q);if(!k.length||k.some(x=>String(x).trim()===''))e('a kosong');
      if(q.text){const n=(q.text.match(/\{\d+\}/g)||[]).length;if(n!==k.length)e('bilangan {n} ('+n+') ≠ bilangan jawapan ('+k.length+')');}else if(k.length!==1)e('tanpa text, a mesti satu jawapan');}
    if(q.t==='padan'){if(!Array.isArray(q.p)||q.p.length<2)e('p mesti ≥2 pasangan');else{const r=q.p.map(p=>normT(p[1])).concat((q.x||[]).map(normT));if(new Set(r).size!==r.length)e('teks kanan mesti unik (termasuk x)');
      const l=q.p.map(p=>normT(p[0]));if(new Set(l).size!==l.length)e('teks kiri mesti unik');if(q.p.length>6)e('maksimum 6 pasangan');}}
    if(q.t==='garis'){if(q.text){const G=garisGroups(q.text);if(!G.length)e('text tiada {…}');G.forEach((g,k)=>{const n=g.filter(o=>o.ok).length;if(n!==1)e('kumpulan '+(k+1)+' mesti ada tepat satu *');if(g.length<2)e('kumpulan '+(k+1)+' perlu ≥2 pilihan');});}
      else if(!Array.isArray(q.w)||!Array.isArray(q.a)||!q.a.length)e('perlukan text ATAU w + a');else{q.a.forEach(a=>{if(!(a>=0&&a<q.w.length))e('a luar julat');});if(q.a.length===q.w.length)e('semua item betul: tiada pengganggu');}}
  });
  const mods={};D.Q.forEach(q=>{const k='M'+(q.m||1);mods[k]=mods[k]||{};mods[k][q.s]=(mods[k][q.s]||0)+1;});
  return {err,cnt,n:D.Q.length,modul:mod,nModul:N,mods};}
window.QUIZ.__uji={Q,validate,keyAnswer,wrongAnswer,correct,goto:i=>{S.cur=i;S.view='';draft=null;sel=null;render();},
  isi:(i,ans)=>{S.cur=i;S.view='';draft={qi:i,ans:JSON.parse(JSON.stringify(ans))};render();},semak:()=>{const b=$('#klCheck');if(b&&!b.disabled)b.click();return S.res[S.cur];},
  ord:()=>ORD.slice(),reset:()=>{S.res=Array(N).fill(null);S.ans=Array(N).fill(null);S.t0={};S.to={};S.tm={};S.bt={};S.kx={};S.kunci=0;S.view='';S.st0=0;S.over=0;draft=null;sel=null;save();}};

/* ---------- pratonton guru ---------- */
function previewBar(){const bar=document.createElement('div');bar.className='kl-prev';
  const MQ=D?D.Q.filter(q=>(q.m||1)===mod):[],mods=D?[...new Set(D.Q.map(q=>q.m||1))].sort((a,b)=>a-b):[];
  const subs=D?D.SUBS.filter(([v])=>MQ.some(q=>q.s===v)):[];
  bar.innerHTML=`<b>👁 Pratonton guru</b><span>Jawapan tidak dihantar.</span>
    ${mods.length>1?`<select id="klPMod" aria-label="Modul">${mods.map(m=>`<option value="${m}"${m===mod?' selected':''}>Modul ${m}</option>`).join('')}</select>`:''}
    <select id="klPSub" aria-label="Subtopik"><option value="all">Semua soalan (${MQ.length})</option>${SUBSET&&SUBSET.length>1?`<option value="${esc(sub)}" selected>Subtopik ${esc(SUBSET.join(', '))} (${N})</option>`:''}${subs.map(([v,l])=>`<option value="${v}"${v===sub?' selected':''}>${esc(l)} (${MQ.filter(q=>q.s===v).length})</option>`).join('')}</select>
    <button class="tbtn" id="klPReset">↺ Mula semula</button>`;
  document.querySelector('.kl-app').prepend(bar);
  bar.querySelector('#klPSub').onchange=e=>{P.set('sub',e.target.value);location.search=P.toString();};
  const pm=bar.querySelector('#klPMod');if(pm)pm.onchange=e=>{P.set('modul',e.target.value);P.set('sub','all');location.search=P.toString();};
  bar.querySelector('#klPReset').onclick=()=>{store.removeItem(KEY);location.reload();};}

document.addEventListener('DOMContentLoaded',()=>{
  if(PREVIEW){document.documentElement.classList.add('pratonton');previewBar();}
  const lu=document.querySelector('.kl-unit');if(lu&&unit)lu.textContent=LAB+' '+unit+': '+(TITLES[unit]||'');
  render();
});
})();
