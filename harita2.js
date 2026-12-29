/* Harita görünümü: orman, sıradağ, kıyı, sınır çizgisi, bulut, kayık. Yer, yol ve kayıt değişmez */
const HT={hz:0,sn:null,by:null};
/* yumuşak gürültü, 0-1 */
const htG=(x,z,q=0)=>{const i=Math.floor(x),j=Math.floor(z);let a=x-i,b=z-j;a=a*a*(3-2*a);b=b*b*(3-2*b);const r=(u,v)=>{const s=Math.sin(u*127.1+v*311.7+q*74.7)*43758.5453;return s-Math.floor(s)};return lp(lp(r(i,j),r(i+1,j),a),lp(r(i,j+1),r(i+1,j+1),a),b)};
const htF=(x,z,q)=>htG(x,z,q)*.6+htG(x*2.1+5,z*2.1,q+1)*.28+htG(x*4.3,z*4.3+9,q+2)*.12;
/* yeşillik ve orman payı */
const htYes=(x,z)=>HY.oku(HY.ye,x,z),htOrm=(x,z)=>HY.oku(HY.orm,x,z);
const htBos=(x,z,r=0)=>{for(const s in SEH)if(Math.hypot(SEH[s].x-x,SEH[s].z-z)<7.4+r)return 0;for(const k of HY.K)if(Math.hypot(k.x-x,k.z-z)<4+r)return 0;for(const q of YERL)if(Math.hypot(q.x-x,q.z-z)<(q.t==='kasaba'?4:2.7)+r)return 0;for(const q of KAY)if(Math.hypot(q.x-x,q.z-z)<2+r)return 0;for(const q of G.yr||[])if(Math.hypot(q.x-x,q.z-z)<3+r)return 0;return 1};
function htDoku(){const t=(u,f)=>{const x=gl.createTexture();gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,x);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);f();gl.activeTexture(gl.TEXTURE0);return x};
 const b=new Uint8Array(IW*IH*4);HT.o=new Float32Array(IW*IH);for(let j=0;j<IH;j++)for(let i=0;i<IW;i++){const x=i-IX0,z=j-IZ0,n=j*IW+i,o=HT.o[n]=htOrm(x,z);b.set([o*255,htYes(x,z)*255,kl((hr(x,z)+2.4)/3.6)*255,HY.kar[n]*255],n*4)}
 gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);HT.by=t(11,()=>gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,IW,IH,0,gl.RGBA,gl.UNSIGNED_BYTE,b));HT.sn=t(12,()=>gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,1,1,0,gl.RED,gl.UNSIGNED_BYTE,new Uint8Array(4)));HT.hz=1}
