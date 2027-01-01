/* Fermanlar: krallar yazar, tellal getirir, halk konuşur. Etkisi küçük ve kısa sürer.
   G.fr={i:ilk ferman okundu mu, s:son fermanın günü, a:[{k,n,g,b,o}], g:[görülen krallıklar], as, tv, tv2}
   ek: ekmek fiyatına eklenen altın, m ve c: bir malın o ülkedeki fiyat çarpanı */
const FRM={
 tuz:[
  {ek:-1,t:'Üç gecedir sarayıma ekmek kokusu gelmiyor. Una konan vergiyi indirdim. Koku yine gelmezse fırıncıları indireceğim.',e:'Un vergisi indi'},
  {ek:1,t:'Sarayın yanındaki fırın dün gece şarkı söyledi. Uyuyamadım. Una vergi koydum. Şarkı söylemeyen fırıncı da ödeyecek, kimin söylediğini bulamadık.',e:'Una vergi geldi'},
  {m:'hali',c:1.1,t:'Halı satan herkes, sattığı halının kimin olduğunu önce soracak. Bu ferman kimse için yazılmadı. Bir kişi kendini biliyor.',e:'Halıcılar temkinli, halı pahalandı'},
  {m:'sabun',c:.9,t:'Elçiler yıkanmadan huzura çıkıyor. Sabundan vergiyi kaldırdım. Elçilerden kaldırmadım.',e:'Sabun vergisi kalktı'},
  {t:'Bundan sonra bana “uzun ömürler” demeyin. Ne kadar uzun olduğunu söyleyin.'},
  {t:'Dün yazdığım ferman yanlış anlaşılmış. Bugünkü de yanlış anlaşılacak. Yarınkini bekleyin.'}],
 can:[
  {ek:-1,t:'Ambarda fareler toplantı yapıyor. Çoğunluk onlarda. Unu halka ucuza açtım, fareler kendine başka iş bulsun.',e:'Ambar açıldı, ekmek ucuzladı'},
  {m:'bakir',c:1.12,t:'Büyük çan çatladı. Yenisi dökülene kadar bakırı ben alıyorum. O güne kadar saati bana sorun, tahmin ederim.',e:'Beylik bakır topluyor, bakır pahalandı'},
  {m:'cam',c:.9,t:'Çan her çaldığında şehirde bir cam kırılıyor. Camdan vergiyi kaldırdım. Çanı kaldırmam.',e:'Cam vergisi kalktı'},
  {ek:1,t:'Fırıncılar ekmeği çan şeklinde yapmış. Beğendim. Beğendiğim her şeye vergi koyarım.',e:'Ekmeğe vergi geldi'},
  {t:'Dün bir çan kendi kendine çaldı. Kim yalan söylediyse gelsin. Kızmayacağım. Çan yine çalarsa kızacağım demektir.'},
  {t:'Adımı Tokmak koyan babama kırgın değilim. Bu ferman bunu duyurmak içindir.'}],
 sus:[
  {m:'kagit',c:1.12,t:'(Bu fermanda yazı yok. Altta bir el işareti çizilmiş. Dilmaç çevirmiş: “Çok konuşuluyor. Yazın.”)',e:'Herkes yazışıyor, kâğıt pahalandı'},
  {ek:-1,t:'(Bir somun ekmek çizilmiş, yanında bir gülümseme. Dilmaç çevirmiş: “Çıtır ekmek yasağı kalktı. Yumuşağını sevmemiştim.”)',e:'Ekmek yasağı kalktı, ekmek ucuzladı'},
  {m:'ipek',c:.9,t:'(Bir ayak çizilmiş, altında hiç ses yok. Dilmaç çevirmiş: “İpek hışırdamaz. Vergisi kalktı. Herkes ipek giysin, sessizce.”)',e:'İpek vergisi kalktı'},
  {ek:1,t:'(Açık bir ağız çizilmiş, üstü karalanmış. Dilmaç çevirmiş: “Çiğnerken ses çıkıyor. Ekmeğe vergi.”)',e:'Ekmeğe vergi geldi'},
  {t:'(Boş bir kâğıt. Dilmaç üç gün baktı. “Çok ağır konuşmuş,” dedi.)'},
  {t:'(Bir kuş çizilmiş. Dilmaç çevirmiş: “Bahçedeki kuşa kimse dokunmasın. Onunla anlaştık.”)'}],
 dokuz:[
  {m:'cay',c:.9,t:'Dokuzumuz da çay istedik. Tarihte ilk kez aynı şeyi istedik. Çayın vergisi bu şerefe kalktı.',e:'Çay vergisi kalktı'},
  {ek:-1,t:'Beşimiz ekmek ucuzlasın dedi, dördümüz pahalansın dedi. Ucuzladı. Dördümüz küs, ekmek almıyoruz, size daha çok kalır.',e:'Ekmek ucuzladı'},
  {ek:1,t:'Beşimiz ekmek pahalansın dedi. Dün ucuzlasın diyenlerden biri uyuyakalmış, elini yanlış kaldırmış. Ferman fermandır.',e:'Ekmek pahalandı'},
  {m:'baharat',c:1.1,t:'Meclis çorbasına baharat gerekiyor. Dokuz ayrı çorba pişiyor. Çarşıda baharat kalmayabilir.',e:'Meclis baharat topluyor, baharat pahalandı'},
  {t:'Bu fermanın ne hakkında olacağına karar veremedik. Yine de mühürledik, mum ısınmıştı.'},
  {t:'Dokuzuncu üyemiz kayıp. Bulan geri getirmesin, önce sorsun. Belki böyle iyiyiz.'}]};
