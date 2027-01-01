/* Yanındaki yoldaşlar ("Benimle gel" denenler): haritada ve şehirde yanında yürür, savaşa girer, günlük alır.
   Şehre girince nereye gideceğini söyler, sen karar verirsin; iş de verilir; şehirden çıkarken koşup yetişir.
   q.yer: şehirde gittiği yer (YER id) | yok = yanında ; q.is8={t,...,kal sn} şehir içi küçük iş ; q.sa savaştaki hâli ; q.yr yarası geçene kadar gün ; YDF[k]: ekrandaki yeri */
const YGZ={
 han:{ad:'han',e:'hana',l:['“Ben hana gidiyorum. Görüşmek istersen orada bulursun.”','“Hana uğrayacağım. Çorba beni çağırıyor, duyuyorum.”','“Ben hanın köşe masasındayım. Masa beni tanır.”']},
 kisla:{ad:'asker meydanı',e:'asker meydanına',l:['“Meydana gidiyorum. İki kılıç sallar, dönerim.”','“Çavuşla bir hesabım var. Kılıçla değil, zarla.”','“Askerlere bakacağım. Onlar da bana bakar, vakit geçer.”']},
 ahir:{ad:'hayvan pazarı',e:'hayvan pazarına',l:['“Hayvan pazarındayım. Orada herkes ne dediğini bilir.”','“Develere bakacağım. Biri bana borçlu.”','“Pazara gidiyorum. Kokudan bulursun beni.”']},
 K:{ad:'kumaşçı',e:'kumaşçıya',l:['“Kumaşçının önündeyim. Almayacağım, bakacağım.”','“Kumaşa dokunup geleceğim. Dokunmak bedava.”']},
 B:{ad:'baharatçı',e:'baharatçıya',l:['“Baharatçıdayım. Hapşırık duyarsan o benim.”','“Baharatçıya uğrayayım, dedikodu orada taze olur.”']},
 M:{ad:'kuyumcu',e:'kuyumcuya',l:['“Kuyumcunun önündeyim. İçeri almıyorlar da.”','“Kuyumcuya bakacağım. O da elime bakar.”']},
 ky_cesme:{ad:'çeşme başı',e:'çeşme başına',l:['“Çeşme başındayım. Bütün şehir oradan geçer, ben otururum.”','“Çeşmeye gidiyorum. Su bahane, laf şahane.”']}},
 YGS={kemal:['M','B'],zeynep:['ahir','ky_cesme'],bekir:['kisla','ahir'],selma:['M','K'],omer:['ky_cesme','B'],asiye:['ky_cesme','B'],cafer:['ahir','K'],turgut:['kisla','ky_cesme'],nigar:['kisla','M'],hidir:['ky_cesme','K'],melike:['K','M'],idris:['ky_cesme','ahir']},
 YGK=['“Dur dur, geldim!”','“Beni unutuyordun!”','“Çorba yarım kaldı!”','“Yetiştim, yetiştim!”','“Hesabı sonra öderim dedim!”'];
const ydYan=()=>G?.yd?Object.keys(G.yd).filter(k=>{const q=G.yd[k];return YDS[k]&&q.uy&&q.yan&&!q.j&&!q.dk}):[],
 ydUcr=k=>1+Math.round(YDS[k].kt/110),ydMaas=()=>ydYan().reduce((a,k)=>a+ydUcr(k),0),
 ydEr=k=>{const q=ydG(k),T=YDS[k];if(!q.sa){q.sa={yd:k,t:k==='zeynep'||k==='melike'?'okcu':'yaya',ad:T.ad,sv:1+Math.round(T.cs*3),xp:0,can:1};q.sa.can=amax(q.sa)}return q.sa},
 ordu=()=>[...G.as,...ydYan().filter(k=>!(ydG(k).yr>G.gun)).map(ydEr),...(typeof BSKG==='undefined'?[]:BSKG)];
