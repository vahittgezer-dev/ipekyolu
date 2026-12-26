/* Mahalleler: çarşının iki yanında, evlerin arkasında. s2 batı (zanaat), s3 doğu (hane) */
let KUT=[];const MAH={b:{ad:'Zanaat mahallesi',x:-60},d:{ad:'Arka mahalle',x:60}},GEC=5.4;
const bolge=x=>x<-34?'b':x>34?'d':'m',tersYon=ad=>(ad.charCodeAt(0)+ad.length)%2; // bazı şehirlerde yerler aynalanır
/* yürünebilir alan: çarşı, iki geçit, iki mahalle */
function sehSinir(o,k=0){if(PS)return plSinir(o);const a=abs(o.x),s=o.x<0?-1:1;o.z=kl(o.z,-23,33);if(a<=27){o.z=Math.max(o.z,-17.5);return}if(abs(o.z-GEC)<2.15&&a<42)return;if(a<34.5){if(a<30&&abs(o.z-GEC)<3.4){o.z=kl(o.z,GEC-2.1,GEC+2.1);return}o.x=s*27;return}if(a<41.4){if(abs(o.z-GEC)<3.4&&a<40){o.z=kl(o.z,GEC-2.1,GEC+2.1);return}o.x=s*41.4}o.x=kl(o.x,-79.6,79.6)}
function kutCarp(o,r=.55){for(const k of KUT){const dx=o.x-k[0],dz=o.z-k[1],px=k[2]+r-abs(dx),pz=k[3]+r-abs(dz);if(px>0&&pz>0){if(px<pz)o.x+=dx<0?-px:px;else o.z+=dz<0?-pz:pz}}}
/* kamera evin içine girmesin */
function kamKis(E){if(PS)return plKam(E);const a=abs(P.x);if(a>27.5){if(a<41&&abs(P.z-GEC)<2.6){E[2]=kl(E[2],GEC-2.4,GEC+2.4);E[1]=Math.min(E[1],4.3)}else if(a>=41){const s=P.x<0?-1:1;E[0]=s*kl(E[0]*s,abs(E[2]-GEC)<2.6?30:40.6,81);E[2]=kl(E[2],-24.5,34.4)}}let k=1;const dx=E[0]-P.x,dz=E[2]-P.z;for(let t=.2;t<=1;t+=.06){const x=P.x+dx*t,z=P.z+dz*t;if(KUT.some(q=>abs(x-q[0])<q[2]+.35&&abs(z-q[1])<q[3]+.35)){k=Math.max(.22,t-.08);break}}if(k<1){E[0]=P.x+dx*k;E[2]=P.z+dz*k;E[1]+=(1-k)*.9}}
const STL=[s1,s2,s3];let BOL=[s1];
function bolAdim(){if(mod!=='sehir'&&!(mod==='giris')){BOL=STL;return}if(PS&&mod==='sehir'){BOL=plBol();return}const x=KAM.E[0],px=P.x;BOL=[];if(x<44&&x>-44||abs(px)<46)BOL.push(s1);if(px<-13)BOL.push(s2);if(px>13)BOL.push(s3)}
/* ---------- kabuk: evler ve surlar, her zaman çizilir ---------- */
const MEV=[];function mahEv(x,z,w,e,d,i,yz,gece,T){MEV.push([x,z,w,d,e,yz,i]);ev(x,z,w,e,d,[T,SV,0xe8d2ac,0xcfa078,koyu(T,.9)][i%5],i,gece,yz);KUT.push([x,z,w/2,d/2]);if(i%3===1){k2('kutu',x+.6,e+.2,z-.4,w*.5,2.3,d*.5,SV,1);k2('kutu',x+.6,e+2.5,z-.4,w*.55,.25,d*.56,T)}}
function mahKabuk(ad,gece){MEV.length=0;const T=TASR[ad],H=n=>h(n+ad.charCodeAt(1)*7);
 for(const q of[-1,1]){const b=q>0?50:0,dis=q>0?'d':'s',ic=q>0?'s':'d';
  // geçit: tonozlu, gölgeli
  k2('kutu',q*35,5,GEC,9.4,.5,7.2,T,1);for(const u of[31,35,39]){k2('kpi',q*u,0,GEC,7,7.4,.9,SV,1,PI/2)}for(const z of[-1,1])for(const u of[33,37])k2('kutu',q*u,0,GEC+z*2.75,1.6,.5,.7,0x7a5030,5);k2('kutu',q*30.5,6.9,GEC,.9,.6,7.4,TUR,3);
  // dış sur boyunca evler
  for(let i=0;i<8;i++){const z=30.6-i*7.4,w=5.6+H(i+b)*1.6;mahEv(q*(83.6+w*.1),z,w,5.2+H(i+b+9)*4,6.6,i+b,dis,gece,T)}
  // iç adalar
  const L=[[47.5,25.6,6,'g'],[54.6,26.4,6.4,'g'],[71.5,24.5,6.6,'g'],[47,-15.5,6,'x'],[47.4,-22.2,6.4,'x'],[56.5,-19.8,7,'g'],[70.6,-18.6,6.6,'g'],[74.6,13.4,5.2,dis]];
  L.forEach(([x,z,w,y],i)=>mahEv(q*x,z,w,4.8+H(i+b+30)*3.6,5.6,i+b+20,y==='x'?ic:y,gece,T))}}