/* halkın lafı */
const FRL_={az:['Ekmek ucuzlamış! İki tane alıp birini koklayacağım.','Kaç yıldır ekmeğe bakardım. Bugün o da bana baktı.','Yaşasın! Yarın yine değişir ama bugün yaşasın.','Hanıma söyleyin, misafir çağırabilir. İki kişi. Zayıf olsunlar.'],
 cok:['Ekmek yine çıkmış. Kendisi değil, fiyatı.','Ben zaten kabuğunu seviyordum. Sadece onu alırım.','Bu ay ekmeği uzaktan seveceğiz.'],
 mal:['Bir fermanla fiyat değişiyor. Ben evde sofrayı değiştiremiyorum.','Tüccarlar şimdiden başka türlü gülüyor.','Yarın bunu herkes biliyor olacak. Bugün akıllı olan biziz.'],
 bos:['Ne dedi şimdi? Alkışlayalım, belki iyidir.','Mührü güzeldi ama.','Bunu da yazdılarsa kâğıt boldur.']};
const KRL={tuz:['Kraliçe her şeyi iki kere yazdırır, bir kere okur. O yüzden hep ikincisi geçerli.','Halısı çalınmış diyorlar. Biz halısı olduğunu bile bilmiyorduk.'],
 can:['Burası Çan Beyliği. Yalan söyleme, çan çalar. Rüzgârda da çalar, o gün hiç konuşma.','Tokmak Bey iyi adamdır. Adı öyle, kendisi vurmaz.'],
 sus:['Burada Han’ın adını söylemeyiz. Bilmiyoruz çünkü.','Yavaş konuş. Saray duyarsa bir şey çizer.'],
 dokuz:['Dokuz hükümdarımız var. Birini sevmezsen yarını bekle.','Meclis bugün anlaştı diyorlar. Sebebini araştırıyorlar.']};
