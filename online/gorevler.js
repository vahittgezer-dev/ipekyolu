/* Günün görevleri havuzu (3013I). Her gün üç görev: S savaş, T ticaret ya da zanaat, K köy, şehir ya da yol. Yalnız yapılabilecek olan çıkar (va).
   G.grv={g:gün,l:[görevler],b:{görev:1},n:toplam,o:altın,d:{görev:ilerleme},e:[önceki günlerin görevleri],bn:üçü de bitti}
   GRVS kaydı: ad, n (ne yapacaksın), tp, r (gucres resmi) ya da ik/ml (simge ya da mal resmi), va() çıkabilir mi, kur() ilk hâl, il(d) ilerleme yazısı, ver: elden verilen iş */
const grSe=()=>Object.keys(SEH).filter(s=>G.gor.includes(s)),grTur=m=>MAL[m]?.z==='camis'?'C':MAL[m]?.z?MAL[m].e:'',
 grEl=(t,q)=>[...new Set([...Object.keys(G.mal),...Object.keys(G.kyn?.dep||{})])].filter(m=>grTur(m)===t&&(MAL[m].q||0)>=q&&kynN(m)>=1),
 GRTA={Z:['kılıç ya da bıçak','demircide'],M:['taş iş','taşçıda'],C:['cam iş','cam ocağında'],K:['kumaş ya da kilim','dokumacıda']},
 /* 0 yeni köy, 1 büyümüş köy ve ordu */grGuc=()=>{const p=kynP();return p?kl(.6*(p.nuf-8)/64+.4*((G.ord?.l.length||0)-1)/40):0},grKat=()=>1+3*grGuc(),
 grAlt=k=>Math.round((G.grv?.o||100)*(k==='kov'?.4:GRVS[k]?.tp==='S'||k==='hyd'?1.1:1)/10)*10,
 grAc=k=>grG().l.includes(k)&&!G.grv.b[k],grDt=k=>(G.grv.d??={})[k]??={};
