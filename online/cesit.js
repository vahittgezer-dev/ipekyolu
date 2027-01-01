/* Çeşit: yeni kaftan, kılıç, at, deve örtüsü, başlık, yük hayvanı ve asker türleri. Yalnız eklenir, sıra numarası eskiyle aynı kalır.
   Rengin üst baytı desendir: DS(biçim, renk). Biçim: 0 çubuk, 1 kuşak, 2 benek, 3 çiçek, 4 zikzak, 5 kaplan. Renk: 0 krem, 1 sırma, 2 koyu */
const DS=(b,r=0)=>(1+b+6*r)*0x1000000,
/* kesim: 1 kuşak, 2 pelerin, 3 şal yaka, 4 omuzluk, 5 uzun etek, 6 tüy omuz, 7 çapraz kayış, 8 kürk yaka. [kesim listesi, ikinci renk] */
 KDS={};
/* hangi parça hangi şehrin terzisinde: yoksa her yerde */
const YOR={kaftan:{},bas:{},at:{},ortu:{},kilic:{}};
{const ek_=(k,L)=>{for(const[q,lv,s,pr,kd]of L){const i=GIY[k][1].length;GIY[k][1].push(q);LVG[k].push(lv);PROVA[k].push(pr);YOR[k][i]=s.split(' ');if(kd)KDS[i]=kd}};
ek_('kaftan',[
 [['Çubuklu kaftan',0xa8562a+DS(0),0x2f5a4a,70],1,'halep marti yediyel tebriz','Çubukları yukarı doğru. Seni uzun gösteriyor, üç parmak kadar. İnanırsan dört.',[[1],0x2f5a4a]],
 [['Deniz kaftanı',0x2a6f9a+DS(1),0xf0ece0,85],1,'marti suustu binfener','Dalgalı. Karada giyince ayakların hafif sallanır, geçer.',[[3],0xf0ece0]],
 [['Benekli çoban kaftanı',0x7a8a3a+DS(2),0x5a3a22,65],1,'karyagdi yediyel peribaca halep','Koyunlar peşine takılırsa suç benim değil.',[[7],0x5a3a22]],
 [['Kiremit kaftan',0xb0482a,0x2a3a4a,60],1,'peribaca bagdat kumsaati','Bir çatının altında durunca kaybolursun. Bazen lazım olur.',[[5],0x2a3a4a]],
 [['Lale kaftanı',0xc23a5a+DS(3),0x2f7a4a,130],1,'tebriz isfahan suustu binfener','Her lalenin yeri ölçüldü. Biri yanlış, onu ben de bulamadım.',[[1,5],0x2f7a4a]],
 [['Zikzak yolcu kaftanı',0x3f7a6a+DS(4),0xd9a53c,110],1,'semerkant kasgar kirkdirek','Yol da böyle gidiyor zaten. Üstünde taşımış olursun.',[[7],0x4a2a18]],
 [['Duman grisi kaftan',0x6a7078,0xb8143a,95],1,'kirkdirek aydustu karyagdi','Dikkat çekmez. Dikkat çekmediğin çok dikkat çekiyor.',[[2],0xb8143a]],
 [['Bal rengi kaftan',0xd8982a+DS(2,2),0x4a2a14,125],1,'kirkdirek yediyel semerkant','Arılar yaklaşır, koklar, özür dileyip gider.',[[1],0x4a2a14]],
 [['Mürekkep kaftan',0x2a2f6a+DS(3),0xe0c060,240],1,'aydustu semerkant binfener','Yıldızları ben işlemedim, kumaş gece açıkta kalmış.',[[3],0xe0c060]],
 [['Keçeci abası',0x8a7a62,0xc05030,75],1,'karyagdi peribaca kasgar','Kalın. İçine iki kişi sığar, ikincisi genelde soğuktur.',[[8],0xe8dcc8]],
 [['Çöl beyazı kaftan',0xf0e4cc+DS(0,2),0x8a5a2a,170],1,'kumsaati filkuyu bagdat','Kum tutmaz. Kum da seni tutmaz, ödeşirsiniz.',[[1,5],0x8a5a2a]],
 [['Nakkaş kaftanı',0x1a6a6a+DS(3,1),0xb8143a,620],2,'isfahan tebriz semerkant','Bu çiçekleri nakkaş kendi bahçesinden kopya etti. Bahçe hâlâ kıskanıyor.',[[1],0xb8143a]],
 [['Kaplan postu desenli kaftan',0xd9822a+DS(5,2),0x2a1a12,850],2,'filkuyu kumsaati kasgar','Kaplan hâlâ hayatta. Yalnızca poz verdi, üç gün kıpırdamadı.',[[4],0x2a1a12]],
 [['Turna pelerini',0xe8e4dc+DS(4,2),0x1a3a6a,980],2,'suustu binfener karyagdi','Kollarını açınca turnalar yer açıyor. Sen açma, kabalık olur.',[[2,6],0x1a3a6a]],
 [['Kervanbaşı kaftanı',0x7a2a1a+DS(1,1),0xe8c86a,1200],2,'halep bagdat marti kasgar','Cepleri fazla. Üçünü bulursun, dördüncüsü seni bulur.',[[1,7],0xe8c86a]],
 [['Yelken kaftan',0x3a78b8+DS(0),0xd9443a,1350],2,'yediyel marti','Rüzgârlı günde giyme demiyorum. Nereye gideceğini bil de giy.',[[2,5],0xd9443a]],
 [['Kar leoparı kaftanı',0xd8dce4+DS(2,2),0x3a4a6a,2600],3,'karyagdi aydustu','Leopar bu deseni gördü, kendi sırtına baktı, sustu.',[[4],0x3a4a6a]],
 [['Mercan divan kaftanı',0xe0604a+DS(3,1),0x0e6f76,3600],3,'suustu binfener isfahan','Divanda ayağa kalktıkları kaftan budur. Oturunca onlar da oturur.',[[1],0x0e6f76]],
 [['Balon ipeği kaftan',0xc83a4a+DS(0,1),0xf0c050,4400],3,'peribaca filkuyu','Balondan artan ipek. Sıcakta hafif yükselir, ceplerine taş koy.',[[3],0xf0c050]],
 [['Ay ışığı kaftanı',0x8a86d8+DS(3,0),0xe0e4ff,11000],4,'aydustu','Ayın düşen parçasından ip çektik. Geceleri kendi yolunu kendi aydınlatır.',[[6],0xe0e4ff]],
 [['Ejder pulu kaftan',0x0e6a4a+DS(2,1),0xe0143a,13500],4,'suustu kasgar','Pullar gerçek. Ejder satarken yanımızdaydı, pazarlığı iyi yaptı.',[[6],0xe0143a]]]);
ek_('bas',[
 [['Lacivert sarık','s',0x2a3f7a,65],1,'marti semerkant yediyel kirkdirek','Lacivert ciddi gösterir. Gülünce bozulmaz, sınadık.'],
 [['Yeşil börk','t',0x2f6a3a,55],1,'karyagdi kirkdirek tebriz','Ormanda kaybolursa bulamazsın. Kafan üstündeyken takip et.'],
 [['Pembe sarık','s',0xe08aa0,80],1,'suustu bagdat binfener peribaca','Üç kişi güldü bu sarığa. Sonra üçü de sipariş verdi.'],
 [['Kum sarığı','s',0xd8b880,60],1,'kumsaati filkuyu halep','İçinde bir avuç kum var. Çıkarma, dengesi o.'],
 [['Mor börk','t',0x6a2a7a,75],1,'aydustu isfahan kasgar','Boynu uzatır, sözü kısaltır.'],
 [['Tuğlu sarık','s',0x8a1a2a,520],2,'kasgar isfahan karyagdi','Tuğu at kılından. At sordu, “iyi yerde” dedik.'],
 [['Gümüş sırmalı sarık','s',0xc8d0dc,780],2,'aydustu marti semerkant','Sırması gümüş. Sıcak günde hafif serinletir, para gibi.'],
 [['İncili kavuk','s',0x1a5a6a,1900],3,'suustu binfener tebriz','İnciler tek tek seçildi. Seçilmeyenler hâlâ kapıda.']]);
ek_('at',[
 [['Alaca at',0x9a6a42+0x1000000,140],1,'halep yediyel bagdat','Yarısı bir at, yarısı başka. İkisi de aç.'],
 [['Benekli at',0xcabfae+0x2000000,170],1,'suustu kirkdirek semerkant','Benekleri saymaya kalkma. Kendi de yarıda bıraktı.'],
 [['Kula at',0xc8a060+0x5000000,150],1,'karyagdi tebriz kasgar','Yelesi koyu, huyu açık.'],
 [['Çorabı beyaz at',0x5a3018+0x4000000,160],1,'marti isfahan peribaca','Dört ayağı beyaz. Çamurdan geçerken seni suçlar.'],
 [['Demirkır at',0x7a7e88+0x2000000,210],1,'aydustu karyagdi kasgar','Yaşlandıkça beyazlar. Sabret, bir gün bedavaya kır atın olur.'],
 [['Çizgili çöl atı',0xf0e8dc+0x3000000,760],2,'filkuyu kumsaati','Celep “çizgiler sonradan” dedi. At “hayır” dedi, inandım.'],
 [['Abraş at',0xb87a4a+0x6000000,900],2,'peribaca yediyel suustu','Sağrısına kar yağmış, erimeye kıyamamış.'],
 [['Mavi demir kır',0x5a6a86+0x5000000,1250],2,'aydustu binfener','Ay ışığında mavi görünür. Gündüz de görünür ama itiraf etmez.'],
 [['Bakır yeleli',0xc05a2a+0x4000000,2900],3,'peribaca bagdat kasgar','Koşunca yangın sanıyorlar. Kova taşıyanlardan özür dile.'],
 [['Yılkı beyi',0x3a2a22+0x1000000,4200],3,'kasgar karyagdi','Bir sürünün başıydı. Seni sürüye aldı, sevin.'],
 [['Yıldız tozu',0x2a2a5a+0x7000000,12500],4,'aydustu','Sırtında gerçek yıldızlar var. Düşerse dilek tut, sonra yerine koy.']]);
ek_('ortu',[
 [['Çubuklu örtü',0xb05a2a+DS(0),65],1,'halep yediyel marti','Deve çubukları saydı, senden çabuk bitirdi.'],
 [['Lacivert dalgalı örtü',0x2a4f8a+DS(1),70],1,'marti suustu binfener','Deve su üstünde yürüdüğünü sanıyor. Söylemedik.'],
 [['Orman örtüsü',0x3a6a3a+DS(3),85],1,'kirkdirek karyagdi tebriz','Üstüne bir kuş kondu, hâlâ inmedi.'],
 [['Karpuz örtü',0x3f8a4a+DS(5,2),75],1,'bagdat kumsaati filkuyu','Uzaktan karpuz, yakından deve. Çocuklar iki kere şaşırıyor.'],
 [['Zikzak Yörük örtüsü',0x8a2a2a+DS(4),95],1,'kasgar peribaca semerkant','Dokuyan, deseni devenin yürüyüşünden almış.'],
 [['Gelincik örtüsü',0xd0403a+DS(3,2),640],2,'isfahan suustu yediyel','Arılar kervana katıldı. Yem istemiyorlar.'],
 [['Yıldızlı gece örtüsü',0x232a5a+DS(3,1),880],2,'aydustu semerkant binfener','Deve artık yalnız geceleri poz veriyor.'],
 [['Kaplan örtü',0xd9862a+DS(5,2),2600],3,'filkuyu kasgar','Diğer develer yol veriyor. Bizimki sebebini bilmiyor, hoşuna gidiyor.'],
 [['Tavus tahtırevanı',0x0e7a7a+DS(2,1),3400],3,'isfahan suustu tebriz','İçinde kimse yok ama perde kendiliğinden aralanıyor.']]);
ek_('kilic',[
 [['Kama',0xc4ccd4,70],0,'halep peribaca yediyel karyagdi','Kısa. Uzun konuşanlara karşı.'],
 [['Balıkçı hançeri',0xa8c0c8,90],1,'marti suustu binfener','Biraz balık kokar. Düşman önce acıkır.'],
 [['Düz şövalye kılıcı',0xdfe6ee,160],1,'marti kirkdirek halep','Uzaktan gelmiş. Hâlâ kendi dilinde vınlıyor.'],
 [['Yatağan',0xd4dce2,190],1,'bagdat tebriz peribaca','Ters eğri. Doğruyu bulması biraz sürer ama bulur.'],
 [['Palabıyık pala',0xb8c0c4,220],1,'filkuyu kumsaati halep','O kadar geniş ki yağmurda altına giriliyor.'],
 [['Dalgalı kılıç',0xc8d8dc,260],1,'suustu kumsaati isfahan','Demirci hıçkırıyordu. Sonuç güzel oldu.'],
 [['Testere ağızlı',0xb0b8bc,240],1,'karyagdi kirkdirek','Odun da keser. Odun daha çok korkar.'],
 [['Çatal uçlu kılıç',0xe4ecf0,720],2,'bagdat isfahan','İki ucu var, ikisi de haklı.'],
 [['Bakır yaldızlı pala',0xe08a4a,680],2,'isfahan peribaca','Güneşte parlar, gölgede hatırlar.'],
 [['İnce doğu kılıcı',0xeaf4fa,950],2,'kasgar suustu','O kadar ince ki yandan bakınca yok. Kınına ismini yaz.'],
 [['Mercan kabzalı yatağan',0xf0e4dc,1300],2,'suustu marti','Kabzası denizden. Kulağına tut, dalga sesi gelir, sonra işine bak.'],
 [['Bey topuzu',0xe8c04a,1500],2,'tebriz semerkant kasgar','Kılıç değil, biliyorum. Kınına girmiyor, o da biliyor.'],
 [['Şam çeliği',0x8a98a8,2600],3,'halep bagdat','Üstündeki dalgalar kırk kat çelik. Kırk birinci kat sabır.'],
 [['Gümüş hilal',0xf2f6ff,3400],3,'aydustu semerkant','Ayın eğrisiyle aynı. Yan yana koyduk, ay biraz kıskandı.'],
 [['Kızıl ejder dili',0xff5a3a,4800],3,'kasgar filkuyu','Sıcak durur. Kışın kınını sobanın yanına koyma, gerek yok.'],
 [['Ay parçası',0xc8c0ff,10500],4,'aydustu','Düşen ayın kenarından. Kesmez, ikna eder.'],
 [['Yıldırım tutan',0xffe87a,14000],4,'karyagdi kumsaati','Bulutla kavga eden bir demirciden. Bulut kaybetti, bu kaldı.']]);
/* kılıç sırası 5’ten başlar: biçim, namlu, kabza, sap, taş */
}
const KLB=[['ham',.10,0xc4ccd4,0x8a6a3a,0x3a2418],['ham',.12,0xa8c0c8,0x5a7a8a,0x2a4a5a,0x7ac0d0],['duz',.17,0xdfe6ee,0x9a9ea4,0x4a2a1a],['yat',.145,0xd4dce2,0xe8dcc0,0xe8dcc0],['pala',.15,0xb8c0c4,0x8a6a3a,0x5a2a1a],['dal',.15,0xc8d8dc,0x8a6a3a,0x2a4a4a],['tes',.15,0xb0b8bc,0x4a4038,0x3a2418],
 ['cat',.16,0xe4ecf0,GUMS,0x1a3a2a,0x3dff9a],['pala',.155,0xe08a4a,0xe08a4a,0x4a1a1a,0x2f7fd6],['ince',.185,0xeaf4fa,0x2a2a30,0x1a1a20,0xe0143a],['yat',.155,0xf0e4dc,0xe86a5a,0xe86a5a,0xe86a5a],['top',.15,ALTN,ALTN,0x5a1a1a,0xe0143a],
 ['sam',.17,0x8a98a8,ALTN,0x1a1a2a,0x2f7fd6],['hil',.165,0xf2f6ff,GUMS,0x2a2f6a,0xb8b0ff],['alv',.17,0xff6a3a,ALTN,0x3a0a0a,0xffc040],['hil',.19,0xc8c0ff,GUMS,0x3a2f6a,0xc8c0ff,1],['yil',.2,0xffe87a,ALTN,0x1a2a4a,0xffe87a,1]];
{const _k=kilicC;kilicC=function(m,t=1){if(t<5)return _k(m,t);const[f,u,c,g,s,ts,em]=KLB[t-5]||KLB[0],L=LVG.kilic[t],mt=em||f==='alv'?6:7;
 ek('kap',nd(m,0,-.13,0),.07,.25,.075,s,12);ek('kure',nd(m,0,-.16,0),.1+L*.015,.1+L*.015,.1+L*.015,g,7);
 if(f==='top'){ek('sil',nd(m,0,.1,0),.05,.62,.05,0x5a3a22,5);ek('kure',nd(m,0,.86,0),.3,.32,.3,g,7);for(let i=0;i<10;i++){const a=i*2.4,y=(i-4.5)/6,q=Math.sqrt(1-y*y);ek('siv',nd(m,sin(a)*q*.13,.86+y*.14,cos(a)*q*.13,Math.acos(y),a),.07,.13,.07,g,7)}ek('kure',nd(m,0,.66,0),.1,.09,.1,ts,16);return}
 if(f==='ince')ek('sil',nd(m,0,.1,0),.17,.03,.2,g,7);else if(f==='yat'){for(const q of[-1,1])ek('kure',nd(m,q*.03,-.2,q*.02),.1,.09,.13,g,15)}else ek('kap',nd(m,0,.11,-.19,1.57),.06,.38,.085,g,7);
 if(ts)for(const q of[-1,1])ek('kure',nd(m,q*.035,.11,0),.055,.075,.075,ts,L>3?6:16);
 let b=nd(m,0,.13,0);const eg={duz:0,ham:-.07,yat:.07,pala:-.07,dal:0,tes:-.05,cat:-.07,ince:-.035,sam:-.075,hil:-.15,alv:-.05,yil:0}[f],en={pala:.115,duz:.075,ham:.06,ince:.05,hil:.085}[f]||.075;
 for(let i=0;i<6;i++){const son=i===5,k=f==='pala'?1+i*.13:f==='ham'?1.1-i*.12:f==='hil'?1+.35*sin(i*.6):1,w=en*1.5*k,d=f==='dal'||f==='alv'?(i&1?-.34:.34)*(i?1:.5):f==='yil'?(i&1?-.7:.7)*(i?1:.5):eg;b=nd(b,0,0,0,d);
  if(f==='cat'&&i===4){for(const q of[-1,1]){const e=nd(b,0,0,q*.03,q*.2);ek('kutu',e,.026,u,w*.45,c,mt);ek('siv',nd(e,0,u,0),.026,u*.9,w*.45,c,mt)}break}
  ek(son?'siv':'kutu',b,.026,u*1.12,w,c,mt);if(f==='tes'&&!son)for(let j=0;j<2;j++)ek('siv',nd(b,0,u*(.25+j*.5),-w*.45,-1.57),.024,.07,.07,c,7);if(f==='sam'&&!son)for(let j=0;j<3;j++)ek('kutu',nd(b,0,u*(.15+j*.32),0,.5),.03,.02,w*.8,0xd8e4ee,7);if(L>2&&!son&&f!=='sam')ek('kutu',nd(b,0,0,-.01),.036,u,.02,g,7);b=nd(b,0,u,0)}
 if(L>3)parla(m,0,.6,0,.28,ts,.3);if(f==='alv')parla(m,0,.6,0,.2,0xff8a3a,.2)};
 const _n=kinC;kinC=function(m,t){if(t<5)return _n(m,t);const[f,u,c,g,s,ts]=KLB[t-5]||KLB[0],L=LVG.kilic[t],r=nd(m,0,0,0,2.55);if(f==='top'){kilicC(nd(m,0,.1,0,2.8),t);return}const w={pala:1.7,ham:.95,ince:.75}[f]||1.1,n=f==='ham'?3:4;let b=r;for(let i=0;i<n;i++){ek('kap',b,.085,.2,.13*w,s,L>2?16:12);if(i===0||i===n-1)ek('sil',nd(b,0,.05,0),.105,.06,.15*w,g,7);if(L>2&&ts)ek('kure',nd(b,-.055,.12,0),.05,.05,.05,ts,L>3?6:16);b=nd(b,0,.17,0,{duz:0,yat:.09,dal:0,yil:0,hil:-.16}[f]??-.08)}
  ek('kap',nd(r,0,-.05,0),.07,-.22,.075,s,12);ek('kure',nd(r,0,-.29,0),.1+L*.015,.1+L*.015,.1+L*.015,g,7);if(f!=='yat')ek('kap',nd(r,0,-.04,-.16,1.57),.06,.32,.085,g,7)}}
