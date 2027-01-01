/* Ahır (3012D): askerin ve oyuncunun bineği. Her hayvan bir asker taşır.
   G.ahr={l:[hayvanlar],bn:binilen hayvanın no'su,no:sıradaki no,hd:hediye verildi,sg:son G.gy.at,din:canı azalanlar dinlensin}
   hayvan: {no,t,ad,renk,cn:'d'|'e',o:[hız,güç,dayanıklılık,nefes,cesaret] binde (20-50),s:[sınırlar],gr:görülenler (bit),yr:yara 0-2,yg:yaralandığı gün,
     tg:talim günü,sk:terziden alınan binek (ATR sırası, askere verilmez, ölmez),gb:{g:doğum günü,b:baba},yv:büyüyeceği gün}
   Yük katırı savaşmaz, ok taşır; onda 'güç' yük demektir. Kervandaki hayvanlar G.hay'de durur, ikisi arasında geçirilir. */
const AHO9=['Hız','Güç','Dayanıklılık','Nefes','Cesaret'],AHN9=['Daha hızlı koşar','Daha sert vurur','Daha çok yara kaldırır','Dörtnala daha uzun gider','Naradan ve deveden daha az ürker'],AHKP=24,
 /* cinsin yatkın olduğu özellikler */AHC9={at:[],beygir:[1,2],kuheylan:[0,3],deve:[2,3],hecin:[0],buhur:[1,2],akdeve:[3,4],katir:[1]},
 AHY9=['Yıldız','Fırtına','Sürmeli','Poyraz','Ateş','Nazlı','Karanfil','Şahin','Mercan','Akıtma','Çakır','Süslü'];
/* binek de asker gibidir: hp toplam can. Kendi atın ve terziden alınan ölmez */const ahHp=q=>{if(q.hp==null){q.hp=ASHC*(1-(q.ys??(q.yr||0))/3);q.ys=q.yr=0}return q.hp=Math.min(ASHC,q.hp)},ahHpY=q=>`${asSy(ahHp(q)*1000)} / ${asSy(ASHC*1000)}`,/* canı azaldı mı */ahYs=q=>q.sk==null&&ahHp(q)<ASHC*.25?2:0,ahOl=t=>t in AHC9,ahKt=q=>HAYV[q.t].c==='katir',ahYv=q=>q.yv>G.gun;
/* özelliksiz (eski) hayvana özellik verir */
function ahOz(q,iyi=0){if(q.o||!ahOl(q.t))return q;const L=AHC9[q.t];q.o=AHO9.map((_,i)=>ri(20,38)+(L.includes(i)?8:0)+iyi).map(v=>Math.min(48,v));q.s=q.o.map(v=>Math.min(50,v+ri(4,13)));q.cn??=Math.random()<.5?'d':'e';const a=ri(0,4);q.gr=1<<a|1<<((a+ri(1,4))%5);q.yr??=0;return q}
const ahOrt=q=>q.o.reduce((a,v)=>a+v,0)/5,ahDeg=q=>q.o?kl(1+(ahOrt(q)-31)*.055,.65,2):1,ahFy=q=>HAYV[q.t].f*ahDeg(q);
function ahG(){const A=G.ahr??={l:[],no:1};/* terziden alınan her binek ayrı bir at olur */
 const L=[...ATR.keys()].filter(i=>!i||G.gy.has?.includes('at'+i)||G.gy.at===i);
 for(const i of L)if(!A.l.some(q=>q.sk===i)){const q=ahOz({t:'at',ad:AHY9[(i*5+3)%AHY9.length],can:100,yor:0,no:A.no++,renk:ATR[i][1],sk:i,cn:i&1?'d':'e'},[0,2,3,3,7,10,13][i]||0);q.gr=31;A.l.push(q)}
 if(A.sg!==G.gy.at){A.sg=G.gy.at;const q=A.l.find(q=>q.sk===G.gy.at);if(q)A.bn=q.no}
 if(G.kyn&&!A.hd){A.hd=1;for(let i=0;i<5;i++){const q=ahOz(hayv('at'));q.no=A.no++;q.renk=HTY.at[i];q.cn=i&1?'d':'e';A.l.push(q)}A.yh=1}
 return A}
