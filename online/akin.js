/* Köye baskın (3013D, köyün içinde savaş 3013F). G.kyn.akn={t:baskın saati, g:toplandıkları saat (yoksa habersiz), n:kişi, am:amaç, ld:reis geliyor, rs:{ad,g:kaç kez yenildi,h:kaç kez haraç aldı}, es:biten reisler,
   hr:haraç isteyecek, hb/u7:haber verildi, s:{D,t} süren savaş, r:gösterilecek sonuç, iz:izlenecek savaş dosyası, gi:giden mallar (3 saat geri alınabilir), k:son baskın, kz:kazanılan, mt:keyif kaçık}. Süreler gerçek saat (kynAn).
   Baskından 7 dakika önce haber gelir. O an oyundaysan sen de savaşırsın, değilsen köy kendi savunur, dönünce "Savaşı izle" ile bakarsın */
const AKSA=36e5,akAc=()=>!!(G?.kyn&&!SHD&&!window.KYT&&!(G.i10&&G.i10<9)&&kynP()?.nuf>=8),
 akSay=p=>kl(Math.round((4+p.nuf*.2)*rr(.8,1.25)*(p.id===G.kyn?.id?kyTur(p.x,p.z).bk:1)),4,30),
 akBek=p=>Math.min(8,p.is?.bekci||0),akKule=p=>p.parca.some(q=>q.t==='kule'&&q.yp==null&&!q.yan&&!q.hal)&&akBek(p)>0,
 akSur=p=>p.sur&&(p.sur.yp==null||p.sur.eski!=null)?p.sur:null;
/* köyün tek başına kaç eşkıyaya dayandığı: savaşın kendisi denenir (koysavas.js), köy değişmedikçe bir kez hesaplanır */
let AKGZ={k:'',v:0};
function akGuc(p){const s=akSur(p),k=[Math.floor(p.nuf),asHzr().map(a=>a.t).join(),ahSec().length,Math.min(9,Math.ceil(slOkTop()/60)),akBek(p),p.mnc||0,s?s.tp+'/'+Math.round(s.hp/5)+JSON.stringify([s.ek,s.kp]):0,p.parca.length].join('|');if(AKGZ.k===k)return AKGZ.v;let a=0,b=48;while(b-a>1){const m=a+b>>1,r=[0,1].filter(i=>{const D=kvKur(p,{n:m,am:'ambar'});D.sd=m*7919+i*31;return kvOto(D).kz}).length;r===2?a=m:b=m}AKGZ={k,v:a};return a}
/* bilinen reis: bir kez yenilen daha kalabalık döner, üçüncüde işi biter */
const AKRS=['Kara Haydar','Topal Bekir','Deli Yusuf','Tilki Hasan','Çolak Musa','Gece Osman'],AKPN=7*6e4;/* baskından önceki haber */
/* baskın yalnız telefonun saatiyle 10.00 ile 23.00 arasında olur, geceye denk gelen ertesi sabaha kayar */
const akSaat=t=>{const d=new Date(t),s=d.getHours();if(s>=10&&s<23)return t;if(s>=23)d.setDate(d.getDate()+1);d.setHours(10,Math.floor(Math.random()*180),0,0);return+d};
function akKurS(ilk){const A=G.kyn.akn??={},p=kynP(),an=kynAn();A.t=akSaat(an+(ilk?rr(18,28):rr(7,15))*AKSA);A.no=(A.no||0)+1;if(!A.rs){const b=A.es||[],L=AKRS.filter(a=>!b.includes(a));A.rs={ad:b.length?sec(L.length?L:AKRS):AKRS[0],g:0,h:0}}
 A.ld=A.no>1&&(A.rs.g>0||A.no===2||Math.random()<.35)&&Math.random()<.75?1:0;A.am=ilk?'ambar':sec(['ambar','ambar','ambar','yak','hayvan','koylu']);A.n=Math.min(36,Math.round(akSay(p)*(A.ld?1+A.rs.g*.22:1)));A.hb=A.u7=0;A.hr=A.ld&&Math.random()<.65?1:0;A.g=akKule(p)||A.hr||Math.random()<.6?A.t-rr(3,6)*AKSA:0}
