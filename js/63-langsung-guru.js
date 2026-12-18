/* ================= KUIZLAH: HALAMAN GURU =================
   Cipta bilik → rooms/{kod}/meta {owner, unit, sub, title, n, state:'open'|'ended', created,
                                   pace:'murid'|'guru', tmr (saat setiap soalan, 0 = tiada), q (soalan semasa, rentak guru; -1 = belum mula), qAt, rev}
   Pantau rooms/{kod}/players secara langsung; Hentikan / Buka semula / Padam bilik / Keluarkan murid / CSV.
   Rentak guru: panel #gLead memaparkan soalan semasa, kira detik, bilangan murid yang sudah menjawab, dan butang Mula / Tunjuk jawapan / Seterusnya. */
(function(){
const $=id=>document.getElementById(id);
const TITLES={1:'Nombor hingga 10 000',2:'Tambah, Tolak, Darab dan Bahagi',3:'Pecahan, Perpuluhan dan Peratus',4:'Wang',5:'Masa dan Waktu',
  6:'Panjang, Jisim dan Isi Padu Cecair',7:'Bentuk',8:'Kedudukan',9:'Data'};
const LSR='mt3-langsung-guru-bilik',LSA='mt3-langsung-guru-auto';
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* soalan Kuizlah (baharu, bukan latihan drag & drop): js/71–79-kuiz-langsung-unitN.js → window.__KL */
const DATA=window.__KL||{};
const units=Object.keys(DATA).map(Number).filter(u=>DATA[u]&&DATA[u].Q&&DATA[u].Q.length).sort((a,b)=>a-b);
let room=null,meta=null,players={},unsub=[],sortBy='skor';

/* ---------- pilih unit / soalan ---------- */
const uSel=$('gUnit'),sSel=$('gSub');
uSel.innerHTML=units.map(u=>`<option value="${u}">Unit ${u}: ${TITLES[u]||''}</option>`).join('');
function fillSub(){const D=DATA[+uSel.value];if(!D)return;const c=s=>D.Q.filter(q=>s==='all'||q.s===s).length;
  sSel.innerHTML=`<option value="all">Semua soalan (${D.Q.length})</option>`+D.SUBS.map(([v,l])=>c(v)?`<option value="${v}">${esc(l)} (${c(v)})</option>`:'').join('')+
    (c('UASA')?`<option value="UASA">Gaya UASA (${c('UASA')})</option>`:'');}
function prevLink(){$('gPrev').href=new URL(window.__MURID_REL||'index.html',location.href).href+'?pratonton='+uSel.value+'&sub='+encodeURIComponent(sSel.value)+'&masa='+$('gTmr').value;}
const LSP='mt3-langsung-guru-rentak';
try{const p=JSON.parse(localStorage.getItem(LSP)||'{}');if(p.pace)$('gPace').value=p.pace;if(p.tmr!=null)$('gTmr').value=String(p.tmr);}catch(e){}
$('gPace').onchange=$('gTmr').onchange=()=>{localStorage.setItem(LSP,JSON.stringify({pace:$('gPace').value,tmr:+$('gTmr').value}));prevLink();};
uSel.onchange=()=>{fillSub();prevLink();};sSel.onchange=prevLink;fillSub();prevLink();
const fmtT=s=>s>=60?Math.floor(s/60)+' minit'+(s%60?' '+s%60+' saat':''):s+' saat';
const paceLabel=m=>(m.pace==='guru'?'Rentak guru':'Rentak murid')+' · '+((m.tmr??60)?'⏱ '+fmtT(m.tmr??60)+' setiap soalan':'tiada had masa');
const subLabel=(u,s)=>s==='all'?'Semua soalan':s==='UASA'?'Gaya UASA':((DATA[u]&&DATA[u].SUBS.find(x=>x[0]===s))||[s,s])[1];

/* ---------- senarai bilik terdahulu ---------- */
const rooms=()=>{try{return JSON.parse(localStorage.getItem(LSR)||'[]');}catch(e){return [];}};
function saveRooms(l){localStorage.setItem(LSR,JSON.stringify(l.slice(0,12)));}
function drawRooms(){const l=rooms();$('gRoomsBox').hidden=!l.length;
  $('gRooms').innerHTML=l.map(r=>`<button class="tbtn" data-k="${r.code}">Bilik ${r.code} · Unit ${r.unit} · ${esc(subLabel(r.unit,r.sub))} · ${new Date(r.created).toLocaleDateString('ms-MY')}</button>`).join('');}
$('gRooms').onclick=e=>{const b=e.target.closest('[data-k]');if(b)location.hash='bilik='+b.dataset.k;};

/* ---------- pautan murid ---------- */
function muridUrl(code){
  let base=window.__LIVE_URL||'';
  if(!base){base=new URL(window.__MURID_REL||'index.html',location.href).href;if(/^https?:/.test(base))base=base.replace(/index\.html$/,'');}
  return base+(base.includes('?')?'&':'?')+'k='+code;}

/* ---------- mula sesi ---------- */
$('gStart').onclick=async()=>{
  const b=$('gStart');b.disabled=true;b.textContent='Mencipta bilik…';
  try{await LIVE.ready();const u=+uSel.value,sub=sSel.value,D=DATA[u];
    let code;for(let i=0;i<8;i++){const c=String(10000+Math.floor(Math.random()*90000));if(!(await LIVE.get('rooms/'+c+'/meta'))){code=c;break;}}
    if(!code)throw new Error('Tidak dapat mencipta kod bilik. Cuba lagi.');
    const n=D.Q.filter(q=>sub==='all'||q.s===sub).length;
    const pace=$('gPace').value==='guru'?'guru':'murid',tmr=+$('gTmr').value||0;
    await LIVE.set('rooms/'+code+'/meta',{owner:LIVE.uid,unit:u,sub,title:'Unit '+u+': '+TITLES[u],n,state:'open',created:LIVE.ts(),pace,tmr,q:-1,qAt:0,rev:false});
    saveRooms([{code,unit:u,sub,created:Date.now()}].concat(rooms().filter(r=>r.code!==code)));
    location.hash='bilik='+code;
  }catch(e){alert('Gagal mencipta sesi: '+(e.message||e));}
  b.disabled=false;b.textContent='▶ Mula sesi';
};
$('gNew').onclick=()=>{location.hash='';};

/* ---------- pantau bilik ---------- */
function open(code){
  unsub.forEach(f=>{try{f();}catch(e){}});unsub=[];room=code;meta=null;players={};
  $('gSetup').hidden=!!code;$('gLive').hidden=$('gMon').hidden=!code;$('gLead').hidden=true;leadKey='';$('gNew').hidden=!code;$('gProj').hidden=true;
  if(!code){drawRooms();return;}
  $('gCode').textContent=code;const url=muridUrl(code);$('gLink').textContent=url;
  document.querySelectorAll('.g-warn.lnk').forEach(e=>e.remove());
  if(/^file:/.test(url)&&LIVE.mode==='firebase')$('gTitle').insertAdjacentHTML('afterend','<p class="g-warn lnk">Pautan murid ini ialah fail pada komputer anda: telefon murid tidak dapat membukanya. Buka halaman guru daripada laman web (Netlify), atau isi <b>__LIVE_URL</b> dalam js/firebase-config.js.</p>');
  try{$('gQr').innerHTML=KodQR.svg(url);}catch(e){$('gQr').textContent='QR gagal: '+e.message;}
  $('gTable').innerHTML='<tr><td class="g-empty">Menunggu murid masuk…</td></tr>';
  LIVE.ready().then(()=>{
    unsub.push(LIVE.on('rooms/'+code+'/meta',m=>{
      if(!m){alert('Bilik '+code+' tidak wujud lagi.');saveRooms(rooms().filter(r=>r.code!==code));location.hash='';return;}
      meta=m;const mine=m.owner===LIVE.uid;
      $('gTitle').textContent=m.title+' · '+subLabel(m.unit,m.sub)+' · '+m.n+' soalan · '+paceLabel(m)+(mine?'':' (bilik ini dicipta pada peranti lain: hanya boleh dipantau)');
      const ended=m.state==='ended';$('gState').textContent=ended?'Ditamatkan':'Dibuka';$('gState').className='g-state '+(ended?'ended':'open');
      $('gLead').hidden=m.pace!=='guru';
      $('gStop').hidden=ended||!mine;$('gReopen').hidden=!ended||!mine;$('gDel').hidden=!mine;draw();}));
    unsub.push(LIVE.on('rooms/'+code+'/players',p=>{players=p||{};draw();}));
  });
}
function list(){return Object.entries(players).map(([pid,p])=>Object.assign({pid},p));}
const rel=t=>{if(typeof t!=='number')return '';const s=Math.max(0,(Date.now()-t)/1000);return s<60?'baru tadi':s<3600?Math.floor(s/60)+' min lalu':Math.floor(s/3600)+' jam lalu';};
function draw(){
  if(!meta)return;lead();if(window.KLAnalisis)KLAnalisis.draw(meta,players,roomQ(),room);const L=list(),N=meta.n||0;
  $('gTop5').hidden=!L.length||!!$('ldTop5');if(L.length)$('gTop5').innerHTML=top5Html();
  const fin=L.filter(p=>p.fin).length,on=L.filter(p=>p.on!==false).length;
  $('sJoin').textContent=L.length;$('sOn').textContent=on;$('sFin').textContent=fin+(L.length?' / '+L.length:'');
  $('sAvg').textContent=L.length&&N?Math.round(L.reduce((a,p)=>a+(p.n||0),0)/L.length/N*100)+'%':'–';
  const all=L.length>0&&fin===L.length&&meta.state!=='ended';$('gAll').hidden=!all;
  if(all&&$('gAuto').checked&&meta.owner===LIVE.uid)setState('ended');
  const pj=$('gProj');if(!pj.hidden){const c=pj.querySelector('.pj-n');if(c)c.textContent=L.length+' murid telah masuk';}
  if(!L.length){$('gTable').innerHTML='<tr><td class="g-empty">Menunggu murid masuk… Paparkan kod QR kepada kelas.</td></tr>';return;}
  const S={skor:(a,b)=>(b.n||0)-(a.n||0)||(a.ms||0)-(b.ms||0)||(b.a||0)-(a.a||0)||String(a.name).localeCompare(b.name),
           nama:(a,b)=>String(a.name).localeCompare(b.name,'ms'),masa:(a,b)=>(a.joined||0)-(b.joined||0)};
  L.sort(S[sortBy]);
  const pct=[];for(let i=0;i<N;i++)pct.push(Math.round(L.filter(p=>(p.d||'')[i]==='1').length/L.length*100));
  const arrow=k=>sortBy===k?' ▾':'';
  $('gTable').innerHTML=`<thead><tr><th>#</th><th class="sort" data-s="nama">Nama${arrow('nama')}</th><th class="sort" data-s="skor">Betul${arrow('skor')}</th><th>Dijawab</th><th>Status</th><th>Soalan 1–${N}</th><th class="sort" data-s="masa">Aktiviti${arrow('masa')}</th><th></th></tr></thead><tbody>`+
    L.map((p,i)=>{const n=p.n||0,d=(p.d||'').padEnd(N,'0');
      const st=p.fin?'<span class="g-st fin">Selesai ✓</span>':p.on===false?'<span class="g-st off">Terputus</span>':`<span class="g-st go">Menjawab S${p.cur||1}</span>`;
      return `<tr class="${p.on===false&&!p.fin?'off':''}"><td>${i+1}</td><td class="nm" data-pid="${esc(p.pid)}" title="Lihat jawapan ${esc(p.name)}">${esc(p.name)}</td>
        <td><span class="g-bar"><i style="width:${N?n/N*100:0}%"></i></span><b>${n}</b> / ${N}</td><td>${p.a||0}</td><td>${st}</td>
        <td><span class="g-heat">${[...d.slice(0,N)].map((c,k)=>`<i class="${c==='1'?'k1':c==='x'?'kx':''}${!p.fin&&p.cur===k+1?' cur':''}" title="Soalan ${k+1}"></i>`).join('')}</span></td>
        <td>${rel(p.t)}</td><td>${meta.owner===LIVE.uid?`<button class="g-x" data-kick="${esc(p.pid)}" title="Keluarkan ${esc(p.name)}">✕</button>`:''}</td></tr>`;}).join('')+
    `</tbody><tfoot><tr class="g-pct"><td></td><td colspan="4">% murid betul bagi setiap soalan</td><td><span class="g-heat">${pct.map((v,k)=>`<i title="Soalan ${k+1}: ${v}%">${v}</i>`).join('')}</span></td><td colspan="2"></td></tr></tfoot>`;
}
$('gTable').onclick=e=>{const s=e.target.closest('[data-s]');if(s){sortBy=s.dataset.s;draw();return;}
  const k=e.target.closest('[data-kick]');if(k){const p=players[k.dataset.kick];if(p&&confirm('Keluarkan '+p.name+' daripada bilik ini? Kemajuannya akan dipadam.'))LIVE.remove('rooms/'+room+'/players/'+k.dataset.kick);}};
setInterval(()=>{if(room)draw();},20000);

/* ---------- 5 terbaik: paling banyak betul; jika sama, jumlah masa menjawab paling singkat ---------- */
const fmtMs=ms=>{const s=Math.round((ms||0)/1000);return s>=60?Math.floor(s/60)+" min "+(s%60)+" s":s+" s";};
function top5(){return list().sort((a,b)=>(b.n||0)-(a.n||0)||(a.ms||0)-(b.ms||0)||String(a.name).localeCompare(b.name,"ms"));}
function top5Html(){const T=top5(),N=meta.n||0,M=["🥇","🥈","🥉"];
  const row=(p,i)=>`<li class="r${i<3?i+1:"x"}"><span class="t5-m">${M[i]||i+1}</span><span class="t5-n">${esc(p.name)}</span><span class="t5-s"><b>${p.n||0}</b> / ${N} betul</span><span class="t5-t">⏱ ${fmtMs(p.ms)}</span></li>`;
  return `<div class="t5"><h3>🏆 Kedudukan Murid <small>(${T.length} murid)</small></h3>`+(T.length?`<ol class="t5-top">${T.slice(0,3).map(row).join("")}</ol>`+(T.length>3?`<ol class="t5-rest">${T.slice(3).map((p,i)=>row(p,i+3)).join("")}</ol>`:""):`<p class="g-note">Belum ada murid.</p>`)+`</div>`;}

/* ---------- rentak guru: panel soalan semasa ---------- */
let leadKey='';
const roomQ=()=>{const D=meta&&DATA[meta.unit];return D?D.Q.filter(q=>meta.sub==='all'||q.s===meta.sub):[];};
const keyArr=q=>Array.isArray(q.a)?q.a:[q.a];
const hash=s=>{let h=7;for(const c of String(s))h=(h*31+c.charCodeAt(0))>>>0;return h;};
const mix=(arr,seed)=>arr.map((v,i)=>[hash(seed+'|'+i+'|'+v),v]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);   /* susunan tetap, tidak mendedahkan jawapan */
function qView(q,qi,rev){let b='';
  if(q.t==='pilih'){const k=keyArr(q).map(i=>q.o[i]);b=`<ul class="ld-opts">${mix(q.o,qi).map(o=>`<li${rev&&k.includes(o)?' class="ok"':''}>${o}</li>`).join('')}</ul>`;}
  if(q.t==='isi')b=`<div class="ld-ayat">${q.text?q.text.replace(/\{\d+\}/g,'<span class="ld-blank">?</span>'):(q.pre||'')+' <span class="ld-blank">?</span> '+(q.suf||'')}</div>`;
  if(q.t==='padan'){const R=mix(q.p.map(p=>p[1]).concat(q.x||[]),qi);b=`<div class="ld-padan"><ul>${q.p.map(p=>`<li>${p[0]}</li>`).join('')}</ul><ul>${R.map(r=>`<li>${r}</li>`).join('')}</ul></div>`;}
  if(q.t==='garis')b=`<div class="ld-ayat">${q.text?q.text.replace(/\{([^}]+)\}/g,(_,g)=>'( '+g.split('|').map(s=>s.replace(/^\*/,'')).join(' / ')+' )'):q.w.join(' · ')}</div>`;
  return `<div class="kl-text">${q.q}</div>${q.v?`<div class="kl-vis">${q.v}</div>`:''}${b}`;}
function ansView(q){
  if(q.t==='pilih')return keyArr(q).map(i=>q.o[i]).join(' ; ');
  if(q.t==='isi'){const k=keyArr(q).map(x=>String(x).split('|')[0]);let i=0;return q.text?q.text.replace(/\{\d+\}/g,()=>`<b>${esc(k[i++])}</b>`):`${esc(q.pre||'')} <b>${esc(k[0])}</b> ${esc(q.suf||'')}`;}
  if(q.t==='padan')return q.p.map(([l,r])=>`${l} → <b>${r}</b>`).join('<br>');
  if(q.t==='garis')return q.text?q.text.replace(/\{([^}]+)\}/g,(_,g)=>`<u><b>${g.split('|').find(s=>s.startsWith('*')).slice(1)}</b></u>`):q.a.map(i=>`<u><b>${q.w[i]}</b></u>`).join(', ');
  return '';}
const leadQ=()=>typeof meta.q==='number'?meta.q:-1;
const leadLeft=()=>{const t=meta.tmr??60;if(!t||!meta.qAt)return null;return Math.max(0,meta.qAt+t*1000-LIVE.now());};
const leadRev=()=>!!meta.rev||leadLeft()===0;
function lead(){
  const box=$('gLead');if(!meta||meta.pace!=='guru'||box.hidden)return;
  const Qs=roomQ(),N=Qs.length,qi=leadQ(),ended=meta.state==='ended',rev=qi>=0&&leadRev(),mine=meta.owner===LIVE.uid;
  const key=[qi,rev,ended,N,mine].join('|');
  if(key!==leadKey){leadKey=key;
    let btn='';
    if(mine&&!ended){if(qi<0)btn=`<button class="btn primary" data-l="go">▶ Mula soalan 1</button>`;
      else if(!rev)btn=`<button class="btn" data-l="rev">⏭ Tamatkan masa &amp; tunjuk jawapan</button>`;
      else btn=qi<N-1?`<button class="btn primary" data-l="next">Soalan ${qi+2} ▶</button>`:`<button class="btn stop" data-l="end">🏁 Tamat kuiz</button>`;}
    const q=Qs[qi];
    box.innerHTML=`<div class="ld-head"><h2>${ended?'Kuiz tamat':qi<0?'Rentak guru: sedia untuk bermula':`Soalan ${qi+1} <small>/ ${N}</small>`}</h2>
        <span class="ld-tmr" id="ldTmr"></span><span class="ld-cnt" id="ldCnt"></span>
        <span style="flex:1"></span>${btn}<button class="tbtn" data-l="big" title="Paparan besar untuk projektor">${box.classList.contains('big')?'✕ Kecilkan':'⛶ Besarkan'}</button></div>
      ${qi<0?`<p class="g-note">Tunggu murid masuk, kemudian tekan <b>▶ Mula soalan 1</b>. Semua murid akan melihat soalan yang sama${(meta.tmr??60)?' dan mempunyai '+fmtT(meta.tmr??60)+' untuk menjawab':''}.</p>`:
        q?`<div class="ld-q">${qView(q,qi,rev)}</div>${rev?`<div class="kl-res ok ld-ans"><b>Jawapan betul:</b><div>${ansView(q)}</div>${q.ex?`<div class="kl-ex">${q.ex}</div>`:''}</div>`:''}`:''}${(rev||ended)&&qi>=0?'<div class="ld-top5" id="ldTop5"></div>':''}`;}
  const lt=$('ldTop5');$('gTop5').hidden=!!lt||!list().length;if(lt){const h=top5Html();if(lt.dataset.h!==h){lt.dataset.h=h;lt.innerHTML=h;}}
  const L=list(),c=$('ldCnt'),t=$('ldTmr');
  if(c&&qi>=0){const ans=L.filter(p=>{const d=(p.d||'')[qi];return d==='1'||d==='x';}).length,ok=L.filter(p=>(p.d||'')[qi]==='1').length;
    c.innerHTML=`✍ <b>${ans}</b> / ${L.length} murid menjawab`+(rev&&ans?` · ✓ <b>${ok}</b> betul (${Math.round(ok/ans*100)}%)`:'');}
  if(t){const left=qi>=0&&!ended&&!meta.rev?leadLeft():null;t.hidden=left==null;if(left!=null){const s=Math.ceil(left/1000);t.textContent='⏱ '+Math.floor(s/60)+':'+String(s%60).padStart(2,'0');t.classList.toggle('low',s<=10);}}
}
$('gLead').onclick=e=>{const b=e.target.closest('[data-l]');if(!b||!room)return;const a=b.dataset.l,M='rooms/'+room+'/meta',qi=leadQ();
  if(a==='big'){$('gLead').classList.toggle('big');b.textContent=$('gLead').classList.contains('big')?'✕ Kecilkan':'⛶ Besarkan';return;}
  if(a==='go')LIVE.update(M,{q:0,qAt:LIVE.ts(),rev:false});
  if(a==='rev')LIVE.update(M,{rev:true});
  if(a==='next')LIVE.update(M,{q:qi+1,qAt:LIVE.ts(),rev:false});
  if(a==='end'&&confirm('Tamatkan kuiz sekarang? Markah akan dipaparkan kepada murid.'))setState('ended');};
setInterval(()=>{if(room&&meta&&meta.pace==='guru')lead();},250);

/* ---------- kawalan ---------- */
function setState(s){if(!room)return;LIVE.update('rooms/'+room+'/meta',{state:s,[s==='ended'?'ended':'reopened']:LIVE.ts()});}
const stop=()=>{const L=list(),left=L.filter(p=>!p.fin).length;
  if(confirm(left?`${left} murid belum selesai. Hentikan kuiz sekarang? Kuiz murid akan dikunci dan markah dipaparkan.`:'Hentikan kuiz sekarang?'))setState('ended');};
$('gStop').onclick=stop;$('gStop2').onclick=stop;
$('gReopen').onclick=()=>setState('open');
$('gDel').onclick=()=>{if(!confirm('Padam bilik '+room+' dan semua keputusan murid? Muat turun CSV dahulu jika perlu.'))return;
  const c=room;saveRooms(rooms().filter(r=>r.code!==c));unsub.forEach(f=>{try{f();}catch(e){}});unsub=[];room=null;LIVE.remove('rooms/'+c).then(()=>{location.hash='';});};
$('gCopy').onclick=()=>{const t=$('gLink').textContent;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>{$('gCopy').textContent='Disalin ✓';setTimeout(()=>$('gCopy').textContent='Salin pautan',1500);},()=>prompt('Salin pautan ini:',t));};
$('gAuto').checked=localStorage.getItem(LSA)==='1';$('gAuto').onchange=()=>{localStorage.setItem(LSA,$('gAuto').checked?'1':'0');draw();};
$('gCsv').onclick=()=>{if(!meta)return;const N=meta.n||0,L=list().sort((a,b)=>String(a.name).localeCompare(b.name,'ms'));
  const q=v=>'"'+String(v??'').replace(/"/g,'""')+'"';
  const head=['Nama','Betul','Jumlah soalan','Peratus','Dijawab','Masa menjawab (saat)','Selesai','Masa masuk'].concat([...Array(N)].map((_,i)=>'S'+(i+1)));
  const rows=L.map(p=>{const d=(p.d||'').padEnd(N,'0');return [p.name,p.n||0,N,N?Math.round((p.n||0)/N*100)+'%':'',p.a||0,Math.round((p.ms||0)/1000),p.fin?'Ya':'Tidak',
    typeof p.joined==='number'?new Date(p.joined).toLocaleString('ms-MY'):''].concat([...d.slice(0,N)].map(c=>c==='1'?'Betul':c==='x'?'Salah':'-'));});
  const csv='﻿'+[head].concat(rows).map(r=>r.map(q).join(',')).join('\r\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));
  a.download=`kuiz-langsung-${room}-unit${meta.unit}-${new Date().toISOString().slice(0,10)}.csv`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);};
/* paparan projektor */
function proj(on){const pj=$('gProj');pj.hidden=!on;if(!on)return;const url=$('gLink').textContent;
  pj.innerHTML=`<div class="g-qr">${KodQR.svg(url)}</div><div><p class="pj-t">Imbas kod QR atau buka pautan, kemudian masukkan kod:</p><div class="pj-c">${esc(room)}</div><p class="pj-l">${esc(url)}</p><p class="pj-n"></p></div>`;draw();}
$('gProjBtn').onclick=()=>proj(true);$('gQr').onclick=()=>proj(true);$('gProj').onclick=()=>proj(false);
addEventListener('keydown',e=>{if(e.key==='Escape')proj(false);});

/* ---------- mula ---------- */
const badge=$('gMode');
LIVE.ready().then(b=>{badge.textContent=b.mode==='firebase'?'● Dalam talian (Firebase)':'● Mod demo (pelayar ini sahaja)';badge.className='g-badge '+(b.mode==='firebase'?'fb':'demo');$('gDemo').hidden=b.mode!=='demo';})
  .catch(e=>{badge.textContent='Ralat sambungan: '+(e.message||e);badge.className='g-badge demo';});
const route=()=>{const m=location.hash.match(/bilik=(\d+)/);open(m?m[1]:null);};
addEventListener('hashchange',route);route();
})();