const ahBen=()=>{const A=ahG();return A.l.find(q=>q.no===A.bn)||A.l[0]},ahSay=()=>ahG().l.filter(q=>q.sk==null).length,ahBos=()=>!!G.kyn&&ahSay()<AHKP;
/* binilen hayvanın çizimdeki rengi ve koşumu */
const bnRk=()=>{const q=G.gy&&ahBen();return!q?ATR[G.gy.at][1]:devMi(q)?'deve':q.sk!=null?ATR[q.sk][1]:hayTuy(q)},bnTv=()=>{const q=ahBen();return q?.sk!=null?LVG.at[q.sk]||0:1};
/* ---------- savaş ---------- */
/* savaşa çıkabilecek hayvanlar: önce yarasızlar, sonra iyiler */
const ahSec=()=>{const A=ahG();return A.l.filter(q=>q.sk==null&&q.no!==A.bn&&!ahKt(q)&&q.o&&!ahYv(q)&&!q.gb&&!(A.din&&ahYs(q)>1)).sort((a,b)=>ahYs(a)-ahYs(b)||ahOrt(b)-ahOrt(a)||ahHp(b)-ahHp(a))},
 ahKtr=()=>ahG().l.filter(q=>q.o&&ahKt(q)&&!ahYv(q)).sort((a,b)=>b.o[1]-a.o[1]).slice(0,4),
 ahOkK=()=>1+ahKtr().reduce((a,q)=>a+q.o[1]/1000,0),
 ahBf=L=>AHO9.map((_,i)=>L.reduce((a,q)=>a+q.o[i]*(q.yr?.5:1),0)/L.length/1000),
 /* u'nun bineği i. özellikte ne katıyor (çarpan). Rakiplerin hayvanı orta hâllidir */bnE=(u,i)=>1+(u.bf?.[i]||0);
/* dizilişi eldeki bineğe göre kurar: hayvanı olmayan atlı yaya savaşır */
function ahDiz(T,n){if(!T.ben||MEYHZ)return n;T.bl=ahSec();const k=Math.min(n.atli||0,T.bl.length);return n.atli?{...n,atli:k,yaya:(n.yaya||0)+n.atli-k}:n}
function ahVer(T,u){const oz=T.ben&&!MEYHZ,bl=(T.bl||[]).slice(0,u.reduce((a,q)=>a+(q.t==='atli'?q.k:0),0)).sort((a,b)=>devMi(a)-devMi(b));
 for(const q of u){if(!MEYT[q.t].m)continue;q.hs=null;q.dv=0;if(!oz){q.bf=[.035,.035,.035,.035,.035];continue}
  if(q.t==='sen'){const b=ahBen();q.hs=b&&!ahKt(b)&&(b.yr||0)<2?[b]:null;q.dv=b&&devMi(b)&&q.hs?1:0}else{q.hs=bl.splice(0,q.k);q.dv=q.hs.filter(devMi).length*2>q.hs.length?1:0}
  q.bf=q.hs?.length?ahBf(q.hs):null}}
