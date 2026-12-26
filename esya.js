/* Zanaat yerleri, tezgâhlar, ağaçlar ve sokak eşyası: ortak bina takımından. Çarpışma daireleri eski yerlerinde durur */
/* göz yormayan kumaş renkleri */
const SKR={},sakR=c=>{if(c===undefined)return c;const v=SKR[c];if(v!==undefined)return v;const u=c&0x7f000000,x=c&0xffffff,l=((x>>16)*.3+(x>>8&255)*.59+(x&255)*.11)|0;return SKR[c]=u+koyu(kar2(kar2(x,l<<16|l<<8|l,.12),0xb08a5a,.08),l>200?1.03:1.06)};
for(const s in PALS)PALS[s]=PALS[s].map(q=>Array.isArray(q)?q.map(c=>typeof c==='number'?sakR(c):c):q);
const fenDik=(x,z,r=0)=>tak('fen',nd(I,x,0,z,0,r));
PRC.sund=(x,z,w,d,r,c)=>tak('sun',nd(I,x,0,z,0,r),sakR(c),w/4,1,d/3);
PRC.tez=(k,i,pal)=>{const[x,z]=NOK[k],c=[0x8f2f36,0x2f6a70,0xa8783a,0x5c4468][i],ry=Math.atan2(-x,-z*.4),m=nd(I,x,0,z,0,ry);tak('tez',m,c);const ms=Object.keys(MAL).filter(q=>MAL[q].e===k);
 for(let j=0;j<9;j++){if(j>2&&j<6)continue;tane(nd(m,-1.75+j*.44,.96,.6+(j&1)*.36),ms[j%ms.length],.42)}for(let j=0;j<6;j++)tane(nd(m,-1.9+j*.76,1.5,-1.4),ms[j%ms.length],.52);
 tak('yuk',nd(m,3.35,0,-.2,0,i));tak('kup',nd(m,-3.5,0,-1.1,0,i*2));ek('kutu',nd(m,0,.015,2.5),3.2,.03,1.7,pal[i],54);CRP.push([x,z,3])};
PRC.demir=pal=>{tak('demir',nd(I,-77,0,1.6,0,PI/2));CRP.push([-78.1,2.9,1.35],[-76.25,.85,.6],[-76.1,-.4,.5],[-78.9,-.1,.9])};
PRC.marangoz=pal=>{tak('marangoz',nd(I,-51,0,-7.4,0,-.2));CRP.push([-51,-7.6,1.6],[-54.2,-6.4,1.2],[-48.2,-6.2,.7])};
PRC.firin=()=>{tak('firin',nd(I,50.4,0,-7.4,0,PI/2),0xffffff,-1);CRP.push([50.4,-7.4,2],[51.8,-5.7,.8])};
PRC.comlek=()=>{tak('comlek',nd(I,-62.5,0,-11.4));tak('rafli',nd(I,-59,0,-11.9),0xffffff,.8,.9,1);tak('kup',nd(I,-65.2,0,-11.2,0,1),0xffffff,1.2,1.2,1.2);CRP.push([-62.5,-11.4,1.8],[-59.8,-11.9,.7],[-58.2,-11.9,.7])};
PRC.cam=pal=>{tak('cam',nd(I,-53,0,18.4,0,PI),sakR(pal[3]),-1);CRP.push([-53,18.4,1.3],[-50.6,18.8,1])};
PRC.cay=pal=>{tak('cay',nd(I,54,0,10.6,0,.2),pal[0]);tak('sedir',nd(I,51.4,0,12.4,0,1.2));tak('sedir',nd(I,56.9,0,12,0,-1.1));CRP.push([54,10.4,1.6],[51.4,12.4,.8],[56.9,12,.8])};
PRC.boya=()=>{const C=[0x7e2a30,0x2c4a78,0xa8802c,0x35603f,0x563662,0xa0512c,0x2c6a70,0x332630];for(let i=0;i<8;i++){const x=-66.9+(i%4)*2.6,z=15.2+Math.floor(i/4)*2.7;tak('boya',nd(I,x,0,z,0,i),C[i]);CRP.push([x,z,1.2])}tak('ipbez',nd(I,-63,0,20.6));tak('ipbez',nd(I,-63,0,22.4,0,PI),0xffffff,1,1.1)};
PRC.kantar=()=>{tak('kantar',nd(I,-60,0,4));CRP.push([-60,4,1.9])};
PRC.cesme=()=>{tak('cesme',nd(I,0,0,0));CRP.push([0,0,3.4])};
PRC.kuyu=()=>{tak('kuyu',nd(I,68.4,0,5.2));CRP.push([68.4,5.2,1.3])};
PRC.agacb=(pal,Y)=>{tak('cinar',nd(I,60,0,3.4));k2('sil',60,0,3.4,4.4,.5,4.4,SV,8);k2('sil',60,.5,3.4,4.5,.08,4.5,0x7a5a3c,5);CRP.push([60,3.4,2.4]);for(let i=0;i<3;i++){const a=.6+i*2.1,x=60+cos(a)*5.4,z=3.4+sin(a)*5.4;ek('kutu',nd(I,x,.02,z,0,i*.5),2.6,.03,2.2,pal[i],54);tak('sedir',nd(I,x+cos(a)*.9,0,z+sin(a)*.9,0,-a-PI/2),0xffffff,.9)}};
dokKul=function(ad){const[x,z]=DOKY,A=0x5f4029,p=PALS[ad][0],m=nd(I,x,0,z,0,PI/2);tak('dokuma',m,p[1]);for(const q of[-.9,.9]){ek('kutu',nd(m,q,0,-.6),.12,1.9,.12,A,5);ek('kutu',nd(m,q,0,.7),.12,.9,.12,A,5);ek('kutu',nd(m,q,.85,.05),.12,.1,1.5,A,5)}ek('sil',nd(m,-.9,.9,.7,0,0,-1.57),.12,1.8,.12,0x7a5636,5);ek('sil',nd(m,-.9,1.8,-.6,0,0,-1.57),.1,1.8,.1,0x7a5636,5);ek('kutu',nd(m,0,.95,.35),1.6,.03,.7,p[0],54);for(let i=0;i<14;i++)ek('kutu',nd(m,-.75+i*.115,1.02,-.3,-.75),.015,.015,1,0xd8ccb0);for(let i=0;i<4;i++)ek('sil',nd(m,-2.2+i*.36,.05,-1.0,0,i),.28,1.1+(i&1)*.2,.28,p[i],12);tak('yuk',nd(m,2.2,0,.9,0,2));CRP.push([x,z,1.9])};
tasDuk=function(ad){const[x,z]=TASY,p=PALS[ad][0],m=nd(I,x,0,z);tak('tas',m,p[2]);ek('kutu',nd(m,.2,0,-.2),1.1,.6,.7,0x5f4029,5);tsLev(nd(m,.2,1.1,-.1,-.2),{c:0xe0d8c8,cz:TDES.kus.c},.8);for(let i=0;i<14;i++)ek('kap',nd(m,(h(i)-.5)*4.4,-.02,1+h(i+5)*1.1,h(i)*3),.14,.1,.12,i&1?0xcfc6b4:0xb09068,8);CRP.push([x,z-.3,1.7]);const[a,b]=DIKY;ek('kutu',nd(I,a,0,b,0,.35),1.5,.3,1,SV,8);ek('kutu',nd(I,a,.3,b,0,.35),1.15,.25,.75,SV,8);CRP.push([a,b,.75])};
