/* Köyde iş ekranı ve iş yerleri (3015C).
   KKIY (koykur.js'te boş durur, burada dolar): çalışanı olan yapılar. n: bir yapıda kaç kişi (en çok iki yapı sayılır), alt: ne iş yaptığı, tek: bir kişinin faydası.
   Kaç kişi verildiği öteki işler gibi p.is içinde. Yapının kendi faydası eskisi gibi durur, çalışan üstüne ekler (kkIyN).
   Çizim: g.yis tezgâhın türü (khZan ve iyTez), g.tas 'cay' | 'kova' | 'un' taşıdığı şey. */
Object.assign(KKIY,{
 nalbant:{n:2,ad:'Nalbant',alt:'nalbantta çalışıyor',yis:'nalbant',tek:'Kervan yolu kişi başı %4 kısalır',v:n=>`Kervan yolu %${n*4} kısa`},
 marangoz:{n:3,ad:'Marangoz',alt:'marangozda çalışıyor',yis:'marangoz',tek:'İnşaat kişi başı %4 kısalır',v:n=>`İnşaat %${n*4} kısa`},
 terzi8:{n:3,ad:'Dokumacı',alt:'dokuma evinde çalışıyor',yis:'dokumacı',tek:'Pamuk ve keten kişi başı %10 artar',v:n=>`Pamuk ve keten %${n*10} fazla`},
 degirmen:{n:2,ad:'Değirmenci',alt:'değirmende çalışıyor',tek:'Fırın kişi başı %10 hızlanır',v:n=>`Fırın %${n*10} hızlı`},
 okul:{n:2,ad:'Hoca',alt:'okulda ders veriyor',yis:'kâtip',tek:'Köyün işi kişi başı %3 hızlanır',v:n=>`Köyün işi %${n*3} hızlı`},
 cayhane:{n:2,ad:'Çaycı',alt:'çayhanede çalışıyor',mt:1},
 hamam:{n:2,ad:'Hamamcı',alt:'hamamda çalışıyor',mt:1},
 sifa:{n:2,ad:'Şifacı',alt:'şifa evinde çalışıyor',yis:'baharatçı',mt:1}});
