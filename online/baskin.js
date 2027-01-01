/* Haritada savaş yerleri: eşkıya yatağı (basılır, ganimet, bazen esir) ve terk edilmiş kale (alınır, nöbetçi konur, elde tutulur).
   G.sk={y:[{t:'yatak',x,z,n,c,g}], k:{t:'kale',ad,x,z,b:0 eşkıyada 1 bende,n,nob:[{i:KYA sırası}|{as:asker}],ks kasadaki altın,sg sonraki saldırı günü,sl:{n,bit}}, tm:yolların rahat olduğu son gün, ys:son yatak günü}
   Hepsi köyün çevresinde (34 içinde), yürüyerek gidilir. BSKG = bu dövüşe katılan köylüler ve nöbetçiler; ordu() onları da sayar. Nöbetteki köylüde a.nb=1, a.y0 dolu */
let BSKG=[];
const bskG=()=>G.sk??={y:[],k:null,tm:0,ys:-99},bskMrk=()=>{const p=!SHD&&G.kyn&&kynP();return p?[p.x,p.z]:gzBen()},bskHaz=()=>!SHD&&!GR&&(G.kyn?G.kyn.ay>=4:G.ist.sefer>=3);
const BSKAD=['Kuru Kale','Kargalı Kale','Yarım Kale','Rüzgârlı Kale','Sağır Kale'];
const BSKYT=['Üç çadır, bir kazan, bir de “Burada kimse yok” yazan tahta.','Nöbetçileri uyumuş. Uyuyanın nöbetini tutan da uyumuş.','Çamaşır asmışlar. Çalıntı halının üstüne basan azar işitiyor.','İçeriden tartışma sesi geliyor. Çorbaya tuzu kim attı, onu arıyorlar.'],
 BSKKT=['Kapısı yok, pencereleri var. Eşkıya pencereden girip çıkıyor.','Surun yarısı ayakta, öbür yarısı da ayakta duranı seyrediyor.','Burçta bir nöbetçi var. Seni gördü, görmemiş gibi yaptı.'],
 BSKZF=['Son kalan kazanı da bırakıp gitti. Çorba hâlâ sıcak.','Reisleri kaçarken terliğini düşürdü, geri dönüp almaya utandı.','Toz dağıldı. Tahtadaki “Burada kimse yok” yazısı sonunda doğru oldu.'],
 BSKYN=['Köyün çitine kadar koştunuz. Kimse arkasına bakmadı, herkes birbirine baktı.','Çekildiniz. Eşkıya arkanızdan el salladı, biri “yine bekleriz” dedi.'],
 BSKKR=['“Ocakta çorba unutmuşum” dedi, köye döndü.','“Ayakkabım sıktı” dedi. Yalınayaktı.','“Ben arkadan geliyorum” dedi, hâlâ gelmedi.'],
 BSKES=['“Üç haftadır bunlara yemek yapıyorum. Bir kere eline sağlık diyen olmadı.”','“Fidye istediler, bizimkiler pazarlık etmiş. Hâlâ ediyorlardır.”','“Beni bağladılar, sonra düğümü çözemediler. İki taraf da sıkıldı.”'];
