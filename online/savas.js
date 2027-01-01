/* Savaşın görünen yüzü. Kimin kazanacağına karışmaz: hasar toplamı aynı kalır, yalnız vuruşun indiği ana (.17 sn sonraya) alınır.
   svVur/svOk: vuruş ve ok (oyun.js savasAdim çağırır). svCiz: asker çizimi. svSon(z): savaş bitince sevinç ve ganimet, ya da yağma.
   Kalkanlı vuruşların %40'ını karşılar: karşılanan yarım, karşılanmayan 4/3 hasar, ortalaması 1. */
const SVI=.17,SVT=.6,svY=(x,z)=>yk(x,z),svKal=o=>!o.ok&&!o.m&&(!o.gz?.e||o.gz.kal);
let SVD=null;/* hasar yönü */
function svVur(o,h,g){o.vt=S.t;const e=o.gz?.e;o.vk=e==='miz'?2:e==='bal'?0:(o.vk==null?ri(0,1):(o.vk+1)%3);(S.vq??=[]).push({t:S.t+SVI,o,h,g})}
function svIn(h,g,x,z,kg){if(h.olu)return;const kal=svKal(h)&&!(S.kese&&h.al)&&!S.kac,kr=kal&&Math.random()<.4;if(kal)g*=kr?.5:4/3;const r=Math.atan2(h.x-x,h.z-z);SVD=[r,kr?.3:kg];if(kr){h.bt=S.t;h.kr8=1}hasar(h,g);SVD=null;if(kr&&!h.olu)h.ac=0}
function svOk(q){svIn(q.h,q.g,q.a[0],q.a[2],.5);const h=q.h;if((h.sp??=[]).length<3)h.sp.push([Math.atan2(q.a[0]-h.x,q.a[2]-h.z)-h.ry,rr(.55,.85),h.bt===S.t?1:0])}
{const _h=hasar;hasar=function(o,g,...a){const d=SVD||[Math.atan2(o.x-P.x,o.z-P.z),1.3],ol=o.olu;o.ky=d[0];o.kt=S.t;o.kg=d[1];_h(o,g,...a);const y=svY(o.x,o.z)+(o.m?1.9:1.05);S.yz=(S.yz||[]).filter(q=>S.t-q.t<.16);S.yz.push({x:o.x-sin(d[0])*.35,y,z:o.z-cos(d[0])*.35,t:S.t,s:d[1]>.4?1:.6,k:d[1]<=.3});if(o.olu&&!ol)svOldu(o)}}
/* yere düşen silah, kalkan; sahipsiz kalan at */
function svDus(o,e,kal,vy=4){const y=svY(o.x,o.z)+(o.m?1.9:1);(S.dp??=[]).push({e,kal,k:o.gz?.gy?.kr||(o.b?0x0e7f86:0x5c1424),x:o.x,y,z:o.z,vx:sin(o.ky||0)*rr(1,2.6)+rr(-1.5,1.5),vz:cos(o.ky||0)*rr(1,2.6)+rr(-1.5,1.5),vy:rr(.7,1.1)*vy,r:rr(0,6),q:rr(8,14)})}
const svSil=o=>o.ok?'yay':o.gz?.e||'kil';
function svOldu(o){o.fl=o.can<-14||o.kg>1?1:0;if(!o.br8){o.br8=1;svDus(o,svSil(o),0,5);if(svKal(o))svDus(o,0,1,4)}if(o.m)(S.at8??=[]).push({x:o.x,z:o.z,r:o.ry,f:o.f,t:0,c:o.gz?.dv?'deve':o.b?0x5a3a22:0x2c1a14,y:rr(-1,1)});if(o.b&&o.a)S.ah=S.t}
/* başlamadan önce bağırış, sonra hücum. Bitince sevinç ya da kaçış */
{const _a=savasAdim;savasAdim=function(dt){const s=S;if(!s)return;s.Tz=(s.Tz||0)+dt;s.p0??={x:P.x,z:P.z};if(!s.g.giris&&(s.hz||0)<1.5&&!s.bit){s.hz=(s.hz||0)+dt;for(const o of s.e){o.w=0;o.sal=0}if(s.hz>=1.5){ses('at');for(const o of s.e)tz(o.x,svY(o.x,o.z)+.1,o.z,2,.8);KAM.sar=.12}else if(!s.hs&&s.hz>.35){s.hs=1;ses('davul')}return}
 _a(dt);if(!S)return;const d=s.dn>0?dt*.12:dt;if(s.vq?.length){const l=s.vq.filter(q=>q.t<=s.t);s.vq=s.vq.filter(q=>q.t>s.t);for(const q of l)if(!s.bit||s.sn==null)svIn(q.h,q.g,q.o.x,q.o.z,q.o.m?1.15:q.o.gz?.e==='bal'?1:.8)}
 for(const q of s.dp||[]){if(q.yr)continue;q.vy-=13*d;q.x+=q.vx*d;q.z+=q.vz*d;q.y+=q.vy*d;q.r+=q.q*d;const y=svY(q.x,q.z)+.06;if(q.y<y){q.y=y;if(q.vy<-2.4){q.vy*=-.32;q.vx*=.4;q.vz*=.4;q.q*=.4}else q.yr=1}}
 for(const q of s.at8||[]){q.t+=d;const v=q.t<.5?1.5:8.5;q.r+=q.y*d*(q.t<1.4?1.5:.1);q.x+=sin(q.r)*v*d;q.z+=cos(q.r)*v*d;q.f+=v*d*1.3;if(q.t>.5&&Math.random()<.2)tz(q.x,svY(q.x,q.z)+.1,q.z,1,.5)}
 if(s.at8)s.at8=s.at8.filter(q=>Math.hypot(q.x,q.z)<46);
 if(!s.bit)for(const o of s.e)if(!o.b&&!o.olu&&(s.kac||o.kc8&&s.kc8)){if(!o.br8){o.br8=1;o.ky=o.ry;svDus(o,svSil(o),0,5);if(svKal(o))svDus(o,0,1)}if(Math.random()<d*5)pt(o.x+rr(-.3,.3),svY(o.x,o.z)+(o.m?2.7:1.7),o.z,rr(-1,1),1.6,rr(-1,1),.5,.09,0x9fdcff,1,7);if(Math.random()<d*5)tz(o.x,svY(o.x,o.z)+.1,o.z,1,.5)}
 if(s.ck)for(const o of s.e)if(o.b&&!o.olu){const a=Math.atan2(s.p0.x-o.x,s.p0.z+14-o.z);o.ry=a;o.x+=sin(a)*6.5*dt;o.z+=cos(a)*6.5*dt;o.f+=dt*11;o.w=1}
 if(s.sn)svSonAdim(s.sn,dt)}}
{const _c=cekil;cekil=function(){const s=S,r=_c();if(s&&s.bit&&!s.sn&&!s.g.izle)s.ck=1;return r}}
/* ---------- bitiş sahnesi ---------- */
function svSon(z){const s=S,ol=s.e.filter(o=>!o.b&&o.olu&&o.olu!==-99),bz=s.e.filter(o=>o.b===(z?1:0)&&!o.olu);let cx=0,cz=0;const l=bz.length?bz:s.e.filter(o=>o.b);for(const o of l){cx+=o.x/l.length;cz+=o.z/l.length}
 /* zaferde sahne en çok düşenin olduğu yerde kurulur; uzaktakiler kesmede yanaşır */
 if(z){if(ol.length){let en=-1,q0=ol[0];for(const q of ol){const k=ol.filter(p=>Math.hypot(p.x-q.x,p.z-q.z)<4).length-Math.hypot(q.x-cx,q.z-cz)*.02;if(k>en){en=k;q0=q}}cx=q0.x+sin(q0.ky||0)*1.2;cz=q0.z+cos(q0.ky||0)*1.2}const a0=Math.atan2(s.p0.x-cx,s.p0.z-cz);let at9=0;bz.forEach((o,i)=>{if(o.m){/* atlı kameranın karşısında, arkada durur */const a=a0+.95+PI+(at9&1?-1:1)*Math.ceil(at9/2)*.55;at9++;o.x=cx+sin(a)*3.6;o.z=cz+cos(a)*3.6;o.ry=a+PI}else if(Math.hypot(o.x-cx,o.z-cz)>4.2){const a=a0+PI+(i-(bz.length-1)/2)*.62,d=3+(i&1)*1.3;o.x=cx+sin(a)*d;o.z=cz+cos(a)*d;o.ry=a+PI}})}KAM.zip=1;s.at8=null;
 return new Promise(r=>{const n=s.sn={t:0,z,r,son:z?(ol.length?5.3:2.6):3.5,cx,cz,tut:0,uc:[]};if(z){const a=Math.atan2(s.p0.x-cx,s.p0.z-cz);n.px=cx+sin(a)*3.1;n.pz=cz+cos(a)*3.1;n.x0=cx+sin(a)*13;n.z0=cz+cos(a)*13;const bo=ol.filter(q=>Math.hypot(q.x-cx,q.z-cz)<6);for(const o of bz.slice().sort((a,b)=>(a.m?1:0)-(b.m?1:0))){if(o.m&&bz.some(q=>!q.m))continue;bo.sort((p,q)=>Math.hypot(p.x-o.x,p.z-o.z)-Math.hypot(q.x-o.x,q.z-o.z));const q=bo.shift();if(q)o.gn={o:q,x:q.x+sin(q.ky||0)*1.2,z:q.z+cos(q.ky||0)*1.2,t:0}}}
  else bz.sort((a,b)=>Math.hypot(a.x-s.p0.x,a.z-s.p0.z)-Math.hypot(b.x-s.p0.x,b.z-s.p0.z)).slice(0,4).forEach((o,i)=>{o.gn={x:s.p0.x-3.4-(i%Math.max(1,Math.min(4,G.hay.length)))*2.7+rr(-.8,.8),z:s.p0.z-.6,t:0};o.x=lp(o.gn.x,o.x,.4);o.z=lp(o.gn.z,o.z,.4)})})}
