/* Sokağın zenginliğe, üne, korkuya ve parasızlığa tepkisi. Metinler tepkimetin.js içinde. */
const esk=v=>v>=75?4:v>=50?3:v>=28?2:v>=12?1:0;
/* z zenginlik 0-4, n ün, g korku, a altın, s güven, d hayvan süsü */
function tpS(){const s=G.sehir,q=G.sn?.[s]||{nam:0,golge:0,soz:0},k=Math.max(gyL('kaftan'),gyL('bas')-1,gyL('kilic')-2),d=Math.max(gyL('ortu'),gyL('at'));return{z:Math.min(4,Math.max(k,k>0||G.altin>1500?(G.altin>12000?3:G.altin>4000?2:G.altin>1200?1:0):0)),n:esk(q.nam),g:esk(q.golge),s:esk(q.soz),a:G.altin,d}}
let TEP=null,TPT={l:6,o:rr(14,30),s:''},TPC=[];
const tpBos=()=>mod==='sehir'&&!kilit&&!GR&&!KG&&!KL&&!BKS&&!IC&&!TEP&&!geceMi()&&$('panel').hidden&&$('kart').hidden&&G.ist.sefer>0&&!rhVar();
function tpLaf(q){const o=[];if(q.g>1)o.push(['gol',q.g,q.g*2]);if(q.z)o.push(['zen',q.z,q.z*1.5]);if(q.n)o.push(['nam',q.n,q.n*1.7]);if(q.a<50&&!q.z)o.push(['fak',0,3]);if(q.s>1)o.push(['soz',0,1.2]);if(q.d>1)o.push(['dev',0,1.6]);if(q.z>2&&q.g>2)o.push(['iki',0,1]);if(!o.length)return null;let r=Math.random()*o.reduce((a,x)=>a+x[2],0);for(const[k,l,w]of o)if((r-=w)<=0)return yeni('tp'+k+l,l?TPL[k][l]:TPL[k]);return null}
function tpAdim(dt){if(!tpBos())return;const q=tpS(),yk2=Math.max(q.z,q.n);
 if(TPT.s!==G.sehir){TPT.s=G.sehir;TPT.l=5;TPT.o=rr(16,34);TPC=[];tpKapi(q)}
 /* yanından geçerken: selam, eğilme, kaçma */
 if(q.g>1||yk2>0)for(const w of HALK){if(w.o&&w.o!=='m'||w.duk||w.tpz>KAM.Z)continue;const dx=P.x-w.x,dz=P.z-w.z,d=Math.hypot(dx,dz);if(d>(q.g>1?6:5)||d<1.4)continue;w.tpz=KAM.Z+rr(14,26);
  if(q.g>yk2){/* korkan uzaklaşır */const a=Math.atan2(-dx,-dz)+rr(-.5,.5),x=w.x+sin(a)*7,z=w.z+cos(a)*7;if((!PS||planAc(x,z)>.6)&&plAcik2(w.x,w.z,x,z)){w.tx=x;w.tz=z;w.b=0;w.tpk=KAM.Z+3}}
  else if(Math.random()<.22+yk2*.17){w.b=1.5+yk2*.35;w.ry=Math.atan2(dx,dz);w.tpe=KAM.Z+w.b;w.tpt=yk2>3?2:q.n>q.z?1:0}}
 /* laf */
 if((TPT.l-=dt)<0){TPT.l=rr(15,27);const w=HALK.filter(w=>{const d=Math.hypot(w.x-P.x,w.z-P.z);return d>1.5&&d<9}).sort((a,b)=>Math.hypot(a.x-P.x,a.z-P.z)-Math.hypot(b.x-P.x,b.z-P.z))[0],l=w&&tpLaf(q);if(l){w.b=Math.max(w.b||0,2.4);w.ry=Math.atan2(P.x-w.x,P.z-w.z);balon(w.x,2.75,w.z,l,2.4+l.length*.055,'','tep')}else TPT.l=3}
 /* ünlünün peşine çocuk takılır */
 const n=q.g>q.n?0:[0,0,1,2,3][q.n];while(TPC.length<n){const a=P.ry+PI+rr(-.8,.8);TPC.push({x:P.x+sin(a)*9,z:P.z+cos(a)*9,f:0,w:0,ry:0,i:TPC.length})}if(TPC.length>n)TPC.length=n;
 for(const c of TPC){const a=P.ry+PI+(c.i-(n-1)/2)*.75,tx=P.x+sin(a)*(2.4+c.i*.3),tz=P.z+cos(a)*(2.4+c.i*.3),dx=tx-c.x,dz=tz-c.z,d=Math.hypot(dx,dz);if(d>16){c.x=tx;c.z=tz}const v=d>.5?Math.min(7.4,2+d*2.2):0;if(v){c.x+=dx/d*v*dt;c.z+=dz/d*v*dt;c.ry=Math.atan2(dx,dz);carp2(c,.35);kutCarp(c,.35);if(PS)plSinir(c,.35)}else c.ry=Math.atan2(P.x-c.x,P.z-c.z);c.w=lp(c.w,v?1:0,Math.min(1,dt*8));c.f+=v*dt*2.4}
 /* yanına biri gelir: iki günde bir, şehir başına en çok bir */
 if((TPT.o-=dt)<0){TPT.o=rr(30,55);if(olG()-(G.tpg??-9)>=2&&!yakin)tpGel(q)}}
