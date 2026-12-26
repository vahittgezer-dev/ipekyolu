/* Pazarlık jestleri: hamle yapınca kart çekilir, ikimiz yandan görünürüz. Biz hamleyi yaparız, o tepki verir,
   yeni fiyat başının üstünde döner, kart geri gelir. Sahnenin kamerası, dokununca geçmesi ve kişiyi bulması veris.js'ten (ver, adım t:'jst').
   JSB: bizim hareketimiz, JSO: onun tepkisi. Değerler gövdeye göre: [öne, yana(+ arkaya, - kameraya), yukarı] */
const JSH={sessiz:.6,gurur:.8,hesap:.75,kumar:1.05,geveze:1.2,acele:1.25,merak:1.05};/* huya göre hareketin büyüklüğü */
const jsI=(T,a,b,c,d)=>ys(a,b,T)*(1-ys(c,d,T)),jsR=()=>({n:[.12,-.34,.6],f:[.12,.34,.6],eg:0,bas:0,basy:0,kas:0,x:0,ry:0,y:0,w:0,don:0}),
 jsE=(q,k,v,u)=>{q[k]=el3(q[k],v,u)};
const JSB={
 /* avucunda birkaç altın: benim verdiğim bu */
 teklif(T,q,e){const u=jsI(T,0,.25,1.25,1.5);jsE(q,'n',[.62,-.34,.92+abs(sin(T*8))*.03*u],u);q.eg=.12*u;q.avuc=u},
 sus(T,q){const u=ys(0,.3,T);jsE(q,'n',[.36,.1,.8],u);jsE(q,'f',[.36,-.12,.88],u);q.kas=1.1*u;q.bas=.1*u;q.don=-.08*u},
 /* başparmakla geriyi gösterir: orada daha ucuz */
 rakip(T,q){const u=jsI(T,0,.25,1.1,1.4);jsE(q,'n',[-.3+sin(T*14)*.07,-.5,1.18],u);q.basy=.5*u*jsI(T,.05,.3,.5,.75);q.eg=-.08*u},
 goster(T,q){const u=jsI(T,0,.25,1.1,1.4);jsE(q,'n',[.7+sin(T*13)*.04,-.3,.72],u);q.bas=.25*u;q.eg=.14*u},
 anlat(T,q){const u=jsI(T,0,.3,1.1,1.45);jsE(q,'n',[.52,-.2,.95+u*.1],u);jsE(q,'f',[.52,.2,.95+u*.1],u);q.mal=u;q.eg=-.05*u},
 laf(T,q){const u=jsI(T,0,.2,.8,1.1);jsE(q,'n',[.5,-.34+sin(T*9)*.12,.95+sin(T*13)*.08],u);jsE(q,'f',[.4,.3-sin(T*8)*.1,.85],u);q.bas=sin(T*10)*.06*u},
 /* döner, yürür. geri: çağrılınca durup gelir */
 kalk(T,q,e){const g=e.jo==='gel',a=ys(0,.35,T),b=g?ys(1.55,1.9,T):0;q.ry=(a-b)*PI*.86;q.x=-(ys(.25,1.45,T)*(g?.8:1.9)-(g?ys(1.75,2.3,T)*.8:ys(1.4,2.2,T)*-1.3));q.w=T>.2&&T<1.4||g&&T>1.75&&T<2.25||!g&&T>.2?1:0},
 toka(T,q){const a=ys(0,.22,T),v=ys(.22,.36,T),s=T>.36?sin((T-.36)*17)*.09*(1-ys(1,1.25,T)):0;q.x=.26*a;jsE(q,'f',[lp(.35,.74,v),.02,lp(1.25,.9,v)+s],a);jsE(q,'n',[.7,-.1,.95+s],ys(.5,.68,T));q.bas=ys(.36,.5,T)*.12+s;q.eg=.1*v}};