function svSonBit(){const n=S?.sn;if(n?.r){const r=n.r;n.r=null;r()}}
function svSonAdim(n,dt){const t=n.t+=dt,git=(o,x,z,v)=>{const dx=x-o.x,dz=z-o.z,d=Math.hypot(dx,dz);if(d<.35){o.w=0;return 1}o.ry=Math.atan2(dx,dz);const a=Math.min(d,v*dt);o.x+=sin(o.ry)*a;o.z+=cos(o.ry)*a;o.w=1;o.f+=a*1.7;return 0};
 if(n.z){const u=ys(.9,2.5,t);P.x=lp(n.x0,n.px,u);P.z=lp(n.z0,n.pz,u);P.ry=Math.atan2(n.cx-P.x,n.cz-P.z);P.f=(P.f||0)+(u>0&&u<1?dt*11:0);n.ko=u>0&&u<1}
 for(const o of S.e){const g=o.gn;if(!g||o.olu)continue;if(n.z){if(t<1.1)continue;if(!g.v){if(git(o,g.x,g.z,Math.max(5.5,Math.hypot(g.x-o.x,g.z-o.z)*1.4))){g.t+=dt;if(g.t>.5){g.v=1;g.t=0;ses('altin');const y=svY(o.x,o.z);for(let i=0;i<6;i++)pt(g.o.x+rr(-.3,.3),y+.4,g.o.z+rr(-.3,.3),rr(-.6,.6),rr(1.5,2.6),rr(-.6,.6),.5,.1,0xffd35a,1,6,0,1)}}}
   else if(g.v===1){o.ry=Math.atan2(P.x-o.x,P.z-o.z);o.w=0;if(t>2.55)g.t+=dt;if(g.t>.3&&!g.at){g.at=1;n.uc.push({a:[o.x,svY(o.x,o.z)+1.1,o.z],t:0})}}}
  else if(!g.v){if(git(o,g.x,g.z,7)){g.t+=dt;o.ry=0;if(g.t>.4){g.v=1;ses('vur');tz(o.x,svY(o.x,o.z)+.8,o.z,3,.7)}}}else{o.ry=-1.15;o.x+=sin(o.ry)*6*dt;o.z+=cos(o.ry)*6*dt;o.w=1;o.f+=dt*10}}
 for(const q of n.uc){q.t+=dt/.55;if(q.t>=1&&!q.b){q.b=1;n.tut++;n.tt=t;ses('altin');const y=svY(P.x,P.z);for(let i=0;i<5;i++)pt(P.x,y+1.1,P.z,rr(-1,1),rr(1,2.4),rr(-1,1),.5,.1,0xffd35a,1,6,0,1)}}
 if(t>n.son)svSonBit()}
