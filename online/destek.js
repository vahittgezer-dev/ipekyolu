/* Oklar, çadırlar ve destek birliği (3012L, 3012N). asker.js'ten sonra yüklenir */
/* ---------- ok: düz ve özel oklar ayrı durur. Seçilen biterse ötekine geçilir, hepsi bitince bıçak ---------- */
const meyOkV=T=>T.okl?OKSR.reduce((a,k)=>a+Math.floor(T.okl[k]||0),0):Math.floor(T.ok)+Math.floor(T.ates),
 meyOkDep=T=>T.dep?OKSR.reduce((a,k)=>a+Math.floor(T.dep[k]||0),0):-1,
 meyOkSay=T=>Math.floor(T.okl?T.okl[T.okt||'duz']||0:(T.at8?T.ates:T.ok));
function meyOkHaz(T,n){const oz=T.ben&&!MEYHZ&&!S?.il;if(!n){T.okl={duz:0,ates:0,zirh:0,at:0};T.okCap={duz:0,ates:0,zirh:0,at:0};T.dep=oz?{duz:0,ates:0,zirh:0,at:0}:null;T.okM=T.ok=T.atM=T.ates=0;T.okt='duz';T.at8=false;return}
 if(!oz){const k=T.ben&&!MEYHZ?ahOkK():1;T.okCap={duz:Math.round(n*MEYOK*k),ates:Math.round(n*MEYAO),zirh:MEYHZ?n*6:0,at:MEYHZ?n*6:0};T.okl={...T.okCap};T.dep=null}
 else{const g=slOkG(),k=ahOkK();T.okCap={duz:Math.round(n*18*k),ates:Math.round(n*6*k),zirh:Math.round(n*6*k),at:Math.round(n*6*k)};T.okl={};T.dep={};
  for(const t of OKSR){const v=Math.max(0,Math.floor(g[t]||0));T.okl[t]=Math.min(v,T.okCap[t]);T.dep[t]=Math.max(0,v-T.okl[t])}}
 T.ok=T.okl.duz;T.ates=T.okl.ates;T.okM=T.okCap.duz;T.atM=T.okCap.ates;
 const s=T.ben&&!MEYHZ?slG().okSec:'duz';T.okt=T.okl[s]>=1?s:(OKSR.find(t=>T.okl[t]>=1)||'duz');T.at8=T.okt==='ates'}
/* n atışlık ok harcar. '' ok yok, yoksa 'duz'|'ates'|'zirh'|'at' */
function meyOkAl(T,n){if(!T.okl){let a=T.at8?T.ates>=1:T.ok<1&&T.ates>=1;if(!a&&T.ok<1)return'';if(a)T.ates=Math.max(0,T.ates-n);else T.ok=Math.max(0,T.ok-n);return a?'ates':'duz'}
 let t=T.okt||'duz';if((T.okl[t]||0)<1){const y=OKSR.find(k=>(T.okl[k]||0)>=1);if(!y)return'';t=y;T.okt=t;T.at8=t==='ates';if(T.ben){pop(`${OKT[t].k} kaldı, ona geçildi`,'#ffe2a0');meySavCiz()}}
 const har=Math.min(T.okl[t],n);T.okl[t]=Math.max(0,T.okl[t]-n);T.ok=T.okl.duz;T.ates=T.okl.ates;
 if(T.ben&&!MEYHZ&&!S?.il&&!S?.kur&&S?.rap?.ok)S.rap.ok[t]=(S.rap.ok[t]||0)+har;
 if(T.ben&&T.okl[t]<1){const y=OKSR.find(k=>(T.okl[k]||0)>=1);if(y){T.okt=y;T.at8=y==='ates';pop(`${OKT[t].k} bitti, sırada ${OKT[y].k.toLocaleLowerCase('tr')} var`,'#ffe2a0');meySavCiz()}}
 return t}