/* kaftan kesimi: gövdeye takılan parçalar. cm göğüs, t kalça */
function kesim(cm,t,ks,o,ot,w,no){const[L,c]=ks,Z=KAM.Z;for(const k of L){
 if(k===1){ek('sil',nd(t,0,.545,0),.8,.17,.68,c,12);const u=nd(t,.2,.6,.33,.1-w*.3+sin(Z*2+no)*.04,0,.08);ek('kutu',nd(u,0,-.42,0),.13,.42,.04,c,12);ek('kutu',nd(u,.1,-.34,0),.11,.34,.04,koyu(c,.85),12)}
 if(k===3)for(const q of[-1,1]){ek('kutu',nd(cm,q*.27,1.12,.2,-.18,0,q*2.62),.13,.62,.09,c,12)}
 if(k===4)for(const q of[-1,1]){ek('kure',nd(cm,q*.34,1.1,0,0,0,-q*.35),.36,.22,.38,c,7);ek('kure',nd(cm,q*.38,1.15,0,0,0,-q*.35),.24,.18,.26,ALTN,7)}
 if(k===5&&!o.kad){const e=nd(t,0,ot?.3:.14,0),b=1.0+w*.12;ek('etek',e,b,.46,.86+w*.18,o.k,17);for(let i=0;i<12;i++){const a=i/12*2*PI;ek('kure',nd(e,sin(a)*b*.49,.03,cos(a)*(.86+w*.18)*.49),.13,.07,.13,c,12)}}
 if(k===6)for(const q of[-1,1])for(let i=0;i<4;i++)tuy(nd(cm,q*(.3+i*.03),1.12,.14-i*.1,-.5-i*.25,0,-q*(1.25-i*.05)),i&1?0xffffff:c,.42,1.1);
 if(k===7){ek('kutu',nd(cm,.25,.6,.3,-.05,0,.68),.1,.68,.07,c,12);ek('kutu',nd(cm,.05,.84,.33,-.05,0,.68),.14,.1,.06,ALTN,7);ek('kutu',nd(t,.38,.42,.12),.16,.24,.26,c,12)}
 if(k===8)for(let i=0;i<9;i++){const a=(i/8-.5)*4.6;ek('kure',nd(cm,sin(a)*.3,1.15-cos(a)*.04,cos(a)*.26),.24,.2,.24,i&1?c:koyu(c,.9),17)}}}
