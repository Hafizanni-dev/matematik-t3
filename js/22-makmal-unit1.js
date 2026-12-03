/* ================= MAKMAL UNIT 1: NOMBOR HINGGA 10 000 =================
   u1blok    : Blok Nilai Tempat. Ubah nombor (atau setiap digit), lihat blok asas sepuluh / abakus, perkataan,
               nilai tempat, nilai digit dan cerakinan langkah demi langkah.
               so: {n:2356, view:'blok'|'abakus', pilih:0..3 (0 = sa, 1 = puluh, 2 = ratus, 3 = ribu)}
   u1bundar  : Bukit Bundar. Pilih puluh / ratus / ribu terdekat; bola nombor bergolek ke penanda terdekat.
               so: {n:7635, ke:'puluh'|'ratus'|'ribu'}
   u1pola    : Kereta Api Pola. Pilih nombor mula, lompatan, menaik / menurun; isi gerabak yang hilang.
               so: {mula:4206, lompat:6, arah:'naik'|'turun', hilang:[1,3]}  (6 gerabak, indeks 0–5)
   u1banding : Banding & Susun. Dua nombor dengan neraca dan > < =, atau susun 3–5 nombor menaik / menurun.
               so: {mode:'banding', a, b} | {mode:'susun', nums:[...], arah:'naik'|'turun'}
   u1anggar  : Anggar Guli. Bekas rujukan dengan bilangan guli diketahui; anggar bekas kedua
               (lebih kurang / kurang daripada / lebih daripada).  so: {r:300, la:5, lb:10, s:600} */
