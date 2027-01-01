/* İLK 10 DAKİKA (30 Aralık planı). Sözleri: ilkonmetin.js
   Yeni oyun savaşın içinde açılır (S.il=1): dayının kervanı basılmış, askerler oyuncuda, tek düşman takımı, iki güç. Sonra dayı pelerini ve sancağı verir, köy başlar.
   Halı satışı, asker, ilk aile, dostlarla köprü savaşı (S.il=2), kutlama ve üç hedeften biri.
   G.i10: 2 köye geldi (ad konmadı), 3 satış ve asker, 4 köprü savaşı bekliyor, 5 köprü açıldı (kutlama bekliyor), 6 hedef peşinde (G.i10h seçilen, G.i10b bitenler, G.i10k uzakta satış oldu), 9 bitti.
   Eski kayıtta, hızlı savaşta ve denemelerde G.i10 yoktur, burası hiç karışmaz. */
let ILM=0,ILG=0,ILC=0;const ILV=[-12.5,27],ILN=[-6.5,30.5];
/* ---------- açılış savaşı ---------- */
const ilSoz=(k,sn=4.5,y='')=>{const e=$('ilk');if(!e)return;const[a,s]=ILS[k];e.innerHTML=`<b>${a}</b><span>${s}</span>${y?`<i>${y}</i>`:''}`;e.className='ac';S.isn=KAM.Z+sn;S.iy=y},
 ilTaban=(u,k)=>{let v=u.can;Object.defineProperty(u,'can',{get:()=>v,set:x=>{v=Math.max(x,u.mx*k)},enumerable:true,configurable:true})},
 ilPar=k=>{const e=$('mey');if(e&&e.dataset.p!==k)e.dataset.p=k};
