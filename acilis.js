/* Açılış: tek cümle, kılıç yarışması, sonra deve + asker + mal görevi. Üçü tamam olmadan kapıdan çıkılmaz.
 G.fr.ba: 0 yarış, 1 görevler, 2 bitti (eski kayıtlarda yok = bitti) */
const ACP=400,ACD=120,acIs=()=>[['Deve al',G.hay.length>0,'ahir'],['Asker al',G.as.length>0,'kisla'],['Kumaş al',yukN()>0,'araba']],
 acVar=()=>G?.fr?.ba===1,acOda=()=>acVar()&&mod==='sehir'&&G.sehir==='halep';
function acSifir(){G.hay=[];G.as=[];G.mal={};G.altin=5;G.gun=1;G.saat=9;G.gor=['halep'];G.lf={};G.fr={i:0,s:1,a:[],g:['tuz'],sn:['tuz'],ge:1,ba:0};G.har1=1;G.tv={son:0,l:[]};G.zan??={n:0,h:0,t:{},top:0};FRT=0;TEL=null;FRQ=[];G.rh=0;G.rhd={};G.yl=null}
/* ---------- sinematik: drone kapının üstünden panayıra süzülür, kılıç oyununun ve cambazın yanından geçer, sonra bizimki girer.
 ACS.k: -1 başlangıç ekranı, 0 drone, 1 kılıç oyunu, 2 cambaz, 3 bizimki */
let ACS=null,ACK=null;const ACT=[2.9,1.7,1.7,2.7],ACB=[-.15,22.9],ACE=[-1.6,18.9],acBak=()=>{const y=YER.find(q=>q.id==='turnuva')||{nx:-4.7,nz:12.4};P.az=Math.atan2(P.x-y.nx,P.z-y.nz);P.ry=P.az+PI};
const acAga=async()=>{const f=ACK;ACK=null;if(f)f()};
const acFilm=a=>{filmAc(a);$('oyun').classList.toggle('acf',!!a)};
function acSine(){return new Promise(r=>{kilit++;KAM.zip=1;acFilm(1);const o=document.createElement('div');o.id='acb';o.innerHTML='<button id="acgec" hidden>Geç</button>';$('oyun').append(o);
 ACS={t:0,k:-1,g:0,bit:()=>{if(!ACS)return;ACS=null;o.remove();if(MNU)mnBit(0);[P.x,P.z]=ACE;P.w=0;acBak();P.el=.2;$('ad3').hidden=true;$('altyazi').hidden=true;acFilm(0);kilit--;hud();r()},
 bas:()=>{if(ACS?.k!==-1)return;ACS.k=0;ACS.t=0;KAM.zip=1;o.querySelector('#acgec').hidden=false;mzAc();cue('panayir');ses('davul')}};
 o.querySelector('#acgec').onclick=()=>ACS?.bit();const sc=c=>{MNY=null;if(!ACS)return;mzAc();const w=()=>window.KYH?acGec():setTimeout(w,50);w()};if(MNY)sc(MNY);else anaMenu(0).then(sc)})}