for(const t in KKIY){const q=KKIY[t];if(q.mt){q.tek='Mutluluğu kişi başı 1 artırır';q.v=n=>`Mutluluk +${n}`}KKI[t]=q.ad}
/* iş yeri açılmamışsa ya da kapandıysa sayı kendiliğinden düşer (kkIs) */
const iyMt=p=>Object.keys(KKIY).reduce((a,t)=>a+(KKIY[t].mt?kkIyN(p,t):0),0);
{const _h=kkHes;kkHes=function(p){const r=_h(p);if(p!==kynP()||SHD)return r;const d=kkIyN(p,'degirmen'),o=1+.03*kkIyN(p,'okul');if(!d&&o===1)return r;r.fir*=(1+.1*d)*o;r.odun*=o;r.tas*=o;r.bug*=o;r.tr=r.tr.map(v=>v*o);r.ekm=(r.fir?Math.min(r.fir,r.bug):r.bug*.5)+r.sut+r.bos;return r}}
{const _m=kkMut;kkMut=function(p){const m=_m(p),v=kmBu(p)?iyMt(p):0;if(v){m.l.push(['ben','Çaycı, hamamcı, şifacı',v,v]);m.h=kl(m.h+v,0,100)}return m}}
/* ---------- iş yerinde ne yapar ---------- */
/* tezgâhın yeri: önce yapının önü, orası doluysa yanı ya da arkası. Komşu yapıya, tarlaya, yola girmeyen ilk taraf */
const IYAC=new WeakMap,iyNk=(q,a,s,d)=>{const r=q.r+a;return[q.x+cos(r)*s+sin(r)*d,q.z-sin(r)*s+cos(r)*d]},iyYan=(i,n)=>((n===1?.5:i-(n-1)/2)||.12)*2.3;
function iyAc(p,q,n){const k=KKSU+'|'+p.parca.length+p.ev.length+'|'+q.x+'|'+q.z,v=IYAC.get(q);if(v?.k===k)return v.a;const R=ypR(q);let b=0,m=1e9;for(const[j,a]of[0,1.5708,-1.5708,3.1416].entries()){let c=j*.4;for(let i=0;i<n;i++)for(const d of[R+.9,R+2]){const[x,z]=iyNk(q,a,iyYan(i,n),d);for(const o of p.parca)if(o!==q&&Math.hypot(o.x-x,o.z-z)<PAR[o.t].r*.85+.5)c+=2;for(const o of p.ev)if(Math.hypot(o.x-x,o.z-z)<2.9)c+=2;if(khRc(x,z,.4))c+=2;if(kyDe(x,z)<3)c+=4;if(kyYolda(x,z,.3))c+=.3}if(c<m){m=c;b=a}}IYAC.set(q,{k,a:b});return b}
{const _k=khKur;khKur=function(){_k();const c={},p9=kynP();for(const g of KHA){g.yis=null;const w=g.id[0]==='w'&&KKIY[g.is];if(!w){if('cay kova un'.includes(g.tas||'-'))g.tas=null;continue}const L=khBul(g.is);if(!L.length)continue;const s=c[g.is]=(c[g.is]??-1)+1,q=L[Math.floor(s/w.n)%L.length];g.sr9=s%w.n;g.iy=q;const a=iyAc(p9,q,w.n),[x,z]=iyNk(q,a,iyYan(g.sr9,w.n),ypR(q)+.9);
  /* hamamda biri su taşır, biri havlu katlar */g.yis=w.yis||(g.is==='hamam'&&g.sr9===1?'hamam':null);g.tz=g.yis?[x,z,q.r+a]:null}}}
{const _y=khIsY;khIsY=function(g){const w=g.id[0]==='w'&&KKIY[g.is],q=g.iy;if(!w||!q)return _y(g);
  if(g.tz)return[g.tz[0],g.tz[1],{hl:'is',ne:'zan',sn:18+Math.random()*14,r:g.tz[2]}];
  const kapi=mhYer(q,(g.sr9||0)*1.5-.75,ypR(q)+.8);
  if(g.is==='degirmen'){if(g.tas==='un'){g.e='cuval';return[KYDP[0]-2.9+rr0(g.no)*.6,KYDP[1]+4.1,{hl:'is',ne:'birak',sn:2.4,yon:{x:KYDP[0],z:KYDP[1]},bt9:1}]}return[kapi[0],kapi[1],{hl:'is',ne:'yogur',sn:9,yon:q,al9:'un'}]}
  if(g.is==='cayhane'){if(g.tas==='cay'){const L=KHA.filter(o=>o!==g&&!o.ic&&o.hl!=='git'&&Math.hypot(o.x-q.x,o.z-q.z)<34&&o.is!=='cayhane').sort((a,b)=>Math.hypot(a.x-g.x,a.z-g.z)-Math.hypot(b.x-g.x,b.z-g.z)),o=L[Math.random()*Math.min(4,L.length)|0];
    if(o){const a=o.r+.5;return[o.x+sin(a)*1.3,o.z+cos(a)*1.3,{hl:'is',ne:'sun',sn:4,yon:o,bt9:1}]}const m=mhYer(q,(g.no%3-1)*2.4,ypR(q)+4);return[m[0],m[1],{hl:'is',ne:'sun',sn:4,bt9:1}]}
   return[kapi[0],kapi[1],{hl:'is',ne:'doldur',sn:5,yon:q,al9:'cay'}]}
  if(g.is==='hamam'){if(g.tas==='kova')return[kapi[0],kapi[1],{hl:'is',ne:'birak',sn:3,yon:q,bt9:1}];const k=[...khBul('kuyu'),...khBul('cesme')].sort((a,b)=>Math.hypot(a.x-q.x,a.z-q.z)-Math.hypot(b.x-q.x,b.z-q.z))[0];if(!k)return[kapi[0],kapi[1],{hl:'is',ne:'yogur',sn:12,yon:q}];const a=Math.atan2(q.x-k.x,q.z-k.z)+.4;return[k.x+sin(a)*2.9,k.z+cos(a)*2.9,{hl:'is',ne:'su',sn:6,yon:k,al9:'kova'}]}
  return[kapi[0],kapi[1],{hl:'dur',sn:8}]}}
