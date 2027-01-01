/* Komutan: kaftanın üstüne giyilen tek parça zırh (komutanveri.js), dalgalanan pelerin, kılıcın savruluş izi.
   insan.js o.zrh görürse buradaki parçaları kemiklere takar. o.zrh={c:takım rengi, bas:miğfer mi, k:kademe} */
{const D=MO.i,co=(s,T)=>{const q=atob(s),u=new Uint8Array(q.length);for(let i=0;i<u.length;i++)u[i]=q.charCodeAt(i);return T?new T(u.buffer):u.buffer};for(const p in KMTV){const[nv,ni,v,i]=KMTV[p];D.par[p]={nv,ni,v:new DataView(co(v)),i:co(i,Uint16Array)};delete KMTV[p]}}
const zrhM=(p,kr,m,o)=>{p+=IU?'_':'';mek('z'+p+(kr<0?'':kr),MO.i,p,kr,m,1,1,1,o.zrh.c,59)},
 /* şehir zırhı (zirh.js): o.zrh.z={bas,gov,kol,bac: şehir harfi}. yl: eksik parçanın yerine komutan zırhı konmaz, as: askerin sade örgüsü, sade: pelerinsiz */
 zrhP=(p,kr,m,o)=>{p+=o.zrh.as?'0':IU?'_':'';if(!MO.i.par['z'+p])return;mek('z'+p+(kr<0?'':kr),MO.i,'z'+p,kr,m,1,1,1,o.zrh.c,59)},
 zrhKol=(o,y,i,m)=>{const q=o.zrh.z?.kol;q?zrhP(q+(i?'k':'o')+y,-1,m,o):o.zrh.yl||zrhM((i?'zk':'zo')+y,-1,m,o)},
 zrhGov=(o,kr,t)=>{const{z={},yl}=o.zrh;z.gov?zrhP(z.gov+'g',kr,t,o):yl||zrhM('zg',kr,t,o);if(z.bac){zrhP(z.bac+'e',kr,t,o);zrhP(z.bac+'b',kr,t,o)}else yl||zrhM('ze',kr,t,o)};
/* pelerin: omuzdan iner, atın sağrısına yayılır. Dalga kareleri bir kere kurulur. dur 12, kos 12 */
const PLNX=26,PLNY=24,PLN={};
function plnKur(){const ix=[],n=(PLNX+1)*(PLNY+1),I2=(i,j,s)=>s*n+j*(PLNX+1)+i;for(let s=0;s<2;s++)for(let j=0;j<PLNY;j++)for(let i=0;i<PLNX;i++){const a=I2(i,j,s),b=I2(i+1,j,s),c=I2(i,j+1,s),d=I2(i+1,j+1,s);s?ix.push(a,b,c,b,d,c):ix.push(a,c,b,b,c,d)}PLN.i=new Uint16Array(ix)}
function plnKare(kos,q){const n=(PLNX+1)*(PLNY+1),A=new ArrayBuffer(n*56),F=new Float32Array(A),U=new Uint8Array(A),f=q/12*2*PI,T=(u,v)=>{/* u: -1..1 en, v: 0..1 boy */const a=u*(1.32-.42*v),r=.315+v*(kos?.13:.2),kv=sin(u*7.5+v*1.5)*.028*v+sin(u*13+1)*.01*v,dl=(kos?.1:.022)*v*sin(v*5.2-f+u*.9),L=.98*v,eg=kos?.95:.42,e=eg*ys(.1,.75,v),y=.9-.045*Math.abs(u)**2.5-L*cos(e*.8)*.86,z=-(cos(a)*(r+kv))-L*sin(e)*.72;return[sin(a)*(r+kv)*1.02,y+dl*.8,z-dl]},
 D=(u,v)=>{const a=T(u-.01,v),b=T(u+.01,v),c=T(u,Math.max(0,v-.01)),d=T(u,v+.01),x=b.map((q,i)=>q-a[i]),y=d.map((q,i)=>q-c[i]);return nrm([x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]])};
 for(let s=0;s<2;s++)for(let j=0;j<=PLNY;j++)for(let i=0;i<=PLNX;i++){const o=s*n+j*(PLNX+1)+i,u=i/PLNX*2-1,v=j/PLNY,p=T(u,v),N=D(u,v),g=s?-1:1,w=s?.012:0;for(let k=0;k<3;k++){F[o*7+k]=p[k]+N[k]*w*-1;F[o*7+3+k]=N[k]*g}
  /* dış yüz arma işli kumaş (arma.js), iç yüz krem astar */const c=s?[196,172,128,12]:[Math.round((1-u)*127.5),Math.round((1-v)*255),0,56];U.set(c,o*28+24)}return A}