const grAsk=t=>asHzr().filter(a=>!t||a.t===t).length;
for(const k of['kop','krv','pst','bas','sui','hiz'])GRVS[k].tp='S';
Object.assign(GRVS,{
 tep:{tp:'S',r:13,ad:'Tepeyi bırakma',n:'Soldaki tepeye çık, toplam iki dakika elinde tut. Hepsini dağıtırsan da olur.'},
 okz:{tp:'S',r:12,ad:'Okçusuz gün',n:'Okçuların bugün dinleniyor. Kalan askerinle kazan.',va:()=>grAsk('okcu')>0&&grAsk()>grAsk('okcu')},
 tam:{tp:'S',r:14,ad:'Herkes eve dönsün',n:'Beş askerinle çık, hiçbiri yere düşmeden savaşı kazan.',va:()=>grAsk()>1},
 esr:{tp:'S',r:15,ad:'Esir tüccar',n:'Haydutlar bir tüccarı kaçırdı, yanlarında bağlı duruyor. Hepsini dağıt, adam evine dönsün.'},
 tek:{tp:'S',r:10,ad:'Tek başına',n:'Askersiz çık, bir reisle iki adamını yen.'},
 kar:{tp:'T',ik:'pul9',ad:'Kârlı gün',n:'Mal satıp kâr et. Kervanının kârı da sayılır.',kur:()=>({h:Math.round(150*grKat()/10)*10,v:0}),il:d=>`${Math.min(d.h,Math.floor(d.v))}/${d.h} altın kâr`},
 pzr:{tp:'T',ik:'tks',ad:'Sıkı pazarlık',n:'Bir malı pazarlık edip ilk istenenden epey ucuza al.'},
 ist:{tp:'T',ml:d=>d.m,ad:d=>`${d.s&&SEH[d.s]?SEH[d.s].ad:'Şehir'} mal bekliyor`,n:d=>`${kynE(SEH[d.s].ad,1)} iki yük ${kc(MAL[d.m].ad)} sat. Kervanınla da yollayabilirsin.`,kur(){const E=grSe().filter(s=>!SEH[s].k),s=sec(E.length?E:[G.kyn.s]),L=Object.keys(SEH[s].i).filter(m=>MAL[m]&&!MAL[m].z&&!MAL[m].kl&&MAL[m].f<70),y=L.filter(m=>kynN(m)>=1||grSe().some(q=>q!==s&&SEH[q].u[m]));return{s,m:sec(y.length?y:L),v:0}},il:d=>`${Math.min(2,Math.floor(d.v))}/2 yük`,va:()=>grSe().length>0},
 por:{tp:'T',ml:'porselen',ad:'Kırmadan getir',n:'Bir yük porseleni kırılmadan şehre getir, sat. Keçeye sararsan yolda kırılmaz.',va:()=>kynN('porselen')>=1||grSe().some(s=>SEH[s].u.porselen)},
 bal:{tp:'T',ml:'balik',ad:'Balık bozulmadan',n:'Deredeki ağdan balık çek, bozulmadan şehirde sat.',va:()=>G.i10===undefined||G.i10>=9||G.i10===0},
 yes:{tp:'T',ml:'yesim',ad:'Gerçek mi, cam mı?',n:'Yeşim satan tüccarda taşı ışığa tut, gerçek mi sahte mi doğru bil.',va:()=>grSe().some(s=>SEH[s].u.yesim)},
 kvn:{tp:'T',ik:'kervan',ad:'Kervan yola çıksın',n:'Köyünden bir kervan gönder.',va:()=>kynGiden().length>0},
 uc3:{tp:'T',ik:'heybe',ad:'Üç çeşit mal',n:'Bugün üç farklı mal sat.',kur:()=>({l:[]}),il:d=>`${Math.min(3,d.l.length)}/3 çeşit`},
 sip:{tp:'T',ik:'kese8',ad:'Günün siparişi',n:d=>`Bir müşteri ${GRTA[d.t][0]} istiyor. ${buyuk(GRTA[d.t][1])} yap, buradan ver. Malın parasını da öder.`,kur:()=>({t:sec(['Z','M','C','K'])}),ver:d=>[d.t,45],va:()=>grSe().length>0},
 ust:{tp:'T',ik:'mal',ad:'Usta işi',n:'Atölyede kalitesi en az %75 olan bir eşya yap.',va:()=>grSe().length>0},
 slm:{tp:'T',ik:'kil9',ad:'Askere silah',n:'Köydeki silahlıkta askerlerine bir parti silah yap.',kur:()=>({v:grSil()}),va:()=>(G.ord?.l.length||0)>1},
 ynm:{tp:'T',ik:'cay8',ad:'Yakmadan bitir',n:'Atölyede hiç malzeme yakmadan bir eşya yap.',va:()=>grSe().length>0},
 gel:{tp:'T',ml:'hali',ad:'Gelinin kilimi',n:'Köyde düğün var. Dokumacıda güzel bir kumaş ya da kilim doku (en az %60), buradan geline ver.',ver:()=>['K',60],va:()=>grSe().length>0},
 brd:{tp:'T',ml:'cam',ad:'Çaycının bardakları',n:'Çaycının bardakları kırıldı. Cam ocağında bir cam iş yap, buradan ona ver.',ver:()=>['C',45],va:()=>grSe().length>0},
 dik:{tp:'K',ik:'koyev',ad:'Bir şey dik',n:'Köyünde yeni bir yapı kur ya da birini büyüt.',kur:()=>({v:khSaha(kynP()).length})},
 kom:{tp:'K',ml:d=>d.m,ad:d=>`${KYA[d.i].ad} bir şey istiyor`,n:d=>`Köyde yanına git, bir yük ${kc(MAL[d.m].ad)} ver.`,kur(){const a=sec(G.kyn.al.filter(a=>KYA[a.i]&&!a.y0)),L=['tuz','sabun','mum','hurma','comlek','bal','kece','pamuk'].filter(m=>MAL[m]);const v=L.filter(m=>kynN(m)>=1||SEH[G.kyn.s].u[m]);return{i:a.i,m:sec(v.length?v:L)}},il:d=>kynN(d.m)>=1?'Mal sende var':'Sende yok',va:()=>G.kyn.al.some(a=>KYA[a.i]&&!a.y0)},
 sur:{tp:'K',ik:'kalkan',ad:'Suru yokla',n:'Surun hasarlı. Köy ekranından onar.',va:()=>{const s=akSur(kynP());return s&&s.hp<95}},
 mis:{tp:'K',ik:'kim8',ad:'Misafirin var',n:'Konağına git, bekleyen misafiri ağırla.',va:()=>{const m=G.kyn.ki&&kiMis();return m&&!m.bt}},
 kyn:{tp:'K',ik:'hayvan',ad:'Kaçan koyun',n:d=>d.f?'Koyun peşinde. Meydana, kuyunun yanına getir.':'Çobanın bir koyunu eksik. Köyün dışında bul, meydana getir.',kur:grKoyun,il:d=>d.f?'Peşinden geliyor':buyuk(ksfYon(d.x,d.z))},
 blk:{tp:'K',ik:'blk9',ad:'Bileğine güvenen gelsin',n:'Handa birinin yanına otur, bilek güreşinde yen.',va:()=>grSe().length>0},
 grs:{tp:'K',ik:'guc',ad:'Pehlivan',n:'Şehirdeki güreş meydanında bir güreş kazan.',va:()=>grSe().length>0},
 yuz:{tp:'K',ik:'dil',ad:'Yeni bir yüz',n:'Şehrin sokağında hiç konuşmadığın biriyle tanış.',va:()=>grSe().length>0},
 mek:{tp:'K',ml:'kagit',ad:'Mektup var',n:d=>`${d.a}, ${kynE(SEH[d.s].ad,1)} oturan ${d.b} için mektup bıraktı. Oraya varınca ver.`,kur(){const s=sec(kynSehL('ev').concat(grSe().includes(G.kyn.s)?[G.kyn.s]:[]).filter(s=>!SEH[s].k).slice(0,3));return{s,a:sec(['Hasan Dede','Döne Nine','Çömlekçinin hanımı','Bekçi Rüstem']),b:sec(['kardeşi','eski komşusu','halası','askerlik arkadaşı']),k:ri(0,GRMK.length-1)}},va:()=>grSe().length>0},
 uzk:{tp:'K',ik:'yol',ad:'Yeni bir yer gör',n:'Haritada hiç uğramadığın bir köye, hana ya da obaya git.',va:()=>YERL.some(q=>YVT[q.t]&&!(G.yvg||[]).includes(q.id))},
 yok:{tp:'K',ik:'ekm9',ad:'Yolda kalan yolcu',n:'Haritada yola çık. Yolda kalmış birini görürsen beş erzak ver.'},
 cay:{tp:'K',ml:'cay',ad:'Çay molası',n:'Şehirdeki çay ocağında çay iç, konuşulanı dinle.',va:()=>grSe().length>0}});
