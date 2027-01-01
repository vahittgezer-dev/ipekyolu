/* Ustalar yanına gelir (3014G, kullanıcının fikri). Köye her girişinde işi olan usta yanına yürür, "yapalım mı" diye sorar; evet dersen yapar.
   Arkada kendiliğinden hiçbir şey dolmaz: oyuna girip cevap vermek gerekir. Sırayla: yapı ustası, demirci, okçu ustası, çavuş (ulufe ve yeni asker).
   Usta ancak gücünün yeteceği bir iş varsa gelir. "Şimdi değil" dersen o usta bir saat gelmez.
   G.ugl={sn:{usta:bu ana kadar gelmez},ol:{tür:yeri dolmayan ölü},is:[{k:'sil',t,i,q,bit}|{k:'ok',n,bit}]}. Süreler gerçek saat.
   UGLA: yoldaki usta {id,x,z,yol,hl,ev,...} khAdim ve khInsan ile yürür ve çizilir. UGLT9: köye bu girişte kimler geldi */
const UGLK={yapi:{ad:'Yapı ustası Nuri',o:{k:0x8a6a3c,b:'t',s:1.12},gr:7},demir:{ad:'Demirci Halil Usta',o:{k:0x5a3b2c,b:'s',s:1.18},gr:3},ok:{ad:'Okçu Yakup Usta',o:{k:0x4f7a45,b:'k',s:1.08},gr:12},cavus:{ad:'Bekir Çavuş',o:{k:0x9a2f36,b:'y',s:1.16},gr:16}},
 UGLSR=['yapi','demir','ok','cavus'],UGLBK=36e5,UGLYP=25e3,UGLOK=36;/* bir okçunun bir savaşlık oku */
let UGLA=[],UGLT9=null,UGLB=0,UGLD=null;
const uglG=()=>{const u=G.ugl??={};u.sn??={};u.ol??={};u.is??=[];return u},uglBek=k=>uglG().is.filter(q=>q.k===k);
/* malzeme: eksik olanı usta çarşıdan bulur, parası sana yazılır */
function uglMz(m,f0=0){let f=f0;const a={},e=[];for(const k in m){const v=Math.min(m[k],Math.floor(meyVarN(k)));a[k]=v;if(v<m[k]){f+=Math.ceil(fair(G.kyn.s,k)*(m[k]-v)*1.4);e.push(kc(MAL[k].ad))}}return{f:Math.round(f),a,e}}
const uglKat9=(m,n)=>Object.fromEntries(Object.entries(m).map(([k,v])=>[k,v*n])),uglTop=L=>{const m={};for(const q of L)for(const k in q)m[k]=(m[k]||0)+q[k];return m},
 uglOde=z=>{kazan(-z.f);for(const k in z.a)if(z.a[k])meyHarca(k,z.a[k])},
 uglFy=z=>[z.f?`${z.f} altın`:'',...Object.entries(z.a).filter(q=>q[1]).map(([k,v])=>`${v} ${kc(MAL[k].ad)}`)].filter(Boolean).join(', ');
