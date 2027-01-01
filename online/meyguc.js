/* Savaş güçleri: 12 güç, savaşa en çok 4'ü girer. Her gücün 3 basamağı savaş puanıyla açılır, oynayışa göre çıkan üç pasiften biri seçilir.
   G.mey: gs seçilen güçler, gl {güç:0-3}, gp savaş puanı, ps pasif, oy {pasif:ne kadar uyduğu}, os biten savaş. Hızlı savaşta bunlar localStorage MEYLS içinde, kayda karışmaz.
   Takım: T.gs, T.gl, T.ps aynı şeyler; T.gc etkinin biteceği an, T.bk yeniden hazır olacağı an, T.kmt kementte, T.dvl davul etkisinde, T.vg vurgun */
const MEYGU={
 hiz:{ad:'Hızlan',bk:22,s:5,n:'Takımın 5 saniye yarı yarıya daha hızlı koşar.',b:['2 saniye daha sürer','Koşarken dere seni yavaşlatmaz']},
 nara:{ad:'Nara at',bk:30,s:2.2,n:'Yakındaki düşman geri savrulur, 2 saniye vuramaz.',b:['Daha uzaktakini de savurur','Yakındaki dostlar 4 saniye daha hızlı vurur']},
 ger:{ad:'Güçlü ok',bk:18,s:1.5,t:'okcu',n:'Okçuların yayı iyice gerer, üç kat güçlü birer ok atar.',b:['Oklar daha da sert vurur','Vurulan asker kısa süre sersemler']},
 pyd:{ad:'Piyade gücü',bk:26,s:7,t:'yaya',n:'Piyadelerin 7 saniye daha sert vurur, daha az yara alır.',b:['3 saniye daha sürer','Mızraklıların da güçlenir']},
 kal:{ad:'Kalkan duvarı',bk:24,s:5,t:'yaya',n:'Piyadelerin kalkanları birleştirir, 5 saniye önden gelen ok işlemez.',b:['2 saniye daha sürer','Yandan gelen ok da işlemez']},
 yag:{ad:'Ok yağmuru',bk:26,s:3,t:'okcu',n:'Düğmeye bas, sonra yere dokun: oraya 3 saniye ok yağar. Düğmeye iki kere basarsan hedefine yağar.',b:['Daha geniş yere yağar','Oklar daha sert vurur']},
 dik:{ad:'Mızrak dik',bk:22,s:4,t:'miz',n:'4 saniye boyunca mızraklılarına yaklaşan atlı durur, yaralanır.',b:['2 saniye daha sürer','Duran atlı iki kat uzun sersemler']},
 drt:{ad:'Dörtnala',bk:24,s:1.1,t:'atli',n:'Atlıların düşmanın içinden ezip geçer, sonra yanına döner.',b:['Daha uzağa kadar giderler','Çarptıkları asker sersemler']},
 sar:{ad:'Yara sar',bk:34,s:4,n:'Savaşın ortasında takımın 4 saniyede biraz can toplar.',b:['Daha çok can toplar','Düşen bir askerin ayağa kalkar']},
 kmt:{ad:'Kement',bk:26,s:2,n:'Hedefindeki takımın başını yakalarsın, takımı 2 saniye yürüyemez.',b:['1 saniye daha tutar','Yakaladığın takımı kendine çekersin']},
 toz:{ad:'Toz bulutu',bk:26,s:5,n:'5 saniye toza karışırsın, uzaktaki okçular seni göremez.',b:['2 saniye daha sürer','Toz içinde daha az yara alırsın']},
 dav:{ad:'Davul',bk:28,s:6,n:'Sen ve yakındaki dost takımlar 6 saniye daha hızlı vurur.',b:['Daha uzaktaki dostlar da duyar','Davulu duyan daha az yara alır']}},
 MEYPA={gz:{ad:'Keskin göz',n:'Okçularının her dördüncü oku çok sert vurur.',w:'Okçularla çok vurdun'},
 in:{ad:'İnatçı',n:'Sana ne kadar çok takım yüklenirse o kadar az yara alırsın.',w:'Kalabalığın içinde kaldın'},
 vg:{ad:'Vurgun',n:'Bir takım düşürünce 6 saniye hızlanır, daha sert vurursun.',w:'Çok takım düşürdün'},
 yr:{ad:'Bekçi',n:'Köprüde, tepede ve kuyuda beşte bir daha az yara alırsın.',w:'Köprüyü ve tepeyi tuttun'},
 ak:{ad:'Akıncı',n:'Koşarken atlıların ve sen dörtte bir daha sert vurursunuz.',w:'Atlılarla çok vurdun'},
 kn:{ad:'Dayanıklı',n:'Piyade ve mızraklıların vurdukça can toplar.',w:'Yakın dövüşte çok vurdun'},
 pu:{ad:'Pusucu',n:'Arkadan vuruşların daha da sertleşir.',w:'Düşmana arkadan vurdun'},
 om:{ad:'Omuz omuza',n:'Yakında dost takım varken daha sert vurursun.',w:'Dostlarının yanında dövüştün'}},
 MEYMX=4,MEYBD=[1,2,3],MEYLS='ipek-hsv',
 /* güçlerin açılması (3014T, kullanıcının kararı): ikisi baştan açık, ikisini usta ucuza öğretir, kalan sekizi yapboz gibi dört parçayla açılır. Parçalar sandıktan çıkar (sandikci.js) */
 MEYKL={hiz:{t:'bas'},nara:{t:'bas'},pyd:{t:'altin',f:100},ger:{t:'altin',f:100},...Object.fromEntries(['kal','toz','dik','drt','dav','yag','sar','kmt'].map(k=>[k,{t:'prc',p:4}]))};