let TLL=0;/* tellal ve fermanlar kapalı, geri istenirse 1 */const frT=()=>G.fr??={i:0,s:0,a:[],g:[]},frB=q=>FRM[q.k][q.n],frAk=s=>{if(!TLL)return[];const k=G.ulke?.[s];return k&&G.fr?G.fr.a.filter(q=>q.k===k&&q.b>G.gun):[]};
function frEk(s){let t=0;for(const q of frAk(s))t+=frB(q).ek||0;return t}
function frFiy(s,m){let c=1;if(G.fr?.a.length)for(const q of frAk(s))if(frB(q).m===m)c*=frB(q).c;return c}
const frOkunmadi=s=>frAk(s).find(q=>!q.o);
/* ---------- her gün ---------- */
function frGun(){const f=frT();f.a=f.a.filter(q=>q.b>G.gun);if(!f.i||GR)return;f.ar??=ri(5,8);if(G.gun-f.s<f.ar)return;const l=Object.keys(FRM).filter(k=>Object.values(G.ulke).includes(k)&&!f.a.some(q=>q.k===k));if(!l.length)return;const k=sec(l),n=FRM[k].indexOf(yeni('frm'+k,FRM[k]));f.a.push({k,n,g:G.gun,b:G.gun+5,o:0});f.s=G.gun;f.ar=ri(6,10);haber(`${KR[k].ad}: ${KR[k].reis} yeni bir ferman yazdı`);if(mod==='sehir'&&!KN&&!KL&&G.ulke[G.sehir]===k)frTaz()}
/* ---------- mühürlü kâğıt ---------- */
const frRenk=k=>'#'+KR[k].c.toString(16).padStart(6,'0'),frMuh=k=>`<i class="muh" style="--m:${frRenk(k)}">${KR[k].ad[0]}</i>`;
function frKagit(html,dug){const p=kart('','',dug,[],'frm'),d=document.createElement('div');d.className='ferm';d.innerHTML=html;$('kart').prepend(d);return p}
async function frOku(q,s,ilk){frTopla();const f=frB(q),R=KR[q.k],e0=ekm0(s),e1=Math.max(1,e0+(f.ek||0));ses('tik');
 await frKagit(`<div class="kpl"><b>${R.ad}</b>${frMuh(q.k)}<small>${R.reis} mühürledi</small></div>`,[['Mührü kır']]);ses('vur');
 const et=f.ek?`${f.e}: ekmek ${e0} altından ${e1} altına`:f.m?f.e:'';
 await frKagit(`<h3>${q.k==='sus'?'Ferman':`Ben, ${R.reis}`}</h3><p>${f.t}</p>${et?`<p class="et2">${et}. Son günü ${tarih(q.b-1)}.</p>`:''}<div class="alt2"><small>${tarih(q.g)} ${yilG(q.g)}</small>${frMuh(q.k)}</div>`,[[ilk?'Halka oku':'Katla, geri ver']]);
 q.o=1;const t=f.ek<0?'az':f.ek>0?'cok':f.m?'mal':'bos';ses(t==='cok'?'kotu':'zafer');xpKat(8);await frSevin(t);if(t==='az')for(const w of HALK)if(Math.hypot(w.x-P.x,w.z-P.z)<18)w.sev=KAM.Z+4.5;frSoyle([yeni('frl'+t,FRL_[t]),yeni('frl'+t,FRL_[t])]);if(et){G.hbr.unshift([G.gun,`${R.ad}: ${kc(et)}`]);G.hbr.length=Math.min(G.hbr.length,16)}kaydet()}
/* ferman okunurken halk çevreye toplanır, haberi duyunca sevinir ya da homurdanır */
let FRK=null;
function frTopla(){if(mod!=='sehir'||IC||!P)return;const c=KN?.nx!=null?[(P.x+KN.nx)/2,(P.z+KN.nz)/2]:[P.x,P.z],l=[];for(let i=0;i<46&&l.length<16;i++){const a=i*2.4,r=2.7+(i%3)*.95+h(i)*.4,x=c[0]+sin(a)*r,z=c[1]+cos(a)*r;if(PS&&planAc(x,z)<.35||KUT.some(k=>abs(k[0]-x)<k[2]+.35&&abs(k[1]-z)<k[3]+.35)||CRP.some(q=>Math.hypot(q[0]-x,q[1]-z)<q[2]+.35)||l.some(q=>Math.hypot(q.x-x,q.z-z)<.95))continue;l.push({x,z,a,g:i*.07%1.1})}FRK={c,l,s:KAM.Z,t:0,m:0,gt:0}}
function frHalk(){const k=FRK;if(!k)return;const Z=KAM.Z;if(mod!=='sehir'||IC||k.gt&&Z-k.gt>2.6){FRK=null;return}k.l.forEach((q,i)=>{const u=ys(0,1.7,Z-k.s-q.g),g=k.gt?ys(0,2.4,Z-k.gt):0,R=(1-u)*7+g*8,x=q.x+sin(q.a)*R,z=q.z+cos(q.a)*R,y=PS&&planAc(x,z)<-.2;if(y||k.m&&!k.gt&&k.a8!=null&&cos(q.a-k.a8)>.72)return;const yr=u<1||g>0,sv=k.m&&!k.gt&&k.t!=='cok',ko=k.m&&!k.gt&&k.t==='cok',s=q.x*7+i;
 insan(x,sv?abs(sin((Z-k.m)*7+i*1.3))*.16:0,z,Math.atan2(k.c[0]-x,k.c[1]-z)+(g?PI:0),{...KIMV(i+1),f:Z*8+i,w:yr?.8:0,...(i%5===4?{s:.74}:{}),...(sv?{an:'sevin',at:(Z*.75+i*.37)%1,konus:sin(Z*8+i)>0}:ko?{basy:sin(Z*6+i)*.35,kol:-.9,dir:-1.5,konus:sin(Z*5+i)>.2}:yr?{}:{kol:-.4,dir:-.6,basy:sin(Z*.8+s)*.12})})});
 if(k.m&&!k.gt&&KN)oyuncu(P.x,0,P.z,P.ry,k.t==='cok'?{}:{an:'sevin',at:(Z*.75)%1});
 if(k.m&&!k.gt&&k.t!=='cok'&&Math.random()<.6){const q=k.l[Math.floor(Math.random()*k.l.length)];if(q)pt(q.x+rr(-.3,.3),2.2,q.z+rr(-.3,.3),rr(-.5,.5),rr(1,2.2),rr(-.5,.5),1.1,.07,sec([0xffc52e,0xe8345a,0x3aa39d,0xfff4d8]),1,3)}}
