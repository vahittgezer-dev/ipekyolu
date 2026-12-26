/* ÇIKARILACAK (menu.js ATLD ile birlikte kapanır): şehir denemesi. Ana menüden girilir, 50. günde yarı kurulu bir şehirle başlar.
   SHD (veri.js) açıkken bütün kayıt ayrı bir anahtara gider, asıl oyuna dokunmaz. sessionStorage'da durur: uygulama kapanınca kendi oyunu açılır */
const sdVar=()=>!!yerel(SHK);
function sdAc(yeni){window.KYT=1;try{if(yeni)for(const e of['','-iz','-gl'])localStorage.removeItem(SHK+e);sessionStorage.setItem('ipek-dnm','1')}catch(e){}location.reload()}
function sdCik(){kaydet();window.KYT=1;try{sessionStorage.removeItem('ipek-dnm')}catch(e){}location.reload()}
function sdKur(){acGec();
 Object.assign(G,{gun:50,saat:10,altin:9000,erzak:60,sehir:null,gc1:1,gor:Object.keys(SEH).slice(0,8),mal:{}});Object.assign(G.ist,{sefer:24,kar:14000,klm:3});Object.assign(G.p,{sv:8,puan:5,guc:3,tic:4,lid:3,yol:2});
 G.hay=[lokum(),...Array.from({length:7},()=>hayv('deve'))];G.as=[1,2,3,4,5,6].map(i=>asker(i<4?'yaya':'okcu',2));
 for(const k of['bekir','selma'])Object.assign(ydG(k),{uy:1,h:55,tan:1,yan:1,s:'halep',yl:null});
 for(const[m,n]of[['kumas',6],['sabun',4],['baharat',4],['hali',6],['cam',4],['kagit',4],['lazurit',2]])malEkle(m,n,MAL[m].f);
 const h2=ham();h2.tas=220;h2.odun=220;
 const k=KAY.find(k=>k.id==='c1');let x=k.x+2,z=k.z+4;for(let i=0;i<24&&!gecer(x,z);i++){const a=i*.785,r=2+(i>>3)*1.5;x=k.x+cos(a)*r;z=k.z+sin(a)*r}
 const P2=[['kazik',0,0],['tezgah',0,-6],['kuyu',-5,3],['oda',-9,-4],['bahce',9.5,-2.5],['firin',5.5,4],['nalbant',10,6],['agil',-10,6],['ambar',7.5,-10],['i_cay',-3.5,-12.5]],n=[[0,18],[9,17],[16,11],[18.5,1],[16.5,-9],[10,-17],[0,-19.5],[-10,-17],[-16.5,-9],[-18.5,1],[-16,11],[-9,17]],
 p={id:'deneme',x,z,ad:'Yarınkale',k:null,izin:1,mulk:1,kg:20,kur:22,vergi:0,arz:arazi(x,z),parca:P2.map(q=>({t:q[0],x:q[1],z:q[2],r:0,s:-9})),ins:'saz',erzak:90,kasa:320,ziy:60,say:300,ac:['tezgah','ates','golge','kuyu','oda','agil','bahce','firin','nalbant','ambar','kule'],mal:null,ev:[],nuf:106,huz:64,kan:[],dv:2,st:{kumas:3,cay:4,sabun:1},vr:{kumas:6,cay:4},gar:[asker('okcu',2),asker('yaya',2)],sur:{n,hp:100,s:-99},kg2:['Kasaba','Şehir'],ur:{}};
 for(const q of P2)if(q[0]!=='kazik')p.k=sahip(x,z);G.yr=[p];for(let i=0;i<24;i++)evKur(p);p.ev.forEach((e,i)=>{e.g=24+i;delete e.cd});
 G.yl={a:6,en:9000,g:[1,3,10,17,20,22,30],yer:p.id,hd:{}};G.x=x;G.z=z;G.savas=null;benKur();grupDoldur();altinYaz();G.blk=0;G.bl={kart:1}}
/* basla() sonunda: menü yerine doğrudan şehre */
async function sdGir(yeni){kilit=0;if(yeni)sdKur();izBasla(yeni);if(G.sehir)return;haritaAc();await bekle(60);if(!yakinYer())return;await indir();kaydet();if(yeni)await kart('Şehir denemesi','50. gündesin, şehrin yarı kurulu. Paran, askerin, malın hazır.',[['Şehri gez']],[['<div class="sv8"><span>Çıkmak için: <b>Ayarlar, Ana menü</b></span></div>']])}