/* sınır: her krallığın kenarı düzgün eğriye çevrilir, kesik çizgi olarak tuvale vurulur */
ulYukle=function(){if(!HT.hz)htDoku();const t0=performance.now(),A=Object.entries(SEH),nk=IW*IH,ka=[...new Set(A.map(([s])=>G.ulke[s]).filter(Boolean))];if(KR.ben)ka.push('ben');const own=new Int8Array(nk).fill(-1),M={};for(const k of ka)M[k]=new Float32Array(nk).fill(60);
 for(const[s,q]of A){const k=G.ulke[s];if(!k)continue;const w=1/(.62+G.kr[k].g/160),f=M[k];for(let j=0;j<IH;j++)for(let i=0;i<IW;i++){const d=Math.hypot(q.x-i+IX0,q.z-j+IZ0)*w;if(d<f[j*IW+i])f[j*IW+i]=d}}
 if(KR.ben)for(let j=0;j<IH;j++)for(let i=0;i<IW;i++)if(benSahip(i-IX0,j-IZ0))M.ben[j*IW+i]=0;
 const F={},b=new Uint8Array(nk*4);for(const k of ka){const f=F[k]=new Float32Array(nk);for(let n=0;n<nk;n++){let e=30;for(const l of ka)if(l!==k)e=Math.min(e,M[l][n]);f[n]=e-M[k][n]}}
 for(let n=0;n<nk;n++){let k=null,m=-1e9;for(const l of ka)if(F[l][n]>m){m=F[l][n];k=l}if(k){const r=KR[k].rg;b.set([r[0]*255,r[1]*255,r[2]*255,m>0?90+165*kl(1-m/4.5):0],n*4)}}
 gl.activeTexture(gl.TEXTURE4);gl.bindTexture(gl.TEXTURE_2D,ulT);gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,IW,IH,0,gl.RGBA,gl.UNSIGNED_BYTE,b);
 const K=4,c=HT.c??=Object.assign(document.createElement('canvas'),{width:IW*K,height:IH*K}),x=c.getContext('2d',{willReadFrequently:true});x.setTransform(1,0,0,1,0,0);x.fillStyle='#000';x.fillRect(0,0,c.width,c.height);x.setTransform(K,0,0,K,K/2,K/2);x.strokeStyle='#fff';x.lineWidth=.62;x.lineCap='round';x.setLineDash([1.7,1.5]);HT.fl=[];
 ka.forEach((k,ki)=>{const f=F[k],P=new Map(),ek3=(a,b2)=>{const p=a.map(v=>Math.round(v*200)).join(),q=b2.map(v=>Math.round(v*200)).join();if(p===q)return;(P.get(p)||P.set(p,{v:a,n:[]}).get(p)).n.push(q);(P.get(q)||P.set(q,{v:b2,n:[]}).get(q)).n.push(p)};
  for(let j=0;j<IH-1;j++)for(let i=0;i<IW-1;i++){const n=j*IW+i,v=[f[n],f[n+1],f[n+IW+1],f[n+IW]],s=v.map(a=>a>0);if(s[0]===s[1]&&s[1]===s[2]&&s[2]===s[3])continue;if(ka.some((l,li)=>li<ki&&F[l][n]>-2.2))continue;const C=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]],e=[];for(let q=0;q<4;q++){const r=(q+1)%4;if(s[q]!==s[r]){const t=v[q]/(v[q]-v[r]);e.push([lp(C[q][0],C[r][0],t),lp(C[q][1],C[r][1],t)])}}for(let q=0;q+1<e.length;q+=2)ek3(e[q],e[q+1])}
  const g=new Set(),yur=p=>{const l=[];while(p&&!g.has(p)){g.add(p);const o=P.get(p);l.push(o.v);p=o.n.find(q=>!g.has(q))}return l},bas=[...P].filter(([,o])=>o.n.length===1).map(q=>q[0]);
  for(const p of[...bas,...P.keys()]){if(g.has(p))continue;const kp=P.get(p).n.length>1,l=yur(p);if(l.length<4)continue;x.beginPath();l.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));if(kp&&Math.hypot(l[0][0]-l.at(-1)[0],l[0][1]-l.at(-1)[1])<2.2)x.closePath();x.stroke();for(let i=9;i<l.length;i+=26)HT.fl.push([l[i][0]-IX0,l[i][1]-IZ0,k])}});
 const d=x.getImageData(0,0,c.width,c.height).data,o=new Uint8Array(c.width*c.height);for(let i=0;i<o.length;i++)o[i]=d[i*4];gl.activeTexture(gl.TEXTURE12);gl.bindTexture(gl.TEXTURE_2D,HT.sn);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,c.width,c.height,0,gl.RED,gl.UNSIGNED_BYTE,o);gl.activeTexture(gl.TEXTURE0);HT.ms=performance.now()-t0};
/* ---------- durağan: ağaçlar, dağlar, yol taşları ---------- */
function htAgac(x,z,t,i,o=1){const y=yk(x,z)-.05,b=(.8+h(i)*.5)*o,r=h(i+3)*6;
 if(t==='cam'){const kr=t==='cam'&&htKar(x,z);ek('kutu',nd(I,x,y+.2*b,z),.17*b,.4*b,.17*b,0x6a4530);ek('cam1',nd(I,x,y+.22*b,z,0,r),.98*b,1.65*b,.98*b,kr?0xdfe9ee:i&1?0x3f7a4c:0x4c8a50,58)}
 else if(t==='palm'){ek('kon',nd(I,x,y,z,.12*sin(r),0,.12*cos(r)),.13*b,1.3*b,.13*b,0x9a6e48);const X=x-1.25*b*sin(.12*cos(r)),Z2=z+1.25*b*sin(.12*sin(r));for(let k=0;k<6;k++)ek('dal',nd(I,X,y+1.24*b,Z2,0,k*1.047+r),.8*b,.8*b,.8*b,k&1?0x5f9a3e:0x4d8636,14)}
 else{const c=t==='kuru'?[0xc9a04a,0xb88a3c]:[0x7cab46,0x679a3e];ek('kutu',nd(I,x,y+.25*b,z),.2*b,.5*b,.2*b,0x7a5236);ek('yap1',nd(I,x,y+.82*b,z,0,r),1.05*b,.95*b,1.05*b,c[i&1],58);if(h(i+8)>.4)ek('yap1',nd(I,x+.32*b*sin(r),y+.62*b,z+.32*b*cos(r),0,r+1),.7*b,.62*b,.7*b,c[1-(i&1)],58)}}