function okSav(){if(MEYHZ||!S?.T||S.ok9||S.kur||S.il)return;S.ok9=1;const r=S.rap?.ok;if(!r)return;const g=slOkG();let d=0;for(const k of OKSR){const n=Math.round(r[k]||0);if(n>0){g[k]=Math.max(0,(g[k]||0)-n);d=1}}if(d)kaydet()}
{const _c=meyCik;meyCik=async function(){if(mod==='meydan'&&!kilit)okSav();return _c.apply(this,arguments)}}
EY.mok=()=>{const T=S?.T?.[0];if(!T||S.bit||kilit)return;const L=OKSR.filter(k=>(T.okl?.[k]||0)>=1);if(L.length<2){ses('kotu');return pop(L.length?`Yalnız ${OKT[L[0]].k.toLocaleLowerCase('tr')} var`:'Ok kalmadı','#ffe2a0')}const i=L.indexOf(T.okt||'duz'),y=L[(i+1)%L.length];T.okt=y;T.at8=y==='ates';if(!MEYHZ)slG().okSec=y;ses('tik');pop(OKT[y].k,'#ffe2a0');meySavCiz()};
/* tutulan her yer o tarafa %6 sert vuruş verir */
const meyYrB=T=>{let n=0;for(const v of S.ys||[])if(v===(T.yan?1:-1))n++;return 1+n*.06};
/* ---------- destek birliği: takım çadırlara gelince koşup ok verir ---------- */
const DSX=[-32,0,32],DSZ=73.5,DSKS=3,dsYer=(T,x=T.x)=>[DSX.reduce((a,b)=>Math.abs(b-x)<Math.abs(a-x)?b:a),T.yan?DSZ:-DSZ],
 dsOk=T=>!T.okM?false:T.dep?OKSR.some(k=>(T.dep[k]||0)>=1&&(T.okl[k]||0)<(T.okCap[k]||0)-.5):(T.ok<T.okM-.5||T.ates<T.atM-.5),
 dsGr=T=>dsOk(T);
function dsAdim(T,dt,ev,uy){const g=dsGr(T);T.dsD=ev&&g?uy?1:2:0;if(!T.yd){if(!(ev&&uy&&g))return;const[x,z]=dsYer(T);T.yd=[...Array(DSKS).keys()].map(i=>({i,x:x+(i-1)*1.5,z,x0:x+(i-1)*1.5,z0:z,ry:T.yan?PI:0,ph:0,t:.15+i*.35,f:i,w:0,yk:0}));T.dsX=x;if(T.ben){ses('davul');pop('Destek geliyor!','#9df0ab')}}
 const ok=ev&&uy&&g;let bos=1;for(const h of T.yd){h.t-=dt;let X=null,Q;if(h.ph===0){h.w=0;h.ry=T.yan?PI:0;if(!ok&&!h.yk){h.ph=9;continue}bos=0;if(h.t<=0){h.yk=1;h.ph=1;h.h=null}}
  else if(h.ph===1){bos=0;if(!ok){h.ph=2;continue}if(!h.h||h.h.olu){const L=T.u.filter(u=>!u.olu&&u.t!=='sen'),O=L.filter(u=>u.t==='okcu'),K=O.length&&dsOk(T)?O:L.length?L:T.u.filter(u=>!u.olu);h.h=K.reduce((a,u)=>{const p=(u.dsn||0)*9+Math.hypot(u.x-h.x,u.z-h.z)+(T.yd.some(q=>q!==h&&q.h===u&&q.ph===1)?6:0);return !a||p<a[0]?[p,u]:a},null)?.[1];if(!h.h){h.ph=2;continue}}
   X=h.h.x;Q=h.h.z;if(Math.hypot(X-h.x,Q-h.z)<1.7){h.ry=Math.atan2(X-h.x,Q-h.z);h.h.dsn=(h.h.dsn||0)+1;dsVer(T,h);h.ph=3;h.t=.5;X=null;h.w=0}}
  else if(h.ph===3){bos=0;if(h.t<=0){h.yk=0;h.ph=2;h.h=null}}
  else if(h.ph===2){X=h.x0;Q=h.z0;if(Math.hypot(X-h.x,Q-h.z)<.6){X=null;h.x=h.x0;h.z=h.z0;h.yk=0;if(ok){h.ph=0;h.t=.55}else h.ph=9}bos=0}
  else if(ok){h.ph=0;h.t=.2;bos=0}
  if(X!=null){const dx=X-h.x,dz=Q-h.z,d=Math.hypot(dx,dz)||1,v=Math.min(d,(h.yk?10.5:12)*dt);h.x+=dx/d*v;h.z+=dz/d*v;h.f+=dt*15;h.w=1;let e=Math.atan2(dx,dz)-h.ry;e=Math.atan2(sin(e),cos(e));h.ry+=e*Math.min(1,dt*12);if(Math.random()<dt*5&&meyYak(h.x,h.z,30))meyToz(h.x,h.z,.4,1)}}
 if(bos){T.yd=null;for(const u of T.u)u.dsn=0}}
