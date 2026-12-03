/* ================= MAKMAL UNIT 7: BENTUK =================
   u7bentuk  : Bentuk 3D (pemapar 3D dalam SVG; seret untuk memusing, kira permukaan / tepi / bucu, ubah ukuran)
               so: {shape:'kuboid'|'kubus'|'prisma3'|'piramid'|'silinder'|'kon'|'sfera', mode:'muka'|'tepi'|'bucu'}
   u7poligon : Poligon Sekata (stepper bilangan sisi 3–8, sekata / tak sekata, kira sisi & bucu; mod Corak)
               so: {n:3..8, tak:true|false, view:'bentuk'|'corak', corak:'segi4'|'segi3'|'heks'|'okta'|'bunga'}
   u7simetri : Paksi Simetri (klik garis untuk "melipat" bentuk; cari semua paksi simetri)
               so: {shape:'segi4sama'|'segi4tepat'|'sekata'|'H'|'panah'|'heksPanjang'|'bintang'|'T'|'L'|'segi3kaki'|'segi3tak', n:3..8}
   u7isih    : Isih Bentuk (seret / klik kad ke kumpulan: prisma, poligon sekata, objek harian)
               so: {mode:'prisma'|'poligon'|'objek', count:4..10} */
(function(){'use strict';const SC=window.__SCENES;if(!SC)return;

const CSS=`
.u7-wrap{display:flex;flex-wrap:wrap;gap:.7em;justify-content:center;align-items:flex-start;width:100%}
.u7-svg{display:block;width:100%;max-width:20em;height:auto;touch-action:none;user-select:none;-webkit-user-select:none}
.u7-svg.grab{cursor:grab}.u7-svg.grab:active{cursor:grabbing}
.u7-tb{border-collapse:collapse;font-family:var(--display);font-size:.78em;min-width:12em}
.u7-tb td{padding:.26em .45em;border-bottom:1.5px solid var(--card-line);vertical-align:middle}
.u7-tb td:last-child{text-align:center;font-weight:700;font-size:1.12em;min-width:2.4em;white-space:nowrap}
.u7-tb tr.on td{background:var(--pv-ratus-s)}
.u7-tb tr.tot td{border-bottom:none}
.u7-ok{color:var(--op-add)}.u7-no{color:var(--op-sub)}
.u7-pills{display:flex;flex-wrap:wrap;gap:.35em;justify-content:center;max-width:36em}
.mk-sim .u7-pills .pill{font-size:.74rem;min-height:31px;padding:.15rem .6rem}
.u7-name{font-family:var(--display);font-weight:700;font-size:1.15em;text-align:center;line-height:1.15}
.u7-name small{display:block;font-size:.62em;color:var(--paper-muted);font-weight:600}
.u7-dims{display:flex;flex-wrap:wrap;gap:.3em .8em;justify-content:center;font-size:.8em}
.u7-svg text{font-family:var(--display);font-weight:700}
.u7-hit{cursor:pointer}
.u7-bank{display:flex;flex-wrap:wrap;gap:.45em;justify-content:center;align-content:flex-start;min-height:5.6em;padding:.45em;border-radius:14px;background:var(--card);border:2px dashed var(--card-line);width:100%;max-width:34em;box-sizing:border-box}
.u7-bank.hot{border-color:var(--pv-ratus)}
.u7-cd{width:5.3em;height:5.7em;border-radius:12px;background:var(--paper);border:2px solid var(--card-line);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.05em;touch-action:none;cursor:grab;user-select:none;-webkit-user-select:none;box-shadow:var(--mk-shadow);color:var(--paper-ink);font-family:var(--display);box-sizing:border-box;padding:.15em}
.u7-cd svg{width:4.2em;height:3.4em;display:block}
.u7-cd span{font-size:.68em;font-weight:600;line-height:1.05;text-align:center}
.u7-cd .em{font-size:2.1em;line-height:1.15}
.u7-cd.sel{outline:3px solid var(--pv-ratus);outline-offset:2px}
.u7-cd.ok{border-color:var(--op-add);background:var(--pv-puluh-s);cursor:default}
.u7-cd.no{border-color:var(--op-sub);animation:u7shake .45s}
.u7-cd.drag{position:fixed;z-index:9999;pointer-events:none;opacity:.92;transform:scale(1.08) rotate(-3deg);margin:0}
.u7-bks{display:grid;grid-template-columns:repeat(auto-fit,minmax(9.5em,1fr));gap:.6em;width:100%;max-width:34em}
.u7-bk{border:2.5px dashed var(--card-line);border-radius:16px;background:var(--card);min-height:7.2em;padding:.4em;display:flex;flex-direction:column;align-items:center;gap:.35em;cursor:pointer;box-sizing:border-box}
.u7-bk h4{margin:0;font-size:.85em;font-family:var(--display);text-align:center}
.u7-bk .in{display:flex;flex-wrap:wrap;gap:.35em;justify-content:center}
.u7-bk.hot{border-color:var(--pv-ratus);background:var(--pv-ratus-s)}
.u7-bk.b0 h4{color:var(--op-add)}.u7-bk.b1 h4{color:var(--op-mul)}.u7-bk.b2 h4{color:var(--op-div)}
.u7-qs svg{width:9em;height:auto;display:block;margin:.3em auto}
@keyframes u7shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
@keyframes u7pulse{0%,100%{opacity:1}50%{opacity:.55}}
.u7-pulse{animation:u7pulse 1s infinite}
`;
function css(){if(document.getElementById('mk7'))return;const s=document.createElement('style');s.id='mk7';s.textContent=CSS;document.head.append(s);}
const NS='http://www.w3.org/2000/svg';
function S(tag,p,...kids){const e=document.createElementNS(NS,tag);if(p)for(const k in p){if(p[k]!=null)e.setAttribute(k,p[k]);}kids.flat(9).forEach(k=>{if(k!=null)e.append(k.nodeType?k:document.createTextNode(String(k)));});return e;}
const PAL=['#F2802E','#2F80ED','#21A35B','#8C5BE8','#E8384F','#14A3B8','#F5C33B','#D9479B'];
const LENG='#F5B83B';
function shade(hex,f){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;
  if(f>1){const t=f-1;r+=(255-r)*t;g+=(255-g)*t;b+=(255-b)*t;}else{r*=f;g*=f;b*=f;}
  return 'rgb('+[r,g,b].map(x=>Math.round(Math.max(0,Math.min(255,x)))).join(',')+')';}

/* =====================================================================
   BENTUK 3D: jaringan {V, F:[{i,g}], G:[{k:'rata'|'lengkung',n}], E:[{p,closed}], B:[indeks bucu]}
   ===================================================================== */
function M(){return {V:[],F:[],G:[],E:[],B:[]};}
function edgesFromFaces(m){const seen=new Set();m.F.forEach(f=>f.i.forEach((a,j)=>{const b=f.i[(j+1)%f.i.length];const k=a<b?a+'_'+b:b+'_'+a;if(!seen.has(k)){seen.add(k);m.E.push({p:[a,b]});}}));}
function mkBox(w,h,d){const m=M();
  for(let i=0;i<8;i++)m.V.push([(i&1?1:-1)*w/2,(i&2?1:-1)*h/2,(i&4?1:-1)*d/2]);
  [['kiri',[0,2,6,4]],['kanan',[1,3,7,5]],['bawah',[0,1,5,4]],['atas',[2,3,7,6]],['belakang',[0,1,3,2]],['depan',[4,5,7,6]]].forEach(([n,i])=>{m.G.push({k:'rata',n});m.F.push({i,g:m.G.length-1});});
  edgesFromFaces(m);m.B=[0,1,2,3,4,5,6,7];return m;}
function mkPrism3(L,b,h){const m=M();const y0=-h/3,y1=2*h/3;
  [-L/2,L/2].forEach(x=>{m.V.push([x,y0,-b/2],[x,y0,b/2],[x,y1,0]);});
  [['segi tiga kiri',[0,1,2]],['segi tiga kanan',[3,4,5]],['tapak',[0,1,4,3]],['sisi depan',[1,2,5,4]],['sisi belakang',[2,0,3,5]]].forEach(([n,i])=>{m.G.push({k:'rata',n});m.F.push({i,g:m.G.length-1});});
  edgesFromFaces(m);m.B=[0,1,2,3,4,5];return m;}
function mkPyr(a,h){const m=M();const yb=-h*.4;
  m.V.push([-a/2,yb,-a/2],[a/2,yb,-a/2],[a/2,yb,a/2],[-a/2,yb,a/2],[0,h*.6,0]);
  [['tapak',[0,1,2,3]],['sisi 1',[0,1,4]],['sisi 2',[1,2,4]],['sisi 3',[2,3,4]],['sisi 4',[3,0,4]]].forEach(([n,i])=>{m.G.push({k:'rata',n});m.F.push({i,g:m.G.length-1});});
  edgesFromFaces(m);m.B=[0,1,2,3,4];return m;}
function ring(m,r,y,N){const s=m.V.length;for(let i=0;i<N;i++){const a=i/N*Math.PI*2;m.V.push([r*Math.cos(a),y,r*Math.sin(a)]);}return Array.from({length:N},(_,i)=>s+i);}
function mkCyl(r,h){const m=M(),N=36;const b=ring(m,r,-h/2,N),t=ring(m,r,h/2,N);
  m.G.push({k:'rata',n:'bulatan bawah'},{k:'rata',n:'bulatan atas'},{k:'lengkung',n:'permukaan melengkung'});
  m.F.push({i:b.slice().reverse(),g:0},{i:t,g:1});for(let i=0;i<N;i++){const j=(i+1)%N;m.F.push({i:[b[i],b[j],t[j],t[i]],g:2});}
  m.E.push({p:b,closed:true},{p:t,closed:true});m.B=[];return m;}
function mkCone(r,h){const m=M(),N=36;const b=ring(m,r,-h/3,N);m.V.push([0,2*h/3,0]);const ap=m.V.length-1;
  m.G.push({k:'rata',n:'tapak bulatan'},{k:'lengkung',n:'permukaan melengkung'});
  m.F.push({i:b.slice().reverse(),g:0});for(let i=0;i<N;i++){const j=(i+1)%N;m.F.push({i:[b[i],b[j],ap],g:1});}
  m.E.push({p:b,closed:true});m.B=[ap];return m;}
function mkSph(r){const m=M(),LA=12,LO=24;m.V.push([0,r,0]);
  for(let j=1;j<LA;j++){const p=j/LA*Math.PI;for(let i=0;i<LO;i++){const a=i/LO*Math.PI*2;m.V.push([r*Math.sin(p)*Math.cos(a),r*Math.cos(p),r*Math.sin(p)*Math.sin(a)]);}}
  m.V.push([0,-r,0]);const bot=m.V.length-1,id=(j,i)=>1+(j-1)*LO+(i%LO);m.G.push({k:'lengkung',n:'permukaan melengkung'});
  for(let i=0;i<LO;i++){m.F.push({i:[0,id(1,i+1),id(1,i)],g:0});m.F.push({i:[bot,id(LA-1,i),id(LA-1,i+1)],g:0});}
  for(let j=1;j<LA-1;j++)for(let i=0;i<LO;i++)m.F.push({i:[id(j,i),id(j,i+1),id(j+1,i+1),id(j+1,i)],g:0});
  m.B=[];return m;}
const SH3={
  kuboid:{n:'Kuboid',alt:'Prisma segi empat tepat',dims:[['Panjang',5],['Lebar',3],['Tinggi',3]],mk:d=>mkBox(d[0],d[2],d[1]),dua:true},
  kubus:{n:'Kubus',alt:'Prisma segi empat sama',dims:[['Sisi',4]],mk:d=>mkBox(d[0],d[0],d[0]),dua:true},
  prisma3:{n:'Prisma segi tiga',alt:'Tapak berbentuk segi tiga',dims:[['Panjang',6],['Tapak',4],['Tinggi',4]],mk:d=>mkPrism3(d[0],d[1],d[2]),dua:true},
  piramid:{n:'Piramid',alt:'Tapak segi empat sama',dims:[['Tapak',4],['Tinggi',5]],mk:d=>mkPyr(d[0],d[1]),dua:false},
  silinder:{n:'Silinder',alt:'Ada permukaan melengkung',dims:[['Jejari',2],['Tinggi',5]],mk:d=>mkCyl(d[0],d[1]),dua:false},
  kon:{n:'Kon',alt:'Ada permukaan melengkung',dims:[['Jejari',2],['Tinggi',5]],mk:d=>mkCone(d[0],d[1]),dua:false},
  sfera:{n:'Sfera',alt:'Seperti bola',dims:[['Jejari',3]],mk:d=>mkSph(d[0]),dua:false}};
const KEYS3=Object.keys(SH3);
function info3(k){const s=SH3[k],m=s.mk(s.dims.map(x=>x[1]));const rata=m.G.filter(g=>g.k==='rata').length,leng=m.G.length-rata;
  return {rata,leng,tepi:m.E.length,bucu:m.B.length,dua:s.dua,prisma:rata>=5&&s.dua&&!leng};}
function whyPrisma(k){const I=info3(k),n=SH3[k].n;
  if(I.prisma)return `${n} ialah prisma: ${I.rata} permukaan rata, 2 permukaan bertentangan yang sama bentuk dan tiada permukaan melengkung.`;
  if(I.leng)return `${n} bukan prisma kerana ada permukaan melengkung.`;
  return `${n} bukan prisma kerana tiada 2 permukaan bertentangan yang sama bentuk.`;}
function prep(m){const c=[0,0,0];m.V.forEach(v=>{c[0]+=v[0];c[1]+=v[1];c[2]+=v[2];});m.C=c.map(x=>x/m.V.length);
  const ef={};m.F.forEach((f,fi)=>f.i.forEach((a,j)=>{const b=f.i[(j+1)%f.i.length];const k=a<b?a+'_'+b:b+'_'+a;(ef[k]=ef[k]||[]).push(fi);}));m.EF=ef;
  const vf={};m.F.forEach((f,fi)=>f.i.forEach(a=>{(vf[a]=vf[a]||[]).push(fi);}));m.VF=vf;let r=0;m.V.forEach(v=>{r=Math.max(r,Math.hypot(v[0]-m.C[0],v[1]-m.C[1],v[2]-m.C[2]));});m.R=r;return m;}
const LV=(()=>{const v=[-.35,.62,.7],l=Math.hypot(...v);return v.map(x=>x/l);})();
/* lukis jaringan ke dalam kumpulan SVG g. hl={mode,k} */
function draw3(g,m,yaw,pitch,cx,cy,sc,hl){
  g.replaceChildren();hl=hl||{mode:'',k:0};
  const cyw=Math.cos(yaw),syw=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
  const P=m.V.map(v=>{const x=v[0]-m.C[0],y=v[1]-m.C[1],z=v[2]-m.C[2];const x1=x*cyw+z*syw,z1=-x*syw+z*cyw;const y2=y*cp-z1*sp,z2=y*sp+z1*cp;return {x:cx+sc*x1,y:cy-sc*y2,X:x1,Y:y2,Z:z2};});
  const FI=m.F.map(f=>{let nx=0,ny=0,nz=0,ax=0,ay=0,az=0;const L=f.i.length;
    for(let j=0;j<L;j++){const a=P[f.i[j]],b=P[f.i[(j+1)%L]];nx+=(a.Y-b.Y)*(a.Z+b.Z);ny+=(a.Z-b.Z)*(a.X+b.X);nz+=(a.X-b.X)*(a.Y+b.Y);ax+=a.X;ay+=a.Y;az+=a.Z;}
    ax/=L;ay/=L;az/=L;if(nx*ax+ny*ay+nz*az<0){nx=-nx;ny=-ny;nz=-nz;}const l=Math.hypot(nx,ny,nz)||1;
    return {n:[nx/l,ny/l,nz/l],front:nz/l>1e-4,z:az,cx:ax,cy:ay};});
  const mode=hl.mode,k=hl.k;
  const gOn=gi=>mode==='muka'&&gi<k;
  const colG=gi=>m.G[gi].k==='lengkung'?LENG:PAL[gi%PAL.length];
  const base=mode==='muka'?'#B9C7DA':'#AFC3DD';
  const order=m.F.map((f,i)=>i).sort((a,b)=>FI[a].z-FI[b].z);
  const curved=m.G.some(x=>x.k==='lengkung');
  /* muka belakang yang ditanda: lukis dahulu (separa lut) */
  order.forEach(fi=>{const f=m.F[fi],I=FI[fi];if(I.front||!gOn(f.g))return;
    g.append(S('polygon',{points:f.i.map(i=>P[i].x.toFixed(1)+','+P[i].y.toFixed(1)).join(' '),fill:colG(f.g),'fill-opacity':.45,stroke:colG(f.g),'stroke-width':m.G[f.g].k==='lengkung'?.5:1.5,'stroke-dasharray':m.G[f.g].k==='lengkung'?null:'5 4'}));});
  const op=mode==='muka'&&m.G.some((x,gi)=>gOn(gi)&&!m.F.some((f,fi)=>f.g===gi&&FI[fi].front))?.62:.96;
  order.forEach(fi=>{const f=m.F[fi],I=FI[fi];if(!I.front)return;
    const lit=.66+.42*Math.max(0,I.n[0]*LV[0]+I.n[1]*LV[1]+I.n[2]*LV[2]);
    const c=shade(gOn(f.g)?colG(f.g):base,lit);
    g.append(S('polygon',{points:f.i.map(i=>P[i].x.toFixed(1)+','+P[i].y.toFixed(1)).join(' '),fill:c,'fill-opacity':op,stroke:m.G[f.g].k==='lengkung'||curved&&f.i.length>4?c:'none','stroke-width':m.G[f.g].k==='lengkung'?.8:0,'stroke-linejoin':'round'}));});
  /* tepi */
  const eOn=ei=>mode==='tepi'&&ei<k;
  m.E.forEach((e,ei)=>{const p=e.p,n=e.closed?p.length:p.length-1;let run=[],hid=null;
    const flush=()=>{if(run.length<2)return;const on=eOn(ei);
      g.append(S('polyline',{points:run.map(i=>P[i].x.toFixed(1)+','+P[i].y.toFixed(1)).join(' '),fill:'none',stroke:on?'#E8384F':'var(--paper-ink)','stroke-width':on?(hid?3.5:5):(hid?1.4:2.4),'stroke-dasharray':hid?'6 5':null,'stroke-opacity':hid?(on?.8:.5):1,'stroke-linecap':'round','stroke-linejoin':'round'}));};
    for(let j=0;j<n;j++){const a=p[j],b=p[(j+1)%p.length];const key=a<b?a+'_'+b:b+'_'+a;const h=(m.EF[key]||[]).every(fi=>!FI[fi].front);
      if(hid===null||h!==hid){flush();run=[a];hid=h;}run.push(b);}flush();});
  /* lencana */
  const badge=(x,y,t,col,dim)=>{const b=S('g',{opacity:dim?.6:1});b.append(S('circle',{cx:x,cy:y,r:11,fill:col,stroke:'#fff','stroke-width':2}),S('text',{x,y:y+4.5,'text-anchor':'middle','font-size':13,fill:'#fff'},t));g.append(b);};
  if(mode==='muka'&&!hl.nob){let nr=0,nl=0;m.G.forEach((gr,gi)=>{const fs=m.F.map((f,fi)=>fi).filter(fi=>m.F[fi].g===gi);const lab=gr.k==='lengkung'?'L'+(++nl):String(++nr);
      if(!gOn(gi))return;let best=fs.filter(fi=>FI[fi].front);const dim=!best.length;if(dim)best=fs;
      let sx=0,sy=0,cnt=0;if(gr.k==='lengkung'){const f=best.reduce((a,b)=>FI[b].z>FI[a].z?b:a);m.F[f].i.forEach(i=>{sx+=P[i].x;sy+=P[i].y;cnt++;});}
      else best.forEach(fi=>m.F[fi].i.forEach(i=>{sx+=P[i].x;sy+=P[i].y;cnt++;}));
      badge(sx/cnt,sy/cnt,lab,gr.k==='lengkung'?'#C27A00':'#2F80ED',dim);});}
  if(mode==='tepi')m.E.forEach((e,ei)=>{if(!eOn(ei))return;let pt;if(e.closed){const i=e.p.reduce((a,b)=>P[b].Z+P[b].y*.002>P[a].Z+P[a].y*.002?b:a);pt=P[i];}else{const a=P[e.p[0]],b=P[e.p[1]];pt={x:(a.x+b.x)/2,y:(a.y+b.y)/2};}
    const hid=e.closed?false:(()=>{const a=e.p[0],b=e.p[1],key=a<b?a+'_'+b:b+'_'+a;return (m.EF[key]||[]).every(fi=>!FI[fi].front);})();badge(pt.x,pt.y,ei+1,'#E8384F',hid);});
  if(mode==='bucu')m.B.forEach((vi,bi)=>{const on=bi<k;const p=P[vi];const hid=(m.VF[vi]||[]).every(fi=>!FI[fi].front);
    g.append(S('circle',{cx:p.x,cy:p.y,r:on?7:4,fill:on?'#8C5BE8':'var(--paper-ink)',stroke:'#fff','stroke-width':on?2:1,opacity:hid?.6:1}));
    if(on){const dx=p.x-cx,dy=p.y-cy,l=Math.hypot(dx,dy)||1;badge(p.x+dx/l*20,p.y+dy/l*20,bi+1,'#8C5BE8',hid);}});
}
function thumb3(key,dims,yaw,pitch,w,h,hl){const s=SH3[key];const m=prep(s.mk(dims||s.dims.map(x=>x[1])));
  let r=0;m.V.forEach(v=>{r=Math.max(r,Math.hypot(v[0]-m.C[0],v[1]-m.C[1],v[2]-m.C[2]));});
  const svg=S('svg',{viewBox:`0 0 ${w} ${h}`,'aria-hidden':'true'}),g=S('g');svg.append(g);draw3(g,m,yaw==null?.6:yaw,pitch==null?.42:pitch,w/2,h/2,Math.min(w,h)*.46/r,hl||{mode:'muka',k:99,nob:true});return svg;}

/* ---------------- poligon 2D ---------------- */
const PNAME={3:'Segi tiga sama sisi',4:'Segi empat sama',5:'Pentagon sekata',6:'Heksagon sekata',7:'Heptagon sekata',8:'Oktagon sekata'};
const PSHORT={3:'segi tiga',4:'segi empat',5:'pentagon',6:'heksagon',7:'heptagon',8:'oktagon'};
function regPts(n,cx,cy,R,rot){const o=(n%2===0?Math.PI/n:0)+(rot||0);return Array.from({length:n},(_,i)=>{const a=-Math.PI/2+o+i*2*Math.PI/n;return [cx+R*Math.cos(a),cy+R*Math.sin(a)];});}
function irrPts(n,cx,cy,R){for(let t=0;t<60;t++){const o=(n%2===0?Math.PI/n:0);const pts=Array.from({length:n},(_,i)=>{const a=-Math.PI/2+o+i*2*Math.PI/n+(Math.random()-.5)*.75*Math.PI/n;const r=R*(.68+Math.random()*.44);return [cx+r*Math.cos(a),cy+r*Math.sin(a)];});
    const L=pts.map((p,i)=>Math.hypot(p[0]-pts[(i+1)%n][0],p[1]-pts[(i+1)%n][1]));if(Math.max(...L)/Math.min(...L)>1.3)return pts;}
  return regPts(n,cx,cy,R).map((p,i)=>[p[0]*(1+.2*(i%2)),p[1]]);}
const ptsStr=p=>p.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' ');
function tilesFor(corak,s,P,n0){const t=[],W=360,H=260;const add=(pts,c)=>t.push({pts,c});
    if(corak==='segi4'){const a=H/s;for(let r=0;r<s;r++)for(let c=0;c*a<W;c++)add([[c*a,r*a],[c*a+a,r*a],[c*a+a,r*a+a],[c*a,r*a+a]],P[(r+c)%2]);}
    else if(corak==='segi3'){const h=H/s,a=h/Math.sin(Math.PI/3);for(let r=0;r<s;r++){const off=r%2?a/2:0;for(let c=-1;c*a/2<W+a;c++){const x=c*a/2-off,up=(c+r)%2===0;
        add(up?[[x,r*h+h],[x+a/2,r*h],[x+a,r*h+h]]:[[x,r*h],[x+a,r*h],[x+a/2,r*h+h]],up?P[0]:P[1]);}}}
    else if(corak==='heks'){const R=H/(s*1.732+.5)/1.0,w=R*1.5,h=R*1.732;for(let c=0;c*w<W+R;c++)for(let r=0;r<s+1;r++){const cx=c*w,cy=r*h+(c%2?h/2:0);
        add(regPts(6,cx,cy,R,Math.PI/6+Math.PI/6).map(p=>p),P[(c%3+r)%3]);}}
    else if(corak==='okta'){const w=H/s,a=w/(1+Math.SQRT2),e=(w-a)/2;for(let r=0;r<s;r++)for(let c=0;c*w<W;c++){const x=c*w,y=r*w;
        add([[x+e,y],[x+e+a,y],[x+w,y+e],[x+w,y+e+a],[x+e+a,y+w],[x+e,y+w],[x,y+e+a],[x,y+e]],P[(r+c)%2]);
        add([[x+w-e,y+w],[x+w,y+w-e],[x+w+e,y+w],[x+w,y+w+e]].map(p=>p),P[2]);}}
    else{const n=n0,cnt=s*2,R=46+s*4;for(let i=0;i<cnt;i++){const ang=i*2*Math.PI/cnt;const cx=180+R*.62*Math.cos(ang),cy=130+R*.62*Math.sin(ang);add(regPts(n,cx,cy,R*.62,ang),P[i%3]);}}
  return t;}

/* =====================================================================
   AKTIVITI 1: BENTUK 3D
   ===================================================================== */
SC.u7bentuk=function(opt,K){css();
  const {el}=K;
  const st={shape:'kuboid',mode:'muka',k:0,yaw:.62,pitch:.42,dims:{}};
  KEYS3.forEach(k=>st.dims[k]=SH3[k].dims.map(x=>x[1]));
  let m=null,spin=false,raf=0,alive=true;
  /* susun atur */
  const pills=el('div',{class:'u7-pills'});K.root.append(pills);
  const setShape=K.seg(KEYS3.map(k=>[k,SH3[k].n]),st.shape,v=>{st.shape=v;st.mode=st.mode||'muka';build(true);},pills);
  const wrap=el('div',{class:'u7-wrap'});K.root.append(wrap);
  const svg=S('svg',{class:'u7-svg grab',viewBox:'0 0 360 300',role:'img','aria-label':'Bentuk 3D. Seret untuk memusing.'});const g=S('g');svg.append(g);
  const hint=S('text',{x:180,y:292,'text-anchor':'middle','font-size':12,fill:'var(--paper-muted)'},'↔ Seret untuk memusing');svg.append(hint);
  const nameEl=el('div',{class:'u7-name'});
  const dimsEl=el('div',{class:'u7-dims'});
  const left=K.card(null,nameEl,svg,dimsEl);left.style.maxWidth='22em';left.style.width='100%';
  const tb=el('table',{class:'u7-tb'});const right=K.card('Ciri-ciri',tb);
  wrap.append(left,right);
  const setMode=K.seg([['muka','🟦 Permukaan'],['tepi','📏 Tepi'],['bucu','🔴 Bucu']],st.mode,v=>{st.mode=v;st.k=total();paint();talk();});
  const spinB=K.toggle('🔄 Pusing',false,v=>{spin=v;if(v)loop();});
  /* seret untuk memusing */
  let drag=null;
  svg.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,yaw:st.yaw,pitch:st.pitch};try{svg.setPointerCapture(e.pointerId);}catch(_){}e.preventDefault();});
  svg.addEventListener('pointermove',e=>{if(!drag)return;const r=svg.getBoundingClientRect(),f=360/r.width;
    st.yaw=drag.yaw+(e.clientX-drag.x)*f*.012;st.pitch=K.clamp(drag.pitch+(e.clientY-drag.y)*f*.012,-1.45,1.45);paint();});
  const end=()=>{drag=null;};svg.addEventListener('pointerup',end);svg.addEventListener('pointercancel',end);
  function loop(){cancelAnimationFrame(raf);let t0=performance.now();
    const f=now=>{if(!alive||!spin)return;st.yaw+=(now-t0)*.0006;t0=now;if(!drag)paint();raf=requestAnimationFrame(f);};raf=requestAnimationFrame(f);}
  function total(){if(!m)return 0;return st.mode==='muka'?m.G.length:st.mode==='tepi'?m.E.length:m.B.length;}
  let dimSteps=[];
  function buildDims(){dimsEl.replaceChildren();const s=SH3[st.shape];
    dimSteps=s.dims.map(([lab],i)=>K.stepper(lab,{min:1,max:6,val:st.dims[st.shape][i],into:dimsEl,fn:v=>{st.dims[st.shape][i]=v;rebuildMesh();paint();
      const I=info3(st.shape);K.say(`Ukuran berubah, tetapi bilangan <b>permukaan (${I.rata+I.leng})</b>, <b>tepi (${I.tepi})</b> dan <b>bucu (${I.bucu})</b> tetap sama.`+(st.shape==='kuboid'&&isCube()?' <b>Semua sisi sama panjang: kuboid ini ialah kubus!</b>':''),'yes');}}));}
  const isCube=()=>{const d=st.dims.kuboid;return d[0]===d[1]&&d[1]===d[2];};
  function rebuildMesh(){const s=SH3[st.shape];m=prep(s.mk(st.dims[st.shape]));}
  function row(lab,val,on,cls){return el('tr',{class:on?'on':''},el('td',{html:lab}),el('td',{class:cls||'',html:String(val)}));}
  function paint(){if(!m)return;const s=SH3[st.shape];
    draw3(g,m,st.yaw,st.pitch,180,140,Math.min(30,122/m.R),{mode:st.mode,k:st.k});
    nameEl.innerHTML=(st.shape==='kuboid'&&isCube()?'Kuboid → Kubus':s.n)+`<small>${s.alt}</small>`;
    const I=info3(st.shape),mo=st.mode,k=st.k;
    /* kiraan semasa */
    let cr=0,cl=0;if(mo==='muka')m.G.forEach((x,gi)=>{if(gi<k){if(x.k==='rata')cr++;else cl++;}});
    const show=(full,cur,on)=>on?(cur<full?`<span class="u7-pulse">${cur}</span>`:cur):full;
    tb.replaceChildren(
      row('Permukaan rata',show(I.rata,cr,mo==='muka'),mo==='muka'),
      row('Permukaan melengkung',show(I.leng,cl,mo==='muka'),mo==='muka'),
      row('Tepi',show(I.tepi,Math.min(k,I.tepi),mo==='tepi'),mo==='tepi'),
      row('Bucu',show(I.bucu,Math.min(k,I.bucu),mo==='bucu'),mo==='bucu'),
      row('2 permukaan bertentangan<br>yang sama bentuk',I.dua?'Ada':'Tiada'),
      row('Prisma?',I.prisma?'✅ Ya':'❌ Bukan','',I.prisma?'u7-ok':'u7-no'));
    tb.lastChild.classList.add('tot');
    const T=total();K.stepLabel(T?(k>=T?'👣 Kira semula':'👣 Kira '+(k+1)+'/'+T):'👣 Langkah');}
  function talk(){const s=SH3[st.shape],I=info3(st.shape),mo=st.mode;
    if(mo==='muka')K.say(`<b>${s.n}</b>: ${I.rata} permukaan rata`+(I.leng?` dan ${I.leng} permukaan melengkung`:'')+'. Tekan 👣 untuk mengira satu demi satu.');
    else if(mo==='tepi')K.say(I.tepi?`<b>${s.n}</b> ada <b>${I.tepi} tepi</b>. Tepi ialah garis pertemuan dua permukaan.`:`<b>${s.n}</b> tiada tepi kerana permukaannya melengkung sahaja.`);
    else K.say(I.bucu?`<b>${s.n}</b> ada <b>${I.bucu} bucu</b>. Bucu ialah titik pertemuan tepi.`:`<b>${s.n}</b> tiada bucu.`);}
  function build(newShape){rebuildMesh();if(newShape)buildDims();st.k=total();paint();talk();}
  const api={
    setOpt(o){if(o.shape&&SH3[o.shape])st.shape=o.shape;if(o.mode)st.mode=o.mode;setShape(st.shape);setMode(st.mode);build(true);
      if(o.shape)K.say(whyPrisma(st.shape),'yes');},
    random(){st.shape=K.pick(KEYS3.filter(k=>k!==st.shape));st.dims[st.shape]=SH3[st.shape].dims.map(()=>K.rand(2,6));st.yaw=Math.random()*6;st.pitch=K.rand(15,60)/100;
      setShape(st.shape);build(true);K.say(whyPrisma(st.shape));},
    step(){const T=total();if(!T){talk();return;}st.k=st.k>=T?1:st.k+1;paint();
      const mo=st.mode;let t='';
      if(mo==='muka'){const gr=m.G[st.k-1];t=gr.k==='lengkung'?`Ini <b>permukaan melengkung</b>.`:`Permukaan rata ke-<b>${m.G.slice(0,st.k).filter(x=>x.k==='rata').length}</b> (${gr.n}).`;}
      else if(mo==='tepi')t=`Tepi ke-<b>${st.k}</b>.`;else t=`Bucu ke-<b>${st.k}</b>.`;
      if(st.k===T)t+=` Jumlah: <b>${T} ${mo==='muka'?'permukaan':mo}</b>.`;K.say(t,st.k===T?'yes':null);},
    reset(){st.k=0;st.yaw=.62;st.pitch=.42;paint();K.say('Tekan 👣 Kira untuk mengira satu demi satu.');},
    challenge(){const key=K.pick(KEYS3),I=info3(key),s=SH3[key];const typ=K.pick(['rata','tepi','bucu','prisma']);
      const q=el('div',{class:'u7-qs'});q.append(thumb3(key,null,K.rand(40,90)/100,.42,160,120));
      if(typ==='prisma'){q.append(el('div',{html:`Adakah <b>${s.n.toLowerCase()}</b> sebuah prisma?`}));
        K.ask({q,choices:['Prisma','Bukan prisma'],ans:I.prisma?'Prisma':'Bukan prisma',hint:'Prisma: 5 atau lebih permukaan rata, 2 permukaan bertentangan sama bentuk, tiada permukaan melengkung.',reveal:whyPrisma(key),
          onReveal:()=>{st.shape=key;st.mode='muka';setShape(key);setMode('muka');build(true);K.say(whyPrisma(key));},next:()=>api.challenge(),sayQ:'Pilih jawapan yang betul.'});return;}
      const lab={rata:'permukaan rata',tepi:'tepi',bucu:'bucu'}[typ],ans=I[typ];
      q.append(el('div',{html:`Berapakah bilangan <b>${lab}</b> bagi <b>${s.n.toLowerCase()}</b>?`}));
      K.ask({q,ans,hint:'Pusingkan bentuk dalam makmal dan kira satu demi satu.',reveal:ans+' '+lab,
        onReveal:()=>{st.shape=key;st.mode=typ==='rata'?'muka':typ;setShape(key);setMode(st.mode);build(true);st.k=0;paint();
          K.run(async()=>{const T=total();for(let i=0;i<T;i++){await K.wait(450);st.k=i+1;paint();}talk();});},next:()=>api.challenge()});},
    dispose(){alive=false;cancelAnimationFrame(raf);}
  };
  return api;
};