addEventListener('pointerdown',()=>{if(S?.sn?.r&&S.sn.t>.6)svSonBit()},true);
/* kervanbaşı: düşen askere başını tutar, zaferde koşup keseleri kapar, yenilgide donakalır */
function svBen(y){const s=S,n=s.sn,Z=KAM.Z;if(n){if(n.z){const k=n.t-(n.tt||-9)<.35;oyuncu(P.x,y+(n.tut&&!n.ko?Math.abs(sin(Z*7))*.12:0),P.z,P.ry,n.ko?{f:P.f,w:1}:n.tut?{kol:-1.25-(k?.4:0),kol2:-1.25-(k?.4:0),dir:-.75,dir2:-.75,bas:-.12,konus:1,e:0}:{kol:-1.5,dir:-.4,kol2:-1.5,dir2:-.4,bas:-.1});for(let i=0;i<Math.min(6,n.tut);i++){const a=P.ry,q=(i%3-1)*.17;elKese([P.x+sin(a)*.55+cos(a)*q,y+.95+Math.floor(i/3)*.16,P.z+cos(a)*.55-sin(a)*q],1.05)}}else oyuncu(P.x,y,P.z,Math.atan2(-1,.1)+sin(Z*3)*.1,{kol:-2.75,dir:-1.9,kol2:-2.75,dir2:-1.9,ac:.7,ac2:.7,bas:.1+sin(Z*22)*.04,konus:1});return 1}
 const a=s.t-(s.ah??-9);if(a<1.2){oyuncu(P.x,y,P.z,P.ry,{kol:-2.7,dir:-1.9,kol2:-2.7,dir2:-1.9,ac:.7,ac2:.7,bas:.12,konus:1});return 1}
 if(!s.g.giris&&(s.hz||0)<1.5){const u=ys(.2,.5,s.hz||0);oyuncu(P.x,y,P.z,P.ry,{kol:lp(-.4,-2.3,u),dir:-.3,kol2:-.5,dir2:-1,konus:1});return 1}return 0}