function frSevin(t){const k=FRK;if(!k)return Promise.resolve();return new Promise(r=>{k.t=t;k.m=KAM.Z;k.s=Math.min(k.s,KAM.Z-3);if(!canliS){k.gt=KAM.Z;return r()}kilit++;$('kart').hidden=true;KAM.zip=1;ses(t==='cok'?'kotu':'zafer');let b=0;const son=()=>{if(b)return;b=1;clearTimeout(z);removeEventListener('pointerdown',son,true);removeEventListener('keydown',son,true);if(FRK===k)k.gt=KAM.Z;KAM.zip=1;kilit--;hud();r()},z=setTimeout(son,3800);setTimeout(()=>{if(!b){addEventListener('pointerdown',son,true);addEventListener('keydown',son,true)}},400);hud()})}
/* ---------- tellal ---------- */
let TEL=null,FRT=0,FRS=0,FRQ=[],FRQt=0;
const frSoyle=l=>{FRQ=l.slice();FRQt=.8};
const TELG={k:0xb5852e,ku:0x8c1c30,b:'s',bk:0xb8143a,sak:0x5a3820,ten:1};
function telCiz1(x,z,ry,o={}){const Z=KAM.Z,vur=sin(Z*7);koylu(x,0,z,ry,1,{...TELG,kol:-1+vur*.3,dir:-1.1,kol2:-1-vur*.3,dir2:-1.1,basy:sin(Z*.8)*.25,...o});ANK=rel(x,z);const m=nd(I,x+sin(ry)*.44,.92,z+cos(ry)*.44,0,ry);ek('sil',m,.6,.42,.6,0x8a2430,12);ek('sil',nd(m,0,.42,0),.62,.05,.62,0xf0e4c8,12);ek('sil',nd(m,0,-.03,0),.64,.06,.64,0xd9a53c,7);ANK=null}
function frCiz(){if(TEL)telCiz1(TEL.x,TEL.z,TEL.ry,{f:TEL.f,w:TEL.v?.9:0,konus:kilit>0});const y=YER.find(q=>q.tel);if(y&&!geceMi()&&Math.hypot(y.nx-P.x,y.nz-P.z)<48)telCiz1(y.nx,y.nz,y.ry,{konus:KN===y&&KAM.Z<konusT})}
/* oyuncuya yakın, önü açık bir nokta */
function frNokta(a,b){let e=null,m=-9;for(let i=0;i<60;i++){const t=rr(0,PI*2),d=rr(a,b),x=P.x+sin(t)*d,z=P.z+cos(t)*d;if(planAc(x,z)<.9||!plAcik(P.x,P.z,x,z)||CRP.some(c=>Math.hypot(c[0]-x,c[1]-z)<c[2]+.7))continue;const on=-(sin(t)*sin(P.az)+cos(t)*cos(P.az));if(on>m){m=on;e=[x,z]}}return e}
function frGel(){const q=frNokta(9,15)||frNokta(4,9)||[P.x+1.8,P.z-1.8];TEL={x:q[0],z:q[1],ry:Math.atan2(P.x-q[0],P.z-q[1]),f:0,v:1,t:0};ses('davul');balon(TEL.x,2.9,TEL.z,'Duyduk duymadık demeyin! Şey… bir şeydi.',4,'','tel');HALK.slice().sort((a,b)=>Math.hypot(a.x-P.x,a.z-P.z)-Math.hypot(b.x-P.x,b.z-P.z)).slice(0,7).forEach((w,i)=>{const a=i*.9+P.ry+1.2,x=P.x+sin(a)*4.2,z=P.z+cos(a)*4.2;if(planAc(x,z)>.6){w.tx=x;w.tz=z;w.b=0;w.duk=0}})}
async function frIlk(){const f=frT();if(f.i||FRS)return;FRS=1;kilit++;if(!TEL)frGel();if(Math.hypot(TEL.x-P.x,TEL.z-P.z)>3.2){const q=frNokta(1.9,2.6);if(q){TEL.x=q[0];TEL.z=q[1]}}TEL.v=0;TEL.ry=Math.atan2(P.x-TEL.x,P.z-TEL.z);P.ry=TEL.ry+PI;P.w=0;balSil('tel');KN={id:'tel',ad:'Tellal',nx:TEL.x,nz:TEL.z,ry:TEL.ry,r:3,tel1:1};konusT=KAM.Z+3;kilit--;
 await kart('Tellal','Davulu susturdu, elindeki kâğıdı sana uzattı. “Ezberlemiştim, unuttum. Senin okuman var mı?”',[['Ver, ben okurum']]);const k=G.ulke.halep,n=FRM[k].findIndex(q=>q.ek<0),q={k,n,g:G.gun,b:G.gun+5,o:0};await frOku(q,'halep',1);f.a.push(q);f.i=1;f.s=G.gun;f.ar=ri(5,8);KN=null;FRS=0;TEL.git=KAM.Z+9;hud();kaydet()}
