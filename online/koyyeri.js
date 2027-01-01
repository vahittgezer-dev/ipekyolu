/* Köyün yerini oyuncu seçer (3014L). Haritada boş bir yere dokunur, kart orada hayatın nasıl olacağını söyler, "Buraya kur" der.
   Yer köyü değiştirir: tarla, odun, taş, hayvan, baskının büyüklüğü, soygun, toprağın verdiği mal, zemin, ağaçlar, kar.
   K.sec: yer seçildi (1). KYS: seçim açık {yeni,o,b} */
let KYS=null;
const KYSH=()=>Object.keys(SEH).filter(s=>!SEH[s].k),
 /* bug tarla, od odun, ts taş, hy süt ve yumurta, bk baskın kalabalığı, sy soygun payı, mal: dört gerçek saatte bir gelen yük */
 KYTP={yesil:{ad:'Yeşil ova',bug:1.2,od:1,ts:1,hy:1.1,bk:1,sy:0,mal:['meyve',4],n:'Tarla bol verir, her iş yürür'},
 step:{ad:'Bozkır',bug:.95,od:.8,ts:1,hy:1.5,bk:1.1,sy:.02,mal:['deri',2],n:'Hayvan burada semirir, ağaç azdır'},
 col:{ad:'Çöl',bug:.65,od:.5,ts:1.2,hy:1,bk:.65,sy:-.08,mal:['hurma',5],n:'Tarla zor, odun kıt, ama eşkıya buraya az gelir'},
 kar:{ad:'Soğuk yayla',bug:.75,od:1.3,ts:1.1,hy:1.1,bk:.75,sy:0,mal:['kurk',1],n:'Kışı uzun sürer, kürkü para eder'}},
 KYEK={su:{ad:'su kıyısı',bug:1.25,od:1,ts:.85,hy:1.05,bk:1.05,sy:0,mal:['balik',4]},orman:{ad:'orman',bug:.9,od:1.6,ts:.9,hy:1,bk:1.15,sy:.04,mal:['bal',3]},dag:{ad:'dağ eteği',bug:.8,od:1.1,ts:1.7,hy:.95,bk:.85,sy:.05,mal:['demir',4]}};
const KYTCH={};
function kyTur(x,z){const k=x.toFixed(1)+','+z.toFixed(1);if(KYTCH[k])return KYTCH[k];const en=(f,r)=>{let m=f(x,z)||0;for(let i=0;i<8;i++)m=Math.max(m,f(x+cos(i*.785)*r,z+sin(i*.785)*r)||0);return m};let sv=0;for(let i=0;i<12;i++)if(hr(x+cos(i*.524)*4,z+sin(i*.524)*4)<-.2)sv++;
 const b=yBolge(x,z),t=HY.oku(HY.col,x,z)>.4||b==='col'?'col':HY.oku(HY.kar,x,z)>.45||b==='kar'?'kar':b==='step'?'step':'yesil',ek=[];if(en(hr,4)>2.9)ek.push('dag');if(t!=='col'&&en(htOrm,3)>.5)ek.push('orman');if(sv>1)ek.push('su');
 const T=KYTP[t],r={t,ek,ad:T.ad+(ek.length?', '+ek.map(e=>KYEK[e].ad).join(', '):''),n:T.n,bug:T.bug,od:T.od,ts:T.ts,hy:T.hy,bk:T.bk,sy:T.sy,mal:T.mal};for(const e of ek){const E=KYEK[e];for(const q of['bug','od','ts','hy','bk'])r[q]*=E[q];r.sy+=E.sy;r.mal=E.mal}
 /* en yakın şehir yoldan ölçülür */let m=1e9;for(const s of KYSH().sort((a,b)=>Math.hypot(SEH[a].x-x,SEH[a].z-z)-Math.hypot(SEH[b].x-x,SEH[b].z-z)).slice(0,3)){const y=yolBul(x,z,SEH[s].x,SEH[s].z+4,yolBed);if(!y)continue;const u=yolUz(y);if(u<m){m=u;r.s=s}}r.L=m;
 /* şehre yakın yer korunaklı, uzak yerin toprağı el değmemiş */if(m<26){r.bk*=.85}else if(m>55){r.bk*=1.25;r.bug*=1.1;r.ts*=1.15;r.uz=1}
 r.oc=yakinKay({x,z});return KYTCH[k]=r}
