/* Şehirden çıkış: mal elden deveye konur, ip atılıp çekilerek bağlanır, deve arkadan kalkar, yularından çekilip kapıdan çıkılır.
   Giriş gibi KG kullanır, dokununca geçer. İlk iki sefer uzun, sonra kısa (G.kg8: {c:çıkış,g:giriş} sayısı). */
const CK={x:.1,z:21.6,px:1.42,pz:.32};
const kgTam=k=>{const o=G.kg8??={c:0,g:0};return(o[k]=(o[k]||0)+1)<=2};
/* ---------- elle taşıma: ortak ---------- */
const ykSol=(p,ry,q)=>[p[0]+cos(ry)*q,p[1],p[2]-sin(ry)*q],ykOn=(P0,ry,f,y)=>[P0[0]+sin(ry)*f,y,P0[1]+cos(ry)*f];
/* devenin sırtındaki yer: önce iki yan, sonra tepe. h: hayvanın matrisi */
const ykYer=(h,i)=>{const q=i&1?1:-1,m=i<2?nd(h,q*.72,1.45,-.08):nd(h,q*.33,2.5,-.1);return[m[9],m[10],m[11]]};
const ipD=(a,b,r=.05,c=0xe8cf96)=>{const x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],L=Math.hypot(x,y,z);if(L>.01)ek('sil',nd(I,a[0],a[1],a[2],Math.atan2(Math.hypot(x,z),y),Math.atan2(x,z)),r,L,r,c,12)};
/* bükülen ip: iki uç arasında sarkar */
const ipS=(a,b,sar,n=6,r=.045,c)=>{let o=a;for(let i=1;i<=n;i++){const u=i/n,p=[lp(a[0],b[0],u),lp(a[1],b[1],u)-sar*4*u*(1-u),lp(a[2],b[2],u)];ipD(o,p,r,c);o=p}};
/* yükün üstünden geçen bağ. u: ne kadarı atıldı, uc: çekilen ucun dünyadaki yeri (yoksa öbür yana bağlı) */
function ipYuk(h,n,u,uc){const L=n>2?[[-1.03,1.25],[-1.04,1.7],[-.66,2.4],[-.34,2.74],[.34,2.74],[.66,2.4],[1.04,1.7],[1.03,1.25]]:[[-1.03,1.25],[-1,1.68],[-.5,2.08],[-.2,2.2],[.2,2.2],[.5,2.08],[n>1?1:.62,1.68],[n>1?1.03:.6,1.25]];for(const zz of uc?[.34]:[-.3,.34]){const p=L.map(([x,y])=>{const m=nd(h,x,y,zz-.06);return[m[9],m[10],m[11]]});if(uc)p.splice(6,2,uc);const N=p.length-1;for(let i=0;i<N;i++){const v=kl(u*N-i);if(v>0)ipD(p[i],el3(p[i],p[i+1],v),.075)}}}
/* ---------- çıkış ---------- */
function cikBas(){const L=Math.max(0,G.hay.findIndex(q=>devMi(q))),ml=Object.entries(G.mal).flatMap(([m,v])=>Array(Math.max(0,Math.floor(v.n))).fill(m)),b=G.hay.slice(0,L).reduce((a,q)=>a+HAYV[q.t].k,0),
 al=G.hay[L]?.t==='deve'?ml.slice(b,b+8).filter((_,j)=>j%2===0).slice(0,4):ml.slice(0,3),n=al.length;
 return new Promise(r=>{const tam=n&&kgTam('c'),ilk=tam?.5:.2,ara=tam?.72:.36,bag=n?tam?1.05:.45:0,ba=ilk+n*ara,kalk=n?ba+bag:.35,yur=kalk+.62;KG={cik:1,t:0,b:0,L,al,yk:0,ilk,ara,bag,ba,kalk,yur,son:yur+1.4,r};kilit++;balSil();KN=null;HMLL=[];P.w=0;P.az=0;P.x=CK.x+CK.px;P.z=CK.z+CK.pz;P.ry=-PI/2;KAM.zip=1;hud();$('ust').style.opacity=0;ses('cansiz');setTimeout(cikDur,9500)})}