/* =====================================================================
   AKTIVITI 2: POLIGON SEKATA (+ corak)
   ===================================================================== */
SC.u7poligon=function(opt,K){css();
  const {el}=K;
  const st={n:5,tak:false,view:'bentuk',k:0,corak:'heks',saiz:3,pal:0,pts:null};
  const PALS=[['#F2802E','#2F80ED','#F5C33B'],['#21A35B','#8C5BE8','#14A3B8'],['#E8384F','#F5C33B','#2F80ED'],['#D9479B','#21A35B','#F2802E']];
  const top=el('div',{class:'mk-row'});K.root.append(top);
  const ctlB=el('div',{class:'mk-row'}),ctlC=el('div',{class:'mk-row'});top.append(ctlB,ctlC);
  const sn=K.stepper('Bilangan sisi',{min:3,max:8,val:st.n,big:true,into:ctlB,fn:v=>{st.n=v;st.pts=null;draw(true);}});
  const setTak=K.seg([['0','Sekata'],['1','Tak sekata']],'0',v=>{st.tak=v==='1';st.pts=null;draw(true);},ctlB);
  const setCor=K.seg([['segi4','Segi empat sama'],['segi3','Segi tiga'],['heks','Heksagon'],['okta','Oktagon + segi empat'],['bunga','Bunga poligon']],st.corak,v=>{st.corak=v;draw(true);},ctlC);
  const sz=K.stepper('Saiz',{min:2,max:6,val:st.saiz,into:ctlC,fn:v=>{st.saiz=v;draw(true);}});
  const wrap=el('div',{class:'u7-wrap'});K.root.append(wrap);
  const svg=S('svg',{class:'u7-svg',viewBox:'0 0 360 300',role:'img','aria-label':'Poligon'});svg.style.maxWidth='21em';
  const nameEl=el('div',{class:'u7-name'});const tb=el('table',{class:'u7-tb'});
  const left=K.card(null,nameEl,svg);left.style.maxWidth='23em';left.style.width='100%';
  const right=K.card('Ciri-ciri',tb);wrap.append(left,right);
  const setView=K.seg([['bentuk','⬠ Poligon'],['corak','🧩 Corak']],st.view,v=>{st.view=v;draw(true);});
  let tiles=[];
  function totalSteps(){return st.view==='bentuk'?st.n*2:Math.ceil(tiles.length/Math.max(1,Math.ceil(tiles.length/8)))||1;}
  function row(l,v,on,cls){return el('tr',{class:on?'on':''},el('td',{html:l}),el('td',{class:cls||'',html:String(v)}));}
  function poly(){const n=st.n;const pts=st.pts||(st.pts=st.tak?irrPts(n,180,152,112):regPts(n,180,152,112));
    svg.replaceChildren();const k=st.k,P=pal();
    svg.append(S('polygon',{points:ptsStr(pts),fill:P[0],'fill-opacity':.16,stroke:'none'}));
    /* sudut */
    pts.forEach((v,i)=>{const a=pts[(i+n-1)%n],b=pts[(i+1)%n];const u1=[a[0]-v[0],a[1]-v[1]],u2=[b[0]-v[0],b[1]-v[1]];const l1=Math.hypot(...u1),l2=Math.hypot(...u2),r=17;
      const p1=[v[0]+u1[0]/l1*r,v[1]+u1[1]/l1*r],p2=[v[0]+u2[0]/l2*r,v[1]+u2[1]/l2*r];const cr=u1[0]*u2[1]-u1[1]*u2[0];
      svg.append(S('path',{d:`M${p1[0].toFixed(1)} ${p1[1].toFixed(1)} A${r} ${r} 0 0 ${cr>0?1:0} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`,fill:'none',stroke:'var(--paper-muted)','stroke-width':1.6}));});
    /* sisi */
    pts.forEach((a,i)=>{const b=pts[(i+1)%n],on=i<k;
      svg.append(S('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],stroke:on?PAL[i%PAL.length]:'var(--paper-ink)','stroke-width':on?6:3,'stroke-linecap':'round'}));
      const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),nx=-dy/l,ny=dx/l;
      if(!st.tak)svg.append(S('line',{x1:mx-nx*8,y1:my-ny*8,x2:mx+nx*8,y2:my+ny*8,stroke:'var(--paper-ink)','stroke-width':2.4}));
      if(on){const ox=mx-180,oy=my-152,ol=Math.hypot(ox,oy)||1,bx=mx+ox/ol*22,by=my+oy/ol*22;
        svg.append(S('circle',{cx:bx,cy:by,r:11,fill:PAL[i%PAL.length]}),S('text',{x:bx,y:by+4.5,'text-anchor':'middle','font-size':13,fill:'#fff'},i+1));}});
    /* bucu */
    pts.forEach((v,i)=>{const on=k>=n+i+1;svg.append(S('circle',{cx:v[0],cy:v[1],r:on?8:4.5,fill:on?'#8C5BE8':'var(--paper-ink)',stroke:'#fff','stroke-width':on?2:1}));
      if(on){const ox=v[0]-180,oy=v[1]-152,ol=Math.hypot(ox,oy)||1;const bx=v[0]-ox/ol*30,by=v[1]-oy/ol*30;svg.append(S('text',{x:bx,y:by+5,'text-anchor':'middle','font-size':14,fill:'#8C5BE8'},i+1));}});
    nameEl.innerHTML=st.tak?`${PSHORT[n][0].toUpperCase()+PSHORT[n].slice(1)} tak sekata<small>Sisi tidak sama panjang</small>`:`${PNAME[n]}<small>Poligon sekata</small>`;
    const ks=Math.min(k,n),kb=Math.max(0,Math.min(k-n,n));
    tb.replaceChildren(row('Sisi lurus',k<2*n&&k>0&&k<=n?`<span class="u7-pulse">${ks}</span>`:n,k>0&&k<=n),row('Bucu',k>n&&k<2*n?`<span class="u7-pulse">${kb}</span>`:n,k>n),row('Sudut',n),
      row('Sisi sama panjang?',st.tak?'Tidak':'Ya','',st.tak?'u7-no':'u7-ok'),row('Poligon sekata?',st.tak?'❌ Bukan':'✅ Ya','',st.tak?'u7-no':'u7-ok'),row('Paksi simetri',st.tak?'–':n));
    tb.lastChild.classList.add('tot');
    K.stepLabel(k>=2*n?'👣 Kira semula':'👣 Kira '+(k+1)+'/'+2*n);}
  const pal=()=>PALS[st.pal%PALS.length];
  function mkTiles(){return tilesFor(st.corak,st.saiz,pal(),st.n);}

  function corak(){svg.replaceChildren();svg.setAttribute('viewBox','0 0 360 260');tiles=mkTiles();
    const step=Math.max(1,Math.ceil(tiles.length/8)),shown=st.k>=totalSteps()?tiles.length:st.k*step;
    const cp=S('clipPath',{id:'u7clip'},S('rect',{x:0,y:0,width:360,height:260,rx:14}));svg.append(S('defs',null,cp));
    const g=S('g',{'clip-path':'url(#u7clip)'});svg.append(g);g.append(S('rect',{x:0,y:0,width:360,height:260,fill:'var(--paper)'}));
    tiles.forEach((t,i)=>{if(i>=shown)return;g.append(S('polygon',{points:ptsStr(t.pts),fill:t.c,'fill-opacity':st.corak==='bunga'?.45:.9,stroke:'var(--paper-ink)','stroke-width':1.6,'stroke-linejoin':'round'}));});
    const NM={segi4:'Corak segi empat sama',segi3:'Corak segi tiga sama sisi',heks:'Corak heksagon sekata',okta:'Corak oktagon + segi empat sama',bunga:'Corak bunga '+PSHORT[st.n]};
    nameEl.innerHTML=NM[st.corak]+'<small>Corak berasaskan poligon sekata</small>';
    const used={segi4:'Segi empat sama',segi3:'Segi tiga sama sisi',heks:'Heksagon sekata',okta:'Oktagon sekata dan segi empat sama',bunga:PNAME[st.n]}[st.corak];
    tb.replaceChildren(row('Poligon digunakan',used),row('Bilangan bentuk (dalam bingkai)',shown),row('Bentuk berbeza?',st.corak==='okta'?'Ya (2 jenis)':'Tidak (1 jenis)'));
    tb.lastChild.classList.add('tot');const T=totalSteps();K.stepLabel(st.k>=T?'👣 Bina semula':'👣 Bina '+(st.k+1)+'/'+T);}
  function draw(talk){ctlB.style.display=st.view==='bentuk'?'':'none';ctlC.style.display=st.view==='corak'?'':'none';
    if(st.view==='bentuk'){svg.setAttribute('viewBox','0 0 360 300');if(talk)st.k=2*st.n;poly();
      if(talk)K.say(st.tak?`Sisi tidak sama panjang, jadi ini <b>bukan poligon sekata</b>.`:`<b>${PNAME[st.n]}</b>: ${st.n} sisi lurus yang sama panjang, ${st.n} bucu dan ${st.n} sudut.`,'yes');}
    else{if(talk)st.k=99;corak();if(talk)K.say(st.corak==='okta'?'Oktagon dan segi empat sama bercantum tanpa ruang kosong. Corak ini guna <b>2 poligon berbeza</b>.':st.corak==='bunga'?'Poligon yang sama diputar mengelilingi satu titik untuk membentuk bunga.':'Poligon yang <b>sama</b> disusun rapat tanpa ruang kosong. Ubah saiz atau tekan 🎲 untuk warna baharu.','yes');}}
  const api={
    setOpt(o){if(o.n)st.n=K.clamp(+o.n,3,8);if(o.tak!=null)st.tak=!!o.tak;if(o.view)st.view=o.view;if(o.corak)st.corak=o.corak;st.pts=null;
      sn.set(st.n,true);setTak(st.tak?'1':'0');setView(st.view);setCor(st.corak);draw(true);},
    random(){if(st.view==='bentuk'){st.n=K.rand(3,8);st.tak=Math.random()<.3;st.pts=null;sn.set(st.n,true);setTak(st.tak?'1':'0');}
      else{st.pal++;st.corak=K.pick(['segi4','segi3','heks','okta','bunga']);st.saiz=K.rand(2,5);st.n=K.rand(3,8);sz.set(st.saiz,true);setCor(st.corak);}draw(true);},
    step(){const T=totalSteps();st.k=st.k>=T?1:st.k+1;
      if(st.view==='bentuk'){poly();const n=st.n;K.say(st.k<=n?`Sisi ke-<b>${st.k}</b>`+(st.k===n?`. Ada <b>${n} sisi</b>.`:''):`Bucu ke-<b>${st.k-n}</b>`+(st.k===2*n?`. Ada <b>${n} bucu</b>.`:''),st.k===n||st.k===2*n?'yes':null);}
      else corak();},
    reset(){st.k=0;if(st.view==='bentuk')poly();else corak();K.say('Tekan 👣 untuk '+(st.view==='bentuk'?'mengira sisi dan bucu.':'membina corak.'));},
    challenge(){const n=K.rand(3,8),q=el('div',{class:'u7-qs'});const sv=S('svg',{viewBox:'0 0 200 160'});sv.append(S('polygon',{points:ptsStr(regPts(n,100,82,68,Math.random())),fill:K.pick(PAL),'fill-opacity':.35,stroke:'currentColor','stroke-width':3}));q.append(sv);
      if(Math.random()<.5){q.append(el('div',{html:'Namakan poligon sekata ini.'}));const opts=K.shuffle([n,...K.shuffle([3,4,5,6,7,8].filter(x=>x!==n)).slice(0,3)]).map(x=>PNAME[x]);
        K.ask({q,choices:opts,ans:PNAME[n],hint:'Kira bilangan sisi: 5 pentagon, 6 heksagon, 7 heptagon, 8 oktagon.',reveal:PNAME[n],sayQ:'Pilih nama yang betul.',onReveal:()=>api.setOpt({n,tak:false,view:'bentuk'}),next:()=>api.challenge()});}
      else{q.append(el('div',{html:'Berapakah bilangan <b>bucu</b> poligon ini?'}));K.ask({q,ans:n,hint:'Kira titik pertemuan dua sisi.',reveal:n+' bucu',onReveal:()=>{api.setOpt({n,tak:false,view:'bentuk'});st.k=n;poly();K.run(async()=>{for(let i=0;i<n;i++){await K.wait(420);st.k=n+i+1;poly();}});},next:()=>api.challenge()});}}
  };
  return api;
};

/* =====================================================================
   AKTIVITI 3: PAKSI SIMETRI
   ===================================================================== */
const SYM={
  segi4sama:{n:'Segi empat sama',p:[[-1,-1],[1,-1],[1,1],[-1,1]]},
  segi4tepat:{n:'Segi empat tepat',p:[[-1.6,-.95],[1.6,-.95],[1.6,.95],[-1.6,.95]]},
  sekata:{n:'Poligon sekata'},
  segi3kaki:{n:'Segi tiga sama kaki',p:[[-1.05,1],[1.05,1],[0,-1.35]]},
  H:{n:'Huruf H',p:[[-1,-1.2],[-.4,-1.2],[-.4,-.25],[.4,-.25],[.4,-1.2],[1,-1.2],[1,1.2],[.4,1.2],[.4,.25],[-.4,.25],[-.4,1.2],[-1,1.2]]},
  panah:{n:'Anak panah',p:[[-1.7,-.45],[.3,-.45],[.3,-1.05],[1.7,0],[.3,1.05],[.3,.45],[-1.7,.45],[-1.2,0]]},
  heksPanjang:{n:'Heksagon (tak sekata)',p:[[-1.7,0],[-.95,-.95],[.95,-.95],[1.7,0],[.95,.95],[-.95,.95]]},
  bintang:{n:'Bintang',p:Array.from({length:10},(_,i)=>{const r=i%2?.5:1.3,a=-Math.PI/2+i*Math.PI/5;return [r*Math.cos(a),r*Math.sin(a)];})},
  T:{n:'Huruf T',p:[[-1.25,-1.15],[1.25,-1.15],[1.25,-.5],[.32,-.5],[.32,1.25],[-.32,1.25],[-.32,-.5],[-1.25,-.5]]},
  L:{n:'Huruf L',p:[[-.9,-1.25],[-.3,-1.25],[-.3,.65],[1,.65],[1,1.25],[-.9,1.25]]},
  segi3tak:{n:'Segi tiga tak sekata',p:[[-1.4,.95],[1.2,.95],[.45,-1.15]]}};
const SYMK=Object.keys(SYM);
function centroid(p){let A=0,cx=0,cy=0;p.forEach((a,i)=>{const b=p[(i+1)%p.length],c=a[0]*b[1]-b[0]*a[1];A+=c;cx+=(a[0]+b[0])*c;cy+=(a[1]+b[1])*c;});A/=2;return [cx/(6*A),cy/(6*A)];}
function reflect(q,L){/* L={x,y,a} garis melalui (x,y) bersudut a */const dx=Math.cos(L.a),dy=Math.sin(L.a),px=q[0]-L.x,py=q[1]-L.y,t=px*dx+py*dy;return [L.x+2*t*dx-px,L.y+2*t*dy-py];}
function isAxis(p,L){const s=Math.max(...p.map(q=>Math.hypot(q[0],q[1])))*1e-3+1e-6;return p.every(q=>{const r=reflect(q,L);return p.some(o=>Math.hypot(o[0]-r[0],o[1]-r[1])<s);});}
function symLines(p){const c=centroid(p),angs=[];const addA=a=>{a=((a%Math.PI)+Math.PI)%Math.PI;if(!angs.some(b=>Math.min(Math.abs(a-b),Math.PI-Math.abs(a-b))<.02))angs.push(a);};
  p.forEach((q,i)=>{const r=p[(i+1)%p.length];if(Math.hypot(q[0]-c[0],q[1]-c[1])>1e-6)addA(Math.atan2(q[1]-c[1],q[0]-c[0]));const mx=(q[0]+r[0])/2,my=(q[1]+r[1])/2;if(Math.hypot(mx-c[0],my-c[1])>1e-6)addA(Math.atan2(my-c[1],mx-c[0]));});
  const all=angs.map(a=>({x:c[0],y:c[1],a}));const ax=all.filter(L=>isAxis(p,L));let dec=all.filter(L=>!isAxis(p,L));
  /* pengalih: garis pepenjuru / sudut lain (maks 2) + satu garis selari yang tidak di tengah */
  if(dec.length<2){const base=ax.length?ax[0].a:0;const n=Math.max(ax.length,1);[base+Math.PI/(2*n)+.0001,base+Math.PI/2.7].forEach(a=>{const L={x:c[0],y:c[1],a};if(!isAxis(p,L)&&!dec.some(d=>Math.abs(d.a-a)<.05)&&!ax.some(d=>Math.abs(((d.a-a)%Math.PI+Math.PI)%Math.PI)<.05))dec.push(L);});}
  dec=dec.sort(()=>Math.random()-.5).slice(0,2);
  const b=ax.length?ax[0]:{x:c[0],y:c[1],a:Math.PI/2};const off={x:c[0]-Math.sin(b.a)*.38,y:c[1]+Math.cos(b.a)*.38,a:b.a,off:true};dec.push(off);
  return {c,axes:ax,decoys:dec};}
function clipHalf(p,L){/* bahagian di sebelah positif garis */const dx=Math.cos(L.a),dy=Math.sin(L.a),sd=q=>(q[0]-L.x)*(-dy)+(q[1]-L.y)*dx;const out=[];
  p.forEach((a,i)=>{const b=p[(i+1)%p.length],da=sd(a),db=sd(b);if(da>=0)out.push(a);if((da>=0)!==(db>=0)){const t=da/(da-db);out.push([a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])]);}});return out;}