/* ---------- kimin ne işi var ---------- */
/* sıradaki asker türü: önce ölenlerin yeri, sonra en az olan. Atlı için boş binek ister */
function uglTurL(){const o=uglG().ol,l=asG().l,n=t=>l.filter(a=>a.t===t).length,bn=ahSec().length-asTur('atli');return['yaya','okcu','miz','atli'].filter(t=>!asTa(t)&&(t!=='atli'||bn>0)).sort((a,b)=>(o[b]||0)-(o[a]||0)||n(a)-n(b))}
const uglYer=()=>asVar('talim8')?Math.max(0,asLim()-asTop()):0;
/* eksik silahlar: [{t,i,n:kaç takım,yn:yeni askere mi}] */
function uglSil(){const L=[],ta=uglYer()?uglTurL():[],yr=ta.filter((t,i)=>!i||uglG().ol[t]>0);for(const t in SLH){const i=slSec(t),n=asTur(t),bk=uglBek('sil').filter(q=>q.t===t).length,s=[...slL(t,0),...slL(t,1)],sg=s.filter(q=>soYz(q)>25).length+bk;let e=Math.max(0,Math.ceil(n/5)-sg),yn=0;if(yr.includes(t)&&!e&&(s.length+bk)*5-n<Math.min(5,uglYer(),uglG().ol[t]||5))e=yn=1;e=Math.min(e,slSn()-slL(t,i).length-uglBek('sil').filter(q=>q.t===t&&q.i===i).length);if(e>0)L.push({t,i,n:e,yn,ek:s.filter(q=>soYz(q)<=25).length})}return L}
/* bol: eksik olana, o türün bütün askerine yetecek kadar yedek eklenir, sınırı aşmaz */
const uglBol=L=>L.map(q=>({...q,n:Math.max(q.n,Math.min(q.n+Math.max(1,Math.ceil(asTur(q.t)/5)),slSn()-slL(q.t,q.i).length-uglBek('sil').filter(b=>b.t===q.t&&b.i===q.i).length))}));
const uglSf=q=>uglMz(uglKat9(SLH[q.t][q.i].m,q.n),SLUST*q.n);
function uglOkL(){const n=asG().l.filter(a=>a.t==='okcu').length,v=slOkTop()+uglBek('ok').reduce((a,q)=>a+q.n,0);if(!n||v>=n*UGLOK)return 0;return Math.min(10,Math.max(1,Math.ceil((n*UGLOK*2-v)/50)))}
/* çavuşun teklifi: [{t,n,y}]. Önce ordudaki boş yer, sonra yedek; her türden aynı anda bir grup. Yer, silah, binek, altın ve ekmek yettiği kadar */
function uglAsP(){if(!asVar('talim8'))return[];let yr=uglYer(),f=G.altin,e=kynP().erzak;const L=[],o=uglG().ol,var9=t=>asG().l.some(a=>a.t===t)||o[t]>0,sg=(t,n)=>{while(n>0&&(f<ASY[t].f*n||e<ASY[t].e*n))n--;return n},al=(t,n,y)=>{if(n<1)return 0;f-=ASY[t].f*n;e-=ASY[t].e*n;L.push({t,n,y});return n};
 for(const t of uglTurL())yr-=al(t,sg(t,Math.min(5,yr,asSil(t)-asTur(t),t==='atli'?ahSec().length-asTur(t):5)),0);
 for(const t of Object.keys(ASY).filter(t=>var9(t)&&!asTa(t)&&!L.some(q=>q.t===t)&&asYdB(t)).sort((a,b)=>asYdN(a)-asYdN(b)))al(t,sg(t,asYdB(t)),1);return L}
const uglSr=q=>(q.n===5?ASY[q.t].s:ASY[q.t].s/4*q.n)*asSa;
const UGLV={yapi:()=>onrL().some(q=>onrM([q]).f<=G.altin),demir:()=>uglSil().some(q=>uglSf({...q,n:1}).f<=G.altin),ok:()=>{const n=uglOkL();return n&&uglMz(OKT.duz.m).f<=G.altin},
 /* silah dövülüyorsa çavuş onu bekler */cavus:()=>{const b=asBorc();return b?b<=G.altin:!uglBek('sil').length&&uglAsP().length}};