const akVar=()=>{const A=G?.kyn?.akn;return!!(A?.g&&akAc()&&!A.s&&kynAn()>=A.g&&kynAn()<A.t)},akKim=A=>A.ld&&A.rs?`${A.rs.ad} ve ${A.n-1} adamı`:`${A.n} eşkıya`,
 akDos=(p,A)=>kvKur(p,{n:A.n,am:A.am||'ambar',rs:A.ld&&A.rs?{ad:A.rs.ad,g:A.rs.g}:null}),
 akYaz=l=>l.length>1?l.slice(0,-1).join(', ')+' ve '+l.at(-1):l[0];
/* giden şeyler. gi: geri alınabilsin diye tutulur */
function akAl(p,D,r){const K=G.kyn,g=[],gi={al:0,ek:0,dep:{},hy:[],kl:0};if(D.am==='ambar'){const o=kl(r.kc*.013,.02,.18);const a=Math.min(800,Math.round(G.altin*o*.5));if(a>0){kazan(-a);gi.al=a;g.push(`${a} altın`)}
  const e=Math.floor((p.erzak||0)*o);if(e>0){p.erzak-=e;gi.ek=e;g.push(`${e} ekmek`)}
  for(const[m,x]of Object.entries(K.dep).filter(([,x])=>x.n>=1).sort((a,b)=>b[1].n*(MAL[b[0]]?.f||0)-a[1].n*(MAL[a[0]]?.f||0)).slice(0,3)){const k=Math.min(Math.floor(x.n),Math.max(1,Math.round(x.n*o)));gi.dep[m]={...x,n:k};x.n-=k;if(x.n<=0)delete K.dep[m];g.push(`${yu(k,m)} ${kc(MAL[m].ad)}`)}}
 if(D.am==='hayvan'){const c={};for(let i=0;i<r.kc;i++){const j=kyVeri(p).ot.findIndex(o=>Object.values(o.hy||{}).some(n=>n>0));if(j<0)break;const h9=kyVeri(p).ot[j].hy,t=Object.keys(h9).filter(t=>h9[t]>0).sort((a,b)=>KKH[b][1]-KKH[a][1])[0];h9[t]--;gi.hy.push([j,t]);c[t]=(c[t]||0)+1}for(const t in c)g.push(`${c[t]} ${kc(KKH[t][0])}`)}
 if(D.am==='koylu'&&r.kc&&p.nuf>8){p.nuf--;gi.kl=1;g.push('bir köylü')}return[g,gi]}