/* ---------- içerik ---------- */
function mahDoldur(ad,gece){const T=TASR[ad],pal=PALS[ad][0],Y=PALS[ad][1],tm=TEMA[ad][1],A=0x7d5433,S0=ad.charCodeAt(0)*5,H=n=>h(n+S0),ge=gece;
 const kup=(x,z,s,i)=>ek('ibrik',nd(I,x,0,z,0,H(i)*6),.62*s,.95*s,.62*s,[0xb0613a,0x9a5230,0xc98a5a,0x2f7f86][i%4],15),
 cuv=(x,z,s,i)=>ek('kapS',nd(I,x,-.04,z,0,H(i)*6),.85*s,.95*s,.72*s,[0xc9ab7c,0xb9956a,0xd8c09a][i%3],12),
 kasa=(x,z,i,y=0)=>{ek('kutu',nd(I,x,y,z,0,H(i)*1.2),1,.62,.8,A,5)},
 fen=(x,z,y=3.6)=>{k2('sil',x,0,z,.14,y,.14,0x5a3a22,5);k2('kure',x,y+.1,z,.5,.62,.5,ge?0xffb24d:0xd98a2b,ge?6:0)},
 bez=(x,z,w,y,r,c)=>{const m=nd(I,x,y,z,0,r);for(let k=0;k<6;k++)ek('kutu',nd(m,(k-2.5)*w/6,-1.9-(k&1)*.06,0,.04*sin(k*2)),w/6*1.03,1.95,.04,k&1?c:koyu(c,.9),12)},
 ip2=(x0,z0,x1,z1,y,cs)=>{const l=Math.hypot(x1-x0,z1-z0),r=Math.atan2(-(z1-z0),x1-x0);for(const[a,b]of[[x0,z0],[x1,z1]])k2('sil',a,0,b,.13,y+.2,.13,A,5);ek('kutu',nd(I,(x0+x1)/2,y,(z0+z1)/2,0,r),l,.04,.04,0x5a3a22);cs.forEach((c,i)=>{const u=(i+.5)/cs.length;bez(lp(x0,x1,u),lp(z0,z1,u),l/cs.length*.86,y,r,c)})},
 sak=(x,z,s,i)=>{ek('kon',nd(I,x,.42*s,z,PI),.5*s,.42*s,.5*s,0xb0613a,15);for(let k=0;k<9;k++){const a=k*2.4;ek('kapS',nd(I,x,.42*s,z,(.35+H(i+k)*.7)*.9,a),.13*s,(.55+H(i+k+4)*.4)*s,.05*s,Y,14)}for(let k=0;k<5;k++){const a=k*2.4;ek('kurS',nd(I,x+sin(a)*.3*s,.95*s,z+cos(a)*.3*s),.15*s,.14*s,.15*s,pal[i%3],15)}},
 sundur=(x,z,w,d,r,c)=>{const m=nd(I,x,0,z,0,r);for(const a of[-1,1])for(const b of[-1,1])ek('sil',nd(m,a*w/2,0,b*d/2),.15,b<0?3.3:2.7,.15,A,5);for(let j=0;j<8;j++)ek('kutu',nd(m,(j-3.5)*w/8*1.05,2.95,0,.6/d),w/8*1.05,.06,d*1.15,sakR(c),12);return m};
 /* batı: zanaat */
 hed=s2;{const X=-1;
  // boyahane: yerde kazanlar, gerilmiş bezler
  const by=[-63,16.5];for(let i=0;i<8;i++){const x=by[0]-3.9+(i%4)*2.6,z=by[1]-1.3+Math.floor(i/4)*2.7,c=[0xa82a3a,0x2356a0,0xe0a01f,0x2f7a4a,0x6b2f86,0xd9622b,0x1f8f96,0x3a2630][i];k2('sil',x,0,z,2.3,.72,2.3,0xb98a5e,1);k2('sil',x,.66,z,1.95,.09,1.95,c,12);for(let k=0;k<4;k++)ek('kurS',nd(I,x+cos(k*1.7+i)*1.25,.02,z+sin(k*1.7+i)*1.25),.6,.05,.5,c,12);CRP.push([x,z,1.2])}
  ip2(-70,20.6,-58,20.6,3.7,[0xa82a3a,0x2356a0,0xe0a01f,0x2f7a4a,0xd9622b]);ip2(-70.6,11.5,-70.6,20,3.9,[0x6b2f86,0x1f8f96,0xe0a01f,0xa82a3a]);
  // demirci
  sundur(-77,1.6,5,4.4,PI/2,pal[0]);k2('kutu',-78.4,0,2.8,1.6,1,1.5,0x6a5a50,1);k2('kutu',-78.4,.95,2.8,1.2,.12,1.1,0xff6a22,6);k2('kon',-78.4,2.2,2.8,1.8,2.4,1.6,0x6a5a50,1);k2('sil',-76.4,0,1,.7,.6,.7,A,5);k2('kutu',-76.4,.6,1,.9,.32,.4,0x4c555c,7);ek('siv',nd(I,-76,.78,1,0,0,-1.57),.3,.45,.26,0x4c555c,7);CRP.push([-78.2,2.6,1.3],[-76.4,1,.7]);for(let i=0;i<6;i++)ek('kutu',nd(I,-79.2,1.1+(i%3)*.5,-.4+(i>2?.6:0),0,1.57),.5,.09,.05,0x98a4aa,7);k2('sil',-75.4,0,3,1,.75,1,A,5);k2('sil',-75.4,.7,3,.86,.06,.86,0x2f7fa4,10);
  // çömlekçi ve fırını
  k2('sil',-62.5,0,-10.5,4.4,2,4.4,0xb9774e,1);k2('kubbe',-62.5,1.95,-10.5,4.4,2.6,4.4,0xa8683f,1);k2('sil',-62.5,4.3,-10.5,.9,.7,.9,0x8a5230,1);ek('kem',nd(I,-62.5,0,-8.25),1.4,1.5,.2,0xff7a2a,6);CRP.push([-62.5,-10.5,2.6]);for(let i=0;i<20;i++)kup(-58+(i%5)*1,-13+Math.floor(i/5)*1.05,.55+H(i)*.55,i);sundur(-67.6,-9.4,4,3.4,.3,pal[1]);k2('sil',-67.4,0,-9,.9,.55,.9,A,5);k2('kon',-67.4,.55,-9,.42,.6,.42,0xb0613a,15);
  // camcı: küçük ocak ve raflar
  sundur(-52,17.6,4.6,3.6,PI,pal[3]);k2('kubbe',-53,0,18.4,1.9,1.9,1.9,0x9a6a50,1);ek('kem',nd(I,-53,.2,17.5,0,PI),.7,.8,.2,0xffa640,6);CRP.push([-53,18.4,1.2]);for(let j=0;j<2;j++){k2('kutu',-50.6,.7+j*.7,18.6,1.9,.07,.5,0x7a5030,5);for(let i=0;i<5;i++)ek('sise',nd(I,-51.4+i*.4,.77+j*.7,18.6),.28,.5+H(i+j)*.2,.28,[0x57c1c9,0x2f9f7a,0xc8702f,0x6b4fa8][(i+j)%4],16)}
  // marangoz ve odunlar
  sundur(-51,-7.4,4.4,3.4,-.2,pal[2]);k2('kutu',-51,.62,-7.6,2.6,.14,.9,A,5);for(const u of[-1,1])k2('kutu',-51+u,0,-7.6,.14,.64,.8,A,5);for(let i=0;i<9;i++)ek('sil',nd(I,-54.6+(i%4)*.02,.22+Math.floor(i/4)*.4,-6+(i%4)*.44,0,0,-1.57),.42,2.4,.42,i&1?0x8a5a34:0x9a6a40,5);CRP.push([-51,-7.6,1.6]);
  // meydan: yük kantarı, eşya
  k2('sil',-60,0,4,3.4,.4,3.4,SV,8);k2('sil',-60,.4,4,.34,3.8,.34,A,5);ek('kutu',nd(I,-60,4,4,0,.4,.06),4.4,.18,.18,A,5);for(const u of[-1,1]){const x=-60+u*2*cos(.4),z=4-u*2*sin(.4),y=1.5+u*.12;for(const e of[-.3,.3])ek('sil',nd(I,x+e,y,z),.03,2.45,.03,0x3a2418);k2('sil',x,y-.1,z,1.2,.1,1.2,0xb8693a,7)}cuv(-60-1.85,4.8,.7,3);CRP.push([-60,4,1.9]);
  for(let i=0;i<16;i++){const x=-47-H(i+100)*28,z=-16+H(i+130)*38;if(abs(z-GEC)<3.5||CRP.some(c=>Math.hypot(c[0]-x,c[1]-z)<c[2]+1.2)||KUT.some(k=>abs(k[0]-x)<k[2]+1&&abs(k[1]-z)<k[3]+1))continue;[cuv,kasa,kup][i%3](x,z,i%3===1?i:.8+H(i)*.4,i%3===1?0:i)}
  for(const[x,z]of[[-52,-1.4],[-68,-1.4],[-52,10.8],[-70,8.6],[-60,-14.6]])fen(x,z);agac(-78.6,-15.4,tm,5,.8);agac(-45.6,12,tm,8,.85);for(let i=0;i<6;i++)bez(-41.9,15+i*2.6,1.9,4.6,PI/2,pal[i%4])}
 /* doğu: hane */
 hed=s3;{
  // büyük ağaç, altında sekiler ve çay ocağı
  const m=nd(I,60,0,3.4);let n=m;for(let k=0;k<5;k++){{const r=1.9*Math.pow(.74,k);ek('kon',n,r,1.36,r,0x6a4a30,5);n=nd(n,0,1.25,0,.05,1,.04)}}for(let k=0;k<15;k++){const a=k*2.4,r=1+Math.sqrt(k)*1.05;ek('kure',nd(I,60+cos(a)*r,6.2+H(k)*2.4-r*.18,3.4+sin(a)*r),3.2,2.4,3.2,k&1?Y:koyu(Y,.82),14)}k2('sil',60,0,3.4,4.4,.5,4.4,SV,8);k2('sil',60,.5,3.4,4.5,.1,4.5,0x8a5a34,5);CRP.push([60,3.4,2.4]);KUT.push([60,3.4,.6,.6]);
  for(let i=0;i<3;i++){const x=[54.6,65.6,64.4][i],z=[1.4,.6,9.2][i];ek('kutu',nd(I,x,.02,z,0,i*.5),3,.03,2.4,pal[i],3);ek('sil',nd(I,x,0,z),1.1,.42,1.1,0x8a5a34,5);for(let k=0;k<3;k++)ek('kapS',nd(I,x+cos(k*2.1+i)*1.25,.08,z+sin(k*2.1+i)*1.05,1.57,k*2.1),.55,.6,.34,pal[(k+i)%4],12);ek('kase',nd(I,x-.2,.42,z),.17,.15,.17,0xe8f4f4);ek('kase',nd(I,x+.25,.42,z+.1),.17,.15,.17,0xe8f4f4)}
  sundur(54,10.6,4,3,.2,pal[0]);k2('kutu',54,0,10.4,2.6,.95,.8,0x8a5a34,5);ek('ibrik',nd(I,53.6,.95,10.4),.7,1.1,.7,0xc8702f,7);for(let i=0;i<5;i++)ek('kase',nd(I,54.2+(i%3)*.26,.95,10.2+Math.floor(i/3)*.3),.18,.16,.18,0xe8f4f4);CRP.push([54,10.4,1.5]);
  // kuyu
  k2('sil',68.4,0,5.2,1.9,.85,1.9,SV,8);k2('sil',68.4,.8,5.2,1.5,.08,1.5,0x143a4a,10);for(const u of[-1,1])k2('sil',68.4+u,0,5.2,.14,2.6,.14,A,5);ek('sil',nd(I,67.3,2.5,5.2,0,0,-1.57),.18,2.2,.18,A,5);k2('kon',68.4,2.7,5.2,2.8,.9,2.2,0x9a5230,4);CRP.push([68.4,5.2,1.3]);
  // bahçe
  for(let i=0;i<4;i++){k2('kutu',70.5+(i%2)*3.6,0,-8.4+Math.floor(i/2)*3,3,.28,2,0x6b4a30,11);for(let k=0;k<10;k++)ek('kurS',nd(I,69.4+(i%2)*3.6+(k%5)*.55,.4,-8.9+Math.floor(i/2)*3+Math.floor(k/5)*.95),.46,.42,.46,[0x6f8f3a,0x8fa04a,0xa03a2a,0xd98a2b][i],14)}cit(72.3,-6.9,4,3.2);CRP.push([72.3,-6.9,4]);agac(66,-11.4,'yuvarlak',4,.75);agac(76.8,-1.4,tm,7,.8);
  // çamaşır, fırın, tavuklar için saman, saksılar
  ip2(49.6,18.6,57,18.6,3.3,[0xf2ead8,pal[0],0xe8dcc0,pal[1],0xf2ead8]);ip2(62.6,16,62.6,22.4,3.3,[pal[2],0xf2ead8,pal[3],0xf2ead8]);k2('kubbe',50.4,0,-7.4,3.2,2.7,3.2,0xcfa078,1);ek('kem',nd(I,52,.35,-7.4,0,PI/2),.9,.9,.2,0xff8a2a,6);k2('kutu',52.6,0,-5.6,1.6,.8,.6,A,5);for(let i=0;i<4;i++)ek('kapS',nd(I,52+i*.36,.86,-5.6,1.57),.3,.5,.14,0xc98a4a,15);CRP.push([50.4,-7.4,1.9]);
  for(let i=0;i<10;i++)sak([44,44,51,58,68,75,79,79,52,66][i],[12,-2,22.6,22.8,20.6,19.6,-6,8,-15.8,-14.8][i],.9+H(i)*.5,i);for(const[x,z]of[[52,-1.6],[67,-1.6],[50,12.8],[71,10],[60,-13]])fen(x,z);for(let i=0;i<5;i++)kup(45+H(i)*2,-8+i*.9,.6+H(i)*.5,i);
  ozelYapi(ad,gece,pal,H)}
 // her evin önü: saksı, testi, saçak, sarmaşık, halı, sıra
 for(const[x,z,w,d,e,yz,i]of MEV){hed=x<0?s2:s3;const m=yz==='g'?nd(I,x,0,z+d/2):nd(I,x+(yz==='d'?-w/2:w/2),0,z,0,yz==='d'?-PI/2:PI/2),q=(a,b)=>{const n=nd(m,a,0,b);return[n[9],n[11]]},gn=yz==='g'?w:d;{const[a,b]=q(1.35,.7);sak(a,b,.8+H(i)*.4,i)}{const[a,b]=q(-1.4,.6);kup(a,b,.8+H(i+3)*.3,i)}if(i%2){const c=pal[i%4];for(let j=0;j<7;j++)ek('kutu',nd(m,-1.35+j*.45,3.05,.75,.4),.45,.05,1.7,sakR(c),12);for(const u of[-1.5,1.5])ek('sil',nd(m,u,0,1.45),.09,2.75,.09,A,5)}else{ek('kutu',nd(m,0,3.3,.55),gn*.6,.14,1.1,A,5);for(let k=0;k<7;k++)ek('sil',nd(m,-gn*.28+k*gn*.093,3.4,1.02),.06,.75,.06,A,5);ek('kutu',nd(m,0,4.12,1.02),gn*.6,.09,.1,A,5);ek('kutu',nd(m,-gn*.12,3.2,1.12),1.1,.9,.05,pal[(i+1)%4],3)}if(i%3===0)for(let k=0;k<16;k++)ek('kurS',nd(m,-gn*.38+H(i+k)*1.3,e-.3-H(k+i+9)*2.6,.1),.55,.45,.45,k%5===4?pal[1]:k&1?Y:koyu(Y,.8),14);if(i%4===1)ek('kutu',nd(m,gn*.32,1.3,.06),1.2,2.1,.08,pal[i%3],3);if(i%3===2){ek('kutu',nd(m,gn*.3,.42,.6),1.7,.09,.5,A,5);for(const u of[-.7,.7])ek('kutu',nd(m,gn*.3+u,0,.6),.1,.44,.45,A,5)}}
 // sokakların üstüne gerilen çamaşırlar ve gölgelikler
 for(const[q,z,x0,x1]of[[-1,12.6,50.6,56.6],[-1,-11.6,66,72],[1,24,59,66],[1,-14,62,67.4]]){hed=q<0?s2:s3;ip2(q*x0,z,q*x1,z+.6,4.4,[pal[0],0xf2ead8,pal[2],pal[1]])}
 hed=s1}