/* perde inerken yürüyüş sürsün diye sahne burada bitmez, cikBit bitirir */
function cikDur(){const r=KG?.cik&&KG.r;if(r){KG.r=0;r()}}
function cikBit(){if(!KG?.cik)return;KG=null;kilit--;P.w=0;$('ust').style.opacity=''}
const cikYol=()=>{const u=Math.max(0,KG.t-KG.yur);return u<.5?u*u*4.4:1.1+(u-.5)*4.4};
/* yerdeki yığın: i. malın yeri */
const cikYer=i=>{const y=KG.al.length-1-i;return[CK.x+CK.px+.28+(y&1)*.62,.02+Math.floor(y/2)*.42,CK.z+1.55+(y&1)*.12]};
/* şu an elde olan yük: i, f (0..1). f<.28 eğil tut, .5 kaldır, .62 dön, .85 deveye koy */
const cikIs=()=>{const k=KG,u=(k.t-k.ilk)/k.ara,i=Math.floor(u);return u<0||i>=k.al.length?null:[i,u-i]};
function cikAdim(dt){const k=KG;k.t+=dt;const t=k.t,s=cikYol(),n=k.al.length;
 while(k.yk<n&&t>k.ilk+(k.yk+.86)*k.ara){k.yk++;k.vur=t;ses('vur');tz(CK.x+.4,.3,CK.z,4,.6)}
 if(n){const c=(t-k.ba)/k.bag;if(c>.3&&!k.i0){k.i0=1;ses('tik')}if(c>.52&&!k.i1){k.i1=1;k.vur=t;ses('vur')}if(c>.78&&!k.i2){k.i2=1;k.vur=t;ses('vur');tz(CK.x,.1,CK.z,3,.6)}}
 if(!k.kt&&t>k.kalk){k.kt=1;tz(CK.x,.1,CK.z-.8,9,1.1);ses('cansiz')}
 const q=cikIs(),X=CK.x+CK.px,W=CK.z+CK.pz;let ry=-PI/2,x=X,z=W;if(q){const[i,f]=q,y=cikYer(i),a=Math.atan2(y[0]-X,y[2]-W),d=i?ys(-.1,.14,f):1,g=d*(1-ys(.42,.66,f));ry=lp(-PI/2,a,g);x=lp(X-.1,X+.1,g);z=lp(W-.1,W+.42,g)}else if(t<k.ilk&&n){const y=cikYer(0);ry=Math.atan2(y[0]-X,y[2]-W);x=X+.1;z=W+.42}
 const g=ys(k.kalk+.15,k.yur,t);P.ry=lp(ry,0,g);P.x=lp(x,CK.x+1.02,g);P.z=lp(z,CK.z+1.75,g)+s;P.w=t>k.kalk+.2?.8:0;P.f+=dt*9*P.w;if(s>.2&&Math.random()<.5)tz(rr(-1.2,1.2),.1,CK.z+s-rr(0,3),1,.8);if(t>k.son)cikDur()}
