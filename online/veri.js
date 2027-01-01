/* Oyun verisi ve kuralları (çizim yok) */
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),sec=a=>a?.length?a[ri(0,a.length-1)]:'',kc=t=>t.toLocaleLowerCase('tr');
const MAL={kumas:{ad:'Kumaş',f:14,c:0x2f6db5,e:'K'},ipek:{ad:'İpek',f:62,c:0xc64fa0,e:'K'},hali:{ad:'Halı',f:44,c:0xb02a37,e:'K'},
 baharat:{ad:'Baharat',f:26,c:0xd9742b,e:'B'},cay:{ad:'Çay',f:19,c:0x55702f,e:'B'},meyve:{ad:'Kuruyemiş',f:9,c:0x8a5a2c,e:'B'},
 cam:{ad:'Cam',f:31,c:0x57c1c9,e:'Z'},bakir:{ad:'Bakır',f:21,c:0xb8693a,e:'Z'},kagit:{ad:'Kâğıt',f:28,c:0xe9dfc0,e:'Z'},
 sabun:{ad:'Sabun',f:8,c:0x7d9a4a,e:'M'},lazurit:{ad:'Lazurit',f:95,c:0x2438a8,e:'M'},inci:{ad:'İnci',f:80,c:0xf3eee6,e:'M'}};
const SEH={halep:{ad:'Halep',x:HY.S.halep[0],z:HY.S.halep[1],u:{kumas:.62,sabun:.6,cam:.65},i:{ipek:1.9,kagit:1.8,baharat:1.4,lazurit:1.6,cay:1.8,hali:1.4}},
 bagdat:{ad:'Bağdat',x:HY.S.bagdat[0],z:HY.S.bagdat[1],u:{baharat:.6,inci:.65,kagit:.8},i:{hali:1.5,ipek:1.7,bakir:1.5,cam:1.45,kumas:1.5,cay:1.6,sabun:1.4}},
 tebriz:{ad:'Tebriz',x:HY.S.tebriz[0],z:HY.S.tebriz[1],u:{hali:.62,meyve:.6,bakir:.68},i:{baharat:1.55,kumas:1.6,inci:1.5,ipek:1.5,sabun:1.9,cam:1.4}},
 isfahan:{ad:'İsfahan',x:HY.S.isfahan[0],z:HY.S.isfahan[1],u:{bakir:.7,hali:.72,meyve:.75},i:{inci:1.6,kagit:1.6,lazurit:1.4,cay:1.5,sabun:2.1,kumas:1.7,baharat:1.35}},
 semerkant:{ad:'Semerkant',x:HY.S.semerkant[0],z:HY.S.semerkant[1],u:{kagit:.58,lazurit:.62,meyve:.7},i:{kumas:2,cam:1.9,inci:1.85,baharat:1.75,hali:1.6,sabun:2.4}},
 kasgar:{ad:'Kaşgar',x:HY.S.kasgar[0],z:HY.S.kasgar[1],u:{ipek:.55,cay:.55,lazurit:.85},i:{cam:2.3,hali:2,sabun:2.8,inci:2.1,bakir:1.9,baharat:1.9,kumas:2.1}}};
const EK2={halep:'e',bagdat:'a',tebriz:'e',isfahan:'a',semerkant:'a',kasgar:'a'},EKD={halep:'te',bagdat:'ta',tebriz:'de',isfahan:'da',semerkant:'ta',kasgar:'da'},yon=s=>SEH[s].ad+'’'+EK2[s];
const HAYV={deve:{ad:'Deve',f:120,k:8,h:0},katir:{ad:'Katır',f:70,k:4,h:.06},at:{ad:'At',f:105,k:2,h:.16}};
const ASKT={yaya:{ad:'Yaya',f:35,u:2,can:60,g:11,m:0},okcu:{ad:'Okçu',f:55,u:3,can:45,g:12,m:0,ok:1},atli:{ad:'Süvari',f:110,u:5,can:85,g:17,m:1}};
const ISIM=['Rüstem','Kasım','Behram','Tahir','Yakup','Selim','Davut','Harun','Cafer','İdris','Mahir','Sinan','Zeyd','Ömer','Bekir','Timur','Arslan','Turgut','Alp','Kutlu','Şahin','Ferhat','Nadir','Murat'],
 HISIM=['Karakız','Boncuk','Yelkovan','Rüzgâr','Sarıkız','Bulut','Tozlu','Ceylan','Kınalı','Duman','Şimşek','Badem','Pamuk','Zeytin'];