/* her şehrin arka mahallesinde kendine ait bir şey */
const OZY={halep:'Sabun kuleleri',bagdat:'Sokak kitaplığı',tebriz:'Büyük tezgâh',isfahan:'Aynalı havuz',semerkant:'Yıldız merdiveni',kasgar:'Dut bahçesi'};
function ozelYapi(ad,gece,pal,H){const X=60,Z=-5.6,A=0x7d5433;CRP.push([X,Z-3,2.6]);const z=Z-3;
 if(ad==='halep')for(let q=0;q<5;q++){const x=X-3.4+q*1.7,zz=z+(q&1?.9:-.7),n=5+q%3;for(let j=0;j<n;j++)for(let k=0;k<7;k++){const a=k*.9+j*.45,r=.62*(1-j/(n+3));ek('kutu',nd(I,x+cos(a)*r,j*.3,zz+sin(a)*r,0,-a),.3,.28,.44,(j+k)&1?0x93ad5c:0x7d9a4a,12)}}
 else if(ad==='bagdat')for(let q=0;q<3;q++){const x=X-2.6+q*2.6;k2('kutu',x,0,z-.7,2.4,3.2,.2,0x6b4527,5);for(let j=0;j<4;j++){k2('kutu',x,.25+j*.75,z-.45,2.3,.07,.55,0x7a5030,5);for(let k=0;k<11;k++)ek('kutu',nd(I,x-1+k*.2,.32+j*.75,z-.45,0,0,H(k+j*9+q)>.8?.2:0),.14,.4+H(k+j)*.2,.36,[0x8a2f3a,0x2f5d8c,0x74803a,0xb98a4a,0x4a3a5a][(k+j+q)%5])}}
 else if(ad==='tebriz'){for(const u of[-1,1])k2('sil',X+u*2.6,0,z,.36,6.2,.36,A,5);for(const y of[.5,5.8])ek('sil',nd(I,X-2.9,y,z,0,0,-1.57),.32,5.8,.32,A,5);ek('kutu',nd(I,X,.7,z),4.6,2.9,.1,0xa62c2c,3);for(let k=0;k<24;k++)k2('sil',X-2.25+k*.196,3.6,z,.025,2.2,.025,0xf0e4cc);for(let k=0;k<6;k++)ek('kurS',nd(I,X-2.4+k*.9,.2,z+1.1),.42,.36,.42,pal[k%5],12);k2('kutu',X,0,z+1.6,3.6,.45,.6,A,5)}
 else if(ad==='isfahan'){k2('kutu',X,0,z,8,.55,4.4,SV,1);k2('kutu',X,.5,z,7.2,.09,3.6,0x2f9fc4,10);for(let k=0;k<5;k++)ek('kem',nd(I,X-3+k*1.5,.5,z-2),1.3,2.6,.2,SV);CRP.push([X-2.6,z,2.3],[X+2.6,z,2.3])}
 else if(ad==='semerkant'){for(let k=0;k<13;k++){const a=k/12*1.45;k2('kutu',X-3.4+sin(a)*7,0,z,.95,.4+(1-cos(a))*6,1.5,k&1?SV:0xd8b178,1)}k2('sil',X+4,0,z-.4,.2,7,.2,ALT,7);k2('kure',X+4,7,z-.4,.6,.6,.6,ALT,7);CRP.push([X+2.8,z,2.2])}
 else{for(let q=0;q<4;q++)agac(X-3.6+q*2.4,z-1+(q&1)*1.6,'yuvarlak',q+3,.55);for(let j=0;j<3;j++){k2('kutu',X,.5+j*.6,z+1.4,3.4,.06,.8,A,5);for(let k=0;k<12;k++)ek('kurS',nd(I,X-1.5+k*.27,.6+j*.6,z+1.3+(k&1)*.25),.2,.15,.13,0xf6efdc,12)}}}