function akGeri(){const A=G.kyn.akn,g=A.gi,p=kynP(),K=G.kyn;if(!g)return;A.gi=0;if(g.al)kazan(g.al);p.erzak=(p.erzak||0)+g.ek;for(const m in g.dep){const x=K.dep[m];x?x.n+=g.dep[m].n:K.dep[m]=g.dep[m]}for(const[j,t]of g.hy){const o=kyVeri(p).ot[j]||kyVeri(p).ot[0];if(o){o.hy??={};o.hy[t]=(o.hy[t]||0)+1}}if(g.kl)p.nuf++;haber('Götürdükleri ne varsa geri aldın','#9df0ab');kaydet()}
/* reis bir kez daha yenildi */
function akReis(A,l){if(!A.ld||!A.rs)return;const R=A.rs;R.g++;if(R.g>=3){const o=400+kynP().nuf*6;kazan(o);san('nam',10);(A.es??=[]).push(R.ad);l.push(`${R.ad} üçüncü kez yenildi, bir daha gelmez. Sakladığı ${o} altın senin`);A.rs=null}else l.push(`${R.ad} kaçtı, daha kalabalık döneceğine yemin etti`)}
/* savaşın sonucunu köye işle. oy=savaşta sen de vardın */
function akBit(D,r,oy){const p=kynP(),K=G.kyn,A=K.akn,s=akSur(p),l=[],yen=!!r.kz;A.k=kynAn();A.s=0;A.gi=0;const kim=akKim(A);
 if(s&&D.sr){const h0=s.hp,z=Math.round((1-r.kp)*20+(r.kr?6:0));if(z){s.hp=Math.max(10,s.hp-z);l.push(`${r.kr?'Kapı kırıldı':'Kapı yıprandı'}, sur %${Math.round(h0)} sağlamdı, %${Math.round(s.hp)} kaldı`)}}
 const[g,gi]=akAl(p,D,r);let y9=0;for(const[x,z]of r.yn){const q=p.parca.find(q=>Math.hypot(q.x-x,q.z-z)<.3);if(q){q.yan=1;y9++;l.unshift(`${PAR[q.t].ad} yandı, ustalar yeniden yapıyor`)}}if(y9)durK='';
 if(g.length)l.unshift('Giden: '+akYaz(g));if(r.kc)A.gi={...gi,n:kl(r.kc,4,16),bt:kynAn()+3*AKSA};
 const ya=[],ol=[];if(yen&&!r.hk){r.hk=1;r.hp=(r.hp||r.ol.map(no=>[no,1])).map(([no,v])=>[no,v*ASKZ])}for(const[no,v]of r.hp||r.ol.map(no=>[no,1])){const a=G.ord.l.find(a=>a.no===no);if(!a)continue;if(asVur9(a,v))ol.push(a.ad);else if(asZyf(a))ya.push(a.ad)}if(ya.length)l.push(`Canı azalan: ${asAdl(ya)}`);if(ol.length)l.push(`Öldü: ${asAdl(ol)}`);const sl9=soBaskin(D,r,oy);if(sl9)l.push(sl9);l.push(...bdBaskin(D,r));
 const kayip=g.length||y9;if(!kayip){A.kz=(A.kz||0)+1;san('nam',2);const a=r.ek*ri(3,6);if(a){kazan(a);l.unshift(`Yerde kalanların üstünden ${a} altın çıktı`)}akReis(A,l)}else{A.mt=kynAn()+24*AKSA;l.push('Köylünün keyfi kaçtı, bir güne geçer');if(!s)l.push('Köyün suru yok, ellerini kollarını sallayarak girdiler')}
 A.r={b:!kayip?(oy?'Baskını püskürttün':'Köy baskını püskürttü'):r.ek>=D.n*.7?'Dağıttınız ama zarar var':'Köy basıldı',m:`${kim} geldi, ${r.ek>=D.n?'hiçbiri geri dönemedi':r.ek?`${r.ek} kişi yerde kaldı`:'hiç kayıp vermeden gitti'}.${r.bn?` ${r.bn} kişiyi sen düşürdün.`:''}`,l,i:kayip?0:1,iz:oy?0:1};if(!oy)A.iz=D;
 haber(!kayip?`${kim} köye saldırdı, püskürttünüz`:`${kim} köyü bastı`,!kayip?'#9df0ab':'#ff9aa8');akKurS();kaydet()}