/* bir yardımcı, oyuncunun çadırda bekleyen oklarını taşır (yeni ok üretmez); rakipte eksiği dokuz seferde doldurur */
function dsVer(T,h){const o0=meyOkV(T);if(T.dep){for(const k of OKSR){const ek=Math.max(0,(T.okCap[k]||0)-(T.okl[k]||0)),al=Math.min(T.dep[k]||0,ek,Math.max(2,Math.ceil((T.okCap[k]||0)/6)));if(al>0){T.okl[k]+=al;T.dep[k]-=al}}T.ok=T.okl.duz;T.ates=T.okl.ates}else{if(T.okl){for(const k of OKSR){const c=T.okCap?.[k]||0;if(c)T.okl[k]=Math.min(c,(T.okl[k]||0)+Math.ceil(c/9))}T.ok=T.okl.duz;T.ates=T.okl.ates}else{T.ok=Math.min(T.okM,T.ok+Math.ceil(T.okM/9));T.ates=Math.min(T.atM,T.ates+Math.ceil(T.atM/9))}}const n=meyOkV(T)-o0;if(T.ben&&n>0&&(T.okl?.[T.okt||'duz']||0)<1){const y=OKSR.find(k=>(T.okl[k]||0)>=1);if(y){T.okt=y;T.at8=y==='ates';meySavCiz()}}
 if(!meyYak(h.x,h.z,34))return;const O=T.u.filter(u=>!u.olu&&u.t==='okcu').sort((a,b)=>Math.hypot(a.x-h.x,a.z-h.z)-Math.hypot(b.x-h.x,b.z-h.z)).slice(0,4),L=n>0&&O.length?O:[h.h];(S.dsu??=[]).push(...L.map((u,i)=>({u,x:h.x,z:h.z,t:S.t+i*.07,k:n>0?1:0})));
 if(T.ben){if(n>0){ses('ok');(S.sy??=[]).length<22&&dsYz(h.h,`+${n} ok`)}}}
function dsYz(h,y){const L=S.sy;let s=0;while(L.some(q=>q.s===s))s++;if(s<22)L.push({h,n:34,k:'o',yz:y,t:S.t,s,yn:0,y:(h.k>1?3.4:2.5)+(h.t==='sen'?2.1:MEYT[h.t].m?.95:0)})}
/* ok demeti */
function dsDem(m,k=1){ek('sil',m,.26*k,.62*k,.26*k,0x7a4524,5);ek('sil',nd(m,0,.5*k,0),.3*k,.09*k,.3*k,0xd8a840,7);for(let i=0;i<5;i++){const a=i*1.257;ek('sil',nd(m,cos(a)*.07*k,.4*k,sin(a)*.07*k),.03*k,.5*k,.03*k,0xe9d4a4,5);ek('kutu',nd(m,cos(a)*.07*k,.76*k,sin(a)*.07*k,0,a),.1*k,.2*k,.03*k,i&1?0xf4ecd8:0xc8323a,12)}}
const DSA=(i,y)=>({...ASK,zirh:0,k:y?0x2a6f98:0x98323a,ku:0xf0d9a0,gr:i,ten:(i+1)%4,b:['t','k','t'][i%3],sak:0x2a1a12,e:0,kal:0});
function dsKisi(x,z,ry,i,y,h){const Y=meyY(x,z);if(Math.hypot(x-KAM.E[0],z-KAM.E[2])>52||!meyGor(x,Y+1,z))return;const yk9=h?.yk,v=h?.ph===3?kl(1-h.t/.5):0,b=1.08;BM=nd(I,x,Y,z,0,0,0,b);insan(0,0,0,ry,{...DSA(i,y),f:h?h.f:KAM.Z*1.3+i,w:h?h.w:0,...(yk9?{kol:lp(-1.05,-1.75,v),dir:lp(-.75,-.1,v),kol2:lp(-1.05,-1.75,v),dir2:lp(-.75,-.1,v),eg:h.w*.12}:{})});BM=I;
 if(yk9&&v<.6)dsDem(nd(nd(I,x,Y,z,0,ry,0,b),0,.72+v*.25,.46+v*.25,.25,0,.3),1.15)}
{const _c=meyCiz;meyCiz=function(){_c();if(!S||S.il===1||S.sh)return;for(const y of[1,0])DSX.forEach((x,j)=>{const T=S.kur?null:S.T.find(T=>T.yan===y&&T.yd&&T.dsX===x),z=(y?1:-1)*DSZ;if(Math.hypot(x-KAM.E[0],z-KAM.E[2])>70)return;if(T)for(const h of T.yd)dsKisi(h.x,h.z,h.ry,h.i+j,y,h);else for(let i=0;i<DSKS;i++)dsKisi(x+(i-1)*1.5,z,(y?PI:0)+(i-1)*.25,i+j,y)});
 S.dsu=(S.dsu||[]).filter(q=>{const u=(S.t-q.t)/.42;if(u<0)return 1;if(u>=1){q.u.rn=[q.k?0xffcf6a:0xdfeaf2,S.t,.5];return 0}if(q.k){const x=lp(q.x,q.u.x,u),z=lp(q.z,q.u.z,u);dsDem(nd(I,x,meyY(x,z)+1.1+sin(u*PI)*1.5,z,u*3,q.u.ry),.8)}else if(Math.random()<.5)kivil(q.u.x,meyY(q.u.x,q.u.z)+1.2,q.u.z,2);return 1})}}