/* ---------- asker ---------- */
function svPoz(o,Z){const t=S.t-(o.vt??-9);if(t>SVT)return{kol:-.85+sin(Z*2.2+o.x)*.06,dir:-.75};const g=ys(0,.1,t),v=ys(.1,SVI+.05,t),k=ys(.34,SVT,t),q=(a,b,c)=>lp(lp(lp(a,b,g),c,v),a,k);
 if(o.vk===2)return{kol:q(-.85,-.55,-1.5),dir:q(-.75,-1.9,-.02),don:q(0,.6,-.45),eg:q(0,-.12,.3)};
 if(o.vk===1)return{kol:q(-.85,-1.65,-1.35),dir:q(-.75,-.5,-.1),ac:q(.3,2.3,-.5),don:q(0,1,-.9),eg:q(0,0,.16)};
 return{kol:q(-.85,-3.05,-.3),dir:q(-.75,-1.1,-.08),don:q(0,.4,-.4),eg:q(0,-.2,.38)}}
function svCiz(o,cr,bar){if(o.olu===-99)return;const s=S,Z=KAM.Z,n=s.sn,hz=!s.g.giris&&(s.hz||0)<1.5,tk=s.t-(o.kt??-9),tv=s.t-(o.vt??-9),kac=!o.b&&(s.kac||o.kc8&&s.kc8)&&!s.bit,yag=!o.b&&s.kese&&o.al;
 const b={...(cr?{...ASK,k:cr[o.b?0:1]}:o.b?ASK:DUS),...(o.gz?.gy||{}),e:o.br8&&!o.b?0:svSil(o),kal:!o.ok&&(!o.gz?.e||o.gz.kal)&&!(o.br8&&!o.b),...(o.ok?(c=>({kol:-1.5+(c>1.35?.0:0),dir:-.1,kol2:-1.45,dir2:-.3-1.35*(1-ys(.2,1.1,c)),bas:0}))(o.w>.3||hz||s.bit?2:o.cd):svPoz(o,Z))};
 /* ölen: vurulduğu yöne savrulur, yerde bir seker */
 if(o.olu){const t=s.t-o.olu,U=o.fl?.6:.42,u=kl(t/U),y0=o.m?.95:0,L=(o.fl?2.3:1.1)*u+.25*ys(U,U+.25,t),x=o.x+sin(o.ky||0)*L,z=o.z+cos(o.ky||0)*L,h=(o.fl?1.3:.6)*4*u*(1-u)*.9+y0*(1-u*u)+.22*Math.max(0,sin(PI*kl((t-U)/.25)));if(t>U&&!o.yk8){o.yk8=1;tz(x,svY(x,z)+.1,z,4,1)}
  insan(x,svY(x,z)+h-(o.fl?4.33*.16*u:0),z,(o.ky||0)+PI,{...b,e:0,kal:0,yat:o.fl?lp(0,5.33,u):u,kol:-2.4*u,dir:-.3,kol2:-1.9*u,ac:.7,ac2:.8,bas:0,eg:0,don:0,w:0});
  if(t>U&&t<3.5)for(let i=0;i<3;i++){const a=Z*4+i*2.1;const bx=x+sin(o.ky||0)*1.35,bz=z+cos(o.ky||0)*1.35;ek('siv',nd(I,bx+sin(a)*.4,svY(bx,bz)+.75,bz+cos(a)*.4,Z*5,a),.12,.13,.12,0xffd84a,6)}return}
 /* sarsılma ve hamle: yalnız görüntü kayar */
 const sr=tk<.42?(o.kg||.8)*.55*ys(0,.07,tk)*(1-ys(.14,.42,tk)):0,hm=tv<SVT&&!o.ok?.5*ys(.05,SVI,tv)*(1-ys(.3,SVT,tv)):0,x=o.x+sin(o.ky||0)*sr+sin(o.ry)*hm,z=o.z+cos(o.ky||0)*sr+cos(o.ry)*hm;let y=svY(o.x,o.z),w=o.w;
 const tb=s.t-(o.bt??-9);if(tb<.4&&b.kal){const u=ys(0,.06,tb)*(1-ys(.24,.4,tb));b.kol2=lp(b.kol2??-.5,-1.55,u);b.dir2=lp(b.dir2??-.7,-.55,u);b.ac2=lp(.3,-.15,u);b.eg=lp(b.eg||0,.18,u);b.don=lp(b.don||0,-.35,u)}
 else if(tk<.36){const u=ys(0,.05,tk)*(1-ys(.16,.36,tk));b.bas=-.5*u;b.eg=lp(b.eg||0,-.5,u);if(tv>.25){b.kol=lp(b.kol,-.5,u);b.ac=lp(b.ac??.3,1.3,u)}if(!o.ok){b.kol2=lp(b.kol2??-.5,-.7,u);b.ac2=1.3*u}b.konus=1}
 else if(b.kal&&o.w<.3&&!hz){b.kol2=-1;b.dir2=-.9}
 if(hz){const q=.5+.5*sin(Z*(o.b?9:7)+o.x);if(o.ok){b.kol=-2.6;b.dir=-.2}else{b.kol=-2.75+q*.35;b.dir=-.25}b.kol2=o.b?-.9:-1.3-q*.3;b.dir2=-.9;b.konus=1;b.bas=-.18;y+=o.m?0:Math.max(0,sin(Z*8+o.x*2))*.14}
 if(kac){b.kol=-2.65+sin(Z*17+o.x)*.35;b.kol2=-2.65+sin(Z*17+o.z+1.6)*.35;b.dir=b.dir2=-.35;b.konus=1;b.eg=.12;b.bas=-.2;b.ac=b.ac2=.5}
 if(yag)Object.assign(b,{e:0,kal:0,eg:.75,kol:-1.5+sin(Z*12+o.x)*.4,dir:-.1,kol2:-1.4+sin(Z*11+o.z)*.4,dir2:-.1});
 const kz=s.bit&&(n?!!o.b===!!n.z:s.ck?!o.b:o.b);let ke=0;
 if(s.ck&&o.b){b.konus=1;b.kol=-.5;b.kol2=-.5}
 else if(kz){const g=o.gn;if(n&&g&&(n.z?n.t>1.1:1)&&!(n.z&&g.at)){if(n.z){b.e=0;b.kal=0;if(!g.v&&g.t>0){b.eg=.95*kl(g.t*5);b.kol=b.kol2=-1.5;b.dir=b.dir2=-.1}else if(g.v===1){const u=ys(0,.3,g.t);b.kol=lp(-1.3,-2.7,u);b.dir=-.3;b.kol2=-.5;ke=1}else{b.kol=b.kol2=undefined;b.dir=b.dir2=undefined}}else{if(!g.v){b.e=svSil(o);if(g.t>0)b.kol=b.kol2=-1.6}else{b.e='cuval';b.kal=0;b.eg=.25;b.kol=-2.5;b.dir=-1.5}}}
  else{b.kol=-2.8+sin(Z*8+o.x)*.2;b.dir=-.2;if(!b.kal&&!o.ok){b.kol2=-2.7+sin(Z*8+o.x+1)*.2;b.dir2=-.2}b.konus=1;b.bas=-.2;y+=o.m?0:Math.abs(sin(Z*7+o.x*2))*.28}}
 const m=o.m?atli(x,y,z,o.ry,o.f*.95,w*.95+.03,b,o.gz?.dv?'deve':o.b?0x5a3a22:0x2c1a14):insan(x,y,z,o.ry,{...b,f:o.f,w});if(ke)elKese([x+sin(o.ry)*.3,y+1.35,z+cos(o.ry)*.3],1.1);
 if(o.sp){const mm=nd(I,x,y+(o.m?.95:0),z,0,o.ry);for(const[r,h2]of o.sp){const d=nd(mm,sin(r)*.16,h2,cos(r)*.16,1.35,r);ek('sil',d,.04,.62,.04,0xe8d3a6);ek('kutu',nd(d,0,.56,0),.13,.14,.02,0xf4f0e4,12)}}
 /* savurmanın izi */
 if(!o.ok&&tv>.1&&tv<.27){const u=(tv-.1)/.17,mm=nd(I,x,y+(o.m?1.75:.95),z,0,o.ry);if(o.vk!==2)for(let i=0;i<14;i++){const p=u*1.4-i*.045;if(p<0||p>1)continue;const w2=1-i/14,a=lp(o.vk?1.5:-1.9,o.vk?-1.4:.7,p),r=o.vk?nd(mm,0,0,0,0,a):nd(mm,.22,.1,0,a);ek('kutu',nd(r,0,0,1.12),o.vk?.18:.03,o.vk?.03:.18,.04+.26*w2,0xffffff,6)}else for(let i=0;i<3;i++)ek('kutu',nd(mm,(i-1)*.12+.2,.02,1.25+u*.7),.025,.025,.5*(1-u*.5),0xffffff,6)}
 o.cg=lp(o.cg??o.mx,Math.max(0,o.can),.12);if(o.can<o.mx&&!s.sn&&!s.ck)bar(x,y+(o.m?3.0:2.2),z,kl(o.cg/o.mx),o.b?0x2fb86a:0xd2203c)}