/* deve: %12 daha dayanıklı, at ondan ürker, ama okçuya iri hedeftir */
const ahVr=(u,h,ok)=>(MEYT[u.t].m&&!u.dv&&h.dv?.9*bnE(u,4):1)*(h.dv&&ok?1.1:1);
const ahDus=(T,h)=>{if(T.ben&&!MEYHZ&&h.hs)for(const q of h.hs)(S.dh9??=new Set).add(q)};
/* savaş bitti: bineğin toplam canı da binicisininki gibi düşer (dayanıklı olan daha az), çıkanlar biraz tecrübe alır */
function ahVur9(q,v){const A=ahG();if(q===ahBen()||q.sk!=null)return 0;q.hp=ahHp(q)-kl(v,0,1)*(1-(q.o?.[2]||0)/125);if(q.hp>.004)return 0;A.l=A.l.filter(h=>h!==q);return 1}
function ahSav(){if(MEYHZ||!S?.T||S.ah9||S.kur)return'';S.ah9=1;const A=ahG(),yr=[],ol=[];
 for(const u of S.T[0].u)for(const q of u.hs||[]){if(!A.l.includes(q))continue;if(ahVur9(q,(u.olu?1:1-kl(u.can/u.mx,0,1))*asPay())){ol.push(q.ad);continue}if(ahYs(q))yr.push(q.ad);ahGor(q);const i=ri(0,4);if(Math.random()<.5&&q.o[i]<q.s[i])q.o[i]++}
 S.ahDet={yr,ol};kaydet();return ol.length?` ${akYaz(ol)} öldü.`:''}
/* gizli bir özellik daha ortaya çıkar */
function ahGor(q){if(!q.o||q.gr===31)return;const l=AHO9.map((_,i)=>i).filter(i=>!(q.gr>>i&1));q.gr|=1<<sec(l)}
/* diziliş ekranındaki satır */
function ahSira(){if(MEYHZ)return'';const n=MEYO[MEYD.or].n.atli||0,T=S.T[0],k=Math.min(n,T.bl?.length||0),A=ahG(),y2=A.l.filter(q=>ahYs(q)>1&&q.sk==null&&!ahYv(q)).length,kt=ahKtr().length,l=[];
 if(n)l.push(k<n?`${k} atlına yetecek hayvanın var, ${n-k} tanesi yaya savaşacak.`:'Bütün atlılarının bineği var.');if(kt&&MEYO[MEYD.or].n.okcu)l.push(`${kt} katır fazladan ok taşıyor.`);if(y2&&!A.din&&n)l.push(`${y2} hayvanın canı az kaldı, ölebilir.`);
 return l.length?`<div class="mst ahs9"><p>${l.join(' ')}</p>${y2&&n?`<button data-a="ahdn" class="alt">${A.din?'Canı azalan da çıksın':'Canı azalan dinlensin'}</button>`:''}</div>`:''}
EY.ahdn=()=>{const A=ahG();A.din=A.din?0:1;ses('tik');kaydet();meyYeni()};
{const _c=meyCik;meyCik=async function(){if(mod==='meydan'&&!kilit){const s=ahSav();if(s)setTimeout(()=>pop(s.trim(),'#ffb09a'),900)}return _c.apply(this,arguments)}}
/* ---------- gün geçince ---------- */
{const _g=gunDon;gunDon=function(){const r=_g.apply(this,arguments);const A=G.ahr;if(!A)return r;for(const q of A.l.slice()){if(Math.random()<.5)ahGor(q);if(q.yv&&q.yv<=G.gun){delete q.yv;pop(`${q.ad} büyüdü, artık binilir`,'#9df0ab')}
  if(q.gb&&G.gun>=q.gb.g){const y=ahDog(q);delete q.gb;A.l.push(y);pop(`${q.ad} yavruladı: ${y.ad}`,'#ffd35a')}}return r}}
function ahDog(a){const b=a.gb.b,A=ahG(),k=Math.random()<.5?a:b,y={t:k.t,ad:sec([...AHY9,...HISIM].filter(n=>!A.l.some(q=>q.ad===n))||AHY9),can:100,yor:0,no:A.no++,cn:Math.random()<.5?'d':'e',renk:(Math.random()<.5?a:b).renk,yr:0,gr:31,yv:G.gun+2};
 /* sınırı anne babasınınkine yakındır, çoğu zaman biraz geçer */y.s=AHO9.map((_,i)=>kl(Math.round(lp(a.s[i],b.s[i],Math.random())+rr(-2,5)),24,50));y.o=y.s.map((v,i)=>kl(Math.min(v-ri(5,11),(a.o[i]+b.o[i])/2+4)|0,20,46));return y}