/* işi bitince yükünü alır ya da bırakır */
{const _s=khSec;khSec=function(g){const o=g.son;if(g.iy&&g.hl==='is'&&o){if(o.al9)g.tas=o.al9;else if(o.bt9){g.tas=null;g.e=null}g.son=null}
 /* yarı yolda bir binaya takılan, yandan dolanır */const tk=g.hl==='dur'&&g.yol?.length>0;g.tkl=tk?(g.tkl||0)+1:0;_s(g);if(g.tkl&&g.hl==='git'&&g.yol?.length){const q=g.yol[0],a=Math.atan2(q[0]-g.x,q[1]-g.z)+(g.tkl&1?1:-1)*(1.1+.25*(g.tkl%4)),u=4+Math.min(10,g.tkl*2);g.yol.unshift([g.x+sin(a)*u,g.z+cos(a)*u])}}}
/* duruşlar: koyhal.js khInsan içinden çağrılır */
function iyPoz(g,o,t,git){if(git){if(g.tas==='cay'){o.kol=-1.25;o.dir=-1;o.kol2=-1.25;o.dir2=-1}else if(g.tas==='kova'){o.kol=-.05;o.dir=-.1}return}
 if(g.hl!=='is')return;const v=sin(t*3.4),n=g.ne;if(n==='zan'&&g.yis==='marangoz'){o.kol=-1.15+v*.42;o.dir=-.55-v*.25;o.kol2=-.95;o.dir2=-.55;o.eg=.26+v*.05}else if(n==='zan'&&g.yis==='hamam'){o.kol=-1.05+v*.22;o.dir=-.8;o.kol2=-1.05-v*.22;o.dir2=-.8;o.eg=.14}
 else if(n==='doldur'){o.kol=-1.7+sin(t*1.3)*.15;o.dir=-.9;o.kol2=-1.1;o.dir2=-.9;o.eg=.08}else if(n==='sun'){o.kol=-1.3+Math.max(0,sin(t*1.6))*-.25;o.dir=-.8;o.kol2=-1.2;o.dir2=-1;o.eg=.16;o.konus=sin(t*.8)>0}}