/* ---------- kamp: kubbeli otağlar, önünde ok fıçıları, mızraklık ---------- */
/* sd: uzakta kalan çadır, ince işi az */function meyOtag(x,z,r9,c,s=1,sd=0){const Y=Math.min(yk(x,z),yk(x-3*s,z),yk(x+3*s,z))-.05,M=nd(I,x,Y,z,0,r9,0,s),n=12,R=3.3,H=2.7,D=3.1,K=0xf3ead6,A=0xd9a53c,ko=c;
 ek('sil',nd(M,0,-.1,0),7.6,.22,7.6,0xb39a6c,11);
 /* duvar: bezler sırayla iki renk, kapı bir boşluk */for(let i=0;i<n;i++){const a=(i+.5)/n*6.2832,m=nd(M,0,0,0,0,a),kp=i===0||i===n-1;if(kp)continue;ek('kutu',nd(m,0,0,R),1.8,H,.14,i&1?ko:K,12);if(!sd)ek('kutu',nd(m,0,.1,R+.04),1.8,.16,.12,A,12)}
 for(let i=0;i<n;i++)if(i&&!(sd&&i%2===0)){const a=i/n*6.2832;ek('sil',nd(M,sin(a)*(R+.1),0,cos(a)*(R+.1)),.15,H+.1,.15,0x7a4a28,5)}
 ek('kutu',nd(M,0,.05,-.6),4.2,H-.2,.1,0x7c4022,12);if(!sd){/* içerisi: ılık ışık, halı, minder */ek('kutu',nd(M,0,.1,1.6),1.9,.06,4.6,0x9c2c34,12);for(const e of[-1,1])ek('kutu',nd(M,e*.8,.12,1.6),.12,.06,4.6,A,12);ek('kap',nd(M,-1.3,.1,.3),.8,.5,.8,ko,12);ek('kap',nd(M,1.3,.1,.3),.8,.5,.8,A,12);ek('kure',nd(M,0,1.75,.6),.34,.42,.34,0xffd27a,6);
 /* kapı perdeleri iki yana toplanmış */for(const e of[-1,1]){ek('siv',nd(M,e*1.5,1.05,R-.05,0,0,e*.12),.62,1.7,.3,A,12);ek('siv',nd(M,e*1.55,1.25,R-.05,PI,0,0),.6,1.25,.3,ko,12);ek('kure',nd(M,e*1.5,1,R+.05),.32,.22,.32,K,12)}}
 /* çatı: dilim dilim iki renk */const RR=R+.75,q=Math.atan2(RR,D),L=Math.hypot(RR,D);ek('siv',nd(M,0,H,0),RR*1.93,D,RR*1.93,K,12);for(let i=0;i<n;i++)if(i&1){const a=(i+.5)/n*6.2832;ek('siv',nd(nd(M,0,0,0,0,a),0,H-.02,RR-.04,-q),2.06,L,.3,ko,12)}
 /* saçak püskülleri */const nt=sd?n:n*2;for(let i=0;i<nt;i++){const a=(i+.5)/nt*6.2832;ek('siv',nd(M,sin(a)*(RR-.05),H+.12,cos(a)*(RR-.05),PI,a),sd?1.9:.98,.62,.16,i&1?A:ko,12)}
 /* tepe: top, direk, flama */ek('sil',nd(M,0,H+D-.35,0),.5,.3,.5,A,7);ek('sil',nd(M,0,H+D-.2,0),.12,1.9,.12,0x6a4427,5);ek('kure',nd(M,0,H+D+1.6,0),.36,.36,.36,A,7);for(let i=0;i<4;i++)ek('kutu',nd(M,.28+i*.4,H+D+.95+i*.07,0,0,i%2*.3),.44,.72-i*.15,.06,ko,12);
 /* ipler */if(!sd)for(const a of[.9,2.2,4.08,5.38]){const X=sin(a),Q=cos(a);ek('sil',nd(nd(M,0,0,0,0,a),0,0,RR+1.5,-Math.atan2(1.55,H)),.05,Math.hypot(1.55,H),.05,0xd8c090,5);ek('siv',nd(M,X*(RR+1.55),-.05,Q*(RR+1.55)),.18,.5,.18,0x6a4427,5)}}
