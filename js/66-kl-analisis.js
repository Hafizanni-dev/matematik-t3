/* ================= KUIZLAH: ANALISIS GURU =================
   Dipanggil oleh 63-langsung-guru.js setiap kali data bilik berubah: KLAnalisis.draw(meta, players, Qs, kodBilik).
   Sumber data setiap murid: d ('1' betul · 'x' salah · '0' belum) dan r (JSON daripada 61-langsung-murid.js):
     r[i] = [jawapan kanonik, saat diambil, masa tamat 1/0] atau null.
     Jawapan kanonik: pilih/garis = indeks asal; isi = teks; padan = indeks dalam [kanan pasangan…, pengganggu x…].
   Murid yang masuk sebelum kemas kini ini tiada r: betul/salah masih dikira, tetapi jawapan sebenar tidak dapat dipaparkan.
   Tab: Soalan (paling banyak salah dahulu, taburan jawapan, nama murid), Subtopik, Murid (jawapan setiap murid). ⬇ CSV analisis. */
(function(){
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const strip=h=>String(h??'').replace(/<svg[\s\S]*?<\/svg>/g,' [rajah] ').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
const cut=(s,n)=>s.length>n?s.slice(0,n-1)+'…':s;
/* semakan jawapan isi (sama seperti 65-enjin-kuiz-langsung.js) */
function toNum(s){s=String(s).toLowerCase().replace(/[\s   ]/g,'').replace(/^rm/,'').replace(/−/g,'-');
  if(/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(s))s=s.replace(/,/g,'');else s=s.replace(',','.');
  return /^-?\d*\.?\d+$/.test(s)?parseFloat(s):null;}
const normT=s=>String(s).toLowerCase().replace(/<[^>]+>/g,'').replace(/[\s   ]+/g,'').replace(/[−–]/g,'-').replace(/[.。]$/,'');
function sama(u,key){return String(key).split('|').some(k=>{const a=toNum(u),b=toNum(k);if(a!==null&&b!==null)return Math.abs(a-b)<1e-9;return normT(u)===normT(k)&&normT(u)!=='';});}
const keyArr=q=>Array.isArray(q.a)?q.a:[q.a];
const groups=text=>{const g=[],re=/\{([^}]+)\}/g;let m;while((m=re.exec(text)))g.push(m[1].split('|').map(s=>({t:s.replace(/^\*/,''),ok:s.startsWith('*')})));return g;};
const rights=q=>q.p.map(p=>p[1]).concat(q.x||[]);
const TYPE={pilih:'Aneka pilihan',isi:'Isi jawapan',padan:'Padankan',garis:'Gariskan'};
const pctCls=p=>p==null?'':p<40?'lo':p<70?'mid':'hi';
const fmtS=s=>s==null?'–':s>=60?Math.floor(s/60)+' min '+Math.round(s%60)+' s':Math.round(s)+' s';

/* teks jawapan (jawapan murid atau jawapan betul) */
function ansText(q,a){
  if(a==null)return '<i class="an-none">tiada jawapan</i>';
  if(q.t==='pilih')return a.length?a.map(i=>q.o[i]??'?').join(' ; '):'<i class="an-none">tiada pilihan</i>';
  if(q.t==='isi'){const v=i=>String(a[i]??'').trim()?`<b>${esc(a[i])}</b>`:'<i class="an-none">(kosong)</i>';
    if(q.text){let i=0;return q.text.replace(/\{\d+\}/g,()=>v(i++));}return `${esc(q.pre||'')} ${v(0)} ${esc(q.suf||'')}`;}
  if(q.t==='padan'){const R=rights(q);return q.p.map(([l],i)=>`${l} → ${a[i]==null?'<i class="an-none">(tiada)</i>':`<b>${R[a[i]]}</b>`}`).join('<br>');}
  if(q.t==='garis'){if(q.text){const G=groups(q.text);let gi=-1;return q.text.replace(/\{([^}]+)\}/g,()=>{gi++;const k=a[gi];return k==null?'<i class="an-none">( ? )</i>':`<u><b>${G[gi][k].t}</b></u>`;});}
    return a.length?a.map(i=>`<u><b>${q.w[i]}</b></u>`).join(', '):'<i class="an-none">tiada</i>';}
  return '';}
