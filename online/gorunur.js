/* Görünür olsun (3101V): oyuncunun "bende kaç tane var, nerede bulurum, neye yarar" diye sorduğu her şey gözünün önünde.
   Odun, taş, ekmek köyde altının yanında; çantada ve ambarın önünde de yazar. Ahırın defteri kimin geldiğini, kimin eksildiğini tutar */
const gzBol=()=>{const p=kynP(),h=ham();return[['ekmek','Ekmek',Math.floor(p.erzak),Math.floor(erzMax(p)),hsB(p).net],['odun','Odun',Math.floor(h.odun),400,0],['tas','Taş',Math.floor(h.tas),400,0]]},
 gzIk=k=>k==='ekmek'?ik('ekmek',18):`<u>${taSvg[k]}</u>`;
/* ---------- köyde altının yanında: ekmek, odun, taş ---------- */
function gzSerit(){const v=G?.kyn&&!SHD&&!MNU&&!GR&&!KKR&&mod==='yer'&&kynBu()&&!YR.kus&&!(G.i10&&G.i10<5);let e=$('stk8');if(!v){if(e)e.hidden=true;return}
 if(!e){e=document.createElement('button');e.id='stk8';e.type='button';e.className='hap';e.dataset.a='stk8';$('altin').parentNode.after(e)}e.hidden=false;
 const L=gzBol(),t=L.map(([k,a,n,mx,f])=>`<span class="${k==='ekmek'&&(n<4||f<0&&n<kynP().nuf)?'k':''}">${gzIk(k)}<b>${n}</b>${n>=mx?'<i>dolu</i>':''}</span>`).join('');if(t===e.t8)return;e.t8=t;e.innerHTML=t;e.setAttribute('aria-label','Köyde duran: '+L.map(q=>`${q[2]} ${kc(q[1])}`).join(', '))}
setInterval(gzSerit,500);
EY.stk8=()=>{if(kilit||!kynBu()||YR.kus)return;kkAc();EY.kksy('ambar')};
/* ---------- ambarın önünde ---------- */
{const _l=kynListe;kynListe=function(ad,bas,dug,sat,yer){const r=_l(ad,bas,dug,sat,yer);if(ad==='am'&&G.kyn&&kynBu()){const h=$('kart').querySelector('h2');h?.insertAdjacentHTML('afterend',`<div class="gz8">${gzBol().map(([k,a,n,mx])=>`<div>${gzIk(k)}<b>${n}</b><small>${kc(a)}${n>=mx?', yer doldu':''}</small>${k==='ekmek'?`<button class="alt" data-a="ekm8" ${n<1?'disabled':''}>Yanına al</button>`:''}</div>`).join('')}</div>`)}return r}}
/* ---------- çantada: köyde duranlar yok olsa da görünür ---------- */
{const _m=CIC.mallar;CIC.mallar=function(){const r=_m();if(!G.kyn||SHD)return r;const h=ham();let t=r[1];for(const k of['tas','odun'])if(h[k]<1){r[0].push(k);t=t.replace('<span class="hc bos"></span>',hcr(k,taSvg[k],{n:0,ad:k==='tas'?'Taş':'Odun'}))}
 const _d=r[2];r[1]=t;r[2]=m=>taSvg[m]?`<b>${m==='tas'?'Taş':'Odun'}, köyde ${Math.floor(h[m])} tane</b><p>${m==='tas'?'Taşçı':'Oduncu'} getirir, köyde en çok 400 durur. Bina kurarken harcanır. Eksik kalırsa altınla tamamlarsın.</p>`:_d(m);return r}}