function acAdim(dt){const s=ACS,sm=performance.now();/* ağır telefonda film uzamasın: gerçek saatle yürür */if(!elle&&s.k>=0)dt=Math.min(.25,(sm-(s.sm||sm))/1e3);s.sm=sm;s.t+=dt;P.w=0;P.x=ACB[0];P.z=ACB[1];P.ry=Math.atan2(ACE[0]-ACB[0],ACE[1]-ACB[1]);if(s.k<0)return;
 if(s.k<3&&s.t>ACT[s.k]){s.k++;s.t=0;if(s.k===3){const e=$('altyazi');e.innerHTML='“Deneyelim bakalım şansımızı.”';e.hidden=false;ssKon('Deneyelim bakalım şansımızı.')}}
 if(s.k===3){const u=kl(s.t/(ACT[3]-.25)),L=Math.hypot(ACE[0]-ACB[0],ACE[1]-ACB[1]);P.x=lp(ACB[0],ACE[0],u);P.z=lp(ACB[1],ACE[1],u);P.w=u<1?.38:0;P.f=u*L*6.2;if(s.t>ACT[3])s.bit()}}
{const _s=sehirAdim;sehirAdim=function(dt){_s(dt);if(ACQ&&!ACS&&!TVS&&!kilit)pnCarp();if(ACS)acAdim(dt)}}
{const _k=kamera;kamera=function(dt){_k(dt);if(!ACS||mod!=='sehir')return;const s=ACS,v=KAM,dk=innerHeight>innerWidth,Z=v.Z;let E,T;const m=(a,b,u)=>a.map((q,i)=>lp(q,b[i],u));
 if(s.k<0){const a=sin(Z*.16)*.4;E=[sin(a)*15,8.2+sin(Z*.3)*.25,17.5+cos(a)*12.2];T=[-.5,dk?1.6:2.2,16.5]}
 else if(s.k===0){const w=ys(-.3,1.15,s.t/ACT[0]);E=m([-7,19,45],[1.4,4.3,22.6],w);E[1]+=sin(w*PI)*.5;E[0]+=sin(w*PI)*3.2;T=m([0,3,20],[-3.2,1.3,12.5],w);E[0]+=sin(Z*1.9)*.04;E[1]+=sin(Z*2.7)*.03}
 else if(s.k===1){const w=ys(-.2,1.2,s.t/ACT[1]),R=lp(dk?5:4.4,dk?4.3:3.6,w),a=lp(.95,.55,w);E=[PNH[0]+sin(a)*R,lp(1.05,1.6,w),PNH[1]+cos(a)*R];T=[PNH[0],1.15,PNH[1]]}
 else if(s.k===2){const w=ys(-.2,1.2,s.t/ACT[2]);E=m([7.9,2.5,26],[6.3,3.1,25.5],w);T=m([6.4,2.3,19.4],[8,3.5,19.4],w)}
 else{const u=ys(0,1,s.t/ACT[3]),R=lp(dk?3.9:3.4,dk?4.9:4.3,u),a=P.ry+lp(-.7,-.3,u);E=[P.x+sin(a)*R,lp(1.2,1.75,u),P.z+cos(a)*R];T=[P.x,lp(1.5,1.4,u),P.z]}
 const b=RAK?rel(T[0],T[2]):0;v.E=[E[0],E[1]+b,E[2]];v.T=[T[0],T[1]+b,T[2]];v.sar=0}}
{const _c=sehirCiz;sehirCiz=function(...a){_c(...a);if(ACQ&&!GR&&G.sehir==='halep')pnCiz()}}
{const _e=etkKur;etkKur=function(){_e();if(ACQ){for(const o of ETK)if(o.yy?.id!=='turnuva')o.b.remove();ETK=ETK.filter(o=>o.yy?.id==='turnuva')}}}
addEventListener('keydown',e=>{if(!ACS||e.repeat)return;if(ACS.k>=0&&['Escape','Space'].includes(e.code))ACS.bit()});
/* ağaya kadar yol: tek iş, ok ve yazı onu gösterir */
async function acilis(){acSifir();kilit++;$('kart').hidden=true;altinYaz();sehirAc('halep');G.saat=9;TVX=tvYerBul();const q={z:'demir',bit:1};TVK='halep'+G.tv.son;ACQ=q;[P.x,P.z]=ACB;HALK=HALK.filter(w=>Math.hypot(w.x,w.z-21)>19);$('oyun').classList.add('ac0');tvAdim();kilit--;await acSine();if(!ACQ)return;ilkOk('turnuva');hud();
 await new Promise(r=>{ACK=r});ISR=null;TVS={q,gor:'aga',i:0,l:null};tvDur();KAM.zip=1;konusT=KAM.Z+3;
 const c=await kart(TVA.ad,`“En iyi kılıcı döven ${ACP} altını alır. Var mısın?”`,[['Varım!'],['Yarışı atla','','alt']]);
 TVS.gor='gen';TVS.l=TVU.slice(0,2).map((r,i)=>({...r,q:56+i*7,M:i?{z:'kilic',c:0x7f8a90,des:0,kb:1,q:63,l:[{x:.35,e:.3,y:1},{x:.7,e:.35,y:-.7}]}:{z:'kilic',c:0x8a6a50,des:0,kb:0,q:56,l:[{x:.2,e:.6,y:1},{x:.45,e:.55,y:-.7},{x:.6,e:.6,y:1},{x:.8,e:.5,y:-.7}]}}));const ben={ben:1,ad:'Sen',q:82,M:{z:'kilic',c:0x8f9cab,des:1,kb:1,q:82}};TVS.l.splice(1,0,ben);tvDur();
 if(!c){const p=[P.x,P.z];await icGir('demir','Kılıcını döv');P.x=p[0];P.z=p[1];const hz=await hzSec('demir',[{...TVHM.demir[2],l:'Ağa verdi. Bundan bir kılıç çıkacak.'}],{ver:1});const d=await kzOyna({t:'kilic',ilk:1,su:1,c:0x8f9cab,kb:1,hy:'u',sira:['dov','suv','den']}),s=d.sq;ben.M.sk=d.sk;ben.q=kl(Math.round(80+(d.q+s)*.08),80,96);ben.M.q=ben.q;await es8Sahne({hz:{...hz,t:''},z:'demir',M:{...ben.M},q:ben.q,kn:d.kn,ad:'Kılıç',dug:'Hakemlere götür'});
  await perde('Meydan',()=>{IC=null;OY=null;PRV={};$('oyun').classList.remove('yanda');TVS.eser=1;TVS.gor='gen';KAM.zip=1});await tvSonuc(await tvPuan(TVS.l,1),TVS.l)}
 TVS.eser=1;TVS.gor='kis';TVS.i=1;TVS.kaz=1;TVS.kup=1;ses('davul');ses('zafer');kazan(ACP);paraUc();kzKusan(ben.M,'İlk kılıcın',ben.q,0,1);
 await kart('Birinci sensin!','Bu parayla ne yapsak ki?',[['Bir gün kendi şehrimi kuracağım!']],[[`<img class="mr" src="${giyRes('kilic',KNDI)}" alt="" style="width:84px;height:84px"><div><b>+${ACP} altın</b><small>Dövdüğün kılıç da sende kaldı</small></div>`]]);
 await perde('Kervanını kur',()=>{const[a,b]=tvD(TVX,-3.4,3);TVS=null;ACQ=null;mzBit();$('oyun').classList.remove('ac0');YER=YER.filter(y=>y.id!=='turnuva');P.x=a;P.z=b;P.w=0;TVK='';KUT=KUT.filter(k=>!k.tv);YAK='';G.fr.ba=1;acAraba();KAM.zip=1;etkKur()});acOk();kaydet()}