/* tezgâhı olmayanlar: marangozun kalası ve testeresi, hamamcının havluları */
function iyTez(g){const[x,z,r]=g.tz;if(g.yis!=='marangoz'&&g.yis!=='hamam')return khZan({...g,ev:g.tz,A:{is:g.yis}});const q=nd(I,x+sin(r)*.95,0,z+cos(r)*.95,0,r+PI);q[10]=yk(q[9],q[11]);const k=(s,X,Y,Q,a,b,c,rk,mt=5,rx=0,ry=0,rz=0)=>ek(s,nd(q,X,Y,Q,rx,ry,rz),a,b,c,rk,mt),on=g.hl==='is'&&g.ne==='zan',v=sin((KAM.Z+g.no*1.9)*3.4);
 if(g.yis==='marangoz'){for(const s of[-1,1])for(const e of[-1,1])k('kutu',s*.5,0,e*.16,.09,.6,.09,0x6e4526,5,e*-.22);k('kutu',.12,.58,0,1.75,.09,.34,0xd9a868);k('kutu',.12,.67,.02,1.5,.03,.3,0xc48d58);for(let j=0;j<3;j++)k('kutu',1.35,j*.11,.1,.28,.1,1.5,j&1?0xc48d58:0xdcb27a,5,0,.12*j);
  k('kutu',-.32,.74,on?v*.2:0,.03,.2,.85,0xc6d0d6,7);k('kutu',-.32,.72,(on?v*.2:0)+.48,.07,.26,.14,0x7a4b28);if(on&&v>.9&&Math.random()<.35)pt(q[9],q[10]+.6,q[11],rr(-.5,.5),rr(.2,.7),rr(-.5,.5),.6,.07,0xe2bd86,1,5)}
 else{k('kutu',0,.46,0,1.25,.08,.62,0x7a4b28);for(const s of[-1,1])k('kutu',s*.5,0,0,.1,.46,.5,0x7a4b28);for(let j=0;j<4;j++)k('kutu',-.36,.54+j*.1,0,.42,.09,.42,[0xfaf3e4,0xc64a5a,0xfaf3e4,0x1f8c93][j],12);for(let j=0;j<2;j++)k('kutu',.34,.54+j*.1,0,.42,.09,.42,j?0xfaf3e4:0xd9a53c,12);if(on)k('kutu',0,.72+v*.05,-.12,.4,.05,.3,0xfaf3e4,12,0,0,v*.12)}}
/* eldeki tepsi ve kova */
function iyEl(g,y){const s=sin(g.r),c=cos(g.r);if(g.tas==='cay'||g.ne==='sun'&&g.hl==='is'){const u=nd(I,g.x+s*.62,y+1.02+(g.w>.1?Math.abs(sin(g.f))*.03:0),g.z+c*.62,0,g.r);ek('sil',u,.72,.05,.72,0xd9a53c,7);for(let j=0;j<4;j++){const a=j*1.571+.5;ek('kap',nd(u,sin(a)*.2,.05,cos(a)*.2),.14,.19,.14,0xb23a18,16)}}
 else if(g.tas==='kova'&&g.hl==='git'){const u=nd(I,g.x+c*.42,y+.18,g.z-s*.42,0,g.r);ek('kap',u,.36,.36,.36,0x8a5a34,5);ek('sil',nd(u,0,.3,0),.3,.03,.3,0x57b4d0,16)}}
{const _i=khInsan;khInsan=function(g){if(!g.iy||!g.is)return _i(g);const m=_i(g);if(!g.ic)iyEl(g,yk(g.x,g.z));return m}}
{const _c=yerCiz;yerCiz=function(){_c();if(!kynBu()||BG[0]!==3||YR.kus)return;const kx=KKR?KKR.x:P.x,kz=KKR?KKR.z:P.z,R=KKR?KKR.D*1.3+20:78;for(const g of KHA)if(g.tz&&g.yis&&Math.hypot(g.tz[0]-kx,g.tz[1]-kz)<R)iyTez(g)}}
/* ---------- sözler ---------- */
Object.assign(SOIS,{nalbant:['Deveye nal çaktım. Deve nal takmazmış, yolda öğrendim.','Örs sabahtan beri ses çıkarıyor. Ben de çıkarıyorum ama o daha güçlü.'],marangoz:['Bir masa yaptım, dört ayağı da başka yöne bakıyor. Canlı gibi oldu.','Tahtayı kestim, kısa geldi. Yine kestim, yine kısa.'],terzi8:['Kumaş uzadı da uzadı. Ucunu bulamayınca dokumaya devam ettim.','İpliğin ucunu kaybettim. Öğlene kadar bulurum.'],degirmen:['Un her yere giriyor. Eve gidince hanım beni ekmek sanıyor.','Taş dönüyor, başım dönüyor. Biri buğdayı eziyor, biri beni.'],okul:['Bugün saymayı öğrettim. Yirmiden sonra herkes acıktı.','Ders bitti, kimse kalkmadı. Meğer uyumuşlar.'],cayhane:['Kırk bardak çay taşıdım, bir tanesini içemedim.','Çay demli olsun diyorlar. Demli yapıyorum, su istiyorlar.'],hamam:['Su sıcak, havlu temiz. Bir de çıkmayı bilseler.','Kuyudan hamama, hamamdan kuyuya. Ben de yıkandım sayılır.'],sifa:['Bu ot başa iyi gelir, bu ot ayağa. Karıştırınca ortaya iyi geldi.','Öksüren geldi, güldürdüm, geçti. Parasını vermeden gitti.']});
const IYS={nalbant:'Örste nal dövüyor',marangoz:'Testereyle kalas kesiyor',terzi8:'Tezgâhta kumaş dokuyor',okul:'Ders yazıyor',sifa:'Ot karıştırıp ilaç yapıyor',hamam:'Havlu katlıyor'};
{const _s=ksfSimdi;ksfSimdi=function(g,A,a){if(!g?.iy||g.ic||khGece()&&g.hl!=='git'||g.hl==='soh'||g.sh||!KKIY[g.is])return _s(g,A,a);const gt=g.hl==='git';if(gt&&g.son?.hl==='is')return g.tas==='cay'?'Komşulara çay götürüyor':g.tas==='kova'?'Hamama su taşıyor':g.tas==='un'?'Ambara un taşıyor':'İşine gidiyor';
  if(g.hl==='is')return g.ne==='zan'?IYS[g.is]:g.ne==='doldur'?'Bardaklara çay dolduruyor':g.ne==='sun'?'Çay ikram ediyor':g.is==='degirmen'?g.ne==='birak'?'Unu ambara indiriyor':'Çuvala un dolduruyor':g.is==='hamam'&&g.ne==='birak'?'Suyu hamama boşaltıyor':_s(g,A,a);return _s(g,A,a)}}
