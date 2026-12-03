/* ================= MAKMAL UNIT 3: PECAHAN, PERPULUHAN DAN PERATUS =================
   u3piza       Piza Pecahan        so:{a, b, view:'piza'|'jalur'|'kumpulan'}   a = pengangka (0–3b), b = penyebut (2–10)
                                      pecahan wajar, tak wajar, nombor bercampur; klik kepingan untuk mewarna
   u3setara     Pecahan Setara      so:{a, b, k, mode:'setara'|'mudah'}  darab (penyebut hasil hingga 10) / bahagi (bentuk termudah)
   u3tambah     Tambah & Tolak      so:{op:'+'|'-', a, b, c, d, view:'jalur'|'piza'}  a/b ± c/d (penyebut sama atau 2–4,6,8,10; 3–6,9; 5–10; 4–8)
   u3petak      Petak Seratus       so:{n:0–100, mode:'semua'|'perpuluhan'|'peratus'}  pecahan perseratus = perpuluhan = peratus
   u3perpuluhan Kira Perpuluhan     so:{op:'+'|'-'|'banding', a, b}  a, b = 0.01–0.99 (bentuk lazim dp 2, petak seratus, garis nombor)
   Pecahan bertingkat: fr(n,d) / frH(n,d) (kelas u3-fr). */
(function(){
'use strict';
const SC=window.__SCENES;if(!SC)return;
const DEN={2:'perdua',3:'pertiga',4:'perempat',5:'perlima',6:'perenam',7:'pertujuh',8:'perlapan',9:'persembilan',10:'persepuluh',100:'perseratus'};
const D=['sifar','satu','dua','tiga','empat','lima','enam','tujuh','lapan','sembilan'];
const PAIR={2:[4,6,8,10],3:[6,9],4:[2,8],5:[10],6:[2,3],7:[],8:[2,4],9:[3],10:[2,5]};
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){const t=a%b;a=b;b=t;}return a||1;};
const fmtD=x=>String(+(+x).toFixed(2));
const PIZ='#F6C445',PEP='#D8432E',CRUST='#D98A3D',CA='var(--pv-sa)',CB='var(--pv-ratus)';
function css(){if(document.getElementById('mku3'))return;const s=document.createElement('style');s.id='mku3';s.textContent=`
.u3-fr{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.05;font-variant-numeric:tabular-nums;margin:0 .08em;font-weight:700}
.u3-fr>i{font-style:normal;padding:0 .2em;white-space:nowrap}
.u3-fr>i:first-child{border-bottom:.1em solid currentColor}
.u3-mix{display:inline-flex;align-items:center;gap:.06em;font-weight:700}
.u3-big{font-size:2.3em;color:var(--pv-ratus);line-height:1}
.u3-fbox{display:grid;grid-template-columns:auto auto;align-items:center;gap:.12em .4em;background:var(--card);border:2px solid var(--card-line);border-radius:18px;padding:.35em .6em;box-shadow:var(--mk-shadow)}
.u3-fbox hr{grid-column:2;width:100%;border:0;border-top:.18em solid var(--paper-ink);margin:.05em 0}
.u3-fl{font-size:.7em;font-weight:600;color:var(--paper-muted);text-align:right}
.u3-chip{display:inline-block;font-weight:700;font-size:.82em;border-radius:999px;padding:.15em .75em;background:var(--pv-puluh-s);color:var(--pv-puluh);border:2px solid var(--pv-puluh);text-align:center}
.u3-chip.tw{background:var(--pv-ribu-s);color:var(--pv-ribu);border-color:var(--pv-ribu)}
.u3-chip.z{background:var(--paper);color:var(--paper-muted);border-color:var(--card-line)}
.u3-words{font-size:1em;color:var(--paper-muted);font-weight:600;text-align:center}
.u3-piz{width:7.6em;height:7.6em;overflow:visible;flex:none}
.u3-piz.sm{width:5.6em;height:5.6em}
.u3-bar{width:17em;max-width:100%;height:auto;overflow:visible;display:block}
.u3-bar.wd{width:20em}
.u3-pc{cursor:pointer}
.u3-pc .b{transition:fill .25s}
.u3-pop{animation:u3pop .45s cubic-bezier(.3,1.6,.6,1);transform-box:fill-box;transform-origin:center}
@keyframes u3pop{0%{transform:scale(.55)}100%{transform:none}}
.u3-out .b{opacity:.35}
.u3-x{display:none;stroke:var(--op-sub);stroke-width:3.5;stroke-linecap:round}
.u3-out .u3-x{display:inline}
.u3-ics{display:flex;flex-wrap:wrap;gap:.15em;justify-content:center;max-width:16em}
.u3-ic{font-size:1.6em;cursor:pointer;transition:opacity .2s,filter .2s;line-height:1.15;user-select:none}
.u3-ic.off{opacity:.22;filter:grayscale(1)}
.u3-grid{width:11.5em;height:11.5em;touch-action:none;cursor:pointer;user-select:none;-webkit-user-select:none;display:block}
.u3-grid.sm{width:7.2em;height:7.2em;cursor:default;touch-action:auto}
.u3-faces{display:flex;flex-wrap:wrap;gap:.5em;justify-content:center}
.u3-face{min-width:6em;max-width:7.6em;flex:1 1 6em;padding:.5em .5em!important;text-align:center;border-top:.35em solid var(--c)!important}
.u3-face .v{font-size:1.55em;font-weight:700;color:var(--c);line-height:1.15}
.u3-face .w{font-size:.72em;color:var(--paper-muted);font-weight:600;max-width:11em;margin:.2em auto 0}
.u3-face h3{margin:0 0 .2em!important}
.u3-oprow{display:grid;grid-template-columns:auto auto auto;gap:.45em .55em;align-items:center;justify-items:start}
.u3-oprow .s{font-size:1.5em;font-weight:700;justify-self:center}
.u3-oprow .lab{font-size:1.35em;justify-self:center}
.u3-dpv{border-collapse:separate;border-spacing:3px;text-align:center}
.u3-dpv th{font-size:.62em;font-weight:600;color:#fff;background:var(--c);border-radius:8px 8px 3px 3px;padding:.2em .45em}
.u3-dpv td{font-size:1.25em;font-weight:700;background:var(--cs);border-radius:3px 3px 8px 8px;padding:.05em .5em}
.u3-dpv .dot th,.u3-dpv .dot td{background:none;color:var(--paper-ink);padding:0}
.u3-fam{display:flex;flex-wrap:wrap;gap:.3em;align-items:center;justify-content:center;font-size:1.15em}
.u3-fam .on{background:var(--pv-sa-s);border-radius:10px;outline:2px solid var(--pv-sa)}
.u3-cmp{font-size:1.5em;font-weight:700;display:flex;gap:.4em;align-items:center;justify-content:center;flex-wrap:wrap}
.u3-cmp .sym{color:var(--op-div);font-size:1.2em}
.u3-gl{font-weight:700;text-align:center;margin-top:.2em}
.mk-askc .u3-grid.sm{width:7.5em;height:7.5em}
.mk-askc .u3-piz{width:6em;height:6em}
`;document.head.append(s);}

/* ---------- pembantu pecahan ---------- */
function frH(n,d){return `<span class="u3-fr"><i>${n}</i><i>${d}</i></span>`;}
function fr(K,n,d,style){const e=K.el('span',{class:'u3-fr',html:`<i>${n}</i><i>${d}</i>`});if(style)Object.assign(e.style,style);return e;}
function mixH(w,n,d){return n?`<span class="u3-mix">${w}${frH(n,d)}</span>`:String(w);}
function fracWords(K,n,d){return K.words(n)+' '+DEN[d];}
function decWords(c){if(c>=100)return 'satu';const t=Math.floor(c/10),o=c%10;return 'sifar perpuluhan '+D[t]+(o?' '+D[o]:'');}
function decStr(c){return c>=100?'1':fmtD(c/100);}
/* bentuk termudah sebagai teks html */
function simpH(n,d){if(n===0)return '0';if(n%d===0)return String(n/d);const g=gcd(n,d);return frH(n/g,d/g);}
function parseFrac(s){const m=String(s).replace(/[\s ]/g,'').match(/^(\d+)\/(\d+)$/);return m?[+m[1],+m[2]]:null;}

