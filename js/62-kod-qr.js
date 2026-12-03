/* ================= KOD QR (tanpa internet) =================
   Penjana QR kecil: mod bait (UTF-8), pembetulan ralat aras M, versi 1–10 (≈ 210 aksara).
   Berdasarkan algoritma piawai ISO/IEC 18004 (struktur seperti penjana Nayuki, lesen MIT).
   KodQR.matriks(teks) → array baris boolean ; KodQR.svg(teks, {pinggir:4}) → rentetan <svg>. */
(function(){
const ECC=[0,10,16,26,18,24,16,18,22,22,26];      /* kod kata ECC setiap blok, aras M, versi 1–10 */
const BLK=[0,1,1,1,2,2,4,4,4,5,5];                 /* bilangan blok, aras M */
const FMT_M=0;                                     /* bit format aras M = 00 */
const bit=(x,i)=>((x>>>i)&1)!==0;
function rawModules(v){let r=(16*v+128)*v+64;if(v>=2){const n=Math.floor(v/7)+2;r-=(25*n-10)*n-55;if(v>=7)r-=36;}return r;}
const dataCw=v=>Math.floor(rawModules(v)/8)-ECC[v]*BLK[v];
function gmul(x,y){let z=0;for(let i=7;i>=0;i--){z=(z<<1)^((z>>>7)*0x11D);z^=((y>>>i)&1)*x;}return z&0xFF;}
function divisor(d){const r=new Array(d).fill(0);r[d-1]=1;let root=1;
  for(let i=0;i<d;i++){for(let j=0;j<d;j++){r[j]=gmul(r[j],root);if(j+1<d)r[j]^=r[j+1];}root=gmul(root,2);}return r;}
function remainder(data,div){const r=new Array(div.length).fill(0);
  for(const b of data){const f=b^r.shift();r.push(0);div.forEach((c,i)=>r[i]^=gmul(c,f));}return r;}
function utf8(s){return Array.from(new TextEncoder().encode(s));}

function matriks(text){
  const bytes=utf8(text);let v=1;
  for(;v<=10;v++){const cc=v<10?8:16;if(4+cc+bytes.length*8<=dataCw(v)*8)break;}
  if(v>10)throw new Error('Teks terlalu panjang untuk kod QR');
  /* --- aliran bit --- */
  const bb=[];const put=(val,n)=>{for(let i=n-1;i>=0;i--)bb.push((val>>>i)&1);};
  put(4,4);put(bytes.length,v<10?8:16);bytes.forEach(b=>put(b,8));
  const cap=dataCw(v)*8;put(0,Math.min(4,cap-bb.length));while(bb.length%8)bb.push(0);
  for(let p=0xEC;bb.length<cap;p^=0xEC^0x11)put(p,8);
  const data=[];for(let i=0;i<bb.length;i+=8){let x=0;for(let j=0;j<8;j++)x=x<<1|bb[i+j];data.push(x);}
  /* --- ECC + selang-seli --- */
  const nb=BLK[v],el=ECC[v],raw=Math.floor(rawModules(v)/8),nShort=nb-raw%nb,shortLen=Math.floor(raw/nb),dv=divisor(el);
  const blocks=[];for(let i=0,k=0;i<nb;i++){const dat=data.slice(k,k+shortLen-el+(i<nShort?0:1));k+=dat.length;
    const ec=remainder(dat,dv);if(i<nShort)dat.push(0);blocks.push(dat.concat(ec));}
  const cw=[];for(let i=0;i<blocks[0].length;i++)blocks.forEach((b,j)=>{if(i!==shortLen-el||j>=nShort)cw.push(b[i]);});
  /* --- lukis --- */
  const n=v*4+17,M=[...Array(n)].map(()=>new Array(n).fill(false)),F=[...Array(n)].map(()=>new Array(n).fill(false));
  const setF=(x,y,d)=>{M[y][x]=d;F[y][x]=true;};
  for(let i=0;i<n;i++){setF(6,i,i%2===0);setF(i,6,i%2===0);}
  const finder=(x,y)=>{for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const d=Math.max(Math.abs(dx),Math.abs(dy)),xx=x+dx,yy=y+dy;
    if(xx>=0&&xx<n&&yy>=0&&yy<n)setF(xx,yy,d!==2&&d!==4);}};
  finder(3,3);finder(n-4,3);finder(3,n-4);
  if(v>1){const na=Math.floor(v/7)+2,step=Math.ceil((v*4+4)/(na*2-2))*2,pos=[6];for(let p=n-7;pos.length<na;p-=step)pos.splice(1,0,p);
    pos.forEach((a,i)=>pos.forEach((b,j)=>{if((i===0&&j===0)||(i===0&&j===na-1)||(i===na-1&&j===0))return;
      for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)setF(a+dx,b+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1);}));}
  const format=mask=>{const d=FMT_M<<3|mask;let r=d;for(let i=0;i<10;i++)r=(r<<1)^((r>>>9)*0x537);const b=(d<<10|r)^0x5412;
    for(let i=0;i<=5;i++)setF(8,i,bit(b,i));setF(8,7,bit(b,6));setF(8,8,bit(b,7));setF(7,8,bit(b,8));
    for(let i=9;i<15;i++)setF(14-i,8,bit(b,i));
    for(let i=0;i<8;i++)setF(n-1-i,8,bit(b,i));for(let i=8;i<15;i++)setF(8,n-15+i,bit(b,i));setF(8,n-8,true);};
  format(0);
  if(v>=7){let r=v;for(let i=0;i<12;i++)r=(r<<1)^((r>>>11)*0x1F25);const b=v<<12|r;
    for(let i=0;i<18;i++){const d=bit(b,i),a=n-11+i%3,c=Math.floor(i/3);setF(a,c,d);setF(c,a,d);}}
  let i=0;for(let right=n-1;right>=1;right-=2){if(right===6)right=5;
    for(let vert=0;vert<n;vert++)for(let j=0;j<2;j++){const x=right-j,up=((right+1)&2)===0,y=up?n-1-vert:vert;
      if(!F[y][x]&&i<cw.length*8){M[y][x]=bit(cw[i>>>3],7-(i&7));i++;}}}
  const inv=(m,x,y)=>[(x+y)%2,y%2,x%3,(x+y)%3,(Math.floor(x/3)+Math.floor(y/2))%2,x*y%2+x*y%3,(x*y%2+x*y%3)%2,((x+y)%2+x*y%3)%2][m]===0;
  const mask=m=>{for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(!F[y][x]&&inv(m,x,y))M[y][x]=!M[y][x];};
  /* penalti ringkas (larian, kotak 2×2, keseimbangan) untuk memilih corak topeng */
  const pen=()=>{let p=0,dark=0;
    for(let a=0;a<n;a++){let rx=1,ry=1;for(let b=1;b<n;b++){
      if(M[a][b]===M[a][b-1]){rx++;if(rx===5)p+=3;else if(rx>5)p++;}else rx=1;
      if(M[b][a]===M[b-1][a]){ry++;if(ry===5)p+=3;else if(ry>5)p++;}else ry=1;}}
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){if(M[y][x])dark++;if(x<n-1&&y<n-1){const c=M[y][x];if(c===M[y][x+1]&&c===M[y+1][x]&&c===M[y+1][x+1])p+=3;}}
    return p+Math.floor(Math.abs(dark*20-n*n*10)/(n*n))*10;};
  let best=0,bp=Infinity;for(let m=0;m<8;m++){mask(m);format(m);const q=pen();if(q<bp){bp=q;best=m;}mask(m);}
  mask(best);format(best);
  return M;
}
function svg(text,o){o=o||{};const M=matriks(text),q=o.pinggir==null?4:o.pinggir,n=M.length,s=n+q*2;let d='';
  M.forEach((row,y)=>row.forEach((c,x)=>{if(c)d+=`M${x+q} ${y+q}h1v1h-1z`;}));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${s}" shape-rendering="crispEdges" role="img" aria-label="Kod QR: ${text.replace(/[<>&"]/g,'')}"><rect width="${s}" height="${s}" fill="#fff"/><path d="${d}" fill="#000"/></svg>`;}
window.KodQR={matriks,svg};
})();