/* ---------- yük hayvanları. c gövde, r tüy, b boy, hz kervan hızına katkı ---------- */
Object.assign(HAYV.deve,{c:'deve',hz:0});Object.assign(HAYV.katir,{c:'katir',hz:0});Object.assign(HAYV.at,{c:'at',hz:.06});
Object.assign(HAYV,{buhur:{ad:'Buhur',f:205,k:12,h:0,c:'deve',r:0x7a4a2a,b:1.16,hz:-.015,l:'Çift tüylü dev deve. Ağır yürür'},hecin:{ad:'Hecin devesi',f:165,k:5,h:.1,c:'deve',r:0xe0c08a,b:.9,hz:.045,l:'İnce bacaklı, kervanı hızlandırır'},
 akdeve:{ad:'Ak deve',f:290,k:10,h:.02,c:'deve',r:0xf4ece0,b:1.04,hz:.02,l:'Az bulunur, hiç acele etmez ama hep erken varır'},kuheylan:{ad:'Küheylan',f:340,k:2,h:.24,c:'at',r:0xd8b070,hz:.11,l:'Rüzgârla akraba, kervanı çok hızlandırır'},
 beygir:{ad:'Yük beygiri',f:115,k:6,h:.04,c:'at',r:0x7a5a3e+0x4000000,b:1.1,hz:.01,l:'Kalın bacaklı, sessiz çalışır'},esek:{ad:'Eşek',f:38,k:3,h:0,c:'katir',r:0x8a8078,b:.9,hz:0,l:'Ucuz, inatçı, haklı'},
 okuz:{ad:'Yük öküzü',f:105,k:9,h:0,c:'okuz',r:0xd9b48a,b:1,hz:-.05,l:'Çok taşır, kervanı yavaşlatır'},fil:{ad:'Fil',f:1500,k:26,h:0,c:'fil',b:.72,hz:-.05,l:'Bütün bir çarşıyı taşır. Unutmaz'}});
