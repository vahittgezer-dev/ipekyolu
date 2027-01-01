/* Kritik vuruş (3012P): az ihtimalle 1,75 kat vuran darbe. İhtimal küçük parçalardan toplanır (yüzde), iki tarafta da aynı kural işler.
   Yeni bir kaynak: KRTL9'ye satır ekle {n:yazı, f:(T,u)=>yüzde} */
const KRTK9=1.75,KRTM9=15,KRTL9=[
 {n:'herkeste',f:()=>4},
 {n:'kalitesi %80 ve üstü silah',f:(T,u)=>(u.wq||0)>=.8?2:0},
 {n:'balta',f:(T,u)=>u.t==='sen'?u.sw==='balta'?4:0:u.t==='yaya'&&u.w1?3:0},
 {n:'pişkinlik',f:(T,u)=>u.t==='sen'?0:T.gu?.tc[u.t]||0},
 {n:'İsfahan pelerini',f:T=>T.pl==='isfahan'?2:0}];
const krtSans=(T,u)=>Math.min(KRTM9,KRTL9.reduce((a,q)=>a+q.f(T,u),0));
let KRTV9=0;
{const _v=meyVur;meyVur=function(A,u,T,h,g,ok){if(S.il===1||KRTV9||!A?.u)return _v(A,u,T,h,g,ok);let s=krtSans(A,u);/* arkadan vurunca iki katı */if(!h.olu&&Math.cos(Math.atan2(A.x-T.x,A.z-T.z)-T.ry)<-.4)s*=2;if(Math.random()*100>=s)return _v(A,u,T,h,g,ok);KRTV9=1;try{_v(A,u,T,h,g*KRTK9,ok)}finally{KRTV9=0}}}
{const _r=meyRak;meyRak=function(h,n,k){if(!KRTV9||k==='a')return _r(h,n,k);_r(h,n,'krt9');if(S.rap)S.rap.krt=(S.rap.krt||0)+1;const y=meyY(h.x,h.z)+1.6;meySac(h.x,y,h.z,0xfff0a0,9,4.6,.2);if(S.t-(S.krS??-9)>.25){S.krS=S.t;ses('celik')}}}
/* nerede yazar: asker dizme ekranı, balta, pelerin, savaş sonu */
SLH.yaya[1].n+=' Kritik ihtimali %3 fazladır.';SLB.balta.n+=' Kritik ihtimali %4 fazladır.';PLR.isfahan[1]=PLR.isfahan[1].replace(/\.$/,', kritik ihtimaliniz %2 artar.');
{const _k=snKavga;snKavga=function(R){const n=S.rap?.krt||0;return _k(R)+(n?`<p class="snn">${n} kere kritik vurdun, onlar ${String(KRTK9).replace('.',',')} kat sert indi.</p>`:'')}}
{const _g=dzGcH;dzGcH=function(T,t){const h2=_g(T,t);if(!h2)return h2;const L=T.u.filter(u=>u.t===t&&u.k),n=L.reduce((a,u)=>a+u.k,0),s=L.reduce((a,u)=>a+krtSans(T,u)*u.k,0)/n;return h2.replace(/<\/div>$/,`<em class="dzok">Kritik ihtimali %${String(Math.round(s*10)/10).replace('.',',')}, arkadan vurunca iki katı</em></div>`)}}