/* yerdekiler, kervan malları, vuruş yıldızı, uçan keseler */
function svMalYig(L,x0,z0,r0){const n=Math.min(10,L.length);if(!n)return;const y0=svY(x0,z0);ek('kutu',nd(I,x0,y0+.04,z0,0,r0),3.2,.08,2.1,0x7a4c2a,5);for(let i=0;i<n;i++){const a=i<6?((i%3)-1)*.85:((i-6)%2-.5)*.9,b=i<6?(Math.floor(i/3)-.5)*.78:(i>7?.4:-.4),h9=i<6?.08:.62,c=cos(r0),s=sin(r0),x=x0+a*c+b*s,z=z0-a*s+b*c;tane(nd(I,x,svY(x,z)+h9,z,0,r0+i*1.15),L[i],.92)}}
function svYer(){const s=S,Z=KAM.Z;
 if(!s.g.giris&&!s.g.izle){const p0=s.p0||P;
  const bm=s.bm9??=(()=>{const l=[];for(const[m,v]of Object.entries(G.mal||{}))for(let i=0;i<Math.min(4,Math.floor(v.n||0))&&l.length<10;i++)l.push(m);return l})();
  if(bm.length)svMalYig(bm,p0.x-.8,p0.z+3.2,.25);
  const km=s.kMal??=(s.g.mallar?.length?s.g.mallar.slice(0,10):Array.from({length:ri(4,7)},()=>sec(Object.keys(MAL).filter(m=>!MAL[m].kl))));
  if(km.length)svMalYig(km,2.8,-25.5,-.2);
  if(s.g.mallar?.length)for(let i=0;i<2;i++){const x=-2.4-i*3.2,z=-26.5-i*.8;deve(x,svY(x,z),z,.4+i*.3,sin(Z*.6+i),.04,[0x8f2f36,0x9a7a4a],1,1)}}
 for(const q of s.dp||[]){const m=nd(I,q.x,q.y+(q.kal?.02:.04),q.z,q.yr?0:q.r,q.r*.4,0,1);if(q.kal){ek('sil',m,.6,.05,.6,q.k,12);ek('sil',nd(m,0,-.012,0),.64,.045,.64,0xb08a3e,7);ek('kure',nd(m,0,.05,0),.2,.14,.2,0xd2a44a,7)}else{const e=nd(m,0,0,0,q.e==='kil'?1.5:q.e==='miz'?1.57:0);if(q.e==='kil')kilicC(e,0);else elde([e,0,e,e],e,{e:q.e},true)}}
 for(const q of s.at8||[]){const y=svY(q.x,q.z);if(q.c==='deve')deve(q.x,y,q.z,q.r,q.f,.9,null,1,0);else at(q.x,y,q.z,q.r,q.f,q.t<.5?.2:.95,q.c)}
 for(const q of s.yz||[]){const t=(s.t-q.t)/.15;if(t>1)continue;const c=KAM.E,r=Math.atan2(c[0]-q.x,c[2]-q.z),m=nd(I,q.x,q.y,q.z,0,r),k=q.s*(.5+t*.6);for(let i=0;i<8;i++){const l=k*(i&1?.55:.95)*(1-t*.4);ek('siv',nd(m,0,0,.3,0,0,i*PI/4+.2),.15*(1-t),l,.04,q.k?0xcfefff:i&1?0xffc23a:0xffffff,6)}}
 for(const q of s.sn?.uc||[])if(q.t<1){const b=[P.x,svY(P.x,P.z)+1,P.z],p=el3(q.a,b,q.t);p[1]+=sin(q.t*PI)*1.3;elKese(p,1.2)}}