function keyText(q){
  if(q.t==='pilih')return keyArr(q).map(i=>q.o[i]).join(' ; ');
  if(q.t==='isi'){const k=keyArr(q).map(x=>String(x).split('|')[0]);let i=0;return q.text?q.text.replace(/\{\d+\}/g,()=>`<b>${esc(k[i++])}</b>`):`${esc(q.pre||'')} <b>${esc(k[0])}</b> ${esc(q.suf||'')}`;}
  if(q.t==='padan')return q.p.map(([l,r])=>`${l} → <b>${r}</b>`).join('<br>');
  if(q.t==='garis')return q.text?q.text.replace(/\{([^}]+)\}/g,(_,g)=>`<u><b>${g.split('|').find(s=>s.startsWith('*')).slice(1)}</b></u>`):q.a.map(i=>`<u><b>${q.w[i]}</b></u>`).join(', ');
  return '';}

/* ---------- keadaan paparan ---------- */
const SJ=window.__KL_SUBJEK||{};const LSK=(SJ.kod||location.pathname.split('/').slice(-3,-1).join('-'))+'-kl-analisis';
const ui={tab:'soalan',sort:'salah',only:false,open:new Set(),murid:'',hide:false};
try{Object.assign(ui,JSON.parse(localStorage.getItem(LSK)||'{}'),{open:new Set()});}catch(e){}
const saveUi=()=>{try{localStorage.setItem(LSK,JSON.stringify({tab:ui.tab,sort:ui.sort,only:ui.only,hide:ui.hide}));}catch(e){}};
let last={meta:null,players:{},Qs:[],room:''},sig='';
const nm=(p,i)=>ui.hide?'Murid '+(i+1):esc(p.name);

/* ---------- kira statistik ---------- */
function compute(players,Qs){
  const P=Object.entries(players||{}).map(([pid,p])=>{let r=[];try{r=p.r?JSON.parse(p.r):[];}catch(e){}return Object.assign({pid},p,{R:Array.isArray(r)?r:[],hasR:!!p.r});})
    .sort((a,b)=>String(a.name).localeCompare(String(b.name),'ms'));
  P.forEach((p,i)=>p.ix=i);
  const S=Qs.map((q,qi)=>{const st={q,qi,ok:[],bad:[],to:[],none:[],times:[]};
    P.forEach(p=>{const d=(p.d||'')[qi],r=p.R[qi];
      if(d==='1')st.ok.push(p);else if(d==='x'){(r&&(r[3]||r[2]&&!complete(q,r[0]))?st.to:st.bad).push(p);}else st.none.push(p);
      if(r&&typeof r[1]==='number'&&(d==='1'||d==='x'))st.times.push(r[1]);});
    st.ans=st.ok.length+st.bad.length+st.to.length;st.pct=st.ans?Math.round(st.ok.length/st.ans*100):null;
    st.wrong=st.bad.length+st.to.length;
    st.avgT=st.times.length?st.times.reduce((a,b)=>a+b,0)/st.times.length:null;
    st.top=topWrong(q,qi,[...st.bad,...st.to]);return st;});
  return {P,S};}
function complete(q,a){if(a==null)return false;
  if(q.t==='pilih')return a.length===keyArr(q).length;
  if(q.t==='isi')return keyArr(q).every((_,i)=>String(a[i]??'').trim()!=='');
  if(q.t==='padan')return q.p.every((_,i)=>a[i]!=null);
  if(q.t==='garis')return q.text?groups(q.text).every((_,i)=>a[i]!=null):a.length>0;return false;}