/* ---------- savaş ---------- */
function ydCenk(z){let t='';for(const o of S.e){const k=o.b&&o.a?.yd;if(!k)continue;const q=ydG(k),T=YDS[k],s=q.sa;if(o.olu){q.yr=G.gun+1;s.can=Math.round(amax(s)*.5);ydH(k,3);t+=` ${T.ad} yaralandı, yarına kadar dövüşemez.`}else{s.can=Math.max(10,o.can/o.eg);ydH(k,z?4:-1);if(z)t+=` ${T.ad} yanında dövüştü, aranız ısındı.`}}return t}
{const _g=gunGec;gunGec=function(){const L=ydYan(),m=ydMaas();const r=_g.apply(this,arguments);for(const k of L){const q=ydG(k);if(q.sa)q.sa.can=Math.min(amax(q.sa),q.sa.can+25);if(q.yr&&q.yr<=G.gun){q.yr=0;haber(`${YDS[k].ad} iyileşti, yine dövüşür`,'#9df0ab')}if(m&&G.altin<=0&&mod!=='harita')ydH(k,-4)}if(m&&L.length&&G.altin<=0)pop('Yoldaşın günlüğünü alamadı','#ff9aa8');return r}}
/* ---------- şehir içi yol: kareler üstünde en kısa yol, sonra düzeltilir ---------- */
function ydYolu(x0,z0,x1,z1){const A=1.4,X0=-82,Z0=-66,W=118,HH=74,ix=x=>Math.round((x-X0)/A),iz=z=>Math.round((z-Z0)/A),px=i=>X0+(i%W)*A,pz=i=>Z0+(i/W|0)*A,ac=new Int8Array(W*HH),ok=i=>ac[i]||(ac[i]=yAcik(px(i),pz(i))?1:2),on=new Int32Array(W*HH).fill(-1);
 const yk0=(x,z)=>{let b=-1,m=1e9;for(let a=-3;a<=3;a++)for(let c=-3;c<=3;c++){const u=ix(x)+a,v=iz(z)+c;if(u<0||v<0||u>=W||v>=HH)continue;const i=v*W+u,d=a*a+c*c;if(d<m&&ok(i)===1){m=d;b=i}}return b},s=yk0(x0,z0),h=yk0(x1,z1);if(s<0||h<0)return null;
 const Q=[s];on[s]=s;for(let q=0;q<Q.length&&on[h]<0;q++){const i=Q[q],u=i%W,v=i/W|0;for(const[a,c]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const U=u+a,V=v+c;if(U<0||V<0||U>=W||V>=HH)continue;const j=V*W+U;if(on[j]>=0||ok(j)!==1||a&&c&&(ok(v*W+U)!==1||ok(V*W+u)!==1))continue;on[j]=i;Q.push(j)}}
 if(on[h]<0)return null;const l=[];for(let i=h;i!==s;i=on[i])l.push([px(i),pz(i)]);l.reverse();const o=[];for(let i=0;i<l.length;i++)if(i===l.length-1||i%3===2)o.push(l[i]);return o}
/* ---------- ekrandaki yerleri ---------- */
let YDDR=0,YDF={},YDFS='',YDSR=[],YDSRt=0,YDIZ=[];
const ydKonum=id=>{const y=YER.find(q=>q.id===id);if(!y)return null;const a=(y.ry||0);for(const[s,o]of[[2.1,1.2],[-2.1,1.2],[1.4,2.6],[-1.4,2.6],[0,3.4]]){const x=y.nx+cos(a)*s+sin(a)*o,z=y.nz-sin(a)*s+cos(a)*o;if(yAcik(x,z))return[x,z,Math.atan2(y.nx-x,y.nz-z)]}return[y.nx+sin(a)*2.6,y.nz+cos(a)*2.6,a+PI]},
 ydGider=k=>{const l=[...YGS[k],'han'].filter(i=>YER.some(y=>y.id===i));return Math.random()<.45||!l.length?'han':sec(l)};