const htKar=(x,z)=>HY.oku(HY.kar,x,z)>.6;
function htKur(){let n=0;const yol=(x,z)=>izO(x,z)>.1;
 /* dağlar: yüksek yerlere tepeler, büyükten küçüğe, birbirine yaslanır */
 const D=[];for(let j=0;j<130;j++)for(let i=0;i<210;i++){const x=-208+i*2+h(i*7+j*131)*1.6,z=-128+j*2+h(i*13+j*37)*1.6,y=yk(x,z);if(y>2.5)D.push([y,x,z])}
 D.sort((a,b)=>b[0]-a[0]);const S2=[];for(const[y,x,z]of D){const r=(1.5+Math.min(y,10)*.46)*(.78+h(x*3+z)*.5);if(S2.some(q=>Math.hypot(q[1]-x,q[2]-z)<(q[3]+r)*.54)||!htBos(x,z,r*.55)||yol(x,z))continue;S2.push([y,x,z,r])}
 HT.dag=S2.length;S2.forEach(([y,x,z,r],i)=>{const H2=1.6+y*.78,kz=HY.oku(HY.col,x,z),kr=HY.oku(HY.kar,x,z),c=kz>.3?0xc88a5e:kr>.3?0x9a9cab:z>45?0xc09a72:0xae9682;ek('dag'+i%3,nd(I,x,y*.34-.5,z,0,h(i)*6.3),r*2.5,H2+y*.42,r*2.3,c,118)});
 /* orman ve tek ağaçlar */
 const dgY=(x,z)=>S2.some(q=>Math.hypot(q[1]-x,q[2]-z)<q[3]*1.02);
 for(let j=0;j<165;j++)for(let i=0;i<268;i++){const s=i*31+j*517,x=-206+i*1.54+h(s)*1.1,z=-127+j*1.54+h(s+5)*1.1,y=yk(x,z);if(y<.12||y>4.6)continue;const o=htOrm(x,z),g=htYes(x,z),q=h(s+11);if(!(o>.55?q<.8:g>.5?q<.045:q<.018))continue;if(yol(x,z)||!htBos(x,z)||dgY(x,z))continue;n++;
  if(y>2.2||htKar(x,z)||z<-30&&h(Math.floor(x/11)*3+Math.floor(z/11)*7)>.35)htAgac(x,z,'cam',s);else if(g>.35)htAgac(x,z,o>.55&&h(Math.floor(x/9)+Math.floor(z/9)*7)>.6?'cam':h(s+4)>.93?'kuru':'top',s,.95);else if(y<.34||h(s+2)>.75)htAgac(x,z,'palm',s,.9);else kayaH(x,z,.2+h(s+8)*.25,s,0xc49a70)}
 /* yol kenarı taşları */
 for(let j=1;j<IH-1;j++)for(let i=1;i<IW-1;i++){const v=IZF[j*IW+i];if(v<.06||v>.2||h(i*17+j*91)>.10)continue;const x=i-IX0,z=j-IZ0;if(yk(x,z)>.05&&htBos(x,z,-1))kayaH(x,z,.10+h(i+j)*.08,i+j,0xe6d5b4)}
 for(const s in SEH){const q=SEH[s];for(let i=0;i<7;i++){const a=i*.9+q.x,x=q.x+sin(a)*(7.2+h(i)*1.4),z=q.z+cos(a)*(6.6+h(i+3));if(abs(sin(a))<.35&&cos(a)>0||yol(x,z)||yk(x,z)<.1)continue;htAgac(x,z,TEMA[s][1]==='palm'?'palm':TEMA[s][1]==='cam'?'cam':'top',i+50,1)}}
 HT.n=n}
