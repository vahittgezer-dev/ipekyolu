/* Büyük haritanın yeni görünüşü: sık şehirler, ekili araziler, köy kurulacak yerler, koru ve çamlık.
   Dağ artık arazinin kendisi (harital.js), kaya ve kar gölgelendiricide (motor.js). */
/* köy arazileri düzlenir */
for(const k of KOYA){const y0=kl(hr(k.x,k.z),.45,1.6);for(let j=Math.floor(k.z-5+129.5);j<=k.z+5+129.5;j++)for(let i=Math.floor(k.x-5+209.5);i<=k.x+5+209.5;i++){if(i<0||j<0||i>419||j>259)continue;const d=Math.hypot(i-209.5-k.x,j-129.5-k.z),n=j*420+i;if(HY.dR[n]<4||HY.dY[n]<1)continue;HY.H[n]=lp(HY.H[n],y0,1-ys(2.2,4.6,d))}}
gl.activeTexture(gl.TEXTURE14);gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,420,260,gl.RED,gl.FLOAT,HY.H);gl.activeTexture(gl.TEXTURE0);
/* ekili pay: kim nerede oturuyorsa çevresi tarla */
const HTRL=(()=>{const o=new Uint8Array(IW*IH),L=[...Object.values(HY.S).map(q=>[q[0],q[1],6.4,13,.9]),...YERL.filter(q=>q.t==='kasaba').map(q=>[q.x,q.z,1.7,5.4,.8]),...YERL.filter(q=>q.t==='koy').map(q=>[q.x,q.z,1.2,4.4,.8])];
 for(const[X,Z,a,b,k]of L)for(let j=Math.max(0,Math.floor(Z-b+IZ0));j<Math.min(IH,Z+b+IZ0);j++)for(let i=Math.max(0,Math.floor(X-b+IX0));i<Math.min(IW,X+b+IX0);i++){const x=i-IX0,z=j-IZ0,d=Math.hypot(x-X,z-Z),n=j*IW+i,g=(htG(x*.16,z*.16,3)-.5)*.5;if(d<a||HY.H[n]>2.3||HY.H[n]<.12)continue;const v=k*(1-ys(b*.5,b,d+g*8))*(HY.col[n]>.6&&HY.dR[n]>9?.62:1)*kl((HY.dY[n]-1.2)/1.2);o[n]=Math.max(o[n],v*255)}return o})();