/* yanında durduğu nokta: önüne ve kameranla arana girmez */
const ydSlot=i=>{const s=i&1?-1:1,o=(KL?2.3:1.45)+(i>>1)*.9,a=P.az;return[P.x+cos(a)*s*o-sin(a)*.35,P.z-sin(a)*s*o-cos(a)*.35]};
function ydGit(k,id){const q=ydG(k),f=YDF[k],y=ydKonum(id);q.yer=id;if(f){f.m='git';f.h=id;f.y=y&&ydYolu(f.x,f.z,y[0],y[1])||[];f.sn=y;f.t=0}}
function ydYerles(){YDF={};YDFS=G.sehir;YDIZ=[];ydYan().forEach((k,i)=>{const q=ydG(k);q.s=G.sehir;const y=q.yer&&ydKonum(q.yer),s=y||[...ydSlot(i),P.ry];YDF[k]={x:s[0],z:s[1],ry:s[2]||0,f:i,w:0,m:q.yer?'yer':'yan'}})}
function ydAdim2(dt){if(GR||mod!=='sehir'||!G.yd)return;if(YDFS!==G.sehir)ydYerles();const L=ydYan();let i=0;const b=YDIZ[0];if(!b||Math.hypot(b[0]-P.x,b[1]-P.z)>.7){YDIZ.unshift([P.x,P.z]);if(YDIZ.length>40)YDIZ.pop()}
 for(const k of L){const q=ydG(k);let f=YDF[k];if(!f){const s=ydSlot(i);f=YDF[k]={x:s[0],z:s[1],ry:P.ry,f:0,w:0,m:'yan'}}
  if(KG){if(!KG.cik){/* kapıdan sizinle girer */const t=KG.t-(KG.ilk?2.7:0)-.25*i,u=ys(0,3.6,t),x1=GBIT[0]-1.7-i*1.25,z1=GBIT[1]-.1;f.x=lp(-.9-i*.5,x1,u);f.z=lp(39+i*1.4,z1,u);f.ry=lp(PI,PI*.72,ys(3.2,3.9,t));f.w=t>0&&t<3.5?.6:0;f.f+=dt*6*(f.w?1:0);f.m='yan';f.kg=1}i++;continue}
  if(f.kg){f.kg=0;if(Math.hypot(P.x-f.x,P.z-f.z)>5){f.x=GBIT[0]-1.7-i*1.25;f.z=GBIT[1]-.1}}
  if(q.is8&&(q.is8.kal-=dt)<=0)ydIsBit(k);
  if(KN?.yd===k){f.x=KN.nx;f.z=KN.nz;f.w=0;i++;continue}
  if(f.m==='yan'){const s=ydSlot(i),d0=Math.hypot(P.x-f.x,P.z-f.z),ac=yAcik(s[0],s[1]);let h=ac?s:null;if(d0>4.5||!h){/* engel varsa senin izinden gelir */let en=null;for(let j=1;j<YDIZ.length;j++){const c=YDIZ[j];if(Math.hypot(c[0]-f.x,c[1]-f.z)<1){en=YDIZ[Math.max(1,j-1)];break}}h=en||(d0>4.5?YDIZ[Math.min(2,YDIZ.length-1)]:null)}
   if(d0>16){f.x=YDIZ.at(-1)[0];f.z=YDIZ.at(-1)[1]}ydYuru(f,h,dt,h?Math.hypot(h[0]-f.x,h[1]-f.z)>(f.w>.1?.3:.95):0,Math.min(9.5,Math.max(2.4,Math.hypot((h||s)[0]-f.x,(h||s)[1]-f.z)*2.6)));if(f.w<.1&&!KL){let e=Math.atan2(P.x-f.x,P.z-f.z)-f.ry;if(P.w>.1)e=P.ry-f.ry;e=Math.atan2(sin(e),cos(e));f.ry+=e*Math.min(1,dt*3)}}
  else if(f.m==='git'||f.m==='don'){f.t+=dt;const h=f.y[0];if(h&&f.t<60){if(Math.hypot(h[0]-f.x,h[1]-f.z)<.7)f.y.shift();else ydYuru(f,h,dt,1,f.m==='don'?6.4:3.4)}else if(f.m==='don'){f.m='yan'}else{f.m='yer';f.w=0;if(f.sn&&(f.t>=60||Math.hypot(f.sn[0]-f.x,f.sn[1]-f.z)<3)){f.x=f.sn[0];f.z=f.sn[1];f.ry=f.sn[2]}}
   if(f.m==='don'&&Math.hypot(P.x-f.x,P.z-f.z)<4)f.m='yan'}
  i++}
 for(const k in YDF)if(!L.includes(k)){const f=YDF[k];if(KG){delete YDF[k];continue}if(!f.ay){f.ay=1;const y=ydKonum(ydG(k).j?'kapi':'han');f.y=y&&ydYolu(f.x,f.z,y[0],y[1])||[];f.t=0}const h=f.y[0];if(!h||(f.t+=dt)>45||Math.hypot(f.x-P.x,f.z-P.z)>34)delete YDF[k];else if(Math.hypot(h[0]-f.x,h[1]-f.z)<.7)f.y.shift();else ydYuru(f,h,dt,1,3.6)}
 YDDR=P.w>.1||KN||kilit?0:YDDR+dt;
 /* handa değil de dışarıdaysa yanına gidip konuşabilirsin */
 for(const k of L){const f=YDF[k],id='yd_'+k,j=YER.findIndex(y=>y.id===id),var9=f.m!=='yer'||ydG(k).yer!=='han';if(!var9||KG){if(j>=0)YER.splice(j,1);continue}let y=YER[j];if(!y){y={id,ad:YDS[k].ad,dg:`${YDS[k].ad} ile konuş`,ry:0,yok:1,r:4.6,yd:k,f:()=>ydSohbetAc(k)};YER.push(y)}y.nx=f.x;y.nz=f.z;y.yt=f.m!=='yan'?0:YDDR>.7?2.7:9}
 for(let j=YER.length;j--;)if(YER[j].yd&&!L.includes(YER[j].yd))YER.splice(j,1);
 /* girişteki sahneler bitince söze girer */
 if(YDSR.length){if(KG||kilit||KN||KL||!$('panel').hidden||BKS||P.w>.1&&YDSRt>0){YDSRt=Math.max(YDSRt,.7);return}if((YDSRt-=dt)<0){const k=YDSR.shift();YDSRt=.9;if(YDF[k]?.m==='yan'){if((YDF[k].w>.15||Math.hypot(YDF[k].x-P.x,YDF[k].z-P.z)>3.4)&&(YDSRb=(YDSRb||0)+1)<14){YDSR.unshift(k);YDSRt=.4;return}YDSRb=0;ydSor(k).catch(e=>console.error('yoldaş',e))}}}}