const NIT={guc:['Asker talimi','Askerlerin daha sert ve dayanıklı olur'],tic:['Ticaret','Tüccarlar daha çok taviz verir'],lid:['Liderlik','Daha çok asker taşırsın'],yol:['Yol bilgisi','Haritada hızlanır, uzağı görürsün']};
const KFT=[['Nar kaftan',0xb8143a,0xd9a53c,0],['Turkuaz kaftan',0x0e7f86,0xe7c24f,60],['Safran kaftan',0xd98a1f,0x7a1f2b,80],['Gece kaftanı',0x232a52,0xc9c4e0,120],['Zümrüt kaftan',0x1f6b46,0xf0e2b0,150],['Kar kaftan',0xeee6d6,0x9a2438,200],['Sırmalı bey kaftanı',0x1c4a9a,0x8a1030,900],['Samur kürklü kaftan',0x9a1032,0x2a1238,3200],['Güneş kaftanı',0x5a1a96,0xc01838,9000]],
 BAS=[['Beyaz sarık','s',0xf4f0e4,0],['Kızıl börk','t',0x9a2030,50],['Kara sarık','s',0x2a2630,60],['Çelik miğfer','m',0,140],['Sorguçlu sarık','s',0xf4f0e4,450],['Yakutlu kavuk','s',0xf6ecd0,1600],['Cihan tacı','s',0xf2b632,5200]],ATR=[['Doru at',0x6b3d22,0],['Yağız at',0x231a18,120],['Kır at',0xcfc6b8,180],['Al at',0x9a4a26,150],['Gümüş koşumlu kır at',0xd8d0c4,1100],['Altın zırhlı yağız at',0x2a201c,3600],['Güneş küheylanı',0xe6c06a,10000]],
 ORT=[['Nar örtü',0xb8143a,0],['Turkuaz örtü',0x0e7f86,50],['Mor örtü',0x6b2f86,50],['Altın örtü',0xc9912a,90],['Sırma saçaklı örtü',0x1c4a9a,500],['İpek tahtırevan',0x9a1032,2000],['Sultan alayı',0x5a1a96,6500]],KLC=[['Eski kılıç',0x8a7a6c,0],['Çelik pala',0xb8c4cc,120],['Gümüş kabzalı kılıç',0xe4ecf0,600],['Yakut kabzalı kılıç',0xe0143a,2200],['Gök kılıcı',0x6ff0ff,7500]],
 /* her parçanın basamağı: 0 sade, 1 güzel, 2 usta işi, 3 bey işi, 4 efsane */
 LVG={kaftan:[0,1,1,1,1,1,2,3,4],bas:[0,1,1,1,2,3,4],at:[0,1,1,1,2,3,4],ortu:[0,1,1,1,2,3,4],kilic:[0,1,2,3,4]},gyL=k=>LVG[k][PRV[k]??G.gy[k]??0]||0,
 GIY={kaftan:['Kaftan',KFT],bas:['Başlık',BAS],at:['At',ATR],ortu:['Deve örtüsü',ORT],kilic:['Kılıç',KLC]};