/* ---------- bentuk: piza / jalur (kepingan boleh diwarna, dilabel, dipangkah) ---------- */
function shape(K,kind,parts,o){o=o||{};const {sv}=K;const P=[];let svg;
  if(kind==='piza'){const R=50;svg=sv('svg',{class:'u3-piz'+(o.sm?' sm':''),viewBox:'-58 -58 116 116',role:'img','aria-label':'Piza '+parts+' bahagian'});
    svg.append(sv('circle',{r:R+6,fill:CRUST}),sv('circle',{r:R+1.5,fill:'#B86B26'}));
    for(let i=0;i<parts;i++){const g=sv('g',{class:'u3-pc'});let b,cx=0,cy=0,x1,y1,x2,y2;
      if(parts===1){b=sv('circle',{class:'b',r:R,stroke:'#8A4B16','stroke-width':1.2});x1=-14;y1=-14;x2=14;y2=14;}
      else{const a0=(-90+i*360/parts)*Math.PI/180,a1=(-90+(i+1)*360/parts)*Math.PI/180,am=(a0+a1)/2;
        b=sv('path',{class:'b',d:`M0 0 L${(R*Math.cos(a0)).toFixed(2)} ${(R*Math.sin(a0)).toFixed(2)} A${R} ${R} 0 0 1 ${(R*Math.cos(a1)).toFixed(2)} ${(R*Math.sin(a1)).toFixed(2)}Z`,stroke:'#8A4B16','stroke-width':1.2,'stroke-linejoin':'round'});
        const rr=parts<=2?R*.48:R*.6;cx=rr*Math.cos(am);cy=rr*Math.sin(am);const q=parts>6?7:10;x1=cx-q;y1=cy-q;x2=cx+q;y2=cy+q;}
      const pr=parts>7?4:parts>4?5.5:7;
      const pep=sv('g',{},sv('circle',{cx:cx,cy:cy+(parts>5?0:-5),r:pr,fill:PEP}),parts<=5?sv('circle',{cx:cx+7,cy:cy+6,r:pr*.75,fill:PEP}):null);
      const txt=sv('text',{x:cx,y:cy+5,'text-anchor':'middle','font-size':parts>7?11:14,'font-weight':700,fill:'#1A2433',stroke:'#fff','stroke-width':3,'paint-order':'stroke'});
      const x=sv('g',{class:'u3-x'},sv('line',{x1,y1,x2,y2}),sv('line',{x1,y1:y2,x2,y2:y1}));
      g.append(b,pep,txt,x);svg.append(g);P.push({g,b,pep,txt});}
  }else{const W=o.w||300,H=o.h||46;svg=sv('svg',{class:'u3-bar'+(o.wd?' wd':''),viewBox:`-2 -2 ${W+4} ${H+4}`,role:'img','aria-label':'Jalur '+parts+' bahagian'});
    for(let i=0;i<parts;i++){const x=i*W/parts,w=W/parts;const g=sv('g',{class:'u3-pc'});
      const b=sv('rect',{class:'b',x:x,y:0,width:w,height:H,stroke:'var(--paper-ink)','stroke-width':1.6,rx:i===0||i===parts-1?3:0});
      const txt=sv('text',{x:x+w/2,y:H/2+6,'text-anchor':'middle','font-size':parts>8?14:17,'font-weight':700,fill:'#1A2433',stroke:'#fff','stroke-width':3,'paint-order':'stroke'});
      const q=Math.min(w*.32,14);const x0=sv('g',{class:'u3-x'},sv('line',{x1:x+w/2-q,y1:H/2-q,x2:x+w/2+q,y2:H/2+q}),sv('line',{x1:x+w/2-q,y1:H/2+q,x2:x+w/2+q,y2:H/2-q}));
      g.append(b,txt,x0);svg.append(g);P.push({g,b,txt,pep:null});}
  }
  const api={el:svg,P,n:parts,
    fill(i,c,anim){const p=P[i];if(!p)return;p.b.setAttribute('fill',c||'var(--card)');if(p.pep)p.pep.style.display=c===PIZ?'':'none';
      if(anim){p.g.classList.remove('u3-pop');void p.g.getBoundingClientRect();p.g.classList.add('u3-pop');}},
    label(i,t){if(P[i])P[i].txt.textContent=t==null?'':String(t);},
    out(i,on){if(P[i])P[i].g.classList.toggle('u3-out',!!on);},
    click(fn){P.forEach((p,i)=>p.g.addEventListener('click',()=>fn(i)));}};
  for(let i=0;i<parts;i++)api.fill(i,null);
  return api;}

/* ---------- petak seratus (isi ikut lajur, atas ke bawah, kiri ke kanan) ---------- */
function grid100(K,o){o=o||{};const {sv}=K;const C=20,M=3;
  const svg=sv('svg',{class:'u3-grid'+(o.sm?' sm':''),viewBox:`0 0 ${C*10+M*2} ${C*10+M*2}`,role:'img','aria-label':'Petak seratus'});
  const cells=[],xs=[];
  for(let i=0;i<100;i++){const col=Math.floor(i/10),row=i%10;const r=sv('rect',{x:M+col*C,y:M+row*C,width:C,height:C,fill:'var(--card)',stroke:'var(--paper-muted)','stroke-opacity':.55,'stroke-width':1});
    cells.push(r);svg.append(r);}
  for(let i=0;i<100;i++){const col=Math.floor(i/10),row=i%10,x=M+col*C+C/2,y=M+row*C+C/2;const g=sv('g',{stroke:'var(--op-sub)','stroke-width':3,'stroke-linecap':'round'},sv('line',{x1:x-6,y1:y-6,x2:x+6,y2:y+6}),sv('line',{x1:x-6,y1:y+6,x2:x+6,y2:y-6}));g.style.display='none';xs.push(g);svg.append(g);}
  for(let k=1;k<10;k++)svg.append(sv('line',{x1:M+k*C,y1:M,x2:M+k*C,y2:M+10*C,stroke:'var(--paper-ink)','stroke-opacity':.35,'stroke-width':1.4}));
  svg.append(sv('rect',{x:M,y:M,width:C*10,height:C*10,fill:'none',stroke:'var(--paper-ink)','stroke-width':2.4,rx:2}));
  const api={el:svg,
    paint(fn,xfn){for(let i=0;i<100;i++){cells[i].setAttribute('fill',fn(i)||'var(--card)');xs[i].style.display=xfn&&xfn(i)?'':'none';}},
    pick(fn){let down=false;
      const idx=e=>{const pt=svg.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const m=svg.getScreenCTM();if(!m)return -1;const p=pt.matrixTransform(m.inverse());
        const col=Math.floor((p.x-M)/C),row=Math.floor((p.y-M)/C);if(col<0||col>9||row<0||row>9)return -1;return col*10+row;};
      svg.addEventListener('pointerdown',e=>{const i=idx(e);if(i<0)return;down=true;try{svg.setPointerCapture(e.pointerId);}catch(x){}fn(i,true);e.preventDefault();});
      svg.addEventListener('pointermove',e=>{if(!down)return;const i=idx(e);if(i>=0)fn(i,false);});
      ['pointerup','pointercancel','lostpointercapture'].forEach(ev=>svg.addEventListener(ev,()=>{down=false;}));}};
  api.paint(()=>null);return api;}