function frAdim(dt){if(GR){TEL=null;FRT=0;FRQ=[];return}if(!TLL){TEL=null;const f0=frT();if(!f0.i){f0.i=1;f0.s=G.gun}}
 if(FRQ.length&&!kilit&&(FRQt-=dt)<0){const w=HALK.filter(w=>{const d=Math.hypot(w.x-P.x,w.z-P.z);return d>1.6&&d<15}).sort((a,b)=>Math.hypot(a.x-P.x,a.z-P.z)-Math.hypot(b.x-P.x,b.z-P.z))[0];if(w){const l=FRQ.shift();w.b=5;w.ry=Math.atan2(P.x-w.x,P.z-w.z);balon(w.x,2.75,w.z,l,3+l.length*.06,'','frl');FRQt=5}else FRQt=1}
 const f=frT();if(f.i){if(TEL&&KAM.Z>(TEL.git||0)&&Math.hypot(TEL.x-P.x,TEL.z-P.z)>7||G.sehir!=='halep')TEL=null;return}
 if(f.ge&&!G.ist.sefer)return;if(G.ist.sefer>0&&!(f.ge&&G.gun<16)){f.i=1;f.s=G.gun;return}if(G.sehir!=='halep'||geceMi()||kilit||KL||KG||!$('panel').hidden)return;
 if(!TEL){FRT+=dt;if(FRT>(yukN()?4:150))frGel();return}
 const dx=P.x-TEL.x,dz=P.z-TEL.z,d=Math.hypot(dx,dz);TEL.t+=dt;TEL.ry=Math.atan2(dx,dz);if(d<2.1||TEL.t>9){frIlk();return}TEL.v=1;TEL.x+=dx/d*3.6*dt;TEL.z+=dz/d*3.6*dt;TEL.f+=dt*9;const o={x:TEL.x,z:TEL.z};carp2(o,.5);plSinir(o,.5);TEL.x=o.x;TEL.z=o.z;if((TEL.d=(TEL.d||0)+dt)>1.6){TEL.d=0;ses('davul')}}