/* harita üstündeki yerler */
const YERL=[{id:'harabe',ad:'Yarım Tapınak',x:-76,z:14,t:'harabe'},{id:'vaha',ad:'Unutulan Göz',x:-66,z:-20,t:'vaha'},{id:'koy1',ad:'Aynı Adlılar köyü',x:-46,z:-18,t:'koy'},{id:'oba1',ad:'Yeleler obası',x:-2,z:-21,t:'oba'},{id:'turbe',ad:'Süpürge Dergâhı',x:-34,z:23,t:'dergah'},{id:'koy2',ad:'Ters Kapı köyü',x:16,z:-24,t:'koy'},{id:'vaha2',ad:'Üç Yudum',x:46,z:6,t:'vaha'},{id:'harabe2',ad:'Basamaklar',x:24,z:32,t:'harabe'},{id:'oba2',ad:'Sessiz Nal obası',x:62,z:9,t:'oba'},{id:'harabe3',ad:'Fazla Parmaklı Duvar',x:80,z:-20,t:'harabe'}];
let G;

const AYAD=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'],/* gerçek takvim, Türkiye saati. G.gn0: oyuncunun 0. günü (saat.js) */trGun=g=>new Date(((G?.gn0??Math.floor((Date.now()+108e5)/864e5)-(G?.gun||0))+g)*864e5),tarih=g=>{const d=trGun(g);return d.getUTCDate()+' '+AYAD[d.getUTCMonth()]},tarihK=g=>{const d=trGun(g);return d.getUTCDate()+' '+AYAD[d.getUTCMonth()].slice(0,3)},yilG=g=>trGun(g).getUTCFullYear();
/* oyuncu adı: her adın kaydı ayrı anahtarda. Şimdilik yalnız bu cihazda; ileride hesap bağlanınca aynı ad sunucuya taşınır. Eski adsız kayıt ilk alınan ada geçer (menu.js adAl) */
const KEY0='kivrilan-yol-1',adKey=a=>a?KEY0+':'+a.toLocaleLowerCase('tr'):KEY0,yerel=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
let KAD=yerel('ipek-ad')||'',KEY=adKey(KAD),KADL=[];try{KADL=JSON.parse(yerel('ipek-adlar')||'[]').filter(a=>typeof a==='string'&&adUy(a)===a)}catch(e){}if(adUy(KAD)!==KAD)KAD='',KEY=KEY0;if(KAD&&!KADL.includes(KAD))KADL.push(KAD);
/* geçerliyse temiz hali, değilse boş */
function adUy(a){a=String(a).normalize('NFC').trim().replace(/\s+/g,' ');return a.length>=3&&a.length<=(a.toLocaleLowerCase('tr')==='son kervansaray'?15:14)&&/^[\p{L}\p{N} _.]+$/u.test(a)&&/\p{L}/u.test(a)?a:''}
/* şehir denemesi: ayrı kayıt (sehirdene.js) */const SHK=KEY0+':~sehir';let SHD=0;try{SHD=+sessionStorage.getItem('ipek-dnm')||0}catch(e){}if(SHD)KEY=SHK;
const kaydet=()=>{if(GR||window.KYT||window.SLD9)return;try{localStorage.setItem(KEY,JSON.stringify(G))}catch(e){}};
const hayv=(t,ort=0)=>({t,huy:sec(HUYH),ad:sec(HISIM),can:100,yor:0}),asker=(t,sv=1)=>({t,huy:sec(HUYA),ad:sec(ISIM),sv,xp:0,can:ASKT[t].can+(sv-1)*10});
const amax=a=>ASKT[a.t].can+(a.sv-1)*10+(a.sil?.c||0),pmax=()=>90+G.p.guc*14+G.p.sv*4+Math.round(14*kes('dokumakusak'));
function yeniOyun(){G={...BI(),altin:240,gun:1,saat:9,erzak:16,p:{xp:0,sv:1,puan:2,guc:0,tic:0,lid:0,yol:0,can:94},sehir:'halep',x:-84,z:-9.6,hay:[hayv('deve')],as:[asker('yaya')],mal:{},gy:{kaftan:0,bas:0,at:0,ortu:0,kilic:0,has:['kaftan0','bas0','at0','ortu0','kilic0']},def:{},gorev:[],dal:{},stk:{},yer:{},grup:[],gor:['halep'],tan:{},ist:{sefer:0,kar:0,yen:0},kus:{},soy:{},ders:0};
 for(const s in SEH){G.stk[s]={};for(const m in MAL){G.dal[s+m]=.88+Math.random()*.24;G.stk[s][m]=stokMax(s,m)}}grupDoldur();while(G.iz.length<7)izEkle()}