function dpvTable(K,c){const t=K.el('table',{class:'u3-dpv'});const s=decStr(c).split('.');const ip=s[0],dd=(s[1]||'').padEnd(2,'0');
  t.innerHTML=`<tr><th class="pv-sa" style="background:var(--pv-sa)">sa</th><th class="dot"></th><th style="background:var(--pv-pt)">persepuluh</th><th style="background:var(--pv-ratus)">perseratus</th></tr>`+
    `<tr><td class="pv-sa">${ip}</td><td class="dot" style="background:none">.</td><td class="pv-pt">${dd[0]}</td><td class="pv-ratus">${dd[1]}</td></tr>`;return t;}

/* ================= 1. PIZA PECAHAN ================= */
SC.u3piza=function(opt,K){css();const {el}=K;
  const st={a:3,b:5,view:'piza'};let cnt=-1,busy=false;const on=f=>v=>{if(!busy)f(v);};
  const top=el('div',{class:'mk-row'});K.root.append(top);
  const fc=el('div',{class:'u3-fbox'});top.append(fc);
  fc.append(el('span',{class:'u3-fl',text:'pengangka'}));
  const sa=K.stepper('',{min:0,max:15,val:st.a,big:true,into:fc,fn:on(v=>{st.a=v;cnt=-1;draw();})});
  fc.append(el('span'),el('hr'));
  fc.append(el('span',{class:'u3-fl',text:'penyebut'}));
  const sb=K.stepper('',{min:2,max:10,val:st.b,big:true,into:fc,fn:on(v=>{st.b=v;st.a=Math.min(st.a,3*v);cnt=-1;sync();draw();})});
  const info=el('div',{class:'mk-col'});top.append(info);
  const view=el('div',{class:'mk-col'});K.root.append(view);
  const setView=K.seg([['piza','🍕 Piza'],['jalur','▬ Jalur'],['kumpulan','🍎 Kumpulan']],st.view,v=>{st.view=v;cnt=-1;draw();});
  let icon='🍎';
  function sync(){busy=true;sb.set(st.b,true);sa.setMax(3*st.b);sa.set(st.a,true);busy=false;}
  function kind(){const {a,b}=st;
    if(a===0)return ['z','Sifar: tiada bahagian'];
    if(a<b)return ['','Pecahan wajar (pengangka < penyebut)'];
    if(a%b===0)return ['tw',`Pecahan tak wajar = ${a/b} (nombor bulat)`];
    return ['tw',`Pecahan tak wajar = nombor bercampur`];}
  function setA(v){st.a=K.clamp(v,0,3*st.b);cnt=-1;sync();draw();}
  function draw(){const {a,b}=st;const w=Math.floor(a/b),r=a%b,nS=Math.max(1,Math.ceil(a/b));
    const [kc,kt]=kind();
    const big=el('div',{class:'u3-big',html:frH(a,b)+(a>b&&r?' = '+mixH(w,r,b):a>=b&&a>0&&!r?' = '+w:'')});
    info.replaceChildren(big,el('div',{class:'u3-words',text:fracWords(K,a,b)}),el('span',{class:'u3-chip '+kc,text:kt}));
    let vis;
    if(st.view==='kumpulan'){vis=el('div',{class:'mk-row'});
      for(let s=0;s<nS;s++){const box=el('div',{class:'u3-ics'});for(let i=0;i<b;i++){const idx=s*b+i;
          const ic=el('span',{class:'u3-ic'+(idx<a?'':' off'),text:icon,role:'button','aria-label':'objek '+(idx+1)});ic.onclick=()=>setA(idx+1===a?idx:idx+1);box.append(ic);}
        vis.append(K.card(nS>1?'Kumpulan '+(s+1):'1 kumpulan = '+b+' objek',box));}
    }else{vis=el('div',{class:st.view==='piza'?'mk-row':'mk-col'});
      for(let s=0;s<nS;s++){const sh=shape(K,st.view,b);
        for(let i=0;i<b;i++){const idx=s*b+i;sh.fill(i,idx<a?(st.view==='piza'?PIZ:CA):null);if(cnt>=0&&idx<cnt)sh.label(i,idx+1);}
        sh.click(i=>{const idx=s*b+i;setA(idx+1===a?idx:idx+1);});vis.append(sh.el);}}
    view.replaceChildren(K.card(st.view==='kumpulan'?(a>b?`${a} objek berwarna (setiap kumpulan ${b} objek)`:`${a} daripada ${b} objek berwarna`):`${a} bahagian berwarna, setiap 1 keseluruhan ada ${b} bahagian sama besar`,vis),
      el('p',{class:'mk-note',html:'Klik kepingan untuk mewarna. <b>Penyebut</b> = bilangan bahagian sama besar dalam satu keseluruhan. <b>Pengangka</b> = bilangan bahagian yang diambil.'}));
    if(cnt<0){K.stepLabel('👣 Kira 1/'+Math.max(1,a));
      K.say(a>b&&r?`${frH(a,b)} ialah pecahan tak wajar. Ada <b>${w}</b> keseluruhan dan <b>${frH(r,b)}</b>, jadi ${frH(a,b)} = <b>${mixH(w,r,b)}</b>.`
        :a===0?'Tiada bahagian berwarna. Tekan <b>+</b> pada pengangka.':`<b>${a}</b> daripada <b>${b}</b> bahagian sama besar berwarna: ${frH(a,b)} (${fracWords(K,a,b)}).`);}}
  const api={
    setOpt(o){o=o||{};if(o.b!=null)st.b=K.clamp(o.b,2,10);if(o.a!=null)st.a=K.clamp(o.a,0,3*st.b);else st.a=Math.min(st.a,3*st.b);
      if(o.view)st.view=o.view;icon=K.pick(['🍎','🍊','🧁','⭐','🍬','🎈']);setView(st.view);cnt=-1;sync();draw();},
    random(){st.b=K.rand(2,10);st.a=Math.random()<.72?K.rand(1,st.b-1):K.rand(st.b+1,2*st.b);icon=K.pick(['🍎','🍊','🧁','⭐','🍬','🎈']);cnt=-1;sync();draw();},
    step(){const {a,b}=st;if(a===0){K.say('Tiada bahagian untuk dikira.');return;}
      if(cnt<0||cnt>=a)cnt=0;cnt++;draw();
      K.stepLabel(cnt>=a?'✅ Selesai':'👣 Kira '+(cnt+1)+'/'+a);
      K.say(cnt<a?`Kira bahagian berwarna: <b>${cnt}</b> ${DEN[b]}…`:`Ada <b>${a}</b> bahagian ${DEN[b]}. Jadi pecahannya ialah <b>${frH(a,b)}</b>.`,cnt>=a?'yes':null);},
    reset(){st.a=0;cnt=-1;sync();draw();},
    challenge(){const b=K.rand(2,10),a=Math.random()<.75?K.rand(1,b-1):K.rand(b+1,2*b),kind=K.pick(['piza','jalur']);
      const box=el('div',{class:'mk-col'});const row=el('div',{class:'mk-row'});
      for(let s=0;s<Math.ceil(a/b);s++){const sh=shape(K,kind,b,{sm:true});for(let i=0;i<b;i++)sh.fill(i,s*b+i<a?(kind==='piza'?PIZ:CA):null);if(kind==='jalur')sh.el.style.width='11em';row.append(sh.el);}
      box.append(row,el('div',{html:'Tulis pecahan bagi bahagian yang berwarna.'+(a>b?' (pecahan tak wajar)':'')}));
      K.ask({q:box,ans:a+'/'+b,keys:['/'],check:s=>{const p=parseFrac(s);return !!p&&p[0]===a&&p[1]===b;},
        hint:'Penyebut = bilangan bahagian sama besar dalam satu keseluruhan. Pengangka = bilangan bahagian berwarna. Gunakan butang /.',
        reveal:a+'/'+b,onReveal:()=>{st.a=a;st.b=b;st.view=kind;setView(kind);cnt=-1;sync();draw();},next:()=>api.challenge()});}
  };
  return api;};