const akOto=()=>{const A=G.kyn.akn,D=A.s?.D||akDos(kynP(),A);akBit(D,kvOto(D),0)};
/* ---------- baskın anı ---------- */
/* savaş ekranı donarsa (bir dakika hiç ilerlemezse) kapanır, köy kendini savunur, sıradaki baskın gelir */
let AKDT=0,AKDN=-1;function akDon(){const K=KVS;if(!K||kilit||document.hidden||!$('panel').hidden||K.s.t!==AKDN){AKDN=K?K.s.t:-1;AKDT=0;return}if(++AKDT<60)return;AKDT=0;K.bt=1;K.el?.remove();$('oyun').classList.remove('kvv');KVS=null;P.uz=K.uz;P.el=.28;KHSN='';AKM=0;hud()}
let AKM=0,AKMT=0,AKSN=0;/* kart ya da savaş sürüyor, son saniye */
/* neredeysen köye yetiş, savaştan sonra kaldığın yere dönersin */
const akYol=()=>kynBu()?null:{x:G.x,z:G.z};
async function akKoy(){if(kynBu())return;$('panel').hidden=true;await perde('Köye yetişiyorsun',()=>{const p=kynP();S=null;YR=null;G.x=p.x;G.z=p.z+.6;G.sehir=null;durK='';haritaAc()});await indir()}
async function akGel(erk){if(AKM)return;AKM=1;try{const A=G.kyn.akn,p=kynP(),s=akSur(p),D=akDos(p,A);A.s={D,t:kynAn()};kaydet();ses('davul');
 const as=asHzr().length,b=asBorc();let sr=0;const kr=kart(erk?`${akKim(A)} geliyor`:`${akKim(A)} köyüne saldırıyor`,`${KVA[D.am]}. ${s?`Surun ${SRY[s.tp??1][0].toLocaleLowerCase('tr')}, %${Math.round(s.hp)} sağlam.`:'Köyün suru yok.'} ${as?`${as} askerin hazır.`:b?`Askerlerinin günlüğü birikmiş, ${b} altın vermeden çıkmazlar.`:'Hazır askerin yok, köylüyle beraber savaşırsın.'}`,[...(b?[['Öde, hep beraber savaşın',`${b} altın`,'nar',G.altin<b]]:[]),[b?'Askersiz savaş':'Savaşa gir',kynBu()?'':'Atına atlar köye yetişirsin',b?'alt':'nar'],['Köye bırak','Kendileri savunur, sonra izlersin','alt']]);
 const c=await kr,q=b?['ode','cik','kal'][c]:['cik','kal'][c];if(q==='ode'&&!await asOde()||q==='kal'||!q)return akOto();
 const D2=q==='ode'?akDos(p,A):D,yr=akYol();A.s={D:D2,t:kynAn()};await akKoy();if(!kynBu())return akOto();const r=await kvBas(D2,{});akBit(D2,r,1);await akGoster();if(yr){await perde('Yola dönüyorsun',()=>{YR=null;G.x=yr.x;G.z=yr.z;durK='';haritaAc()})}}finally{AKM=0}}
async function akGoster(){const A=G.kyn.akn,r=A.r;if(!r)return;A.r=0;kaydet();ses(r.i?'zafer':'kotu');const L=[],gi=A.gi&&A.gi.bt>kynAn()?A.gi:0,f=gi?.kl?60+Math.round(kynP().nuf*2):0;if(r.iz&&A.iz)L.push(['iz','Savaşı izle','Sen yokken nasıl oldu, gör','nar']);if(gi)L.push(['kov','Peşlerine düş',`${gi.n} kişi, yetişirsen hepsini geri alırsın`,'nar']);if(f)L.push(['fd','Fidyeyi öde',`${f} altın, köylün döner`,'alt',G.altin<f]);L.push(['',r.i?'Güzel':'Toparlanırız',gi?'Peşlerine 3 saat içinde düşebilirsin':'','alt']);
 const c=L[await kart(r.b,r.m,L.map(q=>q.slice(1)),r.l.map(t=>[`<div><b>${t}</b></div>`,'']))]?.[0];
 if(c==='iz'){await kvBas(A.iz,{iz:1});if(gi){A.r={...r,iz:0};return akGoster()}}if(c==='fd'){kazan(-f);A.gi=0;kynP().nuf++;haber('Köylün sağ salim döndü','#9df0ab');kaydet()}if(c==='kov')await akKov()}