const GRMK=['“Tavuk öldü. Horoz iyi. Sen nasılsın?” yazıyormuş. Okudu, gözleri doldu. En çok horoza sevindi.','İçinden boş kâğıt çıktı. “Demek ki anlatacak bir şey yok, ortalık iyi,” dedi, rahatladı.','“Borcunu unutmadım” yazıyormuş. Borçlu olan kendisiymiş. Mektubu katladı, cebine koydu, konuyu değiştirdi.','“Bu mektup eline geçerse haber ver, geçmezse de ver” yazıyormuş. Çok güldü, cevabı düşünmeye başladı.'];
const grSil=()=>Object.values(G.slh?.l||{}).reduce((a,l)=>a+l.length,0),grAd=k=>{const a=GRVS[k].ad;return typeof a==='function'?a(grDt(k)):a},grN=k=>{const a=GRVS[k].n;return typeof a==='function'?a(grDt(k)):a};
/* ---------- günün üçü ---------- */
function grGun3(v){const u=(v?.e||[]).concat(v?.l||[]).slice(-9),O={g:grGun(),l:[],b:{},d:{},n:v?.n||0,e:u,o:Math.round((100+400*grGuc())/10)*10};G.grv=O;if(!G.kyn||SHD||!kynP()){O.l=['kop','bas','hiz'];return O}
 const uy=k=>{try{return!GRVS[k].va||!!GRVS[k].va()}catch(e){return false}};for(const t of['S','T','K']){const L=Object.keys(GRVS).filter(k=>GRVS[k].tp===t&&uy(k)),y=L.filter(k=>!u.includes(k)).sort(()=>Math.random()-.5).concat(L.sort((a,b)=>u.lastIndexOf(a)-u.lastIndexOf(b)));for(const k of new Set(y)){try{O.d[k]=GRVS[k].kur?GRVS[k].kur():{};O.l.push(k);break}catch(e){delete O.d[k]}}}return O}