/* ---------- yerleştirme ---------- */
const bskBos=(x,z)=>Object.keys(HY.S).every(s=>alanV(s,x,z)<0);
function bskNok(a,b,bos){const[X,Z]=bskMrk(),g=bskG(),l=[...g.y,...(g.k?[g.k]:[])];for(let n=0;n<14;n++){const p=gzNok(X,Z,a,b);if(!p||bos&&n<9&&!bskBos(...p)||l.some(q=>Math.hypot(q.x-p[0],q.z-p[1])<9))continue;const y=yolBul(X,Z,...p,yolBed);if(y&&y.length>1&&yolUz(y)<60)return p}return null}
function bskKur(){if(!G||!bskHaz())return;const g=bskG(),[X,Z]=bskMrk(),uz=q=>Math.hypot(q.x-X,q.z-Z)>33;
 /* köy taşındıysa uzakta kalan yer yeniden kurulur */if(G.kyn){g.y=g.y.filter(q=>!uz(q));if(g.k&&uz(g.k)){for(const q of g.k.nob.slice())bskDon(q);g.k=null}}
 if(!g.k){const p=bskNok(18,31,1);if(p){g.k={t:'kale',ad:sec(BSKAD),x:p[0],z:p[1],b:0,n:ri(8,10),nob:[],ks:0};haber(`${g.k.ad} yıllardır boştu, içine eşkıya yerleşmiş`,'#ffce7a');if(mod==='harita')etkKur()}}
 if(g.y.length<2&&G.gun-g.ys>=(g.y.length?2:1)&&Math.random()<.6){const p=bskNok(12,30,1);if(p){g.ys=G.gun;g.y.push({t:'yatak',x:p[0],z:p[1],n:kl(ri(4,6)+Math.floor(olG()/25),4,11),c:ri(0,CETE.length-1),g:G.gun});haber(`Eşkıya çadır kurmuş, yeri ${gzTarif(...p)}`,'#ffce7a');if(mod==='harita')etkKur()}}}
/* ---------- kimler gelir ---------- */
const bskGuc=p=>(p.r[0]+p.r[4])/110,bskEr=()=>BSKG,bskKoylu=()=>(G.kyn?.al||[]).filter(a=>kcP(a.i)&&!a.y0&&!(a.yar>G.gun));
const bskErYap=i=>{const p=KYA[i],a={kyl:i,t:'yaya',ad:p.ad,sv:Math.max(1,Math.round((p.r[0]+p.r[4])/60)),xp:0,can:1,gy:{k:p.k,b:p.b,kad:!!p.kad}};a.can=amax(a)*(.75+p.r[0]/300);return a};
const bskNobEr=q=>q.as||bskErYap(q.i),bskNobG=k=>k.nob.reduce((a,q)=>a+(q.as?1+q.as.sv*.25:bskGuc(KYA[q.i])),0);
/* liste: köylüler, istenirse askerler de. Dönen: {i} ya da {as} */
async function bskSec(bas,en,as){const L=[...bskKoylu().sort((a,b)=>bskGor(KYA[b.i])-bskGor(KYA[a.i])).map(a=>({i:a.i})),...(as?G.as.map(a=>({as:a})):[])],sc=new Set();if(!L.length){pop(as?'Koyacak kimse yok':'Köyde dövüşecek kimse yok','#ffce7a');return[]}
 const n=innerHeight<520?2:3,sf=Math.ceil(L.length/n);let s=0;for(;;){const q=L.slice(s*n,s*n+n),D=[['Tamam',sc.size?`${sc.size} kişi seçtin`:'Kimse seçilmedi','nar'],...(sf>1?[[`Diğerleri ${s+1}/${sf}`,'','alt']]:[])],c=await kart(bas,'',D,q.map(o=>[o.as?`<div class="kcr"><b>${o.as.ad}</b><small>${ASKT[o.as.t].ad}, ${o.as.sv}. seviye asker</small></div>`:`<div class="kcr"><b>${KYA[o.i].ad}</b><small>${KYA[o.i].is}</small>${hkTab(KYA[o.i],[0,4])}</div>`,sc.has(o)?'Kalsın':'Seç',!sc.has(o)&&sc.size>=en]),'kcs');
  if(c>=100){const o=q[c-100];sc.has(o)?sc.delete(o):sc.add(o)}else if(c===0)return[...sc];else s=(s+1)%sf}}
