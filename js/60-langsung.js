/* ================= KUIZLAH: LAPISAN DATA (Firebase Realtime Database / demo tempatan) =================
   window.LIVE:
     ready()            → Promise<{mode:'firebase'|'demo', uid}>
     get(path)          → Promise<nilai|null>
     set(path, v) / update(path, obj) / remove(path) → Promise
     on(path, cb)       → langgan perubahan (cb(nilai)); pulangkan fungsi untuk berhenti
     ts()               → cap masa (serverTimestamp dalam Firebase)
     now()              → masa sekarang mengikut jam pelayan (ms)
     presence(path)     → tanda 'on':true semasa bersambung (Firebase: onDisconnect → false)
   Mod demo (tiada konfigurasi): data disimpan dalam localStorage; tab lain dalam pelayar yang sama
   menerima perubahan melalui acara 'storage'. */
(function(){
const CFG=window.__FIREBASE,V='10.12.2',FB='https://www.gstatic.com/firebasejs/'+V+'/';
const split=p=>String(p).split('/').filter(Boolean);
let ready=null;

/* ---------- demo tempatan ---------- */
function demo(){
  const K='mt3-langsung-demo',subs=new Set();
  const load=()=>{try{return JSON.parse(localStorage.getItem(K)||'{}')||{};}catch(e){return {};}};
  const dig=(o,ks)=>ks.reduce((a,k)=>a&&typeof a==='object'?a[k]:undefined,o);
  const clean=v=>v===undefined?null:JSON.parse(JSON.stringify(v));
  function write(path,fn){const db=load(),ks=split(path);let o=db;
    for(let i=0;i<ks.length-1;i++){if(!o[ks[i]]||typeof o[ks[i]]!=='object')o[ks[i]]={};o=o[ks[i]];}
    fn(o,ks[ks.length-1]);localStorage.setItem(K,JSON.stringify(db));fire();}
  function fire(){const db=load();subs.forEach(s=>{const v=clean(dig(db,split(s.p)));const j=JSON.stringify(v);if(j!==s.last){s.last=j;s.cb(v);}});}
  addEventListener('storage',e=>{if(e.key===K)fire();});
  let uid=localStorage.getItem(K+'-uid');if(!uid){uid='d'+Math.random().toString(36).slice(2,10);localStorage.setItem(K+'-uid',uid);}
  return {mode:'demo',uid,
    get:p=>Promise.resolve(clean(dig(load(),split(p)))??null),
    set:(p,v)=>{write(p,(o,k)=>{if(v===null)delete o[k];else o[k]=clean(v);});return Promise.resolve();},
    update:(p,obj)=>{write(p,(o,k)=>{if(!o[k]||typeof o[k]!=='object')o[k]={};
      Object.keys(obj).forEach(kk=>{if(obj[kk]===null)delete o[k][kk];else o[k][kk]=clean(obj[kk]);});});return Promise.resolve();},
    remove:p=>{write(p,(o,k)=>delete o[k]);return Promise.resolve();},
    on(p,cb){const s={p,cb,last:undefined};subs.add(s);const v=clean(dig(load(),split(p)));s.last=JSON.stringify(v);setTimeout(()=>cb(v??null),0);return ()=>subs.delete(s);},
    ts:()=>Date.now(),now:()=>Date.now(),presence(p){return this.update(p,{on:true});}};
}

/* ---------- Firebase ---------- */
async function firebase(){
  const [A,AU,D]=await Promise.all([import(FB+'firebase-app.js'),import(FB+'firebase-auth.js'),import(FB+'firebase-database.js')]);
  const app=A.initializeApp(CFG),auth=AU.getAuth(app);
  if(!auth.currentUser)await AU.signInAnonymously(auth);
  const db=D.getDatabase(app),r=p=>D.ref(db,p);let off=0;
  D.onValue(r('.info/serverTimeOffset'),s=>{off=s.val()||0;});   /* jam pelayan untuk pemasa rentak guru */
  return {mode:'firebase',uid:auth.currentUser.uid,
    get:p=>D.get(r(p)).then(s=>s.exists()?s.val():null),
    set:(p,v)=>D.set(r(p),v),update:(p,o)=>D.update(r(p),o),remove:p=>D.remove(r(p)),
    on:(p,cb)=>D.onValue(r(p),s=>cb(s.exists()?s.val():null),e=>console.warn('LIVE.on',p,e.message)),
    ts:()=>D.serverTimestamp(),now:()=>Date.now()+off,
    presence(p){const ref=r(p+'/on');D.onDisconnect(ref).set(false);return D.set(ref,true);}};
}

const api={};
window.LIVE={
  ready(){if(!ready)ready=(CFG&&CFG.databaseURL?firebase():Promise.resolve(demo())).then(b=>{Object.assign(api,b);return b;});return ready;},
  get:p=>api.get(p),set:(p,v)=>api.set(p,v),update:(p,o)=>api.update(p,o),remove:p=>api.remove(p),
  on:(p,cb)=>api.on(p,cb),ts:()=>api.ts(),now:()=>api.now?api.now():Date.now(),presence:p=>api.presence(p),
  get mode(){return api.mode||(CFG&&CFG.databaseURL?'firebase':'demo');},
  get uid(){return api.uid;}
};
})();
