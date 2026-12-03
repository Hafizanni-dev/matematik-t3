/* ================= KUIZ LANGSUNG: GAMBAR RAJAH (KLV) =================
   Fungsi kecil yang memulangkan rentetan SVG/HTML untuk medan `v` (gambar soalan) atau pilihan jawapan.
   Semua saiz responsif (viewBox). Dimuatkan SEBELUM fail soalan 71–79.
     KLV.jam(j,m)                         jam analog (j 1–12, m 0–59)
     KLV.pecahan(p,s,'bulat'|'segi')      bentuk dibahagi s bahagian sama, p berlorek
     KLV.wang({50:1,10:2,0.5:3})          duit kertas dan syiling Malaysia (RM)
     KLV.garisNombor(mula,akhir,langkah,{tanda:{nilai:'label'}, semua:true})
     KLV.blok(ribu,ratus,puluh,sa)        blok asas sepuluh
     KLV.poligon(n,{simetri:k, label})    poligon sekata (n sisi); simetri: lukis k paksi simetri
     KLV.bentuk2d('segi empat sama'|'segi empat tepat'|'segi tiga'|'bulatan'|'semibulatan', {simetri:true})
     KLV.pepejal('kubus'|'kuboid'|'prisma segi tiga'|'prisma pentagon'|'prisma heksagon'|'silinder'|'kon'|'piramid'|'piramid segi tiga'|'sfera'|'hemisfera')
     KLV.petak(lajur,baris,{'🏠 Rumah':[x,y],…},{label:true})  koordinat sukuan pertama
     KLV.palang([['Isnin',12],…],{maks,langkah,tajuk,paksi})   carta palang menegak
     KLV.piktograf([['Ali',4],…],{simbol:'🍎',wakil:2,tajuk})  (nilai = bilangan simbol; boleh .5)
     KLV.pai([['Merah',2],['Biru',1],…],{tajuk})                carta pai (nilai relatif)
     KLV.jadual([['Nama','Bilangan'],['Ali',3],…])              jadual (baris pertama = tajuk)
     KLV.dail(nilai,maks,{unit:'g',langkah})                    penimbang dail
     KLV.silinder(nilai,maks,{unit:'ml',langkah})               silinder penyukat
     KLV.pembaris(panjangCm,{maks:15,objek:'✏️'})                objek di atas pembaris
     KLV.kalendar(bulan0,tahun,{tanda:[hari]})                  kalendar sebulan (bulan0: 0 = Januari)
     KLV.gambar('🍎',n,{baris:5})                               emoji berulang (n biji)
*/
(function(){
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const f=(n,d=1)=>+(+n).toFixed(d);
const fmt=n=>{const s=String(n);return /^\d{4,}$/.test(s)?s.replace(/\B(?=(\d{3})+$)/g,' '):s;};
const svg=(w,h,body,cls,max)=>`<svg class="klv ${cls||''}" viewBox="0 0 ${w} ${h}" style="max-width:${max||w}px" role="img" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const T=(x,y,t,o={})=>`<text x="${f(x)}" y="${f(y)}" font-size="${o.s||14}" text-anchor="${o.a||'middle'}" dominant-baseline="${o.b||'middle'}" fill="${o.c||'currentColor'}"${o.w?` font-weight="${o.w}"`:''}>${esc(t)}</text>`;
const COL=['#2E7BE6','#E8563A','#F2B705','#1FA37A','#8C5BE8','#E36AA4','#3BB8D6','#8A6A3B'];
const K={};

K.jam=(j,m=0,o={})=>{const c=60,r=54;let b=`<circle cx="${c}" cy="${c}" r="${r}" fill="#fff" stroke="#14233A" stroke-width="3"/>`;
  for(let i=0;i<60;i++){const a=i*6*Math.PI/180,l=i%5?4:8;b+=`<line x1="${f(c+Math.sin(a)*(r-2))}" y1="${f(c-Math.cos(a)*(r-2))}" x2="${f(c+Math.sin(a)*(r-2-l))}" y2="${f(c-Math.cos(a)*(r-2-l))}" stroke="#14233A" stroke-width="${i%5?1:2}"/>`;}
  for(let i=1;i<=12;i++){const a=i*30*Math.PI/180;b+=T(c+Math.sin(a)*(r-17),c-Math.cos(a)*(r-17)+1,i,{s:11,c:'#14233A',w:700});}
  const ah=((j%12)+m/60)*30*Math.PI/180,am=m*6*Math.PI/180;
  b+=`<line x1="${c}" y1="${c}" x2="${f(c+Math.sin(ah)*28)}" y2="${f(c-Math.cos(ah)*28)}" stroke="#14233A" stroke-width="5" stroke-linecap="round"/>`;
  b+=`<line x1="${c}" y1="${c}" x2="${f(c+Math.sin(am)*44)}" y2="${f(c-Math.cos(am)*44)}" stroke="#E8563A" stroke-width="3" stroke-linecap="round"/><circle cx="${c}" cy="${c}" r="4" fill="#14233A"/>`;
  return svg(120,120,b,'jam',o.saiz||150);};

K.pecahan=(p,s,jenis='bulat',o={})=>{let b='';const warna=o.warna||'#F2B705';
  if(jenis==='bulat'){const c=55,r=50;if(s===1)b=`<circle cx="${c}" cy="${c}" r="${r}" fill="${p?warna:'#fff'}" stroke="#14233A" stroke-width="2"/>`;
    else for(let i=0;i<s;i++){const a0=i/s*2*Math.PI-Math.PI/2,a1=(i+1)/s*2*Math.PI-Math.PI/2;
      b+=`<path d="M${c},${c} L${f(c+r*Math.cos(a0))},${f(c+r*Math.sin(a0))} A${r},${r} 0 ${1/s>.5?1:0} 1 ${f(c+r*Math.cos(a1))},${f(c+r*Math.sin(a1))} Z" fill="${i<p?warna:'#fff'}" stroke="#14233A" stroke-width="2"/>`;}
    return svg(110,110,b,'pecahan',o.saiz||120);}
  const W=200,H=50,w=W/s;for(let i=0;i<s;i++)b+=`<rect x="${f(5+i*w)}" y="5" width="${f(w)}" height="${H}" fill="${i<p?warna:'#fff'}" stroke="#14233A" stroke-width="2"/>`;
  return svg(W+10,H+10,b,'pecahan',o.saiz||220);};

K.wang=(m,o={})=>{const N={100:['#7B4FA0','RM100'],50:['#1F8A86','RM50'],20:['#E07B2E','RM20'],10:['#C8413B','RM10'],5:['#2F9E58','RM5'],1:['#2E6FD0','RM1']};
  const C={0.5:['#D9A92A','50 sen',24],0.2:['#D9A92A','20 sen',21],0.1:['#C9CED6','10 sen',18],0.05:['#C9CED6','5 sen',16]};
  let out='';Object.keys(m).map(Number).sort((a,b)=>b-a).forEach(v=>{for(let i=0;i<m[v];i++){
    if(N[v])out+=`<span class="klv-not" style="--c:${N[v][0]}"><b>${N[v][1]}</b></span>`;
    else if(C[v])out+=`<span class="klv-syl" style="--c:${C[v][0]};--d:${C[v][2]*2.4}px">${C[v][1]}</span>`;}});
  return `<div class="klv-wang">${out}</div>`;};

K.garisNombor=(a,z,l,o={})=>{const n=Math.round((z-a)/l),W=Math.max(260,n*44),x0=22,dx=(W-44)/n,tanda=o.tanda||{};let b=`<line x1="${x0-12}" y1="30" x2="${W-x0+12}" y2="30" stroke="currentColor" stroke-width="2"/>`;
  b+=`<path d="M${W-x0+18},30 l-8,-5 v10z M${x0-18},30 l8,-5 v10z" fill="currentColor"/>`;
  for(let i=0;i<=n;i++){const v=f(a+i*l,3),x=x0+i*dx,lab=tanda[v];b+=`<line x1="${f(x)}" y1="22" x2="${f(x)}" y2="38" stroke="currentColor" stroke-width="2"/>`;
    if(lab!==undefined)b+=lab==='?'?`<rect x="${f(x-16)}" y="44" width="32" height="20" rx="4" fill="none" stroke="#E8563A" stroke-width="2"/>`+T(x,55,'?',{s:13,c:'#E8563A',w:700}):lab==='•'?`<circle cx="${f(x)}" cy="30" r="6" fill="#E8563A"/>`+(o.semua!==false?T(x,56,fmt(v),{s:12}):''):T(x,56,lab===''?fmt(v):lab,{s:12,w:700});
    else if(o.semua!==false)T&&(b+=T(x,56,fmt(v),{s:12}));}
  return svg(W,70,b,'garis',W*1.2);};

K.blok=(ri=0,ra=0,pu=0,sa=0)=>{let out='';const g=(c,n)=>{let s='';for(let i=0;i<n;i++)s+=`<i class="klv-b ${c}"></i>`;return s;};
  if(ri)out+=`<span class="klv-bg">${g('ri',ri)}</span>`;if(ra)out+=`<span class="klv-bg">${g('ra',ra)}</span>`;if(pu)out+=`<span class="klv-bg">${g('pu',pu)}</span>`;if(sa)out+=`<span class="klv-bg">${g('sa',sa)}</span>`;
  return `<div class="klv-blok">${out}</div>`;};

const regPts=(n,c,r,rot)=>[...Array(n)].map((_,i)=>{const a=rot+i*2*Math.PI/n;return [c[0]+r*Math.cos(a),c[1]+r*Math.sin(a)];});
K.poligon=(n,o={})=>{const c=[60,60],r=50,p=regPts(n,c,r,-Math.PI/2);let b=`<polygon points="${p.map(q=>q.map(v=>f(v)).join(',')).join(' ')}" fill="${o.warna||'#CFE3FF'}" stroke="#14233A" stroke-width="2.5"/>`;
  const k=o.simetri===true?n:(o.simetri||0);for(let i=0;i<k;i++){const a=-Math.PI/2+i*Math.PI/n;b+=`<line x1="${f(c[0]+58*Math.cos(a))}" y1="${f(c[1]+58*Math.sin(a))}" x2="${f(c[0]-58*Math.cos(a))}" y2="${f(c[1]-58*Math.sin(a))}" stroke="#E8563A" stroke-width="2" stroke-dasharray="5 4"/>`;}
  if(o.label)b+=T(60,60,o.label,{s:13,w:700,c:'#14233A'});return svg(120,120,b,'poligon',o.saiz||130);};
K.bentuk2d=(nama,o={})=>{const s=String(nama).toLowerCase(),fill=o.warna||'#CFE3FF',st='stroke="#14233A" stroke-width="2.5"';let b='',ax=[];
  if(s.includes('sama'))       {b=`<rect x="20" y="20" width="80" height="80" fill="${fill}" ${st}/>`;ax=[[60,10,60,110],[10,60,110,60],[12,12,108,108],[108,12,12,108]];}
  else if(s.includes('tepat')) {b=`<rect x="10" y="30" width="100" height="60" fill="${fill}" ${st}/>`;ax=[[60,22,60,98],[2,60,118,60]];}
  else if(s.includes('tiga'))  {b=`<polygon points="60,12 108,100 12,100" fill="${fill}" ${st}/>`;ax=[[60,4,60,108]];}
  else if(s.includes('semi'))  {b=`<path d="M10,85 A50,50 0 0 1 110,85 Z" fill="${fill}" ${st}/>`;ax=[[60,25,60,95]];}
  else if(s.includes('bulat')) {b=`<circle cx="60" cy="60" r="48" fill="${fill}" ${st}/>`;ax=[[60,4,60,116],[4,60,116,60]];}
  if(o.simetri)ax.slice(0,o.simetri===true?9:o.simetri).forEach(a=>b+=`<line x1="${a[0]}" y1="${a[1]}" x2="${a[2]}" y2="${a[3]}" stroke="#E8563A" stroke-width="2" stroke-dasharray="5 4"/>`);
  return svg(120,120,b,'bentuk',o.saiz||120);};

K.pepejal=(nama,o={})=>{const s=String(nama).toLowerCase(),fill=o.warna||'#CFE3FF',side='#A9C9F5',top='#E4EFFF',st='stroke="#14233A" stroke-width="2" stroke-linejoin="round"',hid='stroke="#14233A" stroke-width="1.5" stroke-dasharray="4 3" fill="none"';
  const P=a=>a.map(q=>q.map(v=>f(v)).join(',')).join(' ');let b='';
  const prism=(base,d)=>{/* base: titik muka hadapan; d: anjakan ke belakang */const back=base.map(([x,y])=>[x+d[0],y+d[1]]);
    /* sisi belakang (garis putus-putus) dahulu, kemudian sisi yang kelihatan, akhir sekali muka hadapan */
    const n=base.length,cx=base.reduce((a,p)=>a+p[0],0)/n,cy=base.reduce((a,p)=>a+p[1],0)/n;let vis='',hidden='';const V=[];
    for(let i=0;i<n;i++){const j=(i+1)%n,q=[base[i],base[j],back[j],back[i]];
      const mx=(base[i][0]+base[j][0])/2-cx,my=(base[i][1]+base[j][1])/2-cy;   /* arah normal keluar ≈ dari pusat ke tengah sisi */
      V[i]=mx*d[0]+my*d[1]>0;
      if(V[i])vis+=`<polygon points="${P(q)}" fill="${my<-1?top:side}" ${st}/>`;
      else hidden+=`<line x1="${f(back[i][0])}" y1="${f(back[i][1])}" x2="${f(back[j][0])}" y2="${f(back[j][1])}" ${hid}/>`;}
    for(let k=0;k<n;k++)if(!V[k]&&!V[(k-1+n)%n])hidden+=`<line x1="${f(base[k][0])}" y1="${f(base[k][1])}" x2="${f(back[k][0])}" y2="${f(back[k][1])}" ${hid}/>`;
    b+=vis+`<polygon points="${P(base)}" fill="${fill}" ${st}/>`+hidden;};
  if(s==='kubus')prism([[20,50],[80,50],[80,110],[20,110]],[30,-30]);
  else if(s==='kuboid')prism([[10,60],[100,60],[100,110],[10,110]],[28,-28]);
  else if(s.startsWith('prisma')){const n=s.includes('tiga')?3:s.includes('pentagon')?5:s.includes('heksagon')?6:s.includes('oktagon')?8:4;
    const base=regPts(n,[48,74],36,n%2?-Math.PI/2:-Math.PI/2+Math.PI/n);prism(base,[36,-24]);}
  else if(s==='silinder'){b=`<path d="M30,40 v62 a35,11 0 0 0 70,0 v-62" fill="${side}" ${st}/><ellipse cx="65" cy="40" rx="35" ry="11" fill="${top}" ${st}/>`;}
  else if(s==='kon'){b=`<path d="M65,12 L30,100 a35,11 0 0 0 70,0 Z" fill="${side}" ${st}/><path d="M30,100 a35,11 0 0 1 70,0" ${hid}/>`;}
  else if(s.startsWith('piramid')){const n=s.includes('tiga')?3:4;const base=n===4?[[22,100],[82,100],[106,82],[46,82]]:[[22,102],[96,102],[64,82]];const A=[62,14];
    b=`<polygon points="${P(base)}" fill="${top}" ${st}/>`+base.map((q,i)=>{const r=base[(i+1)%base.length];return `<polygon points="${P([q,r,A])}" fill="${i===0?fill:side}" ${st}/>`;}).slice(0,n===4?2:2).join('');
    b=`<polygon points="${P(base)}" fill="${top}" ${st}/><line x1="${A[0]}" y1="${A[1]}" x2="${base[base.length-1][0]}" y2="${base[base.length-1][1]}" ${hid}/>`+`<polygon points="${P([base[0],base[1],A])}" fill="${fill}" ${st}/><polygon points="${P([base[1],base[2],A])}" fill="${side}" ${st}/>`;}
  else if(s==='sfera'){b=`<circle cx="65" cy="62" r="46" fill="${fill}" ${st}/><ellipse cx="65" cy="62" rx="46" ry="13" ${hid}/><circle cx="50" cy="45" r="9" fill="#fff" opacity=".6"/>`;}
  else if(s==='hemisfera'){b=`<path d="M19,50 a46,46 0 0 0 92,0 Z" fill="${side}" ${st}/><ellipse cx="65" cy="50" rx="46" ry="13" fill="${top}" ${st}/>`;}
  if(o.label)b+=T(65,124,o.label,{s:12,w:700});
  return svg(130,o.label?132:120,b,'pepejal',o.saiz||130);};

K.petak=(L,B,items={},o={})=>{const g=34,x0=36,y0=14,W=x0+L*g+24,H=y0+B*g+40;let b='';
  for(let i=0;i<=L;i++)b+=`<line x1="${x0+i*g}" y1="${y0}" x2="${x0+i*g}" y2="${y0+B*g}" stroke="#9AA8BA" stroke-width="1"/>`+T(x0+i*g,y0+B*g+14,i,{s:12});
  for(let j=0;j<=B;j++)b+=`<line x1="${x0}" y1="${y0+B*g-j*g}" x2="${x0+L*g}" y2="${y0+B*g-j*g}" stroke="#9AA8BA" stroke-width="1"/>`+T(x0-12,y0+B*g-j*g,j,{s:12});
  b+=`<line x1="${x0}" y1="${y0+B*g}" x2="${x0+L*g+14}" y2="${y0+B*g}" stroke="currentColor" stroke-width="2.5"/><line x1="${x0}" y1="${y0+B*g}" x2="${x0}" y2="${y0-6}" stroke="currentColor" stroke-width="2.5"/>`;
  b+=T(x0+L*g/2,H-8,o.paksiX||'Paksi mengufuk',{s:11})+`<text x="10" y="${y0+B*g/2}" font-size="11" text-anchor="middle" fill="currentColor" transform="rotate(-90 10 ${y0+B*g/2})">${esc(o.paksiY||'Paksi mencancang')}</text>`;
  Object.entries(items).forEach(([k,[x,y]])=>{const m=k.match(/^(\p{Extended_Pictographic}️?|\S{1,2})\s*(.*)$/u)||[k,k,''];const cx=x0+x*g,cy=y0+B*g-y*g;
    b+=`<circle cx="${cx}" cy="${cy}" r="4" fill="#E8563A"/>`+T(cx,cy-12,m[1],{s:18});if(o.label!==false&&m[2])b+=T(cx+(x>=L-1?-4:6),cy+11,m[2],{s:10,a:x>=L-1?'end':'start',w:700});});
  return svg(W,H,b,'petak',Math.max(260,W*1.25));};

K.palang=(d,o={})=>{const n=d.length,maks=o.maks||Math.max(...d.map(r=>r[1])),lk=o.langkah||Math.max(1,Math.ceil(maks/5)),top=Math.ceil(maks/lk)*lk,W=60+n*56,H=210,x0=44,y0=20,h=150;let b='';
  for(let v=0;v<=top;v+=lk){const y=y0+h-v/top*h;b+=`<line x1="${x0}" y1="${f(y)}" x2="${W-6}" y2="${f(y)}" stroke="#C9D2DD" stroke-width="1"/>`+T(x0-6,y,fmt(v),{s:11,a:'end'});}
  d.forEach(([l,v],i)=>{const bh=v/top*h,x=x0+12+i*56;b+=`<rect x="${x}" y="${f(y0+h-bh)}" width="32" height="${f(bh)}" fill="${o.warna||COL[i%COL.length]}" stroke="#14233A" stroke-width="1"/>`+T(x+16,y0+h+14,l,{s:11});});
  b+=`<line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0+h}" stroke="currentColor" stroke-width="2"/><line x1="${x0}" y1="${y0+h}" x2="${W-6}" y2="${y0+h}" stroke="currentColor" stroke-width="2"/>`;
  if(o.paksi)b+=`<text x="12" y="${y0+h/2}" font-size="11" text-anchor="middle" fill="currentColor" transform="rotate(-90 12 ${y0+h/2})">${esc(o.paksi)}</text>`;
  if(o.tajuk)b+=T(W/2,H-12,o.tajuk,{s:12,w:700});return svg(W,H,b,'palang',Math.max(280,W*1.2));};