/* görev bitti: altın hemen, sandık ilk boş anda (comlek.js) */
function grTm(k){if(!G?.kyn||SHD||MEYHZ||!grAc(k))return 0;const o=G.grv,a=grAlt(k);o.b[k]=1;o.n++;kazan(a);ses('zafer');haber(`Görev bitti: ${grAd(k)}. +${a} altın`,'#9df0ab');cmKoy('gorev');if(o.l.every(q=>o.b[q])&&!o.bn){o.bn=1;cmKoy(sdGun());haber(`Üç görev de bitti, ${SDT[sdGun()].ad} senin`,'#ffd35a')}kaydet();if(GRSC===k)GRSC=null;return a}
/* ---------- işler nereden duyulur ---------- */
{const _s=sat9;sat9=function(m,n,f,x,s){const r=_s(m,n,f,x);if(!G?.kyn||SHD)return r;s??=G.sehir;if(grAc('kar')){const d=grDt('kar');d.v+=Math.max(-d.v,n*(f-(x||0)));if(d.v>=d.h)grTm('kar')}
 if(grAc('uc3')){const d=grDt('uc3'),t=MAL[m]?.z?'z'+MAL[m].e:m;if(!d.l.includes(t))d.l.push(t);if(d.l.length>2)grTm('uc3')}if(grAc('ist')){const d=grDt('ist');if(d.s===s&&d.m===m&&(d.v+=n)>=1.99)grTm('ist')}if(m==='porselen'&&n>=.99)grTm('por');if(m==='balik')grTm('bal');return r}}
{const _b=pzBit;pzBit=function(f){const z=PZ,k=f&&z?.al&&z.ac0&&f<=z.ac0*.85;const r=_b(f);if(k)grTm('pzr');return r}}
{const _c=kynCikar;kynCikar=function(k,to,yo){const e=k.yer==='ev'&&to!=='ev';const r=_c(k,to,yo);if(e)grTm('kvn');return r}}
{const _h=hiBilek;hiBilek=async function(p){const w=await _h(p);if(w)grTm('blk');return w}}
{const _g=gmGures;gmGures=async function(...a){const w=await _g(...a);if(w)grTm('grs');return w}}
{const _k=skKonus;skKonus=async function(w){const y=G.sehir&&!skL(G.sehir).some(q=>q.w===w.i);const r=await _k(w);if(y)grTm('yuz');return r}}
{const _v=kiVer;kiVer=async function(m,sc){const r=await _v(m,sc);grTm('mis');return r}}
{const _y=yvGir;yvGir=async function(q){const y=!(G.yvg||[]).includes(q.id);const r=await _y(q);if(y)grTm('uzk');return r}}
{const _c=cyoSoh;cyoSoh=async function(){const o=G.hk?.cd;const r=await _c();if(G.hk?.cd===G.gun&&o!==G.gun)grTm('cay');return r}}
{const _k=kynKonus;kynKonus=async function(a){if(grAc('kom')&&grDt('kom').i===a.i){const d=grDt('kom'),A=KYA[a.i],v=kynN(d.m)>=1,c=await kart(A.ad,`“Evde ${kc(MAL[d.m].ad)} bitti. Bir yük bulsan duacın olurum.”`,[[v?`Bir yük ${kc(MAL[d.m].ad)} ver`:'Bende yok',v?'':'Şehirden alıp gelebilirsin','nar',!v],['Başka zaman','','alt']],[[`<div class="kiik">${kutucuk(d.m)}<span><b>${MAL[d.m].ad}</b><small>Sende ${yu(kynN(d.m),d.m)} var</small></span></div>`,'']]);if(c===0&&kynN(d.m)>=1){kynDus(d.m,1);kynP().huz=Math.min(100,(kynP().huz||0)+2);grTm('kom');return}if(c!==1)return}return _k(a)}}
/* yeni yapılan el işi: zTanit hem yeni malda hem açılışta çağrılır, açılıştakini sayma */
let GRZK=0,GRYN=0;{const _k=zKur;zKur=function(){GRZK=1;try{return _k()}finally{GRZK=0}};const _t=zTanit;zTanit=function(z){const r=_t(z);if(!GRZK&&G?.kyn&&z.q!=null){if(z.q>=75)grTm('ust');if(!GRYN)grTm('ynm');GRYN=0}return r}}
/* saniyede iki kez: yapı, silah, sur, mektup */
let GRKZ=null;setInterval(()=>{if(!G?.kyn||SHD||MNU||GR||window.KYT||!kynP())return;if(KZ!==GRKZ){if(KZ)GRYN=0;GRKZ=KZ}if(KZ?.yandi)GRYN=1;const o=grG();if(!o.l)return;
 if(grAc('dik')){const d=grDt('dik'),n=khSaha(kynP()).length;if(n>d.v)grTm('dik');else d.v=n}if(grAc('slm')){const d=grDt('slm'),n=grSil();if(n>d.v)grTm('slm');else d.v=n}
 if(grAc('sur')){const s=akSur(kynP());if(s&&s.hp>=100)grTm('sur')}if(grAc('mek')&&mod==='sehir'&&!kilit&&!IC&&G.sehir===grDt('mek').s&&$('kart').hidden&&$('panel').hidden)grMek()},500);