const AHR={halep:['esek'],bagdat:['hecin','fil'],tebriz:['buhur'],isfahan:['akdeve'],semerkant:['okuz','beygir'],kasgar:['kuheylan'],marti:['esek','hecin'],karyagdi:['buhur','beygir'],kirkdirek:['beygir','okuz'],binfener:['okuz'],filkuyu:['fil','hecin'],kumsaati:['hecin','esek'],peribaca:['akdeve','esek'],yediyel:['beygir','okuz'],aydustu:['kuheylan'],suustu:['okuz','akdeve']},
 HTY={deve:[0xffffff,0xd8a878,0x9a6a4a,0xe8d4b0,0xb87a4a],katir:[0x7a6a58,0x5a4a3c,0x8a7a6a],at:[0x6b3d22,0x231a18,0x9a4a26,0xb8aa94,0x9a6a42+0x1000000,0xcabfae+0x2000000,0x5a3018+0x4000000,0xc8a060+0x5000000]};
const devMi=q=>HAYV[q.t].c==='deve',atMi=q=>HAYV[q.t].c==='at',
 hayTuy=(q,i=0)=>q.renk??HAYV[q.t].r??(HTY[HAYV[q.t].c]||HTY.at)[(q.ad?.charCodeAt(1)||i)%(HTY[HAYV[q.t].c]||HTY.at).length];