let YDSRb=0;
function ydYuru(f,h,dt,git,v){f.w=lp(f.w,git&&h?kl(v/5.5,.45,1.15):0,Math.min(1,dt*8));if(!git||!h)return;const a=Math.atan2(h[0]-f.x,h[1]-f.z);let e=a-f.ry;e=Math.atan2(sin(e),cos(e));f.ry+=e*Math.min(1,dt*9);const d=Math.min(v*dt,Math.hypot(h[0]-f.x,h[1]-f.z));f.x+=sin(a)*d;f.z+=cos(a)*d;f.f+=d*2}
/* ---------- çizim ---------- */
const ydCz=(k,x,y,z,r,o)=>koylu(x,y,z,r,0,{...YDS[k].g,...o});
function ydSehCiz(){const Z=KAM.Z;if(GR||!G.yd)return;let i=0;for(const k in YDF){const f=YDF[k],q=ydG(k),kn=KN?.yd===k;if(KG?.cik){if(q.yan)ydKos(k,i++);continue}if(f.m==='yer'&&q.yer==='han'&&!f.ay)continue;const d=Math.hypot(f.x-P.x,f.z-P.z);if(d>44||!kn&&KN&&Math.hypot(f.x-KN.nx,f.z-KN.nz)<4||!kn&&d<6.5&&(KN||KM||!$('panel').hidden||BKS||KL&&f.m!=='yan'))continue;const sk=kn&&Z<konusT;
  ydCz(k,f.x,0,f.z,kn?KN.ry:f.ry,{f:f.f,w:kn?0:f.w,...(kn||f.w<.1?{kol:sk?-.8+sin(Z*2.3)*.35:-.35+sin(Z*1.1+f.x)*.1,dir:sk?-1.1+sin(Z*3.1)*.4:-.7,konus:sk,basy:kn?0:sin(Z*.5+f.z)*.35}:f.w>.95?{kol:-.9+sin(f.f)*.7,kol2:-.9-sin(f.f)*.7,dir:-1.2,dir2:-1.2,eg:.16}:{}),...(q.yr>G.gun?{eg:.14}:{})})}}