for(let i=0;i<HTRL.length;i++)IZB[i*2+1]=HTRL[i];
const htTar=(x,z)=>HTRL[kl(Math.round(z+IZ0),0,IH-1)*IW+kl(Math.round(x+IX0),0,IW-1)]/255;
/* ---------- ev, sur, şehir ---------- */
const HPLT={halep:{d:[0xb39a72,0xa48a62,0xc0aa84],c:[0x8f7350,0x7d6142,0xa0613c],t:.24,k:0xa88f68},bagdat:{d:[0xb8976a,0xa9875a,0xc4a67a],c:[0x9c7a50,0x8f6e48],t:.06,k:0xb8925f},tebriz:{d:[0xb98a66,0xa87552,0xcaa47e],c:[0x8f4630,0x7f3c2a,0x9c5538],t:.92,k:0xb07a56},isfahan:{d:[0xc4a374,0xb39163,0xd0b48a],c:[0xa88454,0x997447],t:.2,k:0xc29b66},semerkant:{d:[0xbe9f72,0xad8c5f,0xcbb189],c:[0x9b7a50,0x3f6f8c],t:.3,k:0xb9935f},kasgar:{d:[0xb48f5e,0xa37d4e,0xc29f70],c:[0x86503a,0x6f5a44],t:.55,k:0xa98252}};
function hEv(x,z,r,w,e,d,P,i,y=yk(x,z)){const m=nd(I,x,y-.12,z,0,r),b=e+.12;ek('evk',m,w,b,d,P.d[i%P.d.length],1);if(h(i*7+3)<P.t)ek('evc',nd(m,0,b-.01,0),w*1.14,.32*d+.06,d*1.18,P.c[i%P.c.length],1);else{ek('evk',nd(m,0,b,0),w*.86,.02,d*.86,P.c[i%P.c.length],1);if(h(i+11)<.28)ek('evk',nd(m,w*.18,b,-d*.12),w*.5,.2,d*.5,P.d[(i+1)%P.d.length],1)}if(h(i+5)<.55)ek('evk',nd(m,w*.12,0,d*.5),w*.2,b*.62,.02,0x3a281c,1)}
function hSur(cx,cz,R,P,n,yuk,kp){/* köşeli sur: kapı güneyde */const k=[];for(let i=0;i<n;i++){const a=(i+.5)/n*2*PI,r=R*(1+(i===0||i===n-1?0:(h(i+cx)-.5)*.14));k.push([cx+sin(a)*r,cz+cos(a)*r])}
 for(let i=0;i<n;i++){const[a,b]=k[i],[c,d]=k[(i+1)%n],u=Math.hypot(c-a,d-b),r=Math.atan2(c-a,d-b),y=Math.min(yk(a,b),yk(c,d))-.3;const kapi=i===n-1&&kp;
  if(!kapi){ek('evk',nd(I,(a+c)/2,y,(b+d)/2,0,r),.24,yuk+.3,u,P.k,1);const s=Math.max(2,Math.round(u/.34));for(let j=0;j<s;j++){const t=(j+.5)/s;ek('evk',nd(I,lp(a,c,t),y+yuk+.3,lp(b,d,t),0,r),.24,.1,.17,P.k,1)}}
  else{for(const q of[-1,1]){const t=.5+q*.16*3/u;ek('evk',nd(I,lp(a,c,t),y,lp(b,d,t),0,r),.62,yuk*1.62+.3,.52,P.k,1);ek('evk',nd(I,lp(a,c,t),y+yuk*1.62+.3,lp(b,d,t),0,r),.7,.08,.6,P.d[2],1);const t2=q<0?(t-.26/u)/2:1-(1-t-.26/u)/2,l=(q<0?t:1-t)*u-.2;if(l>0)ek('evk',nd(I,lp(a,c,t2),y,lp(b,d,t2),0,r),.24,yuk+.3,l,P.k,1)}ek('evk',nd(I,(a+c)/2,y+yuk*.95,(b+d)/2,0,r),.4,yuk*.5+.2,.9,P.k,1);ek('evk',nd(I,(a+c)/2,y,(b+d)/2,0,r),.2,yuk+.2,.6,0x2a1c14,1)}
  const y2=yk(a,b)-.3;ek('sil',nd(I,a,y2,b),.56,yuk*1.3+.3,.56,P.k,1);ek('sil',nd(I,a,y2+yuk*1.3+.3,b),.66,.12,.66,P.d[2],1)}}