K.piktograf=(d,o={})=>{const sim=o.simbol||'⭐',w=o.wakil||1;
  const row=([l,n])=>{let s='';for(let i=0;i<Math.floor(n);i++)s+=`<span>${sim}</span>`;if(n%1)s+=`<span class="sep">${sim}</span>`;return `<tr><th>${esc(l)}</th><td>${s}</td></tr>`;};
  return `<div class="klv-tab">${o.tajuk?`<p class="klv-cap">${esc(o.tajuk)}</p>`:''}<table class="klv-pikto">${d.map(row).join('')}</table><p class="klv-cap">${sim} mewakili ${w} ${esc(o.benda||'')}</p></div>`;};

K.pai=(d,o={})=>{const tot=d.reduce((a,r)=>a+r[1],0),c=70,r=62;let a=-Math.PI/2,b='',leg='';
  d.forEach(([l,v,col],i)=>{const k=col||COL[i%COL.length],a1=a+v/tot*2*Math.PI;
    b+=v/tot>=.999?`<circle cx="${c}" cy="${c}" r="${r}" fill="${k}" stroke="#fff" stroke-width="2"/>`:`<path d="M${c},${c} L${f(c+r*Math.cos(a))},${f(c+r*Math.sin(a))} A${r},${r} 0 ${a1-a>Math.PI?1:0} 1 ${f(c+r*Math.cos(a1))},${f(c+r*Math.sin(a1))} Z" fill="${k}" stroke="#fff" stroke-width="2"/>`;
    if(o.labelDalam!==false){const m=(a+a1)/2;b+=T(c+r*.6*Math.cos(m),c+r*.6*Math.sin(m),l,{s:10,w:700,c:'#fff'});}
    leg+=`<span><i style="background:${k}"></i>${esc(l)}</span>`;a=a1;});
  return `<div class="klv-pai">${svg(140,140,b,'pai',170)}<div class="klv-leg">${o.tajuk?`<b>${esc(o.tajuk)}</b>`:''}${leg}</div></div>`;};