async function akKov(){const b=asBorc();if(b){const c=await kart('Askerlerinin günlüğü birikti',`${b} altın istiyorlar. Ödemezsen savaşa yalnız girersin.`,[['Öde, yola çık',`${b} altın`,'nar',G.altin<b],['Yalnız gir','','alt'],['Vazgeç','','alt']]);if(c===2||c==null||c<0||!c&&!await asOde())return}delete grG().b.kov;GRSC='kov';await perde('Peşlerindesin',meyAc)}
/* reis önden haber yollar */
async function akHarac(){const A=G.kyn.akn,R=A.rs;A.hr=0;const f=Math.max(50,Math.round((kynP().nuf*5+G.altin*.06)*(1+(R.h||0)*.4)/10)*10);ses('davul');const c=await kart(`${R.ad} haber yolladı`,`“${f} altın ver, köyünü basmayayım.”${R.g?` Onu daha önce ${R.g===1?'bir':'iki'} kez yendin, içinde kalmış.`:''}`,[['Parayı ver',`${f} altın`,'alt',G.altin<f],['Gelsin de görelim',`${asSur(A.t-kynAn())} sonra gelir`,'nar']]);if(c===0){kazan(-f);R.h=(R.h||0)+1;const g=R.g;akKurS();haber(`${R.ad} parayı aldı, bu sefer gelmiyor. Bir dahaki sefere daha çok ister`);R.g=g}else haber(`${R.ad} geliyor, hazırlan`,'#ff9aa8');kaydet()}
/* ---------- her saniye ---------- */
function akTik(){if(!G?.kyn||SHD||GR||window.KYT||MNU||typeof meyCik!=='function'||MEYHZ)return;if(!akAc())return;const A=G.kyn.akn??={},an=kynAn(),bur=AKSN&&an-AKSN<9e4;AKSN=an;akPul(A,an);if(!A.t)return akKurS(1);if(!A.u7&&!A.s&&an<A.t)A.t=akSaat(A.t);if(AKM&&!KVS&&!kartC&&!kilit&&mod!=='meydan'){if(++AKMT>120)AKM=AKMT=0}else AKMT=0;akDon();if(AKM||KVS)return;if(!A.rs&&!A.am)A.am='ambar';
 if(A.s){/* oyun savaşın ortasında kapandı */if(!kilit&&!S&&mod!=='meydan')akOto();return}
 const el=!kilit&&$('panel').hidden&&$('kart').hidden&&mod!=='meydan'&&mod!=='savas'&&!S,bos=el&&kynBu()&&meyOlur()&&!YR.yap&&!YR.sur;
 if(an>=A.t){/* oyunun başındaysan sen de girersin, değilsen köy kendi savunur */if(bur&&!kynIc()&&an-A.t<5*6e4){if(bos||el&&(mod==='harita'||mod==='sehir'||mod==='yer'&&!kynBu()&&!YR?.kus))void akGel();return}return akOto()}
 if(A.r&&bos){AKM=1;akGoster().finally(()=>AKM=0);return}
 if(A.hr&&bos&&A.rs&&an>=A.g){AKM=1;akHarac().finally(()=>AKM=0);return}
 if(!A.u7&&A.t-an<=AKPN&&mod!=='meydan'){A.u7=A.hb=1;ses('davul');haber(`${Math.max(1,Math.ceil((A.t-an)/6e4))} dakika içinde köyüne saldırı olacak`,'#ff9aa8');kaydet()}
 if(akVar()&&!A.hb&&mod!=='meydan'){A.hb=1;haber(`${A.ld&&A.rs?A.rs.ad+' adamlarını':'Haydutlar'} köyünün yakınında ${A.ld&&A.rs?'topluyor':'toplanıyor'}, ${asSur(A.t-an)} sonra ${A.ld&&A.rs?'saldıracak':'saldırırlar'}`,'#ff9aa8');kaydet();if(kynBu())hud()}}