const kyEt=()=>{const p=G?.kyn&&!SHD&&kynP();return p?kyTur(p.x,p.z):null};
/* olmazsa nedenini söyler */
function kyOlm(x,z){for(const s in SEH)if(Math.hypot(SEH[s].x-x,SEH[s].z-z)<8)return'Şehrin dibi, surların gölgesinde köy olmaz';if(!gecer(x,z)||hr(x,z)<.15)return'Burası su ya da sarp, ev durmaz';if(hr(x,z)>2.8)return'Çok yüksek, buraya kağnı çıkmaz';const o=[...YERL,...KAY].find(o=>Math.hypot(o.x-x,o.z-z)<4);if(o)return`Burada ${o.ad} var, biraz yanına dokun`;return kyTur(x,z).s?0:'Buraya yol çıkmıyor'}
/* yüzde farkını sözle anlat */
const kyFr=(v,ad)=>{const y=Math.round((v-1)*100);return abs(y)<8?'':cip(`${ad} ${y>0?'+':'−'}%${abs(y)}`,y>0?'i':'k')};
function kyKon(p,x,z){const K=G.kyn,T=kyTur(x,z);p.x=x;p.z=z;p.arz=arazi(x,z);p.k=sahip(x,z);K.s=T.s;K.y2=1;K.sec=1;K.gm=kynAn();G.x=x;G.z=z+.6;G.sehir=null;durK='';for(const k in KYY)delete KYY[k]}
async function kySor(x,z){const O=kyOlm(x,z);if(O){pop(O,'#ffe29a');return}const T=kyTur(x,z),p=kynP();KYS.o=[x,z];KYS.b=T;$('kysb').hidden=true;const dk=Math.max(5,Math.min(360,T.L/HRSK<=95?T.L/HRSK*10/95:10*Math.exp((T.L/HRSK-95)*.0095))),
 yk9=[kyFr(T.bug,'Tarla'),kyFr(T.od,'Odun'),kyFr(T.ts,'Taş'),kyFr(T.hy,'Hayvan')].join('')||cip('Her iş normal yürür'),
 tk=T.bk<.8?'Eşkıya az gelir, küçük gruplar':T.bk>1.15?'Baskınlar kalabalık olur, sur ve asker ister':'Baskınlar olağan',c=await kart(T.ad,T.n+'.',[['Buraya kur','','nar'],['Başka yere bak','','alt']],[[`<div><b>${SEH[T.s].ad} en yakın şehir</b><small>Kervan ${kynSr(dk)} sonra varır${T.uz?'. Uzak yer, ama toprağı el değmemiş':''}</small></div>`,''],[`<div><b>Toprak</b><small class="cps">${yk9}</small></div>`,''],[`<div class="kiik">${kutucuk(T.mal[0])}<span><b>Buranın malı: ${MAL[T.mal[0]].ad}</b><small>Dört saatte bir ${yu(T.mal[1],T.mal[0])} ambara gelir</small></span></div>`,''],[`<div><b>${tk}</b>${T.oc.length?`<small>Yanında ${T.oc.map(k=>kc(KT[k.t].ad)).join(', ')} var, işliğini kurabilirsin</small>`:''}</div>`,'']]);
 if(!KYS)return;$('kysb').hidden=false;if(c===0){const s=KYS;KYS=null;kysCiz();kyKon(p,x,z);H.yol=H.hedef=null;ses('zafer');for(let i=0;i<26;i++)pt(x,yk(x,z)+.4,z,rr(-2,2),rr(1,3),rr(-2,2),rr(.6,1.3),.16,i&1?0xffd35a:0xffffff,1,3);etkKur();kaydet();setTimeout(()=>s.f(1),900)}}