/* çatılar şehrin rengine çalar, taşı topraktan açık durur */
for(const s in HPLT){const P=HPLT[s];P.c=P.c.map((c,i)=>kar2(c,KR[s].c,i?.30:.55));P.k=kar2(P.k,0xf4e8cc,.38);P.t=Math.max(P.t,.45)}
/* bağlı olduğu şehrin sancağı */
function hSancak(x,z,s,b=1){const y=yk(x,z);ek('sil',nd(I,x,y-.1,z),.09*b,2.6*b,.09*b,0x5a3a22);ek('evk',nd(I,x+.52*b,y+1.6*b,z),.95*b,.72*b,.05,KR[s].c,12)}
function hSehir(s){const q=SEH[s],P=HPLT[s],X=q.x,Z=q.z,R=5.5,y=yk(X,Z);
 BZ=nd(I,X,y,Z-.2,0,0,0,.115);{const e=ek;/* uzak görünüşte taş koyulur, kapı ve kubbe seçilir */ek=(a,b,c,d,f,g,h2)=>e(a,b,c,d,f,koyu(g,s==='halep'?.74:.88),h2);try{simge(s,false)}finally{ek=e}}BZ=I;
 const dik=s==='halep'?[0,-2.5,4.1]:[0,-1.9,2.7];
 let n=0;const DL=[];const kon=(x,z,w,d)=>{if(DL.some(o=>Math.hypot(o[0]-x,o[1]-z)<o[2]+(w+d)*.27))return 0;DL.push([x,z,(w+d)*.27]);return 1};
 for(let k=0;k<900&&n<150;k++){const a=k*2.39996,r=.9+Math.sqrt(k/900)*4.25,x=sin(a)*r,z=cos(a)*r,w=.5+h(k+7)*.38,d=.44+h(k+17)*.26;if(abs(x)<.38&&z>0||abs(z-.6)<.26||Math.hypot((x-dik[0])/1.25,z-dik[1])<dik[2]/1.25&&z<dik[1]+dik[2]*.62||!kon(x,z,w,d))continue;hEv(X+x,Z+z,Math.round(h(k)*4)*1.5708+(h(k+4)-.5)*.3+a*.0,w,.34+h(k+3)*.42*(1.25-r*.12),d,P,k);n++}
 /* mahalle camileri ve kuleler */
 for(let i=0;i<4;i++){const a=.9+i*1.45+(i>1?.9:0),x=X+sin(a)*3.7,z=Z+cos(a)*3.7,Y=yk(x,z);BZ=I;const c={halep:0xb8a888,bagdat:0x3f8f7a,tebriz:0x3a6f9c,isfahan:0x3f9aa0,semerkant:0x3a7fae,kasgar:0x4f8a68}[s];ek('evk',nd(I,x,Y,z),.95,.62,.95,P.d[2],1);ek('kubbe',nd(I,x,Y+.6,z),.42,.46,.42,c,7);ek('sil',nd(I,x+.62,Y,z+.3),.16,1.65,.16,P.d[2],1);ek('siv',nd(I,x+.62,Y+1.65,z+.3),.22,.3,.22,c,1)}
 hSur(X,Z,R,P,13,.62,1);
 /* sur dışı: yol boyunca evler, bahçeler, çadırlar */
 let m=0;for(let k=0;k<420&&m<46;k++){const a=k*2.39996+1,r=6.5+(k%23)*.21+h(k)*1.2,x=X+sin(a)*r,z=Z+cos(a)*r,Y=yk(x,z);if(Y<.2||Y>2||izO(x,z)>.09||HY.dY[Math.round(z+129.5)*420+Math.round(x+209.5)]<1.5||HY.dR[Math.round(z+129.5)*420+Math.round(x+209.5)]<3.2||abs(x-X)<1&&z>Z&&r<8||!kon(x-X,z-Z,.8,.8))continue;m++;if(h(k+2)<.22)ek('agk',nd(I,x,Y-.05,z,0,k),.9,.9,.9,0x4c6330,58);else hEv(x,z,h(k)*6,.55+h(k+7)*.3,.32+h(k+3)*.2,.5,P,k+300)}
 /* kapı önünde konaklayan kervanlar */
 for(let i=0;i<4;i++){const x=X+(i&1?1:-1)*(1.7+h(i+q.x)*1.4),z=Z+7+(i>>1)*1.3,Y=yk(x,z);if(Y<.2)continue;ek('siv',nd(I,x,Y-.05,z,0,i),.95,.62,.95,[0x9c3a36,0xc9b48c,0x37687c,0xb98a3e][i],12)}}
/* küçük yerleşim: n ev, ortada kuyu */
function hKoy(x0,z0,n,P,s,R){const D=[];let c=0;for(let k=0;k<200&&c<n;k++){const a=k*2.39996+s,r=.75+Math.sqrt(k/60)*R*.62,x=x0+sin(a)*r,z=z0+cos(a)*r*.85;if(r>R||D.some(q=>Math.hypot(q[0]-x,q[1]-z)<.86)||izO(x,z)>.35||yk(x,z)<.15)continue;D.push([x,z]);hEv(x,z,Math.atan2(x0-x,z0-z)+(h(k)-.5)*.5,.55+h(k+s)*.25,.32+h(k+3)*.18,.46,P,k+Math.round(s));c++}const y=yk(x0,z0);ek('sil',nd(I,x0,y-.1,z0),.4,.32,.4,0xb7a07c,1);ek('sil',nd(I,x0,y+.2,z0),.28,.03,.28,0x1c3a44,1)}
const KYP={d:[0xc2a780,0xb09168,0xcdb692],c:[0x8c5a38,0xa07a48,0x7c4c30],t:.75,k:0xb79a70},KYPC={d:[0xb8976a,0xa9875a,0xc4a67a],c:[0x94734a,0x86653f],t:.1,k:0xb08c5c};
const hPal=(x,z)=>HY.oku(HY.col,x,z)>.45?KYPC:KYP;
function hKasaba(q){const s=h(q.x)*90,P=hPal(q.x,q.z);hKoy(q.x,q.z,20,P,s,2.9);const x=q.x-.9,z=q.z-.9,y=yk(x,z);ek('evk',nd(I,x,y,z),.62,.6,.62,P.d[2],1);ek('kubbe',nd(I,x,y+.58,z),.29,.32,.29,0x4a8a86,7);ek('sil',nd(I,x+.42,y,z+.1),.13,1.15,.13,P.d[2],1);ek('siv',nd(I,x+.42,y+1.15,z+.1),.18,.24,.18,0x4a8a86,1)}
/* köy kurulacak arazi: çit köşeleri, tabelası, küçük bir otağ yeri */
function hArazi(k){const r=h(k.x)*1.2-.6,m=(a,b)=>[k.x+a*cos(r)+b*sin(r),k.z-a*sin(r)+b*cos(r)],W=1.75,D=1.4;const L=[[-W,-D],[W,-D],[W,D],[-W,D]];L.forEach(([a,b],i)=>{const[c,d]=L[(i+1)%4],n=5;for(let j=0;j<n;j++){if(i===2&&j===2)continue;const t=j/n,[x,z]=m(lp(a,c,t),lp(b,d,t)),[x2,z2]=m(lp(a,c,t+1/n),lp(b,d,t+1/n)),y=yk(x,z);ek('evk',nd(I,x,y-.1,z,0,r),.09,.42,.09,0x6a4a2c,1);ek('evk',nd(I,(x+x2)/2,(y+yk(x2,z2))/2+.17,(z+z2)/2,0,Math.atan2(x2-x,z2-z)),.035,.05,Math.hypot(x2-x,z2-z),0x8a6640,1)}});
 const[x,z]=m(0,D+.02),y=yk(x,z);ek('evk',nd(I,x+.38,y-.1,z),.08,.98,.08,0x5c3f26,1);ek('evk',nd(I,x+.38,y+.55,z+.05,0,r),.62,.32,.05,0xd8bd8c,1);ek('evk',nd(I,x+.38,y+.67,z+.08,0,r),.36,.05,.02,0x8a2a24,1);
 for(let i=0;i<5;i++){const a=i*1.257,y2=yk(k.x,k.z);ek('evk',nd(I,k.x+sin(a)*.26,y2-.03,k.z+cos(a)*.26,0,a),.13,.12,.1,0xa89a86,1)}}