const JSO={
 /* sakalını sıvazlar, başını sallar: olabilir */
 dus(T,q){const u=jsI(T,0,.25,1.1,1.35);jsE(q,'n',[.36,-.16,1+sin(T*9)*.05],u);jsE(q,'f',[.3,-.05,.72],u);q.basy=.28*u*(1-ys(.6,.8,T));q.bas=.08*u+(T>.75?abs(sin((T-.75)*9))*.22*u:0)},
 red(T,q,e,h){const u=jsI(T,0,.18,1.1,1.4);jsE(q,'n',[.1,-.5,1.5+sin(T*17)*.05],u);jsE(q,'f',[.1,.5,1.5-sin(T*17)*.05],u);q.basy=sin(T*14)*.45*u*h;q.eg=-.16*u;q.x=-.16*u;q.kas=1.5*u;q.y=T<.3?sin(T/.3*PI)*.14*h:0;q.buh=u},
 kiz(T,q,e,h){const u=jsI(T,0,.18,1.1,1.4);jsE(q,'n',[.5+sin(T*18)*.1*h,-.36,1.12+sin(T*18)*.14*h],u);jsE(q,'f',[.12,.4,.62],u);q.eg=.2*u;q.x=.14*u;q.kas=1.7*u;q.y=abs(sin(T*11))*.04*u*h;q.buh=u},
 gul(T,q,e,h){const u=jsI(T,0,.22,1.15,1.4);jsE(q,'n',[.3,-.16,.66],u);jsE(q,'f',[.3,.1,.72],u);q.bas=-.3*u+sin(T*22)*.05*u;q.eg=-.12*u;q.y=abs(sin(T*12))*.05*u*h;q.kas=-1*u;q.nese=u},
 /* sessizliğe dayanamaz: sağa sola bakar, yakasını çeker, terler */
 ter(T,q){const u=jsI(T,0,.25,1.35,1.6);q.basy=sin(T*5.2)*.6*u;jsE(q,'n',[.24,-.18,.98+sin(T*15)*.03],u);q.ter=u;q.eg=-.05*u;q.bas=T>1.05?ys(1.05,1.3,T)*.25*(1-ys(1.4,1.6,T)):0},
 dik(T,q){const u=jsI(T,0,.3,1.2,1.45);jsE(q,'n',[.36,.1,.8],u);jsE(q,'f',[.36,-.12,.88],u);q.kas=.6*u;q.bas=-.08*u},
 /* blöf tuttu: irkilir, üstünde ünlem */
 sok(T,q,e,h){const u=jsI(T,0,.12,.65,.9),k=jsI(T,.75,.95,1.35,1.55);q.y=T<.32?sin(T/.32*PI)*.24*h:0;q.x=-.12*u;jsE(q,'n',[.3,-.52,1.05],u);jsE(q,'f',[.3,.52,1.05],u);q.kas=-1.6*u;q.unl=u;jsE(q,'n',[.36,-.16,1],k);q.bas=.12*k},
 /* yalanı yakaladı: parmak sallar */
 yak(T,q){const u=jsI(T,0,.2,1.15,1.4);jsE(q,'n',[.68+sin(T*11)*.12,-.42,1.02],u);jsE(q,'f',[.1,.42,.62],u);q.basy=sin(T*9)*.16*u;q.eg=.08*u;q.kas=.8*u},
 /* peşinden koşar, kolunu uzatır */
 gel(T,q){const k=ys(.15,.95,T)-ys(1.3,1.75,T),u=jsI(T,0,.2,1,1.3);q.x=.85*k;q.w=T>.15&&T<.9||T>1.3&&T<1.7?1:0;jsE(q,'n',[.72,-.24+sin(T*15)*.08,1.05+sin(T*15)*.1],u);q.eg=.16*u;q.kas=-.8*u},
 /* omuz silker, el sallar */
 git(T,q){const u=jsI(T,0,.25,.65,.85),v=jsI(T,.75,1,1.5,1.7);jsE(q,'n',[.34,-.58,.96],u);jsE(q,'f',[.34,.58,.96],u);jsE(q,'n',[.72+sin(T*13)*.1,-.5,1.12],v);q.bas=-.1*u;q.kas=.4},
 /* sabrı bitti: kollarını kavuşturup yan döner */
 bitti(T,q){const u=ys(0,.3,T);jsE(q,'n',[.36,.1,.8],u);jsE(q,'f',[.36,-.12,.88],u);q.ry=.85*ys(.25,.6,T);q.bas=-.14*u;q.kas=1.4*u;q.buh=jsI(T,.1,.3,.6,.9)},
 toka(T,q){JSB.toka(T,q);const f=q.f;q.f=[.12,.34,.6];q.f=el3(q.f,[.6,.1,.95],ys(.5,.68,T));q.n=[f[0],-.02,f[2]]}};