/* çıkışta: şehrin içinden koşup kervana yetişir */
function ydKos(k,i){const g=KG,u=kl((g.t-.1-i*.18)/(g.yur+.75-.1)),v=1-(1-u)*(1-u*.35),s=cikYol(),x1=CK.x+(i&1?-.7:.75)-(i>>1)*.8,z1=CK.z+3.25+(i&1)*.35+s,x=lp(lp(4.6+i*1.5,2.75+i*.4,kl(v/.7)),x1,ys(.72,1,v)),z=lp(CK.z-13-i*2.2,z1,v),o=ydKosE[k]??=[x,z,0],dx=x-o[0],dz=z-o[1],L=Math.hypot(dx,dz);if(L>.001){o[3]=Math.atan2(dx,dz);o[2]+=Math.min(.5,L)*2}o[0]=x;o[1]=z;const ko=u<.97;ydCz(k,x,0,z,o[3]||0,{f:o[2],w:ko?1.15:s>.05?.8:0,...(ko?{kol:-1+sin(o[2])*.8,kol2:-2.3+sin(KAM.Z*13)*.3,dir:-1.1,dir2:-.4,eg:.2,konus:1}:{})});if(ko&&Math.random()<.35)tz(x,.1,z,1,.6);if(!g.yl9&&g.t>.35&&!i){g.yl9=1;balon(x,2.6,z,yeni('ygk',YGK),2.2,'','ydk')}const b=BAL.find(b=>b.kim==='ydk');if(b&&!i){b.x=x;b.z=z}}
let ydKosE={};
{const _a=sehirAdim;sehirAdim=function(dt){_a(dt);ydAdim2(dt)};const _c=sehirCiz2;sehirCiz2=function(Z){_c(Z);ydSehCiz()};
 const _k=kervanCiz;kervanCiz=function(par){_k(par);const L=ydYan();if(!L.length||H.kamp)return;const g=H.git&&!kilit,Z=KAM.Z;L.slice(0,6).forEach((k,i)=>{const p=izAl(.12+(i>>1)*.62),s=i&1?-.72:.72;par(p[0]+cos(p[2])*s,p[1]-sin(p[2])*s,p[2],()=>ydCz(k,0,0,0,0,{f:P.f*1.3+i,w:g?1:0,...(g?{}:{kol:-.4,dir:-.8,basy:sin(Z*.6+i)*.4})}))})};
 const _q=kampCiz;kampCiz=function(par){_q(par);const L=ydYan();if(L.length)par(G.x,G.z,KMY,()=>L.slice(0,4).forEach((k,i)=>{const a=-.75+i*.5,x=sin(a)*3.1,z=cos(a)*3.1;ydCz(k,x,0,z,a+PI,{kol:-1.1+sin(KAM.Z*1.4+i)*.12,dir:-.5,kol2:-.5,basy:sin(KAM.Z*.5+i)*.3})}))};
 const _v=varinca;varinca=function(s,...a){const L=ydYan();for(const k of L){const q=ydG(k);q.yer=null;q.is8=null;q.s=s}YDFS='';YDSR=L;YDSRt=1;return _v(s,...a)};
 const _b=cikBas;cikBas=function(){const L=ydYan(),u=L.map(k=>[k,ydG(k).yer]);for(const k of L){if(ydG(k).is8)ydIsBit(k)}YDSR=[];ydKosE={};const r=_b();if(L.length&&KG){KG.son=Math.max(KG.son,KG.yur+1.9)}YGU=u;return r};
 const _h=haritaAc;haritaAc=function(...a){const u=YGU;YGU=[];for(const k of ydYan())ydG(k).yer=null;YDF={};YDFS='';const r=_h(...a);if(u.length)setTimeout(()=>ydDonus(u),1600);return r}}