/* kesilapan paling kerap (teks ringkas) */
function topWrong(q,qi,W){const c=new Map();
  W.forEach(p=>{const r=p.R[qi];if(!r||r[0]==null)return;let k;
    if(q.t==='pilih')k=r[0].filter(i=>!keyArr(q).includes(i)).map(i=>strip(q.o[i])).join(' + ');
    else if(q.t==='isi')k=r[0].map((v,i)=>sama(v,keyArr(q)[i])?null:String(v).trim()||'(kosong)').filter(x=>x!=null).join(' / ');
    else if(q.t==='padan'){const R=rights(q);k=q.p.map(([l,rr],i)=>r[0][i]!=null&&normT(R[r[0][i]])!==normT(rr)?strip(l)+' → '+strip(R[r[0][i]]):null).filter(Boolean).join('; ');}
    else if(q.t==='garis'){if(q.text){const G=groups(q.text);k=r[0].map((x,i)=>x!=null&&!G[i][x].ok?G[i][x].t:null).filter(Boolean).join(' / ');}
      else k=r[0].filter(i=>!q.a.includes(i)).map(i=>strip(q.w[i])).join(', ')||'terlepas jawapan';}
    if(!k)return;c.set(k,(c.get(k)||0)+1);});
  const best=[...c.entries()].sort((a,b)=>b[1]-a[1])[0];return best?{t:best[0],n:best[1]}:null;}

/* ---------- taburan jawapan setiap jenis soalan ---------- */
function bar(n,tot,ok,label,who){const p=tot?Math.round(n/tot*100):0;
  return `<div class="an-row ${ok?'ok':n?'bad':''}"><div class="an-lab">${ok?'<span class="an-tick">✓</span>':''}${label}</div>
    <div class="an-bar"><i style="width:${p}%"></i></div><div class="an-n"><b>${n}</b> <small>(${p}%)</small></div>${who&&who.length&&!ok?`<div class="an-who">${who.join(', ')}</div>`:''}</div>`;}
function dist(st,ctx){const q=st.q,qi=st.qi,W=[...st.ok,...st.bad,...st.to].filter(p=>p.R[qi]&&p.R[qi][0]!=null),tot=W.length;
  if(!tot)return st.ans?'<p class="g-note">Jawapan sebenar tidak tersedia (murid masuk sebelum analisis diaktifkan). Betul/salah tetap dikira.</p>':'';
  const who=f=>W.filter(f).map(p=>nm(p,p.ix));let h='';
  if(q.t==='pilih'){const k=keyArr(q);h=`<h4>Pilihan murid <small>(${tot} jawapan)</small></h4>`+
    q.o.map((o,oi)=>bar(W.filter(p=>p.R[qi][0].includes(oi)).length,tot,k.includes(oi),o,who(p=>p.R[qi][0].includes(oi)))).join('');}
  if(q.t==='isi'){const K=keyArr(q);h=K.map((key,bi)=>{const m=new Map();
      W.forEach(p=>{const v=String(p.R[qi][0][bi]??'').trim(),n=normT(v)||'(kosong)';const e=m.get(n)||{v:v||'(kosong)',n:0,who:[],ok:v!==''&&sama(v,key)};e.n++;e.who.push(nm(p,p.ix));m.set(n,e);});
      const L=[...m.values()].sort((a,b)=>b.ok-a.ok||b.n-a.n);
      return `<h4>${K.length>1?'Petak '+(bi+1)+': ':''}Jawapan yang ditulis murid <small>(jawapan betul: <b>${esc(String(key).split('|')[0])}</b>)</small></h4>`+L.slice(0,10).map(e=>bar(e.n,tot,e.ok,esc(e.v),e.who)).join('')+
        (L.length>10?`<p class="g-note">+ ${L.length-10} jawapan lain</p>`:'');}).join('');}
  if(q.t==='padan'){const R=rights(q);h=`<h4>Ketepatan setiap pasangan <small>(${tot} jawapan)</small></h4>`+q.p.map(([l,r],i)=>{
      const ok=W.filter(p=>p.R[qi][0][i]!=null&&normT(R[p.R[qi][0][i]])===normT(r)).length,m=new Map();
      W.forEach(p=>{const j=p.R[qi][0][i];if(j==null||normT(R[j])===normT(r))return;const e=m.get(j)||{n:0,who:[]};e.n++;e.who.push(nm(p,p.ix));m.set(j,e);});
      const wr=[...m.entries()].sort((a,b)=>b[1].n-a[1].n);
      return `<div class="an-pair"><div class="an-pl">${l} → <b>${r}</b></div>${bar(ok,tot,true,'Dipadankan dengan betul')}`+
        wr.map(([j,e])=>bar(e.n,tot,false,'Salah padan → '+R[j],e.who)).join('')+'</div>';}).join('');}
  if(q.t==='garis'){if(q.text){h=groups(q.text).map((g,gi)=>`<h4>Kurungan ${gi+1} <small>(${tot} jawapan)</small></h4>`+
        g.map((o,k)=>bar(W.filter(p=>p.R[qi][0][gi]===k).length,tot,o.ok,o.t,who(p=>p.R[qi][0][gi]===k))).join('')).join('');}
    else h=`<h4>Perkataan yang digariskan <small>(${tot} jawapan)</small></h4>`+q.w.map((w,i)=>bar(W.filter(p=>p.R[qi][0].includes(i)).length,tot,q.a.includes(i),w,who(p=>p.R[qi][0].includes(i)))).join('')+
        `<p class="g-note">Hijau = perlu digariskan. Murid yang tidak menggariskan semua jawapan betul juga dikira salah.</p>`;}
  return h;}