/* 36 mal var: her birinden az bulunur ki büyük kervan tek şehirde dolup taşmasın */
const stokMax=(s,m)=>MAL[m].e==='H'?MAL[m].f>30&&m!=='sucel'?ri(3,5):ri(12,20):SEH[s].u[m]?ESKM.includes(m)?ri(20,28):ri(10,16):SEH[s].i[m]?ri(1,3):ri(3,6);/* 3101N: kullanıcı stoğu az buldu, iki katına çıktı */
const carpan=(s,m)=>SEH[s].u[m]||SEH[s].i[m]||1.05,fair=(s,m)=>{const b=MAL[m].z?MAL[m].h:m;return MAL[m].f*(MAL[m].z?lp(1,carpan(s,b),.7):carpan(s,b))*(G.dal[s+b]||1)*gunF(s,b)*imzC(s,m)*pazF(s,b)*(typeof mvF==='function'?mvF(b):1)*frFiy(s,b)*(typeof uzF==='function'?uzF(s,b):1)*(typeof knkF==='function'?knkF(s,b):1)*(MAL[m].kl?kpIst(s,m):1)};
const malEkle=(m,n,f,q=1)=>{const x=G.mal[m]??={n:0,f:0,q:1};x.dg=((x.dg??G.gun)*x.n+G.gun*n)/(x.n+n);x.f=(x.f*x.n+f*n)/(x.n+n);x.q=((x.q||1)*x.n+q*n)/(x.n+n);x.n+=n};
const yukN=()=>Math.ceil(Object.entries(G.mal).reduce((a,[m,x])=>a+x.n*yer9(m),0)),yukPay=()=>typeof ytK==='function'&&ytK()?0:4,/* hayvanlara fazladan yüklenebilen */yukM=()=>Math.max(0,(yukPay()?G.hay.reduce((a,x)=>a+HAYV[x.t].k+(x.ek||0),0)+Math.round(4*kes('dokumaheybe')):8)-(G.cuv?.n||0)-(G.ts?(G.ts.tas||0)+(G.ts.odun||0)+(G.ts.erz||0):0)),asMax=()=>4+G.p.lid*2,ulufe=()=>Math.round(((asYolda()?G.as:[]).reduce((a,x)=>a+ASKT[x.t].u,0)+ydMaas())*(G.p.lid>=3?.75:1)),/* yem: yolda bir günlük yemek, gün uzadıkça artar. yemD: dururken */ yemD=()=>(.5+(G.as.length+ydYan().length)*.22+G.hay.length*.12)*(G.p.yol>=3?.8:1)*(1-.15*kes('camsurahi')),yem=()=>yemD()*GUNS/13.5;
let hizH=()=>{const at=G.hay.reduce((a,x)=>a+(HAYV[x.t].hz||0),0),yor=G.hay.reduce((a,x)=>a+x.yor,0)/(G.hay.length||1);return 1.65*(1+G.p.yol*.05+kl(at,-.2,.34))*(yukN()>yukM()?.55:1)*(1-yor/100*.3)*(G.erzak<=0?.75:1)*(1-Math.min(.2,G.as.length*.008))*(G.bf?.hiz>olG()?1.14:1)};
const xpG=()=>60+G.p.sv*55;
function xpKat(n){n=Math.round(n);if(n<=0)return;G.p.xp+=n;let s=0;while(G.p.xp>=xpG()){G.p.xp-=xpG();G.p.sv++;G.p.puan++;s=1}if(s){G.p.can=pmax();svAtla()}}
const gordum=(s,m,k,f)=>{if(MAL[m].z)return;((G.def[s]??={})[m]??={})[k]=Math.round(f);G.def[s][m].g=G.def[s][m]['g'+k]=G.gun};