const jsTam=T=>kl(T/.12);
/* adım: a.b bizim hareket, a.o onun tepkisi, a.g tepkinin başladığı an */
function jsCiz(e,a,T,nh,bh,W,ce){const h=JSH[a.h]||1,B=jsR(),N=jsR(),d=e.d;e.jo=a.o;JSB[a.b]?.(T,B,e);const t2=T-a.g;if(t2>0)JSO[a.o]?.(t2,N,e,h);
 const yr=(q,v,p)=>{const c=cos(q.ry),s=sin(q.ry),x=v[0]*c-v[1]*s*(p?-1:1),b=v[1]*c+v[0]*s*(p?-1:1);return W(p?d-q.x-x:q.x+x,b,v[2]+q.y)};
 nh[0]=yr(N,N.f,0);nh[1]=yr(N,N.n,0);bh[0]=yr(B,B.n,1);bh[1]=yr(B,B.f,1);
 /* mal ikimizin arasında, arkada durur */
 if(a.m){const s=B.mal||0,o=W(lp(d/2,d-B.x-.52,s),lp(.62,0,s),lp(.02,.86,s));mali(nd(I,o[0],o[1],o[2],0,e.r+PI/2+(s?sin(T*4)*.5*s:.2),0,lp(.72,.6,s)),a.m)}
 if(B.avuc>.05){const p=yr(B,[B.n[0],B.n[1],B.n[2]+.05],1);elYigin(p,a.az?1:5,B.avuc)}
 const bas=(q,y)=>W(q.x,-.1,y+q.y);
 if(N.buh>.3)for(const s of[-1,1])if(Math.random()<.35){const p=W(N.x+s*.12,-.42*0+(s>0?.3:-.36),1.5+N.y);pt(p[0],p[1],p[2],rr(-.4,.4),rr(.5,1),rr(-.4,.4),.45,.12,0xf4f0e8,.8,-.5)}
 if(N.ter>.05)for(let i=0;i<2;i++){const u=(T*1.1+i*.5)%1,p=W(N.x-.22+i*.1,-.5,1.72-u*.42);ek('kure',nd(I,...p),.055,.085*(1+u*.5),.055,0x8fd4ee,16)}
 if(N.unl>.05){const p=bas(N,2.12),m=nd(I,p[0],p[1],p[2],0,e.r,0,N.unl);ek('kon',nd(m,0,.42,0,PI),.15,.34,.15,0xf2b632,17);ek('kure',nd(m,0,0,0),.12,.12,.12,0xf2b632,17)}
 if(N.nese>.3)for(let i=0;i<2;i++){const u=(T*.9+i*.5)%1;vrKalp(nd(I,...W(N.x-.1+i*.35,-.25,1.85+u*.5),sin(u*6)*.2,e.r),1.1*Math.min(1,u*5)*(1-ys(.7,1,u))*N.nese)}
 if(a.b==='toka'){if(T>.35&&ce(a,'t')){ses('vur');ses('altin');KAM.sar=.06;const p=W(d/2,-.05,.95);for(let i=0;i<14;i++)pt(p[0],p[1],p[2],rr(-1.1,1.1),rr(.4,1.8),rr(-1.1,1.1),.55,.055,i&1?0xffe28a:0xfff6d8,1,3,0,1)}}
 else if(t2>0&&ce(a,'s')){ses({red:'kotu',kiz:'kotu',bitti:'kotu',yak:'kotu',gul:'altin',sok:'altin',gel:'altin'}[a.o]||'tik');jsFiyat(a)}
 if((B.w||N.w)&&ce(a,'w'+Math.floor(T*4)))ses('tik');
 e.no={hd:nh[0],hd2:nh[1],eg:N.eg,bas:N.bas,basy:N.basy,kas:N.kas,w:N.w,f:T*11,don:N.don,konus:t2>.1&&['kiz','yak','gel','red'].includes(a.o)&&sin(T*24)>0};e.nx=N.x;e.nr=N.ry;e.ny=N.y;e.bz={x:B.x,ry:B.ry,w:B.w,f:T*11,eg:B.eg,bas:B.bas,basy:B.basy,kas:B.kas,don:B.don}}