/* ================= 2. PECAHAN SETARA ================= */
SC.u3setara=function(opt,K){css();const {el}=K;
  const st={a:1,b:2,k:2,mode:'setara'};let stage=3,busy=false;const on=f=>v=>{if(!busy)f(v);};
  const top=el('div',{class:'mk-row'});K.root.append(top);
  const fc=el('div',{class:'u3-fbox'});top.append(fc);
  fc.append(el('span',{class:'u3-fl',text:'pengangka'}));
  const sa=K.stepper('',{min:1,max:9,val:st.a,big:true,into:fc,fn:on(v=>{st.a=v;stage=3;sync();draw();})});
  fc.append(el('span'),el('hr'));
  fc.append(el('span',{class:'u3-fl',text:'penyebut'}));
  const sb=K.stepper('',{min:2,max:10,val:st.b,big:true,into:fc,fn:on(v=>{st.b=v;st.a=Math.min(st.a,v-1);stage=3;sync();draw();})});
  const kBox=el('div',{class:'u3-fbox'});top.append(kBox);
  const kLab=el('span',{class:'u3-fl',text:'darab dengan'});kBox.append(kLab);
  const sk=K.stepper('',{values:[2,3,4,5],val:2,big:true,into:kBox,fn:on(v=>{st.k=v;stage=3;draw();})});
  const eqBox=el('div');const view=el('div',{class:'mk-col'});K.root.append(eqBox,view);
  const setMode=K.seg([['setara','× Cari pecahan setara'],['mudah','÷ Bentuk termudah']],st.mode,v=>{st.mode=v;stage=3;sync();draw();});
  function kVals(){const v=[];if(st.mode==='setara'){for(let k=2;st.b*k<=10;k++)v.push(k);}else{for(let k=2;k<=st.a;k++)if(st.a%k===0&&st.b%k===0)v.push(k);}return v;}
  function sync(){busy=true;sb.set(st.b,true);sa.setMax(st.b-1);sa.set(st.a,true);const kv=kVals();
    if(kv.length){if(!kv.includes(st.k))st.k=st.mode==='mudah'?kv[kv.length-1]:kv[0];sk.setValues(kv);sk.set(st.k,true);kBox.style.visibility='';}else kBox.style.visibility='hidden';
    kLab.textContent=st.mode==='setara'?'darab dengan':'bahagi dengan';busy=false;}
  function family(p,q){const g=gcd(p,q),r=p/g,s=q/g;const out=[];for(let m=1;s*m<=10;m++)out.push([r*m,s*m]);return out;}
  function draw(){const {a,b,k,mode}=st;const kv=kVals(),has=kv.length>0;
    const p=has?(mode==='setara'?a*k:a/k):a,q=has?(mode==='setara'?b*k:b/k):b;const sym=mode==='setara'?'×':'÷';
    /* persamaan */
    const parts=[fr(K,a,b),'='];
    if(has){if(stage>=1)parts.push(fr(K,`${a} <span class="op">${sym}</span> ${k}`,`${b} <span class="op">${sym}</span> ${k}`,{color:'var(--op-'+(mode==='setara'?'mul':'div')+')'}),'=');parts.push(stage>=2?fr(K,p,q):{box:'?'});}
    eqBox.replaceChildren(K.eq(parts));
    /* dua jalur sejajar */
    const W=300,H=40,G=22;const svg=K.sv('svg',{class:'u3-bar wd',viewBox:`-2 -2 ${W+4} ${H*2+G+4}`,role:'img','aria-label':'Jalur pecahan setara'});
    const drawBar=(y,n,d,col,show)=>{for(let i=0;i<d;i++){const r=K.sv('rect',{x:i*W/d,y,width:W/d,height:H,fill:show&&i<n?col:'var(--card)',stroke:'var(--paper-ink)','stroke-width':1.6});
      if(show&&i<n&&stage===2){r.classList.add('u3-pop');r.style.animationDelay=(i*.06)+'s';}svg.append(r);}};
    drawBar(0,a,b,CA,true);
    if(has)drawBar(H+G,p,q,CB,stage>=2);
    const xL=a/b*W;svg.append(K.sv('line',{x1:xL,y1:-2,x2:xL,y2:has?H*2+G+2:H+2,stroke:'var(--op-sub)','stroke-width':2.5,'stroke-dasharray':'6 5'}));
    const lab=el('div',{class:'mk-col',style:{gap:'0'}});
    const cardKids=[el('div',{class:'mk-row',style:{flexWrap:'nowrap'}},el('div',{class:'mk-col',style:{gap:'1.1em',fontSize:'1.1em'}},fr(K,a,b),has?(stage>=2?fr(K,p,q):el('span',{class:'u3-fr',html:'<i>?</i><i>?</i>'})):null),svg)];
    const kids=[K.card(has?'Panjang bahagian berwarna sama: nilai pecahan sama':'Jalur pecahan',...cardKids)];
    if(!has){kids.push(el('p',{class:'mk-note',html:mode==='setara'?`Penyebut ${b} × 2 = ${b*2} melebihi 10. Pilih penyebut 5 atau kurang, atau pilih <b>÷ Bentuk termudah</b>.`:`${frH(a,b)} <b>sudah dalam bentuk termudah</b>: tiada nombor (selain 1) yang boleh membahagi ${a} dan ${b}.`}));}
    if(stage>=3){const fam=el('div',{class:'u3-fam'});family(a,b).forEach(([x,y],i)=>{if(i)fam.append(el('span',{text:'='}));const f=fr(K,x,y);if((x===p&&y===q)||(x===a&&y===b))f.classList.add('on');fam.append(f);});
      kids.push(K.card('Keluarga pecahan setara (penyebut hingga 10)',fam));
      if(mode==='mudah'&&has){const g2=gcd(p,q);kids.push(el('p',{class:'mk-note',html:g2>1?`${frH(p,q)} masih boleh dipermudah: bahagi lagi dengan <b>${g2}</b>.`:`${frH(p,q)} ialah <b>bentuk termudah</b> bagi ${frH(a,b)} ✓`}));}}
    view.replaceChildren(...kids);
    if(has){const txt=[mode==='setara'?`Darab <b>pengangka</b> dan <b>penyebut</b> dengan nombor yang sama, iaitu <b>${k}</b>.`:`Cari nombor yang boleh membahagi ${a} dan ${b} dengan tepat, iaitu <b>${k}</b>.`,
        `${a} ${sym} ${k} = <b>${p}</b> dan ${b} ${sym} ${k} = <b>${q}</b>.`,`Jadi ${frH(a,b)} = <b>${frH(p,q)}</b>. Panjang bahagian berwarna tetap sama.`,
        `${frH(a,b)} = ${frH(p,q)}. ${mode==='setara'?'Pecahan setara mempunyai nilai yang sama.':'Bahagi hingga tiada lagi nombor sepunya.'}`];
      K.say(txt[Math.min(stage,3)],stage>=2?'yes':null);K.stepLabel(stage>=3?'👣 Langkah (ulang)':'👣 Langkah '+(stage+1)+'/3');}
    else{K.say(mode==='setara'?'Penyebut terlalu besar untuk didarab. Kecilkan penyebut.':`${frH(a,b)} sudah dalam bentuk termudah.`);K.stepLabel();}}
  function gen(mode){if(mode==='setara'){const b=K.rand(2,5),a=K.rand(1,b-1),ks=[];for(let k=2;b*k<=10;k++)ks.push(k);return {a,b,k:K.pick(ks)};}
    const s=K.pick([2,3,4,5]),r=K.rand(1,s-1),ms=[];for(let m=2;s*m<=10;m++)ms.push(m);const m=K.pick(ms);return {a:r*m,b:s*m,k:m};}
  const api={
    setOpt(o){o=o||{};if(o.mode)st.mode=o.mode;if(o.b!=null)st.b=K.clamp(o.b,2,10);if(o.a!=null)st.a=K.clamp(o.a,1,st.b-1);else st.a=Math.min(st.a,st.b-1);if(o.k!=null)st.k=o.k;
      setMode(st.mode);stage=3;sync();if(o.k!=null&&kVals().includes(o.k)){st.k=o.k;sync();}draw();},
    random(){Object.assign(st,gen(st.mode));stage=3;sync();draw();},
    step(){if(!kVals().length){draw();return;}stage=stage>=3?0:stage+1;draw();},
    reset(){stage=0;draw();},
    challenge(){const mode=st.mode,g=gen(mode);let q,ans,check,hint;
      if(mode==='setara'){const p=g.a*g.k,qq=g.b*g.k;q=K.eq([fr(K,g.a,g.b),'=',fr(K,'?',qq)]);ans=p;hint=`${g.b} × ${g.k} = ${qq}. Darab pengangka ${g.a} dengan ${g.k} juga.`;}
      else{const gg=gcd(g.a,g.b),r=g.a/gg,s=g.b/gg;q=el('div',{class:'mk-col'},K.eq([fr(K,g.a,g.b),'=',{box:'?'}]),el('div',{text:'Tulis dalam bentuk termudah (gunakan /).'}));ans=r+'/'+s;
        check=x=>{const pp=parseFrac(x);return !!pp&&pp[0]===r&&pp[1]===s;};hint=`Bahagi ${g.a} dan ${g.b} dengan nombor yang sama, iaitu ${gg}.`;}
      K.ask({q,ans,keys:mode==='mudah'?['/']:[],check,hint,reveal:String(ans),
        onReveal:()=>{Object.assign(st,g);if(mode==='mudah')st.k=gcd(g.a,g.b);stage=0;sync();draw();},next:()=>api.challenge()});}
  };
  return api;};