/* ---------- tab Soalan ---------- */
function soalanTab(C){
  let L=C.S.slice();if(ui.only)L=L.filter(s=>s.pct!=null&&s.pct<50);
  if(ui.sort==='salah')L.sort((a,b)=>(a.pct??101)-(b.pct??101)||b.wrong-a.wrong||a.qi-b.qi);
  if(!L.length)return `<p class="g-note">${ui.only?'Tiada soalan di bawah 50% betul. 👍':'Belum ada jawapan.'}</p>`;
  return L.map((st,rank)=>{const q=st.q,qi=st.qi,open=ui.open.has(qi);
    const list=(arr,cls,lab,ans)=>arr.length?`<div class="an-names ${cls}"><b>${lab} (${arr.length})</b> ${arr.map(p=>`<span>${nm(p,p.ix)}${ans&&p.R[qi]?`<small> · ${cut(strip(ansText(q,p.R[qi][0])),40)}</small>`:''}</span>`).join('')}</div>`:'';
    return `<details class="an-q ${pctCls(st.pct)}" data-qi="${qi}"${open?' open':''}><summary>
      <span class="an-rank">${ui.sort==='salah'?'#'+(rank+1):''}</span><span class="an-sn">S${qi+1}</span>
      <span class="an-txt"><span class="an-meta">${esc(q.s)} · ${TYPE[q.t]||q.t}</span>${esc(cut(strip(q.q),110))}${st.top?`<span class="an-mis">⚠ Kesilapan paling kerap: <b>${esc(cut(st.top.t,70))}</b> (${st.top.n} murid)</span>`:''}</span>
      <span class="an-pct"><span class="an-big">${st.pct==null?'–':st.pct+'%'}</span><span class="an-bar"><i style="width:${st.pct||0}%"></i></span>
        <span class="an-cnt">✓ ${st.ok.length} · ✗ ${st.bad.length}${st.to.length?' · ⏰ '+st.to.length:''}${st.none.length?' · – '+st.none.length:''}</span></span>
      <span class="an-t" title="Purata masa menjawab">⏱ ${fmtS(st.avgT)}</span></summary>
      <div class="an-body">
        <div class="an-cols"><div class="an-qfull"><div class="kl-text">${q.q}</div>${q.v?`<div class="kl-vis">${q.v}</div>`:''}</div>
          <div><div class="kl-res ok"><b>Jawapan betul:</b><div>${keyText(q)}</div>${q.ex?`<div class="kl-ex">${q.ex}</div>`:''}</div>
          ${st.pct!=null&&st.pct<50?`<p class="an-tip">💡 Kurang separuh kelas menjawab dengan betul: wajar diterangkan semula di dalam kelas.</p>`:''}</div></div>
        ${dist(st)}
        <h4>Senarai murid</h4>${list(st.bad,'bad','✗ Salah',true)}${list(st.to,'to','⏰ Masa tamat',true)}${list(st.ok,'ok','✓ Betul')}${list(st.none,'none','– Belum menjawab')}
      </div></details>`;}).join('');}

