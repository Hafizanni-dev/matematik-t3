/* ================= MAKMAL UNIT 8: KEDUDUKAN =================
   Grid: paksi mengufuk = lajur (A, B, C …), paksi mencancang = baris (1, 2, 3 …), titik rujukan P di bucu kiri bawah.
   u8grid  : Koordinat (klik petak / stepper lajur & baris; kira petak mengufuk & mencancang dari P)
             so: {preset:'pasar'|'akuarium'|'kenderaan'|'rawak', sel:'C3', cols, rows}
   u8arah  : Arah & Kompas (pilih objek rujukan, arah U/S/T/B dan jarak 1–3 petak)
             so: {preset, ref:'C1', dir:'U'|'S'|'T'|'B', jarak:1..3}
   u8gerak : Gerak Watak (butang anak panah + stepper bilangan petak; ulang tayang langkah demi langkah)
             so: {start:'A1', target:'D3', moves:[['T',3],['U',2]], kompas:true|false}
   u8harta : Cari Harta (ikut arahan satu demi satu; teka petak harta)
             so: {n:2..5, start:'A1', moves:[['T',2],['U',3]]} */
(function(){'use strict';const SC=window.__SCENES;if(!SC)return;

const CSS=`
.u8-svg{display:block;width:100%;max-width:22em;height:auto;user-select:none;-webkit-user-select:none;touch-action:manipulation}
.u8-svg text{font-family:var(--display);font-weight:700}
.u8-cell{cursor:pointer}
.u8-cell:hover{fill:var(--pv-ratus-s)}
.u8-wrap{display:flex;flex-wrap:wrap;gap:.7em;justify-content:center;align-items:flex-start;width:100%}
.u8-side{display:flex;flex-direction:column;gap:.5em;align-items:stretch;max-width:15em;width:100%}
.u8-big{font-family:var(--display);font-weight:700;font-size:1.9em;text-align:center;line-height:1}
.u8-big small{display:block;font-size:.4em;color:var(--paper-muted);font-weight:600;margin-top:.2em}
.u8-txt{font-size:.82em;line-height:1.4;text-align:center}
.u8-txt b.c{color:#2F80ED}.u8-txt b.r{color:#E0661A}
.u8-log{margin:0;padding-left:1.4em;font-size:.78em;line-height:1.45;max-height:9.5em;overflow:auto;text-align:left}
.u8-log li.on{font-weight:700;color:var(--pv-ratus)}
.u8-pad{display:grid;grid-template-columns:repeat(3,2.6em);grid-template-rows:repeat(3,2.6em);gap:.25em;justify-content:center}
.u8-pad button{font-family:var(--display);font-weight:700;font-size:1em;border-radius:12px;border:2px solid var(--card-line);background:var(--paper);color:var(--paper-ink);cursor:pointer;box-shadow:var(--mk-shadow);line-height:1;padding:0}
.u8-pad button small{display:block;font-size:.55em;color:var(--paper-muted)}
.u8-pad button:active{transform:translateY(2px);box-shadow:none}
.u8-pad .mid{display:flex;align-items:center;justify-content:center;font-size:1.6em}
.u8-ins{margin:0;padding-left:1.5em;font-size:.82em;line-height:1.5;text-align:left}
.u8-ins li.on{font-weight:700;color:var(--op-add)}
.u8-ins li.now{font-weight:700;color:var(--pv-ratus)}
`;
function css(){if(document.getElementById('mk8'))return;const s=document.createElement('style');s.id='mk8';s.textContent=CSS;document.head.append(s);}
const NS='http://www.w3.org/2000/svg';
function S(tag,p,...kids){const e=document.createElementNS(NS,tag);if(p)for(const k in p){if(p[k]!=null)e.setAttribute(k,p[k]);}kids.flat(9).forEach(k=>{if(k!=null)e.append(k.nodeType?k:document.createTextNode(String(k)));});return e;}
const LET='ABCDEF';
const pos=(c,r)=>LET[c]+(r+1);
const parse=s=>{const m=/^([A-F])(\d)$/.exec(String(s||'').toUpperCase());return m?[LET.indexOf(m[1]),+m[2]-1]:null;};
const DIR={U:{dc:0,dr:1,n:'utara',m:'atas',ar:'⬆'},S:{dc:0,dr:-1,n:'selatan',m:'bawah',ar:'⬇'},T:{dc:1,dr:0,n:'timur',m:'kanan',ar:'➡'},B:{dc:-1,dr:0,n:'barat',m:'kiri',ar:'⬅'}};
const dirTxt=(d,kompas)=>kompas?`${DIR[d].n} (${DIR[d].m})`:DIR[d].m;
/* susunan tetap (dirujuk oleh soalan) */
const PRE={
  pasar:{cols:5,rows:4,label:'Pasar raya',o:{A4:['🍍','nanas'],D4:['🍇','anggur'],C3:['🍉','tembikai'],E2:['🥥','kelapa'],A1:['🍎','epal'],B1:['🥭','mangga'],D1:['🍌','pisang']}},
  akuarium:{cols:5,rows:5,label:'Akuarium',o:{A5:['🐠','ikan'],E5:['🦑','sotong'],B4:['🐚','kerang'],D4:['🐢','penyu'],D3:['🐬','dolfin'],B2:['🦀','ketam'],E2:['🦐','udang'],C1:['⭐','tapak sulaiman']}},
  kenderaan:{cols:4,rows:3,label:'Kenderaan',o:{A3:['🚁','helikopter'],B3:['🚀','roket'],C3:['🛵','skuter'],D3:['🚌','bas'],A2:['🏍️','motosikal'],B2:['🚕','teksi'],C2:['🚗','kereta'],D2:['🚲','basikal'],A1:['🚢','kapal'],B1:['🚤','motorbot'],C1:['⛵','perahu layar'],D1:['🛶','kanu']}}};
const POOL=[['🍎','epal'],['🍌','pisang'],['🍉','tembikai'],['🍇','anggur'],['🍍','nanas'],['🥭','mangga'],['🍊','limau'],['🍓','strawberi'],['🥥','kelapa'],['🍐','pir'],['🐱','kucing'],['🐶','anjing'],['🐰','arnab'],['🐔','ayam'],['🦆','itik'],['⚽','bola'],['🎈','belon'],['📚','buku'],['🚗','kereta'],['🚲','basikal']];
function randLayout(K,cols,rows,n){const cells=[];for(let c=0;c<cols;c++)for(let r=0;r<rows;r++)cells.push(pos(c,r));const pick=K.shuffle(cells).slice(0,n),items=K.shuffle(POOL).slice(0,n);const o={};pick.forEach((p,i)=>o[p]=items[i]);return o;}

/* ---------------- paparan grid ---------------- */
function gridView(K,cols,rows,o){o=o||{};const cs=56,L=60,T=14,BM=60;
  const g={cols,rows,cs,onCell:null};
  const svg=S('svg',{class:'u8-svg',role:'img','aria-label':'Grid kedudukan'});
  const bg=S('g'),hl=S('g'),ob=S('g'),pa=S('g'),top=S('g');svg.append(bg,hl,ob,pa,top);
  g.svg=svg;g.hl=hl;g.ob=ob;g.pa=pa;g.top=top;
  g.X=c=>L+c*cs+cs/2;g.Y=r=>T+(g.rows-1-r)*cs+cs/2;
  g.size=(c,r)=>{g.cols=c;g.rows=r;g.base();};
  g.base=()=>{const C=g.cols,R=g.rows,W=L+C*cs,H=T+R*cs;svg.setAttribute('viewBox',`0 0 ${W+18} ${H+BM}`);bg.replaceChildren();hl.replaceChildren();ob.replaceChildren();pa.replaceChildren();top.replaceChildren();
    for(let c=0;c<C;c++)for(let r=0;r<R;r++){const x=L+c*cs,y=T+(R-1-r)*cs;const cell=S('rect',{class:'u8-cell',x,y,width:cs,height:cs,fill:'var(--card)',stroke:'var(--card-line)','stroke-width':2});
      cell.addEventListener('click',()=>g.onCell&&g.onCell(c,r));bg.append(cell);}
    bg.append(S('rect',{x:L,y:T,width:C*cs,height:R*cs,fill:'none',stroke:'var(--paper-ink)','stroke-width':2.5,rx:3}));
    g.lab={c:[],r:[]};
    for(let c=0;c<C;c++){const t=S('g');t.append(S('circle',{cx:g.X(c),cy:H+18,r:13,fill:'transparent'}),S('text',{x:g.X(c),y:H+24,'text-anchor':'middle','font-size':18,fill:'#2F80ED'},LET[c]));bg.append(t);g.lab.c.push(t);}
    for(let r=0;r<R;r++){const t=S('g');t.append(S('circle',{cx:L-20,cy:g.Y(r),r:13,fill:'transparent'}),S('text',{x:L-20,y:g.Y(r)+6,'text-anchor':'middle','font-size':18,fill:'#E0661A'},r+1));bg.append(t);g.lab.r.push(t);}
    bg.append(S('text',{x:L+C*cs/2,y:H+50,'text-anchor':'middle','font-size':12.5,fill:'var(--paper-muted)'},'Paksi mengufuk: lajur →'));
    bg.append(S('text',{x:0,y:0,transform:`translate(16 ${T+R*cs/2}) rotate(-90)`,'text-anchor':'middle','font-size':12.5,fill:'var(--paper-muted)'},'Paksi mencancang: baris →'));
    if(o.p!==false){bg.append(S('circle',{cx:L,cy:H,r:6,fill:'var(--paper-ink)'}),S('text',{x:L-10,y:H+18,'text-anchor':'end','font-size':16,fill:'var(--paper-ink)'},o.pLabel||'P'));}};
  g.objs=map=>{ob.replaceChildren();Object.keys(map).forEach(k=>{const p=parse(k);if(!p||p[0]>=g.cols||p[1]>=g.rows)return;
    ob.append(S('text',{x:g.X(p[0]),y:g.Y(p[1])+cs*.22,'text-anchor':'middle','font-size':cs*.6,style:'pointer-events:none'},map[k][0]));});};
  g.clearHl=()=>{hl.replaceChildren();pa.replaceChildren();g.lab.c.forEach(t=>{t.firstChild.setAttribute('fill','transparent');t.lastChild.setAttribute('fill','#2F80ED');});g.lab.r.forEach(t=>{t.firstChild.setAttribute('fill','transparent');t.lastChild.setAttribute('fill','#E0661A');});};
  g.band=(c,r)=>{if(c!=null)hl.append(S('rect',{x:L+c*cs+2,y:T+2,width:cs-4,height:g.rows*cs-4,rx:6,fill:'#2F80ED','fill-opacity':.14}));
    if(r!=null)hl.append(S('rect',{x:L+2,y:T+(g.rows-1-r)*cs+2,width:g.cols*cs-4,height:cs-4,rx:6,fill:'#F2802E','fill-opacity':.16}));};
  g.cellHl=(c,r,col,w)=>{hl.append(S('rect',{x:L+c*cs+3,y:T+(g.rows-1-r)*cs+3,width:cs-6,height:cs-6,rx:8,fill:col||'#21A35B','fill-opacity':.2,stroke:col||'#21A35B','stroke-width':w||4}));};
  g.labOn=(k,i)=>{const t=g.lab[k][i];if(!t)return;t.firstChild.setAttribute('fill',k==='c'?'#2F80ED':'#E0661A');t.lastChild.setAttribute('fill','#fff');};
  g.arrow=(c1,r1,c2,r2,col,txt)=>{const x1=g.X(c1),y1=g.Y(r1),x2=g.X(c2),y2=g.Y(r2),dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy)||1,ux=dx/l,uy=dy/l;
    const ex=x2-ux*12,ey=y2-uy*12;pa.append(S('line',{x1:x1+ux*10,y1:y1+uy*10,x2:ex,y2:ey,stroke:col,'stroke-width':5,'stroke-linecap':'round'}),
      S('path',{d:`M${x2-ux*4} ${y2-uy*4} L${ex-uy*8-ux*6} ${ey+ux*8-uy*6} L${ex+uy*8-ux*6} ${ey-ux*8-uy*6}Z`,fill:col}));
    if(txt){const mx=(x1+x2)/2-uy*14,my=(y1+y2)/2+ux*14;pa.append(S('rect',{x:mx-14,y:my-11,width:28,height:22,rx:11,fill:col}),S('text',{x:mx,y:my+6,'text-anchor':'middle','font-size':14,fill:'#fff'},txt));}};
  g.base();return g;}
/* watak comel */
function hero(g,emoji){const h=S('g',{style:'pointer-events:none'});h.append(S('circle',{r:23,fill:'#FFF4C7',stroke:'#F5C33B','stroke-width':3}),S('text',{y:9,'text-anchor':'middle','font-size':27},emoji||'🐱'));g.top.append(h);
  h.at=(c,r)=>{h.c=c;h.r=r;h.setAttribute('transform',`translate(${g.X(c)} ${g.Y(r)})`);};return h;}
async function hop(K,g,h,c2,r2,ms){const x1=g.X(h.c),y1=g.Y(h.r),x2=g.X(c2),y2=g.Y(r2);
  await K.tween(ms||260,t=>{const x=x1+(x2-x1)*t,y=y1+(y2-y1)*t-Math.sin(Math.PI*t)*14;h.setAttribute('transform',`translate(${x} ${y})`);});h.c=c2;h.r=r2;}
function card(K,title,...kids){return K.card(title,...kids);}

/* =====================================================================
   AKTIVITI 1: KOORDINAT
   ===================================================================== */
SC.u8grid=function(opt,K){css();
  const {el}=K;
  const st={preset:'pasar',cols:5,rows:4,sel:[2,2],map:null,k:0};
  const top=el('div',{class:'mk-row'});K.root.append(top);
  const sc=K.stepper('Lajur',{values:[0,1,2,3,4,5],val:2,show:v=>LET[v],into:top,fn:v=>{st.sel[0]=v;st.k=99;paint(true);}});
  const sr=K.stepper('Baris',{min:1,max:6,val:3,into:top,fn:v=>{st.sel[1]=v-1;st.k=99;paint(true);}});
  const wrap=el('div',{class:'u8-wrap'});K.root.append(wrap);
  let g=gridView(K,5,4);g.onCell=(c,r)=>{st.sel=[c,r];sync();st.k=99;paint(true);};
  const big=el('div',{class:'u8-big'}),txt=el('div',{class:'u8-txt'});
  const side=el('div',{class:'u8-side'},K.card('Kedudukan',big,txt));
  const gc=K.card(null,g.svg);gc.style.maxWidth='24em';gc.style.width='100%';wrap.append(gc,side);
  const setPre=K.seg([['pasar','🍉 Pasar'],['akuarium','🐠 Akuarium'],['kenderaan','🚗 Kenderaan'],['rawak','🎲 Rawak']],st.preset,v=>{load(v);});
  const szRow=el('div',{class:'mk-row'});side.append(szRow);
  const scs=K.stepper('Lajur',{min:3,max:6,val:5,into:szRow,fn:v=>{st.cols=v;st.preset='rawak';setPre('rawak');st.map=randLayout(K,st.cols,st.rows,Math.min(7,Math.floor(st.cols*st.rows/2)));rebuild();}});
  const srs=K.stepper('Baris',{min:3,max:6,val:4,into:szRow,fn:v=>{st.rows=v;st.preset='rawak';setPre('rawak');st.map=randLayout(K,st.cols,st.rows,Math.min(7,Math.floor(st.cols*st.rows/2)));rebuild();}});
  szRow.prepend(el('span',{class:'mk-lbl',text:'Saiz grid:'}));
  function sync(){sc.setValues(Array.from({length:st.cols},(_,i)=>i));sc.set(st.sel[0],true);sr.setMax(st.rows);sr.set(st.sel[1]+1,true);scs.set(st.cols,true);srs.set(st.rows,true);}
  function load(p){st.preset=p;if(p==='rawak'){st.map=randLayout(K,st.cols,st.rows,Math.min(7,Math.floor(st.cols*st.rows/2)));}else{st.cols=PRE[p].cols;st.rows=PRE[p].rows;st.map=PRE[p].o;}
    const ks=Object.keys(st.map);st.sel=parse(K.pick(ks));rebuild();}
  function rebuild(){st.sel[0]=Math.min(st.sel[0],st.cols-1);st.sel[1]=Math.min(st.sel[1],st.rows-1);g.size(st.cols,st.rows);g.objs(st.map);sync();st.k=99;paint(true);}
  const T=()=>st.sel[0]+1+st.sel[1]+1;
  function paint(talk){const [c,r]=st.sel,k=st.k,o=st.map[pos(c,r)];g.clearHl();
    const nc=Math.min(k,c+1),nr=Math.max(0,Math.min(k-(c+1),r+1));
    if(k>=1)g.band(c,null);if(k>c+1)g.band(null,r);
    for(let i=0;i<nc;i++)g.labOn('c',i);for(let i=0;i<nr;i++)g.labOn('r',i);
    if(nc)g.arrow(-1,-1,c,-1,'#2F80ED',String(nc));
    if(nr)g.arrow(c,-1,c,r,'#E0661A',String(nr));
    if(k>=T())g.cellHl(c,r);
    big.innerHTML=(k>=T()?pos(c,r):'?')+`<small>${o?o[0]+' '+o[1]:'petak kosong'}</small>`;
    txt.innerHTML=`Lajur <b class="c">${LET[c]}</b>, baris <b class="r">${r+1}</b>.<br><b class="c">${c+1} petak mengufuk</b> (ke kanan) dan <b class="r">${r+1} petak mencancang</b> (ke atas) dari titik P.`;
    K.stepLabel(k>=T()?'👣 Kira semula':'👣 Kira '+(k+1)+'/'+T());
    if(talk&&k>=T())K.say(o?`<b>${o[1][0].toUpperCase()+o[1].slice(1)}</b> berada di <b>${pos(c,r)}</b>: lajur ${LET[c]}, baris ${r+1}.`:`Petak <b>${pos(c,r)}</b> kosong. Klik petak yang ada objek.`,'yes');}
  const api={
    setOpt(o){const p=o.preset||(o.sel?st.preset:null);if(o.preset){if(o.preset==='rawak'){st.cols=o.cols||st.cols;st.rows=o.rows||st.rows;}load(o.preset);setPre(o.preset);}else if(!st.map){load(st.preset);}
      if(o.sel){const s=parse(o.sel);if(s){st.sel=s;sync();st.k=99;paint(true);}}},
    random(){load(st.preset==='rawak'?'rawak':K.pick(['pasar','akuarium','kenderaan','rawak']));setPre(st.preset);},
    step(){if(st.k>=T())st.k=0;st.k++;paint(false);const [c,r]=st.sel;
      K.say(st.k<=c+1?`Kira ke kanan: <b>${st.k}</b> petak (lajur ${LET[st.k-1]}).`:st.k<T()?`Kira ke atas: <b>${st.k-c-1}</b> petak (baris ${st.k-c-1}).`:`${c+1} petak mengufuk, ${r+1} petak mencancang: <b>${pos(c,r)}</b>.`,st.k>=T()?'yes':null);},
    reset(){st.k=0;paint(false);K.say('Tekan 👣 untuk mengira petak dari titik P: ke kanan dahulu, kemudian ke atas.');},
    challenge(){const ks=Object.keys(st.map);const key=K.pick(ks),o=st.map[key];const [c,r]=parse(key);
      if(Math.random()<.5){const wrong=K.shuffle(ks.filter(x=>x!==key)).slice(0,2);const alt=pos(r<st.cols?r:c,c<st.rows?c:r);const opts=K.shuffle([...new Set([key,alt!==key?alt:null,...wrong].filter(Boolean))].slice(0,4));
        K.ask({q:`Di manakah <b>${o[0]} ${o[1]}</b>?`,choices:opts,ans:key,hint:'Baca huruf lajur di bawah dahulu, kemudian nombor baris di sebelah kiri.',reveal:key,sayQ:'Lihat grid dan pilih kedudukan yang betul.',
          onReveal:()=>{st.sel=[c,r];sync();st.k=0;paint(false);K.run(async()=>{for(let i=0;i<T();i++){await K.wait(380);st.k=i+1;paint(i+1===T());}});},next:()=>api.challenge()});}
      else{const others=K.shuffle(ks.filter(x=>x!==key)).slice(0,3).map(x=>st.map[x][1]);
        K.ask({q:`Apakah objek di <b>${key}</b>?`,choices:K.shuffle([o[1],...others]),ans:o[1],hint:`Cari lajur ${LET[c]} di bawah, kemudian naik ke baris ${r+1}.`,reveal:o[1],sayQ:'Lihat grid dan pilih jawapan.',
          onReveal:()=>{st.sel=[c,r];sync();st.k=99;paint(true);},next:()=>api.challenge()});}}
  };
  return api;
};

/* =====================================================================
   AKTIVITI 2: ARAH & KOMPAS
   ===================================================================== */
SC.u8arah=function(opt,K){css();
  const {el}=K;
  const st={preset:'kenderaan',ref:[2,0],dir:'T',jarak:1,map:null,cols:4,rows:3};
  const wrap=el('div',{class:'u8-wrap'});K.root.append(wrap);
  let g=gridView(K,4,3,{p:false});g.onCell=(c,r)=>{st.ref=[c,r];paint(true);};
  const comp=S('svg',{viewBox:'0 0 120 120',width:'6.5em',role:'img','aria-label':'Kompas'});
  comp.append(S('circle',{cx:60,cy:60,r:40,fill:'var(--card)',stroke:'var(--card-line)','stroke-width':2}));
  const cmp={};[['U',60,14],['S',60,112],['T',110,66],['B',10,66]].forEach(([d,x,y])=>{const t=S('text',{x,y,'text-anchor':'middle','font-size':18,fill:'var(--paper-ink)'},d);cmp[d]=t;comp.append(t);});
  const needle=S('path',{d:'M60 26 L67 60 L60 94 L53 60Z',fill:'#E8384F'});comp.append(needle,S('circle',{cx:60,cy:60,r:4,fill:'var(--paper-ink)'}));
  const ans=el('div',{class:'u8-txt'});
  const pad=el('div',{class:'u8-pad'});
  const mk=(d,col,row)=>{const b=el('button',{type:'button','aria-label':DIR[d].n,html:`${DIR[d].ar}<small>${DIR[d].n}</small>`});b.style.gridColumn=col;b.style.gridRow=row;b.onclick=()=>{st.dir=d;paint(true);};pad.append(b);return b;};
  const pb={U:mk('U',2,1),B:mk('B',1,2),T:mk('T',3,2),S:mk('S',2,3)};const mid=el('div',{class:'mid',text:'🧭'});mid.style.gridColumn=2;mid.style.gridRow=2;pad.append(mid);
  const side=el('div',{class:'u8-side'},K.card('Arah',el('div',{class:'mk-row'},comp,pad)),K.card('Jawapan',ans));
  const gc=K.card('Klik objek rujukan',g.svg);gc.style.maxWidth='24em';gc.style.width='100%';wrap.append(gc,side);
  const sj=K.stepper('Jarak (petak)',{min:1,max:3,val:1,fn:v=>{st.jarak=v;paint(true);}});
  const setPre=K.seg([['kenderaan','🚗 Kenderaan'],['pasar','🍉 Pasar'],['akuarium','🐠 Akuarium']],st.preset,v=>load(v));
  function load(p){st.preset=p;st.map=PRE[p].o;st.cols=PRE[p].cols;st.rows=PRE[p].rows;g.size(st.cols,st.rows);g.objs(st.map);const ks=Object.keys(st.map);st.ref=parse(K.pick(ks));paint(true);}
  function target(){const D=DIR[st.dir];return [st.ref[0]+D.dc*st.jarak,st.ref[1]+D.dr*st.jarak];}
  function name(c,r){const o=st.map[pos(c,r)];return o?o[1]:null;}
  function paint(talk){g.clearHl();const [c,r]=st.ref,[tc,tr]=target(),D=DIR[st.dir];
    Object.keys(pb).forEach(d=>{pb[d].style.borderColor=d===st.dir?'var(--pv-ratus)':'';pb[d].style.background=d===st.dir?'var(--pv-ratus-s)':'';cmp[d].setAttribute('fill',d===st.dir?'#E8384F':'var(--paper-ink)');});
    needle.setAttribute('transform',`rotate(${({U:0,T:90,S:180,B:270})[st.dir]} 60 60)`);
    g.cellHl(c,r,'#8C5BE8',4);
    const inside=tc>=0&&tr>=0&&tc<st.cols&&tr<st.rows;const rn=name(c,r)||'petak '+pos(c,r);
    if(inside){g.cellHl(tc,tr,'#21A35B',4);g.arrow(c,r,tc,tr,'#21A35B',String(st.jarak));}
    const tn=inside?name(tc,tr):null;const jt=st.jarak===1?'Di sebelah':st.jarak+' petak ke';
    ans.innerHTML=inside?`${jt} <b>${D.n}</b> (${D.m}) <b>${rn}</b> ialah <b>${tn||'petak kosong'}</b> (${pos(tc,tr)}).`:`Tiada petak ${st.jarak} petak ke ${D.n} ${rn}: sudah di tepi grid.`;
    if(talk)K.say(inside?(tn?`${jt} ${D.n} ${rn} ialah <b>${tn}</b>.`:`${jt} ${D.n} ${rn} ialah petak kosong <b>${pos(tc,tr)}</b>.`):`Tiada petak di sebelah ${D.n} ${rn}. Pilih arah lain.`,inside?'yes':'no');}
  const ORD=['U','T','S','B'];let si=0;
  const api={
    setOpt(o){if(o.preset){st.preset=o.preset;setPre(o.preset);}if(!st.map||o.preset)load(st.preset);if(o.ref){const p=parse(o.ref);if(p)st.ref=p;}if(o.dir&&DIR[o.dir])st.dir=o.dir;if(o.jarak){st.jarak=K.clamp(+o.jarak,1,3);sj.set(st.jarak,true);}paint(true);},
    random(){const ks=Object.keys(st.map);st.ref=parse(K.pick(ks));st.dir=K.pick(ORD);st.jarak=K.rand(1,2);sj.set(st.jarak,true);paint(true);},
    step(){st.dir=ORD[si++%4];paint(true);K.stepLabel('👣 Arah '+(((si-1)%4)+1)+'/4');},
    reset(){si=0;st.jarak=1;sj.set(1,true);st.dir='U';paint(false);K.say('Klik satu objek, kemudian pilih arah dan jarak.');},
    challenge(){const ks=Object.keys(st.map);let q=null;for(let t=0;t<60&&!q;t++){const ref=parse(K.pick(ks)),d=K.pick(ORD),j=Math.random()<.7?1:2;const tc=ref[0]+DIR[d].dc*j,tr=ref[1]+DIR[d].dr*j;const tn=tc>=0&&tr>=0&&tc<st.cols&&tr<st.rows?name(tc,tr):null;if(tn)q={ref,d,j,tn};}
      if(!q){api.random();return;}const rn=name(q.ref[0],q.ref[1]);const others=K.shuffle(ks.map(k=>st.map[k][1]).filter(x=>x!==q.tn&&x!==rn)).slice(0,3);
      K.ask({q:`Apakah yang berada ${q.j===1?'di sebelah':q.j+' petak ke'} <b>${DIR[q.d].n}</b> ${rn}?`,choices:K.shuffle([q.tn,...others]),ans:q.tn,hint:`${DIR[q.d].n[0].toUpperCase()+DIR[q.d].n.slice(1)} = ${DIR[q.d].m}. Mula dari ${rn}.`,reveal:q.tn,sayQ:'Lihat grid dan kompas.',
        onReveal:()=>{st.ref=q.ref;st.dir=q.d;st.jarak=q.j;sj.set(q.j,true);paint(true);},next:()=>api.challenge()});}
  };
  return api;
};

/* =====================================================================
   AKTIVITI 3: GERAK WATAK
   ===================================================================== */
SC.u8gerak=function(opt,K){css();
  const {el}=K;
  const st={cols:5,rows:5,start:[0,0],target:[3,2],moves:[],n:2,kompas:false,busy:false,k:0};
  const wrap=el('div',{class:'u8-wrap'});K.root.append(wrap);
  const g=gridView(K,5,5);let h=null;
  const pad=el('div',{class:'u8-pad'});const pb={};
  [['U',2,1],['B',1,2],['T',3,2],['S',2,3]].forEach(([d,c,r])=>{const b=el('button',{type:'button'});b.style.gridColumn=c;b.style.gridRow=r;b.onclick=()=>move(d);pad.append(b);pb[d]=b;});
  const mid=el('div',{class:'mid',text:'🐱'});mid.style.gridColumn=2;mid.style.gridRow=2;pad.append(mid);
  const where=el('div',{class:'u8-big'});const log=el('ol',{class:'u8-log'});
  const side=el('div',{class:'u8-side'},K.card('Gerak',pad),K.card('Kedudukan kucing',where),K.card('Langkah',log));
  const gc=K.card(null,g.svg);gc.style.maxWidth='24em';gc.style.width='100%';wrap.append(gc,side);
  const sn=K.stepper('Bilangan petak',{min:1,max:5,val:2,fn:v=>{st.n=v;}});
  const setK=K.seg([['0','Kiri / kanan'],['1','Kompas']],'0',v=>{st.kompas=v==='1';labels();renderLog();});
  function labels(){Object.keys(pb).forEach(d=>pb[d].innerHTML=`${DIR[d].ar}<small>${st.kompas?DIR[d].n:DIR[d].m}</small>`);}
  function draw(){g.size(st.cols,st.rows);g.cellHl(st.target[0],st.target[1],'#F5C33B',3);g.ob.append(S('text',{x:g.X(st.target[0]),y:g.Y(st.target[1])+12,'text-anchor':'middle','font-size':32},'⭐'));
    g.cellHl(st.start[0],st.start[1],'#8C5BE8',2);h=hero(g,'🐱');h.at(st.start[0],st.start[1]);}
  function path(upto){g.pa.replaceChildren();let c=st.start[0],r=st.start[1];st.moves.slice(0,upto).forEach(([d,n],i)=>{const c2=c+DIR[d].dc*n,r2=r+DIR[d].dr*n;g.arrow(c,r,c2,r2,['#2F80ED','#E0661A','#21A35B','#8C5BE8'][i%4],String(n));c=c2;r=r2;});return [c,r];}
  function renderLog(hi){log.replaceChildren();if(!st.moves.length)log.append(el('li',{style:{listStyle:'none',marginLeft:'-1.2em',color:'var(--paper-muted)'},text:'Tekan anak panah untuk bergerak.'}));
    let c=st.start[0],r=st.start[1];st.moves.forEach(([d,n],i)=>{c+=DIR[d].dc*n;r+=DIR[d].dr*n;log.append(el('li',{class:i===hi?'on':'',html:`${n} petak ke ${dirTxt(d,st.kompas)} → <b>${pos(c,r)}</b>`}));});
    where.innerHTML=pos(h.c,h.r)+`<small>mula di ${pos(st.start[0],st.start[1])}, bintang di ${pos(st.target[0],st.target[1])}</small>`;
    K.stepLabel(st.moves.length?'👣 Ulang tayang '+Math.min(st.k+1,st.moves.length)+'/'+st.moves.length:'👣 Langkah');}
  function move(d){if(st.busy)return;const D=DIR[d];let n=st.n;const mx=d==='T'?st.cols-1-h.c:d==='B'?h.c:d==='U'?st.rows-1-h.r:h.r;
    if(mx<=0){K.say(`Tidak boleh bergerak ke ${dirTxt(d,st.kompas)}: sudah di tepi grid!`,'no');return;}
    if(n>mx){n=mx;K.say(`Hanya ${mx} petak lagi ke ${dirTxt(d,st.kompas)}.`,'no');}
    st.busy=true;st.moves.push([d,n]);st.k=st.moves.length;
    K.run(async()=>{for(let i=0;i<n;i++)await hop(K,g,h,h.c+D.dc,h.r+D.dr);path(st.moves.length);renderLog(st.moves.length-1);
      if(h.c===st.target[0]&&h.r===st.target[1]){K.say(`Syabas! Kucing sampai ke bintang di <b>${pos(h.c,h.r)}</b> dengan ${st.moves.length} gerakan.`,'yes');K.celebrate();}
      else K.say(`${n} petak ke ${dirTxt(d,st.kompas)}. Kucing kini di <b>${pos(h.c,h.r)}</b>.`);}).finally(()=>{st.busy=false;});}
  function fresh(){draw();path(st.moves.length);if(st.moves.length){const e=path(st.moves.length);h.at(e[0],e[1]);}renderLog();}
  function rnd(){st.cols=K.rand(4,6);st.rows=K.rand(4,6);st.start=[K.rand(0,1),K.rand(0,1)];do{st.target=[K.rand(0,st.cols-1),K.rand(0,st.rows-1)];}while(Math.abs(st.target[0]-st.start[0])+Math.abs(st.target[1]-st.start[1])<3);st.moves=[];st.k=0;}
  const api={
    setOpt(o){st.busy=false;if(o.kompas!=null){st.kompas=!!o.kompas;setK(st.kompas?'1':'0');}
      if(o.start){st.start=parse(o.start)||st.start;st.target=parse(o.target)||st.target;st.moves=(o.moves||[]).map(x=>x.slice());st.cols=o.cols||Math.max(5,st.target[0]+1);st.rows=o.rows||Math.max(5,st.target[1]+1);}
      else if(!st.inited){rnd();}st.inited=true;labels();fresh();st.k=0;
      K.say(st.moves.length?'Tekan 👣 untuk melihat setiap gerakan satu demi satu.':`Bawa kucing ke ⭐ <b>${pos(st.target[0],st.target[1])}</b>. Pilih bilangan petak, kemudian tekan anak panah.`);},
    random(){st.busy=false;rnd();fresh();K.say(`Bawa kucing ke ⭐ <b>${pos(st.target[0],st.target[1])}</b>.`);},
    step(){if(st.busy||!st.moves.length){if(!st.moves.length)K.say('Gerakkan kucing dahulu dengan butang anak panah.');return;}
      if(st.k>=st.moves.length)st.k=0;const i=st.k;if(i===0){h.at(st.start[0],st.start[1]);g.pa.replaceChildren();}
      st.busy=true;const [d,n]=st.moves[i];K.run(async()=>{for(let j=0;j<n;j++)await hop(K,g,h,h.c+DIR[d].dc,h.r+DIR[d].dr);path(i+1);st.k=i+1;renderLog(i);
        K.say(`Gerakan ${i+1}: <b>${n} petak ke ${dirTxt(d,st.kompas)}</b> → ${pos(h.c,h.r)}.`,'yes');}).finally(()=>{st.busy=false;});},
    reset(){st.busy=false;st.moves=[];st.k=0;fresh();K.say('Kucing kembali ke tempat mula.');},
    challenge(){const cols=5,rows=5;let s,mv,e;for(let t=0;t<50;t++){s=[K.rand(0,2),K.rand(0,2)];const d1=K.pick(['T','B']),d2=K.pick(['U','S']);const n1=K.rand(1,3),n2=K.rand(1,3);mv=[[d1,n1],[d2,n2]];if(Math.random()<.5)mv.reverse();
        e=[s[0]+DIR[d1].dc*n1,s[1]+DIR[d2].dr*n2];if(e[0]>=0&&e[0]<cols&&e[1]>=0&&e[1]<rows)break;}
      const ansP=pos(e[0],e[1]);const opts=new Set([ansP]);const cand=[[e[0]+1,e[1]],[e[0],e[1]+1],[e[0]-1,e[1]],[e[1],e[0]],[e[0],e[1]-1]];K.shuffle(cand).forEach(p=>{if(opts.size<4&&p[0]>=0&&p[1]>=0&&p[0]<cols&&p[1]<rows)opts.add(pos(p[0],p[1]));});
      K.ask({q:`Kucing mula di <b>${pos(s[0],s[1])}</b>. Ia bergerak ${mv.map(([d,n])=>`<b>${n} petak ke ${dirTxt(d,st.kompas)}</b>`).join(', kemudian ')}. Di manakah kucing sekarang?`,choices:K.shuffle([...opts]),ans:ansP,
        hint:'Gerak satu arahan pada satu masa. Kanan/timur: huruf bertambah. Atas/utara: nombor bertambah.',reveal:ansP,sayQ:'Bayangkan kucing bergerak di atas grid.',
        onReveal:()=>{api.setOpt({start:pos(s[0],s[1]),target:ansP,moves:mv,cols,rows});},next:()=>api.challenge()});},
    dispose(){st.busy=false;}
  };
  return api;
};

/* =====================================================================
   AKTIVITI 4: CARI HARTA
   ===================================================================== */
SC.u8harta=function(opt,K){css();
  const {el}=K;
  const st={cols:6,rows:5,n:3,start:[0,0],moves:[],k:0,kompas:true,busy:false,guess:null,map:{}};
  const wrap=el('div',{class:'u8-wrap'});K.root.append(wrap);
  const g=gridView(K,6,5);let h=null;g.onCell=(c,r)=>guess(c,r);
  const ins=el('ol',{class:'u8-ins'});const res=el('div',{class:'u8-txt'});
  const side=el('div',{class:'u8-side'},K.card('📜 Peta harta: arahan',ins),K.card(null,res));
  const gc=K.card('Klik petak harta (teka!) atau tekan 👣',g.svg);gc.style.maxWidth='24em';gc.style.width='100%';wrap.append(gc,side);
  const sn=K.stepper('Bilangan arahan',{min:2,max:5,val:3,fn:v=>{st.n=v;gen();fresh();}});
  const setK=K.seg([['1','Kompas'],['0','Kiri / kanan']],'1',v=>{st.kompas=v==='1';renderIns();});
  function end(){let c=st.start[0],r=st.start[1];st.moves.forEach(([d,n])=>{c+=DIR[d].dc*n;r+=DIR[d].dr*n;});return [c,r];}
  function gen(){for(let t=0;t<200;t++){st.cols=6;st.rows=5;st.start=[K.rand(0,2),K.rand(0,1)];const mv=[];let c=st.start[0],r=st.start[1],last=null;let ok=true;
      for(let i=0;i<st.n;i++){const opts=['U','S','T','B'].filter(d=>!last||(DIR[d].dc===0)!==(DIR[last].dc===0));let done=false;
        for(const d of K.shuffle(opts)){const room=d==='T'?st.cols-1-c:d==='B'?c:d==='U'?st.rows-1-r:r;if(room<1)continue;const n=K.rand(1,Math.min(4,room));mv.push([d,n]);c+=DIR[d].dc*n;r+=DIR[d].dr*n;last=d;done=true;break;}
        if(!done){ok=false;break;}}
      if(ok&&(c!==st.start[0]||r!==st.start[1])){st.moves=mv;break;}}
    const e=end();const deco=['🌴','🪨','🌵','🏝️','🦜','🐚','🌺','🦀'];st.map={};const free=[];for(let c=0;c<st.cols;c++)for(let r=0;r<st.rows;r++){const p=pos(c,r);if(!(c===e[0]&&r===e[1])&&!(c===st.start[0]&&r===st.start[1]))free.push(p);}
    K.shuffle(free).slice(0,5).forEach((p,i)=>st.map[p]=[deco[i%deco.length],'hiasan']);st.k=0;st.guess=null;}
  function renderIns(){ins.replaceChildren();ins.append(el('li',{class:st.k>0?'on':'now',html:`Mula di <b>${pos(st.start[0],st.start[1])}</b>.`}));
    st.moves.forEach(([d,n],i)=>ins.append(el('li',{class:i<st.k?'on':i===st.k?'now':'',html:`Gerak <b>${n} petak</b> ke <b>${dirTxt(d,st.kompas)}</b>.`})));
    ins.append(el('li',{class:st.k>=st.moves.length?'now':'',html:'Gali! 💎'}));K.stepLabel(st.k>=st.moves.length?'👣 Ulang':'👣 Arahan '+(st.k+1)+'/'+st.moves.length);}
  function fresh(){g.size(st.cols,st.rows);g.objs(st.map);g.cellHl(st.start[0],st.start[1],'#8C5BE8',2);h=hero(g,'🧒');h.at(st.start[0],st.start[1]);renderIns();
    res.innerHTML='Di manakah harta? Teka dahulu, kemudian tekan 👣 untuk ikut arahan.';}
  function reveal(){const e=end();g.ob.append(S('text',{x:g.X(e[0]),y:g.Y(e[1])+12,'text-anchor':'middle','font-size':34},'💎'));g.cellHl(e[0],e[1],'#21A35B',4);
    res.innerHTML=`Harta di <b>${pos(e[0],e[1])}</b>!`+(st.guess?` Tekaan anda: <b>${st.guess}</b> ${st.guess===pos(e[0],e[1])?'✅':'❌'}`:'');}
  function guess(c,r){if(st.busy)return;const e=end();st.guess=pos(c,r);g.cellHl(c,r,'#E8384F',3);
    if(c===e[0]&&r===e[1]){if(st.k<st.moves.length){st.k=st.moves.length;let p=st.start.slice();g.pa.replaceChildren();st.moves.forEach(([d,n],i)=>{const q=[p[0]+DIR[d].dc*n,p[1]+DIR[d].dr*n];g.arrow(p[0],p[1],q[0],q[1],['#2F80ED','#E0661A','#21A35B','#8C5BE8','#E8384F'][i%5],String(n));p=q;});h.at(e[0],e[1]);renderIns();}
      reveal();K.say(`Tepat! Harta di <b>${pos(e[0],e[1])}</b>. +1 bintang`,'yes');K.celebrate();K.star(1);}
    else K.say(`Belum tepat. Tekan 👣 untuk mengikut arahan satu demi satu.`,'no');}
  const api={
    setOpt(o){st.busy=false;if(o.start&&o.moves){st.start=parse(o.start)||[0,0];st.moves=o.moves.map(x=>x.slice());st.n=st.moves.length;sn.set(Math.max(2,Math.min(5,st.n)),true);st.k=0;st.guess=null;st.map={};}
      else{if(o.n){st.n=K.clamp(+o.n,2,5);sn.set(st.n,true);}if(!st.moves.length||o.n)gen();}
      if(o.kompas!=null){st.kompas=!!o.kompas;setK(st.kompas?'1':'0');}fresh();K.say('Ikut arahan peta untuk mencari 💎. Boleh teka dengan klik petak!');},
    random(){st.busy=false;gen();fresh();K.say('Peta harta baharu! Teka di mana 💎.');},
    step(){if(st.busy)return;if(st.k>=st.moves.length){st.k=0;fresh();return;}const i=st.k,[d,n]=st.moves[i];st.busy=true;
      K.run(async()=>{const c0=h.c,r0=h.r;for(let j=0;j<n;j++)await hop(K,g,h,h.c+DIR[d].dc,h.r+DIR[d].dr);g.arrow(c0,r0,h.c,h.r,['#2F80ED','#E0661A','#21A35B','#8C5BE8','#E8384F'][i%5],String(n));st.k=i+1;renderIns();
        if(st.k>=st.moves.length){reveal();K.say(`Sampai! Harta di <b>${pos(h.c,h.r)}</b>.`,'yes');}else K.say(`${n} petak ke ${dirTxt(d,st.kompas)} → <b>${pos(h.c,h.r)}</b>.`);}).finally(()=>{st.busy=false;});},
    reset(){st.busy=false;st.k=0;st.guess=null;fresh();},
    challenge(){const save={n:st.n,moves:st.moves,start:st.start,map:st.map};st.n=K.rand(2,3);gen();const e=end();const q={start:st.start,moves:st.moves};const ansP=pos(e[0],e[1]);
      Object.assign(st,save);const opts=new Set([ansP]);[[e[0]+1,e[1]],[e[0],e[1]-1],[e[0]-1,e[1]],[e[0],e[1]+1]].forEach(p=>{if(opts.size<4&&p[0]>=0&&p[1]>=0&&p[0]<6&&p[1]<5)opts.add(pos(p[0],p[1]));});
      K.ask({q:`Mula di <b>${pos(q.start[0],q.start[1])}</b>. `+q.moves.map(([d,n])=>`Gerak ${n} petak ke ${dirTxt(d,st.kompas)}.`).join(' ')+' Di manakah harta?',choices:K.shuffle([...opts]),ans:ansP,hint:'Ikut arahan satu demi satu. Utara: nombor baris bertambah. Timur: huruf lajur bertambah.',reveal:ansP,sayQ:'Ikut arahan dalam fikiran anda.',
        onReveal:()=>{api.setOpt({start:pos(q.start[0],q.start[1]),moves:q.moves});},next:()=>api.challenge()});}
  };
  return api;
};
Object.defineProperty(SC,'_u8',{value:{PRE,LET},enumerable:false,configurable:true});
})();