async function ilBas(){const g0=G;await perde('Bir sabah, Halep yolunda',()=>{ILM=1;meyAc()});if(G!==g0)return}
function ilKur1(){const b=S.T[0],d=S.T[4];S.T=[b,d];S.il=1;S.is={};b.x=0;b.z=57;b.gs=['hiz','yag'];b.gl={};b.ps=null;b.es={};
 meyDiz(b,{or:'denge',bir:{yaya:1,miz:1,okcu:1,atli:1},yer:{yaya:0,miz:0,okcu:2,atli:1}});d.ad='Kara Haydar';d.gs=[];d.gl={};d.ps=null;d.es={};d.gu={dn:{},tc:{},tl:{}};d.x=-3;d.z=11;d.ry=0;
 meyDiz(d,{or:'denge',bir:{yaya:0,miz:1,okcu:1,atli:1},yer:{yaya:0,miz:0,okcu:2,atli:1}});for(const u of d.u)if(u.t!=='sen')u.mx=u.can=u.mx*.72;ilTaban(d.u[0],.3);ilTaban(b.u[0],.35);S.kur=0;KAM.zip=1;P.az=0;P.el=.26;P.uz=1;ses('davul');meySavCiz()}
{const _a=meyAc;meyAc=function(){const m=ILM;ILM=0;_a();if(m===1)ilKur1();if(m===2){S.il=2;S.is={};S.pu=[35,35];meyOkHaz(S.T[0],MEYO[S.T[0].D.or].n.okcu||0);const d=S.T[4];d.ad='Kara Haydar';for(const T of S.T)if(!T.yan)for(const u of T.u)u.mx=u.can=u.mx*.78}hud()}}
{const _c=meySavCiz;meySavCiz=function(){_c();const e=$('mey');e.classList.toggle('il1',S.il===1);if(!S.il)return;e.insertAdjacentHTML('beforeend',`<div id="ilk"></div>${S.il===1?'<button id="ilgec" data-a="ilgec">Geç</button>':''}`);if(S.il===2&&!S.is.kop){S.is.kop=1;ilSoz('kop',5)}}}
const ILAD=['hiz','huc','yag'];
/* düşman başta yağmayla uğraşır, sen yaklaşınca saldırır */
{const _d=meyDusun;meyDusun=function(T){if(S.il!==1||T.ben)return _d(T);const b=S.T[0],d=Math.hypot(b.x-T.x,b.z-T.z);if(!S.is.yak&&S.t<24){T.hd=null;T.hedef=null;return}T.hedef=b;const a=Math.atan2(T.x-b.x,T.z-b.z);T.hd=d>7?[b.x+sin(a)*6,b.z+cos(a)*6]:null}}
{const _v=meyVur;meyVur=function(A,u,T,h,g,ok){/* düğmeler öğretilirken kavga erken bitmesin */return _v(A,u,T,h,S.il!==1?g:!A.ben?g*.4:(S.is.no||0)<3?g*.3:g*1.7,ok)}}
/* tek dokunuşla ok yağmuru: ilk savaşta yer seçtirmez */
{const _g=EY.mgu;EY.mgu=k=>{if(S?.il!==1)return _g(k);const T=S.T[0];if(S.bit||kilit)return;if(k==='yag'&&S.T[1])T.hedef=S.T[1];if(meyGuc9(T,k))S.is[k+'9']=1;else ses('kotu')}}
EY.ilgec=()=>{if(kilit||S?.il!==1||S.bit)return;S.bit=1;ses('tik');ilKoy()};
{const _a=meyAdim;meyAdim=function(dt){const s=S;if(s.sh){ilSahAdim(dt);return}if(!s.il)return _a(dt);if(s.isn&&KAM.Z>s.isn){s.isn=0;const e=$('ilk');if(e)e.className=''}
  if(s.il!==1)return _a(dt);if(s.cr!==99&&!s.kur){s.cr=99}s.cr=99;_a(dt);if(S!==s||s.bit)return;const b=s.T[0],d=s.T[1],I9=s.is,T9=s.t;
  if(!I9.bas&&T9>.2){I9.bas=1;ilSoz('bas',40,ILY[matchMedia('(pointer:coarse)').matches?0:1])}
  if(d){const m=Math.hypot(b.x-d.x,b.z-d.z),n=d.u.filter(u=>u.t!=='sen'),k=n.filter(u=>!u.olu).length;
   if(!I9.yak&&((I9.no||0)>0&&T9-I9.sn>.8&&m<36||m<20||T9>24)){I9.yak=T9;if(I9.ac)I9.ac=T9-11;ilSoz('yak',3.2)}
   if(b.hcm)I9.huc9=1;
   /* sırayla öğretir: bir düğme parlar, basılana kadar (en çok 14 saniye) bekler, sonra ötekine geçer. Önceden basılmış olan atlanır */
   if((I9.yak||m<42.5||T9>10)&&k){const q=ILAD[I9.no??=0];if(I9.ac){if(I9[q+'9']||T9-I9.ac>14){I9.ac=0;I9.no++;I9.sn=T9;ilPar('');const e=$('ilk');if(e)e.className='';s.isn=0}}
    else if(q){if(I9[q+'9'])I9.no++;else if((q==='hiz'?!I9.yak||T9-I9.yak>3:I9.yak&&T9-I9.yak>3&&T9-(I9.sn||0)>1.6&&m<24)){I9.ac=T9;ilPar(q);ilSoz(q,40,pcY(ILS[q][2]))}}
    else if(!I9.ok&&T9-I9.sn>1.8){I9.ok=T9;ilPar('ok');ilSoz('ok',5.5,ILS.ok[2])}
    else if(I9.ok&&!I9.top&&T9-I9.ok>7){I9.top=T9;ilPar('');ilSoz('top',4.5,ILS.top[2])}
    else if(I9.top&&!I9.yari&&k<=n.length/2&&T9-I9.top>5){I9.yari=1;ilSoz('yari',3.5)}}
   if(!k){s.hy=d;s.kc=T9;s.T=[b];b.hedef=null;d.u=[d.u[0]];ilSoz('kac',5);ilPar('');ses('zafer')}}
  if(s.hy){const u=s.hy.u[0];u.w=1;u.f+=dt*15;u.x+=dt*(4-u.x)*.35;u.z-=dt*10.5;u.ry=PI;s.hy.x=u.x;s.hy.z=u.z;if(Math.random()<.5)tz(u.x,meyY(u.x,u.z)+.1,u.z,1,.8);if(T9-s.kc>4.2){s.bit=1;ilDayi()}}}}