/* ---------- tab Subtopik ---------- */
function subTab(C,meta){const D=(window.__KL||{})[meta.unit],lab=s=>((D&&D.SUBS.find(x=>x[0]===s))||[s,s])[1];
  const m=new Map();C.S.forEach(st=>{const e=m.get(st.q.s)||{s:st.q.s,ok:0,ans:0,qs:[]};e.ok+=st.ok.length;e.ans+=st.ans;e.qs.push(st);m.set(st.q.s,e);});
  const L=[...m.values()].map(e=>Object.assign(e,{pct:e.ans?Math.round(e.ok/e.ans*100):null})).sort((a,b)=>(a.pct??101)-(b.pct??101));
  return `<table class="g-table an-sub"><thead><tr><th>Subtopik</th><th>Soalan</th><th>% betul</th><th>Soalan paling lemah</th><th>Murid lemah (&lt;50% dalam subtopik ini)</th></tr></thead><tbody>`+
    L.map(e=>{const w=e.qs.filter(s=>s.pct!=null).sort((a,b)=>a.pct-b.pct)[0];
      const weak=C.P.filter(p=>{let ok=0,a=0;e.qs.forEach(s=>{const d=(p.d||'')[s.qi];if(d==='1'){ok++;a++;}else if(d==='x')a++;});return a&&ok/a<.5;});
      return `<tr class="${pctCls(e.pct)}"><td>${lab(e.s).startsWith(e.s)?esc(lab(e.s)):`<b>${esc(e.s)}</b> ${esc(lab(e.s))}`}</td><td>${e.qs.length}</td>
        <td><span class="an-bar sm"><i style="width:${e.pct||0}%"></i></span> <b>${e.pct==null?'–':e.pct+'%'}</b></td>
        <td>${w?`<button class="tbtn" data-go="${w.qi}">S${w.qi+1} · ${w.pct}%</button>`:'–'}</td>
        <td class="an-wrap">${weak.length?weak.map(p=>nm(p,p.ix)).join(', '):'–'}</td></tr>`;}).join('')+'</tbody></table>';}

/* ---------- tab Murid ---------- */
function muridTab(C,Qs){
  if(!C.P.length)return '<p class="g-note">Belum ada murid.</p>';
  if(!C.P.some(p=>p.pid===ui.murid))ui.murid=C.P[0].pid;
  const p=C.P.find(x=>x.pid===ui.murid),N=Qs.length;
  const ok=[...(p.d||'')].filter(c=>c==='1').length,ans=[...(p.d||'')].filter(c=>c==='1'||c==='x').length;
  const subs=new Map();Qs.forEach((q,qi)=>{const d=(p.d||'')[qi],e=subs.get(q.s)||{ok:0,a:0};if(d==='1'){e.ok++;e.a++;}else if(d==='x')e.a++;subs.set(q.s,e);});
  const weak=[...subs.entries()].filter(([,e])=>e.a&&e.ok/e.a<.5).map(([s])=>s);
  const help=C.P.filter(x=>{const a=[...(x.d||'')].filter(c=>c!=='0').length;return a>=3&&[...(x.d||'')].filter(c=>c==='1').length/a<.5;});
  return `<div class="an-mhead"><label>Murid <select id="anMurid">${C.P.map(x=>`<option value="${esc(x.pid)}"${x.pid===p.pid?' selected':''}>${nm(x,x.ix)}</option>`).join('')}</select></label>
      <span class="an-chip"><b>${ok}</b> / ${N} betul${ans?` (${Math.round(ok/ans*100)}% daripada ${ans} dijawab)`:''}</span>
      <span class="an-chip">⏱ ${fmtS((p.ms||0)/1000)}</span>
      ${weak.length?`<span class="an-chip bad">Subtopik lemah: ${weak.map(esc).join(', ')}</span>`:ans?'<span class="an-chip ok">Tiada subtopik lemah</span>':''}</div>
    ${help.length?`<p class="an-tip">🆘 Murid yang mungkin perlukan bantuan (&lt;50% betul): ${help.map(x=>`<button class="tbtn" data-murid="${esc(x.pid)}">${nm(x,x.ix)}</button>`).join(' ')}</p>`:''}
    ${p.hasR?'':'<p class="g-note">Murid ini masuk sebelum analisis diaktifkan: hanya betul/salah dipaparkan.</p>'}
    <table class="g-table an-mt"><thead><tr><th>#</th><th>Soalan</th><th>Keputusan</th><th>Jawapan murid</th><th>Jawapan betul</th><th>Masa</th></tr></thead><tbody>`+
    Qs.map((q,qi)=>{const d=(p.d||'')[qi],r=p.R[qi],res=d==='1'?'<span class="g-st fin">✓ Betul</span>':d==='x'?(r&&r[3]===2?'<span class="g-st bad">⛔ Disekat (keluar tab)</span>':r&&r[3]?'<span class="g-st bad">🚫 Dibatalkan (keluar tab)</span>':r&&r[2]?'<span class="g-st bad">⏰ Masa tamat</span>':'<span class="g-st bad">✗ Salah</span>'):'<span class="g-st off">Belum</span>';
      return `<tr class="${d==='1'?'ok':d==='x'?'bad':''}"><td>${qi+1}</td><td class="an-wrap"><small class="an-meta">${esc(q.s)}</small> ${esc(cut(strip(q.q),90))}</td><td>${res}</td>
        <td class="an-wrap">${r?ansText(q,r[0]):d==='x'||d==='1'?'<i class="an-none">–</i>':''}</td><td class="an-wrap">${d==='1'?'':keyText(q)}</td><td>${r?fmtS(r[1]):''}</td></tr>`;}).join('')+'</tbody></table>';}