/* deve dışındakiler: at, katır, eşek, öküz, fil. yuk: üstündeki malların renkleri */
function hayDig(q,i,x,y,z,ry,f,w,c,tv,yuk){const H=HAYV[q.t],s=H.b||1;
 if(H.c==='okuz'){okuz2(nd(BM,x,y,z,0,ry),f,w,hayTuy(q,i),1.1);yuk?.slice(0,4).forEach((c4,j)=>{const m=nd(BM,x,y,z,0,ry);ek('kap',nd(m,(j&1?1:-1)*.62,.72+(j>>1)*.0,-.35+(j>>1)*.7,0),.5,.72,.62,c4,12)});return}
 if(H.c==='fil'){const m=nd(BM,x,y,z,0,ry,0,s);fil(nd(BM,x,y+Math.abs(sin(f))*w*.05,z,0,ry,sin(f)*w*.025),0x9a9ea6,KAM.Z*2+i,0,s);const o=ORT[G.gy.ortu][1],bb=MO.f.b,ust=2.55;ek('kap',nd(m,0,ust-.05,-.75,1.57),1.5,1.7,.5,o,12);for(const e of[-1,1]){ek('kutu',nd(m,e*.86,1.45,.05,0,0,e*.05),.06,1.15,1.5,o,12);ek('kutu',nd(m,e*.89,1.42,.05,0,0,e*.05),.06,.1,1.54,ALTN,7)}
  (yuk||[]).slice(0,6).forEach((c4,j)=>ek('kap',nd(m,(j%3-1)*.55,ust+.2+(j>2?.55:0),-.35+(j%2)*.25,1.57),.52,1.1,.52,c4,12));return}
 if(s===1)return at(x,y,z,ry,f,w,c,tv);const e=BM;BM=nd(BM,x,y,z,0,ry,0,s);const m=at(0,0,0,0,f,w,c,tv);BM=e;return m}