/* değişik yerlerden öneri: her türden bir tane */
function kyOner(){const L=[],v={},b=(G.kyn?.no9||0)+Math.floor(Math.random()*900);for(let i=0;i<700&&L.length<7;i++){const x=-190+h(i*3+b)*370,z=-105+h(i*5+b+7)*205;if(!gecer(x,z)||hr(x,z)<.2||hr(x,z)>2.4)continue;const q=yBolge(x,z)+(htOrm(x,z)>.5?'o':'');if((v[q]||0)>1||kyOlm(x,z))continue;const T=kyTur(x,z);if(T.L>75||L.some(o=>Math.hypot(o[0]-x,o[1]-z)<28||kyTur(o[0],o[1]).ad===T.ad))continue;v[q]=(v[q]||0)+1;L.push([+x.toFixed(2),+z.toFixed(2),T.ad])}return L}
function kysCiz(){let e=$('kysb');$('oyun').classList.toggle('kysv',!!KYS);if(!KYS){e?.remove();return}if(!e){e=document.createElement('div');e.id='kysb';$('oyun').append(e)}e.innerHTML=`<p><b>${KYS.yeni?'Köyünü nereye kuralım?':'Köyünü nereye taşıyalım?'}</b><small>Haritada boş bir yere dokun, orayı anlatayım. Parmağınla kaydır, uzaktaki yerlere de bak.</small></p><nav>${KYS.L.map((o,i)=>`<button data-a="kysg:${i}">${o[2]}<small>${SEH[kyTur(o[0],o[1]).s].ad} tarafı</small></button>`).join('')}${KYS.yeni?'':'<button data-a="kysv" class="vz">Vazgeç</button>'}</nav>`}
EY.kysg=i=>{if(!KYS||kilit)return;const o=KYS.L[i];H.takip=false;H.px=o[0];H.pz=o[1];H.D=Math.min(H.D,46);ses('tik');setTimeout(()=>KYS&&!kilit&&kySor(o[0],o[1]),650)};
EY.kysv=()=>{if(!KYS||KYS.yeni||kilit)return;const s=KYS;KYS=null;kysCiz();s.f(0)};
/* haritayı açar, seçilene kadar bekler */
function kySec(yeni){return new Promise(f=>{if(mod!=='harita')haritaAc();KYS={yeni,f,L:kyOner()};H.git=false;H.hedef=H.yol=null;H.takip=false;H.D=70;const q=SEH.isfahan;if(yeni){H.px=G.x*.6+q.x*.4;H.pz=G.z*.6+q.z*.4}kysCiz();hud()})}
{const _h=hedefTik;hedefTik=function(o){if(KYS){if(!kilit)kySor(+o.x.toFixed(2),+o.z.toFixed(2));return}return _h(o)}}
{const _a=haritaAdim;haritaAdim=function(dt){if(KYS){H.git=false;H.gec=9}return _a(dt)}}
/* başlangıç: önce yer, sonra çadır */
{const _b=kynBas;kynBas=async function(){const g0=G;if(!G.kyn.sec&&!window.KYT){ILC=1;try{await kySec(1)}finally{ILC=0}if(G!==g0)return}return _b()}}
{const _h=kynAdHali;kynAdHali=async function(){if(!G.kyn.sec&&!window.KYT)return kynBas();return _h()}}
/* eskiden kurulmuş köy: bir kereliğine bedava taşınır */
let KYSB=0;setInterval(()=>{if(!G?.kyn||G.kyn.sec||!ilBos8()||KYSB)return;KYSB=1;kyTasi()},4000);
const ilBos8=()=>!!(G.kyn&&(!G.i10||G.i10>=9)&&!SHD&&!window.KYT&&!MNU&&!GR&&!kilit&&!ILC&&!SOR&&kynBu()&&!YR.kus&&!YR.yap&&!YR.sur&&!kynIc()&&$('panel').hidden&&!yakin);
async function kyTasi(){const c=await kart('Hasan Dede','“Köyü artık istediğimiz yere kurabiliriz evladım. İstersen toplanıp gidelim: evler, ambar, sur, herkes gelir. Ama bir kere taşınırız, dizim dayanmaz.”',[['Haritada yer bak','bedava, bir kerelik','nar'],['Burası iyi, kalalım','','alt'],['Sonra konuşalım','','alt']]);if(c===1){G.kyn.sec=1;kaydet();return}if(c)return;const g0=G,ok=await kySec(0);if(G!==g0)return;await kynEve();if(ok){pop('Köy yeni yerine kuruldu','#9df0ab');kaydet()}}
/* ---------- yer köyü değiştirir ---------- */
{const _k=kkHes;kkHes=function(p){const r=_k(p),T=G?.kyn&&p?.id===G.kyn.id&&!SHD?kyTur(p.x,p.z):0;if(!T)return r;r.bug*=T.bug;r.tr=r.tr.map(v=>v*T.bug);r.odun*=T.od;r.tas*=T.ts;r.sut*=T.hy;r.ekm=(r.fir?Math.min(r.fir,r.bug):r.bug*.5)+r.sut+r.bos;return r}}
/* toprağın malı: dört gerçek saatte bir, en çok üç gelişi birikir */
const KYGM=4*36e5;setInterval(()=>{if(!G?.kyn?.sec||!G.kyn.al?.length||SHD||GR||MNU||window.KYT||kilit||!kynBu())return;const K=G.kyn,an=kynAn();K.gm=Math.min(K.gm??an,an);const n=Math.min(3,Math.floor((an-K.gm)/KYGM));if(n<1)return;K.gm+=Math.floor((an-K.gm)/KYGM)*KYGM;const[m,a]=kyEt().mal,t=n*a;kynTasi({[m]:{n:t,f:0,q:1,dg:G.gun}},K.dep,m,t);pop(`Toprağın verdiği: +${yu(t,m)} ${kc(MAL[m].ad)}, ambarda`,'#9df0ab');kaydet()},5000);
/* ilk iki kervan uzak köyden de çabuk varır, başlangıç beklemesin */
{const _d=kynDk;kynDk=function(a,b,yo){const r=_d(a,b,yo);return G.i10&&G.i10<9&&(a==='ev'||b==='ev')&&[a,b].includes(kynS())?Math.min(r,5):r}}
/* zemin, ot, ağaç, uzak tepe */
const KYZR={yesil:null,step:[[.80,.70,.43],[.64,.59,.33]],col:[[.94,.75,.51],[.85,.64,.42]],kar:[[.60,.65,.45],[.47,.53,.37]],dag:[[.67,.63,.48],[.54,.52,.41]]},KYOT={step:[0xa8975a,0xb5a464,0x968a4c],col:[0xb39a5a,0xa89250,0xc0a86a],kar:[0x7f9070,0x8f9c7c,0x6f8262]},KYTE={step:[0xa39a68,0x988f5e,0xaaa070],col:[0xcf9f6c,0xc4915f,0xd8ab78],kar:[0xc4ccd0,0xa9b4b6,0xd6dde0]};
{const _z=yerZemin;yerZemin=function(){_z();const T=kynBu()&&kyEt();if(!T)return;const r=KYZR[T.t]||T.ek.includes('dag')&&KYZR.dag;if(r&&!(T.t==='yesil'&&mvI()>1)){TR[0]=r[0];TR[1]=r[1];durK=''}}}
function kyAgT(t,x,z,i){const T=kyEt();if(!T)return t;const u=h(i+77);if(T.t==='col')return u<.62?0:h(i+2)<.72?'palm':'agac';if(T.t==='step')return u<.34?0:t==='cam'?'kavak':t;if(T.t==='kar'||T.ek.includes('dag'))return t==='cinar_'||t==='nar'?h(i+2)<.75?'cam':'agac':t==='agac'&&h(i+2)<.4?'cam':t;return t}
const kyOtR=(L,i)=>(KYOT[kyEt()?.t]||L)[i%3],kyTpR=(L,i)=>(KYTE[kyEt()?.t]||L)[i%3];
/* köydeki kar: çölde yağmaz, soğuk yaylada baharda ve güzde de durur */
const kyKry=()=>{const t=kyEt()?.t,m=mvI();return t==='col'?0:t==='kar'?[1,.55,0,.6][m]:m===0?1:0};
{const _e=etkKur;etkKur=function(){_e();if(KYS)kysCiz()}}