/* son 7 dakika: geri sayım. Dokununca beklemeden başlar */
function akPul(A,an){const k=A.t-an,v=A.t&&!A.s&&!AKM&&!KVS&&k>0&&k<=AKPN&&mod!=='meydan'&&mod!=='savas'&&!kilit;let e=$('akpl');if(!v){e?.remove();return}if(!e){e=document.createElement('button');e.id='akpl';e.dataset.a='akpl';$('oyun').append(e)}const s=Math.ceil(k/1000);e.textContent=`Köyüne saldırı: ${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`}
EY.akpl=async()=>{if(kilit||AKM)return;const A=G.kyn.akn;ses('tik');if(kynIc())return pop('Kervanın başındasın, köy kendi savunur');const c=await kart(`${akKim(A)} yolda`,`${KVA[akDos(kynP(),A).am]}. Hazırsan beklemeden başlat, değilsen askerini ve surunu gözden geçir.`,[['Hazırım, gelsinler','','nar'],['Daha hazırlanacağım','','alt']]);if(c===0)akGel(1)};
setInterval(akTik,1000);
/* ---------- iki görev: günlük üç görevin sırasına girmesinler diye listede görünmez ---------- */
for(const[k,v]of Object.entries({hyd:{ad:'Köyünün yakınında haydutlar toplandı',n:'Sen gidip dağıtmazsan köye saldıracaklar.',od:120,ek:['duz',40],r:15},kov:{ad:'Kaçanların peşine düş',n:'',od:40,ek:['duz',20],r:7}}))Object.defineProperty(GRVS,k,{value:v,enumerable:false});
{const _c=grCiz;grCiz=function(){_c();const A=G?.kyn?.akn,ek=(k,ad,n)=>{const q=GRVS[k],e=document.createElement('div');delete grG().b[k];e.innerHTML=`<button data-a="grbas:${k}" class="grg hyd">${grIm(q.r)}<span><b>${ad}</b><small>${n}</small><em>${grAlt(k)} altın, ${q.ek[1]} düz ok</em></span></button>`;$('grv').querySelector('main').prepend(e.firstChild)};
 if(akVar())ek('hyd',A.ld&&A.rs?`${A.rs.ad} yakında toplanıyor`:GRVS.hyd.ad,`${A.n} kişi, ${asSur(A.t-kynAn())} sonra köye saldıracaklar. Şimdi gidip dağıtırsan gelemezler.`);if(A?.gi&&A.gi.bt>kynAn())ek('kov',GRVS.kov.ad,`${A.gi.n} kişi. ${asSur(A.gi.bt-kynAn())} içinde yetişirsen götürdüklerini geri alırsın.`)}}
{const _g=meyGan;meyGan=function(b,e,dus){const k=S?.gr?.k,g=_g(b,e,dus),A=G?.kyn?.akn;if(k==='hyd'&&b){const l=[];akReis(A,l);A.kz=(A.kz||0)+1;akKurS();haber(l[0]||'Haydutlar dağıldı, köy bir süre rahat','#9df0ab');kaydet()}if(k==='kov'){if(b)akGeri();else{A.gi=0;haber('İzlerini kaybettin','#ff9aa8');kaydet()}}return g}}
/* ---------- köylünün keyfi ---------- */
{const _m=kkMut;kkMut=function(p){const r=_m(p);if(G.kyn&&p===kynP()&&(G.kyn.akn?.mt||0)>kynAn()){r.l.push(['koyev','Köy basıldı',-8,0]);r.h=kl(r.h-8,0,100)}return r}}
/* ---------- sur onarımı: taşla hemen, yapı ustası varsa saatte 3 kendiliğinden ---------- */
const akOnT=s=>Math.ceil((100-s.hp)/(s.tp===0?4:2)),akOnM=s=>s.tp===0?'odun':'tas';
EY.akon=()=>{const s=akSur(kynP()),h2=ham();if(!s||s.hp>=100)return;const n=akOnT(s),m=akOnM(s),f=onrSur(s);if(G.altin<f)return pop(`${f} altın lazım`,'#ffce7a');if(h2[m]<n)return pop(`${n} ${m==='tas'?'taş':'odun'} lazım, sende ${Math.floor(h2[m])} var`,'#ffce7a');kazan(-f);h2[m]-=n;s.hp=100;ses('gum');pop('Sur yeniden sapasağlam','#9df0ab');kaydet();kkCiz()};
const akSurY=p=>{const s=p.sur;return`${Math.round(s.hp)}/100 sağlam. Köy bu haliyle ${Math.floor(akGuc(p))} eşkıyaya dayanır`};
setInterval(()=>{if(!G?.kyn||SHD||MNU||GR)return;const p=kynP(),s=p&&akSur(p),A=G.kyn.akn;if(!s||!A)return;const an=kynAn(),d=Math.min(48,(an-(A.ot||an))/AKSA);A.ot=an;if(s.hp<100&&(p.is?.yapi||0)>0)s.hp=Math.min(100,s.hp+d*3)},5000);
document.head.append(Object.assign(document.createElement('style'),{textContent:'#grv .grg.hyd{border-color:#b8143a}#grv .grg.hyd small{color:#7a1f2b}#kks .sek:has(>:nth-child(9)){display:grid;grid-template-columns:repeat(5,1fr);overflow:visible;gap:6px}#kks .sek:has(>:nth-child(9)) button{width:auto;min-width:0;padding:0 4px}'}));
