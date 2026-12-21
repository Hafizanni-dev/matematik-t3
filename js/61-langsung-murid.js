/* ================= KUIZLAH: HALAMAN MURID =================
   Dimuatkan SEBELUM 20-pemuat-unit.js dalam binaan murid (dist/langsung/index.html).
   Fasa 1 (serta-merta): jika murid sudah masuk bilik (localStorage), tetapkan unit (#unitN), subtopik dan kunci simpanan
            supaya pemuat + enjin kuiz memuat soalan yang betul. Jika belum, papar skrin "Masuk kuiz".
   Fasa 2 (DOMContentLoaded): hantar kemajuan ke rooms/{kod}/players/{pid}; dengar rooms/{kod}/meta – jika guru
            menamatkan kuiz, kuiz dikunci dan markah dipaparkan.
   Anti-meniru: klik kanan / salin / potong / tampal / pilih teks / seret / cetak dihalang semasa kuiz. Halaman web tidak boleh
            menghalang murid membuka tab lain, jadi setiap kali murid keluar dari tab kuiz ia dikira (tab = kali, tabMs = jumlah ms
            di luar), murid diberi amaran, dan guru melihatnya dalam jadual pemantauan.
            Tindakan (meta.tabAct, pilihan guru): 0 = amaran sahaja · 1 = soalan semasa dibatalkan (dikira salah) ·
            2 = dibatalkan + murid DISEKAT selepas meta.tabMax (3) kali keluar: soalan belum dijawab dikira salah, sekatan kekal
                walaupun dimuat semula, dan murid tidak boleh masuk semula ke bilik itu dari peranti yang sama (walaupun dengan nama lain):
                localStorage mt3-langsung-sekat-{kod} + rekod pemain {kunci:true} bagi uid peranti ini.
            meta.kocok = susunan soalan dikocok bagi setiap murid (rentak murid).
   Data murid: {name, n (betul), tot, a (dijawab), cur, att, subs, fin, d ('1' betul · 'x' dicuba · '0' belum, setiap soalan),
               r (JSON jawapan sebenar + saat setiap soalan, untuk analisis guru), t, joined, on} */