let GRM9=0;async function grMek(){if(GRM9)return;GRM9=1;try{const d=grDt('mek');await bekle(1500);if(kilit||mod!=='sehir'||G.sehir!==d.s||!grAc('mek'))return;ses('altin');await kart('Mektup yerine vardı',`${d.a} tarafından gelen mektubu ${d.b} açtı. ${GRMK[d.k]}`,[['Hayırlısı']]);grTm('mek')}finally{GRM9=0}}
/* ---------- kaçan koyun ---------- */
function grKoyun(){for(let i=0;i<80;i++){const a=Math.random()*6.283,r=rr(48,86),x=Math.sin(a)*r,z=Math.cos(a)*r;if(kyDe(x,z)<8||kynP().parca.some(q=>Math.hypot(q.x-x,q.z-z)<6)||(kynP().ev||[]).some(q=>Math.hypot(q.x-x,q.z-z)<6))continue;return{x,z,r:a,f:0}}return{x:40,z:40,r:0,f:0}}
const grKy=()=>kynBu()&&!YR.kus&&!HI&&BG[0]===3&&grAc('kyn')?grDt('kyn'):null;
{const _n=nokKur;nokKur=function(){_n();const d=grKy();if(!d||d.f||biniyor())return;YER.push({id:'grky',ad:'',nx:d.x,nz:d.z,ry:0,dg:'Koyunu çağır',f(){const d=grKy();if(!d)return;d.f=1;ses('altin');pop('Me! Koyun peşine takıldı','#9df0ab');YER=YER.filter(q=>q.id!=='grky');yakin=null;kaydet();hud()},r:4,yok:1,yt:1.2})}}
{const _a=yerAdim;yerAdim=function(dt){_a(dt);const d=grKy();if(!d||kilit)return;d.w=0;if(!d.f){d.t=(d.t??3)-dt;if(d.t<0){d.t=rr(3,7);d.r+=rr(-1.2,1.2)}return}
 const x=P.x-d.x,z=P.z-d.z,u=Math.hypot(x,z);if(u>2.6){const v=Math.min(u-2.4,(u>9?9.5:6.2)*dt);d.x+=x/u*v;d.z+=z/u*v;d.r=Math.atan2(x,z);d.w=1;d.ad=(d.ad||0)+dt*7}if(Math.hypot(d.x+5,d.z-1.4)<8)grTm('kyn')}}
{const _c=yerCiz;yerCiz=function(){_c();const d=grKy();if(!d||Math.hypot(d.x-P.x,d.z-P.z)>95)return;HYNO=7;koyunC(d.x,yk(d.x,d.z)-.05,d.z,d.r,d.ad||0,d.w?.45:0);HYNO=null;if(!d.f){const y=yk(d.x,d.z)+3+sin(KAM.Z*3)*.2;ek('siv',nd(I,d.x,y,d.z,PI),.55,.85,.55,0xffc52e,6)}}}
/* ---------- yolda kalan yolcu ---------- */
{const _a=haritaAdim;haritaAdim=function(dt){_a(dt);if(kilit||mod!=='harita'||!H.git||!H.yol||!G?.kyn||SHD||!grAc('yok'))return;const d=grDt('yok');if(d.x==null){let[a,b]=[G.x,G.z],t=0;for(let i=H.i;i<H.yol.length;i++){const[c,e]=H.yol[i],u=Math.hypot(c-a,e-b);if(t+u>7){const k=(7-t)/u;d.x=lp(a,c,k)+.5;d.z=lp(b,e,k)+.3;break}t+=u;a=c;b=e}return}
 const u=Math.hypot(d.x-G.x,d.z-G.z);if(u>40)d.x=null;else if(u<1.7&&!(d.t>performance.now())){d.t=performance.now()+2e4;H.git=false;hud();grYolcu()}}}