/* ---------- resimler: işçi işinin başında ---------- */
const IYR={tarla:['capa',0],otlak:['sev',1],firin:['yogur',2],odun:['balta',3],tas:['kazma',4],yapi:['cek',5],bekci:['nobet9',6],nalbant:['zan',0],marangoz:['zan',2],terzi8:['zan',7],degirmen:['tasi',4],okul:['zan',3],cayhane:['sun',5],hamam:['zan',1],sifa:['zan',6]};
function iyRes(t){const k='iy_'+t;if(RSM[k]!=null)return RSM[k];const[ne,i]=IYR[t],K=[0x4f7a45,0x8a5a34,0x2f5d8c,0x9a3a4a,0xb5852e,0x6b4a8a,0x3f6f8a,0xa8456b],w=KKIY[t],yis=w?.yis||(t==='hamam'?'hamam':null),r=t==='terzi8'?1.95:yis?.5:.55,y0=yk(0,0),B={nalbant:0x8a4a2a,marangoz:0x9a6a34,terzi8:0x7a3f6a,degirmen:0xb08a4a,okul:0x2f6a8a,cayhane:0x1f7f86,hamam:0x3f86a8,sifa:0x4a8a5a,firin:0xa8602a,yapi:0x8a6a4a,bekci:0x3a4a6a,tas:0x6f7a80}[t]||0x7f9a4a,yN=t==='yapi'||ne==='zan'||t==='bekci';
 /* resim çekilirken saat 1'de durur, no duruşu seçer */return resCek(k,()=>{const g={id:'wr',no:t==='marangoz'?.45:t==='nalbant'?.8:.55,x:0,z:0,r,f:0,w:0,hl:'is',ne:ne==='tasi'?'bak':ne==='nobet9'?'bos':ne,vz:1e9,gr:i*3+5,o:{k:K[i],kad:t==='terzi8'||t==='sifa'||t==='otlak',s:1.05},is:w?t:null,yis,iy:w?{}:null,tz:yis?[0,0,r]:null,kut:1};
  if(t==='degirmen'){g.o={...g.o,e:'cuval'};g.hl='git';g.w=.4;g.f=1}if(yis)iyTez(g);khInsan(g);
  const R=(s,X,Z,Y,a,b,c,rk,m=5,rx=0,ry=0,rz=0)=>ek(s,nd(nd(I,0,y0,0,0,r),X,Y,Z,rx,ry,rz),a,b,c,rk,m);
  if(t==='tarla')for(let j=0;j<16;j++)R('kon',(j%8-3.5)*.42+.1,j<8?-1:-1.45,0,.1,1.15,.1,j&1?0xe2b84a:0xd2a236,12,.08);
  else if(t==='otlak')koyunC(1.25,y0-.05,-.75,-.9,0,0);else if(t==='odun'){R('sil',.15,.95,0,.5,1,.5,0x7a5236,5);R('sil',.15,.95,1,.44,.04,.44,0xd9b27c)}else if(t==='tas'){R('kure',.15,1.05,-.1,1,.8,.8,0x9a9288,8);R('kure',.75,.8,-.1,.6,.5,.5,0x857d73,8)}
  else if(t==='firin'){R('kutu',0,.95,0,1.3,.62,.7,0x7a4b28);for(let j=0;j<3;j++)R('kure',-.4+j*.4,.95,.6,.36,.24,.3,0xd9954a,12)}else if(t==='yapi'){for(let j=0;j<6;j++)R('kutu',(j%3-1)*.52+(j>2?.2:0),.95,j>2?.34:0,.5,.32,.4,j&1?0xcdb083:0xb99a6c,8)}
  else if(t==='bekci'){R('sil',.5,.12,0,.07,2.6,.07,0x7a5030);R('kon',.5,.12,2.6,.17,.42,.1,0xc6d0d6,7);for(let j=0;j<5;j++)R('kutu',(j-2)*.7,-1.1,0,.68,j&1?1:1.35,.4,0xb8a07a,8)}
  else if(t==='degirmen')for(let j=0;j<3;j++)R('kure',.8,-.4+j*.55,0,.55,.62,.5,0xe0cfa4,12)},yis?[.55,1.95+y0,4.3]:t==='otlak'?[.5,1.9+y0,4.9]:[.3,1.75+y0,4.1],[t==='otlak'?.5:yis?.18:.05,.92+y0,yis?.2:0],B)}