/* sonraki fermanlarda tellal kapının yanında bekler */
function frYeri(){if(!PS)return null;if(PLT?.fry)return PLT.fry;planEv();const dol=[];for(const o of[PS.yer,PS.ky,PS.olay,PS.iz,PS.gc])for(const k in o||{})dol.push(o[k]);for(const o of[PS.sk,PS.soh,PS.fn])for(const q of o||[])dol.push(q);for(const e of dkEvler())dol.push([e.x+e.s*1.5,e.z+e.c*1.5]);const k=kbYeri();if(k)dol.push(k);let b=null,m=1e9;for(let x=-12;x<=12;x+=.8)for(let z=13;z<=30;z+=.8){if(abs(x)<2.6||plSdf(x,z)>-1.2||dol.some(q=>Math.hypot(q[0]-x,q[1]-z)<3)||Math.hypot(x-CSM[0],z-CSM[1])<5.4||Object.values(PS.mod).some(q=>Math.hypot(q[0]-x,q[1]-z)<5)||Math.hypot(abs(x)-4.4,z-(x<0?17:11.5))<2.8||Math.hypot(x-3,z-20.4)<3)continue;const v=Math.hypot(x+3.6,z-23);if(v<m){m=v;b=[x,z]}}return PLT.fry=b}
function frYerL(s){if(geceMi()||!frOkunmadi(s))return[];const q=frYeri();return q?[{id:'tel',ad:'Tellal',nx:q[0],nz:q[1],ry:Math.atan2(-q[0],8),dg:'Fermanı oku',f:frGor,tel:1,r:3.3}]:[]}
function frTaz(){YER=YER.filter(y=>!y.tel).concat(frYerL(G.sehir));yakin=null;etkKur();hud()}
async function frGor(){const q=frOkunmadi(G.sehir);if(q){await kart('Tellal',yeni('tell',['“Bunu üç kere bağırdım, dördüncüsünde sesim gitti. Al, sen oku.”','“Okuma bilmem ama mührü tanırım. Bu mühür sinirli.”','“Bugün kimse dinlemedi. Davula kızıyorlar, kâğıda da.”','“Dün yanlış fermanı okudum, bir köy taşındı. Bugün sen oku.”']),[['Ver bakayım']]);await frOku(q,G.sehir)}KN=null;frTaz()}
SIM.tel=['#8a2430','M5 8h14v8H5zM5 8l7 4 7-4M8 4l3 3M16 4l-3 3'];
/* ---------- şehre varınca, sınırda, tezgâhta ---------- */
function frVar(s){const f=frT(),k=G.ulke[s];if(KRL[k]&&!(f.g??=[]).includes(k)){f.g.push(k);frSoyle(KRL[k]);FRQt=7}if(!geceMi()&&frOkunmadi(s))setTimeout(()=>mod==='sehir'&&pop('Kapının yanında bir tellal var, elinde mühürlü kâğıt','#ffe29a'),canliS?2500:0)}
let SNR=null;
function frSinir(dt){if(!SNR||SNR.o!==G)SNR={o:G,k:sahip(G.x,G.z),t:0,b:null,s:0};SNR.t+=dt;if(SNR.t<.4)return;SNR.t=0;const f=frT(),k=sahip(G.x,G.z);if(k===SNR.k)SNR.b=null;else if(SNR.b!==k||SNR.b===null&&!SNR.n){SNR.b=k;SNR.n=1}else{SNR.k=k;SNR.b=null;SNR.n=0;if(k&&KR[k]){const y=!(f.sn??=[]).includes(k);if(y)f.sn.push(k);ses('gum');pop(`Buradan ötesi ${KR[k].ad}`,'#ffe29a','hbr');if(y&&k!=='ben')pop(`Başında ${KR[k].reis} var`,'#ffffff','hbr')}else pop('Buradan ötesi kimsenin değil','#ffe29a','hbr')}
 /* ilk yolda karşıdan kendi ülkenin askerleri gelir */
 if(!G.kyn&&G.ist.sefer===(f.ge?1:0)&&!f.as&&H.git&&H.yol&&H.i>H.yol.length*.22){f.as=1;const q=H.yol[Math.min(H.yol.length-1,H.i+7)];grupEkle('ordu');Object.assign(G.grup.at(-1),{x:q[0],z:q[1],hx:q[0],hz:q[1],k:G.ulke.halep,hs:'halep',n:12})}}