async function grYolcu(){ses('dede');const c=await kart('Yolda kalan yolcu','“Eşeğim erzakla beraber gitti. Biri dönerse eşek olsun isterim, ama erzak da olur.”',[['Beş erzak ver',`Sende ${Math.floor(G.erzak)} var`,'nar',G.erzak<5],['Yoluna devam et','','alt']]);if(c===0&&G.erzak>=5){G.erzak-=5;san('soz',2);grTm('yok');hud()}}
{const _c=haritaCiz;haritaCiz=function(){_c();if(!G?.kyn||SHD||!grAc('yok'))return;const d=grDt('yok');if(d.x==null)return;const Z=KAM.Z;BM=nd(I,d.x,yk(d.x,d.z),d.z,0,Math.atan2(G.x-d.x,G.z-d.z),0,.4);koylu(0,0,0,0,2,{f:0,w:0,kol:-2.6+sin(Z*6)*.4,dir:-.3});ek('kure',nd(I,1.2,.3,-.2),.9,.6,.7,0x9a6a3e,12);ek('siv',nd(I,0,4.6+sin(Z*4)*.25,0,PI),.7,1.1,.7,0xffc52e,6);BM=I}}
/* ---------- yeni savaş görevleri ---------- */
MEYO.gr3={ad:'',n:{yaya:2}};
{const _k=grKur;grKur=function(k){if(k==='tek'||k==='okz'||k==='tam'){ASDZ=k==='tek'?[]:k==='tam'?ASDZ.slice().sort((a,b)=>b.n-a.n).slice(0,5):ASDZ.filter(a=>a.t!=='okcu');const n={};for(const a of ASDZ)n[a.t]=(n[a.t]||0)+1;MEYO.kendi.n=n;S=meyKur(MEYD);
  if(k==='tek'){const R=S.T.find(T=>!T.yan),D={or:'gr3',bir:{yaya:0},yer:{yaya:0}};S.T=[S.T[0],R];meyBotGuc(R,D);R.sl=null;meyDiz(R,D);R.D=D;R.x=0;meyYerles(R);S.vk=2.2}}
 _k(k);const s=S;if(k==='tep')s.gr={k,t:0,tp:0};if(k==='esr')s.gr={k,t:0,x:s.T.find(T=>!T.yan).x+7,z:-MEYB+3};const z={tek:.5,tam:.75}[k];if(z)for(const T of s.T)if(!T.yan)for(const u of T.u){u.mx*=z;u.can*=z}if(k==='tek'||k==='okz'||k==='tam')meyKurCiz()}}
{const _a=meyAdim;meyAdim=function(dt){const s=S;_a(dt);const g=S?.gr;if(S!==s||!g||s.kur||s.bit||s.son9||kilit)return;if(g.k==='tep'&&(s.ys?.[1]||0)>0&&(g.tp+=dt)>=120){pop('Tepe senin!','#9df0ab');grBit(1)}}}
{const _g=grCub;grCub=function(){_g();const g=S?.gr,e=$('grc');if(!g||!e||S.bit||S.kur)return;let h2='';if(g.k==='tep'){const v=(S.ys?.[1]||0)>0;h2=`<b>${v?'Tepe sende, bırakma':'Soldaki tepeye çık'}</b><i><u style="width:${kl(g.tp/1.2,0,100).toFixed(0)}%"></u></i>`}if(g.k==='tam'){const n=grDus();h2=`<b>${n?`${n} askerin düştü, görev bu sefer olmaz`:'Askerlerinin hepsi ayakta'}</b>`}if(h2&&e.h!==h2){e.h=h2;e.innerHTML=h2}}}
const grDus=()=>S.T[0].u.reduce((a,u)=>a+(u.t==='sen'?0:u.olu?u.k:u.k-Math.min(u.k,meyPip(u))),0);
{const _c=meyCiz;meyCiz=function(){_c();const g=S?.gr;if(g?.k!=='esr'||S.son9)return;const y=meyY(g.x,g.z),b=S.bit&&S.pu[1]>S.pu[0],Z=KAM.Z;if(!meyGor(g.x,y+1,g.z))return;koylu(g.x,y,g.z,b?PI+sin(Z*2)*.4:0,3,b?{an:'sevin'}:{f:0,w:0,eg:.25,kol:-.2,dir:-1.7,kol2:-.2,dir2:-1.7,basy:sin(Z*1.7)*.5});ek('sil',nd(I,g.x,y,g.z-.7),.22,3.4,.22,0x5a3a22,5);if(!b){for(let i=0;i<3;i++)ek('sil',nd(I,g.x,y+1+i*.22,g.z-.12,0,i*.5),1.25,.08,1.25,0xd9bd88,5);ek('siv',nd(I,g.x,y+4.6+sin(Z*3)*.2,g.z,PI),.6,.95,.6,0xffc52e,6)}}}
/* ---------- pencere ---------- */
const grRs=(k,c='')=>{const q=GRVS[k],m=typeof q.ml==='function'?q.ml(grDt(k)):q.ml;return q.r!=null?grIm(q.r,c):m&&RSM[m]?`<i class="grs2" style="background-image:url(${RSM[m]})"></i>`:`<i class="grs2">${ik(IK[q.ik]?q.ik:'yol',46)}</i>`};
EY.grac=async k=>{const q=GRVS[k],e=$('grv');if(!e||e.hidden||!q)return;ses('tik');if(q.ver){e.hidden=true;kilit--;const d=grDt(k),[t,n]=q.ver(d),L=grEl(t,n).slice(0,8),f=m=>Math.round(fair(G.kyn.s,m)*1.3);const c=await kart(grAd(k),L.length?'Hangisini verelim? Malın parasını da öderler.':`Elinde uygun bir şey yok. ${buyuk(GRTA[t][1])} ${GRTA[t][0]} yap, kalitesi en az %${n} olsun.`,[[L.length?'Şimdi değil':'Tamam','','alt']],L.map(m=>[`<div class="kiik">${kutucuk(m)}<span><b>${MAL[m].ad}</b><small>Kalitesi %${Math.round(MAL[m].q)}, ${f(m)} altın</small></span></div>`,'Ver']));kilit++;e.hidden=false;if(c>=100){const m=L[c-100],a=f(m);kynDus(m,1);kazan(a);paraUc();san('nam',2);grTm(k)}return grCiz()}
 const b=e.querySelector(`[data-a="grac:${k}"]`);b?.classList.remove('grx');void b?.offsetWidth;b?.classList.add('grx')};