/* ---------- iş ekranı ---------- */
let IYSC=0,IYT=0;
const iyVar=(p,t)=>kkEnc(p,t)>0,iyY={tarla:'Tarla',otlak:'Otlak',firin:'Fırın',bekci:'Surda nöbetçi burcu'};
function iyFay(p,t,n,r){if(KKIY[t])return n?KKIY[t].v(kkIyN(p,t)):KKIY[t].tek;const s=hsS;return{tarla:()=>`Saatte ${s(r.bug)} buğday`,otlak:()=>`Saatte ${s(r.sut)} yiyecek`,firin:()=>r.fir?`Saatte ${s(r.fir)} ekmek`:'Çalışan yok, ekmek pişmiyor',odun:()=>n&&ham().odun>=399?'Yer doldu, boşuna çalışıyor':`Saatte ${s(r.odun)} odun`,tas:()=>n&&ham().tas>=399?'Yer doldu, boşuna çalışıyor':`Saatte ${s(r.tas)} taş`,yapi:()=>n?`İnşaat %${Math.min(5,n)*8} kısa`:'İnşaat kişi başı %8 kısalır',bekci:()=>n?`${n} kişi nöbette`:'Kulede nöbet tutan yok'}[t]()}
{const _s=kkSay8;kkSay8=function(p,y){if(y!=='halk'||p!==kynP())return _s(p,y);const o=kkIs(p),b=kkBos(p),r=kkHes(p),T=Object.keys(KKI),V=T.filter(t=>iyVar(p,t)),Y=T.filter(t=>!iyVar(p,t)),c=T.reduce((a,t)=>a+o[t],0);
 const kr=t=>{const e=kkEnc(p,t),n=o[t],k='iy_'+t,A=HKIS[t]?G.kyn.al.filter(a=>a.is===t&&!a.y0).map(a=>KYA[a.i].ad.split(' ')[0]):[];return`<div class="iyk${n?'':' bs9'}"><span class="iyr"${RSM[k]?'':` data-iy="${t}"`}>${RSM[k]?`<img src="${RSM[k]}" alt="">`:''}<em>${n}<i>/${e}</i></em></span><b>${KKI[t]}</b><small class="${n||!KKIY[t]?'':'ys'}">${iyFay(p,t,n,r)}</small>${A.length?`<small class="al9">${A.join(', ')} da burada</small>`:''}<div><button data-a="kkis:${t}:-1" aria-label="${KKI[t]}: bir kişi azalt" ${n?'':'disabled'}>−</button><button data-a="kkis:${t}:1" aria-label="${KKI[t]}: bir kişi ekle" ${b&&n<e?'':'disabled'}>+</button></div></div>`};
 return[kkEl(p)?'Kim ne iş yapıyor':'Köye daha kimse gelmedi',`<div class="iyu"><span class="c"><strong>${c}</strong> kişi çalışıyor</span><span class="${b?'b':'c'}"><strong>${b}</strong> kişi boşta</span><span class="m"><strong>${ckG().l.length}</strong> çocuk büyüyor</span></div><p class="iyx iys">Köydeki ${Math.floor(p.nuf)} kişinin ${Math.floor(p.nuf)-kkEl(p)} tanesi sensin ve kendi malını yapan ustalar, onlara iş verilmez.</p>${b?ckBosYer(p).length?`<button class="iyh" data-a="iyhep">Herkesi işe yerleştir</button>`:`<p class="iyx iyb"><b>${b} kişiye iş yeri lazım.</b> Yeni odunluk, taş deposu, tarla ya da atölye kurarsan işe girerler.</p>`:''}<div class="iyg">${V.map(kr).join('')}</div>${Y.length?`<p class="iyx"><b>Kurarsan burada da çalışırlar:</b> ${Y.map(t=>iyY[t]||PAR[t].ad).join(', ')}</p>`:''}`]}}