/* ---------- lukis ---------- */
function ensure(){let box=$('gAna');if(box)return box;const mon=$('gMon');if(!mon)return null;
  box=document.createElement('section');box.className='g-card g-ana';box.id='gAna';box.hidden=true;mon.after(box);
  box.addEventListener('click',onClick);box.addEventListener('change',onChange);
  box.addEventListener('toggle',e=>{const d=e.target.closest&&e.target.closest('details[data-qi]');if(d){d.open?ui.open.add(+d.dataset.qi):ui.open.delete(+d.dataset.qi);}},true);
  /* klik nama murid dalam jadual pantau → buka tab Murid */
  const t=$('gTable');if(t)t.addEventListener('click',e=>{const td=e.target.closest('td.nm[data-pid]');if(!td)return;ui.tab='murid';ui.murid=td.dataset.pid;saveUi();render(true);box.scrollIntoView({behavior:'smooth',block:'start'});});
  return box;}
function render(force){const box=ensure();if(!box)return;const {meta,players,Qs}=last;
  box.hidden=!meta;if(!meta)return;
  const s=JSON.stringify([players,ui.tab,ui.sort,ui.only,ui.murid,ui.hide,Qs.length,meta.unit]);if(!force&&s===sig)return;sig=s;
  const C=compute(players,Qs),answered=C.S.filter(s=>s.pct!=null);
  const tot=C.S.reduce((a,s)=>a+s.ans,0),okAll=C.S.reduce((a,s)=>a+s.ok.length,0);
  const hard=answered.slice().sort((a,b)=>a.pct-b.pct)[0],times=C.S.filter(s=>s.avgT!=null);
  const y=scrollY;
  box.innerHTML=`<div class="an-head"><h2>3. Analisis jawapan</h2><span style="flex:1"></span>
      <label class="an-hide"><input type="checkbox" id="anHide"${ui.hide?' checked':''}> Sembunyikan nama (projektor)</label>
      <button class="btn" id="anCsv">⬇ CSV analisis</button></div>
    <div class="g-stats">
      <div class="g-stat"><b>${tot?Math.round(okAll/tot*100)+'%':'–'}</b><span>jawapan betul (semua soalan)</span></div>
      <div class="g-stat"><b>${hard?'S'+(hard.qi+1)+' · '+hard.pct+'%':'–'}</b><span>soalan paling sukar</span></div>
      <div class="g-stat"><b>${answered.filter(s=>s.pct<50).length} / ${Qs.length}</b><span>soalan &lt;50% betul</span></div>
      <div class="g-stat"><b>${times.length?fmtS(times.reduce((a,s)=>a+s.avgT,0)/times.length):'–'}</b><span>purata masa setiap soalan</span></div>
    </div>
    <div class="an-tabs" role="tablist">${[['soalan','📋 Soalan'],['subtopik','📚 Subtopik'],['murid','👤 Murid']].map(([k,l])=>`<button class="an-pill${ui.tab===k?' on':''}" data-tab="${k}" role="tab" aria-selected="${ui.tab===k}">${l}</button>`).join('')}
      ${ui.tab==='soalan'?`<span style="flex:1"></span><button class="an-pill${ui.sort==='salah'?' on':''}" data-sort="salah">Paling banyak salah dahulu</button><button class="an-pill${ui.sort==='no'?' on':''}" data-sort="no">Ikut nombor soalan</button>
        <button class="an-pill${ui.only?' on':''}" data-only="1">Hanya &lt;50% betul</button>`:''}</div>
    <div class="an-pane">${ui.tab==='soalan'?soalanTab(C):ui.tab==='subtopik'?subTab(C,meta):muridTab(C,Qs)}</div>
    ${ui.tab==='soalan'?'<p class="g-note">Tekan soalan untuk melihat taburan jawapan, kesilapan murid dan nama murid. ✓ betul · ✗ salah · ⏰ masa tamat tanpa jawapan lengkap · – belum menjawab. Peratus dikira daripada murid yang sudah menjawab.</p>':''}`;
  if(Math.abs(scrollY-y)>2)scrollTo(0,y);}