/* ---------- köy ekranında üst sıra: sayıların adı, odun ve taş ---------- */
kkUst=function(){const p=kynP(),e=$('kku');if(!e||!p)return;const f=hsB(p).net,h=ham(),b=(y,i,n,a,c='')=>`<button data-a="kksy:${y}" class="${c}">${i}<em>${n}<small>${a}</small></em></button>`,
 t=`<b class="ad">${p.ad}</b><span class="al"><i></i><em>${Math.floor(G.altin)}</em></span><u></u>`+b('halk',ik('ben',18),Math.floor(p.nuf),'kişi')+b('mut',ik('kalp',18),Math.round(p.huz),'mutluluk',p.huz<45?'k':p.huz>=65?'i':'')+b('ambar',ik('ekmek',18),Math.floor(p.erzak),`ekmek ${hsI(f)}/saat`,p.erzak<4||f<0&&p.erzak<p.nuf?'k':'')+b('ambar',ik('basak',18),Math.floor(p.am?.bugday||0),'buğday')+b('ambar',gzIk('odun'),Math.floor(h.odun),'odun')+b('ambar',gzIk('tas'),Math.floor(h.tas),'taş');
 if(e.t!==t){e.t=t;e.innerHTML=t}const d=document.querySelector('#kka .bd');if(d)d.textContent=kkBos(p)||'',d.hidden=!kkBos(p)};
/* ---------- "Köydeki aile" görevi: aile nerede bulunur ---------- */
{const _y=yolDet;yolDet=function(){const S=basamak(),t=_y();if(!G.kyn||SHD)return t;const n={'Hayvan al':'Yük taşıyan deve, katır ya da eşek lazım, şehirde hayvan pazarında satılır. Ahırdaki savaş atları buna sayılmaz.','Köydeki aile':G.kyn.bk!=null?'Biri köye gelmek istiyor, kuyunun başında bekliyor.':'Şehirde hana gir, birinin yanına otur, tanış. Sevince köyüne çağırırsın.','Bir aileyi köye yerleştir':'Kuyunun başındaki aile bir mal istiyor. Bulup getirince yerleşir.','Kervan yolla, bir şehir gör':'Köyde “Kervan yolla” düğmesine dokun.','Tarla aç':'Köyde “Köyü kur” düğmesine dokun, Tarla’yı seç.'};let r=t;for(const[k,a,v,m]of S.b.is)if(v<m&&n[a]&&(a!=='Köydeki aile'||G.kyn.al.length<12))r=r.replace(`<span>${a}</span>`,`<span>${a}<small class="ned8">${n[a]}</small></span>`);return r}}
/* ---------- günlük görevler: dokununca nerede, nasıl ---------- */
const GZGR={ust:['Şehirde bir atölyeye gir: demirhane, dokuma tezgâhı, taş atölyesi ya da dikişhane. Dikkatli çalışırsan kalite yükselir.','cekic'],ynm:['Şehirde bir atölyeye gir. Malzemeyi yakmadan işi bitir.','cekic'],grs:['Şehirde güreş meydanı var. Haritasından bul, yanına varıp gir.','kol'],blk:['Şehirde hana gir, birinin yanına otur, “Bilek güreşi tut” de.','kol'],kvn:['Köyde “Kervan yolla” düğmesine dokun.'],ist:['O şehre kendin git ya da kervanı oraya yolla.'],uc3:['Bir şehirde üç ayrı mal sat. Her malı başka esnaf alabilir.'],slm:['Köyde soldaki silahlık düğmesine dokun.'],gel:['Şehirdeki dokuma tezgâhında doku, sonra buraya gelip ver.'],brd:['Cam ocağı olan bir şehirde yap, sonra buraya gelip ver.'],dik:['Köyde “Köyü kur” düğmesine dokun, Bina’yı seç.'],sur:['Köyü kur ekranında sura dokun, Onar de.'],yuz:['Şehirde sokakta gezen birinin yanına git, lafla.'],cay:['Şehirde çay ocağına ya da hana gir.']};
{const _g=EY.grac;EY.grac=async function(k){const e=$('grv'),q=GRVS[k],n=GZGR[k];if(!e||e.hidden||!n||q?.ver)return _g(k);ses('tik');e.hidden=true;kilit--;const d=G.kyn&&kynBu()&&!/^(kvn|slm|dik|sur)$/.test(k),c=await kart(grAd(k),`${n[0]}`,[...(d?[['Haritayı aç','','nar']]:[]),['Tamam','','alt']]);kilit++;e.hidden=false;if(d&&c===0){grKapa();return EY.harta()}grCiz()}}
Object.assign(IK,{cekic8:'<path d="M14 4l6 6-3 3-6-6zM12.500 8.500L4 17l3 3 8.500-8.500"/>',kol8:'<path d="M5 20c0-5 1-9 3-13 1-2 4-2 4 0l-1 5c3-2 8-1 8 3s-3 5-7 5z"/>'});GRVS.ust.ik='cekic8';GRVS.ynm.ik='cekic8';GRVS.grs.ik='kol8';
/* ---------- ahırın defteri: kim geldi, kim eksildi ---------- */
/* G.ahd={l:[[gün,saat,yazı,artı mı]],v:{no:[ad,tür]}}. Ahıra değen her işten sonra eldeki liste eskisiyle karşılaştırılır */
let GZOL={};{const _v=ahVur9;ahVur9=function(q,v){const r=_v(q,v);if(r)GZOL[q.no]=1;return r}}
function gzAhr(){if(!G?.kyn||SHD||MNU||!G.ahr?.l)return;const D=G.ahd??={l:[],v:null},V={};for(const q of G.ahr.l)V[q.no]=[q.ad,q.t,q.yv?1:0];for(const q of[...G.hay,...G.kyn.kv.flatMap(k=>k.hay||[]),...(G.kyn.ev?.hay||[])])V['h'+q.ad]=[q.ad,q.t,0];
 if(D.v){const gl=Object.keys(V).filter(k=>!D.v[k]),gd=Object.keys(D.v).filter(k=>!V[k]),ad=new Set(gl.map(k=>V[k][0]));for(const k of gd){const[a,t]=D.v[k];if(ad.has(a))continue;gzYz(`${a} (${kc(HAYV[t]?.ad||'hayvan')}) ${GZOL[k]?'savaşta öldü':mod==='sehir'?'satıldı':k[0]==='h'?'yolda kaldı':'ahırdan çıktı'}`,0)}
  const es=new Set(gd.map(k=>D.v[k][0]));for(const k of gl){const[a,t,y]=V[k];if(es.has(a))continue;gzYz(`${a} (${kc(HAYV[t]?.ad||'hayvan')}) ${y?'doğdu':'geldi'}`,1)}}D.v=V}