function meyTezgah(x,z,y,c,sd=0){const M=nd(I,x,yk(x,z),z,0,y?PI:0),A=0xd9a53c;
 ek('kutu',nd(M,0,.02,.9),7.4,.05,3.4,0x8f2f36,12);ek('kutu',nd(M,0,.03,.9),6.8,.05,2.8,A,12);ek('kutu',nd(M,0,.04,.9),6.5,.05,2.5,0x8f2f36,12);
 /* gölgelik */for(const e of[-1,1])for(const[q,h9]of[[-2.6,3.5],[-.5,2.9]])ek('sil',nd(M,e*3.3,0,q),.17,h9,.17,0x6a4427,5);for(let i=0;i<8;i++)ek('kutu',nd(M,-3.06+i*.875,3.52,-1.6,.27),.88,.09,2.7,i&1?c:0xf3ead6,12);if(!sd)for(let i=0;i<8;i++)ek('siv',nd(M,-3.06+i*.875,3.2,-.28,PI),.86,.5,.14,i&1?c:0xf3ead6,12);
 /* ok fıçıları */[[-2.6,-1.4],[-1.5,-1.9],[1.5,-1.9],[2.6,-1.4]].forEach(([a,b],k)=>{const m=nd(M,a,0,b);ek('sil',m,.84,.95,.84,0x8a5a34,5);for(const h9 of[.16,.7])ek('sil',nd(m,0,h9,0),.9,.09,.9,0x4a4642,7);for(let i=0;i<(sd?3:8);i++){const t=i*2.4,r=.09*Math.sqrt(i),n=nd(m,cos(t)*r,.55,sin(t)*r,cos(t)*.1,0,-sin(t)*.1);ek('sil',n,.04,1.15,.04,0xe9d4a4,5);ek('kutu',nd(n,0,.92,0,0,t),.15,.26,.035,(i+k)%3?0xf4ecd8:0xc8323a,12)}});
 if(sd)return;/* tezgâh üstünde demetler */ek('kutu',nd(M,0,.72,-1.7),2.1,.12,.9,0x9a683e,5);for(const e of[-1,1])for(const q of[-1,1])ek('sil',nd(M,e*.9,0,-1.7+q*.32),.12,.74,.12,0x6a4427,5);for(let i=0;i<4;i++){const m=nd(M,-.7+i*.46,.92,-2.05,1.45);ek('sil',m,.24,.8,.24,0xe9d4a4,5);ek('sil',nd(m,0,.3,0),.27,.1,.27,0xb8323a,12);ek('sil',nd(m,0,.72,0),.3,.16,.3,0xf4ecd8,12)}
 /* mızraklık ve kalkanlar */{const m=nd(M,5,0,-1.2,0,-.4);for(const e of[-1,1])ek('sil',nd(m,e*1.1,0,0),.14,1.5,.14,0x6a4427,5);ek('sil',nd(m,-1.15,1.25,0,0,0,-1.5708),.11,2.3,.11,0x8a5a34,5);for(let i=0;i<5;i++){const n=nd(m,-.9+i*.45,0,.28,-.2);ek('sil',n,.07,2.5,.07,0x9a683e,5);ek('siv',nd(n,0,2.45,0),.17,.45,.1,0xdfe8ec,7)}for(const e of[-1,1]){const n=nd(m,e*.55,.5,.42,1.35);ek('sil',n,.95,.08,.95,c,12);ek('sil',nd(n,0,.06,0),.7,.05,.7,A,7);ek('kure',nd(n,0,.06,0),.26,.16,.26,0xdfe8ec,7)}}
}
function meyMalYig(L,x0,z0,r0){const n=Math.min(8,L.length);if(!n)return;const y0=yk(x0,z0);ek('kutu',nd(I,x0,y0+.04,z0,0,r0),3.4,.08,2.2,0x7a4c2a,5);for(let i=0;i<n;i++){const a=i<5?((i%3)-1)*.95:((i-5)%2-.5)*.95,b=i<5?(Math.floor(i/3)-.5)*.82:0,h9=i<5?.08:.66,c=cos(r0),s=sin(r0),x=x0+a*c+b*s,z=z0-a*s+b*c;tane(nd(I,x,yk(x,z)+h9,z,0,r0+i*1.2),L[i],1.02)}}
function meyKamp(){const bizM=(()=>{if(S?.kervan?.biz?.length)return S.kervan.biz;const l=[];for(const D of[G?.mal,G?.kyn?.dep])for(const[m,v]of Object.entries(D||{}))if(MAL[m]&&!MAL[m].kl)for(let i=0;i<Math.min(3,Math.floor(v.n||0))&&l.length<12;i++)l.push(m);return l})(),
 dusM=S?(S.kMal??=(S.kervan?.dus?.length?S.kervan.dus.slice(0,12):Array.from({length:6},(_,i)=>MEYGNM[(Math.floor(BG[2]||0)+i*3+ri(0,2))%MEYGNM.length]))):[];
 for(const y of[1,0]){const g=y?1:-1,c=y?0x2468a0:0xa8303a,r=y?PI:0;for(let i=-2;i<3;i++)meyOtag(i*16,g*(84+(i&1)*3),r+i*.06*g,c,i?1.12:1.4,y&&Math.abs(i)<2?0:1);for(const x of DSX)meyTezgah(x,g*(DSZ+2),y,c,y?0:1);
  const M=y?bizM:dusM;if(M.length){meyMalYig(M.slice(0,6),-9,g*79.5,r+.2);if(M.length>6)meyMalYig(M.slice(6,12),9,g*79.5,r-.2)}}}