const plAcik2=(a,b,c,d)=>typeof plAcik==='function'&&PS?plAcik(a,b,c,d):true;
function tpKapi(q){if(q.g>2)pop(yeni('tkg',TPK.gol),'#ff9aa8','hbr');else if(q.n>1)pop(yeni('tkn'+q.n,TPK.nam[q.n]),'#ffe29a','hbr');else if(q.z>1)pop(yeni('tkz',TPK.zen),'#ffe29a','hbr')}
async function tpGel(q){const l=TPO.filter(o=>o.k(q)&&olG()-(olT().g[o.id]??-99)>24);if(!l.length)return;const o=sec(l);let n=null;for(let i=0;i<24&&!n;i++){const a=P.ry+rr(-1.1,1.1)*(1+i/12),r=rr(6,10),x=P.x+sin(a)*r,z=P.z+cos(a)*r;if((!PS||planAc(x,z)>.7)&&plAcik2(x,z,P.x,P.z))n=[x,z]}if(!n)return;
 G.tpg=olG();TEP={o,x:n[0],z:n[1],ry:0,f:0,w:1,t:0,g:0}}
/* konuşma kamerası: ikisi de kartın üstünde, yandan */
function tepKam(){const e=TEP,mx=(P.x+e.x)/2,mz=(P.z+e.z)/2,a=Math.atan2(e.x-P.x,e.z-P.z),dik=innerHeight>innerWidth,D=dik?6.4:5.2;let y=e.yn;if(!y){const ac=s=>{let k=0;for(let u=1;u<=D;u+=.6){const x=mx+sin(a+s*1.35)*u,z=mz+cos(a+s*1.35)*u;if((!PS||planAc(x,z)>.3)&&!KUT.some(q=>abs(q[0]-x)<q[2]+.3&&abs(q[1]-z)<q[3]+.3)&&!CRP.some(c=>Math.hypot(c[0]-x,c[1]-z)<c[2]+.3))k++;else break}return k};y=e.yn=ac(1)>=ac(-1)?1:-1;e.kd=Math.max(2.6,Math.min(D,ac(y)*.6+.4))}
 const r=a+y*1.35,d=e.kd;return[[mx+sin(r)*d,1.9+d*.1,mz+cos(r)*d],[mx,.95-(kilit?d*.17:0),mz]]}
function tepYuru(dt){const e=TEP;if(!e)return;e.t+=dt;if(mod!=='sehir'||KG||KL||GR){TEP=null;return}const dx=P.x-e.x,dz=P.z-e.z,d=Math.hypot(dx,dz);
 if(e.g===2){const v=2.2*dt;e.x+=sin(e.ry)*v;e.z+=cos(e.ry)*v;e.f+=v*3;e.w=.8;if((e.s-=dt)<0)TEP=null;return}
 if(e.g===1){e.w=lp(e.w,0,Math.min(1,dt*9));return}e.ry=Math.atan2(dx,dz);if(d>2){const v=Math.min(6.2,3+d*.3)*dt;e.x+=dx/d*v;e.z+=dz/d*v;e.f+=v*2.6;carp2(e,.4);kutCarp(e,.4);if(e.t>14)TEP=null}
 else if(!kilit&&$('panel').hidden&&$('kart').hidden){e.g=1;P.w=0;P.ry=Math.atan2(-dx,-dz);(async()=>{try{await olOyna(e.o)}finally{if(TEP===e){e.g=2;e.s=2.6;e.ry+=PI+rr(-.5,.5)}hud()}})()}}
{const _s=sehirAdim;sehirAdim=function(dt){_s(dt);tpAdim(dt);tepYuru(dt)}}
{const _c=sehirCiz;sehirCiz=function(...a){_c(...a);if(geceMi()||GR)return;const Z=KAM.Z;for(const c of TPC)if(!KG&&!KL&&!BKS&&$('panel').hidden)koylu(c.x,Math.max(0,sin(Z*5+c.i*2))*.12*(1-c.w),c.z,c.ry,c.i*2+1,{s:.72-c.i*.04,f:c.f,w:c.w*1.1,sak:0,b:'t',kad:c.i===1,kol:c.w>.3?undefined:-2.6+sin(Z*7+c.i)*.4,konus:1,bk:[0xb8143a,0xe7c24f,0x2f5d8c][c.i]});
 if(TEP){const e=TEP,c=e.o.t==='cocuk';koylu(e.x,0,e.z,e.ry,e.o.id.length+e.o.id.charCodeAt(3),{f:e.f,w:e.w,...(c?{s:.74,sak:0,b:'t'}:{}),kad:e.o.t==='kadin',konus:e.g===1&&sin(Z*1.7)>-.2,...(e.g===1?{kol:-.9+sin(Z*2.4)*.35,dir:-1.1}:e.g===0?{kol:-2.5+sin(Z*8)*.3,dir:-.3}:{})})}}}