/* ilk iki alışverişte tüccar yol gösterir */
async function frTuyo(s,m,ad,al){const f=frT();if(al&&G.ist.sefer===0&&!f.tv){const t=Object.keys(SEH).filter(x=>x!==s&&SEH[x].i[m]).sort((a,b)=>Math.hypot(SEH[a].x-SEH[s].x,SEH[a].z-SEH[s].z)-Math.hypot(SEH[b].x-SEH[s].x,SEH[b].z-SEH[s].z)),h2=t.includes('tebriz')&&s==='halep'?'tebriz':t[0];if(!h2)return;const kt=carpan(h2,m)/carpan(s,m);if(kt<1.4)return;f.tv=h2;gordum(h2,m,'s',fair(h2,m));await kart(ad,`“Bunu ${SEH[h2].ad}’${EKD[h2]} ${kt>1.8?'neredeyse iki katına':'epey pahalıya'} alırlar,” dedi. “Ben götürmem. Devem yolu sever, ben sevmem.”`,[['Aklımda']])}
 else if(!al&&G.ist.sefer===1&&!f.tv2&&s!=='halep'){const l=Object.keys(SEH[s].u).filter(x=>SEH.halep.i[x]&&!MAL[x].z);f.tv2=1;if(!l.length)return;const x=l[0];gordum('halep',x,'s',fair('halep',x));await kart(ad,`“Eli boş dönme. Burada ${kc(MAL[x].ad)} ucuzdur, Halep’te peşine düşerler. Develerin de boş yürürken canı sıkılır.”`,[['Bakarım']])}}
function frIpucu(){if(G.ist.sefer)return'';if(!yukN())return G.fr?.ge?'Sarı okları izle, kumaşçı seni çağırıyor':'Kumaşçıya yürü, burada kumaş ucuz';const t=G.fr?.tv;return t?`Malın ${SEH[t].ad}’${EKD[t]} pahalı. Kapıdan yola çık`:''}
/* fırıncı ve defter */
function frFir(s){const e=frEk(s);return e<0?'“Vergi indi, ekmek ucuzladı. Herkes bana teşekkür ediyor. Ben de kendime ediyorum, ne yaptığımı bilmeden.”':e>0?'“Fermanı ben yazmadım. Yine de herkes bana bakıyor. Yüzüm ferman gibi demek.”':''}
const pFerman=()=>{const l=(G.fr?.a||[]).filter(q=>q.b>G.gun&&q.o);return l.length?`<h3>Geçerli fermanlar</h3>${l.map(q=>`<div class="hb"><em>${tarihK(q.g)}</em><span>${KR[q.k].ad}: ${kc(frB(q).e||'işe yaramaz ama mühürlü')}, son günü ${tarih(q.b-1)}</span></div>`).join('')}`:''};
DURL.push(['frm',s=>frAk(s).some(q=>q.o),['Fermanı duydun mu? Ben duydum, anlamadım, sevindim.','Tellal eskiden ozandı. Davulu daha çok sevmiş.','Bir ferman daha çıkarsa duvarda yer kalmayacak. Duvara da ferman lazım.']]);
/* ---------- açılış: çocuk ---------- */
const CCK={k:0xc46a2c,ku:0x0e6a72,b:'s',bk:0xf0ece0,sak:0,kad:0,ten:1,s:.68};
function cocukCiz(){const Z=KAM.Z,c=GR.cc,g=c.gul||0,t=GR.t-c.t0,z=lp(30.5,26,kl(t/5)),w=t<5?.7:0;c.z=z;koylu(c.x||0,0,z,lp(c.a0??PI,c.a1??PI,ys(0,.7,GR.t-(c.at||0))),0,{...CCK,f:Z*7,w,konus:konu('Sen'),bas:c.yuk?-.45:-.12,basy:0,kol:konu('Sen')?-2.1+sin(Z*3)*.2:-.2,dir:-.3});
 for(let i=0;i<16;i++){const q=i&1?1:-1,zz=30-Math.floor(i/2)*1.7,x=q*(3.3+h(i)*.6),G2=g&&i%7!==3;koylu(x,G2?abs(sin(Z*9+i*1.7))*.07:0,zz,Math.atan2((c.x||0)-x,z-zz),i+1,{konus:G2||sin(Z+i)>.4,bas:G2?-.28+sin(Z*9+i)*.12:.05,kol:G2?-.9+sin(Z*9+i)*.2:-.4,dir:-1.2,kol2:G2?-.8:-.3,dir2:-1.2,s:1.12})}
 for(const q of[-1,1])insan(q*2.2,g?abs(sin(Z*9+q))*.05:0,31.6,q>0?-PI/2-.5:PI/2+.5,{...ASK,e:'miz',kol:-.7,konus:q>0&&konu('Asker')||g,bas:g?-.2+sin(Z*8)*.1:.12});
 if(c.us)ustaCiz(1.35,0,24.2,Math.atan2((c.x||0)-1.35,z-24.2),{s:1.24,sak:0x3a2c20,sk:konu('Kervanbaşı'),bas:.22,basy:0});
 const v=1.5;for(let i=0;i<7;i++){const a=22-i*3.1-Math.min(t,9)*v*.5,o=i&1?1.5:-1.5;if(a>-4)deve(o,0,a,PI,Z*5+i,t<9?.6:.04,YUK(i),1,0)}}
