/* ================= LAPISAN JAWAPAN MODUL (Matematik T3: teks, bulatan, garis bawah, garis padanan) =================
   Data jawapan setiap bab berada dalam js/41–49-jawapan-unitN.js dan js/50-jawapan-ujian-progresif.js:
     PBDJawapan.tambah(halamanPDF, [[x, y, 'teks', {pilihan}], ...]);
   x, y : pecahan lebar / tinggi halaman (0–1). x = hujung kiri teks, y = garis dasar teks (garisan kosong).
   pilihan (tidak wajib):
     w : lebar maksimum (pecahan lebar halaman) – teks dibalut ke baris seterusnya
     s : skala saiz fon (1 = lalai)
     r : putaran dalam darjah (untuk halaman imbasan yang senget)
     a : 'c' (tengah) atau 'r' (kanan) – penjajaran terhadap x
     o : bulatan di sekeliling (x, y) dengan garis pusat o (pecahan lebar) – untuk pilihan A/B/C/D
     u : garis bawah selebar u (pecahan lebar) pada (x, y) – untuk "Gariskan jawapan"
     l : [x2, y2] garis lurus dari (x, y) ke (x2, y2) – untuk soalan padanan
     g : nama kumpulan – item dengan g yang sama pada halaman yang sama sentiasa dalam satu "soalan"
     h : [x0,y0,x1,y1] kawasan klik tetap bagi kumpulan itu (cth. petunjuk teka silang) dalam mod Satu-satu

   Mod "Satu-satu" (mengajar): jawapan dikumpulkan secara automatik mengikut soalan (item yang berdekatan =
   satu kumpulan). Setiap kumpulan mendapat kawasan klik (.ans-hit) bernombor; hover = kotak putus-putus,
   klik = tunjuk / sembunyi jawapan soalan itu. API: seterusnya(lapisan), sembunyi(lapisan), baki(lapisan). */