/* küçük haritada ok alınan yer */
{const _h=meyHrt;meyHrt=function(){_h();const e=$('myh');if(!e||MEYHN%3||S.il===1)return;const b=S.T[0],[x,z0]=dsYer(b),z=z0-(b.yan?6:-6),c=cos(P.az),s=sin(P.az),a=x-b.x,d=z-b.z;let X=(a*c-d*s)*1.45,Y=(a*s+d*c)*1.45;const l=Math.hypot(X,Y);if(l>70){X*=70/l;Y*=70/l}const g=e.getContext('2d'),az=b.okM&&meyOkV(b)<(b.okM+b.atM)*.25,k=az?1+.22*sin(KAM.Z*6):1;g.save();g.translate(88+X,88+Y);g.scale(k,k);g.fillStyle=az?'#ffd35a':'#f4ead0';g.strokeStyle='#0a1c1e';g.lineWidth=3;g.beginPath();g.moveTo(0,-12);g.lineTo(12,9);g.lineTo(-12,9);g.closePath();g.stroke();g.fill();g.fillStyle='#0a1c1e';g.beginPath();g.moveTo(0,-2);g.lineTo(4,9);g.lineTo(-4,9);g.fill();g.restore()}}
/* üstteki yazı: destek ne yapıyor */
const dsYazi=B=>B.olu||S.il===1?'':B.dsD===1&&B.yd?dsOk(B)?B.dep?`Ok alıyorsun (${meyOkV(B)}, çadırda ${meyOkDep(B)})`:`Ok alıyorsun, ${meyOkV(B)}`:'':B.dsD===2&&dsOk(B)?'Düşman vururken ok gelmez':'';