const uglVar=k=>(uglG().sn[k]||0)<asAn()&&!!UGLV[k]();
/* ---------- sorular. 1 dönerse iş aldı ---------- */
const uglSatir=(r,ad,alt)=>`<img class="mr" src="${r}" alt=""><div><b>${ad}</b><small>${alt}</small></div>`;
const UGLS={
 async yapi(ad){let y=0;for(;;){const l=onrL();if(!l.length)return y;const a=onrM(l),c=await kart(ad,`“${y?'Bitti sayılır. Kalanı da yapayım mı?':l.length>1?`Baskından kalma ${l.length} hasarlı yapı var. Onaralım mı?`:`${PAR[l[0].t].ad} baskından beri hasarlı duruyor. Onaralım mı?`}”`,[[l.length>1?'Hepsini onar':'Onar',kkFy(a.f,a.m),'nar',G.altin<a.f],['Şimdi değil','','alt']],l.length>1?l.map(q=>{const o=onrM([q]);let r='';try{r=kkB(q.t)}catch(e){}return[r?uglSatir(r,PAR[q.t].ad,kkFy(o.f,o.m)):`<div><b>${PAR[q.t].ad}</b><small>${kkFy(o.f,o.m)}</small></div>`,'Onar',G.altin<o.f]}):[]);
  if(c>=100){y=onrYap([l[c-100]])||y;continue}if(c===0)y=onrYap(l)||y;return y}},
 async demir(ad){let y=0;for(;;){const L=uglSil();if(!L.length)return y;const z=uglMz(uglTop(L.map(q=>uglKat9(SLH[q.t][q.i].m,q.n))),SLUST*L.reduce((a,q)=>a+q.n,0)),e=z.e.length?` Elimizde ${z.e.join(' ve ')} az, eksiğini çarşıdan alırım.`:'',B=uglBol(L),bz=uglMz(uglTop(B.map(q=>uglKat9(SLH[q.t][q.i].m,q.n))),SLUST*B.reduce((a,q)=>a+q.n,0)),bn=B.reduce((a,q)=>a+q.n,0)*5,q0=L[0],ye=L.every(q=>q.yn),
   c=await kart(ad,`“${ye?`Yeni ${kc(SLT[q0.t])} yetiştirmek için silah lazım. ${SLH[q0.t][q0.i].ad} döveyim mi?`:L.some(q=>q.ek)?'Askerin silahı eskidi, bir iki savaşa kırılır. Yenisini yapalım mı?':'Askerin silahı yetmiyor. Yapalım mı?'}${e}”`,[[L.length>1?'Evet, hepsini yap':'Evet, yap',uglFy(z),'nar',G.altin<z.f],[`Bol yap, ${bn} askerlik olsun`,`Yedeği de olur. ${uglFy(bz)}`,'alt',G.altin<bz.f],['Kendim yapayım','Daha iyisi çıkabilir','alt'],['Şimdi değil','','alt']],
    L.map(q=>{const f=uglSf(q),t=[uglSatir(slRes(q.t,q.i),`${q.n*5} askerlik ${kc(SLH[q.t][q.i].ad)}`,`${SLT[q.t]} için${L.length>1?`. ${uglFy(f)}`:', kalitesi %60 civarı'}`)];return L.length>1?[...t,'Yap',G.altin<f.f]:[...t,'']}));
   const al=(l,f)=>{uglOde(f);const u=uglG();for(const q of l)for(let i=0;i<q.n;i++)u.is.push({k:'sil',t:q.t,i:q.i,q:ri(56,64),bit:asAn()+UGLYP});ses('celik');kaydet();y=1};
   if(c>=100){if(L.length>1)al([L[c-100]],uglSf(L[c-100]));continue}if(c===0){al(L,z);return 1}if(c===1){al(B,bz);return 1}if(c===2){await slAc();return 2}return y}},
 async ok(ad){let n=uglOkL();while(n>1&&uglMz(uglKat9(OKT.duz.m,n)).f>G.altin)n--;if(!n)return 0;const z=uglMz(uglKat9(OKT.duz.m,n)),k=asG().l.filter(a=>a.t==='okcu').length,v=slOkTop(),/* bol: altı savaşlık, en az 500 */bn=Math.max(n+1,Math.ceil((Math.max(500,k*UGLOK*6)-v)/50)),bz=uglMz(uglKat9(OKT.duz.m,bn)),
   c=await kart(ad,`“${v?`${k>1?`${k} okçuya`:'Okçuna'} ${v} ok kaldı, bir savaşa yetmez.`:'Hiç okumuz kalmadı.'} ${n*50} tane yapalım mı?${z.e.length?` Elimizde ${z.e.join(' ve ')} az, eksiğini çarşıdan alırım.`:''}”`,[['Evet, yap',uglFy(z),'nar',G.altin<z.f],[`Bol yap, ${bn*50} tane`,uglFy(bz),'alt',G.altin<bz.f],['Başka ok yaptır','Ateşli, zırh delen','alt'],['Şimdi değil','','alt']],[[uglSatir(slOkRes('duz'),`${n*50} düz ok`,'Ok kalmazsa okçu bıçakla dövüşür'),'']]);
   if(c===0||c===1){uglOde(c?bz:z);uglG().is.push({k:'ok',n:(c?bn:n)*50,bit:asAn()+UGLYP});ses('ok');kaydet();return 1}if(c===2){await okAc();return 2}return 0},
 async cavus(ad){const b=asBorc();let y=0;if(b){const c=await kart(ad,'“Askerin günlüğü birikti. Ödenmezse savaşmazlar. Ödeyelim mi?”',[['Evet, öde',`${b} altın`,'nar',G.altin<b],['Şimdi değil','','alt']]);if(c!==0||!await asOde())return 0;y=1}
  if(uglBek('sil').length)return y;for(;;){const L=uglAsP();if(!L.length)return y;const o=uglG().ol,A=L.filter(q=>!q.y),ol=A.reduce((a,q)=>a+(o[q.t]||0),0),tp=k=>L.reduce((a,q)=>a+ASY[q.t][k]*q.n,0),fy=q=>`${ASY[q.t].f*q.n} altın, ${ASY[q.t].e*q.n} ekmek, ${asSur(uglSr(q))}`,by=s=>s[0].toLocaleUpperCase('tr')+s.slice(1),
   c=await kart(ad,`“${ol?`Savaşta ${ol===1?'bir':ol} askerimiz öldü. Yenilerini yetiştirelim mi?`:A.length?'Orduda boş yer var. Yeni asker yetiştirelim mi?':'Ordu şimdilik tamam. Yedek yetiştirelim mi? Biri ölünce yerine yedeği geçer.'}”`,[[L.length>1?'Evet, hepsini yetiştir':'Evet, yetiştir',`${tp('f')} altın, ${tp('e')} ekmek${L.length>1?`, hepsi ${asSur(Math.max(...L.map(uglSr)))} içinde`:''}`,'nar'],['Şimdi değil','','alt']],L.map(q=>[uglSatir(slRes(q.t,0),by(asTaY(q)),fy(q)),L.length>1?'Yalnız bu':'']));
   const K=c===0?L:c>=100&&L.length>1?[L[c-100]]:0;if(!K)return y;for(const q of K){kazan(-ASY[q.t].f*q.n);kynP().erzak-=ASY[q.t].e*q.n;G.ord.ts[q.t]={t:q.t,n:q.n,bit:asAn()+uglSr(q),...(q.y?{y:1}:{})}}ses('davul');kaydet();pop(`${asTaT(K)} talime başladı`,'#ffd35a');return 1}}};