/* tek dokunuşta dağıtır: ekmek azsa önce ekmek işi, sonra boş kalan yerler sırayla */
EY.iyhep=()=>{const p=kynP();let n=0,t;while(kkBos(p)>0&&n<200&&(t=ckIsBul(p))&&kkOto(p,t,1))n++;KHSN='';ses(n?'altin':'kotu');pop(n?`${n} kişi işe başladı`:'Boş iş yeri yok',n?'#9df0ab':'#ffb09a');kaydet();kkCiz()};
/* resimler ekran açıldıktan sonra tek tek çekilir */
function iyCek(){clearTimeout(IYT);const e=KKR&&document.querySelector('#kks [data-iy]');if(!e)return;const t=e.dataset.iy;let u='';try{u=iyRes(t)}catch(x){console.error(x)}e.removeAttribute('data-iy');if(u)e.insertAdjacentHTML('afterbegin',`<img src="${u}" alt="">`);IYT=setTimeout(iyCek,40)}
{const _c=kkCiz;kkCiz=function(){const e=document.querySelector('#kks.halk');if(e)IYSC=e.scrollTop;_c();const n=document.querySelector('#kks.halk');if(!n){IYSC=0;return}n.scrollTop=IYSC;clearTimeout(IYT);IYT=setTimeout(iyCek,60)}}
/* ---------- yapının kendi sayfası ---------- */
{const _y=ksfYapi;ksfYapi=function(q){const o=_y(q),t=q.t,w=KKIY[t];if(!w||q.yp!=null)return o;const p=kynP(),n=kkIs(p)[t],e=kkEnc(p,t),L=KHA.filter(g=>g.is===t&&g.id[0]==='w').map(ksfKim);
 o.ic=ksfS('Kim çalışıyor',n?`${n}/${e} kişi${L.length?`: ${L.join(', ')}`:''}. ${w.v(kkIyN(p,t))}.`:`Şu an çalışan yok. ${w.tek}.`)+o.ic;
 o.dug=[...o.dug,['Bir kişi çalıştır',async()=>{if(kkOto(p,t,1)){KHSN='';ses('altin');pop(`${w.ad} işine bir kişi geçti`,'#9df0ab');kaydet()}else pop('Boşta kimse yok','#ffb09a');return 1},'nar',n>=e||!kkBos(p)]];return o}}
