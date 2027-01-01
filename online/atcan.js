/* Savaşta canlı atlar ve gerçek sevinç (3012R). savassonu.js'ten sonra. Kareler binek.js'te (kosL/R, sah, zip, urkL/R, esi), burada hangisinin ne zaman oynayacağı seçilir.
   u.ac9={k:klip,t0,s:süre} sıradaki hareket, u.dn9 dönüş hızı */
const ATSR={sah:1.35,zip:.95,urkL:.62,urkR:.62};
function atYap(u,k,z=S.t){const a=u.ac9;if(a&&z-a.t0<a.s*(k==='sah'||k==='zip'?.35:.8))return 0;u.ac9={k,t0:z,s:ATSR[k]};return 1}
/* dönüş hızı: kare süresinden bağımsız */
function atDon(u){const d=S.t-(u.dt9??S.t),e=meyAci(u.ry-(u.dr9??u.ry));u.dt9=S.t;u.dr9=u.ry;if(d>0&&d<.2)u.dn9=lp(u.dn9||0,kl(e/d,-3,3),Math.min(1,d*7));return u.dn9||0}
function atHal(T,u){const d=atDon(u),Z=S.sev?KAM.Z:S.t,a=u.ac9,q=a?(Z-a.t0)/a.s:9,l=-d*.085*kl(u.w*1.3);if(q>=0&&q<1)return{ad:a.k,u:q,l:a.k==='zip'?0:l*.4,z:a.k==='zip'?q:null};
 if(u.w>.75)return{ad:Math.abs(d)>.55?d>0?'kosL':'kosR':'kos',u:((u.f/PI/2)%1+1)%1,l};if(u.w<.12&&!S.kur&&(S.t-Math.max(u.vt??-9,u.kt??-9,T.sn??-9)<3))return{ad:'esi',u:(Z*.85+u.no*.13)%1,l:0};return{ad:'',u:0,l}}
/* binicinin yeri: at ne yaparsa eyerde kalır */
{const _a=atli;atli=function(x,y,z,ry,f,w,o,c,tv=0){if(c==='deve'||!YENI)return _a(x,y,z,ry,f,w,o,c,tv);const A=AT9||{};/* binici hep eyerle gider */o=o||{};const sc=1.18,B=BM,g=A.ad==='sah'?.5*ys(0,.3,A.u)*(1-ys(.66,.95,A.u)):A.ad==='zip'?.34*ys(.15,.32,A.u)*(1-ys(.42,.6,A.u))-.3*ys(.58,.7,A.u)*(1-ys(.8,1,A.u)):A.ad?.startsWith('urk')?.16*sin(PI*A.u):0,h=A.ad==='zip'?.16*ys(.25,.4,A.u)*(1-ys(.6,.72,A.u)):0;
  const m=at(x,y,z,ry,f,w,c,tv);AT9=null;if(!m)return _a(x,y,z,ry,f,w,o,c,tv);try{BM=m;insan(0,1.68-.44*sc+(o.klk||0)+h,-.04,0,{...o,s:sc,pw:w,w:0,f:0,binek:w>.75?3:2,eg:(o.eg||0)+w*.12+(w>.75?Math.cos(f-.9)*.085:sin(2*f)*w*.03)+g,ac2:o.ac2??(o.kal?.3:.2),kol2:o.kol2??-.75,dir2:o.dir2??-.7})}finally{BM=B}}}
const atYuk=q=>q==null?0:1.5*Math.max(0,1-((q-.47)/.27)**2);
{const _k=meyKisi;meyKisi=function(T,u){if(!MEYT[u.t].m||u.dv||u.olu){return _k(T,u)}if(u.t!=='sen'&&!S.sev){atDon(u);return _k(T,u)}
  if(S.sev&&T.yan===S.sev.yan)atSev(T,u);AT9=atHal(T,u);AT9.y=atYuk(AT9.z)*.6;try{_k(T,u)}finally{AT9=null}}}
/* ---------- ne olunca ne yapar ---------- */
{const _v=meyVur;meyVur=function(A,u,T,h,g,ok){const c0=h?.can;_v(A,u,T,h,g,ok);if(S.il===1&&!S.t||!h||h.t!=='sen'||h.olu||!(h.can<c0)||!meyYak(h.x,h.z,34))return;const v=(c0-h.can)/h.mx,ag=u.t==='sen'||v>.022||KRTV9;if(!ag||S.t-(h.ur9??-9)<(u.t==='sen'?1.25:2.6))return;h.ur9=S.t;
  /* ağır darbede şahlanır, ötekinde başını kaçırıp geri çekilir */const sh=h.w<.3&&(v>.05||KRTV9)&&S.t-(h.sh9??-9)>6;if(sh)h.sh9=S.t;if(atYap(h,sh?'sah':sin(Math.atan2(u.x-h.x,u.z-h.z)-h.ry)>0?'urkR':'urkL')&&(sh||Math.random()<.35))atKis(h,sh?.42:.24)}}