const gzYz=(t,a)=>{const D=G.ahd,s=new Date();D.l.unshift([G.gun,`${s.getDate()}.${s.getMonth()+1} ${String(s.getHours()).padStart(2,'0')}:${String(s.getMinutes()).padStart(2,'0')}`,t,a]);D.l.length=Math.min(D.l.length,30)};
setInterval(gzAhr,2000);
async function gzAhDef(){const D=G.ahd,y=G.kyn.kv.reduce((a,k)=>a+(k.hay?.length||0),0),n=D?.l.filter(q=>!q[3]).length||0;
 await kart('Ahırın defteri',`${y?`Kervanlarda ${y} hayvan yolda. `:''}${D?.l.length?`Son ${D.l.length} olayın ${n} tanesinde hayvan eksildi.`:'Daha kimse gelip gitmedi.'}`,[['Geri','','alt']],(D?.l||[]).slice(0,12).map(q=>[`<div class="gz9 ${q[3]?'i':'k'}"><b>${q[3]?'+':'−'}</b><span>${q[2]}<small>${q[1]}</small></span></div>`,'']),'ahk9')}
/* ---------- bu maldan kaç yük lazım: pazarlık o sayıyla açılır ---------- */
function gzLzm(m){let n=0;if(!G?.kyn||SHD)return 0;const K=G.kyn,v=kynN(m);if(K.bk!=null&&KYA[K.bk]?.ist)for(const[a,b]of kynIst(K.bk))if(a===m)n+=b;for(const s in G.hk?.s||{})for(const p of G.hk.s[s].l||[])if(p.dk&&!p.cz&&p.dr?.[0]===m)n+=p.dr[1];return Math.max(0,Math.ceil(n-v))}
/* askerin kabaca ücreti */
const gzAsF=t=>Math.round(ASKT[t].f*1.1/5)*5;
/* tarla kurulmadan önce ne vereceği */
function gzTar(Y){const u=KKU[KUS]||KKU.bugday,p=kynP(),v=Y.w*Y.d/300*1.05*lp(.6,1.2,kl(p.huz/100));return`<br>2 kişi çalışırsa ${u[2]==='mal'?`hasatta ${kkS(v*10)} yük ${kc(u[0])}`:`saatte ${hsS(v*u[3])} ${u[2]==='bug'?'buğday':'yiyecek'}`}`}
/* Esc: kervan emrinde açık listeyi, yoksa emri kapatır */
addEventListener('keydown',e=>{if(e.code!=='Escape'||kartC)return;const r=$('emr');if(!r)return;e.stopImmediatePropagation();const d=r.querySelector('.ema');if(d)return d.querySelector('.emt2')?d.querySelector('.emt2').click():d.click();if(!r.querySelector('.emn'))EY.emk()},true);
/* görev "buna sat" diyorsa esnafın önünde yeşil düğme satış olur */
const gzSt=y=>{const a=G?.kyn&&!SHD?kynAk():null;if(a&&a.id===y.id&&/ al$/.test(a.t))return!1;/* heybe yarıdan doluysa önce satmaya gelmiştir */return!!a&&a.id===y.id&&/ sat$/.test(a.t)||yukN()>=yukM()/2&&Object.keys(G.mal).some(m=>G.mal[m].n>0&&MAL[m].e===y.id)};
/* ---------- kervanın yolu kesildiyse nerede olursan ol görünür ---------- */
function gzKes(){const K=G?.kyn,k=K&&!SHD&&!MNU&&!GR&&!kynBu()&&!kynIc()&&!kilit&&(mod==='sehir'||mod==='harita')&&!(typeof HI!=='undefined'&&HI)?K.kv.find(k=>k.es&&k.t1>kynAn()):null;let e=$('kes8');if(!k){if(e)e.hidden=true;return}
 if(!e){e=document.createElement('button');e.id='kes8';e.type='button';e.dataset.a='kes8';$('oyun').append(e)}e.hidden=false;const t=`Kervanının yolu kesildi, ${kynSr(Math.max(1,(k.t1-kynAn())/6e4))} içinde yetiş`;if(e.textContent!==t)e.textContent=t}