function plnCiz(cm,o,w,Z){if(!PLN.i)plnKur();const kos=w>.45,q=((Math.floor(Z*(kos?20:6))%12)+12)%12,k='pln'+(kos?'k':'d')+q;if(!vb[k]){const A=plnKare(kos,q),v=vb[k]=gl.createBuffer();gl.bindVertexArray(null);gl.bindBuffer(gl.ARRAY_BUFFER,v);gl.bufferData(gl.ARRAY_BUFFER,A,gl.STATIC_DRAW);v.n=PLN.i.length;if(PLN.ib)v.ib=PLN.ib;else{sira(k,PLN.i);PLN.ib=v.ib}}ek(k,cm,1,1,1,armaR(o.zrh.ar||'ben'),59)}
/* miğferin tüyleri rüzgârla oynar */
const zrhBas=(o,H,uz)=>{const q=o.zrh.z?.bas;if(q)return zrBas(q,o,H,uz);zrhM('zb',-1,H,o);if(!uz)for(let i=0;i<3;i++){const a=(i-1)*.42;tuy(nd(H,sin(a)*.1,1.55,.5,-.35,0,-a),[o.zrh.c,0xffffff,o.zrh.c][i],i===1?.62:.5,1.25)}};
/* ---------- komutanın savaştaki duruşu ---------- */
const KMTC=T=>T.rk9?T.rk9:T.ben?T.zr?.k||0xf0b428:T.yan?0x2f86d8:0xc8283a;
function kmtPoz(T,u,Z,c){return slPoz(T,u,Z,kmtPoz0(T,u,Z,c))}
function kmtPoz0(T,u,Z,c){const d=(S.t-(u.vt??-9))/.72,v=d<1&&d>=0,k=1+(Math.floor(u.vt*7)&1),b0=VRS9.bD[0],q=meyBasPoz(T,{}),zrh={c,bas:T.ben?0:1,ar:T.ben?T.pl||'ben':T.yan?'dost':'rakip',z:T.zr?.z},o={kare:v?vurK('bV'+k,d):b0+(Math.floor(Z*3+u.x*0)%10+10)%10,ks:1.28,sb:1.8,e:'kil',zrh};
 /* vururken eyerden kalkar, vuruşun yönüne yüklenir */if(v){const g=ys(0,.3,d)*(1-ys(.3,.5,d)),i=ys(.32,.52,d)*(1-ys(.7,1,d));o.eg=-.24*g+.42*i;o.don=(k>1?-1:1)*(.55*g-.6*i);o.klk=.1*g+.05*i}
 return Object.keys(q).length?{...q,ks:1.28,sb:1.8,e:'kil',sag:1,zrh}:o}
/* kılıcın geçtiği yerde kalan parlak iz */
let KLJM=null;function kmtIz(T,u){const d=(S.t-(u.vt??-9))/.72,L=u.iz9??=[];if(!KLJM||d<0||d>.85){L.length=0;KLJM=null;return}const a=nd(KLJM,0,.35,-.03),b=nd(KLJM,0,1.12,-.2);KLJM=null;if(!L.length||L.at(-1).t<S.t)L.push({t:S.t,a:a.slice(9),b:b.slice(9)});while(L.length>7)L.shift();if(d<.3)return;for(let i=1;i<L.length;i++){const p=L[i-1],q=L[i],v0=(i-1)/(L.length-1),v1=i/(L.length-1);if(Math.hypot(...p.b.map((v,j)=>v-q.b[j]))>5)continue;meyI4([...p.a,-.75,v0],[...p.b,.12,v0],[...q.a,-.75,v1],[...q.b,.12,v1],T.ben?0xfff0b8:0xffffff,.75,1,0)}}
