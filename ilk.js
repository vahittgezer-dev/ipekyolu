/* İlk alışveriş: yeni oyuncu ne alacağını ve nereye götüreceğini konuşarak öğrenir. Kısa pazarlık, üç düğme. */
const ILKH='tebriz',ILKM='kumas';
const ilkMi=()=>G.ist.sefer===0&&G.sehir==='halep'&&!yukN()&&!frT().tv&&!geceMi()&&G.stk.halep[ILKM]>0;
/* oyunun ilk saniyesi: ferman yola çıkışı bekletmesin, oklar kumaşçıyı göstersin */
function ilkBas(){frT().ge=1;G.har1=1;ilkOk('K');const y=YER.find(q=>q.id==='K');if(y){P.az=Math.atan2(P.x-y.nx,P.z-y.nz)*.8;ilkCagir()}hud();kaydet()}
const ilkOk=id=>{isKoy(id)};
function ilkCagir(){const y=YER.find(q=>q.id==='K');if(y&&mod==='sehir'&&!kilit&&ilkMi())balon(y.nx,3.1,y.nz,'Halıcı! Buraya gel!',7,'','ilk')}
const ilkKar=(a,b)=>`<div class="ilk"><div><span class="mut">Burada</span><b>${a}</b></div><i>➜</i><div><span class="mut">${SEH[ILKH].ad}’${EKD[ILKH]}</span><b>${b}</b></div></div>`;
async function ilkAl(y){const s='halep',m=ILKM,T=TUC[s].K,tn=TM(s,'K'),b=Math.round(fair2(ILKH,m)),/* şehirde kumaş o gün pahalıysa bile ilk alışveriş kârlı olsun */f=Math.min(fair(s,m),b*.5),yer=Math.max(1,yukM());balSil('ilk');
 jest('an');if(await kart(T.ad,'“Yarışı kazanan sen misin? Gel, gel. Cebi dolu müşteri her gün gelmiyor.”',[['Ne alayım?'],['Sonra gelirim','','alt']]))return 1;
 let a=Math.round(f*1.5);const son=Math.max(1,Math.round(f*1.08)),ort=Math.round((a+son)/2),n=Math.min(yer,G.stk[s][m],Math.floor(G.altin*.6/a));if(n<1)return 0;
 SH={m,al:true,ph:'getir',t:0};let soz=`“Kumaş al. Burada herkesin bir tane var, kimse bakmıyor. ${SEH[ILKH].ad}’${EKD[ILKH]} kumaşa bakmak için kapıya çıkıyorlar.”`,tur=0;
 for(;;){const c=await kart('',soz,[[`${yu(n,'kumas')} al: ${a*n} altın`],...(tur===0?[['“Pahalı” de',cip('▼ fiyat','i'),'alt'],['Başka mala bakacağım','','alt']]:tur===1?[['Sus ve yüzüne bak',cip('▼ fiyat','i'),'alt']]:[])],[[kutucuk(m)+ilkKar(a,b)]]);if(!c)break;
  if(!tur&&c===2){SH=null;return 0}tur++;a=tur===1?ort:son;ses('altin');jest(tur===1?'dus':'gul');soz=tur===1?`“Pahalı mı? Kılıçlı adamla tartışmam. Peki, ${a} olsun.”`:`“Öyle bakma. Bakma dedim. Tamam, ${a}. Annem de böyle bakardı, evi satmıştık.”`}
 anlasIlk();SH=null;await elden({al:1,m,n,p:a*n});tcKay(tn,true,a,f);tn.kez=(tn.kez||0)+1;malEkle(m,n,a,1);yrEkle(m,s,n,a);tcYaz(tn,true,s,m,{n,f:a});kazan(-a*n);G.stk[s][m]-=n;seTic(s,n*.5,MAL[m].f);G.dal[s+m]*=1+.026*n;G.alYer=s;gordum(s,m,'a',a);gordum(ILKH,m,'s',b);frT().tv=ILKH;xpKat(6);
 await kart('',`“${SEH[ILKH].ad}’ya var, çarşıya kilimini ser. Sen müşteriyi arama, o seni bulur.”`,[['Malı yükle']]);SH=null;ses('vur');pop(`${yu(n,'kumas')} kumaş Lokum’da`,'#ffd35a');ilkOk('kapi');kaydet();return 1}