/* ---------- iş bitince ---------- */
function uglTik(){if(!G?.kyn||SHD||MEYHZ||!G.ugl?.is?.length||mod==='meydan'||mod==='savas')return;const u=uglG(),B=u.is.filter(q=>q.bit<=asAn()||q.bit>asAn()+6e5);if(!B.length)return;u.is=u.is.filter(q=>!B.includes(q));const s={};let ok=0;
 for(const q of B)if(q.k==='ok'){slOkG().duz+=q.n;ok+=q.n}else{const L=slL(q.t,q.i);L.push({q:q.q,mx:q.q});L.sort((a,b)=>b.q-a.q);if(L.length>slSn())L.splice(L.indexOf(L.reduce((a,b)=>soYz(b)<soYz(a)?b:a)),1);const a=kc(SLH[q.t][q.i].ad);s[a]=(s[a]||0)+5}
 const m=[...Object.entries(s).map(([a,n])=>`${n} askerlik ${a}`),ok?`${ok} ok`:''].filter(Boolean).join(', ');ses('altin');pop(`${m} hazır`,'#9df0ab');kaydet()}
setInterval(uglTik,1500);
/* ölenin yeri akılda kalır, yetişen düşülür */
const uglDus=(t,n)=>{const o=uglG().ol;o[t]=Math.max(0,(o[t]||0)-n)};
{const _k=asKat;asKat=function(t,n){uglDus(t,n);return _k(t,n)}}
{const _v=asVur9;asVur9=function(a,v){const r=_v(a,v);if(r&&!MEYHZ){const o=uglG().ol;o[a.t]=Math.min(20,(o[a.t]||0)+1)}return r}}
/* baskından sonra onarım zaten soruldu, usta hemen bir daha sormasın */
{const _o=onrSor;onrSor=async function(){try{return await _o()}finally{if(G?.kyn)uglG().sn.yapi=asAn()+UGLBK}}}
/* ---------- yanına yürür ---------- */
const uglOlur=()=>meyOlur()&&!kilit&&!kartC&&!MNU&&!S&&!KVS&&!AKM&&!G.kyn.akn?.r&&!ILC&&!(G.i10&&G.i10<9)&&!YR.yap&&!YR.sur&&!YR.ge&&!biniyor()&&!HI&&$('panel').hidden,
 uglEv=k=>{const p=kynP(),q=k==='cavus'?p.parca.find(q=>q.t==='talim8'&&q.yp==null)||p.parca.find(q=>q.t==='kisla8'&&q.yp==null):null;return q?[q.x+sin(q.r)*4.6,q.z+cos(q.r)*4.6]:[KYDP[0]-2.9+UGLSR.indexOf(k)*1.5,KYDP[1]+4.6]};
