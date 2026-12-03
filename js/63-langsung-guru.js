/* ================= KUIZ LANGSUNG: HALAMAN GURU =================
   Cipta bilik → rooms/{kod}/meta {owner, unit, sub, title, n, state:'open'|'ended', created}
   Pantau rooms/{kod}/players secara langsung; Hentikan / Buka semula / Padam bilik / Keluarkan murid / CSV. */
(function(){
const $=id=>document.getElementById(id);
const TITLES={1:'Nombor hingga 10 000',2:'Tambah, Tolak, Darab dan Bahagi',3:'Pecahan, Perpuluhan dan Peratus',4:'Wang',5:'Masa dan Waktu',
  6:'Panjang, Jisim dan Isi Padu Cecair',7:'Bentuk',8:'Kedudukan',9:'Data'};
const LSR='mt3-langsung-guru-bilik',LSA='mt3-langsung-guru-auto';
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* soalan Kuiz Langsung (baharu, bukan latihan drag & drop): js/71–79-kuiz-langsung-unitN.js → window.__KL */
const DATA=window.__KL||{};
const units=Object.keys(DATA).map(Number).filter(u=>DATA[u]&&DATA[u].Q&&DATA[u].Q.length).sort((a,b)=>a-b);
let room=null,meta=null,players={},unsub=[],sortBy='skor';

/* ---------- pilih unit / soalan ---------- */
const uSel=$('gUnit'),sSel=$('gSub');
uSel.innerHTML=units.map(u=>`<option value="${u}">Unit ${u}: ${TITLES[u]||''}</option>`).join('');
function fillSub(){const D=DATA[+uSel.value];if(!D)return;const c=s=>D.Q.filter(q=>s==='all'||q.s===s).length;
  sSel.innerHTML=`<option value="all">Semua soalan (${D.Q.length})</option>`+D.SUBS.map(([v,l])=>c(v)?`<option value="${v}">${esc(l)} (${c(v)})</option>`:'').join('')+
    (c('UASA')?`<option value="UASA">Gaya UASA (${c('UASA')})</option>`:'');}
function prevLink(){$('gPrev').href=new URL(window.__MURID_REL||'index.html',location.href).href+'?pratonton='+uSel.value+'&sub='+encodeURIComponent(sSel.value);}
uSel.onchange=()=>{fillSub();prevLink();};sSel.onchange=prevLink;fillSub();prevLink();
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
    await LIVE.set('rooms/'+code+'/meta',{owner:LIVE.uid,unit:u,sub,title:'Unit '+u+': '+TITLES[u],n,state:'open',created:LIVE.ts()});
    saveRooms([{code,unit:u,sub,created:Date.now()}].concat(rooms().filter(r=>r.code!==code)));
    location.hash='bilik='+code;
  }catch(e){alert('Gagal mencipta sesi: '+(e.message||e));}
  b.disabled=false;b.textContent='▶ Mula sesi';
};
$('gNew').onclick=()=>{location.hash='';};