(function(){
const DATA={},NS='http://www.w3.org/2000/svg';
const AR=1400/1980;          /* nisbah lebar/tinggi halaman: panjang (pecahan lebar) × AR = pecahan tinggi */
const PX=.03,PY=.014;        /* jarak gabung kumpulan (pecahan lebar / tinggi) */
function el(tag,cls){const e=document.createElement(tag);e.className=cls;return e;}

/* anggaran kotak sempadan [x0,y0,x1,y1] satu item (pecahan halaman) */
function kotak(x,y,t,o){
  if(o.l)return [Math.min(x,o.l[0]),Math.min(y,o.l[1]),Math.max(x,o.l[0]),Math.max(y,o.l[1])];
  if(o.o){const r=o.o/2;return [x-r,y-r*AR,x+r,y+r*AR];}
  if(o.u)return [x,y-.006,x+o.u,y+.004];
  const fs=.0155*(o.s||1),cw=fs*.56,lh=fs*1.15*AR,len=Math.max(1,[...String(t)].length);
  let w=len*cw,n=1;if(o.w){n=Math.max(1,Math.ceil(w/o.w));w=Math.min(w,o.w);}
  const h=n*lh,x0=o.a==='c'?x-w/2:o.a==='r'?x-w:x;
  return [x0,y-h,x0+w,y];
}
/* kotak "sauh" untuk kawasan klik: garis padanan → hanya hujung permulaannya (supaya kawasan klik tidak
   mendedahkan pasangan jawapan); item lain → kotak sempadannya sendiri */
function sauh(x,y,t,o){return o.l?[x-.025,y-.018,x+.025,y+.012]:kotak(x,y,t,o);}
/* kumpulkan item yang bertindih/berdekatan (union-find).
   - g yang sama = satu kumpulan (paksa; cth. setiap perkataan teka silang)
   - item yang ada g, dan garis padanan, TIDAK digabung secara automatik (setiap garis = satu jawapan) */
function kumpul(L){
  const O=L.map(it=>it[3]||{}),B=L.map(([x,y,t],i)=>kotak(x,y,t,O[i])),par=L.map((_,i)=>i);
  const f=i=>par[i]===i?i:(par[i]=f(par[i]));const u=(a,b)=>{a=f(a);b=f(b);if(a!==b)par[b]=a;};
  for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){
    const a=B[i],b=B[j],gi=O[i].g,gj=O[j].g;
    if(gi!=null||gj!=null){if(gi===gj)u(i,j);continue;}
    if(O[i].l||O[j].l)continue;
    if(a[0]-PX<b[2]+PX&&b[0]-PX<a[2]+PX&&a[1]-PY<b[3]+PY&&b[1]-PY<a[3]+PY)u(i,j);}
  const M=new Map();L.forEach(([x,y,t],i)=>{const r=f(i);if(!M.has(r))M.set(r,{ix:[],b:[1,1,0,0]});const g=M.get(r);g.ix.push(i);
    const b=sauh(x,y,t,O[i]);g.b=[Math.min(g.b[0],b[0]),Math.min(g.b[1],b[1]),Math.max(g.b[2],b[2]),Math.max(g.b[3],b[3])];if(O[i].h)g.h=O[i].h;});
  M.forEach(g=>{if(g.h)g.b=g.h.slice();});
  /* susun: atas ke bawah, kiri ke kanan bagi kumpulan sebaris */
  const G=[...M.values()].sort((p,q)=>Math.abs(p.b[1]-q.b[1])<.02?p.b[0]-q.b[0]:p.b[1]-q.b[1]);
  /* kawasan klik = jalur soalan: diluaskan ke kiri/kanan hingga separuh jalan ke kumpulan jiran sebaris
     (atau tepi halaman), dan ke atas/bawah hingga 0.045 atau separuh jalan ke jiran. Jadi kedudukan kotak
     tidak menunjukkan petak / pilihan mana yang betul. */
  const ov=(a0,a1,b0,b1,m)=>a0<b1+m&&b0<a1+m;
  G.forEach(g=>{const b=g.b;if(g.h){g.hit=g.h;return;}let l=.04,r=.96;
    G.forEach(h=>{if(h===g)return;const c=h.b;if(!ov(b[1],b[3],c[1],c[3],.005))return;
      if(c[2]<=b[0])l=Math.max(l,(c[2]+b[0])/2);else if(c[0]>=b[2])r=Math.min(r,(c[0]+b[2])/2);});
    l=Math.min(l,b[0]);r=Math.max(r,b[2]);
    let t=Math.max(.02,b[1]-.045),d=Math.min(.98,b[3]+.045);
    G.forEach(h=>{if(h===g)return;const c=h.b;if(!ov(l,r,c[0],c[2],0))return;
      if(c[3]<=b[1])t=Math.max(t,(c[3]+b[1])/2);else if(c[1]>=b[3])d=Math.min(d,(c[1]+b[3])/2);});
    g.hit=[l,Math.min(t,b[1]),r,Math.max(d,b[3])];});
  return G;
}
function lukisItem(box,[x,y,t,o]){
  o=o||{};
  if(o.l){let svg=box.querySelector(':scope>.ans-svg');if(!svg){svg=document.createElementNS(NS,'svg');svg.setAttribute('class','ans-svg');svg.setAttribute('viewBox','0 0 100 100');svg.setAttribute('preserveAspectRatio','none');box.appendChild(svg);}
    const ln=document.createElementNS(NS,'line');[['x1',x],['y1',y],['x2',o.l[0]],['y2',o.l[1]]].forEach(([k,v])=>ln.setAttribute(k,v*100));ln.setAttribute('vector-effect','non-scaling-stroke');svg.appendChild(ln);return;}
  if(o.o){const c=el('span','ans-o');c.style.left=(x*100)+'%';c.style.top=(y*100)+'%';c.style.width=(o.o*100)+'%';box.appendChild(c);return;}
  if(o.u){const u=el('span','ans-u');u.style.left=(x*100)+'%';u.style.top=(y*100)+'%';u.style.width=(o.u*100)+'%';if(o.r)u.style.transform=`rotate(${o.r}deg)`;box.appendChild(u);return;}
  const s=el('span','ans-t');s.textContent=t;
  s.style.left=(x*100)+'%';s.style.top=(y*100)+'%';
  if(o.w){s.style.width=(o.w*100)+'%';s.style.whiteSpace='normal';}
  if(o.s)s.style.setProperty('--s',o.s);
  const tx=o.a==='c'?'-50%':o.a==='r'?'-100%':'0';
  s.style.transform=`translate(${tx},-100%)`+(o.r?` rotate(${o.r}deg)`:'');
  if(o.a)s.style.textAlign=o.a==='c'?'center':'right';
  box.appendChild(s);
}
function papar(wrap,hit,on){wrap.classList.toggle('on',on);hit.classList.toggle('on',on);hit.setAttribute('aria-pressed',on);}

window.PBDJawapan={
  tambah(p,items){(DATA[p]=DATA[p]||[]).push(...items);},
  ada(p){return !!(DATA[p]&&DATA[p].length);},
  lukis(layer,p){
    layer.replaceChildren();const L=DATA[p]||[];if(!L.length)return;
    kumpul(L).forEach((g,gi)=>{
      const wrap=el('div','ans-g');g.ix.forEach(i=>lukisItem(wrap,L[i]));layer.appendChild(wrap);
      const hit=el('button','ans-hit');hit.type='button';
      const [x0,y0,x1,y1]=g.hit;
      Object.assign(hit.style,{left:x0*100+'%',top:y0*100+'%',width:(x1-x0)*100+'%',height:(y1-y0)*100+'%'});
      hit.title='Klik untuk tunjuk / sembunyi jawapan';hit.setAttribute('aria-label','Jawapan '+(gi+1));hit.setAttribute('aria-pressed','false');
      hit.innerHTML=`<span class="ans-no">${gi+1}</span>`;
      hit.onclick=e=>{e.stopPropagation();papar(wrap,hit,!wrap.classList.contains('on'));};
      hit._wrap=wrap;layer.appendChild(hit);
    });
  },
  /* tunjuk kumpulan tersembunyi yang pertama; pulangkan butang kawasan itu (atau null jika semua sudah ditunjuk) */
  seterusnya(layer){const h=[...layer.querySelectorAll('.ans-hit:not(.on)')][0];if(h)papar(h._wrap,h,true);return h||null;},
  sembunyi(layer){layer.querySelectorAll('.ans-hit').forEach(h=>papar(h._wrap,h,false));},
  _kumpulan(p){return kumpul(DATA[p]||[]).map(g=>({n:g.ix.length,b:g.b.map(v=>+v.toFixed(3)),t:g.ix.map(i=>DATA[p][i][2]).join("|").slice(0,60)}));},
  baki(layer){return layer.querySelectorAll('.ans-hit:not(.on)').length;}
};
})();