/* ---------- dayı ile sahne ---------- */
function ilSahAdim(dt){S.t+=dt;S.sh.t+=dt}
async function ilDayi(){const s=S;await perde('Kervan kurtuldu',()=>{if(S!==s)return;s.sh={t:0,p:0,g:0};s.hy=null;for(const q of['ilk','ilgec'])$(q)?.remove();$('mey').classList.add('ils');const b=s.T[0],L=b.u.filter(u=>u.t!=='sen');b.x=ILN[0]+7;b.z=ILN[1]+9;b.ry=-2.6;b.hz=0;for(const u of L){u.olu=0;u.can=u.mx;u.h=null}meyYerles(b);for(const u of L){u.w=0;u.vt=-9}s.ok=[];s.yg=[];s.fx=[];KAM.zip=1});if(S!==s)return;
 for(let i=0;i<3;i++){const[t,d]=ILD[i];await kart('Dayı',t,[[d,'','nar']]);if(S!==s)return;if(i===1){s.sh.p=1;s.sh.g=s.t;ses('zafer');ses('davul');meyToz(...ILN,1.6,16);for(let k=0;k<26;k++){const a=k*.242;pt(ILN[0]+cos(a)*1.1,meyY(...ILN)+rr(.3,2.6),ILN[1]+sin(a)*1.1,cos(a)*rr(.3,1.2),rr(.8,2),sin(a)*rr(.3,1.2),rr(.9,1.6),rr(.12,.24),0xffd35a,.95,7,-.3,1)}kilit++;await bekle(3000);kilit--;if(S!==s)return}}
 await ilKoy()}
function ilSahCiz(){const s=S.sh,Z=KAM.Z,[x,z]=ILN,y=meyY(x,z),k=1.5,dx=x-2.75,dz=z-.7,dy9=meyY(dx,dz),a=Math.atan2(dx-x,dz-z),sk=kilit&&kartC;BM=nd(I,x,y,z,0,0,0,k);oyuncu(0,0,0,a,{f:0,w:0,...(s.p?{zrh:{c:KMTC(S.T[0]),bas:0,ar:'ben'}}:{})});BM=I;ilDay(dx,dy9,dz,a+PI,k,sk?1:0);
 if(s.p){const u=kl((S.t-s.g)*2.2),X=x-cos(a)*1.9+sin(a)*1.7,Q=z+sin(a)*1.9+cos(a)*1.7;sancakCiz(nd(I,X,meyY(X,Q)-(1-u)*3,Q,0,a+PI,0,1.05),'ben',Z)}}
function ilDay(x,y,z,ry,k,kn){const Z=KAM.Z;BM=nd(I,x,y,z,0,0,0,k);koylu(0,0,0,ry,2,{k:0x7a3b2a,b:'s',sak:0xd8d2c8,kad:false,konus:!!kn,kol:kn?-.7+sin(Z*2.3)*.35:-.3,dir:-.9,kol2:-.75,dir2:-1.55,basy:sin(Z*.8)*.12});/* boyundan askılı sarılı kol */const m=nd(BM,0,0,0,0,ry);ek('kutu',nd(m,.1,.56,.33,.15,0,.25),.42,.2,.12,0xf4efe2,12);ek('kutu',nd(m,-.03,.66,.3,.3,0,-.7),.09,.42,.05,0xf4efe2,12);BM=I}
{const _k=kamera;kamera=function(dt){if(mod!=='meydan'||!S?.sh)return _k(dt);const z=KAM.zip,E0=KAM.E.slice(),T0=KAM.T.slice();_k(dt);const yu=innerHeight>innerWidth,s=S.sh,[x,q]=ILN,y=meyY(x,q),u=s.p?ys(0,1,(S.t-s.g)/1.5):0,a0=Math.atan2(-1.9,-.5),a=a0+PI-lp(1.15,.55,u),R=lp(yu?6.6:5.6,yu?7.4:6.2,u),mx=lp(-1.35,-.55,u),mz=lp(-.35,.1,u),E=[x+mx+sin(a)*R,y+lp(3,2.9,u),q+mz+cos(a)*R],T=[x+mx,y+lp(yu?.75:1.4,yu?1.1:1.6,u),q+mz],b=z?1:1-Math.exp(-dt*7);
 for(let i=0;i<3;i++){KAM.E[i]=lp(E0[i],E[i],b);KAM.T[i]=lp(T0[i],T[i],b)}KAM.yer=[x,q];KAM.yy=y}}