setInterval(gzKes,700);
EY.kes8=async()=>{if(kilit)return;const c=await kart('Kervanın yolu kesildi','Yetişmezsen malın yarısını alırlar. Yanlarına köyünden gidilir.',[['Köyüme döneyim','','nar'],['Sonra','','alt']]);if(c)return;if(mod==='sehir')return sehirCik();{const p=kynP();KNDG=1;try{hedefSec({yr:p,ad:p.ad,x:p.x,z:p.z})}finally{KNDG=0}if(H.yol)EY.git()}};
/* Kervan emri (3101V): köyde kervana verilebilecek asker sayısı. emir.js emTabH uyarının altına düğme koyar */
const asKoy8=()=>G.ord?.l.filter(r=>!r.yl&&!r.kal).length||0;
/* yeni iş yeri bitince boştaki köylü kendiliğinden geçer, kimse yoksa oyun söyler (3101V) */
{const _k=khBit;khBit=function(s){_k(s);const p=kynP(),t={odunluk:'odun',tasci:'tas'}[s.q.t]||s.q.t;if(s.pr||!p||!KKI[t]||!p.parca.includes(s.q))return;const o=kkIs(p);let n=0;
 if(!o[t]&&!kkBos(p)&&o.yapi&&!khSaha(p).length)o.yapi--;/* boşta kimse yoksa yeri dolmuş odundan, taştan alınır */if(!o[t]&&!kkBos(p)){const k=['odun','tas'].find(k=>k!==t&&o[k]&&ham()[k]>=399);if(k)o[k]--}while(kkBos(p)>0&&o[t]<kkEnc(p,t)&&kkOto(p,t,1))n++;
 const ad=PAR[s.q.t].ad;if(n||!o[t])haber(n?`${ad} bitti, ${n} kişi işe başladı`:`${ad} bitti ama çalışacak boş kimse yok`,n?'#9df0ab':'#ffce7a');kaydet()}}