/* ---------- pazar: her gün her cinsten üç ayrı hayvan ---------- */
const ahPz=t=>!!G.kyn&&ahOl(t);
const ahOzY=(q,hep)=>`<span class="ah9">${AHO9.map((a,i)=>{const g=hep||q.gr>>i&1;return`<i class="${g?q.o[i]>=40?'i':'':'g'}">${i===1&&ahKt(q)?'Yük':a}<b>${g?'%'+ysz9(q.o[i]):'?'}</b></i>`}).join('')}</span>`,
 ysz9=v=>String(v/10).replace('.',','),ahCn=q=>q.cn==='d'?ahKt(q)?'dişi':devMi(q)?'dişi':'kısrak':devMi(q)||ahKt(q)?'erkek':'aygır';
async function ahPzr(t,y,oba){const K=(G.sehir||'oba')+G.gun,Z=G.ahp?.k===K?G.ahp:G.ahp={k:K,l:{}},L=Z.l[t]??=[0,1,2].map(()=>{const q=ahOz(hayv(t));q.renk=HAYV[t].r??sec(HTY[HAYV[t].c]||HTY.at);q.fn=rr(.9,1.12);return q});if(!L.length){await kart(HAYV[t].ad,'“Bugünlük bitti,” dedi. “Yarın yenileri gelir.”',[['Peki']]);return null}
 const c=await kart(HAYV[t].ad,'“İyi bak, hepsi ayrı huyda. Bilmediğimi de söylerim: soru işaretleri.”',[['Geri','','alt']],L.map(q=>[`<img class="mr" src="${hayRes(t,q)}" alt=""><div><b>${q.ad}</b><small>${ahCn(q)}, ${Math.round(HAYV[t].f*(oba?.8:1)*surK()*ahDeg(q)*q.fn)} altın eder</small>${ahOzY(q)}</div>`,'Pazarlık']),'ahk9');
 if(c<100)return null;const q=L[c-100];q.pz9=1;return q}
const ahPzF=q=>q.pz9?ahDeg(q)*q.fn:1;
/* alınan hayvan nereye gitsin */
async function ahAl(q){delete q.pz9;delete q.fn;for(const t in G.ahp?.l||{})G.ahp.l[t]=G.ahp.l[t].filter(h=>h!==q);if(!G.kyn||!ahOl(q.t)||!ahBos()){G.hay.push(q);return}
 const c=G.hay.length>=14?1:await kart(q.ad,ahKt(q)?'Köyde dursun, savaşta okçularına ok taşısın mı? Yoksa kervanda yük mü taşısın?':'Köye yollarsan bir askerin ona biner. Kervanda kalırsa yük taşır.',ahKt(q)?[['Kervana katılsın','yük taşır','nar'],['Köye yolla','','alt']]:[['Kervana katılsın','','alt'],['Köye yolla','','nar']]);if(c===1){ahGir(q);pop(`${q.ad} köye yollandı`,'#9df0ab')}else G.hay.push(q)}