/* basılmış kervan: develer, devrik araba, dökülen mal, tüten ateş */
function ilKerCiz(){const[X,Q]=ILV,Z=KAM.Z,yy=(x,z)=>meyY(x,z),D=[[-3.2,1.5,.4,0x8f2f36],[1.6,3.4,-.5,0x3a5f8a],[-1,-3.6,2.2,0x4f7a45]];if(!meyGor(X,yy(X,Q)+1,Q)&&!S.sh)return;
 D.forEach(([a,b,r,c],i)=>{const x=X+a,z=Q+b;BM=nd(I,x,yy(x,z),z,0,0,0,1.25);deve(0,0,0,r,sin(Z*.6+i),.04,[c,0x9a7a4a],1,1);BM=I});
 {const x=X+3.2,z=Q-1.4,m=nd(I,x,yy(x,z)+.55,z,.12,.7,.62);ek('kutu',m,2.9,.16,1.6,0x8a5a34,5);for(const s of[-1,1])ek('kutu',nd(m,0,.05,s*.78),2.9,.5,.1,0x7a4c2a,5);ek('sil',nd(m,-.9,-.1,.95,1.57),1.15,.12,1.15,0x5a3a22,5);const w=nd(I,x+2.1,yy(x+2.1,z+1)+.06,z+1,0,.3);ek('sil',w,1.15,.12,1.15,0x5a3a22,5);ek('sil',nd(w,0,.02,0),.3,.16,.3,0x8a5a34,5);for(let i=0;i<4;i++)ek('kutu',nd(w,0,.02,0,0,i*.785),1,.13,.07,0x8a5a34,5)}
 for(let i=0;i<9;i++){const a=i*2.4,r=2.2+h(i+60)*3.4,x=X+1+cos(a)*r,z=Q+sin(a)*r,y=yy(x,z);if(i%3===0)ek('sil',nd(I,x,y+.2,z,1.57,0,a),.36,1.35,.36,[0x9a2030,0x2f6db5,0xc9821f][i/3],12);else ek('kap',nd(I,x,y-.03,z,0,a),.75,.7,.65,i&1?0x9a7a4a:0xb08a56,12)}
 {const x=X+4.4,z=Q+2.6,y=yy(x,z);for(let i=0;i<5;i++)ek('kutu',nd(I,x+cos(i*1.3)*.25,y+.1,z+sin(i*1.3)*.25,.2,i*1.3),1,.14,.16,0x3a2a1e,5);for(let i=0;i<5;i++)ek('siv',nd(I,x+cos(i*1.3)*.22,y+.05,z+sin(i*1.3)*.22),.34,.75+sin(Z*8+i*2)*.2,.34,i&1?0xff8a24:0xffc23a,6);pl(x,y+1,z,3);if(Math.random()<.3)pt(x,y+1.1,z,rr(-.1,.3),rr(.9,1.5),0,2,.6,0x4a4240,.45,-.05)}
 if(!S.sh){const x=X+4.6,z=Q+4.6,b=S.T[0];ilDay(x,yy(x,z),z,Math.atan2(b.x-x,b.z-z),1.5,1)}}
{const _c=meyCiz;meyCiz=function(){_c();if(S?.il!==1)return;ilKerCiz();if(S.hy)for(const u of S.hy.u)meyKisi(S.hy,u);if(S.sh)ilSahCiz()}}
{const _k=meyKisi;meyKisi=function(T,u){if(S.sh&&u.t==='sen')return;_k(T,u)}}
{const _y=meyYazi;meyYazi=function(){if(!S.sh)return _y();$('joy').hidden=true;$('myz')?.replaceChildren()}}
/* pelerin dayıdan alınır: ilk savaşta sırtın boş */
{const _p=plnCiz;plnCiz=function(cm,o,...a){if(S?.il===1&&mod==='meydan'&&!S.sh?.p&&(o.zrh.ar||'ben')==='ben')return;return _p(cm,o,...a)}}
/* savaş alanından köye */
async function ilKoy(){const g0=G;await perde('Birkaç gün sonra, kendi toprağında',()=>{S=null;BG[3]=0;meyEl().remove();$('oyun').classList.remove('meyv');MEYH='';kynHaz();durK='';haritaAc()});if(G===g0)await kynBas()}
{const _m=mnBit;mnBit=function(v){ILG=!!MNU?.k&&v==='bil';_m(v)}}
/* ---------- köprü savaşının sonu ---------- */
{const _s=meySon;meySon=async function(){if(!S.il)return _s();if(S.il===1){return ilDayi()}const s=S,b=s.pu[1]>=s.pu[0],g=meyG(),T=s.T[0];g.gp+=b?3:2;meyOyBit(T);if(b)g.n++;for(const t in MEYO[T.D.or].n)g.tc[t]=(g.tc[t]||0)+1;G.i10=5;G.altin+=b?80:50;const yn=typeof meyAcBak==='function'?meyAcBak(1):[];kaydet();ses(b?'zafer':'davul');hud();await bekle(1400);if(S!==s)return;
 await kart(b?'Köprü bizim!':'Köprü açıldı','',[['Köye dön, haberi ver','','nar']],[[`<div><b>Sakız Hatun</b><small>${b?ILK.kaz:ILK.kay}</small></div>`,''],[`<div><small>Ganimetten payın</small><b>${b?80:50} altın</b></div>`,''],...(yn.length?[[`<div><small>Yeni savaş gücü</small><b>${yn.map(k=>MEYGU[k].ad).join(', ')} açıldı!</b></div>`,'']]:[])]);if(S===s)await meyCik()}}
{const _a=meyAdim;meyAdim=function(dt){_a(dt);const s=S;if(s?.il===2&&!s.kur&&!s.bit&&s.t>420){s.bit=1;meySon()}}}
/* ---------- köyde akış ---------- */
const ilOlur=()=>!!(G?.i10&&G.i10<9&&G.kyn&&!SHD&&!window.KYT&&!MNU&&!GR&&!kilit&&!ILC&&!SOR&&kynBu()&&!YR.kus&&!YR.yap&&!YR.sur&&!KKR&&!kynIc()&&$('panel').hidden);
const ilTk=async f=>{ILC=1;try{await f()}finally{ILC=0}};
let ILT=0;function ilTik(){if(!ilOlur()){ILT=0;return}const K=G.kyn;if(G.i10===2)return ilTk(kynAdHali);if(G.i10===3){if(!(K.sat>0&&(K.al.length>1||K.rzt)))return;if(++ILT<7)return;ILT=0;G.i10=4;return ilTk(()=>ilCagir(ILK.gel))}if(G.i10===5){if(++ILT<2)return;ILT=0;return ilTk(ilKutla)}if(G.i10===6&&ilBit(G.i10h)){if(++ILT<4)return;ILT=0;return ilTk(ilOdul)}}
setInterval(ilTik,600);
async function ilCagir(t){kaydet();ses('davul');const c=await kart('Sakız Hatun',t,[['Köprüye gidelim!','','nar'],['Birazdan gelirim','','alt']]);if(c){hud();return}await perde('Köprü',()=>{ILM=2;meyAc()})}
{const _g=EY.mgir;EY.mgir=()=>{if(G?.i10!==4||kilit||!meyOlur())return _g();return ilTk(()=>ilCagir(ILK.gel2))}}
{const _m=meyDug;meyDug=function(){_m();$('mdnm')?.classList.toggle('ilp',G?.i10===4);$('slnm')?.classList.toggle('ilp',G?.i10===6&&G.i10h===2&&!ilEks())}}
async function ilKutla(){kilit++;ses('zafer');ses('davul');pop('Köprü açıldı!','#ffd35a');const y=()=>yk(P.x,P.z),R=[0xffd35a,0xb8143a,0x2f8fd0,0x6fc06a,0xf4efe2];for(let i=0;i<26;i++){for(let k=0;k<7;k++){const a=rr(0,6.28),r=rr(1.5,6);pt(P.x+cos(a)*r,y()+rr(3,5.5),P.z+sin(a)*r,rr(-.6,.6),rr(-.2,.8),rr(-.6,.6),rr(1.6,2.6),rr(.12,.22),sec(R),1,0,.55)}if(i===8||i===17)ses('zafer');await bekle(120)}kilit--;await ilSec('Hasan Dede',`“Yol açıldı, ${kynP().ad} artık herkesin yolunun üstünde! Şimdi önce ne yapalım?”`)}
async function ilSec(ad,soz){const b=G.i10b||0,L=[0,1,2].filter(i=>!(b>>i&1)),c=await kart(ad,soz,L.map(i=>[ILH[i].ad,ILH[i].n,'nar']));G.i10h=L[c]??L[0];G.i10=6;ses('altin');pop(ILH[G.i10h].ad,'#ffd35a');hud();kaydet()}
/* hedefler */
const ilEks=()=>{for(const[m,n]of Object.entries(SLH.yaya[0].m)){const e=n-meyVarN(m);if(e>0)return[m,e]}return null},
 ilBit=i=>{const K=G.kyn,p=kynP();return i===0?K.al.length>2&&kyVeri(p).tarla.length>0&&p.parca.some(q=>q.t==='firin'):i===1?!!G.i10k:!!G.slh?.yn};