let YGU=[];
/* gezdiği yerden eli boş dönmez */
function ydDonus(u){if(mod!=='harita')return;for(const[k,y]of u){if(!y)continue;const T=YDS[k],q=ydG(k);if(y==='han'){ydH(k,1)}else if(y==='kisla'){const s=ydEr(k);s.xp+=8;if(s.xp>=s.sv*40){s.xp-=s.sv*40;s.sv++;haber(`${T.ad} meydanda talim yaptı, daha iyi dövüşüyor`,'#9df0ab')}}else if(y==='ahir'){for(const h of G.hay)h.yor=Math.max(0,h.yor-6);haber(`${T.ad} pazarda hayvanlara yem buldu, biraz dinlendiler`,'#9df0ab')}else if(Math.random()<.5){const t=tuyo(G.sonS||q.s);if(t)haber(`${T.ad}: ${t}`,'#ffe29a')}}}
/* ---------- söz ---------- */
/* karşına geçer, kamera ona döner */
async function ydYuzYuze(k,f){const y=YDF[k];if(!y||mod!=='sehir'||IC)return f();const a=Math.atan2(P.x-y.x,P.z-y.z);P.ry=a+PI;P.w=0;const o=KN;KN={id:'yd_'+k,yd:k,nx:y.x,nz:y.z,ry:a,yok:1};try{return await f()}finally{y.ry=a;KN=o;hud()}}
const ydSohbetAc=k=>ydYuzYuze(k,()=>ydKonus(k));
async function ydSor(k){const T=YDS[k],q=ydG(k),id=ydGider(k),Y=YGZ[id],cok=YDSR.length>0,kal=kl(.72+q.h*.0025,.72,.95);
 await ydYuzYuze(k,async()=>{for(;;){const c=await kart(T.ad,yeni('ygz'+id,Y.l),[['Tamam dostum, git',kisaB(Y.e)+' gider','nar'],['Gitme, yanımda dur',htC(kal,'kalır'),'alt'],['Önce bir iş yap, sonra git','erzak, fiyat, hayvan, satış','alt'],['Başka yere git','sen söyle','alt'],...(cok?[['Hepiniz serbestsiniz','herkes dilediği yere','alt']]:[])],[ydBar(k)],'ikl ht9k');
  if(c===0){ydGit(k,id);return}if(c===1){if(Math.random()<kal){ydH(k,q.h<60?1:0);pop(`${T.ad} yanında`,'#9df0ab')}else{ydGit(k,id);await kart(T.ad,'“Tamam,” dedi. Yine de gitti. Tamam dediği başka bir şeymiş.',[['Çıkarken görüşürüz']])}return}
  if(c===2){if(await ydIsSec(k,id))return;continue}if(c===3){if(await ydYerSec(k))return;continue}
  ydGit(k,id);for(const o of YDSR)ydGit(o,ydGider(o));YDSR=[];return}});kaydet()}
const kisaB=t=>t[0].toLocaleUpperCase('tr')+t.slice(1);
async function ydYerSec(k){const L=Object.keys(YGZ).filter(i=>YER.some(y=>y.id===i)),c=await kart('Nereye gitsin?','',[...L.map(i=>[kisaB(YGZ[i].ad),{han:'aranız ısınır',kisla:'talim yapar',ahir:'hayvanlara yem bulur'}[i]||'haber getirir','alt']),['Vazgeç','','alt']],[],'ikl ht9k');if(c>=L.length)return;ydGit(k,L[c]);return 1}
/* ---------- şehir içi işler ---------- */
async function ydIsSec(k,id){const T=YDS[k],q=ydG(k),e=yl8(),f=Math.max(3,Math.round(e.f*(1.1-.16*T.tc))),c=await kart('Ne yapsın?','',[['Erzak al',`${e.n} erzak, ${f} altın`,'nar',G.altin<f],['Fiyatlara bak','ne ucuz, ne para eder','alt'],['Hayvanlara bak','yorgunlukları azalır','alt'],['Malımdan sat','kendi pazarlık eder','alt',!yukN()],['Vazgeç','','alt']],[],'ikl ht9k');if(c>3)return;let j={t:['erz','fiy','hay','sat'][c]};
 if(c===0){kazan(-f);gid9('yol',f);Object.assign(j,{f,n:e.n})}
 if(c===3){const L=Object.keys(G.mal).filter(m=>G.mal[m].n>0).slice(0,10),i=await kart('Hangisini satsın?','',[...L.map(m=>[MAL[m].ad,`${yu(G.mal[m].n,m)}, tanesini ${yuT(m)==='tanesi'?'':yuT(m)+' '}${Math.round(G.mal[m].f)} altına aldın`.replace('tanesini ',''),'alt']),['Vazgeç','','alt']],[],'ikl ht9k');if(i>=L.length)return;const m=L[i],x=G.mal[m];Object.assign(j,{m,n:x.n,f:x.f,q:x.q||1});delete G.mal[m]}
 j.kal=22+rr(0,10)/T.hz;j.s=G.sehir;q.is8=j;ydGit(k,{erz:'han',fiy:'B',hay:'ahir',sat:'K'}[j.t]);q.yer=id;const F=YDF[k];if(F)F.sn=null,F.is=1;ses('tik');pop(`${T.ad} işe gitti`,'#ffe29a');return 1}