document.head.append(Object.assign(document.createElement('style'),{textContent:`
#kks.halk{overflow-y:auto;overscroll-behavior:contain;max-height:min(74vh,calc(100% - 90px));touch-action:pan-y}
#kks.halk .bs{position:sticky;top:-10px;z-index:2;background:#fbf0d6;margin:-10px -10px 0;padding:10px}
.iyu{display:flex;gap:8px;margin:0 0 8px}.iyu span{flex:1;border-radius:12px;padding:7px 8px;color:#fff;font:600 14px/1.1 Vazirmatn,sans-serif;text-align:center}.iyu strong{display:inline-block;font:400 26px/1 Lalezar,sans-serif;margin-right:3px;vertical-align:-3px}.iyu .c{background:#2f7a45}.iyu .b{background:#b8143a}.iyu .m{background:#2f6a94}@media(max-width:520px){.iyu{gap:6px}.iyu span{font-size:13px;padding:7px 3px}.iyu strong{display:block;margin:0 0 1px}}#kks .iyh{display:block;width:100%;min-height:50px;margin:0 0 10px;border-radius:14px;background:#c98a1c;color:#fff;font:400 22px/1 Lalezar,sans-serif;box-shadow:0 3px 0 #8a5a10}.iyx.iyb{margin:0 0 10px}
.iyg{display:grid;grid-template-columns:repeat(2,1fr);gap:9px}
.iyk{display:flex;flex-direction:column;background:#fffaf0;border:2px solid #d0a968;border-radius:15px;overflow:hidden;text-align:center;color:#3a1c0c}
.iyr{position:relative;display:block;aspect-ratio:1.25;background:#7f9a4a;overflow:hidden}.iyr img{width:100%;height:100%;object-fit:cover;object-position:50% 45%;display:block}
.iyk.bs9 .iyr img{filter:grayscale(.75) brightness(.8)}
.iyr em{position:absolute;right:6px;top:6px;background:#2f7a45;color:#fff;border:2px solid #fff;border-radius:12px;padding:3px 9px 1px;font:400 24px/1 Lalezar,sans-serif}.iyr em i{font:400 16px/1 Lalezar,sans-serif;opacity:.85}.bs9 .iyr em{background:#b8143a}
.iyk>b{font:400 20px/1.1 Lalezar,sans-serif;margin:6px 6px 1px}.iyk>small{font:700 13px/1.25 Vazirmatn,sans-serif;color:#2c6a3c;padding:0 6px}.iyk>small.ys,.iyk>small.al9{color:#7a5a3a;font-weight:600}
.iyk>div{display:flex;gap:7px;padding:7px;margin-top:auto}#kks .iyk>div button{flex:1;min-width:0;min-height:44px;padding:0;font:400 28px/1 Lalezar,sans-serif;background:#0e7f86;color:#fff}#kks .iyk>div button:disabled{background:#dccb9f;color:#a58f63}
.iyx{font:600 14px/1.4 Vazirmatn,sans-serif;color:#5a3a1c;background:#f0dcae;border-radius:12px;padding:8px 11px;margin:10px 0 0}
@media(min-width:640px){.iyg{grid-template-columns:repeat(4,1fr)}}@media(min-width:1000px){#kks.halk{width:min(980px,calc(100% - 40px))}.iyg{grid-template-columns:repeat(5,1fr)}}`}));