function onClick(e){const b=e.target.closest('button');if(!b)return;
  if(b.dataset.tab){ui.tab=b.dataset.tab;}else if(b.dataset.sort){ui.sort=b.dataset.sort;}else if(b.dataset.only){ui.only=!ui.only;}
  else if(b.dataset.go!=null){ui.tab='soalan';ui.open.add(+b.dataset.go);ui.only=false;saveUi();render(true);const d=document.querySelector(`#gAna details[data-qi="${b.dataset.go}"]`);if(d)d.scrollIntoView({behavior:'smooth',block:'center'});return;}
  else if(b.dataset.murid){ui.murid=b.dataset.murid;}else if(b.id==='anCsv'){csv();return;}else return;
  saveUi();render(true);}
function onChange(e){if(e.target.id==='anMurid'){ui.murid=e.target.value;render(true);}if(e.target.id==='anHide'){ui.hide=e.target.checked;saveUi();render(true);}}
function csv(){const {meta,players,Qs,room}=last;if(!meta)return;const C=compute(players,Qs),q=v=>'"'+String(v??'').replace(/"/g,'""')+'"';
  const head=['Soalan','Subtopik','Jenis','Teks soalan','% betul','Betul','Salah','Masa tamat','Belum menjawab','Purata masa (saat)','Kesilapan paling kerap','Bil. murid (kesilapan itu)','Jawapan betul','Murid salah'];
  const rows=C.S.map(st=>['S'+(st.qi+1),st.q.s,TYPE[st.q.t]||st.q.t,strip(st.q.q),st.pct==null?'':st.pct+'%',st.ok.length,st.bad.length,st.to.length,st.none.length,
    st.avgT==null?'':Math.round(st.avgT),st.top?st.top.t:'',st.top?st.top.n:'',strip(keyText(st.q)),[...st.bad,...st.to].map(p=>p.name).join('; ')]);
  const out='﻿'+[head].concat(rows).map(r=>r.map(q).join(',')).join('\r\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([out],{type:'text/csv'}));
  a.download=`analisis-kuizlah-${room}-${(SJ.lab||'unit').toLowerCase()}${meta.unit}-${new Date().toISOString().slice(0,10)}.csv`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);}

window.KLAnalisis={draw(meta,players,Qs,room){if(room!==last.room){ui.open.clear();ui.murid='';}last={meta,players:players||{},Qs:Qs||[],room};render();},compute};
})();