/* sıralama bilinene göre: gizli değer ele verilmez */
const bskGor=p=>[0,4].reduce((a,i)=>{const q=hkAr(p,i);return a+(q?(q[0]+q[1])/2:44)},0);
/* ---------- basma ---------- */
async function bskIn(o){if(kilit)return;H.git=false;H.yol=H.hedef=null;if(o.t==='kale'&&o.b)return o.sl?bskYetis(o):bskKale(o);return bskBas(o)}
async function bskBas(o){BSKG=[];ses('davul');const kl8=o.t==='kale',s=yeni(kl8?'skk':'sky',kl8?BSKKT:BSKYT);for(;;){const g=geceMi(),v=ordu().length,ky=bskKoylu().length&&!BSKG.length,z=zorluk(o.n),zc=n=>v?cip(zorluk(n),{'Çok zor':'k','Üstünüz':'i'}[zorluk(n)]||'n','asker'):'Yanında kimse yok';
 const D=[g?['uyku','Uyurken bas',cips(zc(Math.ceil(o.n*.6)),cip('Köpek havlarsa hepsi uyanır','k')),'nar',!v]:['bas','Bas',zc(o.n),'nar',!v],...(ky?[['koy','Köylülerini çağır','Dövüştükçe huyları belli olur','alt']]:[]),['git','Dön','','alt']];
 const c=D[await kart(kl8?o.ad:'Eşkıya yatağı',`${s} İçeride ${o.n} kişi, yanında ${v} kişi var.`,D.map(d=>d.slice(1)))][0];
 if(c==='git'){BSKG=[];H.gec=5;return}
 if(c==='koy'){BSKG=(await bskSec('Kim gelsin?',4)).map(q=>bskErYap(q.i));hud();continue}
 /* yüreksiz köylü son anda vazgeçebilir */
 for(const a of BSKG.slice()){const p=KYA[a.kyl];if(p.r[4]<38&&Math.random()<.45){BSKG=BSKG.filter(q=>q!==a);kcOgr(p,4,.3);await kart(p.ad,yeni('skkr',BSKKR),[['Biz gidiyoruz']])}}
 if(!ordu().length)continue;let n=o.n;if(c==='uyku'){if(Math.random()<.27){ses('kotu');pop('Köpek havladı, hepsi uyandı!','#ff9aa8')}else{n=Math.max(2,Math.ceil(o.n*.6));pop('Çoğu daha uyuyor','#9df0ab')}}
 return savasAc({t:'sk',sk:o.t,o,n,c:o.c||0})}}