async function cocukAc(){const ok=()=>GR&&!GR.gec;if(!ok())return;S=null;GR.ph='sehir';sehirAc('halep');mod='sehir';G.saat=9.4;YER=[];etkKur();P.x=20;P.z=0;GR.cc={t0:GR.t,x:0,z:30.5};KAM.zip=1;const c=GR.cc,bak=a=>{c.a0=c.a1??PI;c.a1=a;c.at=GR.t};hud();cue('gece');mzRuz(.03);
 plan(t=>[[.75,.8,c.z+3.1],[-.1,1.55+t*.05,c.z-5]],{yz:.66,gs:18});kara(0,'');await gBek(3.4);await soz('','İlk defa bir şehir görüyorsun.',1.2);
 if(ok()){bak(PI*2);c.yuk=1;plan(t=>[[-.5,.62,23.6],[.2,2.5+Math.min(t,4)*.35,30]],{yz:.72,gs:18});await gBek(1);await soz('Sen','“Bunu kim yapmış?”',.4);await soz('Asker','“Kralın biri.”',.6)}
 if(ok()){c.yuk=0;plan(t=>[[-.6+t*.02,1,27.75],[.05,.98,26]],{yz:.44,net:1.8,bul:1.4});await gBek(.8);await soz('Sen','“Ben de bir gün böyle bir şehir kuracağım.”',.7)}
 if(ok()){c.gul=1;bak(PI);MZ.cue='';plan(t=>[[-1.3+t*.05,1.35,21.6],[.2,1.15,27.5]],{yz:.72,gs:18});ses('deve');await gBek(1.5);await soz('Asker','“Önce kapının koluna yetiş!”',.6);await soz('','Herkes güldü. Deve bile.',1.1)}
 if(ok()){c.gul=0;c.us=1;bak(2.5);c.t0=GR.t-20;c.at=GR.t;cue('gece');plan(t=>[[.45-t*.01,.95,26.7],[1.35,1.85,24.2]],{yz:.56,net:2.7,bul:1.3});await gBek(.8);await soz('','Bir kişi gülmedi.',.8);await soz('Kervanbaşı','“Kapısı ne tarafa bakacak?”',.5);
  plan(t=>[[.75,1.3,24.5],[0,.95,26]],{yz:.44,net:1.8,bul:1.4});const s=await secim(['“Yola baksın.”','“Bilmiyorum…”']);if(!ok())return;GR.yon=G.kapY=s;plan(t=>[[.6+t*.01,1.05,26.35],[1.35,1.95,24.2]],{yz:.5,net:2.4,bul:1.4});await soz('Kervanbaşı',s?'“İyi. Bilmediğini bilen az.”':'“İyi. Yola bakan kapı boş kalmaz.”',.6);await soz('Kervanbaşı','“Gel. Yolda düşünürsün.”',1)}
 if(ok()){kara(1);MZ.cue='';await gBek(1.2);kara(1,'<small>Yıllar sonra</small>');await gBek(2.6);GR.cc=null;colde('yol',19);P={x:0,z:0,ry:PI/2,f:0,w:0,az:0,el:.2}}}
/* eskiden borca para veren varsa parası geri döner */
function borcSil(){const b=G.borc;if(!b||b.k==null)return;const v=b.bit?0:BORC-b.k;delete b.k;if(v>0){G.altin+=v;haber(`Kervanbaşı haber yollamış: “Borç falan yok.” ${v} altının geri geldi`,'#9df0ab')}}