const ahGir=q=>{const A=ahG();ahOz(q);q.no=A.no++;q.renk??=hayTuy(q);A.l.push(q)};
/* ---------- ahır ekranı ---------- */
const ahRs=q=>q.sk!=null?giyRes('at',q.sk):hayRes(q.t,q),ahHl=q=>ahYv(q)?`${q.yv-G.gun} gün sonra büyür`:q.gb?`gebe, ${Math.max(1,q.gb.g-G.gun)} gün kaldı`:q.sk!=null||q===ahBen()?'sağlam':`toplam can ${ahHpY(q)}`;
/* ahırda kaç hayvan var, savaşa çıkamayan neden çıkamıyor: gebe kısrak hazır sayısından düşünce at kayboldu sanılıyordu (3101O) */
const ahOzet=()=>{const l=ahG().l,b=ahBen(),s=[],e=(n,y)=>n&&s.push(`${n} ${y}`);e(l.filter(q=>q.gb).length,'gebe');e(l.filter(ahYv).length,'yavru');e(l.filter(q=>ahKt(q)&&!ahYv(q)).length,'katır');return`Ahırda ${l.length} hayvan var, askerlerin için ${ahSec().length} binek hazır.${s.length?` Savaşa çıkmayanlar: ${s.join(', ')}.`:''}`};
async function ahAc(){const A=ahG();for(;;){const b=ahBen(),L=A.l.slice().sort((p,q)=>(q===b)-(p===b)||(q.sk!=null)-(p.sk!=null)||ahKt(p)-ahKt(q)||ahOrt(q)-ahOrt(p)),ky=G.hay.filter(q=>ahOl(q.t)&&!q.yo);
  const c=await kart('Ahır',`${ahOzet()} Her hayvan bir asker taşır. Savaşta kaybettiği can toplamından düşer, bitince ölür.`,[['Kapat','','alt'],['Kervandan getir',ky.length?'':'kervanda uygun hayvan yok','alt',!ky.length||!ahBos()],['Yavru al','bir dişi, bir erkek seç','alt'],['Kim geldi, kim gitti','','alt']],L.map(q=>[`<img class="mr" src="${ahRs(q)}" alt=""><div><b>${q.ad}${q===b?' <u>senin</u>':''}</b><small>${HAYV[q.t].ad}, ${ahCn(q)}, ${ahHl(q)}${q.sk==null&&q!==b&&!ahYv(q)&&ahHp(q)?asBar(q):''}</small></div>`,'Bak']),'ahk9');
  if(c===0)return;if(c===1){const d=await kart('Kim köyde kalsın?','',[['Geri','','alt']],ky.map(q=>[`<img class="mr" src="${hayRes(q.t,q)}" alt=""><div><b>${q.ad}</b><small>${HAYV[q.t].ad}</small></div>`,'Kalsın']));if(d>99){const q=ky[d-100];G.hay.splice(G.hay.indexOf(q),1);ahGir(q);ses('at');kaydet()}continue}
  if(c===2){await ahCft();continue}if(c===3){await gzAhDef();continue}await ahBak(L[c-100])}}