/* yarışı ve alışverişi atlayıp bildik başlangıç: yalnız denemeler için */
function acGec(){if(ACS)ACS.bit();TVS=ACQ=ACK=null;$('oyun').classList.remove('ac0');IC=null;ZN=null;OY=null;TVK='';kartC=null;kilit=0;$('kart').hidden=true;acSifir();G.rh=99;G.altin=240;G.hay=[lokum()];G.as=[asker('yaya')];G.fr.ba=2;altinYaz();sehirAc('halep');P.z=23;ilkBas()}
/* ---------- görevler ---------- */
function acOk(){const n=acIs().find(q=>!q[1]);if(n){ilkOk(n[2]);const y=YER.find(q=>q.id===n[2]);if(y){P.az=Math.atan2(P.x-y.nx,P.z-y.nz);P.ry=P.az+PI}}else{G.fr.ba=2;YER=YER.filter(y=>y.id!=='araba');ilkOk('kapi')}hud();kaydet()}
function acCiz(){let e=$('acl');if(ACQ&&!ACK&&e)e.hidden=true;if(ACK&&!ACS&&!kilit){if(!e){e=document.createElement('div');e.id='acl';$('oyun').append(e)}e.hidden=false;e.innerHTML='<div class="si"><i>1</i>Ağayla konuş</div>';return}if(!acOda()||kilit||IC||KG){if(e)e.hidden=true;return}if(!e){e=document.createElement('div');e.id='acl';$('oyun').append(e)}e.hidden=false;if(!ISR){const n=acIs().find(q=>!q[1]),y=n&&YER.find(q=>q.id===n[2]);if(y&&Math.hypot(y.nx-P.x,y.nz-P.z)>8)ilkOk(n[2])}const l=acIs(),k=l.findIndex(q=>!q[1]);e.innerHTML=l.map((q,i)=>`<div class="${q[1]?'ok':i===k?'si':''}"><i>${q[1]?'✓':i+1}</i>${q[0]}</div>`).join('')}
{const _h=hud;hud=function(){_h();acCiz()}}
{const _i=ipucu;ipucu=function(){return acVar()||ACQ?'':_i()}}
{const _s=sehirAc;sehirAc=function(...a){_s(...a);if(acOda())acAraba()}}
{const _c=sehirCik;sehirCik=async function(){if(ACQ)return;if(!acVar())return _c();const e=acIs();const c=await kart('Böyle yola çıkılmaz','Önce kervanını kur.',[['Tamam']],e.map(q=>[`<div><b>${q[1]?'✓':'✗'} ${q[0]}</b></div>`]));acOk();return c}}
/* deve: pazarda tek deve kalmış, o da Lokum */
{const _a=ahir;ahir=async function(y,oba){if(!acOda()||oba||G.hay.length)return _a(y,oba);const l=lokum();MH={tip:'hayvan',hy:l,al:1,ph:'getir',t:0};let f=ACD,soz='“Adı Lokum. Kimseyi sevmez ama sekiz yük taşır.”';
 for(;;){const c=await kart('Lokum',soz,[[`Al: ${f} altın`],...(f===ACD?[['“Pahalı” de',cip('▼ fiyat','i'),'alt']]:[]),['Sonra gelirim','','alt']]);if(f===ACD&&c===1){f=100;ses('altin');jest('dus');soz='“Tamam, yüz olsun. Zaten beni ısırıyor.”';continue}if(c)return;break}
 G.hay.push(l);kazan(-f);mhPh('ver');ses('deve');pop('Lokum artık senin','#ffd35a');kilit++;await bekle(canliS?2600:20);kilit--;MH=null;acOk()}}
{const _k=kisla;kisla=async function(y){if(!acOda()||G.as.length)return _k(y);const a=asker('yaya'),f=ASKT.yaya.f;MH={tip:'asker',as:a,ph:'gel',t:0};for(;;){const c=await kart(a.ad,'“Yolda eşkıya var. Ben önden giderim, sen arkamdan bağırırsın.”',[[`Katılsın: ${f} altın`,cips(cip(`Can ${ASKT.yaya.can}`,'i'),cip(`Vuruş ${ASKT.yaya.g}`,'i'))],['Marifetini göster','','alt'],['Sonra gelirim','','alt']]);if(c===1){mhPh('talim');continue}if(c)return;break}
 G.as.push(a);kazan(-f);mhPh('katil');ses('celik');pop(`${a.ad} katıldı`,'#ffd35a');kilit++;await bekle(canliS?1300:20);kilit--;MH=null;acOk()}}