/* ================= 3. TAMBAH & TOLAK PECAHAN ================= */
SC.u3tambah=function(opt,K){css();const {el}=K;
  const st={op:'+',a:1,b:3,c:3,d:9,view:'jalur'};let k=0,busy=false;const on=f=>v=>{if(!busy)f(v);};
  const dVals=b=>[b].concat(PAIR[b]||[]).sort((x,y)=>x-y);
  function fix(){const s=st;s.b=K.clamp(s.b,2,10);if(!dVals(s.b).includes(s.d))s.d=s.b;s.a=K.clamp(s.a,1,s.b-1);s.c=K.clamp(s.c,1,s.d-1);
    const L=Math.max(s.b,s.d),ub=L/s.b,ud=L/s.d;
    if(s.op==='+'){while(s.a>1&&Math.floor((L-s.a*ub)/ud)<1)s.a--;s.c=K.clamp(s.c,1,Math.max(1,Math.floor((L-s.a*ub)/ud)));}
    else{while(s.a<s.b-1&&Math.floor(s.a*ub/ud)<1)s.a++;s.c=K.clamp(s.c,1,Math.max(1,Math.floor(s.a*ub/ud)));}}
  const opBox=el('div');const nums=el('div',{class:'mk-row'});nums.append(opBox);K.root.append(nums);
  const setOp=K.ops(['+','-'],st.op,v=>{st.op=v;fix();sync();k=0;build();},opBox);
  const f1=el('div',{class:'u3-fbox'}),f2=el('div',{class:'u3-fbox'});
  const mk=(box,lab1,lab2,o1,o2)=>{box.append(el('span',{class:'u3-fl',text:lab1}));const s1=K.stepper('',Object.assign({big:true,into:box},o1));box.append(el('span'),el('hr'),el('span',{class:'u3-fl',text:lab2}));const s2=K.stepper('',Object.assign({big:true,into:box},o2));return [s1,s2];};
  const ch=()=>{fix();sync();k=0;build();};
  const [sa,sb]=mk(f1,'pengangka','penyebut',{min:1,max:9,val:st.a,fn:on(v=>{st.a=v;ch();})},{min:2,max:10,val:st.b,fn:on(v=>{st.b=v;ch();})});
  const opLbl=el('span',{class:'mk-eq'},el('span',{class:'o'}));
  const [sc,sd]=mk(f2,'pengangka','penyebut',{min:1,max:9,val:st.c,fn:on(v=>{st.c=v;ch();})},{values:dVals(st.b),val:st.d,fn:on(v=>{st.d=v;ch();})});
  nums.append(f1,opLbl,f2);
  const eqBox=el('div');const view=el('div',{class:'mk-col'});K.root.append(eqBox,view);
  const setView=K.seg([['jalur','▬ Jalur'],['piza','🍕 Piza']],st.view,v=>{st.view=v;k=0;build();});
  function sync(){busy=true;const s=st;sb.set(s.b,true);sa.setMax(s.b-1);sa.set(s.a,true);sd.setValues(dVals(s.b));sd.set(s.d,true);sc.setMax(s.d-1);sc.set(s.c,true);
    const O=K.OPS[s.op];opLbl.firstChild.className='o '+O.c;opLbl.firstChild.textContent=O.s;busy=false;}
  let S1,S2,S3,eqn,sbox;
  function calc(){const s=st,L=Math.max(s.b,s.d),A=s.a*L/s.b,C=s.c*L/s.d,R=s.op==='+'?A+C:A-C;return {L,A,C,R};}
  function build(){K.cancel();const s=st,{L,A,C,R}=calc(),O=K.OPS[s.op],kind=s.view;
    eqn=K.eq([fr(K,s.a,s.b),s.op,fr(K,s.c,s.d),'=',{box:'?'}]);eqBox.replaceChildren(eqn);
    const lab1=el('span',{class:'lab'},fr(K,s.a,s.b)),lab2=el('span',{class:'lab'},fr(K,s.c,s.d)),lab3=el('span',{class:'lab',html:'?'});
    const mkS=(n,parts,col)=>{const sh=shape(K,kind,parts,{sm:kind==='piza'});for(let i=0;i<n;i++)sh.fill(i,col);return sh;};
    S1=mkS(s.a,s.b,kind==='piza'?PIZ:CA);S2=mkS(s.c,s.d,CB);S3=mkS(0,L);
    let vis;
    if(kind==='jalur'){vis=el('div',{class:'u3-oprow'},el('span'),lab1,S1.el,el('span',{class:'s o '+O.c,text:O.s}),lab2,S2.el,el('span',{class:'s',text:'='}),lab3,S3.el);}
    else{const c=(lab,sh)=>el('div',{class:'mk-col',style:{gap:'.2em'}},sh.el,lab);vis=el('div',{class:'mk-row'},c(lab1,S1),el('span',{class:'mk-eq'},el('span',{class:'o '+O.c,text:O.s})),c(lab2,S2),el('span',{class:'mk-eq',text:'='}),c(lab3,S3));}
    S1.lab=lab1;S2.lab=lab2;S3.lab=lab3;
    sbox=el('div',{class:'mk-steps','aria-live':'polite',html:'Tekan <b>👣 Langkah</b>: samakan penyebut, '+(s.op==='+'?'tambah':'tolak')+' pengangka, kemudian permudahkan.'});
    view.replaceChildren(K.card(s.op==='+'?'Gabungkan bahagian (penyebut mesti sama)':'Keluarkan bahagian (penyebut mesti sama)',vis),sbox);
    K.stepLabel('👣 Langkah 1/4');
    K.say(s.b===s.d?`Penyebut sudah sama (<b>${L}</b>). ${s.op==='+'?'Tambah':'Tolak'} pengangka sahaja.`:`Penyebut <b>${s.b}</b> dan <b>${s.d}</b> tidak sama. Tukar dahulu kepada penyebut <b>${L}</b>.`);}
  function reshape(which,n,L,col){const old=which===1?S1:S2;if(old.n===L)return old;const sh=shape(K,st.view,L,{sm:st.view==='piza'});for(let i=0;i<n;i++)sh.fill(i,col,true);old.el.replaceWith(sh.el);sh.lab=old.lab;if(which===1)S1=sh;else S2=sh;return sh;}
  function doStep(){const s=st,{L,A,C,R}=calc(),O=K.OPS[s.op];if(k>=4)return false;k++;let t='';
    if(k===1){const parts=[];
      if(s.b!==L){reshape(1,A,L,st.view==='piza'?PIZ:CA);S1.lab.replaceChildren(fr(K,A,L));parts.push(`${frH(s.a,s.b)} = ${frH(s.a+' × '+L/s.b,s.b+' × '+L/s.b)} = <b>${frH(A,L)}</b>`);}
      if(s.d!==L){reshape(2,C,L,CB);S2.lab.replaceChildren(fr(K,C,L));parts.push(`${frH(s.c,s.d)} = ${frH(s.c+' × '+L/s.d,s.d+' × '+L/s.d)} = <b>${frH(C,L)}</b>`);}
      t=parts.length?'Samakan penyebut kepada <b>'+L+'</b>: '+parts.join(' ; '):`Penyebut sudah sama, iaitu <b>${L}</b>. Tiada perlu ditukar.`;}
    else if(k===2){t=`${s.op==='+'?'Tambah':'Tolak'} pengangka: ${A} ${O.s} ${C} = <b>${R}</b>. Penyebut kekal <b>${L}</b>. Jadi ${frH(A,L)} ${O.s} ${frH(C,L)} = <b>${frH(R,L)}</b>.`;
      S3.lab.replaceChildren(fr(K,R,L));
      K.run(async()=>{if(s.op==='+'){for(let i=0;i<A;i++){S3.fill(i,st.view==='piza'?PIZ:CA,true);await K.wait(110);}for(let i=A;i<A+C;i++){S3.fill(i,CB,true);await K.wait(160);}}
        else{for(let i=0;i<A;i++){S3.fill(i,st.view==='piza'?PIZ:CA,true);await K.wait(110);}await K.wait(250);for(let i=A-1;i>=A-C;i--){S3.out(i,true);await K.wait(200);}}});}
    else if(k===3){const g=gcd(R,L);
      if(R===0)t='Hasilnya <b>0</b>.';else if(R===L)t=`${frH(R,L)} = <b>1</b> (satu keseluruhan).`;
      else if(g>1){t=`Permudahkan: bahagi dengan <b>${g}</b>. ${frH(R+' ÷ '+g,L+' ÷ '+g)} = <b>${frH(R/g,L/g)}</b>.`;S3.lab.append(el('span',{html:' = '+frH(R/g,L/g)}));}
      else t=`${frH(R,L)} sudah dalam <b>bentuk termudah</b>.`;}
    else{t=`Jawapan: ${frH(s.a,s.b)} ${O.s} ${frH(s.c,s.d)} = <b>${simpH(R,L)}</b>`;eqn.fill(0,simpH(R,L));K.say(`<b>${K.pick(K.PRAISE)}</b> ${frH(s.a,s.b)} ${O.s} ${frH(s.c,s.d)} = <b>${simpH(R,L)}</b>.`,'yes');}
    sbox.innerHTML=`<span class="k">${k}/4</span>`+t;K.stepLabel(k>=4?'✅ Selesai':'👣 Langkah '+(k+1)+'/4');return true;}
  function gen(op){for(let t=0;t<200;t++){const b=K.rand(2,10),d=K.pick(dVals(b)),a=K.rand(1,b-1),c=K.rand(1,d-1),L=Math.max(b,d),A=a*L/b,C=c*L/d;
      if(op==='+'&&A+C<=L)return {a,b,c,d};if(op==='-'&&A>C)return {a,b,c,d};}return op==='+'?{a:1,b:4,c:3,d:8}:{a:3,b:4,c:2,d:8};}
  const api={
    setOpt(o){o=o||{};['a','b','c','d'].forEach(x=>{if(o[x]!=null)st[x]=o[x];});if(o.op)st.op=o.op;if(o.view)st.view=o.view;
      if(o.op&&o.a==null)Object.assign(st,gen(st.op));fix();setOp(st.op);setView(st.view);sync();k=0;build();},
    random(){Object.assign(st,gen(st.op));fix();sync();k=0;build();},
    step(){if(k>=4){k=0;build();}doStep();},
    reset(){k=0;build();},
    challenge(){const op=st.op,g=gen(op),L=Math.max(g.b,g.d),A=g.a*L/g.b,C=g.c*L/g.d,R=op==='+'?A+C:A-C,gg=gcd(R,L),r=R/gg,q=L/gg;
      K.ask({q:el('div',{class:'mk-col'},K.eq([fr(K,g.a,g.b),op,fr(K,g.c,g.d),'=',{box:'?'}]),el('div',{text:'Beri jawapan dalam bentuk termudah (gunakan /).'})),
        ans:q===1?String(r):r+'/'+q,keys:['/'],check:x=>{const s=String(x).replace(/\s/g,'');if(q===1)return s===String(r)||s===r+'/1';const p=parseFrac(s);return !!p&&p[0]===r&&p[1]===q;},
        hint:`Samakan penyebut kepada ${L} dahulu, kemudian ${op==='+'?'tambah':'tolak'} pengangka. Permudahkan jawapan.`,reveal:q===1?String(r):r+'/'+q,
        onReveal:()=>{Object.assign(st,g);fix();sync();k=0;build();K.run(async()=>{for(let i=0;i<4;i++){doStep();await K.wait(900);}});},next:()=>api.challenge()});}
  };
  return api;};