function uglCik(k){const e=uglEv(k),T=UGLK[k];let x=e[0],z=e[1];const d=Math.hypot(x-P.x,z-P.z);/* uzaktaysa yarı yoldan görünür, çok bekletmez */if(d>19){x=P.x+(x-P.x)/d*19;z=P.z+(z-P.z)/d*19}else if(d<5){x=P.x+10;z=P.z+6}
 const g={id:'us_'+k,k,x,z,r:0,f:0,w:0,no:40+UGLSR.indexOf(k),hl:'git',yol:[],ev:e,o:{...T.o},gr:T.gr,hz:2.3,t0:KAM.Z,yt:-9};for(let i=0;i<4;i++)khItis(g,.4);UGLA.push(g);UGLT9.g=g;UGLB=0}
function uglSoyle(g){const e=UGLD??=(()=>{const e=document.createElement('div');e.id='usb9';$('balk').append(e);return e})();const p=g&&!kilit?izdus(g.x,yk(g.x,g.z)+2.35,g.z):null;if(!p||!p[2]){e.hidden=true;return}e.hidden=false;const t='Bir bakar mısın?';if(e.textContent!==t)e.textContent=t;const b=e.offsetWidth/2+8;e.style.transform=`translate(${kl(p[0],b,cv.clientWidth-b)|0}px,${kl(p[1],130,cv.clientHeight*.7)|0}px) translate(-50%,-100%)`}
async function uglSor(g){const u=UGLT9;u.sor=1;g.w=0;g.yol=[];g.hl='dur';JOY.x=JOY.y=0;P.w=0;P.ry=Math.atan2(g.x-P.x,g.z-P.z);g.r=Math.atan2(P.x-g.x,P.z-g.z);const kn=KN={id:g.id,ad:UGLK[g.k].ad,nx:g.x,nz:g.z,ry:g.r,r:3,koy9:1};ses('tik');let y=0;
 try{y=uglVar(g.k)?await UGLS[g.k](UGLK[g.k].ad):1}finally{if(KN===kn)KN=null;if(!y){uglG().sn[g.k]=asAn()+UGLBK;kaydet()}g.is9=y===1;uglDon(g);u.sor=0;u.g=null;u.bk=KAM.Z+.8;hud()}}