async function bskYetis(k){ses('davul');const c=await kart(k.ad,`${k.sl.n} eşkıya kapıya dayanmış. İçeride ${k.nob.length} nöbetçin var, seni görünce sevindiler.`,[['Beraber savaşın','','nar'],['Karışma','Nöbetçiler tek başına kalır','alt']]);if(c){H.gec=5;return}BSKG=k.nob.map(bskNobEr);return savasAc({t:'sk',sk:'yardim',o:k,n:k.sl.n,c:0})}
/* ---------- savaşın sonu ---------- */
const bskMal=(m,k)=>{const x=G.mal[m]??={n:0,f:0};x.f=x.f*x.n/(x.n+k);x.n+=k};
async function bskBit(z){const g=S.g,o=g.o,n=S.n;ses(z?'zafer':'kotu');pop(z?'Zafer!':'Yenildik…',z?'#ffd35a':'#ff9aa8');await svSon(z);let t2=ydCenk(z),kay=[];
 for(const e of S.e){const a=e.a;if(!e.b||!a||a.yd)continue;if(a.kyl!=null){const p=KYA[a.kyl],q=G.kyn.al.find(q=>q.i===a.kyl);kcOgr(p,0,.2);kcOgr(p,4,.2);if(e.olu&&q){q.yar=G.gun+1;t2+=` ${p.ad} yaralandı, yarına kadar dövüşemez.`}}else if(e.olu){if(asYol(a)){G.as=G.as.filter(q=>q!==a);if(o.nob)o.nob=o.nob.filter(q=>q.as!==a);kay.push(a.ad)}else a.can=8}else a.can=Math.max(5,e.can/e.eg)}
 if(kay.length)t2+=` Şehit: ${kay.join(', ')}.`;
 if(z){G.ist.yen++;san('nam',g.sk==='yatak'?4:6);san('golge',2.5);for(const q of G.gorev||[])if(q.t==='eskiya')q.yap=Math.min(q.n,q.yap+1);for(const s of ordu()){if(s.kyl!=null)continue;s.xp+=n*9;while(s.xp>=s.sv*40){s.xp-=s.sv*40;s.sv++;t2+=` ${s.ad} ${s.sv}. seviye oldu.`}}
  const a=(g.sk==='yardim'?g.n:o.n)*ri(12,18);let mt=[];if(g.sk!=='yardim')for(const m of Object.keys(MAL).filter(m=>!MAL[m].z).sort(()=>Math.random()-.5).slice(0,2)){const k=ri(1,3);bskMal(m,k);mt.push(`${yu(k,m)} ${kc(MAL[m].ad)}`)}
  kazan(a);paraUc();await kart(g.sk==='yatak'?'Yatak dağıldı':g.sk==='kale'?`${o.ad} senin`:'Kale dayandı',`${yeni('skz',BSKZF)} ${[a+' altın',...mt].join(', ')} aldın.${t2}`,[['Toplayın']]);xpKat(n*16);
  await perde('Toz oturdu',()=>{haritaAc();H.gec=6});S=null;BSKG=[];
  if(g.sk==='yatak'){const s=bskG();s.y=s.y.filter(q=>q!==o);s.ys=G.gun;s.tm=G.gun+1;G.grup=G.grup.filter(q=>q.t!=='eskiya'||Math.hypot(q.x-o.x,q.z-o.z)>24);if(G.kyn)haber('Birkaç gün kervanların rahat geçer','#9df0ab');etkKur();kaydet();if(G.kyn&&!kynIc()&&hkDolu()<12&&Math.random()<.35)await bskEsir()}
  else if(g.sk==='kale'){o.b=1;o.n=0;o.ks=0;o.sg=G.gun+ri(1,2);etkKur();kaydet();const c=await kart(o.ad,'Kapı da artık senin, tamiri de. Nöbetçi koyarsan yoldan geçenler sana para bırakır, kervanların da az soyulur. Boş kalırsa eşkıya geri gelir.',[['Nöbetçi koy','','nar'],['Şimdilik boş kalsın','','alt']]);if(!c)await bskNob(o)}
  else{o.sl=null;o.sg=G.gun+ri(1,3);etkKur()}}
 else{const a=Math.round(G.altin*.2);kazan(-a);let k=0;for(const m in G.mal){const c=Math.floor(G.mal[m].n*.25);G.mal[m].n-=c;k+=c;if(!G.mal[m].n)delete G.mal[m]}if(g.sk==='yardim')bskDus(o);await kart('Bu sefer olmadı',`${yeni('skyn',BSKYN)}${a?` ${a} altın`:''}${k?`${a?' ve':''} ${k} yük`:''}${a||k?' gitti.':''}${t2}`,[['Yine geliriz']]);
  await perde('Yola devam',()=>{const p=G.kyn&&!kynIc()&&kynP();if(p){G.x=p.x;G.z=p.z+1.2}haritaAc();H.gec=8});S=null;BSKG=[]}
 hud();kaydet()}
{const _b=savasBit;savasBit=async function(z){return S?.g?.sk?bskBit(z):_b(z)}}
{const _c=cekil;cekil=async function(){const g=S?.g,b=S?.bit;await _c();if(g?.sk&&!b&&!S){BSKG=[];if(g.sk==='yardim')bskDus(g.o);etkKur();hud();kaydet()}}}
/* esir: iyilik gördü, köye daha kolay gelir ama yine kendi karar verir */
async function bskEsir(){const p=hkYeni(G.kyn.s);p.h=38;p.cg=G.gun;const c=await kart(p.ad,`Çadırın arkasında bağlı biri çıktı, ${p.is}. ${yeni('skes',BSKES)}`,[['Köyüme gel, yerin hazır','','nar'],['Yolun açık olsun',cip('▲ Nam','i'),'alt']]);if(c){san('nam',2);return}await hkCagir(p)}
/* ---------- kale ---------- */
function bskDon(q){if(q.as)(G.kyn?.ic!=null?G.kyn.ev.as:G.as).push(q.as);else{const a=G.kyn?.al.find(a=>a.i===q.i);if(a)delete a.nb}}/* kcTik y0'ı kapatır, işine döner */
function bskDus(k){for(const q of k.nob)bskDon(q);k.nob=[];k.b=0;k.sl=null;k.ks=0;k.n=ri(7,10)}
async function bskNob(k){const L=await bskSec(`${k.ad}, kim nöbet tutsun?`,4-k.nob.length,1);for(const q of L){if(q.as)G.as=G.as.filter(a=>a!==q.as);else{const a=G.kyn.al.find(a=>a.i===q.i);kcCik(q.i);a.nb=1}k.nob.push(q)}if(L.length){ses('davul');pop(`${L.length} nöbetçi kaleye girdi`,'#9df0ab')}etkKur();hud();kaydet()}
async function bskKale(k){for(;;){const D=[...(k.ks?[['al',`${k.ks} altını al`,'Yoldan geçenler bıraktı','nar']]:[]),...(k.nob.length<4?[['nob','Nöbetçi koy',`${k.nob.length}/4`,k.ks?'alt':'nar']]:[]),['git','Çık','','alt']];
 const c=await kart(k.ad,k.nob.length?'':'İçeride yalnız bir karga var. O da nöbet tutmuyor.',D.map(d=>d.slice(1)),k.nob.map(q=>[`<div class="kcr"><b>${q.as?q.as.ad:KYA[q.i].ad}</b><small>${q.as?ASKT[q.as.t].ad:KYA[q.i].is}</small></div>`,'Geri çağır']),'kcs');
 if(c>=100){const q=k.nob[c-100];bskDon(q);k.nob=k.nob.filter(a=>a!==q);etkKur();hud();kaydet();continue}const d=D[c][0];if(d==='git'){H.gec=5;return}if(d==='al'){kazan(k.ks);k.ks=0;paraUc();ses('altin');kaydet()}else await bskNob(k)}}