/* ================= 4. PETAK SERATUS ================= */
SC.u3petak=function(opt,K){css();const {el}=K;
  const st={n:28,mode:'semua'};let stp=-1,busy=false;const on=f=>v=>{if(!busy)f(v);};
  const COL={semua:'var(--pv-sa)',perpuluhan:'var(--pv-ratus)',peratus:'var(--op-add)'};
  const top=el('div',{class:'mk-row'});K.root.append(top);
  const sn=K.stepper('Petak berwarna',{min:0,max:100,val:st.n,big:true,into:top,fn:on(v=>{st.n=v;stp=-1;draw();})});
  const main=el('div',{class:'mk-row',style:{alignItems:'flex-start'}});K.root.append(main);
  const G=grid100(K);const gcard=K.card('Klik atau seret pada petak seratus',G.el);
  const side=el('div',{class:'mk-col',style:{width:'24.5em',maxWidth:'100%'}});main.append(gcard,side);
  G.pick((i,first)=>{let n=i+1;if(first&&n===st.n)n=i;if(n===st.n)return;st.n=n;stp=-1;busy=true;sn.set(n,true);busy=false;draw();});
  const setMode=K.seg([['semua','Semua'],['perpuluhan','Perpuluhan'],['peratus','Peratus']],st.mode,v=>{st.mode=v;stp=-1;draw();});
  function face(title,cls,val,words){const c=K.card(title,el('div',{class:'v',html:val}),el('div',{class:'w',text:words}));c.classList.add('u3-face');c.style.setProperty('--c',cls);return c;}
  function draw(){const n=st.n,shown=stp<0?n:Math.min(n,stp*10>n?n:stp*10),col=COL[st.mode];
    G.paint(i=>i<shown?col:null);
    const faces=el('div',{class:'u3-faces'});
    faces.append(face('Pecahan','var(--pv-sa)',frH(n,100),K.words(n)+' perseratus'));
    if(st.mode!=='peratus')faces.append(face('Perpuluhan','var(--pv-ratus)',decStr(n),decWords(n)));
    if(st.mode!=='perpuluhan')faces.append(face('Peratus','var(--op-add)',n+'%',K.words(n)+' peratus'));
    const kids=[faces];
    if(st.mode!=='peratus')kids.push(K.card('Nilai tempat perpuluhan',dpvTable(K,n)));
    const g=gcd(n,100);if(n>0&&n<100&&100/g<=10)kids.push(el('p',{class:'mk-note',html:`Setara: ${frH(n,100)} = ${frH(n/g,100/g)}`}));
    side.replaceChildren(...kids);
    if(stp<0){K.stepLabel('👣 Kira ikut lajur');
      K.say(`<b>${n}</b> daripada 100 petak berwarna: ${frH(n,100)}${st.mode!=='peratus'?' = <b>'+decStr(n)+'</b>':''}${st.mode!=='perpuluhan'?' = <b>'+n+'%</b>':''}.`);}}
  const api={
    setOpt(o){o=o||{};if(o.n!=null)st.n=K.clamp(Math.round(o.n),0,100);if(o.mode)st.mode=o.mode;setMode(st.mode);stp=-1;busy=true;sn.set(st.n,true);busy=false;draw();},
    random(){st.n=K.rand(1,99);stp=-1;busy=true;sn.set(st.n,true);busy=false;draw();},
    step(){const n=st.n,t=Math.floor(n/10),o=n%10,last=t+(o?1:0);if(!n){K.say('Warnakan beberapa petak dahulu.');return;}
      if(stp<0||stp>=last)stp=0;stp++;draw();
      const full=Math.min(stp,t);
      if(stp<=t)K.say(`<b>${full}</b> lajur penuh = ${full} × 10 = <b>${full*10}</b> petak = ${decStr(full*10)} = ${full*10}%`+(stp===last?'. Jadi '+frH(n,100)+' = <b>'+decStr(n)+'</b> = <b>'+n+'%</b>.':''),stp===last?'yes':null);
      else K.say(`${t*10} petak + <b>${o}</b> petak = <b>${n}</b> petak. Jadi ${frH(n,100)} = <b>${decStr(n)}</b> = <b>${n}%</b>.`,'yes');
      K.stepLabel(stp>=last?'✅ Selesai':'👣 Langkah '+(stp+1)+'/'+last);},
    reset(){st.n=0;stp=-1;busy=true;sn.set(0,true);busy=false;draw();},
    challenge(){const n=K.rand(1,99),type=K.pick(st.mode==='perpuluhan'?['dec','dec','frac']:st.mode==='peratus'?['pct','pct','frac']:['dec','pct','frac']);
      const g=grid100(K,{sm:true});g.paint(i=>i<n?COL[st.mode]:null);
      const lab={dec:'Tulis perpuluhan bagi bahagian berwarna.',pct:'Tulis peratus bagi bahagian berwarna (gunakan %).',frac:'Tulis pecahan perseratus bagi bahagian berwarna (gunakan /).'}[type];
      const ans={dec:decStr(n),pct:n+'%',frac:n+'/100'}[type];
      K.ask({q:el('div',{class:'mk-col'},g.el,el('div',{text:lab})),ans,keys:type==='dec'?['.']:type==='pct'?['%']:['/'],
        check:x=>{const s=String(x).replace(/\s/g,'');if(type==='dec')return Math.abs(parseFloat(s)-n/100)<1e-9&&/^0?\.\d{1,2}$/.test(s);if(type==='pct')return s===n+'%'||s===String(n);const p=parseFrac(s);return !!p&&p[0]===n&&p[1]===100;},
        hint:'Kira lajur penuh (10 petak setiap lajur), kemudian tambah petak yang berbaki.',reveal:ans,
        onReveal:()=>{st.n=n;stp=-1;busy=true;sn.set(n,true);busy=false;draw();},next:()=>api.challenge()});}
  };
  return api;};