const _sk2=sehirKur;sehirKur=function(ad,gece){KUT=[];hed=st;_sk2(ad,gece);hed=st;for(const[x,z]of[[-15,-16],[15,-16],[-17,22],[17,22],[-6,20],[6,-15]])KUT.push([x,z,.25,.25]);mahKabuk(ad,gece);mahDoldur(ad,gece);hed=s2;zanKur(ad);hed=st};
/* canlı ayrıntılar: ateş, duman, ustalar, tavuklar, çocuklar */
const TAV=Array.from({length:6},(_,i)=>({x:46+i,z:-10+i*.7,r:i,b:i*.4}));
function mahCiz(Z,dt=.03){if(PS)return planCiz(Z,dt);if(!GR&&geceMi()){if(P.x>20&&Math.random()<.2)alev(51.7,.6,-7.4,.35);return}if(P.x<-20){if(Math.random()<.6)alev(-78.4,1.1,2.8,.6);if(Math.random()<.08)duman(-62.5,5,-10.5,.8);if(Math.random()<.3)alev(-53,.5,17.2,.3);const v=sin(Z*5),dn=v>.96;insan(-75.3,0,1,-PI/2,{k:0x5a3a2a,ku:0x3a2a22,b:'t',bk:0x4a3a30,sak:0x2e2018,e:'cek',kol:-1.5+v*.8,dir:-.4,eg:.15,ten:1});if(dn&&Math.random()<.5&&Math.hypot(P.x+76,P.z-1)<16)kivil(-76.4,1,1,3);koylu(-67.4,-.3,-8,PI,2,{otur:1,kol:-1.1+sin(Z*6)*.1,dir:-.8,kol2:-1.1+sin(Z*6+2)*.1,dir2:-.8,k:0x9a5a3a});koylu(-60.3,0,18.7,PI,4,{kol:-1.3+sin(Z*1.8)*.5,dir:-.3,kol2:-1.3+sin(Z*1.8+.4)*.5,dir2:-.3,eg:.25,k:0x2f5d8c})}
 if(P.x>20){if(Math.random()<.2)alev(51.7,.6,-7.4,.35);if(Math.random()<.12)duman(53.6,2,10.4,.25,0xe8e0d4);for(let i=0;i<3;i++){const a=Z*1.1+i*2.1,r=3.6+sin(Z*.6+i)*.5;koylu(60.4+cos(a)*r,abs(sin(Z*9+i))*.06,14.6+sin(a)*r*.6,-a+(1.57-1.57),i+1,{s:.74,sak:0,f:Z*11+i,w:1,kol:i?-2.6:undefined})}
  for(const t of TAV){t.b-=dt;if(t.b<0){t.b=rr(.6,2.4);t.v=Math.random()<.6?1:0;t.r+=rr(-1.4,1.4);if(Math.hypot(t.x-48,t.z+8)>5)t.r=Math.atan2(48-t.x,-8-t.z)}if(Math.hypot(P.x-t.x,P.z-t.z)<2){t.r=Math.atan2(t.x-P.x,t.z-P.z);t.v=3}if(t.v){t.x+=sin(t.r)*t.v*dt;t.z+=cos(t.r)*t.v*dt;const o={x:t.x,z:t.z};kutCarp(o,.3);t.x=o.x;t.z=o.z}if(YENI){hayM('t',t.x,0,t.z,t.r,Z*(t.v>1?16:9),t.v?.5:0,[0xf0e6d4,0xa8623a,0x5a4a44][TAV.indexOf(t)%3],1.15,.45);continue}const y=t.v?0:Math.max(0,sin(Z*5+t.r*3))*.5,m=nd(I,t.x,.2,t.z,y*.5,t.r);ek('kure',m,.26,.26,.4,[0xf0e6d4,0xa8623a,0x3a3432][TAV.indexOf(t)%3],17);ek('kure',nd(m,0,.18-y*.2,.2+y*.05),.14,.15,.14,[0xf0e6d4,0xa8623a,0x3a3432][TAV.indexOf(t)%3],17);ek('siv',nd(m,0,.17-y*.2,.27+y*.05,1.57),.05,.08,.05,0xd98a2b);ek('kutu',nd(m,0,.26-y*.2,.2),.02,.07,.09,0xc02a2a);ek('siv',nd(m,0,.1,-.2,-.8),.14,.22,.06,0x5a4a3a,17)}}}