/* ---------- pantau bilik ---------- */
function open(code){
  unsub.forEach(f=>{try{f();}catch(e){}});unsub=[];room=code;meta=null;players={};
  $('gSetup').hidden=!!code;$('gLive').hidden=$('gMon').hidden=!code;$('gNew').hidden=!code;$('gProj').hidden=true;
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
      $('gTitle').textContent=m.title+' · '+subLabel(m.unit,m.sub)+' · '+m.n+' soalan'+(mine?'':' (bilik ini dicipta pada peranti lain: hanya boleh dipantau)');
      const ended=m.state==='ended';$('gState').textContent=ended?'Ditamatkan':'Dibuka';$('gState').className='g-state '+(ended?'ended':'open');
      $('gStop').hidden=ended||!mine;$('gReopen').hidden=!ended||!mine;$('gDel').hidden=!mine;draw();}));
    unsub.push(LIVE.on('rooms/'+code+'/players',p=>{players=p||{};draw();}));
  });
}
function list(){return Object.entries(players).map(([pid,p])=>Object.assign({pid},p));}
const rel=t=>{if(typeof t!=='number')return '';const s=Math.max(0,(Date.now()-t)/1000);return s<60?'baru tadi':s<3600?Math.floor(s/60)+' min lalu':Math.floor(s/3600)+' jam lalu';};
function draw(){
  if(!meta)return;const L=list(),N=meta.n||0;
  const fin=L.filter(p=>p.fin).length,on=L.filter(p=>p.on!==false).length;
  $('sJoin').textContent=L.length;$('sOn').textContent=on;$('sFin').textContent=fin+(L.length?' / '+L.length:'');
  $('sAvg').textContent=L.length&&N?Math.round(L.reduce((a,p)=>a+(p.n||0),0)/L.length/N*100)+'%':'–';
  const all=L.length>0&&fin===L.length&&meta.state!=='ended';$('gAll').hidden=!all;
  if(all&&$('gAuto').checked&&meta.owner===LIVE.uid)setState('ended');
  const pj=$('gProj');if(!pj.hidden){const c=pj.querySelector('.pj-n');if(c)c.textContent=L.length+' murid telah masuk';}
  if(!L.length){$('gTable').innerHTML='<tr><td class="g-empty">Menunggu murid masuk… Paparkan kod QR kepada kelas.</td></tr>';return;}
  const S={skor:(a,b)=>(b.n||0)-(a.n||0)||(b.a||0)-(a.a||0)||String(a.name).localeCompare(b.name),
           nama:(a,b)=>String(a.name).localeCompare(b.name,'ms'),masa:(a,b)=>(a.joined||0)-(b.joined||0)};
  L.sort(S[sortBy]);
  const pct=[];for(let i=0;i<N;i++)pct.push(Math.round(L.filter(p=>(p.d||'')[i]==='1').length/L.length*100));
  const arrow=k=>sortBy===k?' ▾':'';
  $('gTable').innerHTML=`<thead><tr><th>#</th><th class="sort" data-s="nama">Nama${arrow('nama')}</th><th class="sort" data-s="skor">Betul${arrow('skor')}</th><th>Dijawab</th><th>Status</th><th>Soalan 1–${N}</th><th class="sort" data-s="masa">Aktiviti${arrow('masa')}</th><th></th></tr></thead><tbody>`+
    L.map((p,i)=>{const n=p.n||0,d=(p.d||'').padEnd(N,'0');
      const st=p.fin?'<span class="g-st fin">Selesai ✓</span>':p.on===false?'<span class="g-st off">Terputus</span>':`<span class="g-st go">Menjawab S${p.cur||1}</span>`;
      return `<tr class="${p.on===false&&!p.fin?'off':''}"><td>${i+1}</td><td class="nm" title="${esc(p.name)}">${esc(p.name)}</td>
        <td><span class="g-bar"><i style="width:${N?n/N*100:0}%"></i></span><b>${n}</b> / ${N}</td><td>${p.a||0}</td><td>${st}</td>
        <td><span class="g-heat">${[...d.slice(0,N)].map((c,k)=>`<i class="${c==='1'?'k1':c==='x'?'kx':''}${!p.fin&&p.cur===k+1?' cur':''}" title="Soalan ${k+1}"></i>`).join('')}</span></td>
        <td>${rel(p.t)}</td><td>${meta.owner===LIVE.uid?`<button class="g-x" data-kick="${esc(p.pid)}" title="Keluarkan ${esc(p.name)}">✕</button>`:''}</td></tr>`;}).join('')+
    `</tbody><tfoot><tr class="g-pct"><td></td><td colspan="4">% murid betul bagi setiap soalan</td><td><span class="g-heat">${pct.map((v,k)=>`<i title="Soalan ${k+1}: ${v}%">${v}</i>`).join('')}</span></td><td colspan="2"></td></tr></tfoot>`;
}
$('gTable').onclick=e=>{const s=e.target.closest('[data-s]');if(s){sortBy=s.dataset.s;draw();return;}
  const k=e.target.closest('[data-kick]');if(k){const p=players[k.dataset.kick];if(p&&confirm('Keluarkan '+p.name+' daripada bilik ini? Kemajuannya akan dipadam.'))LIVE.remove('rooms/'+room+'/players/'+k.dataset.kick);}};
setInterval(()=>{if(room)draw();},20000);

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
  const head=['Nama','Betul','Jumlah soalan','Peratus','Dijawab','Percubaan','Selesai','Masa masuk'].concat([...Array(N)].map((_,i)=>'S'+(i+1)));
  const rows=L.map(p=>{const d=(p.d||'').padEnd(N,'0');return [p.name,p.n||0,N,N?Math.round((p.n||0)/N*100)+'%':'',p.a||0,p.att||0,p.fin?'Ya':'Tidak',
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