function ilHed(a){const K=G.kyn,p=kynP(),i=G.i10h;if(i===0){const t=!kyVeri(p).tarla.length?'tarla':!p.parca.some(q=>q.t==='firin')?'firin':null;if(!t)return a||{t:K.bk!=null?`${KYA[K.bk].ad} kuyunun başında bekliyor, yanına git`:K.gl?.length?'Üçüncü aile yolda, birazdan gelir':'Üçüncü aile için bir şehirde hana gir, biriyle tanış'};const e=Math.ceil(srFi(t)-G.altin);return e>0?{t:`${t==='tarla'?'Tarla':'Fırın'} için ${e} altın eksik, ${Object.keys(G.mal).length?'elindeki malı sat':'köylüden mal topla, sat'}`}:{t:`Ev düğmesine dokun: ${t==='tarla'?'tarla aç':'fırın kur'}`,ev:1}}
 if(i===1){if(K.kv.length)return a||{t:'Kervan yolda, varınca malını sat'};return kynGiden().length?{t:'Kervanı yükle, uzak bir şehre yolla',b:'kynk'}:{t:`${kynE(SEH[K.s].ad,1)}n mal al, kervana yükle`,b:'harta'}}
 const e=ilEks();return e?{t:`Askerlere ${kynMAd(...e)} lazım, ${kynNerde(e[0])}`,b:SEH[K.s].u[e[0]]?'harta':''}:{t:'Balta düğmesine dokun, askerlerine silah yap'}}
{const _k=kynAk;kynAk=function(){const a=_k(),K=G?.kyn;if(!K||SHD||!G.i10||G.i10>8||kynIc())return a;
 if(mod==='sehir'&&G.sehir===K.s&&G.i10===3&&K.sat>0&&G.as.length<2&&G.altin>=50&&a?.id==='kapi'&&!RZA)return{t:'Kazandığın parayla bir asker al, asker meydanına git',id:'kisla'};
 if(!kynBu())return a;if(K.kv.some(k=>k.es||k.yer)||K.bk!=null&&/istediği tamam|kuyunun başında bekliyor/.test(a?.t||''))return a;
 if(G.i10===4)return{t:'Köprü Haydar’da. Görevler düğmesine dokun'};if(G.i10===6)return ilBit(G.i10h)?a:ilHed(a);return a}}
{const _s=sat9;sat9=function(...a){_s(...a);if(G?.i10&&G.kyn&&(mod!=='sehir'||G.sehir!==G.kyn.s))G.i10k=1}}
async function ilOdul(){const h2=ILH[G.i10h],n=150;G.i10b=(G.i10b||0)|1<<G.i10h;G.altin+=n;altinYaz();paraUc();ses('zafer');kaydet();const son=G.i10b===7;await kart('Dayından mektup',h2.s,[[son?'Sağ ol dayı':'Sıradaki işe bakalım','','nar']],[[`<div><small>Mektubun içinden çıktı</small><b>${n} altın</b></div>`,'']]);if(son){G.i10=9;hud();kaydet();return}await ilSec('Hasan Dede','“Bunu da hallettik. Sırada ne var?”')}
MNS.yeni=k=>`<h2>Yeni oyun</h2>${k?'<p class="uy">Şu anki kervanın silinir, geri gelmez.</p>':''}<button class="nar" id="mnilk" data-m="yeni">Baştan başla<small>Savaşın ortasında açılır</small></button><button id="mnbil" data-m="bil">Açılışı atla<small>Doğrudan köyünden başla</small></button><button class="gr" data-m="s:ana">Vazgeç</button>`;