/* 32 ayrı parça: her gücün dört köşesi. G.mey.yb={güç: hangi köşeler var (dört bit)}. Hepsinin çıkma ihtimali aynı, sende olan parça altına döner (kullanıcının kararı, 3014U) */
const YPAL=200,ypL=()=>Object.keys(MEYKL).filter(k=>MEYKL[k].t==='prc'),ypG=()=>{const g=meyG();if(!g.yb){g.yb={};/* 3014T kaydı: sayı tutuyordu */for(const k of ypL()){const n=Math.min(3,g.prc?.[k]||0);if(n&&!g.ac.includes(k))g.yb[k]=(1<<n)-1}g.prc={}}return g.yb},ypV=k=>meyG().ac.includes(k)?15:ypG()[k]||0,ypN=k=>[0,1,2,3].filter(i=>ypV(k)>>i&1).length;
Object.assign(IK,{klt9:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',g9kal:'<path d="M3 5l4.500 1.500v6c0 3-1.500 4.500-4.500 6M21 5l-4.500 1.500v6c0 3 1.500 4.500 4.500 6M12 4l4 1.500v6c0 3.500-1.500 5.500-4 7-2.500-1.500-4-3.500-4-7v-6zM12 8v6"/>',g9yag:'<path d="M6 3v10M3.500 10.500L6 13.500l2.500-3M12 5v10M9.500 12.500l2.500 3 2.500-3M18 3v10M15.500 10.500l2.500 3 2.500-3M4 20h16"/>',g9dik:'<path d="M4 21L11 6M9 21l5-13M15 21l4-12M11 6l-3 1.500L12 3zM14 8l-2.500 1L15 4.500zM19 9l-2.500.500L20.500 5z"/>',g9drt:'<path d="M7 20H4.500C3 12 5 4 12 4s9 8 7.500 16H17c1.500-6 0-12-5-12S5.500 14 7 20ZM5.500 10h0M18.500 10h0"/>',g9sar:'<path d="M12 20C6 16 3 12.500 3 9a4.500 4.500 0 0 1 9-1 4.500 4.500 0 0 1 9 1c0 3.500-3 7-9 11ZM12 9v6M9 12h6"/>',g9kmt:'<ellipse cx="14" cy="8" rx="7" ry="4.500"/><path d="M8 10.500C5 13 9 15 7 17.500 5.800 19 4 19 3 21"/>',g9toz:'<path d="M6 17a4 4 0 0 1 .500-8 5.500 5.500 0 0 1 10.500 1 3.500 3.500 0 0 1 .500 7zM4 21h7M14 21h6"/>',g9dav:'<ellipse cx="12" cy="8" rx="8" ry="3.500"/><path d="M4 8v8c0 2 3.500 3.500 8 3.500s8-1.500 8-3.500V8M7 11l3 8M17 11l-3 8M15 2l-3 5"/>'});
const meySv=(T,k)=>T.gl?.[k]||0,meyGcV=(T,k)=>(T.gc?.[k]||0)>S.t,meyBkS=(T,k)=>MEYGU[k].bk*(meySv(T,k)>1?.78:1)*zrE(T,'tk'),
 meyTr=(T,t)=>T.u.some(u=>u.t===t&&!u.olu),
 meyGcOl=(T,k)=>meyVar(T)&&(T.bk?.[k]||0)<=S.t&&(!MEYGU[k].t||meyTr(T,MEYGU[k].t))&&(k!=='kal'||slKal(T))&&((k!=='ger'&&k!=='yag')||meyOkV(T)>=1),
 meyPyd=(T,t)=>meyGcV(T,'pyd')&&(t==='yaya'||t==='miz'&&meySv(T,'pyd')>2),meyKmt=T=>(T.kmt||0)>S.t,meyDvl=T=>(T.dvl||0)>S.t,
 meyKmO=(T,D)=>D&&meyVar(D)&&D.kor<=S.t&&(D.kmB||0)<=S.t&&Math.hypot(D.x-T.x,D.z-T.z)<15,
 meyYerde=T=>MEYYR.some(q=>Math.hypot(T.x-q.x,T.z-q.z)<q.r);
/* güç kullanma. n: ok yağmurunun yeri [x,z] */
function meyGuc9(T,k,n){if(!meyGcOl(T,k))return 0;const q=MEYGU[k],L=meySv(T,k),yk2=meyYak(T.x,T.z,30),H=T.hedef;
 if(k==='kmt'&&!meyKmO(T,H))return 0;if(k==='yag'&&!n){if(!H||!meyVar(H))return 0;n=[H.x+(H.yx||0)*H.hz*.5,H.z+(H.yz||0)*H.hz*.5]}
 const s=q.s+(L>0?({hiz:2,pyd:3,kal:2,dik:2,kmt:1,toz:2,drt:.45})[k]||0:0);(T.gc??={})[k]=S.t+s;(T.bk??={})[k]=S.t+meyBkS(T,k);T.kor=0;
 if(k==='hiz'&&yk2){meyToz(T.x,T.z,2.4,14);ses('nal')}
 if(k==='ger')for(const u of T.u)if(u.t==='okcu'&&!u.olu)u.grk=S.t+1.5;
 if(k==='pyd'&&yk2)for(const u of T.u)if(!u.olu&&meyPyd(T,u.t))meyToz(u.x,u.z,.8,5);
 if(k==='nara'){const R=L>0?15:12;for(const D of S.T)if(meyDus(D,T)&&meyVar(D)&&D.kor<=S.t)for(const u of D.u){if(u.olu)continue;const dx=u.x-T.x,dz=u.z-T.z,d=Math.hypot(dx,dz)||1;if(d>R)continue;const b=u.t==='sen'||u.k>1?.6:1;u.sk=S.t+q.s*b*zrE(D,'bas')/bnE(u,4);u.grk=0;u.drt=null;u.kd=S.t;u.pvx=dx/d*9*b*(1.25-d/(R*1.4));u.pvz=dz/d*9*b*(1.25-d/(R*1.4))}
  if(L>2)for(const D of S.T)if(!meyDus(D,T)&&meyVar(D)&&Math.hypot(D.x-T.x,D.z-T.z)<14)D.dvl=Math.max(D.dvl||0,S.t+4);
  if(yk2)meyToz(T.x,T.z,5,26)}
 if(k==='kal'&&yk2){for(const u of T.u)if(!u.olu&&u.t==='yaya')meyToz(u.x,u.z,.6,4);ses('celik')}
 if(k==='yag'){const d=Math.hypot(n[0]-T.x,n[1]-T.z),f=Math.min(1,26/(d||1));(S.yg??=[]).push({A:T,x:T.x+(n[0]-T.x)*f,z:T.z+(n[1]-T.z)*f,r:L>0?7.4:6,g:L>2?1.4:1,t0:S.t,bit:S.t+s,tk:.45});let okS=0;for(const u of T.u)if(u.t==='okcu'&&!u.olu){u.yg9=S.t+s-.3;u.vt=S.t;u.cd=Math.max(u.cd,1.2);okS+=u.k}meyOkAl(T,Math.max(3,Math.round(okS*1.5)));if(yk2)ses('ok')}
 if(k==='dik'){T.dkN=S.t;if(yk2){for(const u of T.u)if(!u.olu&&u.t==='miz')meyToz(u.x,u.z,.7,4)}}
 if(k==='drt'){const a=H&&meyVar(H)?Math.atan2(H.x-T.x,H.z-T.z):T.ry;for(const u of T.u)if(u.t==='atli'&&!u.olu)u.drt={a,bit:S.t+s*bnE(u,3),h:new Set};if(yk2){ses('nal');ses('at');meySars(.12)}}
 if(k==='sar'){if(L>2){const u=T.u.find(u=>u.olu&&u.t!=='sen')||T.u.find(u=>u.olu);if(u){u.olu=0;u.can=u.mx*.35;u.x=T.x;u.z=T.z;u.sv8=0}}if(yk2)ses('gul')}
 if(k==='kmt'){H.kmt=S.t+s*zrE(H,'bas');H.kmB=S.t+s+10;H.kmA=T;H.kmC=L>2;H.u[0].drt=null;if(yk2)ses('ok');if(H.ben)pop('Kementle yakalandın!','#ffb09a')}
 if(k==='toz'&&yk2)meyToz(T.x,T.z,5,34)
 if(k==='dav'){const R=L>0?26:18;for(const D of S.T)if(!meyDus(D,T)&&meyVar(D)&&Math.hypot(D.x-T.x,D.z-T.z)<R){D.dvl=S.t+s;D.dvk=L>2?S.t+s:0;}}
 return 1}
/* bilgisayar bu gücü şimdi kullanmak ister mi */
function meyIst(T,k,H,d){const r=Math.random(),f=meyCan(T)/meyTop(T);return({hiz:()=>(T.kac||d>16)&&r<.3,nara:()=>T.sal.size>=2&&d<9,ger:()=>d<20&&d>6&&r<.5,pyd:()=>d<8&&r<.5,kal:()=>[...T.sal.keys()].some(a=>meyOkc(a)>.3)&&r<.5,yag:()=>d<23&&H&&H.hz<3&&r<.5,dik:()=>S.T.some(q=>meyDus(q,T)&&meyVar(q)&&meyTr(q,'atli')&&Math.hypot(q.x-T.x,q.z-T.z)<11),drt:()=>d>5&&d<15&&r<.5,sar:()=>f<.6&&S.t-(T.sn??-9)<5,kmt:()=>meyKmO(T,H)&&(d>7||H.kac)&&r<.35,toz:()=>[...T.sal.keys()].some(a=>meyOkc(a)>.3&&Math.hypot(a.x-T.x,a.z-T.z)>9)&&r<.5,dav:()=>d<9&&r<.4})[k]()}
function meyGucDus(T){const H=T.hedef,d=H?Math.hypot(H.x-T.x,H.z-T.z):99;for(const k of[...T.gs].sort(()=>Math.random()-.5))if(meyGcOl(T,k)&&meyIst(T,k,H,d)&&meyGuc9(T,k))return}
const meyBotGuc=(T,D)=>{const n=G.mey?.n||0,L=Object.keys(MEYGU).filter(k=>!MEYGU[k].t||MEYO[D.or].n[MEYGU[k].t]).sort(()=>Math.random()-.5).slice(0,MEYMX);T.gs=L;T.gl={};for(const k of L)T.gl[k]=ri(0,Math.min(3,1+Math.floor(n/4)));T.ps=G.mey?.ps||MEYHZ||(G.mey?.n||0)>5?sec(Object.keys(MEYPA)):null};
/* her adımda: ok yağmuru, dikilen mızraklar, kement */
function meyGucAdim(dt){S.yg=(S.yg||[]).filter(q=>q.bit>S.t);for(const q of S.yg){q.tk-=dt;if(q.tk>0)continue;q.tk=.21;const ok=q.A.u.filter(u=>u.t==='okcu'&&!u.olu);if(!ok.length)continue;const n=ok.reduce((a,u)=>a+meyPip(u),0),L=[];for(const T of S.T)if(meyDus(T,q.A)&&meyVar(T)&&T.kor<=S.t)for(const h of T.u)if(!h.olu&&Math.hypot(h.x-q.x,h.z-q.z)<q.r)L.push([T,h]);
  for(let i=0;i<2&&L.length;i++){const[T,h]=L.splice(ri(0,L.length-1),1)[0];meyVur(q.A,ok[0],T,h,5.6*n*.115*q.g*meyKat(q.A,'okcu')*(L.length<2?.7:1),1);if(MEYRK)h.rn=[0x6a3cf0,S.t,.35]}}
 for(const T of S.T){if(!meyVar(T))continue;if(meyGcV(T,'dik'))for(const D of S.T)if(meyDus(D,T)&&meyVar(D)&&D.kor<=S.t)for(const h of D.u){if(h.olu||!MEYT[h.t].m||h.dkN===T.dkN)continue;const u=T.u.find(u=>u.t==='miz'&&!u.olu&&Math.hypot(u.x-h.x,u.z-h.z)<4.6);if(!u)continue;h.dkN=T.dkN;const d=Math.hypot(h.x-u.x,h.z-u.z)||1,b=h.t==='sen'?.5:1;h.drt=null;h.sk=S.t+1.2*b*(meySv(T,'dik')>2?2:1);h.kd=S.t;h.pvx=(h.x-u.x)/d*6*b;h.pvz=(h.z-u.z)/d*6*b;u.vt=S.t;if(meyYak(h.x,h.z,28)){meyToz(h.x,h.z,1.4,9);ses('at')}meyVur(T,u,D,h,MEYT.miz.g*2.6*meyPip(u)*meyKat(T,'miz'))}
  if(meyKmt(T)&&T.kmC&&meyVar(T.kmA)){const dx=T.kmA.x-T.x,dz=T.kmA.z-T.z,d=Math.hypot(dx,dz)||1;if(d>6.5){T.x+=dx/d*3.4*dt;T.z+=dz/d*3.4*dt}}
  if(T.kmt&&!meyVar(T.kmA||{u:[],olu:1}))T.kmt=0}}
/* atlının dörtnala gidişi: true dönerse bu adımda başka iş yapmaz */
function meyDrt(T,u,D,dt){const q=u.drt;if(S.t>q.bit){u.drt=null;return 0}const v=17,x=u.x+sin(q.a)*v*dt,z=u.z+cos(q.a)*v*dt;if(Math.abs(x)<MEYW+2&&Math.abs(z)<MEYL+2){u.x=x;u.z=z}else q.bit=0;u.w=1;u.f+=v*dt*(MEYT[u.t].m?atHiz(u.dv,1,u.t==='sen'?1.89:1.02):1.4);let e=q.a-u.ry;e=Math.atan2(sin(e),cos(e));u.ry+=e*Math.min(1,dt*12);if(meyYak(u.x,u.z,28)&&Math.random()<dt*14)tz(u.x,meyY(u.x,u.z)+.1,u.z,2,1);
 for(const E of D)for(const h of E.u){if(h.olu||q.h.has(h)||Math.hypot(h.x-u.x,h.z-u.z)>(u.k>1?2.6:1.9))continue;q.h.add(h);const y=sin(q.a)*(h.z-u.z)-cos(q.a)*(h.x-u.x)>0?1:-1;h.pvx=(sin(q.a)*.5-cos(q.a)*y)*6;h.pvz=(cos(q.a)*.5+sin(q.a)*y)*6;h.kd=S.t;if(meySv(T,'drt')>2)h.sk=S.t+(h.t==='sen'?.6:1.2);u.vt=S.t;meyVur(T,u,E,h,MEYT.atli.g*1.5*meyPip(u)*meyKat(T,'atli'));if(T.olu)return 1}return 1}
/* ---------- pasifler ---------- */
/* vuran takımın pasifi vuruşu, yiyenin pasifi yarayı değiştirir. b: vuruşun yönü (eksi arkadan) */
const meyPsV=(A,u,b)=>(A.ps==='pu'&&b<-.4?1.28:1)*(A.ps==='ak'&&MEYT[u.t].m&&A.hz>3?1.25:1)*((A.vg||0)>S.t?1.2:1)*(A.ps==='om'&&meyDost(A)?1.15:1),
 meyPsA=T=>(T.ps==='in'?1-.12*Math.min(3,Math.max(0,T.sal.size-1)):1)*(T.ps==='yr'&&meyYerde(T)?.8:1)*(meyGcV(T,'toz')&&meySv(T,'toz')>2?.8:1)*((T.dvk||0)>S.t?.85:1),
 meyDost=T=>S.T.some(q=>q!==T&&!meyDus(q,T)&&meyVar(q)&&Math.hypot(q.x-T.x,q.z-T.z)<13);
/* oyuncunun nasıl oynadığını sayar */
const meyOy=T=>T.oy??={top:.1,gz:0,ak:0,kn:0,pu:0,vg:0,in:0,yr:0,om:0,t:.1};
function meyOyV(A,u,k,b){const o=meyOy(A);o.top+=k;if(u.t==='okcu')o.gz+=k;else if(u.t==='atli')o.ak+=k;else if(u.t!=='sen')o.kn+=k;if(b<-.4)o.pu+=k}
function meyOyT(T,dt){const o=meyOy(T);o.t+=dt;if(T.sal.size>1)o.in+=dt;if(meyYerde(T))o.yr+=dt;if(meyDost(T))o.om+=dt}
function meyOyBit(T){const o=meyOy(T),g=meyG(),p=g.oy,y={gz:o.gz/o.top,ak:o.ak/o.top*1.2,kn:o.kn/o.top*1.1,pu:o.pu/o.top*1.3,vg:o.vg*.16,in:o.in/o.t*2,yr:o.yr/o.t*1.1,om:o.om/o.t*.8};for(const k in y)p[k]=+(g.os?(p[k]||0)*.6+y[k]*.4:y[k]).toFixed(3);g.os++}
const meyPsL=()=>{const p=meyG().oy;return Object.keys(MEYPA).sort((a,b)=>(p[b]||0)-(p[a]||0)).slice(0,3)};
/* ---------- çizim ---------- */
function meyGucCiz(){const Z=S.t;meyEtCiz();
 for(const T of S.T){if(!meyVar(T)||!meyGor(T.x,meyY(T.x,T.z)+1,T.z))continue;const c=MEYR[1-T.yan][1];
  if(meyGcV(T,'kal')){const k=ys(0,.25,MEYGU.kal.s+2-(T.gc.kal-Z)),n=meySv(T,'kal')>2?17:11,w=meySv(T,'kal')>2?1.75:.95;for(let i=0;i<n;i++){const a=T.ry+(i/(n-1)*2-1)*w,x=T.x+sin(a)*5.6,z=T.z+cos(a)*5.6,m=nd(I,x,meyY(x,z)+.15,z,-.12,a);ek('kutu',nd(m,0,.75*k,0),.98,1.35*k,.12,i&1?c:0xe8d8b0,12);ek('kure',nd(m,0,.75*k,.1),.32,.32,.2,0xd8a850,7)}}
  if(meyGcV(T,'dik'))for(const u of T.u)if(!u.olu&&u.t==='miz')for(let i=-1;i<2;i++){const m=nd(I,u.x+cos(u.ry)*i*.45,meyY(u.x,u.z)+.35,u.z-sin(u.ry)*i*.45,.95,u.ry+i*.16);ek('sil',m,.09,3.3,.09,0x8a5c34,5);ek('siv',nd(m,0,3.3,0),.24,.6,.24,0xe4ecee,7)}
  if(meyKmt(T)&&meyVar(T.kmA))meyKmCiz(T);
  if(meyGcV(T,'toz')&&meyYak(T.x,T.z,34)){meySisK(T.x,T.z,8,0xb8986a,.5*kl((T.gc.toz-Z)*2),8);for(let i=0;i<4;i++){const a=rr(0,6.28),r=3+Math.sqrt(Math.random())*4,x=T.x+cos(a)*r,z=T.z+sin(a)*r;pt(x,meyY(x,z)+rr(.2,2.2),z,-sin(a)*4,rr(.2,.9),cos(a)*4,rr(.9,1.4),rr(1.1,2),i&1?0xd8c094:0xb89a6c,.42,0,1)}}
  if(meyDvl(T)&&Math.random()<.12&&meyYak(T.x,T.z,30)){const u=sec(T.u);if(!u.olu)meySac(u.x,meyY(u.x,u.z)+1.6,u.z,0xffb860,1,1.2,.16)}
  if((T.vg||0)>Z&&Math.random()<.2&&meyYak(T.x,T.z,30)){const u=sec(T.u);if(!u.olu)meySac(u.x,meyY(u.x,u.z)+.6,u.z,0xffd070,1,1.6,.16)}}}
/* ekranda basılan yerin meydandaki karşılığı */
function meyZem(X,Y){const T=S.T[0];let x=T.x,z=T.z;const f=(x,z)=>{const p=izdus(x,meyY(x,z),z);return p[2]?[p[0]-X,p[1]-Y]:null};for(let i=0;i<14;i++){const a=f(x,z),b=f(x+.1,z),c=f(x,z+.1);if(!a||!b||!c)return null;if(Math.hypot(...a)<3)return[x,z];const A=(b[0]-a[0])*10,C=(b[1]-a[1])*10,B=(c[0]-a[0])*10,D=(c[1]-a[1])*10,q=A*D-B*C;if(Math.abs(q)<1e-3)return null;let dx=-(a[0]*D-a[1]*B)/q,dz=-(a[1]*A-a[0]*C)/q;const l=Math.hypot(dx,dz);if(l>9){dx*=9/l;dz*=9/l}x+=dx;z+=dz}return Math.hypot(...(f(x,z)||[99,99]))<30?[x,z]:null}
/* ---------- güç seçme, açma ve geliştirme ekranı: hem savaştan önce (#mey) hem karakter ekranında ---------- */
let MEYGS='hiz';
const meyAcik=k=>MEYHZ||meyG().ac.includes(k),
 meyAcOl=k=>{const g=meyG(),q=MEYKL[k];if(!q||g.ac.includes(k))return 0;if(q.t==='bas')return 1;if(q.t==='sav')return g.os>=q.n;if(q.t==='kaz')return g.n>=q.n;if(q.t==='okcu')return!!G.ord?.l?.some(a=>a.t==='okcu');if(q.t==='is')return(g.is[q.k]||0)>=q.n;if(q.t==='prc')return ypV(k)===15;return 0},
 meyAcAl=(k,sessiz=0)=>{const g=meyG();if(g.ac.includes(k))return 0;g.ac.push(k);if(g.gs.length<MEYMX&&!g.gs.includes(k))g.gs.push(k);if(!sessiz){ses('zafer');pop(`Yeni güç açıldı: ${MEYGU[k].ad}!`,'#ffd35a')}meyKay();return 1},
 meyAcBak=(sessiz=0)=>{if(MEYHZ)return[];const y=[];for(const k in MEYKL)if(meyAcOl(k)&&meyAcAl(k,1))y.push(k);if(y.length&&!sessiz){ses('zafer');pop(`Yeni güç açıldı: ${y.map(k=>MEYGU[k].ad).join(', ')}!`,'#ffd35a')}return y},
 /* rastgele bir parça verir. ac: güç açıldı, es: zaten vardı */
 meyPrcVer=()=>{const L=ypL(),k=L[ri(0,L.length-1)],i=ri(0,3);if(ypV(k)>>i&1){kazan(YPAL);return{k,i,es:1}}ypG()[k]=(ypG()[k]||0)|1<<i;return{k,i,es:0,ac:ypG()[k]===15?meyAcAl(k,1):0}},
 meyAcNot=k=>{const g=meyG(),q=MEYKL[k];if(!q)return'';if(q.t==='altin')return`Ustası öğretir, ${q.f} altın.`;if(q.t==='prc')return`${ypN(k)}/4 parça. Parçalar sandıktan çıkar, sandıkçıdan da alabilirsin.`;return''};
const meyLsOku=()=>{const g=meyG();let q=null;try{q=JSON.parse(localStorage.getItem(MEYLS)||'null')}catch(e){}Object.assign(g,{ac:Object.keys(MEYGU),gs:['hiz','nara','ger','pyd'],gl:{},gp:12,ps:null,oy:{},os:0},q&&Array.isArray(q.gs)?{gs:q.gs.filter(k=>MEYGU[k]).slice(0,MEYMX),gl:q.gl||{},gp:+q.gp||0,ps:MEYPA[q.ps]?q.ps:null,oy:q.oy||{},os:+q.os||0}:{})},
 meyKay=()=>{if(!MEYHZ)return kaydet();const{gs,gl,gp,ps,oy,os}=meyG();try{localStorage.setItem(MEYLS,JSON.stringify({gs,gl,gp,ps,oy,os}))}catch(e){}},
 meyUcret=k=>MEYBD[meyG().gl[k]||0],meyGelV=()=>Object.keys(MEYGU).some(k=>meyAcik(k)&&meyUcret(k)&&meyUcret(k)<=meyG().gp);
function meyGucHtml(){meyAcBak(1);const g=meyG(),k=MEYGS,q=MEYGU[k],ac=meyAcik(k),L=g.gl[k]||0,u=meyUcret(k),al=g.gs.includes(k),kl9=MEYKL[k],B=[q.b[0],'Daha çabuk yeniden hazır olur',q.b[1]],P=meyPsL();
 return`<div class="gch"><p class="gcp"><span>Açık <b>${MEYHZ?12:g.ac.length}/12</b> · Seçili <b>${g.gs.length}/${MEYMX}</b></span><span>Savaş puanın <b>${g.gp}</b></span></p>
 <div class="gcl">${Object.entries(MEYGU).map(([a,o])=>{const ok=meyAcik(a),pr=MEYKL[a]?.t==='prc'&&!ok?ypN(a):null;return`<button data-a="ggs:${a}" class="${a===k?'bk9 ':''}${ok&&g.gs.includes(a)?'al':''}${ok?'':pr!=null&&MEYKL[a].t==='prc'?' ypb':' klt'}" aria-pressed="${ok&&g.gs.includes(a)}">${pr!=null&&typeof ypRes==='function'?ypRes(a,ypV(a)):gcIm(a)}<small>${o.ad}</small>${ok?`<i>${[0,1,2].map(i=>`<u class="${i<(g.gl[a]||0)?'d':''}"></u>`).join('')}</i>`:`<b class="gkl">${pr!=null?`${pr}/${MEYKL[a].p}`:ik('klt9',11)}</b>`}</button>`}).join('')}</div>
 <div class="gcd"><h4>${q.ad}${q.t?`<small>${MEYT[q.t].ad} ister</small>`:''}</h4><p>${q.n}</p>${ac?`<ol>${B.map((s,i)=>`<li class="${i<L?'d':i===L?'s':''}">${s}</li>`).join('')}</ol>
 <div class="gcb"><button data-a="gga:${k}" class="${al||g.gs.length>=MEYMX?'alt':'nar'}">${al?'Çıkar':g.gs.length>=MEYMX?'Dört güç dolu':'Savaşa al'}</button>${u?`<button data-a="ggl:${k}" class="${g.gp>=u?'nar':'alt'}" ${g.gp>=u?'':'disabled'}>Geliştir<small>${u} puan</small></button>`:'<em>Tamamı açıldı</em>'}</div>`:`<p class="gkly">${meyAcNot(k)}</p><div class="gcb">${kl9?.f?`<button data-a="ggu:${k}" class="${G.altin>=kl9.f?'nar':'alt'}" ${G.altin>=kl9.f?'':'disabled'} style="grid-column:1/-1">Ustadan öğren<small>${kl9.f} altın</small></button>`:`${typeof scVar==='function'&&scVar()&&mod!=='meydan'?'<button data-a="scgit" class="nar" style="grid-column:1/-1">Sandıkçıya bak</button>':''}`}</div>`}</div>
 <div class="gps"><h4>Pasif yeteneğin</h4>${g.os?`<p>Oynayışına bakınca bu üçü sana uyuyor. Birini seç, istediğin zaman değiştir.</p>${[...P,...(g.ps&&!P.includes(g.ps)?[g.ps]:[])].map(a=>`<button data-a="ggp:${a}" class="${g.ps===a?'al':''}" aria-pressed="${g.ps===a}"><b>${MEYPA[a].ad}</b><span>${MEYPA[a].n}</span><small>${MEYPA[a].w}</small></button>`).join('')}`:'<p>İlk savaşından sonra nasıl oynadığına bakılır, sana uyan üç yetenek çıkar.</p>'}</div></div>`}
function meyGucEk(){meyEl().className='kr';const e=meyEl().querySelector('.mgk'),y=e?e.scrollTop:0;meyEl().innerHTML=`<div class="mkr mgk"><h2>Güçlerin</h2>${meyGucHtml()}<div class="mal"><button data-a="mas:0" class="nar" style="grid-column:1/-1">Tamam</button></div></div>`;meyEl().querySelector('.mgk').scrollTop=y}
const meyGucYen=()=>{if(mod==='meydan')meyGucEk();else panelCiz()};
EY.gca=()=>{ses('tik');meyGucEk();meyEl().querySelector('.mgk').scrollTop=0};EY.ggs=k=>{MEYGS=k;ses('tik');meyGucYen()};
EY.gga=k=>{if(!meyAcik(k))return ses('kotu');const g=meyG(),i=g.gs.indexOf(k);if(i>=0){if(g.gs.length<2)return ses('kotu');g.gs.splice(i,1)}else if(g.gs.length>=MEYMX){ses('kotu');return pop('Önce birini çıkar','#ffe2a0')}else g.gs.push(k);ses('tik');meyKay();meyGucYen()};
EY.ggl=k=>{if(!meyAcik(k))return ses('kotu');const g=meyG(),u=meyUcret(k);if(!u||g.gp<u)return ses('kotu');g.gp-=u;g.gl[k]=(g.gl[k]||0)+1;ses(g.gl[k]>2?'zafer':'altin');meyKay();meyGucYen();document.querySelector('.gcl .bk9')?.classList.add('gel')};
EY.ggu=k=>{const q=MEYKL[k];if(meyAcik(k)||!q?.f||G.altin<q.f)return ses('kotu');kazan(-q.f);meyAcAl(k,0);meyGucYen();document.querySelector('.gcl .bk9')?.classList.add('gel')};
EY.ggp=k=>{const g=meyG();g.ps=g.ps===k?null:k;ses('altin');meyKay();meyGucYen()};
/* savaş öncesi ekranındaki güç sırası */
const meyGucSira=()=>{const g=meyG(),n=MEYO[MEYD.or].n;return`<button class="gcs" data-a="gca"><b>Güçlerin</b><span>${g.gs.map(k=>`<i class="${MEYGU[k].t&&!n[MEYGU[k].t]?'yok':''}">${gcIm(k)}</i>`).join('')}</span><small class="${meyGelV()||g.os&&!g.ps?'var':''}">${g.os&&!g.ps?'Pasif seç':meyGelV()?`${g.gp} puan`:'Değiştir'}</small></button>${g.gs.some(k=>MEYGU[k].t&&!n[MEYGU[k].t])?'<p class="gcu">Soluk görünen gücün askeri bu takımda yok.</p>':''}`};
/* karakter ekranı: Savaş düğmesi */
{const _k=pKisi;pKisi=function(){const s=_k();if(!G.kyn)return s;const n=meyG().gp,b=`<button data-a="kr:gucler" class="yv us" role="tab" aria-selected="${KRS==='gucler'}">${ik('kil9',24)}<span>Savaş</span>${meyGelV()?'<i>+</i>':''}</button>`;return s.replace(/<\/div>(\s*<section class="kr-alt)/,b+'</div>$1')}}
{const _u=ustDet;ustDet=k=>k==='gucler'?'<h3>Savaş güçlerin</h3>'+meyGucHtml():_u(k)}