/* ---------- askerler ---------- e silah, kal kalkan, y menzil, sr vuruş arası, v hız, gy görünüş */
Object.assign(ASKT.yaya,{gy:{}});Object.assign(ASKT.okcu,{gy:{b:'t',bk:0x2f5a3a,k:0x55702f,zirh:0}});Object.assign(ASKT.atli,{gy:{}});
Object.assign(ASKT,{mizrakli:{ad:'Mızraklı',f:58,u:2,can:58,g:12,m:0,e:'miz',kal:1,y:3.3,atk:1.6,n:'Uzaktan dürter, atlıya sert vurur',gy:{k:0x8a5a2a,b:'t',bk:0x7a1a1a,zirh:0}},
 kalkanli:{ad:'Kalkanlı',f:66,u:3,can:112,g:8,m:0,kal:1,v:.85,n:'Yıkılması zor, öne geçer',gy:{k:0x4a5a6a,ku:0xd9a53c,kr:0x1a3a6a}},
 baltaci:{ad:'Baltacı',f:78,u:3,can:72,g:21,m:0,e:'bal',sr:1.35,n:'Ağır vurur, geç toparlanır',gy:{k:0xa03a22,b:'t',bk:0x2a2420,zirh:0}},
 hancerli:{ad:'Hançerli',f:44,u:2,can:44,g:8,m:0,e:'han',sr:.55,v:1.35,n:'Çabuk koşar, durmadan vurur',gy:{k:0x2a2a34,b:'s',bk:0x2a2a34,zirh:0,lv:1}},
 kundakli:{ad:'Kundaklı yaycı',f:98,u:4,can:54,g:27,m:0,ok:1,e:'arb',sr:1.6,n:'Oku ağır, kurması uzun',gy:{k:0x6a4a9a,ku:0xe8c86a,zirh:0,b:'m'}},
 hecinli:{ad:'Hecin süvarisi',f:138,u:5,can:108,g:15,m:1,dv:1,v:.9,n:'Deve üstünde, yıkılması zor',gy:{k:0xe8dcc0,b:'s',bk:0xf0e4cc,zirh:0,lv:1}},
 sifaci:{ad:'Şifacı',f:92,u:4,can:52,g:4,m:0,sf:7,e:'tas',n:'Savaşta en yaralıya koşar',gy:{k:0xf0ece0,ku:0x2f8a5a,b:'s',bk:0xf4f0e4,zirh:0}},
 davulcu:{ad:'Davulcu',f:62,u:2,can:54,g:5,m:0,dav:1,e:'dav',n:'Çaldıkça herkes daha çabuk vurur',gy:{k:0xc23a2a,ku:0xf0c050,b:'s',bk:0xf0c050,zirh:0}}});