/* Oyunun kendi takvimi yok (3014L). Üç ayrı şey var:
   pzTik: her yarım gerçek saatte bir, çarşı ve dünya işler. gunDon: gerçek gün dönünce. gunGec(dinlen): yolda yürüdükçe ya da dinlenince, erzak ve yorgunluk.
   olG(): art arda gelmesin diye sayılan sayaç, yol ve yarım saatlerle artar */
const olG=()=>Math.floor((G.tk??G.gun)+(G.yz||0)),TKM=18e5;
function pzTik(){for(const s in SEH)for(const m in MAL){const k=s+m;G.dal[k]=kl(G.dal[k]+(1-G.dal[k])*.16+(Math.random()-.5)*.12,.55,1.5);const x9=stokMax(s,m);if(G.stk[s][m]<x9&&Math.random()<.6)G.stk[s][m]+=Math.max(1,Math.round(x9/8))}
 G.kus={};grupDoldur();ulkeGun();if(G.tk%6===0)dkGun()}
function gunDon(){for(const q of G.gorev)if(!q.bit&&G.gun>q.son){q.bit=2;san('soz',-6);pop('Görev süresi doldu, sözün zedelendi','#ff9aa8')}G.gorev=G.gorev.filter(q=>!q.bit);frGun()}
/* maaş ve hayvan bakımı: oyun açıkken yarım saatte bir */
function masrafOde(){const a9=G.altin,bk=bakim();G.altin=Math.max(0,G.altin-bk);if(!bk||G.altin)G.bkY=0;else if(!G.bkY){G.bkY=1;pop('Sürünün bakım parası çıkmadı, hayvanlar surat asıyor','#ff9aa8')}if(bk&&!G.altin)for(const h of G.hay)h.yor=Math.min(95,h.yor+6);const u=ulufe();if(G.altin>=u)G.altin-=u;else{G.altin=0;if(G.as.length){const a=G.as.pop();pop(a.ad+' ulufesini alamayınca ayrıldı','#ff9aa8')}}
 gid9('yol',a9-G.altin);return a9-G.altin}
/* tek başına atla yolda: askeri ve yükü olmayan, kervanının içinde olmayan oyuncu. Köyde hep bir yük katırı kalır, o boşken peşinden gelmez (3101R) */
const acKis=()=>tekYol()?'Karnın aç, yavaşladın. Şehirde erzak al':'Herkes aç: yavaşladınız, canlar azalıyor. Erzak alın',tekYol=()=>!!G?.kyn&&!SHD&&!kynIc()&&!G.as.length&&!ydYan().length&&!yukN(),hayGr=()=>tekYol()?[ahBen()].filter(Boolean):G.hay,
 acYaz=()=>tekYol()?'Erzağın bitti, karnın aç. Dörtte bir yavaş gidiyorsun. Şehirde handan ya da fırından erzak al':`Erzak bitti, herkes aç. Dörtte bir yavaş gidiyorsunuz, ${G.as.length?'hayvanların ve askerlerin':'hayvanların'} canı azalıyor. Şehirde handan ya da fırından erzak al`;
function gunGec(dinlen){const tk=tekYol();G.erzak=Math.max(0,G.erzak-(mod==='harita'&&!dinlen?yem():yemD()));for(const h of G.hay){if(G.erzak<=0){if(!tk)h.can-=9}else h.can=Math.min(100,h.can+(dinlen?25:2));h.yor=kl(h.yor+(dinlen?-60:(HAYV[h.t].h?7:5)*(G.p.yol>=10?.5:1))*(yukN()>yukM()?1.6:1),0,100);if(h.yor>=100)h.can-=8}
 G.hay=G.hay.filter(h=>{if(h.can>0||h.yo||G.hay.length===1){h.can=Math.max(5,h.can);return true}pop(h.ad+' yolda kaldı','#ff9aa8');return false});
 for(const a of G.as)a.can=Math.min(amax(a),a.can+(dinlen?40:6)-(G.erzak<=0?8:0));G.as=G.as.filter(a=>a.can>0);G.p.can=Math.min(pmax(),G.p.can+(dinlen?60:7));
 if(mod==='harita'){grupDoldur();masrafOde()}if(G.erzak<=0)pop(acKis(),'#ff9aa8');kaydet()}
