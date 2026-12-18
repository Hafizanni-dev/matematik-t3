/* ================= KUIZLAH: HALAMAN MURID =================
   Dimuatkan SEBELUM 20-pemuat-unit.js dalam binaan murid (dist/langsung/index.html).
   Fasa 1 (serta-merta): jika murid sudah masuk bilik (localStorage), tetapkan unit (#unitN), subtopik dan kunci simpanan
            supaya pemuat + enjin kuiz memuat soalan yang betul. Jika belum, papar skrin "Masuk kuiz".
   Fasa 2 (DOMContentLoaded): hantar kemajuan ke rooms/{kod}/players/{pid}; dengar rooms/{kod}/meta – jika guru
            menamatkan kuiz, kuiz dikunci dan markah dipaparkan.
   Data murid: {name, n (betul), tot, a (dijawab), cur, att, subs, fin, d ('1' betul · 'x' dicuba · '0' belum, setiap soalan),
               r (JSON jawapan sebenar + saat setiap soalan, untuk analisis guru), t, joined, on} */
(function(){
const LS='mt3-langsung-sesi';
document.documentElement.classList.add('murid');
if(new URLSearchParams(location.search).has('pratonton'))return;   /* pratonton guru: tiada bilik, tiada penghantaran */
let sess=null;try{sess=JSON.parse(localStorage.getItem(LS)||'null');}catch(e){}
const qs=new URLSearchParams(location.search),kParam=(qs.get('k')||'').replace(/\D/g,'').slice(0,6);
if(sess&&kParam&&kParam!==sess.code)sess=null;            /* kod lain dalam pautan → masuk bilik baharu */
if(sess){
  history.replaceState(null,'',location.pathname+location.search+'#unit'+sess.unit);
  window.__KEYPFX='mt3-langsung-'+sess.code+'-'+sess.pid+'-';
  window.__LIVE_SUB=sess.sub||'all';
  window.__LIVE_PACE=sess.pace||'murid';window.__LIVE_TMR=sess.tmr??60;   /* rentak guru / murid + had masa setiap soalan */
}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function overlay(html,cls){let o=document.getElementById('lvOverlay');if(!o){o=document.createElement('div');o.id='lvOverlay';document.body.appendChild(o);}
  o.className='lv-overlay '+(cls||'');o.innerHTML=`<div class="lv-card" role="dialog" aria-modal="true">${html}</div>`;o.hidden=false;return o;}
const goto=h=>{history.replaceState(null,'',location.pathname+h);location.reload();};
function closeOverlay(){const o=document.getElementById('lvOverlay');if(o)o.hidden=true;}

/* ---------- skrin masuk ---------- */
function joinScreen(msg){
  let old=null;try{old=JSON.parse(localStorage.getItem(LS+'-lama')||'null');}catch(e){}
  const o=overlay(`<div class="lv-logo">📡</div><h1>Kuizlah</h1><p class="lv-sub">Matematik Tahun 3</p>
    <form id="lvJoin" autocomplete="off">
      <label>Kod bilik<input id="lvCode" inputmode="numeric" pattern="[0-9]*" maxlength="6" placeholder="cth. 48213" value="${esc(kParam)}" required></label>
      <label>Nama anda<input id="lvName" maxlength="30" placeholder="cth. Aiman" value="${esc(old&&old.name||'')}" required></label>
      <p class="lv-err" id="lvErr" role="alert">${msg?esc(msg):''}</p>
      <button class="btn primary lv-go" id="lvGo">Masuk kuiz ▶</button>
    </form><p class="lv-mode">${LIVE.mode==='demo'?'Mod demo: hanya berfungsi dalam pelayar yang sama dengan halaman guru.':''}</p>`,'join');
  const code=o.querySelector('#lvCode'),name=o.querySelector('#lvName'),err=o.querySelector('#lvErr'),go=o.querySelector('#lvGo');
  (kParam?name:code).focus();
  o.querySelector('#lvJoin').onsubmit=async e=>{e.preventDefault();err.textContent='';
    const c=code.value.replace(/\D/g,''),nm=name.value.trim().replace(/\s+/g,' ');
    if(c.length<4){err.textContent='Masukkan kod bilik yang diberi oleh guru.';code.focus();return;}
    if(nm.length<2){err.textContent='Tulis nama anda.';name.focus();return;}
    go.disabled=true;go.textContent='Menyambung…';
    try{
      await LIVE.ready();
      const meta=await LIVE.get('rooms/'+c+'/meta');
      if(!meta)throw new Error('Kod bilik '+c+' tidak dijumpai. Semak semula kod.');
      if(meta.subj&&meta.subj!=='mt3')throw new Error('Kod bilik '+c+' bukan untuk kuiz Matematik Tahun 3. Semak semula kod.');
      if(meta.state==='ended')throw new Error('Kuiz ini telah ditamatkan oleh guru.');
      /* nama yang sama pada peranti yang sama → sambung semula sebagai murid yang sama */
      const same=old&&old.code===c&&old.name.toLowerCase()===nm.toLowerCase()&&old.pid.startsWith(LIVE.uid);
      const pid=same?old.pid:LIVE.uid+'_'+Math.random().toString(36).slice(2,8);
      if(!same||!(await LIVE.get('rooms/'+c+'/players/'+pid)))
        await LIVE.set('rooms/'+c+'/players/'+pid,{name:nm,joined:LIVE.ts(),t:LIVE.ts(),n:0,a:0,tot:meta.n||0,cur:0,att:0,subs:0,fin:false,d:'',on:true});
      const s={code:c,name:nm,pid,unit:meta.unit,sub:meta.sub||'all',pace:meta.pace||'murid',tmr:meta.tmr??60};
      localStorage.setItem(LS,JSON.stringify(s));localStorage.setItem(LS+'-lama',JSON.stringify(s));
      goto('#unit'+meta.unit);
    }catch(ex){err.textContent=ex.message||String(ex);go.disabled=false;go.textContent='Masuk kuiz ▶';}
  };
}

/* ---------- semasa kuiz ---------- */
function start(){
  const base='rooms/'+sess.code,me=base+'/players/'+sess.pid;
  /* jalur maklumat di kepala */
  const top=document.querySelector('.top'),chip=document.createElement('div');chip.className='lv-chip';
  chip.innerHTML=`<span>📡 Bilik <b>${esc(sess.code)}</b></span><span class="lv-me">👤 ${esc(sess.name)}</span><button class="tbtn" id="lvOut" title="Keluar dari bilik ini">Keluar</button>`;
  top.insertBefore(chip,top.querySelector('.score'));
  let unitLab=top.querySelector('.lv-unit');if(!unitLab){unitLab=document.createElement('div');unitLab.className='lv-unit';top.insertBefore(unitLab,chip);}
  unitLab.textContent=document.title.replace(/^.*Unit/,'Unit');
  chip.querySelector('#lvOut').onclick=()=>{
    overlay(`<h2>Keluar dari kuiz?</h2><p>Jawapan anda disimpan. Anda boleh masuk semula dengan kod dan nama yang sama.</p>
      <div class="lv-act"><button class="btn" id="lvNo">Batal</button><button class="btn primary" id="lvYes">Keluar</button></div>`);
    document.getElementById('lvNo').onclick=closeOverlay;
    document.getElementById('lvYes').onclick=()=>{localStorage.removeItem(LS);goto('');};};
  let locked=false,last='';
  function snapshot(){const S=window.QUIZ.state(),N=Q.length;let n=0,a=0,att=0,d='';
    for(let i=0;i<N;i++){const ok=!!S.done[i],tr=ok||(S.att[i]||0)>0;if(ok)n++;if(tr)a++;att+=S.att[i]||0;d+=ok?'1':tr?'x':'0';}
    /* Kuizlah: satu percubaan setiap soalan → selesai apabila semua soalan dijawab */
    return {name:sess.name,n,a,tot:N,cur:S.cur+1,att,subs:S.subs||0,ms:S.ms||0,fin:N>0&&(S.res?a===N:n===N),d,r:JSON.stringify(S.resp||[])};}
  let tm=0;function report(force){if(locked)return;clearTimeout(tm);tm=setTimeout(()=>{const s=snapshot(),j=JSON.stringify(s);
    if(!force&&j===last)return;last=j;s.t=LIVE.ts();LIVE.update(me,s).catch(e=>console.warn(e));},force?0:500);}
  document.addEventListener('kuiz:progress',()=>report());
  LIVE.ready().then(()=>{
    LIVE.presence(me).catch(()=>{});report(true);
    let seen=false;
    LIVE.on(me,v=>{if(v){seen=true;return;}if(seen){localStorage.removeItem(LS);lock('Anda telah dikeluarkan daripada bilik ini oleh guru.',true);}});
    LIVE.on(base+'/meta',m=>{
      if(!m){localStorage.removeItem(LS);lock('Bilik ini telah ditutup oleh guru.',true);return;}
      const pace=m.pace||'murid',tmr=m.tmr??60;
      if(pace!==(sess.pace||'murid')||tmr!==(sess.tmr??60)){Object.assign(sess,{pace,tmr});localStorage.setItem(LS,JSON.stringify(sess));location.reload();return;}
      if(pace==='guru'&&window.QUIZ.setGuru)window.QUIZ.setGuru(m);
      if(m.state==='ended')lock('Guru telah menamatkan kuiz.');else if(locked){locked=false;closeOverlay();}
    });
  }).catch(e=>{overlay(`<h2>Tidak dapat bersambung</h2><p>${esc(e.message||e)}</p><p>Semak sambungan internet, kemudian muat semula halaman.</p>
    <div class="lv-act"><button class="btn primary" onclick="location.reload()">Cuba lagi</button></div>`);});
  function lock(why,gone){const s=snapshot();locked=true;
    if(!gone)LIVE.update(me,Object.assign(s,{t:LIVE.ts()})).catch(()=>{});
    overlay(`<div class="lv-logo">${s.fin?'🏆':'🏁'}</div><h2>Kuiz tamat</h2><p>${esc(why)}</p>
      <div class="lv-big">${s.n}<small> / ${s.tot}</small></div><p class="lv-sub">soalan betul · ${esc(sess.name)}</p>
      <div class="lv-act"><button class="btn primary" id="lvDone">Selesai</button></div>`,'end');
    document.getElementById('lvDone').onclick=()=>{localStorage.removeItem(LS);goto('');};}
}

document.addEventListener('DOMContentLoaded',()=>{
  if(!window.LIVE){console.error('LIVE tiada');return;}
  if(sess&&window.QUIZ)start();else joinScreen();
});
})();