/* ================= 5. KIRA PERPULUHAN ================= */
SC.u3perpuluhan=function(opt,K){css();const {el}=K;
  const st={op:'+',a:0.4,b:0.23};let lz=null,eqn=null,cmpK=0,busy=false;const on=f=>v=>{if(!busy)f(v);};
  const cA=()=>Math.round(st.a*100),cB=()=>Math.round(st.b*100);
  function fix(){let A=K.clamp(cA(),1,99),B=K.clamp(cB(),1,99);if(st.op==='+'){if(A>98)A=98;B=Math.min(B,99-A);}else if(st.op==='-'){B=Math.min(B,A);}st.a=A/100;st.b=B/100;}
  const opBox=el('div',{class:'mk-row'});const topR=el('div',{class:'mk-row'},opBox);K.root.append(topR);
  const setOp=K.ops(['+','-'],st.op,v=>{st.op=v;cmpBtn.setAttribute('aria-pressed','false');fix();sync();build();},opBox);
  const cmpBtn=el('button',{type:'button',class:'pill','aria-pressed':'false',html:'⚖️ Banding'});cmpBtn.style.fontSize='.9em';opBox.append(cmpBtn);
  cmpBtn.onclick=()=>{st.op='banding';setOp(null);cmpBtn.setAttribute('aria-pressed','true');sync();build();};
  const nums=el('div',{class:'mk-row'});topR.append(nums);
  const sOpt={min:0.01,max:0.99,step:0.01,dp:2,big:true,into:nums,show:x=>fmtD(x)};
  const sa=K.stepper('',Object.assign({},sOpt,{val:st.a,fn:on(v=>{st.a=v;fix();sync();build();})}));
  const opLbl=el('span',{class:'mk-eq'},el('span',{class:'o'}));nums.append(opLbl);
  const sb=K.stepper('',Object.assign({},sOpt,{val:st.b,fn:on(v=>{st.b=v;fix();sync();build();})}));
  const eqBox=el('div');const view=el('div',{class:'mk-col'});K.root.append(eqBox,view);
  function sync(){busy=true;sa.set(st.a,true);sb.setMax(st.op==='+'?(99-cA())/100:st.op==='-'?st.a:0.99);sb.set(st.b,true);
    const O=K.OPS[st.op];opLbl.firstChild.className='o '+(O?O.c:'');opLbl.firstChild.textContent=O?O.s:'?';busy=false;}
  function gcard(c,col,title,xfn){const g=grid100(K,{sm:true});g.paint(i=>c(i),xfn);return el('div',{class:'mk-col',style:{gap:'.15em'}},g.el,el('div',{class:'u3-gl',html:title}));}
  function build(){K.cancel();const A=cA(),B=cB();
    if(st.op==='banding'){buildCmp(A,B);return;}
    const O=K.OPS[st.op],R=st.op==='+'?A+B:A-B;
    eqn=K.eq([st.a,st.op,st.b,'=',{box:'?'}]);eqBox.replaceChildren(eqn);
    lz=K.lazim({op:st.op,a:st.a,b:st.b,dp:2});
    const pics=el('div',{class:'mk-row'});
    pics.append(gcard(i=>i<A?CA:null,CA,fmtD(st.a)),el('span',{class:'mk-eq'},el('span',{class:'o '+O.c,text:O.s})),gcard(i=>i<B?CB:null,CB,fmtD(st.b)),el('span',{class:'mk-eq',text:'='}),
      st.op==='+'?gcard(i=>i<A?CA:i<A+B?CB:null,null,'?'):gcard(i=>i<A?CA:null,null,'?',i=>i>=A-B&&i<A));
    const resLab=pics.lastChild.lastChild;
    const box=K.stepsBox(lz);
    view.replaceChildren(K.row(K.card('Bentuk lazim (jajarkan titik perpuluhan)',lz.el),box),K.card('Petak seratus: 1 petak = 0.01',pics));
    lz.onStep=(k,t)=>{box.innerHTML=k?`<span class="k">${k}/${lz.n}</span>`+t:'Tekan <b>👣 Langkah</b> untuk melihat jalan kira satu demi satu.';
      K.stepLabel(lz.done()?'✅ Selesai':'👣 Langkah '+(k+1)+'/'+lz.n);
      if(lz.done()){eqn.fill(0,fmtD(R/100));resLab.textContent=fmtD(R/100);K.say(`<b>${fmtD(st.a)} ${O.s} ${fmtD(st.b)} = ${fmtD(R/100)}</b>. ${K.pick(K.PRAISE)}`,'yes');}};
    K.stepLabel('👣 Langkah 1/'+lz.n);
    K.say(st.op==='+'?`Tambah <b>${fmtD(st.a)}</b> + <b>${fmtD(st.b)}</b>. Jajarkan titik perpuluhan, mula dari lajur perseratus.`:`Tolak <b>${fmtD(st.a)}</b> − <b>${fmtD(st.b)}</b>. Jajarkan titik perpuluhan. Pinjam jika digit atas lebih kecil.`);}
  function cmpText(A,B){const ta=Math.floor(A/10),tb=Math.floor(B/10),oa=A%10,ob=B%10;
    const rel=A>B?'lebih besar daripada':A<B?'lebih kecil daripada':'sama dengan',sym=A>B?'>':A<B?'<':'=';
    const s=[`Bandingkan digit <b>persepuluh</b>: ${ta} dan ${tb}.`+(ta!==tb?` ${Math.max(ta,tb)} lebih besar.`:' Sama, jadi bandingkan digit perseratus.'),
      ta!==tb?`Digit persepuluh sudah berbeza, jadi tidak perlu lihat perseratus.`:`Bandingkan digit <b>perseratus</b>: ${oa} dan ${ob}.`+(oa!==ob?` ${Math.max(oa,ob)} lebih besar.`:' Sama.'),
      `Jadi <b>${fmtD(A/100)} ${rel} ${fmtD(B/100)}</b> (${fmtD(A/100)} ${sym} ${fmtD(B/100)}).`];return {s,rel,sym};}
  function buildCmp(A,B){const {s,rel,sym}=cmpText(A,B);cmpK=0;
    eqBox.replaceChildren(el('div',{class:'u3-cmp'},el('span',{class:'mk-eq'},el('span',{class:'n',text:fmtD(st.a)})),el('span',{class:'sym',text:'?'}),el('span',{class:'mk-eq'},el('span',{class:'n',text:fmtD(st.b)}))));
    const pics=el('div',{class:'mk-row'},gcard(i=>i<A?CA:null,CA,fmtD(st.a)),gcard(i=>i<B?CB:null,CB,fmtD(st.b)));
    const lo=Math.min(A,B),hi=Math.max(A,B),same=Math.floor(lo/10)===Math.floor(hi/10);
    const min=same?Math.floor(lo/10)/10:0,max=same?min+0.1:1;
    const nl=K.numberLine({min,max,tick:same?0.01:0.05,label:same?0.05:0.1,w:520,h:100,fmt:v=>fmtD(v)});
    nl.mark(st.a,fmtD(st.a),'var(--pv-sa)');if(B!==A)nl.mark(st.b,fmtD(st.b),'var(--pv-ratus)');
    const sbx=el('div',{class:'mk-steps',html:'Tekan <b>👣 Langkah</b> untuk membanding digit demi digit.'});
    view.replaceChildren(K.card('Petak seratus',pics),K.card('Garis nombor: nombor di sebelah kanan lebih besar',nl),sbx);
    view._cmp={s,rel,sym,sbx};K.stepLabel('👣 Langkah 1/3');
    K.say(`Yang manakah lebih besar, <b>${fmtD(st.a)}</b> atau <b>${fmtD(st.b)}</b>? Lihat petak berwarna dan garis nombor.`);}
  function gen(op){if(op==='+'){const a=K.rand(5,80);return {a:a/100,b:K.rand(3,99-a)/100};}
    if(op==='-'){const a=K.rand(20,99);return {a:a/100,b:K.rand(3,a-1)/100};}
    const a=K.rand(5,95);let b=Math.random()<.5?Math.floor(a/10)*10+K.rand(0,9):K.rand(1,99);if(b===a)b=a<99?a+1:a-1;if(b<1)b=1;return {a:a/100,b:b/100};}
  const api={
    setOpt(o){o=o||{};if(o.op)st.op=o.op;if(o.a!=null)st.a=o.a;if(o.b!=null)st.b=o.b;if(o.op&&o.a==null)Object.assign(st,gen(st.op));
      if(st.op==='banding'){setOp(null);cmpBtn.setAttribute('aria-pressed','true');}else{setOp(st.op);cmpBtn.setAttribute('aria-pressed','false');}
      fix();sync();build();},
    random(){Object.assign(st,gen(st.op));fix();sync();build();},
    step(){if(st.op==='banding'){const c=view._cmp;if(!c)return;if(cmpK>=3)cmpK=0;cmpK++;
        c.sbx.innerHTML=c.s.slice(0,cmpK).map((t,i)=>`<span class="k">${i+1}</span>${t}`).join('<br>');
        if(cmpK>=3){const sy=eqBox.querySelector('.sym');sy.textContent=c.sym;sy.classList.add('mk-pop');K.say(`<b>${fmtD(st.a)} ${c.rel} ${fmtD(st.b)}</b>. ${K.pick(K.PRAISE)}`,'yes');}
        K.stepLabel(cmpK>=3?'✅ Selesai':'👣 Langkah '+(cmpK+1)+'/3');return;}
      lz.step();},
    reset(){build();},
    challenge(){const op=st.op,g=gen(op),A=Math.round(g.a*100),B=Math.round(g.b*100);
      if(op==='banding'){const {rel}=cmpText(A,B);
        K.ask({q:el('div',{class:'mk-col'},el('div',{class:'u3-cmp'},el('span',{text:fmtD(g.a)}),el('span',{class:'sym',text:'?'}),el('span',{text:fmtD(g.b)})),el('div',{text:'Pilih perkataan yang betul.'})),
          ans:rel,choices:K.shuffle(['lebih besar daripada','lebih kecil daripada','sama dengan']),hint:'Bandingkan digit persepuluh dahulu, kemudian digit perseratus.',reveal:rel,
          onReveal:()=>{Object.assign(st,g);sync();build();},next:()=>api.challenge()});return;}
      const R=op==='+'?A+B:A-B;
      K.ask({q:K.eq([g.a,op,g.b,'=',{box:'?'}]),ans:fmtD(R/100),keys:['.'],check:x=>{const s=String(x).replace(/\s/g,'');return /^\d*\.?\d*$/.test(s)&&s!==''&&Math.abs(parseFloat(s)-R/100)<1e-9;},
        hint:'Jajarkan titik perpuluhan. Mula dari lajur perseratus.'+(op==='-'?' Pinjam jika perlu.':''),reveal:fmtD(R/100),
        onReveal:()=>{Object.assign(st,g);fix();sync();build();lz.all();},next:()=>api.challenge()});}
  };
  return api;};
})();