function uglDon(g){g.hl='git';g.don=1;g.hz=g.is9?2.7:1.9;g.t0=KAM.Z;g.yol=khYol(g.x,g.z,g.ev[0],g.ev[1])}
function uglAdim(dt){const Z=KAM.Z;if(!UGLT9)UGLT9={bk:Z+2.2,l:[...UGLSR],g:null};const u=UGLT9,ol=uglOlur();
 if(!u.g&&!u.sor&&ol&&Z>u.bk&&u.l.length&&asAn()-(uglG().sn9||0)>skUsta()){u.bk=Z+.6;while(u.l.length){const k=u.l[0];if(k==='cavus'&&uglBek('sil').length&&(uglG().sn.cavus||0)<asAn()&&!UGLA.some(g=>g.k==='cavus'))break;u.l.shift();if(uglVar(k)){uglG().sn9=asAn();uglCik(k);break}}}
 for(const g of UGLA.slice()){if(g===u.g&&!u.sor){const d=Math.hypot(P.x-g.x,P.z-g.z);if(!ol){g.w=0;g.t0+=dt;continue}
   if(d<2.3){g.w=0;khDon(g,Math.atan2(P.x-g.x,P.z-g.z),dt);if(Math.hypot(JOY.x,JOY.y)<.1&&P.w<.12){if((UGLB+=dt)>.35)void uglSor(g)}else UGLB=0}
   else{UGLB=0;if(Z-g.yt>.7){g.yt=Z;g.yol=d<9?[[P.x,P.z]]:khYol(g.x,g.z,P.x,P.z)}g.hz=2.3;khAdim(g,dt)}
   /* oyuncu kaçıyorsa bırakır */if(Z-g.t0>45){u.g=null;u.bk=Z+1;uglDon(g)}continue}
  if(!g.don)continue;if(g.hl==='git'){if(khAdim(g,dt)||Z-g.t0>40){g.w=0;if(g.is9){g.hl='is';g.ne=g.k==='cavus'?'bak':'cek';g.bt=Z+UGLYP/1e3}else UGLA.splice(UGLA.indexOf(g),1)}}else if(Z>g.bt&&Math.hypot(P.x-g.x,P.z-g.z)>5)UGLA.splice(UGLA.indexOf(g),1)}
 for(const g of UGLA){const dx=P.x-g.x,dz=P.z-g.z,d=Math.hypot(dx,dz);if(d<.8&&d>.01){P.x=g.x+dx/d*.8;P.z=g.z+dz/d*.8}}uglSoyle(u.g&&!u.sor?u.g:null)}
{const _a=yerAdim;yerAdim=function(dt){_a(dt);if(kynBu()&&BG[0]===3&&!YR.kus&&!KVS)uglAdim(Math.min(dt,.05));else if(UGLD)UGLD.hidden=true}}
/* konuşurken kamerayla ustanın arasına giren köylü ve hayvan çizilmez, yüzü kapanmasın */
function uglOnde(q,g,R){const ax=KAM.E[0],az=KAM.E[2],X=g.x-ax,Z=g.z-az,u=kl(((q.x-ax)*X+(q.z-az)*Z)/(X*X+Z*Z||1),0,1);return Math.hypot(q.x-ax-X*u,q.z-az-Z*u)<R}
{const _c=yerCiz;yerCiz=function(){const g9=UGLT9?.sor&&UGLT9.g;if(g9&&kynBu()){const a=KHA,b=KHH;KHA=a.filter(q=>!uglOnde(q,g9,1.15));KHH=b.filter(q=>!uglOnde(q,g9,2));try{_c()}finally{KHA=a;KHH=b}}else _c();if(!UGLA.length||!kynBu()||BG[0]!==3||YR.kus||KVS)return;for(const g of UGLA)if(Math.hypot(g.x-P.x,g.z-P.z)<70)khInsan(g)}}
/* köyden çıkınca ya da baskından sonra sıra baştan başlar */
setInterval(()=>{if(UGLT9&&!UGLT9.sor&&(KVS||!G?.kyn||!kynBu())){UGLT9=null;UGLA=[];if(UGLD)UGLD.hidden=true}},300);
document.head.append(Object.assign(document.createElement('style'),{textContent:'#usb9{position:absolute;left:0;top:0;padding:7px 13px;border-radius:14px 14px 14px 4px;background:#fffaf0;border:1px solid #d9b478;color:#3a2412;font-size:15px;white-space:nowrap;pointer-events:none}#usb9[hidden]{display:none}'}));