/* ---------- gün ---------- */
function bskGun(){if(!G||SHD||GR)return;const k=G.sk?.k;if(k?.b){const n=k.nob.length;if(k.sl&&S?.g?.o!==k){/* kendin yetişmedin */const s=k.sl,ka=Math.random()<kl((bskNobG(k)+2)/(s.n*.8),.1,.95);for(const q of k.nob)if(!q.as){kcOgr(KYA[q.i],4,.15);kcOgr(KYA[q.i],0,.12)}if(ka){k.sl=null;k.sg=G.gun+ri(1,3);k.ks=Math.min(90,k.ks+s.n*3);haber(`${k.ad} dayandı, ${s.n} eşkıya geldiği gibi gitti`,'#9df0ab')}else{bskDus(k);haber(`${k.ad} düştü. Nöbetçiler sağ salim döndü`,'#ff9aa8')}}
  else if(!n){if(Math.random()<.3){bskDus(k);haber(`${k.ad} boştu, eşkıya yine yerleşti`,'#ff9aa8')}}
  else{k.ks=Math.min(90,k.ks+3+2*n);if(G.gun>=k.sg&&!k.sl){k.sl={n:kl(ri(4,7)+Math.floor(olG()/30),4,11)};ses('davul');haber(`${k.sl.n} eşkıya ${k.ad} önünde! Yetişirsen beraber savaşırsınız`,'#ff9aa8')}}if(mod==='harita')etkKur()}bskKur()}
{const _g=gunDon;gunDon=function(){const r=_g.apply(this,arguments);bskGun();return r}}
/* ---------- kervan yolları ---------- */
const bskYolda=(P,q,r)=>{for(let i=1;i<P.length;i++){const[a,b]=P[i-1],[c,d]=P[i],L=(c-a)**2+(d-b)**2||1,u=kl(((q.x-a)*(c-a)+(q.z-b)*(d-b))/L);if(Math.hypot(a+(c-a)*u-q.x,b+(d-b)*u-q.z)<r)return 1}return 0};
{const _k=kynCikar;kynCikar=function(k,...a){const r=_k(k,...a),g=G.sk;if(!g)return r;const P=kynYol(k.fr,k.to,k.yo).p,K=g.k;if(k.ol&&(g.tm>=G.gun||K?.b&&K.nob.length&&bskYolda(P,K,26)&&Math.random()<.35+.12*K.nob.length))k.ol=0;else if(!k.ol&&G.kyn.ay>4&&g.tm<G.gun&&g.y.some(q=>bskYolda(P,q,20))&&Math.random()<.25)k.ol=k.t0+(k.t1-k.t0)*rr(.25,.7);return r}}
/* ---------- haritada ---------- */
const bskL=()=>G?.sk&&!SHD&&!kynIc()?[...G.sk.y,...(G.sk.k?[G.sk.k]:[])]:[],bskYakin=()=>mod==='harita'?bskL().find(o=>Math.hypot(o.x-G.x,o.z-G.z)<2.6):null,bskAd=o=>o.t==='kale'?o.ad:'Eşkıya yatağı';
let bskY=null;
{const _a=haritaAdim;haritaAdim=function(dt){const h2=H.hedef;_a(dt);if(mod!=='harita')return;if(h2?.sk&&!H.hedef&&!kilit&&Math.hypot(h2.x-G.x,h2.z-G.z)<1.6){const o=bskYakin();if(o){bskIn(o);return}}const y=bskYakin();if(y!==bskY){bskY=y;hud()}}}
{const _h=hud;hud=function(...a){const r=_h(...a),o=!kilit&&$('panel').hidden&&!H.git&&bskYakin();if(o)$('sag').insertAdjacentHTML('afterbegin',B('skgir',o.b?o.sl?'Yardıma koş':'Kaleye gir':'Yaklaş','class="nar"'));return r}}
EY.skgir=()=>{const o=bskYakin();if(o)return bskIn(o)};
{const _e=etkKur;etkKur=function(){_e();if(mod!=='harita')return;for(const o of bskL()){const b=document.createElement('button');b.className='et yer gz';b.innerHTML=`${bskAd(o)}<small>${o.b?o.sl?'Saldırı altında!':o.nob.length?o.nob.length+' nöbetçin var':'Senin, ama boş':o.n+' eşkıya'}</small>`;b.onclick=()=>hedefTik({sk:1,ad:bskAd(o),x:o.x,z:o.z});$('etk').append(b);ETK.push({x:()=>o.x,z:()=>o.z,y:()=>yk(o.x,o.z)+(o.t==='kale'?3.1:2.2),b})}}}
function bskBayrak(M,x,y,z,b,c){const Z=KAM.Z;ek('sil',nd(M,x,y,z),.1*b,2.2*b,.1*b,0x4a3020,5);ek('evk',nd(M,x+.5*b,y+1.35*b,z,sin(Z*2.4+x)*.14),.95*b,.7*b,.06*b,c,12)}
const bskRen=o=>o.b?KR[G.kyn?.s]?.c??0xf2a51a:0x26201e;
/* kale: sırtı size dönük üç duvar, dört burç, biri yıkık */
function bskKaleCiz(M,o){const T=0xb79f7c,K=0x9a8464;for(const e of[-1,1]){ek('kutu',nd(M,e*1.5,-.3,0),.34,1.35,2.8,T,8);for(let i=0;i<5;i++)ek('kutu',nd(M,e*1.5,1.05,-1.1+i*.55),.36,.2,.26,K,8);ek('kutu',nd(M,e*.98,-.3,1.4),.95,1.3,.34,T,8)}ek('kutu',nd(M,0,-.3,-1.4),2.8,1.35,.34,T,8);ek('kutu',nd(M,0,.72,1.4),1.1,.32,.36,K,8);ek('kutu',nd(M,0,0,1.33),.9,.72,.1,0x2a1c14);
 for(const[x,z,h2]of[[-1.5,-1.4,2.1],[1.5,-1.4,1.25],[-1.5,1.4,1.95],[1.5,1.4,1.95]]){ek('sil',nd(M,x,-.4,z),.86,h2+.4,.86,T,8);if(h2>1.5){ek('sil',nd(M,x,h2,z),1.02,.16,1.02,K,8);for(let i=0;i<6;i++)ek('kutu',nd(M,x+sin(i*1.047)*.42,h2+.16,z+cos(i*1.047)*.42,i*1.047),.2,.18,.14,K,8)}else for(let i=0;i<4;i++)ek('kutu',nd(M,x+.55+h(i+3)*.7,-.1,z-.5+h(i+9)*1.1,i),.3,.26,.24,K,8)}
 ek('kap',nd(M,-.3,0,-.5),1.1,.85,1,0x8a745a,8);bskBayrak(M,-1.5,1.95+.15,-1.4,.75,bskRen(o))}