/* Köyün ekmeği oyuncunun da azığıdır (3101V): ambardan elle alınır, köyden yola çıkarken eksikse kendiliğinden alınır. Köyün 30 ekmeği hep kalır, bir köy ekmeği bir erzak */
const gzAz=()=>Math.max(10,Math.ceil(yem()*60/GUNS*5)),gzAl8=n=>{const p=kynP();n=Math.min(Math.floor(p.erzak),Math.floor(n));if(n<1)return 0;p.erzak-=n;G.erzak+=n;kaydet();return n};
EY.ekm8=()=>{if(!kynBu())return;const n=gzAl8(10);if(!n)return;ses('vur');pop(`${n} ekmek aldın, yanında ${Math.floor(G.erzak)} erzak var`,'#9df0ab');const b=$('kart').querySelector('.gz8 b');if(b)b.textContent=Math.floor(kynP().erzak);hud()};
{const _h=yolaDon;yolaDon=function(...a){const p=G?.kyn&&!SHD&&mod==='yer'&&kynBu()&&(!G.i10||G.i10>5)?kynP():null,n=p&&G.erzak<gzAz()?gzAl8(Math.min(gzAz()-G.erzak,p.erzak-30)):0,r=_h(...a);if(n)setTimeout(()=>pop(`Köyden yanına ${n} ekmek aldın`,'#9df0ab'),900);return r}}
/* kurma ekranında aşama görevinin istediği bina işaretli durur (3101V) */
const gzGr8=t=>!!G?.kyn&&!SHD&&!!PAR[t]&&basamak().b?.is.some(([,a,v,n])=>v<n&&a===PAR[t].ad+' kur');
/* tezgâhta malın aşağı yukarı fiyatı ve onu senden isteyenler (3101V). Aralık geniştir, asıl fiyat pazarlıkta çıkar */
const gzFa=(s,m)=>{const f=fair(s,m),a=Math.max(1,Math.round(f*.85)),b=Math.max(a+1,Math.round(f*1.2));return`${buyuk(yuT(m))} ${a} ile ${b} altın arası`},
 gzIs=m=>{if(!G.kyn||SHD)return'';const L=Object.values(hkG().s).flatMap(q=>q.l).filter(p=>p.dk&&p.dr?.[0]===m&&!p.cz).map(p=>`${p.ad} ${yu(p.dr[1],m)}`);if(G.kyn.bk!=null)for(const[q,n]of kynIst(G.kyn.bk))if(q===m)L.push(`${KYA[G.kyn.bk].ad} ${yu(n,m)}`);const e8=G.i10&&G.i10<9?ilEks():null;if(e8?.[0]===m)return`<small class="ist8">Askerin kılıcı için ${yu(e8[1],m)} lazım</small>`;return L.length?`<small class="ist8">${L.slice(0,2).join(', ')} istiyor</small>`:''};
/* kervan kendiliğinden yüklenirken lazım olan mal ambarda kalır: ilk silahın malzemesi ve handakinin istediği (3101V) */
const gzSak=m=>{if(!G.kyn||SHD)return 0;let n=G.i10&&G.i10<9&&ilEks()?SLH.yaya[0].m[m]||0:0;for(const q of Object.values(hkG().s))for(const p of q.l)if(p.dk&&!p.cz&&p.dr?.[0]===m)n+=p.dr[1];return n};
/* gözcü kulesi savunmadır, Ordu bölümünde durur (3101V) */
KKE.is=KKE.is.filter(t=>t!=='kule');(KKE.ordu??=[]).push('kule');
/* askerlerin yevmiyesi birikince köyde gezerken de yazar (3101V) */
{const _i=ulkeIpucu;ulkeIpucu=function(){if(G?.kyn&&!SHD&&mod==='yer'&&kynBu()&&!YR?.yap&&!YR?.sur&&asBorc()>0)return`Askerlerin ${asBorc()} altın yevmiyesi birikti, ödemezsen savaşmazlar. Talim yerinde öde`;return _i()}}