function symPts(key,n){return key==='sekata'?regPts(n,0,0,1.3):SYM[key].p;}
function symThumb(key,n,w,h,col){const p=symPts(key,n),c=centroid(p);const R=Math.max(...p.map(q=>Math.hypot(q[0]-c[0],q[1]-c[1])));const s=Math.min(w,h)*.44/R;
  const sv=S('svg',{viewBox:`0 0 ${w} ${h}`,'aria-hidden':'true'});sv.append(S('polygon',{points:ptsStr(p.map(q=>[w/2+(q[0]-c[0])*s,h/2+(q[1]-c[1])*s])),fill:col||'#2F80ED','fill-opacity':.3,stroke:'currentColor','stroke-width':2.5,'stroke-linejoin':'round'}));return sv;}
SC.u7simetri=function(opt,K){css();
  const {el}=K;
  const st={shape:'segi4sama',n:6,found:new Set(),busy:false};
  let info=null,pts=null;const SCL=70,CX=180,CY=150;
  const pills=el('div',{class:'u7-pills'});K.root.append(pills);
  const setShape=K.seg(SYMK.map(k=>[k,SYM[k].n]),st.shape,v=>{st.shape=v;build(true);},pills);
  const nRow=el('div',{class:'mk-row'});K.root.append(nRow);
  const sn=K.stepper('Bilangan sisi',{min:3,max:8,val:st.n,into:nRow,fn:v=>{st.n=v;build(true);}});
  const wrap=el('div',{class:'u7-wrap'});K.root.append(wrap);
  const svg=S('svg',{class:'u7-svg',viewBox:'0 0 360 300',role:'img','aria-label':'Bentuk dan garis untuk diuji'});svg.style.maxWidth='21em';
  const tb=el('table',{class:'u7-tb'});
  const left=K.card('Klik garis putus-putus untuk melipat',svg);left.style.maxWidth='23em';left.style.width='100%';
  wrap.append(left,K.card('Paksi simetri',tb));
  K.btn('👀 Tunjuk semua paksi',()=>{if(st.busy)return;info.axes.forEach((_,i)=>st.found.add(i));paint();K.say(`<b>${nm()}</b> mempunyai <b>${info.axes.length}</b> paksi simetri.`,'yes');});
  const nm=()=>st.shape==='sekata'?PNAME[st.n]:SYM[st.shape].n;
  const T=q=>[CX+(q[0]-info.c[0])*SCL,CY+(q[1]-info.c[1])*SCL];
  const lineEnds=L=>{const R=2.1,dx=Math.cos(L.a),dy=Math.sin(L.a);return [T([L.x-dx*R,L.y-dy*R]),T([L.x+dx*R,L.y+dy*R])];};
  let layer=null,lines=[];
  function paint(){svg.replaceChildren();const P=pts.map(T);
    svg.append(S('polygon',{points:ptsStr(P),fill:'#2F80ED','fill-opacity':.22,stroke:'var(--paper-ink)','stroke-width':3,'stroke-linejoin':'round'}));
    layer=S('g');svg.append(layer);
    lines=[...info.axes.map((L,i)=>({L,ok:true,i})),...info.decoys.map(L=>({L,ok:false}))];
    const order=lines.map((x,i)=>i).sort((a,b)=>(lines[a].L.a+(lines[a].L.off?.3:0))-(lines[b].L.a+(lines[b].L.off?.3:0)));
    order.forEach(li=>{const x=lines[li],[a,b]=lineEnds(x.L),f=x.ok&&st.found.has(x.i);
      const vis=S('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],stroke:f?'#21A35B':'var(--paper-muted)','stroke-width':f?4:2.2,'stroke-dasharray':f?'10 6':'5 6','stroke-linecap':'round'});
      const hit=S('line',{class:'u7-hit',x1:a[0],y1:a[1],x2:b[0],y2:b[1],stroke:'transparent','stroke-width':18});
      hit.addEventListener('click',()=>test(li));x.vis=vis;svg.append(vis,hit);});
    const nf=st.found.size,na=info.axes.length;
    tb.replaceChildren(el('tr',null,el('td',{text:'Bentuk'}),el('td',{text:nm()})),el('tr',{class:'on'},el('td',{text:'Paksi dijumpai'}),el('td',{html:`${nf} / ${st.found.size>=na?na:'?'}`})),
      el('tr',{class:'tot'},el('td',{text:'Bilangan paksi simetri'}),el('td',{html:nf>=na?String(na):'?'})));
    K.stepLabel(nf>=na?'👣 Ulang lipat':'👣 Paksi '+(nf+1)+'/'+(na||1));}
  async function fold(L){const half=clipHalf(pts,L);if(half.length<3)return;
    const ghost=S('polygon',{fill:'#F2802E','fill-opacity':.55,stroke:'#F2802E','stroke-width':2});layer.append(ghost);
    await K.tween(900,t=>{ghost.setAttribute('points',ptsStr(half.map(q=>{const r=reflect(q,L);return T([q[0]+(r[0]-q[0])*t,q[1]+(r[1]-q[1])*t]);})));});
    await K.wait(650);ghost.remove();}
  function test(li){if(st.busy)return;const x=lines[li];st.busy=true;
    K.run(async()=>{x.vis.setAttribute('stroke','#F2802E');await fold(x.L);
      if(x.ok){st.found.add(x.i);paint();const left=info.axes.length-st.found.size;
        if(left)K.say(`Ya! Dua bahagian sama saiz dan bentuk. Ini <b>paksi simetri</b>. Cari ${left} lagi.`,'yes');else{K.say(`Hebat! <b>${nm()}</b> ada <b>${info.axes.length}</b> paksi simetri.`,'yes');K.celebrate();}}
      else{x.vis.setAttribute('stroke','#E8384F');K.say(x.L.off?'Bukan paksi simetri: garis ini tidak di tengah, jadi dua bahagian tidak sama.':'Bukan paksi simetri: selepas dilipat, dua bahagian tidak bertindih dengan tepat.','no');await K.wait(700);paint();}
    }).finally(()=>{st.busy=false;});}
  function build(talk){pts=symPts(st.shape,st.n);info=symLines(pts);st.found=new Set();nRow.style.display=st.shape==='sekata'?'':'none';paint();
    if(talk)K.say(info.axes.length?`Klik garis putus-putus. Bentuk akan dilipat. Cari semua paksi simetri <b>${nm().toLowerCase()}</b>.`:'Klik garis putus-putus untuk melipat. Adakah bentuk ini mempunyai paksi simetri?');}
  const api={
    setOpt(o){if(o.shape&&SYM[o.shape])st.shape=o.shape;if(o.n)st.n=K.clamp(+o.n,3,8);setShape(st.shape);sn.set(st.n,true);st.busy=false;build(true);},
    random(){st.busy=false;st.shape=K.pick(SYMK.filter(k=>k!==st.shape));if(st.shape==='sekata'){st.n=K.rand(3,8);sn.set(st.n,true);}setShape(st.shape);build(true);},
    step(){if(st.busy)return;const na=info.axes.length;
      if(!na){st.busy=true;K.run(async()=>{const L=info.decoys[0];await fold(L);K.say(`<b>${nm()}</b> tiada paksi simetri. Tiada garis yang membahagi dua bahagian yang sama.`,'yes');}).finally(()=>{st.busy=false;});return;}
      if(st.found.size>=na){st.found=new Set();paint();}
      const i=info.axes.findIndex((_,j)=>!st.found.has(j));const li=lines.findIndex(x=>x.ok&&x.i===i);test(li);},
    reset(){st.busy=false;build(true);},
    challenge(){const key=K.pick(SYMK),n=K.rand(3,8),p=symPts(key,n),na=symLines(p).axes.length;const q=el('div',{class:'u7-qs'});q.append(symThumb(key,n,200,160,K.pick(PAL)));
      q.append(el('div',{html:`Berapakah bilangan <b>paksi simetri</b> bagi ${key==='sekata'?PNAME[n].toLowerCase():SYM[key].n.toLowerCase()} ini?`}));
      K.ask({q,ans:na,hint:'Bayangkan bentuk dilipat. Jika dua bahagian bertindih tepat, garis itu paksi simetri.',reveal:String(na),
        onReveal:()=>{api.setOpt({shape:key,n});st.busy=true;K.run(async()=>{for(let i=0;i<info.axes.length;i++){const li=lines.findIndex(x=>x.ok&&x.i===i);await fold(lines[li].L);st.found.add(i);paint();}
          K.say(`<b>${nm()}</b> mempunyai <b>${na}</b> paksi simetri.`,'yes');}).finally(()=>{st.busy=false;});},next:()=>api.challenge()});}
  };
  return api;
};

/* =====================================================================
   AKTIVITI 4: ISIH BENTUK (seret / klik)
   ===================================================================== */
const OBJ={kuboid:[['📦','kotak'],['🎁','kotak hadiah'],['🧱','bata'],['📕','buku']],kubus:[['🎲','dadu'],['🧊','ais kiub']],
  prisma3:[['⛺','khemah'],['🧀','keju'],['🍰','sepotong kek']],silinder:[['🥫','tin'],['🔋','bateri'],['🥁','gendang']],
  kon:[['🍦','kon aiskrim'],['CONE','kon trafik']],sfera:[['⚽','bola'],['🏀','bola keranjang'],['🍊','oren'],['🌍','glob']]};
function coneSvg(){const s=S('svg',{viewBox:'0 0 60 50','aria-hidden':'true'});s.append(S('rect',{x:12,y:42,width:36,height:6,rx:2,fill:'#E36414'}),S('path',{d:'M30 4 L44 42 L16 42Z',fill:'#F2802E'}),S('path',{d:'M24 20 L36 20 L39 28 L21 28Z',fill:'#fff'}));return s;}
SC.u7isih=function(opt,K){css();
  const {el}=K;
  const st={mode:'prisma',count:6,items:[],sel:null,done:false};
  const top=el('div',{class:'mk-row'});K.root.append(top);
  const cnt=K.stepper('Bilangan kad',{min:4,max:10,val:st.count,into:top,fn:v=>{st.count=v;newSet();}});
  const bank=el('div',{class:'u7-bank'}),bks=el('div',{class:'u7-bks'});K.root.append(bank,bks);
  const setMode=K.seg([['prisma','Prisma?'],['poligon','Poligon sekata?'],['objek','Objek harian']],st.mode,v=>{st.mode=v;newSet();});
  K.btn('✅ Semak',()=>check(),'act');
  let BK=[];
  function poolItem(){const m=st.mode;
    if(m==='prisma'){const k=K.pick(KEYS3);return {kind:SH3[k].dua&&k!=='piramid'&&info3(k).prisma?'ya':'tidak',key:k,lab:SH3[k].n,make:()=>thumb3(k,SH3[k].dims.map(()=>K.rand(2,5)),K.rand(30,110)/100,K.rand(25,55)/100,80,66),why:whyPrisma(k)};}
    if(m==='poligon'){const r=Math.random();
      if(r<.45){const n=K.rand(3,8);return {kind:'ya',lab:PNAME[n],make:()=>{const s=S('svg',{viewBox:'0 0 80 66'});s.append(S('polygon',{points:ptsStr(regPts(n,40,34,28,Math.random()*.6)),fill:K.pick(PAL),'fill-opacity':.45,stroke:'currentColor','stroke-width':2.2}));return s;},why:`${PNAME[n]}: semua ${n} sisi lurus sama panjang. Ini poligon sekata.`};}
      if(r<.8){const n=K.rand(3,6);return {kind:'tidak',lab:'tak sekata',make:()=>{const s=S('svg',{viewBox:'0 0 80 66'});s.append(S('polygon',{points:ptsStr(n===4&&Math.random()<.5?[[10,16],[70,16],[70,50],[10,50]]:irrPts(n,40,34,30)),fill:K.pick(PAL),'fill-opacity':.45,stroke:'currentColor','stroke-width':2.2}));return s;},why:'Sisinya tidak sama panjang, jadi bukan poligon sekata.'};}
      const c=K.pick(['bulatan','titisan','separuh']);return {kind:'tidak',lab:c,make:()=>{const s=S('svg',{viewBox:'0 0 80 66'});const at={fill:K.pick(PAL),'fill-opacity':.45,stroke:'currentColor','stroke-width':2.2};
        s.append(c==='bulatan'?S('circle',Object.assign({cx:40,cy:33,r:26},at)):c==='titisan'?S('path',Object.assign({d:'M40 6 C52 24 64 34 64 44 A24 18 0 0 1 16 44 C16 34 28 24 40 6Z'},at)):S('path',Object.assign({d:'M12 46 A28 28 0 0 1 68 46 Z'},at)));return s;},why:'Bentuk ini ada sisi melengkung, jadi bukan poligon.'};}
    const k=K.pick(st.objKeys);const o=K.pick(OBJ[k]);return {kind:k,lab:o[1],em:o[0],why:`${o[1][0].toUpperCase()+o[1].slice(1)} berbentuk ${SH3[k].n.toLowerCase()}.`};}
  function newSet(){st.done=false;st.sel=null;
    if(st.mode==='objek'){st.objKeys=K.shuffle(['kuboid','kubus','prisma3','silinder','kon','sfera']).slice(0,3);BK=st.objKeys.map(k=>[k,SH3[k].n]);}
    else BK=st.mode==='prisma'?[['ya','Prisma'],['tidak','Bukan prisma']]:[['ya','Poligon sekata'],['tidak','Bukan poligon sekata']];
    const items=[];let guard=0;while(items.length<st.count&&guard++<200){const it=poolItem();
      /* elak terlalu banyak sama */
      if(items.filter(x=>x.lab===it.lab).length>=(st.mode==='objek'?1:2)&&guard<150)continue;items.push(it);}
    /* pastikan setiap kumpulan ada sekurang-kurangnya satu */
    BK.forEach(([k])=>{if(!items.some(x=>x.kind===k)){for(let t=0;t<80;t++){const it=poolItem();if(it.kind===k){items[K.rand(0,items.length-1)]=it;break;}}}});
    st.items=K.shuffle(items).map((it,i)=>Object.assign(it,{id:i,at:null,ok:false}));build();
    K.say(st.mode==='prisma'?'Seret setiap bentuk ke kumpulan <b>Prisma</b> atau <b>Bukan prisma</b>, kemudian tekan ✅ Semak.':st.mode==='poligon'?'Seret setiap bentuk ke kumpulan yang betul. Ingat: poligon sekata ada sisi lurus yang sama panjang.':'Objek ini berbentuk apa? Seret ke kumpulan bentuk 3D yang betul.');}
  function card(it){const c=el('div',{class:'u7-cd'+(it.ok?' ok':'')+(st.sel===it.id?' sel':''),role:'button',tabindex:0,'aria-label':it.lab});
    if(it.em)c.append(it.em==='CONE'?coneSvg():el('div',{class:'em',text:it.em}));else{it.svg=it.svg||it.make();c.append(it.svg);}
    if(st.mode!=='poligon')c.append(el('span',{text:it.lab}));
    it.el=c;if(!it.ok)drag(c,it);c.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select(it);}});return c;}
  function build(){bank.replaceChildren();bks.replaceChildren();
    st.items.filter(it=>it.at==null).forEach(it=>bank.append(card(it)));
    if(!bank.children.length)bank.append(el('span',{class:'mk-note',text:st.done?'Semua betul! Tekan 🎲 untuk set baharu.':'Semua kad sudah diletakkan. Tekan ✅ Semak.'}));
    BK.forEach(([k,lab],bi)=>{const b=el('div',{class:'u7-bk b'+bi});b.dataset.k=k;b.append(el('h4',{text:lab}));const inn=el('div',{class:'in'});b.append(inn);
      st.items.filter(it=>it.at===k).forEach(it=>inn.append(card(it)));b.addEventListener('click',e=>{if(e.target.closest('.u7-cd'))return;if(st.sel!=null){place(st.items[st.sel],k);}});bks.append(b);});
    bank.dataset.k='';bank.onclick=e=>{if(e.target.closest('.u7-cd'))return;if(st.sel!=null)place(st.items[st.sel],null);};
    const T=st.items.length,ok=st.items.filter(x=>x.ok).length;K.stepLabel(ok>=T?'✅ Selesai':'👣 Bantu '+(ok+1)+'/'+T);}
  function select(it){if(it.ok)return;st.sel=st.sel===it.id?null:it.id;build();if(st.sel!=null)K.say('Sekarang klik kumpulan untuk meletakkan kad ini.');}
  function place(it,k){it.at=k;it.ok=false;st.sel=null;build();}
  function drag(c,it){let s=null,ghost=null;
    c.addEventListener('pointerdown',e=>{if(e.button>0)return;s={x:e.clientX,y:e.clientY,moved:false};try{c.setPointerCapture(e.pointerId);}catch(_){}});
    c.addEventListener('pointermove',e=>{if(!s)return;const dx=e.clientX-s.x,dy=e.clientY-s.y;
      if(!s.moved&&Math.hypot(dx,dy)>7){s.moved=true;const r=c.getBoundingClientRect();ghost=c.cloneNode(true);ghost.classList.add('drag');ghost.style.width=r.width+'px';ghost.style.height=r.height+'px';s.ox=e.clientX-r.left;s.oy=e.clientY-r.top;document.body.append(ghost);c.style.opacity=.3;}
      if(s.moved){ghost.style.left=(e.clientX-s.ox)+'px';ghost.style.top=(e.clientY-s.oy)+'px';const t=target(e);K.root.querySelectorAll('.u7-bk,.u7-bank').forEach(b=>b.classList.toggle('hot',b===t));}});
    const up=e=>{if(!s)return;const was=s.moved;s=null;if(ghost){ghost.remove();ghost=null;}c.style.opacity='';K.root.querySelectorAll('.hot').forEach(b=>b.classList.remove('hot'));
      if(!was){if(e.type==='pointerup')select(it);return;}const t=target(e);if(t)place(it,t.classList.contains('u7-bank')?null:t.dataset.k);};
    c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);}
  function target(e){const x=document.elementFromPoint(e.clientX,e.clientY);return x&&x.closest&&(x.closest('.u7-bk')||x.closest('.u7-bank'));}
  function check(){const placed=st.items.filter(it=>it.at!=null&&!it.ok);if(!placed.length){K.say(st.items.every(x=>x.ok)?'Semua sudah betul!':'Seret kad ke kumpulan dahulu.');return;}
    let bad=null;placed.forEach(it=>{if(it.at===it.kind)it.ok=true;else{bad=bad||it;it.at=null;}});build();
    if(bad){const e=bad.el;e&&e.classList.add('no');K.say('Ada yang belum betul. '+bad.why,'no');}
    else if(st.items.every(x=>x.ok)){finish();}else K.say('Betul! Teruskan dengan kad yang lain.','yes');}
  function finish(){if(st.done)return;st.done=true;build();K.celebrate();K.star(1);K.say('<b>'+K.pick(K.PRAISE)+'</b> Semua kad berada dalam kumpulan yang betul. +1 bintang','yes');}
  const api={
    setOpt(o){if(o.mode)st.mode=o.mode;if(o.count)st.count=K.clamp(+o.count,4,10);cnt.set(st.count,true);setMode(st.mode);newSet();},
    random(){newSet();},
    step(){const it=st.items.find(x=>!x.ok);if(!it){K.say('Semua sudah betul! Tekan 🎲 untuk set baharu.');return;}it.at=it.kind;it.ok=true;st.sel=null;build();
      if(st.items.every(x=>x.ok)){K.say(it.why);st.done=true;build();}else K.say(it.why,'yes');},
    reset(){st.items.forEach(it=>{it.at=null;it.ok=false;});st.done=false;st.sel=null;build();K.say('Kad dikembalikan. Cuba lagi!');},
    challenge(){const m=K.pick(['prisma','poligon','objek']);const save=st.mode;st.mode=m;if(m==='objek')st.objKeys=K.shuffle(['kuboid','kubus','prisma3','silinder','kon','sfera']).slice(0,4);const it=poolItem();st.mode=save;
      const q=el('div',{class:'u7-qs'});if(it.em)q.append(it.em==='CONE'?coneSvg():el('div',{style:{fontSize:'3.4em',textAlign:'center'},text:it.em}));else q.append(it.make());
      let ch,ans;if(m==='prisma'){q.append(el('div',{html:`Adakah <b>${it.lab.toLowerCase()}</b> ini prisma?`}));ch=['Prisma','Bukan prisma'];ans=it.kind==='ya'?'Prisma':'Bukan prisma';}
      else if(m==='poligon'){q.append(el('div',{html:'Adakah bentuk ini <b>poligon sekata</b>?'}));ch=['Poligon sekata','Bukan poligon sekata'];ans=it.kind==='ya'?ch[0]:ch[1];}
      else{q.append(el('div',{html:`<b>${it.lab[0].toUpperCase()+it.lab.slice(1)}</b> berbentuk apa?`}));ch=st.mode==='objek'&&false?[]:K.shuffle(st.objKeys||[]).map(k=>SH3[k].n);if(!ch.includes(SH3[it.kind].n))ch[0]=SH3[it.kind].n;ch=K.shuffle(ch);ans=SH3[it.kind].n;}
      K.ask({q,choices:ch,ans,hint:m==='objek'?'Bayangkan bentuk 3D objek itu: ada bucu? ada permukaan melengkung?':m==='prisma'?'Prisma tiada permukaan melengkung dan ada 2 permukaan bertentangan yang sama bentuk.':'Semak: semua sisi lurus dan sama panjang?',reveal:it.why,sayQ:'Pilih jawapan yang betul.',
        onReveal:()=>{api.setOpt({mode:m});K.say(it.why);},next:()=>api.challenge()});}
  };
  return api;
};
/* ---- pembantu lukisan untuk slaid (slaid/unit7.html); tidak disenaraikan sebagai aktiviti ---- */
function symFig(key,n,w,h,o){o=o||{};const p=symPts(key,n),I=symLines(p),c=I.c;const R=Math.max(...p.map(q=>Math.hypot(q[0]-c[0],q[1]-c[1])));const s=Math.min(w,h)*.38/R;const T=q=>[w/2+(q[0]-c[0])*s,h/2+(q[1]-c[1])*s];
  const sv=S('svg',{viewBox:`0 0 ${w} ${h}`,role:'img'});sv.append(S('polygon',{points:ptsStr(p.map(T)),fill:o.col||'#2F80ED','fill-opacity':.25,stroke:'currentColor','stroke-width':3,'stroke-linejoin':'round'}));
  const ag=S('g',{class:o.axCls||null});sv.append(ag);if(o.axes!==false)I.axes.forEach(L=>{const d=R*1.25,a=T([L.x-Math.cos(L.a)*d,L.y-Math.sin(L.a)*d]),b=T([L.x+Math.cos(L.a)*d,L.y+Math.sin(L.a)*d]);ag.append(S('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],stroke:'#21A35B','stroke-width':3,'stroke-dasharray':'9 6'}));});
  sv.nAxes=I.axes.length;return sv;}
Object.defineProperty(SC,'_u7',{value:{thumb3,symFig,regPts,irrPts,tilesFor,ptsStr,PAL,S,info3,SH3},enumerable:false,configurable:true});
})();