function bskCadir(M,x,z,b,c,r){ek('siv',nd(M,x,0,z,r),1.5*b,1.35*b,1.5*b,c,12);ek('siv',nd(M,x+sin(r)*.5*b,0,z+cos(r)*.5*b,r),.55*b,.7*b,.5*b,0x1c1410);ek('sil',nd(M,x,1.2*b,z,r,.2),.05*b,.4*b,.05*b,0x5a3a22,5)}
function bskYatakCiz(M,b=1){[[-1.05,-.45,1,0x5b4636,.5],[.95,-.6,1.1,0x6e2f2a,-.4],[0,-1.35,.95,0x4c4a3c,0]].forEach(([x,z,s,c,r])=>bskCadir(M,x*b,z*b,s*b*.85,c,r));for(let i=0;i<11;i++){const a=2.35+i*.41;ek('siv',nd(M,sin(a)*2.05*b,-.1,cos(a)*1.95*b,i,(h(i)-.5)*.3),.17*b,(.75+h(i+5)*.3)*b,.17*b,0x5a4028,5)}ek('kutu',nd(M,1.15*b,0,.55*b,.5),.5*b,.36*b,.36*b,0x8a5a30,5);ek('sil',nd(M,-1.1*b,0,.65*b),.34*b,.42*b,.34*b,0x9a5a34,12);bskBayrak(M,-.35*b,0,-.75*b,.95*b,0x26201e);for(let i=0;i<4;i++)ek('sil',nd(M,0,.05*b,.35*b,i*.8,1.45),.09*b,.55*b,.09*b,0x3a2416,5)}
function bskAtes(x,y,z,b){const Z=KAM.Z;ek('siv',nd(I,x,y,z,Z*2),.3*b,(.42+sin(Z*11)*.07)*b,.3*b,0xff9a2e,6);ek('siv',nd(I,x,y,z,-Z*3),.18*b,(.3+sin(Z*14)*.05)*b,.18*b,0xffe07a,6);pl(x,y+.4*b,z,1.5*b);if(Math.random()<.1)pt(x,y+.5*b,z,rr(-.05,.15)*b,rr(.5,.9)*b,0,1.8,.24*b,0x6a625c,.45,-.05)}
{const _c=ulkeHaritaCiz;ulkeHaritaCiz=function(){_c();const D=H.D,b=D>60?Math.min(1.7,D/60):1;for(const o of bskL()){const y=yk(o.x,o.z),M=nd(I,o.x,y,o.z,0,0,0,.62*b);if(o.t==='kale'){bskKaleCiz(M,o);if(o.sl)for(let i=0;i<3;i++)bskAtes(o.x-.9*b+i*.9*b,y,o.z+1.5*b,.7*b)}else{bskYatakCiz(M);bskAtes(o.x,y+.05,o.z+.22*b,.62*b)}}}}
/* ---------- savaşta arkadaki yer ---------- */
{const _c=savasCiz;savasCiz=function(...a){const g=S?.g;if(g?.sk){/* savaş kamerası hep yandan, bu yana bakar */const x=-21,z=-12,y=yk(x,z);if(g.sk==='yatak'){bskArka(x,y,z)}else bskKaleCiz(nd(I,x-3,y,z-2,0,1.02,0,5.4),g.o)}return _c(...a)}}
function bskArka(x,y,z){bskYatakCiz(nd(I,x,y,z,0,1.02,0,3));bskAtes(x+1.4,y+.1,z+.9,2.4)}
setTimeout(()=>{const z=setInterval(()=>{if(G&&!MNU&&!GR&&!window.KYT){clearInterval(z);bskKur()}},1500)},3000);