const kayaH=(x,z,r,i,c)=>ek('kure',nd(I,x,yk(x,z)+r*.1,z,h(i)*2,h(i+5)*6),r*1.7,r*1.15,r*1.3,c);
/* eski dağınık ağaçlar yerine bunlar */
{const _h=haritaKur,_a=agac;haritaKur=function(){HRSUS=1;agac=()=>{};try{_h()}finally{HRSUS=0;agac=_a}htKur()}}
/* ---------- canlı: bulut, kayık, kuş, bayrak ---------- */
const HTB=[[0,0,3.4],[2,.1,2.7],[-2.1,.05,2.6],[.8,.9,2.5],[-.9,.75,2.3],[3.6,-.2,1.7],[-3.6,-.2,1.6]];
{const _c=haritaCiz;haritaCiz=function(){HRSUS=1;_c();HRSUS=0;const Z=KAM.Z,D=H.D;
 if(D>24)for(let i=0;i<14;i++){const x=((i*61.7+Z*.6)%420)-210,z=-112+(i*47)%226,y=10+i%3*1.6;if(Math.hypot(x-H.px,z-H.pz)>D*1.5+20)continue;for(const[a,b,r]of HTB)ek('kure',nd(I,x+a*1.05,y+b,z+(a*7%3)*.3),r*1.25,r*.82,r,0xffffff,58)}
 if(D<120){if(!HT.gol){HT.gol=[];for(let k=0;k<500&&HT.gol.length<16;k++){const x=-190+h(k)*380,z=-110+h(k+900)*220;if(hr(x,z)<-2&&!HT.gol.some(q=>Math.hypot(q[0]-x,q[1]-z)<16))HT.gol.push([x,z])}}
  HT.gol.forEach(([x,z],i)=>{const a=Z*.09+i*2,X=x+sin(a)*2.4,Y=z+cos(a)*2.4;if(Math.hypot(X-H.px,Y-H.pz)>D+20||hr(X,Y)>-1)return;const m=nd(I,X,-.22+sin(Z*1.6+i)*.03,Y,sin(Z*1.3+i)*.05,a+PI/2,0,1.15);ek('kase',nd(m,0,-.05,0),.5,.3,1.25,0x8a5230,5);ek('sil',nd(m,0,0,0),.05,1.35,.05,0x5a3a22);ek('kapS',nd(m,.12,.35,0,0,0,-.1),.12,.95,.85,[0xf6efe0,0xe2604a,0xf2b84a][i%3],12)});
  for(let i=0;i<5;i++){const a=Z*.13+i*1.9,R=10+i*5,cx=H.px+sin(a)*R,cz=H.pz-D*.2+cos(a)*R*.7,y=5.5+i*.6;for(let k=0;k<5;k++){const b=Math.floor((k+1)/2)*(k&1?1:-1),q=nd(I,cx-cos(a)*b*.0-sin(a+PI/2)*Math.abs(b)*.6,y,cz+b*.55,0,a+PI/2),f=sin(Z*7+k+i)*.45;for(const s of[-1,1])ek('kutu',nd(q,s*.14,0,0,0,0,s*f),.3,.03,.12,0xf8f6f0)}}
  for(const[x,z,k]of HT.fl||[]){if(Math.hypot(x-H.px,z-H.pz)>D*1.1+8)continue;const y=yk(x,z);if(y<0||y>5)continue;const c=KR[k].c,w=sin(Z*3+x)*.12;ek('sil',nd(I,x,y,z),.09,1.5,.09,0x6b4527);ek('kutu',nd(I,x+.36,y+1,z,0,w),.68,.42,.05,c,12);ek('kure',nd(I,x,y+1.5,z),.16,.16,.16,0xe7c24f)}}
 }}
/* ---------- yazılar: uzaktan yalnız şehirler; üst üste binen ve düğme altında kalan gizlenir ---------- */
{const on=o=>o.krl?1:o.b.classList.contains('seh')?0:o.b.classList.contains('klny')?1.5:o.b.classList.contains('kas')?2:3;let hd=[],ht=-99;const _e=etkYer;
 etkYer=function(){_e();if(mod!=='harita'||$('etk').hidden)return;if(KAM.Z-ht>.6||KAM.Z<ht){ht=KAM.Z;hd=[...document.querySelectorAll('#yan button,#sag button,#dug button,#ust>*,#sor,#ipucu,#rhb,#hdf8')].filter(b=>b.offsetParent).map(b=>b.getBoundingClientRect()).filter(r=>r.width&&r.width<innerWidth*.8)}
  const D=KAM.Dd,k=hd.map(r=>[r.left,r.top,r.right,r.bottom]);for(const o of[...ETK].sort((a,b)=>on(a)-on(b))){const b=o.b,c=on(o);if(b.style.display==='none')continue;if(c===2&&D>84||c===3&&!o.yk&&D>84){b.style.display='none';continue}const m=/translate\((-?\d+)px, *(-?\d+)px\)/.exec(b.style.transform);if(!m)continue;o.gw||=b.offsetWidth;o.gh||=b.offsetHeight;const x=+m[1],y=+m[2],q=[x-o.gw/2-2,y-o.gh/2,x+o.gw/2+2,y+o.gh/2];if(!c&&x<innerWidth-8){/* şehir adı düğmenin altında kalmasın, yana kayar */const r=k.find(r=>r[0]>innerWidth*.6&&q[0]<r[2]&&q[2]>r[0]&&q[1]<r[3]&&q[3]>r[1]);if(r&&q[2]-r[0]<o.gw*1.4){const s=q[2]-r[0]+6;q[0]-=s;q[2]-=s;b.style.transform=b.style.transform.replace(m[1]+'px',(x-s|0)+'px')}}if(k.some(r=>q[0]<r[2]&&q[2]>r[0]&&q[1]<r[3]&&q[3]>r[1])){b.style.display='none';continue}k.push(q)}}}