function atKis(u,v){if(S.t-(S.ks9??-9)<1.6)return;S.ks9=S.t;if(typeof svs==='function'&&SVSP.a1)svs('a'+ri(1,2),v*(1-Math.min(.8,Math.hypot(u.x-P.x,u.z-P.z)/42)),rr(.92,1.06));else ses('at')}
/* düşmana dörtnala girerken atlar, nara ve hücumda şahlanır */
{const _a=meyAdim;meyAdim=function(dt){_a(dt);if(!S?.tk||S.kur||S.sev)return;for(const T of S.T){const u=T.u[0];if(!u||u.t!=='sen'||u.olu||u.dv)continue;const y=u.h&&!u.h.olu?Math.hypot(u.h.x-u.x,u.h.z-u.z):99;if(u.w>.85&&y<9&&y>4.5&&S.t-(u.zp9??-9)>7){u.zp9=S.t;atYap(u,'zip')}
  if(T.hyT!=null&&T.hyT!==u.hy9){u.hy9=T.hyT;if((T.hyK==='nara'||T.hyK==='dav')&&u.w<.6&&atYap(u,'sah'))atKis(u,.4)}}
 /* baş başa dövüşenler birbirinin çevresinde döner, atlar iç içe girmez */const L=S.T.filter(T=>meyVar(T)&&T.u[0]?.t==='sen'&&!T.u[0].olu);for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const A=L[i],B=L[j];if(!meyDus(A,B))continue;const a=A.u[0],b=B.u[0],dx=a.x-b.x,dz=a.z-b.z,d=Math.hypot(dx,dz)||.1;if(d>7)continue;const n=4.9,oA=A.ben&&!S.oto,oB=B.ben&&!S.oto,pA=oA?A.hz>.6?0:.35:.5,pB=1-pA;if(d<n){const k=(n-d)*Math.min(1,dt*6)/d;a.x+=dx*k*pA;a.z+=dz*k*pA;b.x-=dx*k*pB;b.z-=dz*k*pB}const w=1.25*dt/d*((i+j)&1?1:-1);if(!oA){a.x-=dz*w;a.z+=dx*w;A.x-=dz*w*.7;A.z+=dx*w*.7;a.w=Math.max(a.w,.22);a.f+=dt*2.6}if(!oB){b.x+=dz*w;b.z-=dx*w;B.x+=dz*w*.7;B.z-=dx*w*.7;b.w=Math.max(b.w,.22);b.f+=dt*2.6}}}}
/* ---------- sevinç: komutanın atı şahlanır, kılıç havaya kalkar, askerler gerçekten zıplar ---------- */
function atSev(T,u){const z=KAM.Z-S.sev.t0,s=u.t==='sen',i=Math.floor((z+(s?0:.4+u.no%7*.22))/(s?3.6:4.2));if(z<.15||u.sv9===i)return;u.sv9=i;u.ac9={k:s&&i%2?'zip':'sah',t0:KAM.Z,s:s&&i%2?1:1.7};if(s){S.sev.nr=KAM.Z;atNara(i)}}
function atNara(i){if(typeof svs!=='function')return;const v=S.son9?.35:.7;if(SVSP.h1){svs('h'+(1+i%2),v)}else ses('nara');if(SVSP.a1)svs('a1',v*.45,.98,.12)}
meySevPoz=function(T,u,Z){const m=MEYT[u.t].m,z=Z-S.sev.t0;if(m){/* kılıç arkadan savrulup göğe kalkar */const a=u.ac9,q=a?Z-a.t0:9,e=ys(0,.32,q)*(1-ys(1.5,2.1,q)),s=sin(Z*13)*.1*e;return{y:0,ry:0,o:u.t==='sen'?{kol:lp(-.7,-3.02+s,e),dir:lp(-.5,-.12,e),kol2:-.75,dir2:-.7,ac:.22+.12*e,bas:-.28*e,don:-.22*e,konus:e>.3?1:0,kare:undefined}:{kol:lp(-.7,-2.9+s,e),dir:-.2,bas:-.2*e,konus:e>.3?1:0,w:0}}}
 /* yaya: gerçek zıplama ve sevinç kareleri, hepsi aynı anda değil */const D=MO.i,g=u.no*.37%1,n=S.sev.nr!=null?Z-S.sev.nr:9,ap=n-.12-g*.5;if(ap>=0&&ap<.95)return{y:0,ry:0,o:{kare:D.an.zipla[0]+Math.min(D.an.zipla[1]-1,Math.floor(ap/.95*D.an.zipla[1])),kz9:1,kol:-2.85+sin(Z*12+u.no)*.15,dir:-.15,...(u.t==='okcu'||u.t==='miz'?{}:{kol2:-1.2,dir2:-.6}),konus:1,w:0,bas:-.2}};
 return{y:0,ry:0,o:{kare:mkar(D,'sevin',Z*.8+g),kz9:1,kol:-2.5+sin(Z*6+u.no)*.4,dir:-.2,kol2:-1.1+sin(Z*6+u.no+1)*.3,dir2:-.7,konus:ap<1.6?1:0,w:0}}};