/* ---------- ağaçlar ---------- */
function hAgaclar(){let n=0;const A=[HX,HZ],yol=(x,z)=>izO(x,z)>.07;
 for(let j=0;j<172;j++)for(let i=0;i<262;i++){const s=i*31+j*517,x=-196+i*1.5+(h(s)-.5)*1.1,z=-128+j*1.5+(h(s+5)-.5)*1.1;if(abs(x)>192||abs(z)>125)continue;const y=hr(x,z);if(y<.2||y>5.6)continue;const o=htOrm(x,z),g=htYes(x,z),q=h(s+11),dg=y>2.1;
  if(dg){/* dağ eteği çamı: kuzeyde sık, kurakta yok */if(q>(g-.18)*(z<-20?.85:.5)*(y>4.2?.35:1))continue}else if(o>.5){if(q>.86)continue}else if(q>(g>.5?.075:.03))continue;
  if(yol(x,z)||!htBos(x,z,-.6)||htTar(x,z)>.35&&q>.02||KOYA.some(k=>abs(k.x-x)<3&&abs(k.z-z)<2.7))continue;const k=.86+h(s+2)*.5,r=h(s+3)*6,sik=dg||o>.5;n++;
  const cam=dg||htKar(x,z)||z<-22&&h(Math.floor(x/11)*3+Math.floor(z/11)*7)>.45;
  if(cam)ek('orm1',nd(I,x,y-.08,z,0,r),1.5*k,1.25*k,1.5*k,htKar(x,z)&&h(s)>.4?0x6f8578:[0x34502f,0x2c4629,0x3e5a34][s%3],58);
  else if(sik)ek('orm2',nd(I,x,y-.05,z,0,r),1.55*k,1.15*k,1.55*k,[0x4a6430,0x3f5829,0x566d36,0x6b7038][s%4],58);
  else if(g>.32)for(let u=0;u<1+(s%3);u++)ek('agk',nd(I,x+h(s+u)*1.2-.6,y-.05,z+h(s+u+9)*1.2-.6,0,r+u),.85*k,.95*k,.85*k,[0x566b32,0x4a602c,0x7a7638][(s+u)%3],58);
  else if(y<.5||q<.012)htAgac(x,z,'palm',s,.62);
  else kayaH(x,z,.12+h(s+8)*.16,s,0x9c8466)}
 return n}