async function ahBak(q){const A=ahG();for(;;){const b=ahBen(),yv=ahYv(q),tl=!yv&&q.tg!==G.gun&&!(q.yr>0),D=[['Geri','','alt']],F=[0];
  const ek=(k,...d)=>{D.push(d);F.push(k)};if(q!==b&&!yv&&!ahKt(q)&&!q.gb)ek('bn','Atım bu olsun'.replace('Atım',devMi(q)?'Devem':'Atım'),'gezerken ve savaşta buna binersin','nar');if(q.yr)ek('sr','Yarasını sardır','25 altın','alt',G.altin<25);if(q.sk==null&&q!==b&&!q.gb&&!yv)ek('kv','Kervana kat',G.hay.length>13?'kervanda yer yok':'yük taşır','alt',G.hay.length>13);ek('ad','Adını değiştir','','alt');
  const c=await kart(q.ad,`${HAYV[q.t].ad}, ${ahCn(q)}, ${ahHl(q)}. ${yv?'Büyüyünce talim eder.':q.yr?'Yaralıyken özellikleri yarı yarıya düşer.':tl?'Bugün bir talim yapabilir.':'Bugünkü talimini yaptı.'}`,D,AHO9.map((a,i)=>{const g=q.gr>>i&1,dl=q.o[i]>=q.s[i];return[`<div class="ahb9"><b>${i===1&&ahKt(q)?'Yük':a} <em>${g?'%'+ysz9(q.o[i]):'?'}</em></b><small>${i===1&&ahKt(q)?'Okçularına daha çok ok taşır':AHN9[i]}</small>${g?`<s><i style="width:${q.o[i]*2}%"></i></s>`:''}</div>`,yv?'':g&&dl?'Sınırında':'Talim',!tl||g&&dl]}),'ahk9');
  if(c===0)return;if(c>99){const i=c-100;q.tg=G.gun;q.gr|=1<<i;const v=Math.min(q.s[i],q.o[i]+ri(1,2)),n=v-q.o[i];q.o[i]=v;ses(n?'zafer':'at');pop(n?`${AHO9[i]} %${ysz9(v)} oldu`:'Elinden gelen bu kadarmış','#ffd35a');kaydet();continue}
  const k=F[c];if(k==='bn'){ahBin(q);pop(`Artık ${q.ad} senin`,'#ffd35a')}else if(k==='sr'){kazan(-25);q.yr--;q.yg=G.gun;ses('gul');kaydet()}else if(k==='kv'){A.l.splice(A.l.indexOf(q),1);G.hay.push(q);ses('at');kaydet();return}
  else if(k==='ad'){kazikSor.ad=q.ad;const d=await kart('Adı ne olsun?','',[['Olsun','','nar'],['Vazgeç','','alt']],[[`<input id="yad" maxlength="14" value="${q.ad}" aria-label="Hayvanın adı">`]]);if(!d)q.ad=(kazikSor.ad||q.ad).replace(/[<>&"']/g,'').trim()||q.ad;kaydet()}}}
function ahBin(q){const A=ahG();A.bn=q.no;if(q.sk!=null)A.sg=G.gy.at=q.sk;ses('at');kaydet();if(kynBu())KHSN=''}
async function ahCft(){const A=ahG(),uy=(q,cn)=>q.cn===cn&&q.o&&!ahKt(q)&&!ahYv(q)&&!q.gb&&!q.yr,D=A.l.filter(q=>uy(q,'d')&&A.l.some(e=>uy(e,'e')&&HAYV[e.t].c===HAYV[q.t].c)),sat=l=>l.map(q=>[`<img class="mr" src="${ahRs(q)}" alt=""><div><b>${q.ad}</b><small>${HAYV[q.t].ad}</small>${ahOzY(q)}</div>`,'Seç']);
 if(!ahBos())return void await kart('Ahır dolu',`Ahıra en çok ${AHKP} hayvan sığar.`,[['Tamam']]);if(!D.length)return void await kart('Yavru al','Bir dişiyle bir erkek gerek, ikisi de at ya da ikisi de deve olmalı. Yaralı hayvan ve katır olmaz.',[['Tamam']]);
 const a=await kart('Annesi kim olsun?','Yavru, anne babasının iyi yanlarına çeker. Annesi doğurana kadar savaşa çıkmaz, sonra yine çıkar.',[['Vazgeç','','alt']],sat(D),'ahk9');if(a<100)return;const d=D[a-100],E=A.l.filter(q=>uy(q,'e')&&HAYV[q.t].c===HAYV[d.t].c),e=await kart('Babası kim olsun?','',[['Vazgeç','','alt']],sat(E),'ahk9');if(e<100)return;const b=E[e-100];
 d.gb={g:G.gun+1,b:{t:b.t,o:[...b.o],s:[...b.s],renk:b.renk??hayTuy(b)}};d.renk??=hayTuy(d);ses('zafer');pop(`${d.ad} yarın yavrulayacak. O zamana kadar savaşa çıkmaz`,'#ffd35a');kaydet()}
/* ---------- köyde: hayvanlar ağılın yanında, senin atın ayrı durur ---------- */
const biniyor=()=>!!(YR?.bn&&kynBu());
/* köyde görünenler: [hayvan, ahırda mı, senin mi] */
const ahKoy=()=>{const A=ahG(),b=ahBen();return[...(b&&!YR?.bn&&!ahKt(b)?[[b,1,1]]:[]),...A.l.filter(q=>q!==b).slice(0,9).map(q=>[q,1,0]),...G.hay.slice(0,4).map(q=>[q,0,0])]};
const ahYer9=i=>i<0?[KHN.x+4.6,KHN.z+1.4]:[KHN.x+cos(i*2.4)*Math.sqrt(i+.4)*1.9,KHN.z+sin(i*2.4)*Math.sqrt(i+.4)*1.9];
function ahCiz(q,x,y,z,ry,f,w){const s=ahYv(q)?lp(.8,.5,kl((q.yv-G.gun)/2)):1,b=BM;BM=nd(b,x,y,z,0,ry,0,s);if(devMi(q)){const a=[];a.can=1;a.o=ORT[G.gy.ortu][1];a.r=hayTuy(q);a.tv=0;deve(0,0,0,0,f,w,a,HAYV[q.t].b||1,0)}else hayDig(q,0,0,0,0,0,f,w,q.sk!=null?ATR[q.sk][1]:hayTuy(q),q.sk!=null?LVG.at[q.sk]||0:ahYv(q)?-1:0,null);BM=b}
function ahNok(){YER=YER.filter(q=>q.id!=='atim'&&q.id!=='ahr');if(!KHN||YR.bn)return;const b=ahBen(),g=KHH.find(g=>g.bn9);if(b&&g)YER.push({id:'atim',ad:'',nx:g.x,nz:g.z,ry:0,dg:`${b.ad}: ${devMi(b)?'deveye':'ata'} bin`,f:ahBn,r:2.9,yok:1});YER.push({id:'ahr',ad:'',nx:KHN.x-1,nz:KHN.z,ry:0,dg:'Hayvanlarına bak',f:ahAc,r:4.6,yok:1})}
function ahBn(){const b=ahBen(),g=KHH.find(g=>g.bn9);if(!b||!g||kilit)return;P.x=g.x;P.z=g.z;P.ry=g.r;YR.bn=1;yakin=null;KHSN='';ses(devMi(b)?'deve':'at');nokKur();hud()}
EY.ahin=()=>{if(!biniyor())return;YR.bn=0;YR.bx=[P.x,P.z,P.ry];P.x-=cos(P.ry)*1.7;P.z+=sin(P.ry)*1.7;KHSN='';ses('at');nokKur();hud()};
{const _y=yuru;yuru=function(dt,hz){if(!biniyor())return _y(dt,hz);const f=P.f,r=P.ry;_y(dt,hz*1.85*bnE({bf:ahBf([ahBen()])},0));let d=P.ry-r;d=kl(Math.atan2(sin(d),cos(d))*.72,-5.5*dt,5.5*dt);/* baktığı yöne gider, yan kaymaz */P.x+=(sin(r+d)-sin(P.ry))*P.v*dt;P.z+=(cos(r+d)-cos(P.ry))*P.v*dt;P.ry=r+d;P.f=f+P.v*dt*atHiz(devMi(ahBen()),P.w>.75);if(P.w>.35&&Math.floor(P.f/PI)!==Math.floor(f/PI))ses('nal')}}
{const _k=kamera;kamera=function(dt){if(!biniyor())return _k(dt);const u=P.uz;P.uz=(u||1)*1.3;_k(dt);P.uz=u}}
{const _h=yerHud;yerHud=function(){return biniyor()?B('ahin',devMi(ahBen())?'Deveden in':'Attan in','class="nar"'):_h()}}
/* binekteyken kimseyle konuşulmaz: inince herkes geri gelir */
{const _n=nokKur;nokKur=function(){_n();if(biniyor())YER=[];else if(kynBu()){ahG();if(typeof KHN!=='undefined'&&KHN)ahNok()}}}
{const _y=yerAdim;yerAdim=function(dt){_y(dt);if(!kynBu())return;const A=ahG(),g=KHH.find(g=>g.bn9);if(!YR.bn){const a=YER.find(q=>q.id==='atim');if(!a&&g||a&&!g||KHN&&!YER.some(q=>q.id==='ahr'))ahNok();else if(a){a.nx=g.x;a.nz=g.z}}if(A.yh&&!kilit&&YR.t>4){A.yh=0;kaydet();pop('Köylüler askerlerine beş at getirdi, ağılın yanında','#ffd35a')}}}