const anlasIlk=()=>{san('soz',.5);jest('el');ses('altin');pop('El sıkıştınız','#9df0ab')};
/* haritada hedef hazır gelsin */
function ilkYol(){const t=G.fr?.tv;if(G.ist.sefer===0&&G.fr?.ge&&t&&yukN()&&G.gor.length<2)hedefSec({s:t,ad:SEH[t].ad,x:SEH[t].x,z:SEH[t].z+3.4})}
/* ---------- ilk yol: ortasında tek, komik ve zararsız bir olay ---------- */
const ILKO={id:'ilkip',ad:'Yol ücreti',g:'ip',m:'Bir çocuk iki direk arasına ip germiş. “Geçiş iki altın,” dedi. “Devenin parası ayrı.” Sen hesap yaparken Lokum ipi yedi.',
 se:[['İki altını ver','',{al:2,er:4},'Çocuk parayı alıp koştu, bir torba ekmekle döndü. “Annem ip parasını geri yolladı. Lokum’a da selam söyledi.” Sonra sesini alçalttı: “Gökkapı’da kilimini kapının önüne ser. Dedem orada otururdu, bir daha kalkmadı.”',1],
  ['“İp yok ki” de','',{nam:1},'Çocuk ipe baktı. İp Lokum’un ağzından sarkıyordu. “O zaman deven benim memurum,” dedi, Lokum’un kulağına bir tüy taktı. “Gökkapı’da kilimini kapının önüne ser. Memurlar orada oturur.”',1]]};
/* ilk varış sabah olsun, kilim sermeye gün kalsın */
function ilkSabah(){if(!G.fr?.ge||G.ist.sefer!==1||G.saat>=6.5&&G.saat<12)return 0;if(G.saat>=12)gunGec(true);G.saat=8.5;return 1}
function ilkVar(){if(G.fr?.ge&&G.ist.sefer===1&&!G.ist.klm&&yukN()&&!geceMi())ilkOk('ky_kapi')}
/* ilk kilimin ilk müşterisi: üç yük birden alır, fiyatı kendi söyler */
function ilkMus(m,n){if(!G.fr?.ge||G.ist.klm)return{};const g=(G.lf??={}).ms0??=[];if(!g.includes(0))g.push(0);const M=fair2(G.sehir,m)*1.7,v=Math.max(1,Math.round(M*.88));return{...MST[0],a:null,n:Math.min(3,n),M,v0:v,uc:0,ip:'Kuşağı altın sırma. Fiyat sormadan eline alıyor.',soz:`“Komşum bunun aynısını ${v} altına almış. Daha ucuza alamam, duyulur. ${n>2?'Üç tane ver.':'Hepsini ver.'}”`}}
/* ---------- ilk kârla ilk kaftan ---------- */
const ilkTz=()=>G.fr?.tz===1&&G.gy.kaftan===0;
function ilkTzAc(){if(!G.fr?.ge||G.fr.tz||G.gy.kaftan||G.altin<KFT[1][3]||geceMi())return 0;G.fr.tz=1;ilkOk('terzi');hud();return 1}
async function ilkTerzi(){let soz='“Dur, söyleme. Bugün para kazandın, yüzün belli ediyor. Kaftanın hiç belli etmiyor. Seç bakalım.”';for(;;){IC.cat='kaftan';
  const c=await kart('',soz,[['Bütün rafa bakayım','','alt'],['Sonra gelirim','','alt']],[1,2,3].map(i=>[`<i class="r lv${LVG.kaftan[i]}" style="background:${renkH(KFT[i][1])}"></i><div><b>${KFT[i][0]}</b><small>${KFT[i][3]} altın${G.altin<KFT[i][3]?', kesen yetmiyor':''}</small></div>`,'Dene']),'ikl');
  if(c===0)return 0;if(c<100)return 1;const i=c-99,f=KFT[i][3];icPh('dene',{yeni:i});ses('tik');const d=await kart(KFT[i][0],PROVA.kaftan[i],[[`Al: ${f} altın`,'','nar',G.altin<f],['Başkasını dene','','alt']]);
  if(d){soz=sec(ZEL);PRV={};icPh('dur');continue}
  kazan(-f);if(!G.gy.has.includes('kaftan'+i))G.gy.has.push('kaftan'+i);G.gy.kaftan=i;PRV={};icPh('dur');ses('zafer');G.fr.tz=2;kaydet();
  await kart('Terzi Zeliha','“Oldu. Şimdi boş dönme. Burada ucuz, orada pahalı ne var, onu bul.”',[['Aklımda']]);return 2}}
/* eve dönüş yükü: Gökkapı'da halı ucuz, Taşkarın'da pahalı */
function ilkDonus(){if(G.rh!=null||G.fr?.tz!==2||G.sehir!==ILKH||!(G.stk[ILKH].hali>0))return;gordum('halep','hali','s',fair2('halep','hali'));ilkOk('K');hud()}