function ydIsBit(k){const T=YDS[k],q=ydG(k),j=q.is8;q.is8=null;if(!j)return;const s=j.s,cal=Math.random()<(1-T.dr)*.4*(q.h>=45?.5:1);let t='',r='#9df0ab';
 if(j.t==='erz'){const n=j.n*(cal?.7:Math.random()<T.tc*.4?1.25:1);G.erzak+=n;t=cal?'erzağı aldı, çuval biraz hafif geldi':n>j.n?'erzağı ucuza kapattı, fazlasını da aldı':`${j.n} erzak aldı`;if(cal)r='#ffce7a'}
 if(j.t==='hay'){for(const h of G.hay)h.yor=Math.max(0,h.yor-25);t='hayvanlara baktı, dinlendiler'}
 if(j.t==='fiy'){const L=Object.keys(SEH[s].u).filter(m=>MAL[m]&&G.stk[s]?.[m]>0).sort((a,b)=>fair(s,a)/MAL[a].f-fair(s,b)/MAL[b].f),B=Object.keys(SEH[s].i).filter(m=>MAL[m]).sort((a,b)=>fair(s,b)/MAL[b].f-fair(s,a)/MAL[a].f),u=L[0],p=B[0];if(u)gordum(s,u,'a',fair(s,u));if(p)gordum(s,p,'s',fair(s,p));t=[u&&`burada ${kc(MAL[u].ad)} ucuz, ${yuT(u)} ${Math.round(fair(s,u))} altın`,p&&`${kc(MAL[p].ad)} para ediyor, ${yuT(p)} ${Math.round(fair(s,p))} altın`].filter(Boolean).join('. ')||'çarşıyı gezdi, kayda değer bir şey yok'}
 if(j.t==='sat'){let f=fair(s,j.m)*(.74+.16*T.tc)*rr(.88,1.12)*(cal?.85:1);if(f<j.f*.7&&Math.random()<T.tc*.7){malEkle(j.m,j.n,j.f,j.q);t=`${kc(MAL[j.m].ad)} çok ucuza gidiyordu, satmadı, geri getirdi`;r='#ffce7a'}else{const p=Math.max(1,Math.round(f*j.n));kazan(p);G.ist.kar+=Math.round(p-j.n*j.f);const b=s+(MAL[j.m].z?MAL[j.m].h:j.m);if(G.dal[b])G.dal[b]=Math.max(.55,G.dal[b]*(1-Math.min(40,j.n)*.007));t=`${ydM(j.n,j.m)} sattı, ${p} altın getirdi${cal?'. Çarşı durgunmuş':''}`;if(p<j.n*j.f)r='#ffce7a'}}
 haber(`${T.ad}: ${t}`,r);if(YDF[k]&&!KG&&q.yer)ydGit(k,q.yer);hud();kaydet()}
/* konuşma kartındaki şehir seçenekleri (yoldas.js ydKonus) */
const ydGezSec=k=>{const q=ydG(k);if(!q.yan||mod!=='sehir')return null;return q.is8?['Şu an işte','','alt',true,()=>{}]:q.yer?['Yanıma gel','birlikte gezelim','alt',false,()=>{q.yer=null;const f=YDF[k];if(f){if(IC){f.x=P.x;f.z=P.z;f.m='yan'}else{f.m='don';f.t=0;f.y=ydYolu(f.x,f.z,P.x,P.z)||[]}}return 1}]:['Şehirde dolaş','ya da bir iş yap','alt',false,async()=>{const c=await kart(YDS[k].ad,'“Söyle,” dedi. “Nereye?”',[['Bir yere git','','nar'],['Bir iş yap','erzak, fiyat, hayvan, satış','alt'],['Vazgeç','','alt']],[],'ikl ht9k');return c===0?await ydYerSec(k):c===1?await ydIsSec(k,ydGider(k)):0}]};