/* ---------- şehirde ve haritada küçük düğme ---------- */
let GRDK='';{const _d=dugCiz;dugCiz=function(){_d();const d=$('dug');let e=$('grd');const v=!d.hidden&&!!G?.kyn&&!SHD&&(mod==='harita'||mod==='sehir')&&!rhVar()&&!(G.i10&&G.i10<9)&&!!G.grv?.l;if(!v){e?.remove();GRDK='';return}if(!e){e=document.createElement('div');e.id='grd';GRDK=''}const y=$('hl0')||d;if(e.parentNode!==y)y.append(e);const n=G.grv.l.filter(k=>G.grv.b[k]).length,h2=`<button data-a="grdc" class="h0" style="--v:${Math.round(n/3*100)}%" aria-label="Bugünün görevleri, ${n}/3 bitti">${ik('tik',24)}<b>${n}/3</b></button>`;if(h2!==GRDK){GRDK=h2;e.innerHTML=h2}}}
EY.grdc=()=>{if(kilit)return;ses('tik');grCiz()};
document.head.append(Object.assign(document.createElement('style'),{textContent:`#grv .grs2{flex:none;width:104px;display:grid;place-items:center;color:#ffd98a;background:radial-gradient(circle at 50% 40%,#8a4a22,#4a2412) center/cover}#grv .grs2 svg{filter:drop-shadow(0 2px 2px #0006)}#grv .grg em .cm{display:inline-block;vertical-align:-5px;width:19px;height:21px;margin:0 2px 0 7px}#grv .gil{display:block;font-weight:700;font-size:13.5px;color:#2b6a72;margin:0 0 2px}#grv .grx{animation:grx .3s}@keyframes grx{30%{transform:translateX(-5px)}70%{transform:translateX(5px)}}#grv .gsd{display:flex;align-items:center;gap:10px;padding:9px 14px;border-radius:12px;background:#5f3016;color:#ffe9c0;font-size:14.5px;line-height:1.3}#grv .gsd .cm{flex:none;width:38px;height:34px}#grv .gsd button{margin-left:auto;min-height:44px;padding:4px 16px;border-radius:10px;font-weight:700;font-size:15px;color:#3a1c08;background:#ffc52e}`}));