(function(){
'use strict';
const SC=window.__SCENES;if(!SC)return;

const PN=['sa','puluh','ratus','ribu','puluh ribu'];            /* nama nilai tempat, p = 0 (sa) … */
const PC=['sa','puluh','ratus','ribu','ribu'];                  /* kelas warna pv- */
const PV=[1,10,100,1000,10000];
const LOMPAT=[1,2,3,4,5,6,7,8,9,10,20,25,50,100,200,250,500,1000];
const digitsOf=n=>String(n).split('').map(Number);
const placeDigit=(n,p)=>Math.floor(n/PV[p])%10;
const mkWord=k=>{const w=window.__MK.words(k);return w+'-'+w;};

function css(){if(document.getElementById('mku1'))return;const s=document.createElement('style');s.id='mku1';s.textContent=`
.u1-num{display:inline-flex;gap:.08em;font-family:var(--display);font-weight:700;font-size:2.6em;line-height:1;font-variant-numeric:tabular-nums}
.u1-num .gap{width:.32em}
.u1-d{border:0;font:inherit;color:var(--c);background:var(--cs);border-radius:.18em;padding:.06em .14em;cursor:pointer;border-bottom:.08em solid var(--c);transition:transform .15s}
.u1-d:hover{transform:translateY(-2px)}
.u1-d.on{background:var(--c);color:#fff;transform:translateY(-3px) scale(1.06)}
.u1-d.dim{opacity:.35}
.u1-d.ring{outline:.08em dashed var(--op-sub);outline-offset:.06em}
.u1-words{font-family:var(--display);font-weight:600;font-size:1.05em;color:var(--paper-ink);background:var(--card);border:2px dashed var(--card-line);border-radius:999px;padding:.25em .9em;text-align:center;max-width:30em}
.u1-info{font-family:var(--display);font-size:.95em;text-align:center;min-height:1.4em}
.u1-info b{color:var(--c,var(--pv-ratus))}
.u1-hl{outline:3px solid var(--foil,#F29A1F);outline-offset:1px}
.mk-bcol.u1-hl{outline-offset:3px}
.u1-dsteps{display:flex;flex-wrap:wrap;gap:.4em .8em;justify-content:center;font-size:.8em}
.u1-dsteps .mk-step-l{color:var(--c);font-weight:700}
.u1-cer{display:flex;flex-direction:column;gap:.45em;font-family:var(--display);font-size:1em}
.u1-cer .ln{display:flex;flex-wrap:wrap;align-items:center;gap:.3em}
.u1-cer .lb{font-size:.78em;color:var(--paper-muted);font-weight:600;min-width:6.2em}
.u1-t{display:inline-block;min-width:2em;text-align:center;border-radius:10px;padding:.08em .4em;font-weight:700;background:var(--cs,var(--paper));color:var(--paper-ink);border:2px solid var(--c,var(--card-line))}
.u1-t.q{border-style:dashed;color:var(--paper-muted);background:var(--paper)}
.u1-t.new{animation:mkPop .45s cubic-bezier(.3,1.6,.6,1)}
.u1-plus{color:var(--op-add);font-weight:700}
.u1-ab text{font-family:var(--display);font-weight:700}
.u1-svgw{width:36em;max-width:100%}
.u1-svgw svg{width:100%;height:auto;display:block;overflow:visible}
.u1-hill text{font-family:var(--display);font-weight:700;fill:var(--paper-ink)}
.u1-ans{font-family:var(--display);font-weight:700}
.u1-unit{display:inline-flex;align-items:flex-end;flex-wrap:nowrap}
.u1-train{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:center;gap:.9em .1em;padding-top:1.4em}
.u1-eng{font-size:2.6em;line-height:1;margin-right:.15em;transform:translateY(.08em)}
.u1-car{position:relative;min-width:3.9em;text-align:center;font-family:var(--display);font-weight:700;font-size:1.05em;padding:.45em .5em .55em;border-radius:.6em .6em .35em .35em;background:var(--cs);border:3px solid var(--c);color:var(--paper-ink);margin-bottom:.55em;font-variant-numeric:tabular-nums}
.u1-car::before,.u1-car::after{content:"";position:absolute;bottom:-.62em;width:.85em;height:.85em;border-radius:50%;background:var(--paper-ink);border:.18em solid var(--card)}
.u1-car::before{left:.5em}.u1-car::after{right:.5em}
.u1-car.miss{background:#FFF4C7;border-style:dashed;border-color:#F5C33B;color:#8A6200}
.u1-car.new{animation:mkPop .5s cubic-bezier(.3,1.6,.6,1)}
.u1-car .ix{position:absolute;top:-1.35em;left:0;right:0;font-size:.62em;color:var(--paper-muted);font-weight:600}
.u1-link{position:relative;width:1.3em;height:.3em;background:var(--paper-muted);border-radius:2px;margin-bottom:1.5em;align-self:flex-end}
.u1-link b{position:absolute;bottom:2.6em;left:50%;transform:translateX(-50%);font-size:.78em;white-space:nowrap;color:var(--c);background:var(--card);border:2px solid var(--c);border-radius:999px;padding:0 .35em}
.u1-link b.hid{visibility:hidden}
.u1-pat{font-family:var(--display);font-weight:700;font-size:1.15em;text-align:center}
.u1-pat span{color:var(--pv-ratus)}
.u1-cmp{border-collapse:separate;border-spacing:4px;font-family:var(--display);text-align:center}
.u1-cmp th{font-size:.78em;color:#fff;background:var(--c);border-radius:8px;padding:.2em .6em}
.u1-cmp th.nm{background:transparent;color:var(--paper-muted)}
.u1-cmp td{font-size:1.45em;font-weight:700;background:var(--cs);border-radius:8px;padding:.08em .5em;min-width:1.4em}
.u1-cmp td.nm{background:transparent;font-size:.9em;color:var(--paper-muted)}
.u1-cmp td.e{background:transparent}
.u1-cmp .col-on{outline:3px solid var(--foil,#F29A1F)}
.u1-cmp .win{background:var(--op-add);color:#fff}
.u1-sign{font-family:var(--display);font-weight:700;font-size:2.2em;min-width:1.6em;text-align:center;border:3px dashed var(--foil,#F29A1F);background:var(--foil-soft,#FFF1C2);border-radius:14px;padding:0 .2em;color:var(--paper-ink)}
.u1-sign.done{border-style:solid;border-color:var(--op-add);background:var(--pv-puluh-s);animation:mkPop .45s cubic-bezier(.3,1.6,.6,1)}
.u1-bal text{font-family:var(--display);font-weight:700;fill:var(--paper-ink)}
.u1-sort{display:flex;flex-wrap:wrap;gap:.5em;justify-content:center;align-items:center;min-height:3em}
.u1-nc{font-family:var(--display);font-weight:700;font-size:1.2em;background:var(--card);border:2px solid var(--card-line);border-radius:12px;padding:.15em .55em;box-shadow:var(--mk-shadow);font-variant-numeric:tabular-nums}
.u1-nc small{font-size:.6em;color:var(--paper-muted);margin-right:.3em}
.u1-nc.used{opacity:.3}
.u1-nc.slot{border-style:dashed;color:var(--paper-muted);box-shadow:none;min-width:3.5em;text-align:center}
.u1-nc.new{animation:mkPop .45s cubic-bezier(.3,1.6,.6,1);border-color:var(--op-add)}
.u1-arrow{color:var(--paper-muted);font-weight:700}
.u1-jars{display:flex;flex-wrap:wrap;gap:.8em;justify-content:center;align-items:stretch}
.u1-jar{display:flex;flex-direction:column;align-items:center;gap:.35em}
.u1-jar svg{width:8.5em;height:auto;display:block}
.u1-jar .cap{font-family:var(--display);font-weight:700;font-size:1.05em}
.u1-jar .mk-step{font-size:.85em}
.u1-say{font-family:var(--display);font-size:1.05em;display:flex;flex-wrap:wrap;gap:.4em;align-items:center;justify-content:center;text-align:center}
.u1-choice{display:flex;flex-wrap:wrap;gap:.5em;justify-content:center}
.u1-choice button{font-family:var(--display);font-weight:700;font-size:1em;min-height:2.4em;padding:.2em .9em;border-radius:999px;border:2.5px solid var(--card-line);background:var(--card);color:var(--paper-ink);cursor:pointer;box-shadow:var(--mk-shadow)}
.u1-choice button:hover{border-color:var(--pv-ratus)}
.u1-choice button.ok{background:var(--op-add);border-color:var(--op-add);color:#fff}
.u1-choice button.no{background:var(--pv-pt-s);border-color:var(--op-sub);opacity:.7}
.u1-blank{display:inline-block;min-width:7em;border-bottom:3px solid var(--paper-ink);text-align:center;color:var(--pv-ratus);font-weight:700}
`;document.head.append(s);}

/* nombor besar dengan digit berwarna (klik digit untuk memilih) */
function bigNum(K,n,onPick){const s=String(n),L=s.length,box=K.el('div',{class:'u1-num',role:'group','aria-label':'Nombor '+K.fmt(n)});const ds=[];
  s.split('').forEach((d,i)=>{const p=L-1-i;if(L>3&&p===2)box.append(K.el('span',{class:'gap'}));
    const b=K.el('button',{type:'button',class:'u1-d pv-'+PC[p],text:d,title:'Digit '+d+': '+PN[p]});b.dataset.p=p;if(onPick)b.onclick=()=>onPick(p);else b.tabIndex=-1;box.append(b);ds[p]=b;});
  box.ds=ds;return box;}

/* ===================================================================== */
SC.u1blok=function(opt,K){css();
  const {el,fmt,rand,pick}=K;
  const st={n:2356,view:'blok',pilih:-1,k:0};
  const top=el('div',{class:'mk-col'});const numBox=el('div');const words=el('div',{class:'u1-words'});const info=el('div',{class:'u1-info'});
  top.append(numBox,words);
  const vis=el('div',{class:'mk-col'});
  const dRow=el('div',{class:'u1-dsteps'});
  const pvBox=el('div');const cer=el('div',{class:'u1-cer'});
  const stepsB=el('div',{class:'mk-steps'});
  K.root.append(top,info,K.card('Model',vis,dRow),K.row(K.card('Nilai tempat &amp; nilai digit',pvBox),K.card('Cerakinan',cer)),stepsB);
  const sN=K.stepper('Nombor',{min:0,max:10000,val:st.n,big:true,fn:v=>{st.n=v;st.k=0;sync();build();}});
  const setView=K.seg([['blok','🧱 Blok'],['abakus','🧮 Abakus']],st.view,v=>{st.view=v;build();});
  /* stepper setiap digit */
  const dS=[3,2,1,0].map(p=>{const s=K.stepper(PN[p],{min:0,max:p===3?10:9,val:0,into:dRow,fn:v=>{
      const d=[placeDigit(st.n,0),placeDigit(st.n,1),placeDigit(st.n,2),Math.min(9,Math.floor(st.n/1000))];d[p]=v;
      let n=d[3]*1000+d[2]*100+d[1]*10+d[0];if(p===3&&v===10)n=10000;st.n=K.clamp(n,0,10000);st.k=0;sync();build();}});
    s.el.classList.add('pv-'+PC[p]);s.p=p;return s;});
  function sync(){sN.set(st.n,true);dS.forEach(s=>s.set(s.p===3?Math.floor(st.n/1000):placeDigit(st.n,s.p),true));}
  function places(){return st.n>=10000?[4,3,2,1,0]:[3,2,1,0];}
  function pickD(p){st.pilih=st.pilih===p?-1:p;build(true);}
  function abacus(n){const ps=places(),W=ps.length*70+30,H=210,g=K.sv('svg',{class:'u1-ab',viewBox:`0 0 ${W} ${H}`,role:'img','aria-label':'Abakus '+fmt(n)});
    g.append(K.sv('rect',{x:6,y:170,width:W-12,height:30,rx:8,fill:'var(--card)',stroke:'var(--paper-ink)','stroke-width':2.5}));
    ps.forEach((p,i)=>{const x=36+i*70,d=placeDigit(n,p),c='var(--pv-'+PC[p]+')',on=st.pilih===p;
      g.append(K.sv('line',{x1:x,y1:20,x2:x,y2:170,stroke:'var(--paper-ink)','stroke-width':4,'stroke-linecap':'round'}));
      for(let j=0;j<d;j++){const b=K.sv('ellipse',{cx:x,cy:160-j*15,rx:22,ry:7.5,fill:c,stroke:on?'var(--paper-ink)':'#fff','stroke-width':on?2.5:1.5});b.style.animation='mkPop .35s '+(j*0.03)+'s both';g.append(b);}
      g.append(K.sv('text',{x,y:191,'text-anchor':'middle','font-size':p===4?11:14,fill:c,text:p===4?'p.ribu':['sa','pu','ra','ri'][p]}));
      g.append(K.sv('text',{x,y:14,'text-anchor':'middle','font-size':15,text:String(d)}));});
    return g;}
  function build(keepStep){K.cancel();const n=st.n,ps=places();
    const bn=bigNum(K,n,pickD);numBox.replaceChildren(bn);words.textContent=K.words(n);
    if(st.pilih>=0&&st.pilih<=ps[0]){const p=st.pilih,d=placeDigit(n,p);Object.keys(bn.ds).forEach(q=>bn.ds[q].classList.toggle(+q===p?'on':'dim',true));
      info.className='u1-info pv-'+PC[p];info.innerHTML=`Digit <b>${d}</b> → nilai tempat <b>${PN[p]}</b>, nilai digit <b>${fmt(d*PV[p])}</b>`;}
    else{info.className='u1-info';info.innerHTML='<span style="color:var(--paper-muted)">Klik satu digit untuk melihat nilai tempat dan nilai digitnya.</span>';}
    /* model */
    vis.replaceChildren();
    if(st.view==='blok'){const b=n>=10000?K.blocks({ribu:10,ratus:0,puluh:0,sa:0},{max:20,anim:!keepStep}):K.blocks(n,{max:20,anim:!keepStep});
      if(st.pilih>=0){const i=3-Math.min(3,st.pilih);b.children[i]&&b.children[i].classList.add('u1-hl');}vis.append(b);}
    else{const w=el("div",{class:"u1-svgw",style:{width:(ps.length*4.5+2)+"em"}});w.append(abacus(n));vis.append(w);}
    /* jadual */
    const t=K.pvTable(n,{cols:ps.length});if(st.pilih>=0){const ci=ps.indexOf(st.pilih);if(ci>=0)[...t.rows].forEach(r=>r.cells[ci]&&r.cells[ci].classList.add('u1-hl'));}
    pvBox.replaceChildren(t);paintCer(false);}
  /* cerakinan: satu langkah setiap nilai tempat + jumlah */
  function nSteps(){return places().length+1;}
  function paintCer(anim){const n=st.n,ps=places(),k=st.k;cer.replaceChildren();
    const l1=el('div',{class:'ln'},el('span',{class:'lb',text:'Nilai tempat:'})),l2=el('div',{class:'ln'},el('span',{class:'lb',text:'Nilai digit:'}));
    let f2=true;
    ps.forEach((p,i)=>{const d=placeDigit(n,p),shown=i<k;const cls='u1-t pv-'+PC[p]+(shown?'':' q')+(anim&&i===k-1?' new':'');
      if(i)l1.append(el('span',{class:'u1-plus',text:'+'}));l1.append(el('span',{class:cls,text:shown?d+' '+PN[p]:'?'}));
      if(d||(n===0&&p===0)){if(!f2)l2.append(el('span',{class:'u1-plus',text:'+'}));f2=false;l2.append(el('span',{class:cls,text:shown?fmt(d*PV[p]):'?'}));}});
    cer.append(l1,l2);
    if(k>=nSteps())cer.append(el('div',{class:'ln'},el('span',{class:'lb',text:'Jumlah:'}),el('span',{class:'u1-t'+(anim?' new':''),style:{borderColor:'var(--op-add)'},text:fmt(n)})));
    const done=k>=nSteps();K.stepLabel(done?'✅ Selesai':'👣 Langkah '+(k+1)+'/'+nSteps());
    if(!k)stepsB.innerHTML='Tekan <b>👣 Langkah</b> untuk mencerakinkan nombor mengikut nilai tempat dan nilai digit.';
    else if(k<=ps.length){const p=ps[k-1],d=placeDigit(n,p);stepsB.innerHTML=`<span class="k">${k}/${nSteps()}</span>Digit <b>${d}</b> berada di tempat <b>${PN[p]}</b>. Nilai digitnya <b>${d} × ${fmt(PV[p])} = ${fmt(d*PV[p])}</b>.${d?'':' (Sifar tidak ditulis dalam cerakinan nilai digit.)'}`;}
    else{const parts=ps.map(p=>placeDigit(n,p)*PV[p]).filter(Boolean);stepsB.innerHTML=`<span class="k">${k}/${nSteps()}</span><b>${fmt(n)}</b> = ${ps.map(p=>placeDigit(n,p)+' '+PN[p]).join(' + ')} = <b>${(parts.length?parts:[0]).map(x=>fmt(x)).join(' + ')}</b>`;}}
  function gen(){const r=Math.random();if(r<.25)return rand(1,9)*1000+rand(0,9)*10+rand(0,9);/* ada sifar */if(r<.35)return rand(1,9)*1000+rand(0,9)*100+rand(1,9);return rand(1000,9999);}
  const api={
    setOpt(o){o=o||{};if(o.n!=null)st.n=K.clamp(+o.n,0,10000);if(o.view)st.view=o.view;st.pilih=o.pilih!=null?o.pilih:-1;st.k=0;setView(st.view);sync();build();
      K.say(`Nombor <b>${fmt(st.n)}</b> dibaca <b>${K.words(st.n)}</b>. Ubah nombor atau klik satu digit.`);},
    random(){st.n=gen();st.k=0;st.pilih=-1;sync();build();K.say(`Nombor baharu: <b>${fmt(st.n)}</b>. Cuba sebut dalam perkataan, kemudian tekan 👣 Langkah.`);},
    step(){if(st.k>=nSteps()){K.say('Cerakinan selesai. Tekan 🎲 Contoh baharu untuk nombor lain.','yes');return;}st.k++;
      const ps=places();st.pilih=st.k<=ps.length?ps[st.k-1]:-1;build(true);paintCer(true);
      if(st.k>=nSteps())K.say(`Hebat! <b>${fmt(st.n)}</b> sudah dicerakinkan.`,'yes');},
    reset(){st.k=0;st.pilih=-1;build();K.say('Mula semula. Tekan 👣 Langkah.');},
    challenge(){const type=pick(['angka','digit','tempat','cerakin','perkataan']);let n=gen();let q,ans,choices=null,hint,reveal,pil=-1;
      if(type==='angka'){q=`Tulis dalam angka:<br><b>${K.words(n)}</b>`;ans=n;hint='Lihat perkataan ribu, ratus, puluh dan sa. Tulis 0 jika tiada.';reveal=fmt(n);}
      else if(type==='digit'||type==='tempat'){const ds=K.shuffle([1,2,3,4,5,6,7,8,9]).slice(0,4);n=+ds.join('');
        const p=rand(0,3);pil=p;const d=placeDigit(n,p);const s=String(n),i=3-p;
        const shown=s.split('').map((c,j)=>(j===1?' ':'')+(j===i?'<u style="text-decoration-thickness:3px;color:var(--op-sub)">'+c+'</u>':c)).join('');
        if(type==='digit'){q=`Apakah nilai digit bagi digit <b>${d}</b> dalam nombor <b style="font-size:1.3em">${shown}</b>?`;ans=d*PV[p];hint=`Digit ${d} berada di tempat ${PN[p]}. Darab ${d} dengan ${fmt(PV[p])}.`;reveal=fmt(d*PV[p]);}
        else{q=`Apakah nilai tempat bagi digit bergaris dalam <b style="font-size:1.3em">${shown}</b>?`;ans=PN[p];choices=['ribu','ratus','puluh','sa'];hint='Kira dari kanan: sa, puluh, ratus, ribu.';reveal=PN[p];}}
      else if(type==='cerakin'){const ps=[3,2,1,0].filter(p=>placeDigit(n,p));q=`${ps.map(p=>fmt(placeDigit(n,p)*PV[p])).join(' + ')} = ?`;ans=n;hint='Letak setiap nilai digit di tempatnya. Tulis 0 untuk tempat yang kosong.';reveal=fmt(n);}
      else{const w=K.words(n);const alt=[];const swap=[n+rand(1,9)*10,n-(n%100)+((n%10)*10+Math.floor(n%100/10)),n%1000+((Math.floor(n/1000)%9)+1)*1000].filter(x=>x!==n&&x>=0&&x<10000);
        swap.forEach(x=>{const ww=K.words(x);if(ww!==w&&!alt.includes(ww))alt.push(ww);});while(alt.length<2)alt.push(K.words(n+1000*(alt.length+1)));
        q=`Pilih perkataan yang betul bagi <b style="font-size:1.3em">${fmt(n)}</b>.`;ans=w;choices=K.shuffle([w,alt[0],alt[1]]);hint='Baca dari kiri: ribu, ratus, puluh, sa.';reveal=w;}
      K.ask({q,ans,choices,sayQ:choices?'Pilih jawapan yang betul.':null,hint,reveal,next:()=>api.challenge(),onReveal:()=>{st.n=n;st.pilih=pil;st.k=0;sync();build();}});}
  };
  return api;
};

/* ===================================================================== */
SC.u1bundar=function(opt,K){css();
  const {el,fmt,rand,pick}=K;
  const U={puluh:10,ratus:100,ribu:1000},NEXT={puluh:'sa',ratus:'puluh',ribu:'ratus'},PI={puluh:1,ratus:2,ribu:3};
  const st={n:7635,ke:'ribu',k:0};
  const numBox=el('div');const eqBox=el('div');const svgW=el('div',{class:'u1-svgw'});const stepsB=el('div',{class:'mk-steps'});
  K.root.append(numBox,K.card('Bukit bundar',svgW),eqBox,stepsB);
  const setKe=K.seg([['puluh','Puluh terdekat'],['ratus','Ratus terdekat'],['ribu','Ribu terdekat']],st.ke,v=>{st.ke=v;st.k=0;build();});
  const sN=K.stepper('Nombor',{min:0,max:9999,val:st.n,big:true,fn:v=>{st.n=v;st.k=0;build();}});
  const info=()=>{const u=U[st.ke],lo=Math.floor(st.n/u)*u,hi=lo+u,rem=st.n-lo,up=rem*2>=u;return {u,lo,hi,rem,up,res:up?hi:lo,dp:PI[st.ke],dn:PI[st.ke]-1,dRound:placeDigit(st.n,PI[st.ke]),dLook:placeDigit(st.n,PI[st.ke]-1)};};
  let ball=null,lbl=null,X=null,Yh=null,eqn=null;
  function build(){K.cancel();const I=info(),n=st.n;
    const bn=bigNum(K,n,null);numBox.replaceChildren(bn);
    if(st.k>=1){Object.keys(bn.ds).forEach(q=>{q=+q;if(q===I.dp)bn.ds[q].classList.add('on');else if(q===I.dn)bn.ds[q].classList.add('ring');else if(q<I.dn)bn.ds[q].classList.add('dim');});}
    /* bukit */
    const W=720,H=235,L=60,R=660,B=180,HH=105;X=t=>L+t*(R-L);Yh=t=>B-HH*Math.sin(Math.PI*t);
    const s=K.sv('svg',{class:'u1-hill',viewBox:`0 0 ${W} ${H}`,role:'img','aria-label':`Garis nombor dari ${fmt(I.lo)} hingga ${fmt(I.hi)}`});
    let d1='',d2='';for(let i=0;i<=40;i++){const t=i/80;d1+=(i?'L':'M')+X(t).toFixed(1)+' '+Yh(t).toFixed(1)+' ';}
    for(let i=40;i<=80;i++){const t=i/80;d2+=(i>40?'L':'M')+X(t).toFixed(1)+' '+Yh(t).toFixed(1)+' ';}
    s.append(K.sv('path',{d:d1+`L${X(.5)} ${B} L${X(0)} ${B}Z`,fill:'var(--pv-ratus-s)'}),K.sv('path',{d:d2+`L${X(1)} ${B} L${X(.5)} ${B}Z`,fill:'var(--pv-puluh-s)'}));
    s.append(K.sv('path',{d:d1,fill:'none',stroke:'var(--pv-ratus)','stroke-width':4,'stroke-linecap':'round'}),K.sv('path',{d:d2,fill:'none',stroke:'var(--op-add)','stroke-width':4,'stroke-linecap':'round'}));
    s.append(K.sv('line',{x1:L-25,y1:B,x2:R+25,y2:B,stroke:'var(--paper-ink)','stroke-width':3,'stroke-linecap':'round'}));
    for(let i=0;i<=10;i++){const x=X(i/10),big=i===0||i===10,mid=i===5;s.append(K.sv('line',{x1:x,y1:B-(big?12:mid?10:6),x2:x,y2:B+(big?12:mid?10:6),stroke:'var(--paper-ink)','stroke-width':big?3:2}));
      if(big||mid)s.append(K.sv('text',{x,y:B+32,'text-anchor':'middle','font-size':big?19:15,fill:mid?'var(--paper-muted)':'var(--paper-ink)',text:fmt(I.lo+i*I.u/10)}));
      else if(I.u>=100)s.append(K.sv('text',{x,y:B+26,'text-anchor':'middle','font-size':10,fill:'var(--paper-muted)',text:fmt(I.lo+i*I.u/10).replace(/^.*\s/,'')}));}
    s.append(K.sv('line',{x1:X(.5),y1:Yh(.5)-4,x2:X(.5),y2:B,stroke:'var(--paper-muted)','stroke-width':2,'stroke-dasharray':'5 5'}));
    s.append(K.sv('text',{x:X(.14),y:B-12,'text-anchor':'middle','font-size':13,fill:'var(--pv-ratus)',text:'← bundar ke bawah'}),K.sv('text',{x:X(.86),y:B-12,'text-anchor':'middle','font-size':13,fill:'var(--op-add)',text:'bundar ke atas →'}));
    const t0=I.rem/I.u;ball=K.sv('circle',{r:14,fill:'var(--pv-pt)',stroke:'#fff','stroke-width':3});lbl=K.sv('text',{'text-anchor':'middle','font-size':17,fill:'var(--pv-pt)',text:fmt(n)});
    s.append(ball,lbl);place(st.k>=3?(I.up?1:0):t0);
    if(st.k>=3)s.append(K.sv('circle',{cx:X(I.up?1:0),cy:B,r:20,fill:'none',stroke:'var(--op-add)','stroke-width':4}));
    svgW.replaceChildren(s);
    eqn=K.eq([n,el('span',{class:'o',text:'→'}),{box:st.k>=3?fmt(I.res):'?'}]);if(st.k>=3)eqn.boxes[0].classList.add('done');
    eqBox.replaceChildren(el('div',{class:'mk-col'},el('div',{class:'mk-note',text:fmt(n)+' dibundarkan kepada '+st.ke+' terdekat'}),eqn));
    paintSteps();}
  function place(t){const x=X(t),y=Yh(t)-17;ball.setAttribute('cx',x);ball.setAttribute('cy',y);lbl.setAttribute('x',x);lbl.setAttribute('y',y-22);}
  function paintSteps(){const I=info(),k=st.k;K.stepLabel(k>=3?'✅ Selesai':'👣 Langkah '+(k+1)+'/3');
    const look=PN[I.dn],rd=PN[I.dp];
    const lines=[`Nombor <b>${fmt(st.n)}</b> terletak antara <b>${fmt(I.lo)}</b> dan <b>${fmt(I.hi)}</b>. Digit ${rd} ialah <b>${I.dRound}</b>; lihat digit <b>${look}</b> di sebelah kanannya: <b>${I.dLook}</b>.`,
      I.up?`Digit ${look} (<b>${I.dLook}</b>) ${I.dLook===5?'sama dengan 5':'lebih besar daripada 5'}, maka <b>tambah 1</b> kepada digit ${rd} dan gantikan digit di sebelah kanannya dengan 0.`
          :`Digit ${look} (<b>${I.dLook}</b>) kurang daripada 5, maka <b>kekalkan</b> digit ${rd} dan gantikan digit di sebelah kanannya dengan 0.`,
      `Bola bergolek ke <b>${fmt(I.res)}</b>. Jadi ${fmt(st.n)} dibundarkan kepada ${st.ke} terdekat menjadi <b>${fmt(I.res)}</b>.`];
    stepsB.innerHTML=k?`<span class="k">${k}/3</span>`+lines[k-1]:'Peraturan: lihat digit di sebelah kanan. <b>0–4</b> bundar ke bawah, <b>5–9</b> bundar ke atas. Tekan <b>👣 Langkah</b>.';}
  function roll(){const I=info(),t0=I.rem/I.u,t1=I.up?1:0;
    K.run(async()=>{await K.wait(150);await K.tween(900,x=>place(t0+(t1-t0)*x),x=>x*x);build();K.say(`<b>${fmt(st.n)} → ${fmt(I.res)}</b>. ${pick(K.PRAISE)}`,'yes');});}
  function gen(){const ke=st.ke;let n=rand(100,9999);if(Math.random()<.25){const u=U[ke];n=Math.floor(n/u)*u+u/2;if(n>9999)n-=u;}return n;}
  const api={
    setOpt(o){o=o||{};if(o.n!=null)st.n=K.clamp(+o.n,0,9999);if(o.ke)st.ke=o.ke;st.k=0;setKe(st.ke);sN.set(st.n,true);build();
      K.say(`Bundarkan <b>${fmt(st.n)}</b> kepada <b>${st.ke} terdekat</b>. Tekan 👣 Langkah.`);},
    random(){st.n=gen();st.k=0;sN.set(st.n,true);build();K.say(`Nombor baharu <b>${fmt(st.n)}</b>. Ke mana bola akan bergolek?`);},
    step(){if(st.k>=3){K.say('Sudah selesai. Tukar nombor atau pilih tempat lain.','yes');return;}st.k++;
      if(st.k===3){paintSteps();roll();}else build();
      if(st.k===1)K.say(`Lihat digit <b>${PN[info().dn]}</b> (bertanda bulatan).`);},
    reset(){st.k=0;build();},
    challenge(){const ke=pick(['puluh','ratus','ribu']),u=U[ke];let n=rand(100,9999);if(Math.random()<.3){n=Math.floor(n/u)*u+u/2;if(n>9999)n-=u;}
      const res=Math.floor(n/u)*u+((n%u)*2>=u?u:0);
      K.ask({q:`Bundarkan <b style="font-size:1.3em">${fmt(n)}</b> kepada <b>${ke} terdekat</b>.`,ans:res,hint:`Lihat digit ${NEXT[ke]}. 5 atau lebih → tambah 1; kurang daripada 5 → kekal.`,reveal:fmt(res),
        next:()=>api.challenge(),onReveal:()=>{st.n=n;st.ke=ke;st.k=0;setKe(ke);sN.set(n,true);build();}});}
  };
  return api;
};

/* ===================================================================== */
SC.u1pola=function(opt,K){css();
  const {el,fmt,rand,pick}=K;const N=6;
  const st={mula:4206,lompat:6,arah:'turun',hilang:[2,4],shown:[],done:false};
  const pat=el('div',{class:'u1-pat'});const train=el('div',{class:'u1-train'});const stepsB=el('div',{class:'mk-steps'});
  K.root.append(pat,K.card('Kereta api nombor',train),stepsB);
  const sM=K.stepper('Mula',{min:0,max:10000,val:st.mula,fn:v=>{st.mula=v;reset0();}});
  const sL=K.stepper('Lompat',{values:LOMPAT,val:st.lompat,fn:v=>{st.lompat=v;fix();reset0();}});
  const setA=K.seg([['naik','⬆ Menaik'],['turun','⬇ Menurun']],st.arah,v=>{st.arah=v;fix();reset0();});
  K.btn('🙈 Sorok gerabak',()=>{st.hilang=randHide();st.shown=[];build();K.say('Beberapa gerabak disorok. Cari nombornya, kemudian tekan 👣 Langkah.');});
  function fix(){const span=(N-1)*st.lompat;if(st.arah==='naik'){sM.setMin(0);sM.setMax(10000-span);}else{sM.setMax(10000);sM.setMin(span);}st.mula=sM.get();}
  function reset0(){st.shown=[];st.done=false;build();}
  const val=i=>st.mula+(st.arah==='naik'?1:-1)*i*st.lompat;
  const name=()=>(st.arah==='naik'?'menaik ':'menurun ')+mkWord(st.lompat);
  function randHide(){const k=rand(2,3);return K.shuffle([1,2,3,4,5]).slice(0,k).sort((a,b)=>a-b);}
  const known=i=>!st.hilang.includes(i)||st.shown.includes(i);
  function build(animIdx){K.cancel();train.replaceChildren(el('span',{class:'u1-eng','aria-hidden':'true',text:'🚂'}));
    const cols=['ratus','puluh','ribu','sa'];const sign=st.arah==='naik'?'+':'−';
    for(let i=0;i<N;i++){const unit=el("span",{class:"u1-unit"});train.append(unit);if(i){const lk=el('span',{class:'u1-link pv-'+(st.arah==='naik'?'puluh':'ratus')});const b=el('b',{text:sign+fmt(st.lompat)});if(!(known(i)&&known(i-1)))b.classList.add('hid');lk.append(b);unit.append(lk);}
      const kn=known(i);const c=el('div',{class:'u1-car pv-'+cols[i%4]+(kn?'':' miss')+(animIdx===i?' new':'')},el('span',{class:'ix',text:'gerabak '+(i+1)}),kn?fmt(val(i)):"?");unit.append(c);}
    const left=st.hilang.filter(i=>!st.shown.includes(i));
    pat.innerHTML=left.length?'Pola nombor: <span>?</span>':'Pola nombor: <span>'+name()+'</span>';
    const tot=st.hilang.length+1;
    K.stepLabel(st.done?'✅ Selesai':'👣 Langkah '+(st.shown.length+1)+'/'+tot);
    if(!st.shown.length&&!st.done)stepsB.innerHTML=st.hilang.length?`Ada <b>${st.hilang.length}</b> gerabak yang hilang. Cari beza dua nombor bersebelahan, kemudian tekan <b>👣 Langkah</b>.`:'Semua gerabak kelihatan. Tekan <b>👣 Langkah</b> untuk menyatakan pola, atau <b>🙈 Sorok gerabak</b>.';}
  const api={
    setOpt(o){o=o||{};if(o.lompat!=null)st.lompat=LOMPAT.includes(+o.lompat)?+o.lompat:6;if(o.arah)st.arah=o.arah;sL.set(st.lompat,true);setA(st.arah);
      if(o.mula!=null)st.mula=+o.mula;sM.set(st.mula,true);fix();sM.set(st.mula,true);st.mula=sM.get();
      st.hilang=Array.isArray(o.hilang)?o.hilang.filter(i=>i>0&&i<N):(o.mula!=null?[]:st.hilang);st.shown=[];st.done=false;build();
      K.say(`Kereta api bermula di <b>${fmt(st.mula)}</b>. Setiap gerabak ${st.arah==='naik'?'bertambah':'berkurang'} <b>${fmt(st.lompat)}</b>.`);},
    random(){st.lompat=pick(LOMPAT);st.arah=pick(['naik','turun']);sL.set(st.lompat,true);setA(st.arah);
      const span=5*st.lompat;st.mula=st.arah==='naik'?rand(0,10000-span):rand(span,10000);if(st.lompat>=100&&Math.random()<.5)st.mula=st.mula-st.mula%10;
      fix();sM.set(st.mula,true);st.hilang=randHide();st.shown=[];st.done=false;build();K.say('Kereta api baharu! Cari nombor gerabak yang hilang.');},
    step(){const left=st.hilang.filter(i=>!st.shown.includes(i));
      if(left.length){const i=left[0];st.shown.push(i);
        const ref=known(i-1)?i-1:i+1,sgn=(st.arah==='naik')===(ref<i)?'+':'−';build(i);
        stepsB.innerHTML=`<span class="k">${st.shown.length}/${st.hilang.length+1}</span>Gerabak ${i+1}: ${fmt(val(ref))} ${sgn} ${fmt(st.lompat)} = <b>${fmt(val(i))}</b>`;
        K.say(`Gerabak ${i+1} ialah <b>${fmt(val(i))}</b>.`,'yes');return;}
      if(st.done){K.say('Semua sudah lengkap. Tekan 🎲 Contoh baharu.','yes');return;}
      st.done=true;build();stepsB.innerHTML=`<span class="k">✓</span>Nombor semakin ${st.arah==='naik'?'besar':'kecil'} sebanyak ${fmt(st.lompat)}. Pola nombor: <b>${name()}</b>.`;
      K.say(`Pola nombor <b>${name()}</b>. ${pick(K.PRAISE)}`,'yes');},
    reset(){st.shown=[];st.done=false;build();},
    challenge(){const l=pick(LOMPAT),a=pick(['naik','turun']),span=5*l,m=a==='naik'?rand(0,10000-span):rand(span,10000);
      const v=i=>m+(a==='naik'?1:-1)*i*l;const type=Math.random()<.65?'isi':'pola';
      if(type==='isi'){const h=rand(1,5);const seq=[0,1,2,3,4,5].map(i=>i===h?'<b style="color:var(--op-sub)">?</b>':fmt(v(i))).join(', ');
        K.ask({q:`Lengkapkan rangkaian nombor:<br>${seq}`,ans:v(h),hint:`Cari beza dua nombor bersebelahan (${fmt(l)}).`,reveal:fmt(v(h)),next:()=>api.challenge(),
          onReveal:()=>{api.setOpt({mula:m,lompat:l,arah:a,hilang:[h]});}});}
      else{const w=(a==='naik'?'menaik ':'menurun ')+mkWord(l);const alt=[(a==='naik'?'menurun ':'menaik ')+mkWord(l),(a==='naik'?'menaik ':'menurun ')+mkWord(LOMPAT[(LOMPAT.indexOf(l)+3)%LOMPAT.length])];
        K.ask({q:`Nyatakan pola nombor:<br>${[0,1,2,3].map(i=>fmt(v(i))).join(', ')}`,ans:w,choices:K.shuffle([w,...alt]),sayQ:'Pilih pola nombor yang betul.',hint:'Adakah nombor semakin besar atau semakin kecil? Berapakah bezanya?',reveal:w,next:()=>api.challenge(),
          onReveal:()=>{api.setOpt({mula:m,lompat:l,arah:a,hilang:[]});api.step();}});}}
  };
  return api;
};

/* ===================================================================== */
SC.u1banding=function(opt,K){css();
  const {el,fmt,rand,pick}=K;
  const st={mode:'banding',a:4793,b:4256,nums:[2351,2513,2135,2531],arah:'naik',k:0};
  const top=el('div',{class:'mk-row'});const main=el('div',{class:'mk-col'});const stepsB=el('div',{class:'mk-steps'});
  K.root.append(top,main,stepsB);
  const setMode=K.seg([['banding','⚖️ Banding dua nombor'],['susun','🔢 Susun nombor']],st.mode,v=>{st.mode=v;st.k=0;layout();});
  let sA=null,sB=null,sgn=null,setArah=null,sNs=[];
  function layout(){top.replaceChildren();sNs=[];
    if(st.mode==='banding'){sA=K.stepper('',{min:0,max:10000,val:st.a,big:true,into:top,fn:v=>{st.a=v;st.k=0;build();}});
      sgn=el('span',{class:'u1-sign',text:'?'});top.append(sgn);
      sB=K.stepper('',{min:0,max:10000,val:st.b,big:true,into:top,fn:v=>{st.b=v;st.k=0;build();}});}
    else{const r=el('div',{class:'mk-row'});st.nums.forEach((x,i)=>{const s=K.stepper(String.fromCharCode(65+i),{min:0,max:10000,val:x,into:r,fn:v=>{st.nums[i]=v;st.k=0;build();}});sNs.push(s);});
      const sg=el('div',{class:'mk-row'});setArah=K.seg([['naik','Tertib menaik'],['turun','Tertib menurun']],st.arah,v=>{st.arah=v;st.k=0;build();},sg);
      top.append(el('div',{class:'mk-col'},r,sg));}
    build();}
  /* ---------- banding ---------- */
  function cmpSteps(a,b){const L=Math.max(String(a).length,String(b).length);const out=[];
    if(String(a).length!==String(b).length){const big=String(a).length>String(b).length?a:b,sm=big===a?b:a;
      out.push({col:-1,t:`${fmt(big)} mempunyai <b>${String(big).length} digit</b>, ${fmt(sm)} hanya <b>${String(sm).length} digit</b>. Nombor yang lebih banyak digit lebih besar.`,end:true});return out;}
    for(let p=L-1;p>=0;p--){const da=placeDigit(a,p),db=placeDigit(b,p);
      if(da===db){out.push({col:p,t:`Bandingkan digit <b>${PN[p]}</b>: ${da} dan ${db} sama. Teruskan ke tempat seterusnya.`});}
      else{out.push({col:p,t:`Bandingkan digit <b>${PN[p]}</b>: ${Math.max(da,db)} lebih besar daripada ${Math.min(da,db)}.`,end:true,win:da>db?'a':'b'});return out;}}
    out.push({col:-1,t:'Semua digit sama. Kedua-dua nombor <b>sama</b>.',end:true});return out;}
  const rel=(a,b)=>a>b?'>':a<b?'<':'=';
  const relW=(a,b)=>a>b?'lebih besar daripada':a<b?'lebih kecil daripada':'sama dengan';
  function balance(a,b){const W=520,H=230,cx=W/2,py=70,ang=a===b?0:(a>b?-12:12);
    const s=K.sv('svg',{class:'u1-bal',viewBox:`0 0 ${W} ${H}`,role:'img','aria-label':'Neraca: '+fmt(a)+' '+relW(a,b)+' '+fmt(b)});
    s.append(K.sv('path',{d:`M${cx-60} ${H-12} L${cx+60} ${H-12} L${cx+14} ${H-30} L${cx+8} ${py} L${cx-8} ${py} L${cx-14} ${H-30}Z`,fill:'var(--card-line)',stroke:'var(--paper-ink)','stroke-width':2}));
    const beam=K.sv('g');const arm=200;
    const pan=(x,v,c)=>{const g=K.sv('g',{class:'pan'});g.append(K.sv('line',{x1:x,y1:0,x2:x-48,y2:62,stroke:'var(--paper-muted)','stroke-width':2}),K.sv('line',{x1:x,y1:0,x2:x+48,y2:62,stroke:'var(--paper-muted)','stroke-width':2}),
        K.sv('path',{d:`M${x-62} 62 Q${x} 92 ${x+62} 62Z`,fill:c,stroke:'var(--paper-ink)','stroke-width':2}),K.sv('text',{x,y:52,'text-anchor':'middle','font-size':26,text:fmt(v)}));return g;};
    beam.append(K.sv('rect',{x:-arm-8,y:-6,width:2*arm+16,height:12,rx:6,fill:'var(--pv-ratus)'}));
    const pA=pan(-arm,a,'var(--pv-sa-s)'),pB=pan(arm,b,'var(--pv-puluh-s)');beam.append(pA,pB);
    beam.append(K.sv('circle',{cx:0,cy:0,r:10,fill:'var(--pv-pt)'}));
    beam.setAttribute('transform',`translate(${cx} ${py})`);s.append(beam);
    K.run(async()=>{await K.tween(700,x=>{const g=ang*x;beam.setAttribute('transform',`translate(${cx} ${py}) rotate(${g})`);pA.setAttribute('transform',`rotate(${-g} ${-arm} 0)`);pB.setAttribute('transform',`rotate(${-g} ${arm} 0)`);},x=>1-Math.pow(1-x,3)*Math.cos(x*9));});
    return s;}
  function buildBanding(){const a=st.a,b=st.b,S=cmpSteps(a,b),k=st.k;sgn.textContent=rel(a,b);sgn.className='u1-sign done';
    const L=Math.max(String(a).length,String(b).length,4);const ps=[...Array(L).keys()].reverse();
    const t=el('table',{class:'u1-cmp'});const hr=el('tr',{},el('th',{class:'nm'}));ps.forEach(p=>hr.append(el('th',{class:'pv-'+PC[p],text:PN[p]})));t.append(hr);
    const cur=k?S[k-1]:null;
    [['A',a],['B',b]].forEach(([nm,v])=>{const r=el('tr',{},el('td',{class:'nm',text:nm}));const sl=String(v).length;
      ps.forEach(p=>{const td=el('td',{class:'pv-'+PC[p],text:p<sl?String(placeDigit(v,p)):''});if(p>=sl)td.classList.add('e');
        if(cur&&cur.col===p){td.classList.add('col-on');if(cur.end&&cur.win===(nm==='A'?'a':'b'))td.classList.add('win');}r.append(td);});t.append(r);});
    main.replaceChildren(K.card('Bandingkan digit dari kiri (nilai tempat terbesar)',t),K.card('Neraca nombor',el("div",{class:"u1-svgw",style:{width:"19em"}},balance(a,b))),
      el('div',{class:'u1-words',html:`<b>${fmt(a)}</b> ${relW(a,b)} <b>${fmt(b)}</b> &nbsp; (${fmt(a)} ${rel(a,b)} ${fmt(b)})`}));
    K.stepLabel(k>=S.length?'✅ Selesai':'👣 Langkah '+(k+1)+'/'+S.length);
    stepsB.innerHTML=k?`<span class="k">${k}/${S.length}</span>`+cur.t+(cur.end?` Jadi <b>${fmt(a)} ${rel(a,b)} ${fmt(b)}</b>.`:''):'Mula membanding dari digit <b>paling kiri</b>. Tekan <b>👣 Langkah</b>.';
    return S.length;}
  /* ---------- susun ---------- */
  function sorted(){const it=st.nums.map((v,i)=>({v,i}));it.sort((x,y)=>st.arah==='naik'?x.v-y.v:y.v-x.v);return it;}
  function buildSusun(anim){const S=sorted(),k=st.k,lt=i=>String.fromCharCode(65+i);
    const orig=el('div',{class:'u1-sort'});st.nums.forEach((v,i)=>{const used=S.slice(0,k).some(x=>x.i===i);orig.append(el('span',{class:'u1-nc'+(used?' used':'')},el('small',{text:lt(i)}),fmt(v)));});
    const res=el('div',{class:'u1-sort'});S.forEach((x,j)=>{if(j)res.append(el('span',{class:'u1-arrow',text:'→'}));
      res.append(j<k?el('span',{class:'u1-nc'+(anim&&j===k-1?' new':'')},el('small',{text:lt(x.i)}),fmt(x.v)):el('span',{class:'u1-nc slot',text:'?'}));});
    const lo=Math.min(...st.nums),hi=Math.max(...st.nums),span=Math.max(10,hi-lo);const tick=[1,2,5,10,20,50,100,200,500,1000,2000].find(t=>span/t<=10)||1000;
    const min=Math.floor(lo/tick)*tick,max=Math.max(Math.ceil(hi/tick)*tick,min+tick);
    const nl=K.numberLine({min,max,tick,label:tick*((max-min)/tick>6?2:1),h:110});nl.style.width="30em";
    const cl=['var(--pv-sa)','var(--pv-ratus)','var(--pv-puluh)','var(--pv-ribu)','var(--pv-pt)'];
    st.nums.forEach((v,i)=>nl.mark(v,lt(i),cl[i%5]));
    main.replaceChildren(K.card('Nombor',orig),K.card('Tertib '+(st.arah==='naik'?'menaik (kecil → besar)':'menurun (besar → kecil)'),res),K.card('Garis nombor: nombor di kanan lebih besar',nl));
    K.stepLabel(k>=S.length?'✅ Selesai':'👣 Langkah '+(k+1)+'/'+S.length);
    if(!k)stepsB.innerHTML=`Cari nombor <b>${st.arah==='naik'?'paling kecil':'paling besar'}</b> dahulu. Bandingkan digit ribu, kemudian ratus, puluh dan sa. Tekan <b>👣 Langkah</b>.`;
    else{const x=S[k-1];stepsB.innerHTML=`<span class="k">${k}/${S.length}</span>`+(k===1?`Nombor ${st.arah==='naik'?'paling kecil':'paling besar'} ialah <b>${fmt(x.v)}</b>.`:k===S.length?`Akhir sekali <b>${fmt(x.v)}</b>. Tertib ${st.arah==='naik'?'menaik':'menurun'}: <b>${S.map(y=>fmt(y.v)).join(', ')}</b>.`:`Seterusnya <b>${fmt(x.v)}</b>.`);}
    return S.length;}
  let nS=0;
  function build(anim){K.cancel();nS=st.mode==='banding'?buildBanding():buildSusun(anim);}
  function genPair(){const a=rand(1000,9999);const r=Math.random();let b;
    if(r<.45){const p=rand(0,2);b=a+(rand(1,4)*(Math.random()<.5?-1:1))*PV[p];}else if(r<.6)b=rand(100,999);else if(r<.68)b=a;else b=a-a%1000+rand(0,999);
    return [a,K.clamp(b,0,10000)];}
  function genNums(n){const base=rand(1,8)*1000;const s=new Set();while(s.size<n){s.add(base+(Math.random()<.35?1000:0)+rand(0,9)*100+rand(0,9)*10+rand(0,9));}return [...s];}
  const api={
    setOpt(o){o=o||{};if(o.mode)st.mode=o.mode;if(o.a!=null)st.a=+o.a;if(o.b!=null)st.b=+o.b;if(Array.isArray(o.nums)&&o.nums.length>=2)st.nums=o.nums.slice(0,5).map(Number);if(o.arah)st.arah=o.arah;st.k=0;
      setMode(st.mode);layout();K.say(st.mode==='banding'?`Bandingkan <b>${fmt(st.a)}</b> dan <b>${fmt(st.b)}</b>. Neraca condong ke nombor yang lebih besar.`:`Susun nombor mengikut tertib <b>${st.arah==='naik'?'menaik':'menurun'}</b>.`);},
    random(){st.k=0;if(st.mode==='banding'){[st.a,st.b]=genPair();}else{st.nums=genNums(st.nums.length);st.arah=pick(['naik','turun']);}layout();K.say('Contoh baharu! Tekan 👣 Langkah untuk membanding.');},
    step(){if(st.k>=nS){K.say('Sudah selesai. Tekan 🎲 Contoh baharu.','yes');return;}st.k++;build(true);
      if(st.k>=nS)K.say(st.mode==='banding'?`<b>${fmt(st.a)} ${rel(st.a,st.b)} ${fmt(st.b)}</b>. ${pick(K.PRAISE)}`:`Tertib ${st.arah==='naik'?'menaik':'menurun'} siap! ${pick(K.PRAISE)}`,'yes');},
    reset(){st.k=0;build();},
    challenge(){if(Math.random()<.5){const [a,b]=genPair();
        K.ask({q:`Pilih simbol yang betul:<br><b style="font-size:1.3em">${fmt(a)} &nbsp;☐&nbsp; ${fmt(b)}</b>`,sayQ:'Pilih simbol yang betul.',ans:rel(a,b),choices:['&gt;','&lt;','='].map(x=>x),check:v=>v.replace('&gt;','>').replace('&lt;','<')===rel(a,b),hint:'Bandingkan digit dari kiri. > bermaksud lebih besar daripada.',reveal:rel(a,b).replace('<','&lt;').replace('>','&gt;'),
          next:()=>api.challenge(),onReveal:()=>{st.mode='banding';st.a=a;st.b=b;st.k=0;setMode('banding');layout();}});}
      else{const ns=genNums(4),ar=pick(['naik','turun']);const so=ns.slice().sort((x,y)=>ar==='naik'?x-y:y-x);const pos=rand(0,3);const ord=['pertama','kedua','ketiga','keempat'][pos];
        K.ask({q:`Susun mengikut tertib <b>${ar==='naik'?'menaik':'menurun'}</b>:<br><b>${ns.map(x=>fmt(x)).join(', ')}</b><br>Apakah nombor yang <b>${ord}</b>?`,sayQ:'Pilih nombor yang betul.',ans:so[pos],choices:K.shuffle(ns.map(x=>fmt(x))),check:v=>K.same(v,so[pos]),hint:`Tertib ${ar==='naik'?'menaik bermula dengan nombor paling kecil':'menurun bermula dengan nombor paling besar'}.`,reveal:fmt(so[pos]),
          next:()=>api.challenge(),onReveal:()=>{st.mode='susun';st.nums=ns;st.arah=ar;st.k=0;setMode('susun');layout();}});}}
  };
  return api;
};

/* ===================================================================== */
SC.u1anggar=function(opt,K){css();
  const {el,fmt,rand,pick}=K;
  const st={r:300,la:5,lb:10,s:600,k:0,pick:null};
  const COL=['#2F80ED','#E8384F','#21A35B','#F5C33B','#8C5BE8','#F2802E'];
  const jars=el('div',{class:'u1-jars'});const sent=el('div',{class:'mk-col'});const stepsB=el('div',{class:'mk-steps'});
  const jA=el('div',{class:'u1-jar mk-card'}),jB=el('div',{class:'u1-jar mk-card'});jars.append(jA,jB);
  const svA=el('div'),svB=el('div'),capA=el('div',{class:'cap'}),capB=el('div',{class:'cap'});
  const ctlA=el('div',{class:'mk-col'}),ctlB=el('div',{class:'mk-col'});
  jA.append(el('h3',{text:'Bekas A (rujukan)'}),svA,capA,ctlA);jB.append(el('h3',{text:'Bekas B'}),svB,capB,ctlB);
  K.root.append(jars,K.card(null,sent),stepsB);
  const sR=K.stepper('Guli',{min:50,max:2000,step:50,val:st.r,into:ctlA,fn:v=>{st.r=v;fresh();}});
  const sLA=K.stepper('Aras',{min:1,max:10,val:st.la,into:ctlA,fn:v=>{st.la=v;fresh();}});
  const sLB=K.stepper('Aras',{min:1,max:10,val:st.lb,into:ctlB,fn:v=>{st.lb=v;fresh();}});
  const sS=K.stepper('',{min:10,max:9000,step:10,val:st.s,into:null,fn:v=>{st.s=v;fresh();}});
  const WORDS=['kurang daripada','lebih kurang','lebih daripada'];
  const est=()=>st.r*st.lb/st.la;
  const estR=()=>Math.max(10,Math.round(est()/10)*10);
  const answer=()=>{const e=est();return Math.abs(e-st.s)<=0.1*st.s?'lebih kurang':e>st.s?'lebih daripada':'kurang daripada';};
  function jar(level,label){const W=165,H=210,x0=20,x1=130,yb=195,yt=45,lv=(yb-yt)/10;
    const s=K.sv('svg',{viewBox:`0 0 ${W} ${H}`,role:'img','aria-label':'Bekas berisi guli hingga aras '+level});
    s.append(K.sv('rect',{x:x0-6,y:yt-18,width:x1-x0+12,height:16,rx:6,fill:'var(--card-line)',stroke:'var(--paper-ink)','stroke-width':2}));
    const top=yb-level*lv;let row=0;
    for(let y=yb-7;y>=top+5;y-=11.5,row++){for(let x=x0+7+(row%2?6:0);x<=x1-6;x+=12.5){s.append(K.sv('circle',{cx:x,cy:y,r:5.8,fill:COL[(row*3+Math.round(x))%COL.length],stroke:'rgba(0,0,0,.25)','stroke-width':.8}));}}
    s.append(K.sv('rect',{x:x0,y:yt,width:x1-x0,height:yb-yt,rx:10,fill:'rgba(140,190,255,.12)',stroke:'var(--paper-ink)','stroke-width':3}));
    for(let i=1;i<=10;i++){const y=yb-i*lv;s.append(K.sv('line',{x1:x1,y1:y,x2:x1+(i%5?7:13),y2:y,stroke:'var(--paper-muted)','stroke-width':2}));if(i%5===0)s.append(K.sv('text',{x:x1+15,y:y+4,'font-size':11,fill:'var(--paper-muted)','font-family':'var(--display)',text:String(i)}));}
    s.append(K.sv('line',{x1:x0-4,y1:top,x2:x1+4,y2:top,stroke:'var(--pv-pt)','stroke-width':2.5,'stroke-dasharray':'6 4'}));
    if(label)s.append(K.sv('text',{x:(x0+x1)/2,y:Math.max(top-6,yt+14),'text-anchor':'middle','font-size':16,'font-weight':700,fill:'var(--pv-pt)','font-family':'var(--display)',text:label}));
    return s;}
  function fresh(){st.k=0;st.pick=null;build();}
  function build(){K.cancel();svA.replaceChildren(jar(st.la,''));svB.replaceChildren(jar(st.lb,''));
    capA.innerHTML=`${fmt(st.r)} biji guli`;capB.innerHTML=st.k>=2?`lebih kurang ${fmt(estR())} biji`:'? biji guli';
    const ans=answer();const done=st.k>=3||st.pick===ans;
    const blank=el('span',{class:'u1-blank',text:done?ans:(st.pick||'______')});
    const line=el('div',{class:'u1-say'},el('span',{text:'Bilangan guli dalam bekas B'}),blank,sS.el,el('span',{text:'biji.'}));
    const ch=el('div',{class:'u1-choice'});WORDS.forEach(w=>{const b=el('button',{type:'button',text:w});if(done&&w===ans)b.classList.add('ok');else if(st.pick===w&&w!==ans)b.classList.add('no');
      b.onclick=()=>{st.pick=w;if(w===ans){build();K.say(`<b>${pick(K.PRAISE)}</b> Bekas B ${ans} ${fmt(st.s)} biji guli.`,'yes');}else{build();K.say('Belum tepat. Bandingkan aras guli dalam kedua-dua bekas. Tekan 👣 Langkah untuk bantuan.','no');}};ch.append(b);});
    sent.replaceChildren(line,ch);
    K.stepLabel(st.k>=3?'✅ Selesai':'👣 Langkah '+(st.k+1)+'/3');
    const f=st.lb/st.la;let how;
    if(st.lb===st.la)how=`Aras guli sama tinggi, jadi bilangannya hampir sama: <b>lebih kurang ${fmt(st.r)}</b> biji.`;
    else if(Number.isInteger(f))how=`Bekas B berisi <b>${f} kali</b> ganda bekas A: ${Array(f).fill(fmt(st.r)).join(' + ')} = lebih kurang <b>${fmt(estR())}</b> biji.`;
    else if(Number.isInteger(1/f))how=`Bekas B berisi <b>1/${1/f}</b> daripada bekas A, jadi lebih kurang <b>${fmt(estR())}</b> biji.`;
    else how=`1 aras ≈ ${fmt(Math.round(st.r/st.la))} biji. Bekas B ada ${st.lb} aras ≈ <b>${fmt(estR())}</b> biji.`;
    const lines=[`Bekas A: <b>${st.la}</b> aras berisi <b>${fmt(st.r)}</b> biji. Bekas B: <b>${st.lb}</b> aras. Aras B ${st.lb>st.la?'lebih tinggi':st.lb<st.la?'lebih rendah':'sama'}.`,how,
      `Anggaran lebih kurang ${fmt(estR())} biji, berbanding ${fmt(st.s)} biji → <b>${ans} ${fmt(st.s)}</b> biji.`];
    stepsB.innerHTML=st.k?`<span class="k">${st.k}/3</span>`+lines[st.k-1]:'Gunakan bekas A sebagai <b>rujukan</b>. Pilih perkataan yang sesuai atau tekan <b>👣 Langkah</b>.';}
  function gen(){const r=pick([100,150,200,250,300,400,500,600,800,1000]),la=pick([2,3,4,5,5,5]);const lb=K.clamp(pick([la,la*2,la*2,1,la-1,la+1,10]),1,10);
    const e=Math.max(10,Math.round(r*lb/la/10)*10);const t=pick(['sama','besar','kecil']);
    let s=t==='sama'?e:t==='besar'?Math.round(e*pick([.4,.5])/10)*10:Math.round(e*pick([1.8,2])/10)*10;return {r,la,lb,s:K.clamp(s,10,9000)};}
  function apply(g){Object.assign(st,g);sR.set(st.r,true);sLA.set(st.la,true);sLB.set(st.lb,true);sS.set(st.s,true);fresh();}
  const api={
    setOpt(o){o=o||{};const g={};['r','la','lb','s'].forEach(k=>{if(o[k]!=null)g[k]=+o[k];});apply(g);
      K.say('Bekas A ialah <b>rujukan</b>. Berapakah anggaran guli dalam bekas B?');},
    random(){apply(gen());K.say('Contoh baharu! Bandingkan aras guli.');},
    step(){if(st.k>=3){K.say('Sudah selesai. Tekan 🎲 Contoh baharu.','yes');return;}st.k++;build();if(st.k===3)K.say(`Bekas B <b>${answer()} ${fmt(st.s)}</b> biji guli.`,'yes');},
    reset(){fresh();},
    challenge(){const g=gen();const e=Math.max(10,Math.round(g.r*g.lb/g.la/10)*10),ans=Math.abs(g.r*g.lb/g.la-g.s)<=0.1*g.s?'lebih kurang':g.r*g.lb/g.la>g.s?'lebih daripada':'kurang daripada';
      const q=el('div',{class:'mk-col'});const row=el('div',{class:'mk-row'});const mini=(lv,t)=>{const d=el('div',{class:'u1-jar',style:{fontSize:'.62em'}});d.append(jar(lv,''),el('div',{class:'cap',text:t}));return d;};
      row.append(mini(g.la,'A: '+fmt(g.r)+' biji'),mini(g.lb,'B: ?'));q.append(row,el('div',{html:`Bilangan guli dalam bekas B ialah ____ ${fmt(g.s)} biji.`}));
      K.ask({q,ans,choices:WORDS,sayQ:'Bandingkan aras guli, kemudian pilih perkataan yang betul.',hint:'Bandingkan aras B dengan aras A. Dua kali tinggi → dua kali banyak.',reveal:`${ans} ${fmt(g.s)} (anggaran lebih kurang ${fmt(e)})`,
        next:()=>api.challenge(),onReveal:()=>{apply(g);st.k=3;build();}});}
  };
  return api;
};
})();