/* bozkır kayaları: sivri, köşeli */
function hKaya(){for(let i=0;i<900;i++){const x=(h(i+401)-.5)*330,z=(h(i+907)-.5)*200,y=hr(x,z);if(y<1.5||y>4||izO(x,z)>.05||!htBos(x,z,0))continue;const r=.3+h(i+3)*.5;ek('kure',nd(I,x,y-.1,z,h(i),h(i+5)*6),r*1.6,r*1.2,r*1.2,[0x8c7a66,0x7d6c5a,0x9a866c][i%3],1)}}
haritaKur=function(){CRP=[];BZ=I;
 for(const s in SEH)hSehir(s);
 for(const q of YERL){const y=yk(q.x,q.z),m=nd(I,q.x,y,q.z,0,h(q.x)*2-1,0,.22);
  alanBag();if(q.sh&&(q.t==='koy'||q.t==='kasaba'))hSancak(q.x+1.1,q.z-1.3,q.sh,q.t==='koy'?.8:1.05);
  if(q.t==='kasaba')hKasaba(q);
  else if(q.t==='koy')hKoy(q.x,q.z,11,hPal(q.x,q.z),h(q.x)*70,2.2);
  else if(q.t==='han'){const P=hPal(q.x,q.z);hSur(q.x,q.z,1.15,P,4,.5,0);for(let i=0;i<4;i++){const a=i*1.571;hEv(q.x+sin(a)*.78,q.z+cos(a)*.78,a,.9,.42,.36,P,i+7)}}
  else if(q.t==='harabe'){for(let i=0;i<8;i++){const a=i/8*2*PI;ek('sil',nd(m,cos(a)*4,-.5,sin(a)*4),.9,1.4+h(i+q.x)*4.4,.9,0xc4b08c,1)}ek('evk',nd(m,0,-.5,0),4,.9,4,0xb8a27c,1)}
  else if(q.t==='vaha'){ek('sil',nd(m,0,-.1,0),9,.3,7,0x2b6f80,10);for(let i=0;i<9;i++)htAgac(q.x+cos(i*.7)*(1.35+h(i)*.6),q.z+sin(i*.7)*(1.1+h(i+4)*.5),'palm',i,.62)}
  else if(q.t==='oba')for(let i=0;i<5;i++)yurt(nd(m,[-4,4,0,7,-1][i],0,[0,-1,5,6,-6][i],0,h(i)*3),[0x9c3a36,0x37687c][i&1]);
  else if(q.t==='dergah'){BZ=m;k2('kutu',0,-.5,0,8,4.5,7,0xd9cbb0);kubbe(0,4,0,3,1.1,0x4f8a72);minare(5.4,2,9,0xd9cbb0,1.2,0x4f8a72);BZ=I}}
 for(const k of HY.K)klYerCiz(k);for(const k of HY.kop)kopCiz(k);
 /* kendi köyün: nüfusu arttıkça haritada da büyür */{const p=G.yr.find(p=>p.id==='koyum');if(p){hKoy(p.x,p.z-.9,kl(4+Math.round((p.nuf||0)/5)+(p.ev?.length||0),4,26),KYP,h(p.x)*50,1.7+kl((p.nuf||0)/90)*1.3);if(G.kyn?.s)hSancak(p.x+1.3,p.z-1.8,G.kyn.s,1.15);if(p.sur)hSur(p.x,p.z-.6,2.7+kl((p.nuf||0)/90)*1.2,KYP,10,.36,1)}}
 HT.n=hAgaclar();hKaya()};
/* köy arazisine dokununca ne olduğu yazar */
const ARZY={su:'Su kıyısında, toprağı bereketli',ova:'Düz ve ekilir',orman:'Odunu bol',gecit:'Dağ dibinde, korunaklı',issiz:'Sessiz, geniş',sehir:'Şehre yakın'};
const aryKart=k=>{const c=HY.K.find(q=>q.id===k.s),u=c?0:Math.hypot(SEH[k.s].x-k.x,SEH[k.s].z-k.z);return kart('Köy arazisi',`${c?c.ad:SEH[k.s].ad} yanında. ${ARZY[arazi(k.x,k.z)]||ARZY.ova}.`,[['Tamam']])};
{const _e=etkKur;etkKur=function(){_e();if(mod!=='harita')return;if(G.kyn)return;/* köyü olan için boş araziler çizilmez */for(const k of KOYA){if(G.yr.some(p=>Math.hypot(p.x-k.x,p.z-k.z)<4))continue;const b=document.createElement('button');b.className='et yer ary';b.innerHTML='<svg viewBox="0 0 24 24"><path d="M3 20 12 5l9 15M12 5V2M9.5 20 12 15l2.5 5"/></svg>';b.setAttribute('aria-label','Köy arazisi');b.onclick=()=>{if(!kilit&&!kartC){ses('tik');aryKart(k)}};$('etk').append(b);ETK.push({x:()=>k.x,z:()=>k.z+1.4,y:()=>hr(k.x,k.z)+.1,yk:1,b})}}}