/* dolaşan gruplar */
function grupEkle(t){t??=sec(['eskiya','eskiya','eskiya','eskiya','tuccar','tuccar','devriye','yolcu']);let x,z,n=0;do{x=Math.round(kl((G?.x??SEH.halep.x)+rr(-95,95),4-DYX,DYX-4));z=Math.round(kl((G?.z??SEH.halep.z)+rr(-36,36),4-DYZ,DYZ-4));n++}while(n<60&&(!gecer(x,z)||Math.hypot(x-(G?.x??SEH.halep.x),z-(G?.z??SEH.halep.z))<24||Object.values(SEH).some(s=>Math.hypot(s.x-x,s.z-z)<8)));
 const b=Math.min(1,G.p?olG()/45:0),nn=t==='eskiya'?ri(2,3+Math.round(b*9)):t==='devriye'?ri(6,12):t==='tuccar'?ri(3,7):1;G.grup.push({id:Math.random(),c:ri(0,CETE.length-1),t,x,z,n:nn,hx:x,hz:z,r:0})}
const GRP={eskiya:{ad:'Eşkıya',c:'#ff8a96'},tuccar:{ad:'Tüccar kervanı',c:'#ffe29a'},devriye:{ad:'Devriye',c:'#9fe0ff'},yolcu:{ad:'Garip yolcu',c:'#d8b8ff'},ordu:{ad:'Ordu',c:'#ffffff'},goc:{ad:'Göç',c:'#e0d0b0'},tacir:{ad:'Tüccar',c:'#fff'},usta:{ad:'Kırk çan',c:'#ffd35a'}};
/* ---------- yol bulma ---------- */
const HU=2,HW=208,HH=126,HX=208,HZ=126,IX=(x,z)=>[Math.round((x+HX)/HU),Math.round((z+HZ)/HU)];let IZG=null;
const gecer=(x,z)=>{if(abs(x)>DYX||abs(z)>DYZ)return false;if(HY.kopUs(x,z))return true;const y=hr(x,z);return y>-.15&&y<3.1};
function izgara(){IZG=new Float32Array(HW*HH);for(let j=0;j<HH;j++)for(let i=0;i<HW;i++){const x=i*HU-HX,z=j*HU-HZ,y=hr(x,z);IZG[j*HW+i]=gecer(x,z)?1+Math.max(0,y-1)*1.6:0}}
function yolBul(x0,z0,x1,z1,bd){if(!IZG)izgara();let[a,b]=IX(x0,z0),[c,d]=IX(x1,z1);const yak=(i,j)=>{for(let r=0;r<9;r++)for(let q=-r;q<=r;q++)for(let w=-r;w<=r;w++){const I2=i+q,J=j+w;if(I2>=0&&J>=0&&I2<HW&&J<HH&&IZG[J*HW+I2])return J*HW+I2}return-1};
 const s=yak(a,b),e=yak(c,d);if(s<0||e<0)return null;c=e%HW;d=e/HW|0;const g=new Float32Array(HW*HH).fill(1e9),on=new Int32Array(HW*HH).fill(-1),kap=new Uint8Array(HW*HH),y=[[0,s]];g[s]=0;
 const it=q=>{y.push(q);let i=y.length-1;while(i){const p=(i-1)>>1;if(y[p][0]<=y[i][0])break;[y[p],y[i]]=[y[i],y[p]];i=p}},al=()=>{const t=y[0],l=y.pop();if(y.length){y[0]=l;let i=0;for(;;){let k=i*2+1;if(k>=y.length)break;if(k+1<y.length&&y[k+1][0]<y[k][0])k++;if(y[k][0]>=y[i][0])break;[y[k],y[i]]=[y[i],y[k]];i=k}}return t};
 while(y.length){const u=al()[1];if(u===e)break;if(kap[u])continue;kap[u]=1;const i=u%HW,j=u/HW|0;for(let q=-1;q<2;q++)for(let w=-1;w<2;w++){if(!q&&!w)continue;const n=i+q,m=j+w;if(n<0||m<0||n>=HW||m>=HH)continue;const v=m*HW+n,c2=IZG[v];if(!c2||kap[v])continue;const f=g[u]+Math.hypot(q,w)*c2*(bd?bd(n,m):1);if(f<g[v]){g[v]=f;on[v]=u;it([f+Math.hypot(n-c,m-d)*(bd?.58:1),v])}}}
 if(on[e]<0&&e!==s)return null;const p=[];for(let u=e;u>=0;u=on[u])p.push([(u%HW)*HU-HX,(u/HW|0)*HU-HZ]);p.reverse();p[0]=[x0,z0];if(e===yak(...IX(x1,z1))&&gecer(x1,z1))p[p.length-1]=[x1,z1];
 for(let k=0;k<3;k++)for(let i=1;i<p.length-1;i++){const x=(p[i-1][0]+p[i][0]*2+p[i+1][0])/4,z=(p[i-1][1]+p[i][1]*2+p[i+1][1])/4;if(gecer(x,z))p[i]=[x,z]}return p}