/* i. hayvan: y çöküşten kalkışı verir; p gövdenin eğimi: deve önce arkasını kaldırır */
function cikHay(i){const k=KG,j=i===k.L?0:i<k.L?i+1:i;if(j>4)return null;const t=k.t-j*.12,kk=t>k.kalk,s=Math.max(0,cikYol()-j*.25),e=Math.max(0,1-(k.t-(k.vur??-9))*5),u=(t-k.kalk)/.55;return{x:lp(CK.x,.35,kl(s/6))+(j&1?.25:0),y:kk?-1.0*(1-ys(0,1,u)):-(j?0:.08*e),p:kk?.26*sin(PI*kl(u))*(u<.62?1:.4):0,z:CK.z-j*3.1+s,r:sin(j*2)*.06*(1-kl(s)),w:s>.05?.7:.04,cok:kk?0:1}}
const cikAs=i=>{const s=Math.max(0,cikYol()-.4);return[lp(-2.9-(i&1)*1.1,-2.1-(i&1)*.9,kl(s/3)),0,CK.z-.6-Math.floor(i/2)*1.7+s,s>.05?0:PI/2]};
const cikMat=()=>{const o=cikHay(KG.L);return nd(I,o.x,o.y-(o.cok?1.02:0),o.z,o.p,o.r)};
/* elde taşınan malın yeri */
function cikMal(i,f){const y=cikYer(i),b=ykOn([P.x,P.z],P.ry,.5,.86),h=cikMat(),c=ykYer(h,i),a=[y[0],y[1]+.02,y[2]],u=ys(.26,.48,f),v=ys(.62,.86,f);let p=el3(a,b,u);p=el3(p,[c[0],c[1]-.35,c[2]],v);p[1]+=sin(PI*v)*(i>1?.75:i?.18:1.15);return p}
/* oyuncu eğilir, kaldırır, koyar; ipi atar, iki kez asılır; yuları çeker */
function cikPoz(){const k=KG,t=k.t,n=k.al.length,B={e:0,basy:0,kol:undefined,kol2:undefined};if(t>k.kalk+.1){const u=ys(k.kalk+.1,k.yur,t);return{...B,kol:lp(-2.5,-.5+sin(P.f)*.4,u),dir:-.4,hd2:null,kol2:-.9,dir2:-.5,konus:u<.6?1:0}}
 const q=cikIs();if(q){const[i,f]=q,p=cikMal(i,f),g=ys(.04,.24,f)*(1-ys(.86,1,f)),yr=ykOn([P.x,P.z],P.ry,.2,.6),el=s=>el3(ykSol(yr,P.ry,s*.3),(o=>[o[0],o[1]+.2,o[2]])(ykSol(p,P.ry,s*.24)),g);return{...B,hd:el(1),hd2:el(-1),eg:.62*ys(.02,.2,f)*(1-ys(.3,.5,f))+.3*ys(.62,.8,f)*(1-ys(.88,1,f))-.12*ys(.45,.55,f)*(1-ys(.6,.7,f)),bas:.15}}
 if(t<k.ilk)return{...B,kol:-.7,kol2:-.7,dir:-.6,dir2:-.6,eg:.2};if(!n)return{kol:-.4,dir:-.8};const c=(t-k.ba)/k.bag,p=cikUc(c);return{...B,hd:ykSol(p,P.ry,.07),hd2:ykSol(p,P.ry,-.07),eg:c<.3?-.1+.25*ys(.1,.3,c):-.38*cikAsil(c)+.12,bas:-.1,konus:cikAsil(c)>.5?1:0}}
const cikAsil=c=>ys(.42,.52,c)*(1-ys(.6,.68,c))+ys(.7,.78,c)*(1-ys(.9,1,c));
/* ipin elde duran ucu */
const cikUc=c=>{const a=cikAsil(c),t=ys(.06,.28,c);return ykOn([P.x,P.z],P.ry,lp(.5,.42,t)-a*.12,c<.3?lp(.75,1.45,sin(PI*kl(c/.3))):lp(1.0,.68,a))};
function cikCiz(){const k=KG,n=k.al.length,q=cikIs();for(let i=0;i<n;i++){if(i<k.yk)continue;if(q&&q[0]===i){const p=cikMal(i,q[1]);tane(nd(I,p[0],p[1],p[2],0,P.ry),k.al[i],.72)}else{const y=cikYer(i);tane(nd(I,y[0],y[1],y[2],0,.4+i),k.al[i],.72)}}
 const h=cikMat();if(n&&k.t>k.ba){const c=(k.t-k.ba)/k.bag;if(c<1)ipYuk(h,n,ys(.04,.3,c),cikUc(c));else ipYuk(h,n,1)}
 if(k.t>k.kalk+.2){/* yular */const o=cikHay(k.L),b=nd(I,o.x,o.y,o.z,0,o.r),m=nd(b,0,2.12,1.62),a=ykOn([P.x,P.z],P.ry,.22,.72);ipS(ykSol(a,P.ry,-.24),[m[9],m[10],m[11]],.12,5,.035,0x6b3a1c)}}
function cikKam(){const k=KG,t=k.t,s=cikYol(),d=innerHeight>innerWidth,g=ys(k.kalk-.05,k.yur+.5,t),b=k.al.length?ys(k.ba-.1,k.ba+.3,t):0;const w=sin(PI*g)*1.3;return[[w+lp(lp(d?2.6:2.3,d?1.2:1.1,b),d?5.8:5.2,g),lp(lp(d?2.3:1.9,d?2.6:2.35,b),2.5,g),CK.z+w+lp(lp(d?5.6:4.4,d?5.2:4,b),2.6,g)],[lp(lp(.85,.62,b),.2,g),lp(d?1.2:.95,1.4,g),CK.z+lp(.45,1.4,g)+s],t<.12?60:8]}