(function(){
const LS='mt3-langsung-sesi',BAN='mt3-langsung-sekat-';const SJ=window.__KL_SUBJEK;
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
  window.__LIVE_TJUM=sess.tjum||0;window.__LIVE_MOD=sess.mod||1;           /* kira detik keseluruhan (saat) + modul soalan */
  window.__LIVE_TAB={act:sess.tabAct||0,max:sess.tabMax||0};window.__LIVE_KOCOK=!!sess.kocok;   /* anti-meniru */
}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function overlay(html,cls){let o=document.getElementById('lvOverlay');if(!o){o=document.createElement('div');o.id='lvOverlay';document.body.appendChild(o);}
  o.className='lv-overlay '+(cls||'');o.innerHTML=`<div class="lv-card" role="dialog" aria-modal="true">${html}</div>`;o.hidden=false;return o;}
const goto=h=>{history.replaceState(null,'',location.pathname+h);location.reload();};
function closeOverlay(){const o=document.getElementById('lvOverlay');if(o)o.hidden=true;}

/* ---------- skrin masuk ---------- */
function joinScreen(msg){
  let old=null;try{old=JSON.parse(localStorage.getItem(LS+'-lama')||'null');}catch(e){}
  const o=overlay(`<div class="lv-logo">📡</div><h1>Kuizlah</h1><p class="lv-sub">${esc(SJ.nama)}</p>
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
      if((meta.subj||'mt3')!==SJ.kod)throw new Error('Kod bilik '+c+' bukan untuk kuiz '+SJ.nama+'. Semak semula kod.');
      if(meta.state==='ended')throw new Error('Kuiz ini telah ditamatkan oleh guru.');
      /* disekat (keluar tab melebihi had) → tidak boleh masuk semula dengan nama apa pun dari peranti ini */
      let ban=!!localStorage.getItem(BAN+c);
      if(!ban){const pl=await LIVE.get('rooms/'+c+'/players')||{};ban=Object.entries(pl).some(([k,v])=>k.startsWith(LIVE.uid+'_')&&v&&v.kunci);}
      if(ban){localStorage.setItem(BAN+c,'1');throw new Error('Anda telah disekat daripada kuiz ini kerana keluar dari halaman kuiz 3 kali. Hubungi guru anda.');}
      /* nama yang sama pada peranti yang sama → sambung semula sebagai murid yang sama */
      const same=old&&old.code===c&&old.name.toLowerCase()===nm.toLowerCase()&&old.pid.startsWith(LIVE.uid);
      const pid=same?old.pid:LIVE.uid+'_'+Math.random().toString(36).slice(2,8);
      if(!same||!(await LIVE.get('rooms/'+c+'/players/'+pid)))
        await LIVE.set('rooms/'+c+'/players/'+pid,{name:nm,joined:LIVE.ts(),t:LIVE.ts(),n:0,a:0,tot:meta.n||0,cur:0,att:0,subs:0,fin:false,d:'',on:true});
      const s={code:c,name:nm,pid,unit:meta.unit,sub:meta.sub||'all',pace:meta.pace||'murid',tmr:meta.tmr??60,tjum:meta.tjum||0,mod:meta.mod||1,tabAct:meta.tabAct||0,tabMax:meta.tabMax||0,kocok:!!meta.kocok};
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
  unitLab.textContent=document.title.replace(/^.*?Unit/,'Unit');
  chip.querySelector('#lvOut').onclick=()=>{
    overlay(`<h2>Keluar dari kuiz?</h2><p>Jawapan anda disimpan. Anda boleh masuk semula dengan kod dan nama yang sama.</p>
      <div class="lv-act"><button class="btn" id="lvNo">Batal</button><button class="btn primary" id="lvYes">Keluar</button></div>`);
    document.getElementById('lvNo').onclick=closeOverlay;
    document.getElementById('lvYes').onclick=()=>{localStorage.removeItem(LS);goto('');};};
  let locked=false,last='';
  /* ---------- anti-meniru ---------- */
  const TK=LS+'-tab-'+sess.code+'-'+sess.pid;let TB={n:0,ms:0,out:0};try{Object.assign(TB,JSON.parse(localStorage.getItem(TK)||'{}'));}catch(e){}
  const saveTB=()=>localStorage.setItem(TK,JSON.stringify(TB));
  const active=()=>!locked&&!document.querySelector('.kl-wait')&&!(window.QUIZ&&snapshot().fin);   /* lobi / menunggu guru: tidak dikira */
  /* halaman dimuat semula dalam masa < 4 s selepas "keluar" = muat semula, bukan keluar tab */
  const ACT=sess.tabAct||0,MAX=sess.tabMax||0;
  /* tindakan selepas murid kembali: batalkan soalan semasa / sekat murid. Pulangkan teks untuk amaran. */
  function hukum(){let t='';
    if(ACT>=1&&window.QUIZ&&QUIZ.batal){const k=QUIZ.batal();if(k)t=`<p><b>Soalan ${k} dibatalkan</b> dan dikira salah.</p>`;}
    if(ACT>=2&&MAX&&TB.n>=MAX){TB.kunci=1;saveTB();localStorage.setItem(BAN+sess.code,'1');if(window.QUIZ&&QUIZ.kunci)QUIZ.kunci();report(true);
      lock(`Anda telah disekat daripada menjawab kuiz ini kerana keluar dari halaman kuiz ${TB.n} kali. Soalan yang belum dijawab dikira salah.`,false,true);return null;}
    if(ACT>=2&&MAX)t+=`<p class="lv-sub">Baki peluang: <b>${MAX-TB.n} kali lagi</b> sebelum anda <b>disekat</b> daripada kuiz ini.</p>`;
    return t;}
  let pend=0;   /* keluar yang dikesan semasa halaman dimuat semula: hukum selepas kuiz sedia */
  if(TB.out){const gap=Date.now()-TB.out;TB.out=0;if(gap>4000){TB.n++;TB.ms+=gap;pend=1;}saveTB();}
  function goOut(){if(TB.out||!active())return;TB.out=Date.now();saveTB();}
  function comeBack(){if(!TB.out||document.hidden||!document.hasFocus())return;const gap=Date.now()-TB.out;TB.out=0;
    if(gap<800){saveTB();return;}   /* terlalu singkat (cth. papan kekunci telefon) */
    TB.n++;TB.ms+=gap;saveTB();const extra=hukum();report(true);if(extra===null)return;
    if(!locked)overlay(`<div class="lv-logo">⚠️</div><h2>Anda keluar dari kuiz</h2>
      <p>Anda telah meninggalkan halaman kuiz <b>${TB.n} kali</b>. Guru dapat melihat perkara ini.</p>${extra}
      <p class="lv-sub">Jangan buka tab, aplikasi atau tetingkap lain semasa menjawab.</p>
      <div class="lv-act"><button class="btn primary" id="lvBack">Teruskan menjawab</button></div>`,'warn');
    const b=document.getElementById('lvBack');if(b){b.onclick=closeOverlay;b.focus();}}
  document.addEventListener('visibilitychange',()=>document.hidden?goOut():comeBack());
  window.addEventListener('blur',()=>setTimeout(()=>{if(!document.hasFocus())goOut();},300));
  window.addEventListener('focus',comeBack);
  document.documentElement.classList.add('kl-lindung');
  const typing=t=>t&&t.closest&&t.closest('input,textarea,[contenteditable="true"]');
  const stop=e=>{e.preventDefault();e.stopPropagation();return false;};
  ['contextmenu','copy','cut','paste','dragstart','drop'].forEach(ev=>document.addEventListener(ev,stop,true));
  document.addEventListener('selectstart',e=>{if(!typing(e.target))stop(e);},true);
  document.addEventListener('keydown',e=>{const k=(e.key||'').toLowerCase(),c=e.ctrlKey||e.metaKey;
    if(k==='f12'||(c&&['c','x','v','a','p','s','u'].includes(k)&&!(typing(e.target)&&k==='a'))||(c&&e.shiftKey&&['i','j','c'].includes(k)))stop(e);},true);
  window.addEventListener('beforeprint',()=>document.documentElement.classList.add('kl-cetak'));
  window.addEventListener('afterprint',()=>document.documentElement.classList.remove('kl-cetak'));
  function snapshot(){const S=window.QUIZ.state(),N=Q.length;let n=0,a=0,att=0,d='';
    for(let i=0;i<N;i++){const ok=!!S.done[i],tr=ok||(S.att[i]||0)>0;if(ok)n++;if(tr)a++;att+=S.att[i]||0;d+=ok?'1':tr?'x':'0';}
    /* Kuizlah: satu percubaan setiap soalan → selesai apabila semua soalan dijawab */
    /* r: jawapan sebenar setiap soalan untuk analisis guru, JSON [[jawapan kanonik, saat, masa tamat?],…] (null = belum) */
    return {name:sess.name,n,a,tot:N,cur:S.cur+1,att,subs:S.subs||0,ms:S.ms||0,fin:N>0&&(S.res?a===N:n===N),d,r:JSON.stringify(S.resp||[]),tab:TB.n,tabMs:TB.ms,bt:S.bt||0,kunci:!!(S.kunci||TB.kunci)};}
  let tm=0;function report(force){if(locked)return;clearTimeout(tm);tm=setTimeout(()=>{const s=snapshot(),j=JSON.stringify(s);
    if(!force&&j===last)return;last=j;s.t=LIVE.ts();LIVE.update(me,s).catch(e=>console.warn(e));},force?0:500);}
  document.addEventListener('kuiz:progress',()=>report());
  LIVE.ready().then(()=>{
    LIVE.presence(me).catch(()=>{});report(true);
    let seen=false;
    LIVE.on(me,v=>{if(v){seen=true;return;}if(seen){localStorage.removeItem(LS);lock('Anda telah dikeluarkan daripada bilik ini oleh guru.',true);}});
    LIVE.on(base+'/meta',m=>{
      if(!m){localStorage.removeItem(LS);lock('Bilik ini telah ditutup oleh guru.',true);return;}
      const pace=m.pace||'murid',tmr=m.tmr??60,tjum=m.tjum||0;
      const tabAct=m.tabAct||0,tabMax=m.tabMax||0,kocok=!!m.kocok;
      if(pace!==(sess.pace||'murid')||tmr!==(sess.tmr??60)||tjum!==(sess.tjum||0)||tabAct!==(sess.tabAct||0)||tabMax!==(sess.tabMax||0)||kocok!==!!sess.kocok){Object.assign(sess,{pace,tmr,tjum,tabAct,tabMax,kocok});localStorage.setItem(LS,JSON.stringify(sess));location.reload();return;}
      if(pace==='guru'&&window.QUIZ.setGuru)window.QUIZ.setGuru(m);
      if(pace==='murid'&&window.QUIZ.setGo)window.QUIZ.setGo(m.go!==0,m.go);   /* go:0 = guru belum tekan Mula; tiada go (bilik lama) = terus mula */
      if(TB.kunci){if(!locked)lock(`Anda telah disekat daripada menjawab kuiz ini kerana keluar dari halaman kuiz ${TB.n} kali.`,false,true);}
      else if(m.state==='ended')lock('Guru telah menamatkan kuiz.');else if(locked){locked=false;closeOverlay();}
      if(pend&&!TB.kunci){pend=0;setTimeout(()=>{const extra=hukum();report(true);if(extra===null||locked)return;
        overlay(`<div class="lv-logo">⚠️</div><h2>Anda keluar dari kuiz</h2><p>Anda telah meninggalkan halaman kuiz <b>${TB.n} kali</b>. Guru dapat melihat perkara ini.</p>${extra}
          <div class="lv-act"><button class="btn primary" id="lvBack">Teruskan menjawab</button></div>`,'warn');const b=document.getElementById('lvBack');if(b)b.onclick=closeOverlay;},400);}
    });
  }).catch(e=>{overlay(`<h2>Tidak dapat bersambung</h2><p>${esc(e.message||e)}</p><p>Semak sambungan internet, kemudian muat semula halaman.</p>
    <div class="lv-act"><button class="btn primary" onclick="location.reload()">Cuba lagi</button></div>`);});
  function lock(why,gone,kunci){const s=snapshot();locked=true;
    if(!gone)LIVE.update(me,Object.assign(s,{t:LIVE.ts()})).catch(()=>{});
    overlay(`<div class="lv-logo">${kunci?'⛔':s.fin?'🏆':'🏁'}</div><h2>${kunci?'Anda disekat':'Kuiz tamat'}</h2><p>${esc(why)}</p>
      <div class="lv-big">${s.n}<small> / ${s.tot}</small></div><p class="lv-sub">soalan betul · ${esc(sess.name)}</p>
      <div class="lv-act"><button class="btn primary" id="lvDone">Selesai</button></div>`,'end');
    document.getElementById('lvDone').onclick=()=>{localStorage.removeItem(LS);goto('');};}
}

document.addEventListener('DOMContentLoaded',()=>{
  if(!window.LIVE){console.error('LIVE tiada');return;}
  if(sess&&window.QUIZ)start();else joinScreen();
});
})();