K.jadual=(rows,o={})=>`<div class="klv-tab"><table class="klv-jadual">${rows.map((r,i)=>`<tr>${r.map(c=>i===0&&o.tajuk!==false?`<th>${esc(c)}</th>`:`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table></div>`;

K.dail=(v,maks,o={})=>{const c=70,r=58,lk=o.langkah||maks/10,u=o.unit||'g';let b=`<rect x="8" y="8" width="124" height="124" rx="16" fill="#F4F6FA" stroke="#14233A" stroke-width="2"/><circle cx="${c}" cy="${c}" r="${r}" fill="#fff" stroke="#14233A" stroke-width="2"/>`;
  const n=Math.round(maks/lk);for(let i=0;i<n;i++){const a=i/n*2*Math.PI;b+=`<line x1="${f(c+Math.sin(a)*r)}" y1="${f(c-Math.cos(a)*r)}" x2="${f(c+Math.sin(a)*(r-9))}" y2="${f(c-Math.cos(a)*(r-9))}" stroke="#14233A" stroke-width="2"/>`+T(c+Math.sin(a)*(r-20),c-Math.cos(a)*(r-20),fmt(f(i*lk,2)),{s:n>10?7:9});
    for(let k=1;k<5;k++){const a2=(i+k/5)/n*2*Math.PI;b+=`<line x1="${f(c+Math.sin(a2)*r)}" y1="${f(c-Math.cos(a2)*r)}" x2="${f(c+Math.sin(a2)*(r-4))}" y2="${f(c-Math.cos(a2)*(r-4))}" stroke="#14233A" stroke-width="1"/>`;}}
  const a=v/maks*2*Math.PI;b+=`<line x1="${c}" y1="${c}" x2="${f(c+Math.sin(a)*(r-6))}" y2="${f(c-Math.cos(a)*(r-6))}" stroke="#E8563A" stroke-width="3" stroke-linecap="round"/><circle cx="${c}" cy="${c}" r="4" fill="#E8563A"/>`+T(c,145,u,{s:12,w:700});
  return svg(140,154,b,'dail',o.saiz||160);};

K.silinder=(v,maks,o={})=>{const lk=o.langkah||maks/10,u=o.unit||'ml',x=40,w=50,top=16,h=180,n=Math.round(maks/lk);let b=`<rect x="${x}" y="${f(top+h-v/maks*h)}" width="${w}" height="${f(v/maks*h)}" fill="#7EC3F2" opacity=".85"/>`;
  b+=`<path d="M${x},${top-6} v${h+6} h${w} v-${h+6}" fill="none" stroke="#14233A" stroke-width="2.5"/><rect x="${x-10}" y="${top+h}" width="${w+20}" height="8" rx="2" fill="#14233A"/>`;
  for(let i=0;i<=n;i++){const y=top+h-i/n*h;b+=`<line x1="${x+w}" y1="${f(y)}" x2="${x+w-(i%(o.label||2)===0?16:9)}" y2="${f(y)}" stroke="#14233A" stroke-width="1.5"/>`;if(i%(o.label||2)===0)b+=T(x+w+6,y,fmt(f(i*lk,2)),{s:10,a:'start'});}
  b+=T(x+w/2,top+h+22,u,{s:11,w:700});return svg(130,top+h+32,b,'silinder',o.saiz||130);};

K.pembaris=(p,o={})=>{const M=o.maks||Math.max(10,Math.ceil(p)+2),g=24,x0=14,W=x0*2+M*g;let b=`<rect x="${x0}" y="${8}" width="${f(p*g)}" height="22" rx="5" fill="${o.warna||'#F2B705'}" stroke="#14233A" stroke-width="1.5"/>`;
  if(o.objek)b+=T(x0+p*g/2,19,o.objek,{s:15});
  b+=`<rect x="${x0-8}" y="36" width="${M*g+16}" height="40" rx="4" fill="#FFF3C7" stroke="#14233A" stroke-width="1.5"/>`;
  for(let i=0;i<=M*10;i++){const x=x0+i*g/10,l=i%10===0?16:i%5===0?11:6;b+=`<line x1="${f(x)}" y1="36" x2="${f(x)}" y2="${36+l}" stroke="#14233A" stroke-width="${i%10?0.7:1.4}"/>`;if(i%10===0)b+=T(x,64,i/10,{s:10});}
  b+=T(W-6,72,'cm',{s:9,a:'end'});return svg(W,82,b,'pembaris',W*1.1);};

K.kalendar=(m,y,o={})=>{const BL=['Januari','Februari','Mac','April','Mei','Jun','Julai','Ogos','September','Oktober','November','Disember'],H=['Ahd','Isn','Sel','Rab','Kha','Jum','Sab'];
  const d0=new Date(y,m,1).getDay(),n=new Date(y,m+1,0).getDate(),tanda=o.tanda||[];let c='<tr>'+H.map(h=>`<th>${h}</th>`).join('')+'</tr><tr>';
  for(let i=0;i<d0;i++)c+='<td></td>';for(let d=1;d<=n;d++){c+=`<td${tanda.includes(d)?' class="on"':''}>${d}</td>`;if((d0+d)%7===0&&d<n)c+='</tr><tr>';}
  return `<div class="klv-tab"><p class="klv-cap"><b>${BL[m]} ${y}</b></p><table class="klv-kal">${c}</tr></table></div>`;};

K.gambar=(e,n,o={})=>{const per=o.baris||10;let s='';for(let i=0;i<n;i++){s+=`<span>${e}</span>`;if((i+1)%per===0&&i<n-1)s+='<br>';}return `<div class="klv-emoji">${s}</div>`;};

window.KLV=K;
})();
