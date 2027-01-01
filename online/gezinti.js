/* Düşman takımları haritada devriye gezer (3101G). Yol, takımın kimliğinden ve doğduğu yerden hesaplanır, saate bağlıdır:
   aynı haritadaki herkes takımı aynı yerde görür, ayrıca ileti gerekmez. Görünmeyen takım da aynı yolda ilerler */
const GZHIZ=[3,3.1,3.3,3.5,1.9];/* türüne göre yürüyüş hızı, metre/saniye */
function gzYol(e){if(e.gzy)return e.gzy;let s=7;for(const c of e.id+'')s=(s*31+c.charCodeAt(0))%99991;const r=()=>(s=(s*16807+11)%2147483647)/2147483647,[X,Z]=e.ev0??=[...e.ev],uy=(x,z)=>Math.hypot(x,z)<EHR-22&&!EHKM.some(k=>Math.hypot(k.x-x,k.z-z)<46)&&!EHYER.some(k=>Math.hypot(k.x-x,k.z-z)<k.r+7),
 /* iki durak arası da boş olsun */ara=(a,b)=>{for(let u=.1;u<=1;u+=.1)if(!uy(lp(a[0],b[0],u),lp(a[1],b[1],u)))return 0;return 1},L=[[X,Z]],n=e.rs?4:5+Math.floor(r()*3);let a=r()*6.28;const yn=r()<.5?-1:1;
 for(let i=1;i<n;i++)for(let k=0;k<8;k++){const b=a+yn*(i/n*6.28+rrS(r,-.35,.35)),R=e.rs?10+r()*8:26+r()*44,q=[X+cos(b)*R,Z+sin(b)*R];if(ara(L.at(-1),q)){L.push(q);break}}
 while(L.length>2&&!ara(L.at(-1),L[0]))L.pop();const P=[];let t=0;L.forEach((q,i)=>{const w=L[(i+1)%L.length],d=Math.hypot(w[0]-q[0],w[1]-q[1]),b=1.5+r()*4,y=d/GZHIZ[e.tip];P.push({a:q,b:w,t0:t,bk:b,y});t+=b+y});return e.gzy={P,t:Math.max(t,1),f:r()*t}}
const rrS=(r,a,b)=>a+r()*(b-a);
function gzYer(e,ek=0){const y=gzYol(e),t=((Date.now()/1000+ek+y.f)%y.t+y.t)%y.t;let q=y.P[0];for(const p of y.P)if(p.t0<=t)q=p;const u=q.y?kl((t-q.t0-q.bk)/q.y):0;return[lp(q.a[0],q.b[0],u),lp(q.a[1],q.b[1],u)]}
/* canlı takım: kavga yoksa devriye noktasının peşinden sakin sakin yürür */
{const _d=ehDusun;ehDusun=function(T){const e=T.e9;if(!e?.npc)return _d(T);e.ev=gzYer(e);e.gz=gzYer(e,1.6);_d(T);if(T.hedef)T.yv=null;else{const g=T.dn9?e.ev:e.gz,d=Math.hypot(g[0]-T.x,g[1]-T.z);T.hd=d>1.3?g:null;T.yv=d>14?6:GZHIZ[e.tip]*(d>6?1.45:1.12);T.ds=Math.min(T.ds,.3)}}}
/* uzaktaki takım: aynı yolda, kavgadaysa durur */
{const _u=ehUzak;ehUzak=function(e,dt){if(!e.npc||e.olu||e.T)return _u(e,dt);if(!e.sn9||S.t-e.sn9>6)e.can=Math.min(1,e.can+dt*.03);if(e.sn9&&S.t-e.sn9<4)return;const[x,z]=gzYer(e);ehGit(e,x,z,Math.hypot(x-e.x,z-e.z)>60?60:GZHIZ[e.tip]*1.5,dt)}}