/* yeni fiyat, başının üstünde: eskisi çizilir, yenisi gelir. Yazı yok, yalnız altın ve sayı */
function jsFiyat(a){if(a.f0==null||a.f0===a.f1)return;$('jsf')?.remove();const b=document.createElement('div');b.id='jsf';b.className=a.iy?'iy':'ko';b.innerHTML=`<i></i><s>${a.f0}</s><b>${a.f1}</b>`;$('oyun').append(b)}
let JSG={g:0,n:0};
/* z pazarlığı sürerken oynar; kart bu sırada gizlidir */
async function jestSah(b,o,ek3={}){const z=PZ;if(!z||!KN||KN.nx==null||IC||VRS||ELD||!canliS)return 0;
 /* anlaşmadan önce kimse tezgâhın önüne çıkmaz: adam yerinde tepki verir (jest), kart açık kalır, yalnız fiyatı döner. Yan yana sahne anlaşınca (toka) ve kalkıp giderken oynar */
 if(b!=='toka'&&b!=='kalk'){jsFiyat(ek3);const f=$('jsf');clearTimeout(JSG.s);JSG.s=setTimeout(()=>f?.remove(),1700);return 0}
 if(JSG.g!==G.gun||JSG.o!==G)JSG={g:G.gun,o:G,n:0};const k=$('kart'),n=(z.jn=(z.jn||0)+1),yh=!z.js&&++JSG.n;z.js=1;
 const g={toka:0,kalk:o==='gel'?.75:1.05,sus:.55}[b]??.6,u=b==='toka'?1.3:g+({gel:1.75,git:1.6,ter:1.55}[o]||1.4),mt=MH?.c?mhW(KN,MH.c.x,MH.c.z):null;const p=ver([{t:'jst',b,o,g,u,h:z.t,m:MH?null:z.m,...ek3}],{duz:1,hz:n>3||JSG.n>3?1.55:1.12,sy:mt});if(!VRS)return 0;z.jsk=1;k.hidden=true;await p;z.jsk=0;$('jsf')?.remove();return 1}
function jsAc(z){if(PZ!==z)return;const k=$('kart');k.hidden=false;pzCiz(1);hud()}
/* hamle sarmalı: önce hesap yapılır (kural aynen kalır), sonra sahne oynar, kart yeni hâliyle açılır */
{const sar=(ad,b,sec2)=>{const f=PZE[ad];PZE[ad]=function(...q){const z=PZ;if(!z||z.jsk)return;const f0=Math.round(z.acg),s0=z.sab,k0=z.key,tek=z.tek,r=f.apply(PZE,q);if(PZ!==z||z.jsb)return r;const o=sec2(z,f0,s0,k0,q);if(!o)return r;const f1=Math.round(z.acg);
   jestSah(b,z.sab<=0&&s0>0?'bitti':o,{f0,f1,iy:z.al?f1<f0:f1>f0,az:ad==='teklif'&&(z.al?tek<z.lim*.62:0)}).then(v=>v&&jsAc(z));return r}};
 const jt=z=>JST.s===KAM.Z?JST.t:null;
 sar('teklif','teklif',(z,f0,s0)=>z.sab<s0?jt(z)==='red'?'red':'dus':null);
 sar('sus','sus',(z,f0,s0,k0)=>z.key<k0||z.sab<s0?'kiz':Math.round(z.acg)!==f0?'ter':'dik');
 sar('rakip','rakip',(z,f0,s0)=>jt(z)==='red'?'yak':jt(z)==='kiz'?'kiz':'sok');
 sar('cevap','laf',z=>({gul:'gul',kiz:'kiz'}[jt(z)]||'dik'));
 sar('kalk','kalk',z=>z.jgit?null:'gel')}
/* malı inceledikten ya da övdükten sonra */
{const _e=etki;etki=function(k,i,l,j){const z=PZ,inc=z&&z.kul.incele&&!z.jin,f0=z&&Math.round(z.acg);_e(k,i,l,j);if(!inc)return;z.jin=1;const f1=Math.round(z.acg);jestSah(z.al?'goster':'anlat',z.sab<=0?'bitti':k<0?'kiz':i>.03?z.al?'ter':'gul':i>0?'dus':'dik',{f0,f1,iy:z.al?f1<f0:f1>f0}).then(v=>v&&jsAc(z))}}
/* kalktın, çağırmadı: arkandan el sallar, sonra pazarlık kapanır */
{let kk=0;const _k=PZE.kalk;PZE.kalk=function(){kk=1;try{return _k.call(PZE)}finally{kk=0}};const _b=pzBit;pzBit=function(f){const z=PZ;if(kk&&!f&&z&&!z.jgit){z.jgit=1;SH=null;jestSah('kalk','git').then(()=>{if(PZ===z)_b(0)});if(!VRS)return;return}return _b(f)}}
/* anlaştık: el sıkışma, ardından mal ve para */
{const _s=pzSon;pzSon=function(f){const z=PZ;if(!z||z.jto)return _s(f);z.jto=z.jsb=1;jestSah('toka','toka').then(()=>{if(PZ!==z)return;$('kart').hidden=false;_s(f)})}}
{const _s=shCiz;shCiz=function(m){if(VRS)return;return _s(m)}}