const yolUz=p=>{let t=0;for(let i=1;i<p.length;i++)t+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return t};
const GUNS=24; // haritada bir gün kaç saniye
/* ---------- görevler ---------- */
/* gerçek gün: kısa iş yarına, uzunu öbür güne */
const gorevSon=n=>G.gun+(n>9?2:1);
/* mal getirme: malın çıktığı en yakın şehre gidip dönmeye iki gün pay */
const malSon=()=>G.gun+2;
function gorevUret(s){const d=Object.keys(SEH).filter(x=>x!==s&&Math.hypot(SEH[x].x-SEH[s].x,SEH[x].z-SEH[s].z)<168),t=sec(['mektup','mal','eskiya']),h2=sec(d),uz=Math.hypot(SEH[h2].x-SEH[s].x,SEH[h2].z-SEH[s].z),son=gorevSon(Math.ceil(uz/18)+4);
 if(t==='mektup')return{t,h:h2,od:Math.round(40+uz*1.5),son,m:sec(GMEK)(yon(h2))};
 if(t==='mal'){const m=sec(Object.keys(SEH[s].i)),n=ri(4,7);return{t,h:s,mal:m,n,od:Math.round(fair(s,m)*n*1.55),son:malSon(s,m),m:sec(GMAL)(SEH[s].ad,yu(n,m),kc(MAL[m].ad))}}
 return{t,h:s,n:2,yap:0,od:150,son:gorevSon(12),m:sec(GESK)}}

/* yarım saatlik adım sayısından gerçek süre: "2 saat", "yarım saat" */
const tkS=n=>{const d=Math.max(1,n*30);return d<55?`${Math.round(d/5)*5||5} dakika`:d<2880?`${String(Math.round(d/30)/2).replace('.5',' buçuk')} saat`:`${Math.round(d/1440)} gün`};
/* yolda geçen gerçek süre. b 1 kısa (dk), 2 "3 dakikalık" */
const yolSr=(g,b=0)=>{const s=g*GUNS,k=s<55,n=k?Math.max(5,Math.ceil(s/5)*5):Math.round(s/60);return n+(b===1?k?' sn':' dk':k?' saniye':' dakika')+(b===2?k?'lik':'lık':'')};
/* bir süre dinlenince: hayvanlar, askerler ve sen toparlanır */
function dinlen8(){iyi(99);for(const h of G.hay){h.yor=Math.max(0,h.yor-60);h.can=Math.min(100,h.can+25)}for(const a of G.as)a.can=Math.min(amax(a),a.can+40)}