/* ---------- kamera: önce askerlerin yüzü, sonra kavganın yanı ---------- */
{const _k=kamera;kamera=function(dt){const E0=KAM.E.slice(),T0=KAM.T.slice(),zp=KAM.zip;_k(dt);if(mod!=='savas'||!S||S.g.giris||GR||IC)return;const s=S,v=KAM,yu=innerHeight>innerWidth,Y=(x,z)=>yk(x,z);let E,T,h=3;const n=s.sn;
 if(n){if(n.z){const a=Math.atan2(n.px-n.cx,n.pz-n.cz)+.95+sin(v.Z*.25)*.1,x=lp(n.cx,n.px,.3),z=lp(n.cz,n.pz,.3),R=(yu?9.6:7.6)-ys(2.4,4,n.t)*1.2;E=[x+sin(a)*R,Y(x,z)+2.3,z+cos(a)*R];T=[x,Y(x,z)+.75,z];h=2.6}else{const x=s.p0.x-2.2,z=s.p0.z;E=[x+4.4,Y(x,z)+3.2,z-(yu?9.5:7.6)];T=[x,Y(x,z)+.9,z];h=9}}
 else if((s.Tz||0)<1.45&&!s.bit){const b=s.e.filter(o=>o.b),w=Math.max(...b.map(o=>abs(o.x)),1.5),cz=b.reduce((a,o)=>a+o.z,0)/b.length,R=(yu?w*2.1+4.2:w*.95+3.9),u=ys(0,1.5,s.Tz||0);E=[lp(2.4,.6,u),Y(0,cz-R)+1.15,cz-R+u*.7];T=[0,Y(0,cz)+1.05,cz];h=1e3}
 else{const c=s.e.filter(o=>!o.olu);if(!c.length)return;/* en kalabalık çarpışmaya bak */let x=0,z=0,k=0;for(const o of c){let d=99;for(const q of c)if(q.b!==o.b)d=Math.min(d,Math.hypot(q.x-o.x,q.z-o.z));if(d<3.6)s.dg=1;const g=o.kc8||s.kac&&!o.b?.12:d<3.6?1:s.dg?.05:o.b?1:.15;x+=o.x*g;z+=o.z*g;k+=g}x/=k;z/=k;let q=0;for(const o of c){const g=Math.hypot(o.x-x,o.z-z);if(g<(s.dg?6.5:o.b?16:0))q=Math.max(q,g)}s.cx=lp(s.cx??x,x,Math.min(1,dt*2.2));s.cz=lp(s.cz??z,z,Math.min(1,dt*2.2));s.cr=lp(s.cr??q,q,Math.min(1,dt*1.5));const ya=1-ys(0,4.2,s.t),R=kl(s.cr*(s.dg?.8:1)+3.9+(s.dg?ya:1.5),5.2,14)*(yu?1.3:1),a=1.02+sin(v.Z*.17)*.32,y=Y(s.cx,s.cz);E=[s.cx+sin(a)*R,y+R*.33+.6,s.cz+cos(a)*R];T=[s.cx,y+.85,s.cz];h=(s.Tz||0)<1.6?1e3:3}
 if(s.k8)return;E[1]=Math.max(E[1],Y(E[0],E[2])+.9);const q=zp?1:Math.min(1,dt*h);for(let i=0;i<3;i++){v.E[i]=lp(E0[i],E[i],q);v.T[i]=lp(T0[i],T[i],q)}}}