const KIS={halep:['mizrakli','hancerli'],bagdat:['hecinli','davulcu'],tebriz:['kalkanli','baltaci'],isfahan:['sifaci','davulcu'],semerkant:['kundakli','sifaci'],kasgar:['mizrakli','baltaci'],marti:['mizrakli','kundakli'],karyagdi:['baltaci','kalkanli'],kirkdirek:['kundakli','baltaci'],binfener:['hancerli','davulcu'],filkuyu:['hecinli','hancerli'],kumsaati:['hecinli','sifaci'],peribaca:['kalkanli','hancerli'],yediyel:['davulcu','mizrakli'],aydustu:['kundakli','sifaci'],suustu:['mizrakli','hancerli']};
Object.assign(TALIML,{mizrakli:['Mızrağı döndürdü. Meydanın yarısı boşaldı, öbür yarısı alkışladı.','Mızrakla bir elmayı ağacından indirdi. Ağaç razıydı.'],kalkanli:['“Vur,” dedi. Vurdular. “Hadi,” dedi. Yorulup oturdular.','Kalkanının arkasında biraz uyudu, kimse fark etmedi.'],baltaci:['Kütüğü bir vuruşta ikiye ayırdı. İki kütük oldu, sevindi.','Balta yere saplandı. Yer şikâyetçi değil.'],hancerli:['Göz açıp kapadın, düğmen yok. Geri verdi.','Aynı anda iki yerdeydi. Birinde daha çok.'],kundakli:['Kurması uzun sürdü. Attığında çavuş “hangi duvar?” dedi, duvar kalmamıştı.','Ok hedefe girdi, hedefin arkasındaki hedefe de.'],hecinli:['Hecin çöktü, kalktı, selam verdi. Adam da.','Deve kılıçtan önce tükürdü. Yeterli oldu.'],sifaci:['Çavuşun nasırına baktı. Çavuş ağladı, sevinçten.','Bir kaşık bir şey verdi. Tadı kötü, etkisi hemen.'],davulcu:['Üç vurdu. Bütün meydan aynı ayakla yürüdü.','Davul sustu ama ayaklar bir süre daha gitti.']});
/* askerin üstü başı ve elindeki */
const askO=a=>{const T=ASKT[a?.t||a]||ASKT.yaya;return{...ASK,...T.gy,e:T.e||(T.ok?'yay':'kil')}},askE=(a,d)=>{const T=ASKT[a?.t||a]||ASKT.yaya;return T.e||(T.ok?'yay':T.m?'kil':d||'miz')};
/* silahlar: elde() bilmediğini buraya sorar */
{const _e=elde;elde=function(hi,g,o,uz){const e=hi[0],kd=hi[1],Z=KAM.Z;
 if(o.e==='bal'){const d=nd(e,0,0,0,1.45);ek('sil',nd(d,0,-.2,0),.055,1.15,.055,0x5a3a22,5);ek('kutu',nd(d,0,.68,.14),.05,.3,.2,0x8a949c,7);ek('siv',nd(d,0,.83,.22,1.9),.045,.3,.42,0xd5dde0,7);ek('siv',nd(d,0,.83,.22,1.2),.045,.26,.42,0xd5dde0,7);ek('siv',nd(d,0,.82,-.02,-1.57),.05,.2,.09,0x8a949c,7)}
 else if(o.e==='han'){for(const h of[hi[0],hi[2]]){const d=nd(h,0,h===hi[2]?-.33:0,0,1.5);ek('kap',nd(d,0,-.08,0),.05,.14,.05,0x2a1a12);ek('kutu',nd(d,0,.05,0),.13,.03,.05,0x8a6a3a,7);ek('siv',nd(d,0,.06,0),.03,.4,.07,0xe6edf0,7)}}
 else if(o.e==='arb'){const d=nd(e,0,.04,.05,-kd+1.57);ek('kutu',nd(d,0,-.25,0),.08,.95,.09,0x6b4527,5);for(const q of[-1,1]){ek('kap',nd(d,0,.6,0,0,0,q*1.95),.05,.5,.05,0x3a2a20);ek('sil',nd(d,q*.46,.42,.02,0,0,q*1.05),.012,.5,.012,0xeeeeee)}ek('sil',nd(d,0,.1,.06),.03,.7,.03,0xe8d3a6);ek('siv',nd(d,0,.8,.06),.08,.14,.05,0xd5dde0,7)}
 else if(o.e==='tas'){ek('kutu',nd(g,-.34,.2,.16),.24,.28,.2,0x8a5a34,12);ek('kutu',nd(g,-.34,.3,.27),.14,.05,.02,0xd2203c);ek('kutu',nd(g,-.34,.255,.27),.05,.14,.02,0xd2203c);const d=nd(e,0,.02,.04,-kd);ek('sise',d,.13,.24,.13,0x3dbf7a,16)}
 else if(o.e==='dav'){const d=nd(g,0,.28,.52,1.25);ek('sil',d,.62,.34,.62,0xb8143a,5);ek('sil',nd(d,0,.33,0),.64,.05,.64,0xf0e4cc,12);ek('sil',nd(d,0,-.02,0),.64,.05,.64,ALTN,7);const q=nd(e,0,0,0,1.2);ek('sil',nd(q,0,-.05,0),.04,.4,.04,0x6b4527,5);ek('kure',nd(q,0,.37,0),.1,.1,.1,0xf0e4cc,12)}
 return _e(hi,g,o,uz)}}