/* mal: kumaşçı arabasını kapının yanına çekmiş */
function acAraba(){if(YER.some(y=>y.id==='araba'))return;let b=null,bp=1e9;for(let x=2;x<16;x+=1)for(let z=16;z<30;z+=1){let ok=1;for(let a=-3;a<=3&&ok;a++)for(let c=-2;c<=4;c++)if(!yAcik(x+a,z+c)){ok=0;break}if(!ok||YER.some(y=>Math.hypot(y.nx-x,y.nz-z)<5.4))continue;const p=Math.hypot(x-7,z-24);if(p<bp){bp=p;b=[x,z]}}b??=[8,24];const y=YER.find(q=>q.id==='K');YER.push({...y,id:'araba',ad:'Kumaşçının arabası',nx:b[0],nz:b[1],ry:0,dg:'Kumaşçıyla konuş',f:acMal,r:4.6})}
async function acMal(y){if(!yukM()){await kart(TUC.halep.K.ad,'“Kumaşı neye yükleyeceksin? Önce bir deve bul.”',[['Haklısın']]);acOk();return}G.stk.halep[ILKM]=Math.max(8,G.stk.halep[ILKM]||0);await ilkAl(y);if(yukN())acOk()}
{const _c=sehirCiz;sehirCiz=function(...a){_c(...a);if(GR||KG||!acOda())return;const y=YER.find(q=>q.id==='araba');if(!y)return;const m=nd(I,y.nx+.2,0,y.nz-1.5);ek('kutu',nd(m,0,.55,0),3,.14,1.3,0x8a5a34,5);for(const s of[-1,1])for(const e of[-1,1])ek('sil',nd(m,s*1,.42,e*.72,1.57),.8,.1,.8,0x5a3a22,5);for(let i=0;i<8;i++)ek('sil',nd(m,-1.05+(i%4)*.7,.72+(i>3?.3:0),-.1,1.57,0,0),.32,1.05,.32,[0x2f6db5,0xb3372c,0xe0b040,0x1f6f78][(i*3)%4],12);for(const s of[-1.4,1.4])ek('sil',nd(m,s,.6,-.6),.08,1.9,.08,0x5a3a22,5);ek('kutu',nd(m,0,2.4,-.1,.18),3.1,.06,1.5,0xb8143a,12)}}
/* kayıt görevlerin ortasındaysa araba yine gelsin */
if(G&&acOda()){acAraba();hud()}
