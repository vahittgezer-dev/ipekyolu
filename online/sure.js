/* İnşaat süreleri (3014N, kullanıcının kararı): ilk ev, ilk odunluk ve ilk taş deposu bedava, 10 saniyede biter. Kalan her inşaat gerçek saatle uzun sürer, oyun kapalıyken de yürür.
   Kayıt: işin kaydında b0 başlangıç, b1 bitiş anı, yp ikisinden hesaplanır. G.kyn.ib = {ev,odunluk,tasci}: kullanılan bedava haklar. q.hb=1 hemen biten, q.bd=1 bedava yapılan (kaldırınca para vermez).
   İleride öteki yapılara parayla hızlandırma gelecek, şimdilik yok. ISB: [altına kadar, saat]. Büyük yapılar buyukyapi.js BYB.sa ile kendi sayar. Usta (köyde "Yapı" işindeki) başına ISU, en çok 5 kişi, kısalır. */
const ISB=[[20,1],[30,2],[45,3],[60,5],[75,8],[95,12],[120,16],[140,20],[1e9,24]],ISH=1e4,ISU=.08,
 isYz=dk=>{dk=Math.max(1,Math.ceil(dk));if(dk<60)return`${dk} dakika`;const s=Math.floor(dk/60),d=dk%60;if(s<24)return`${s} saat${d>4?` ${d} dakika`:''}`;const g=Math.floor(s/24),k=s%24;return`${g} gün${k?` ${k} saat`:''}`},
 isSus=t=>'sus agac ufak'.includes(KKY[t]?.[5]||'-')||t==='golge'||t==='fener',
 /* parçanın süresi, dakika */
 isPr=t=>isSus(t)?PAR[t].f<20?15:PAR[t].f<45?30:60:t==='konak'?1440:ISB.find(q=>PAR[t].f<=q[0])[1]*60,
 isUs=p=>1-ISU*Math.min(5,p?.is?.yapi||0)-.04*kkIyN(p,'marangoz'),
 isHk=()=>{const K=G.kyn;if(!K.ib){const p=kynP(),v=t=>p.parca.some(q=>q.t===t)?1:0;K.ib={odunluk:v('odunluk'),tasci:v('tasci'),ev:(p.ev||[]).some(q=>q.yp==null)?1:0}}return K.ib},
 /* t'nin bedava ve hızlı hakkı duruyor mu */isIlk=t=>(t==='odunluk'||t==='tasci'||t==='ev')&&!!G?.kyn&&!SHD&&!isHk()[t];
/* bir şantiyenin süresi, dakika. s: khSaha kaydı */
function isDk(p,s){const q=s.q;if(s.pr)return kl(isYk(q)*2.4,480,1440)*(q.eski!=null?.5:1);if(q.t&&PAR[q.t])return isPr(q.t);if((p.ev||[]).includes(q))return 60;if(q===p.mk)return 480;if(q.g)return q.g==='ek'?240:180;return 60}
{const _s=khSaha;khSaha=function(p){const o=_s(p);for(const s of o)s.by=true;return o}}
function isBas(p,s){const q=s.q,an=kynAn(),b=q.t&&PAR[q.t]&&!isSus(q.t),e=(p.ev||[]).includes(q);let sr=isDk(p,s)*6e4*isUs(p);
 const h=e?'ev':b?q.t:'';if(!(q.yp>0)&&isIlk(h)){isHk()[h]=1;q.hb=1}if(q.hb)sr=ISH;
 q.b0=an-(q.yp||0)*sr;q.b1=q.b0+sr}
function isTik(){if(!G?.kyn||SHD||GR||MNU||window.KYT)return;const p=kynP();if(!p)return;const an=kynAn(),bt=[];
 for(const s of khSaha(p)){const q=s.q;if(q.t&&BYB[q.t])continue;if(q.b1==null)isBas(p,s);if(an<q.b0){const d=q.b1-q.b0;q.b0=an;q.b1=an+d}q.yp=kl((an-q.b0)/(q.b1-q.b0),0,.995);
  if(an>=q.b1){delete q.b0;delete q.b1;delete q.hb;delete q.eski;khBit(s);if(q.t&&PAR[q.t]&&!isSus(q.t))bt.push(PAR[q.t].ad);else if(s.pr)bt.push('Sur')}}
 if(bt.length){haber(bt.length>3?`${bt.length} yapı bitti`:`${bt.join(', ')} bitti`,'#9df0ab');if(kynBu()&&!YR.yap&&!YR.sur){nokKur();etkKur()}kaydet()}}
setInterval(isTik,1000);
/* sur yenilenirken eskisi ayakta sayılır, baskında köy açıkta kalmaz */
{const _k=EY.kkst;EY.kkst=i=>{const s=kynP().sur,e=s?.yp==null?s?.tp??1:null;_k(i);if(s&&s.yp===0&&e!=null){s.eski=e;isTik();kkCiz()}}}
const isKal=q=>q.b1==null?'':isYz((q.b1-kynAn())/6e4);
/* kurunca ne kadar süreceği söylenir */
{const _t=EY.kktam;EY.kktam=()=>{const p=kynP(),Y=KKR?.yr,yeni=Y&&!Y.tas&&(Y.k==='sur'||Y.k==='bina'&&!BYB[Y.t]);const n=p.parca.length,bd=yeni&&Y.k==='bina'&&isIlk(Y.t);_t();if(!yeni)return;if(bd&&p.parca[n]?.t===Y.t)p.parca[n].bd=1;const q=Y.k==='sur'?p.sur:p.parca[n];if(!q||q.yp==null)return;isTik();if(q.b1==null)return;
 if(q.hb)pop('İlki bedava, 10 saniyede biter','#9df0ab');else pop(`Ustalar başladı, ${isKal(q)} sonra biter`,'#ffd35a')}}
/* seçince kalan süre; denemede bitirme düğmesi */
const isSc=()=>{const c=KKR?.sc;if(!c)return null;const q=c.k==='bina'||c.k==='ev'?c.o:c.k==='sur'?kynP().sur:c.k==='burc'||c.k==='kapi'?kynP().sur?.yk?.[c.o?.a]:null;return q&&q.yp!=null&&q.b1!=null&&!(q.t&&BYB[q.t])?q:null};
EY.isson=()=>{const q=isSc();if(!ASDN||!q)return;q.b1=kynAn();isTik();kkCiz()};
{const _c=kkCiz;kkCiz=function(){_c();const q=!KKR?.yr&&isSc();if(!q)return;const e=$('kkp'),s=e.querySelector('#kka .sz span'),d=e.querySelector('#kka .dz');if(s)s.textContent=`${isKal(q)} sonra biter`;if(ASDN&&d)d.insertAdjacentHTML('beforeend','<button data-a="isson" class="alt">Bitir (deneme)</button>')}}
/* ---------- köyün hedefleri: eski "kendi şehrini kur" aşamalarının yerine (5-9. aşama) ---------- */
{const _l=y8L;y8L=function(){const L=_l();if(!G.kyn||SHD)return L;const p=kynP(),al=G.kyn.al.length,v=(...t)=>y8Var(p,...t),lg=G.lig?.s||0,by=Object.keys(BYB).filter(byVar).length;Y8().yer=p.id;
 L[4]={ad:'Köy beyi',alt:'Köyünü koruyan',is:[['kapi','Köye sur çek',akSur(p)?1:0,1],['guc','Talim yeri kur',v('talim8','kisla8'),1],['ben','Köydeki aile',al,8]]};
 L[5]={ad:'Ağa',alt:'Askeri olan',is:[['guc','Kışla kur',v('kisla8'),1],['guc','Orduda asker',G.ord?.l?.length||0,10],['ben','Köydeki aile',al,9]]};
 L[6]={ad:'Büyük ağa',alt:'Kapısı çalınan',is:[['yer','Kendi konağını yap',v('konak'),1],['nam',`Ligde ${lgAdi(9)} ol`,Math.min(lg,9),9],['ben','Köydeki aile',al,10]]};
 L[7]={ad:'Yolların beyi',alt:'Büyük yapıları olan',is:[['yer','Büyük yapıları bitir',by,3],['nam',`Ligde ${lgAdi(15)} ol`,Math.min(lg,15),15]]};
 L[8]={ad:'İpek Yolu’nun beyi',alt:'Adını herkesin bildiği',is:[]};return L}}
/* ---------- kayıt yedeği: iki gün oynadıktan sonra, sonra haftada bir hatırlatır ---------- */
const YDKH='ipek-yedek',ydkOku=()=>{try{return JSON.parse(localStorage.getItem(YDKH))||{}}catch(e){return{}}},ydkYaz=o=>{try{localStorage.setItem(YDKH,JSON.stringify({...ydkOku(),...o}))}catch(e){}};
{const _y=YAY.ydk;YAY.ydk=async()=>{ydkYaz({t:Date.now(),s:Date.now()});return _y()}}
let YDKG=0;setInterval(async()=>{if(!G?.kyn||SHD||GR||MNU||window.KYT||window.KYNO||YDKG||G.gun<3||otzAd(KAD||'')||!kynBu()||kilit||kartC||KKR||!$('panel').hidden||document.hidden)return;if(G.i10!=null&&G.i10<9)return;const y=ydkOku();if(Date.now()-Math.max(y.t||0,y.s||0)<7*864e5)return;
 YDKG=1;ydkYaz({s:Date.now()});const c=await kart('Kaydını yedekle','Oyunun yalnız bu telefonda duruyor. Oyunu silersen köyün de gider. Yedeği dosyalarına kaydet ya da kendine yolla, bir gün lazım olur.',[['Yedekle','','nar'],['Sonra','Ayarlar’dan da yapabilirsin','alt']]);if(!c)YAY.ydk()},15000);
/* ---------- hata defteri: sayfa kapansa da son 6 hata durur, görüş mesajına eklenir ---------- */
const HTK='ipek-hata',htOku=()=>{try{return JSON.parse(localStorage.getItem(HTK))||[]}catch(e){return[]}};
let HTN=0;setInterval(()=>{if(HTL.length<=HTN)return;const l=htOku();for(const m of HTL.slice(HTN)){const k=`${SRUM} ${G?.gun||0}. gün ${mod}: ${m}`;if(!l.includes(k))l.push(k)}HTN=HTL.length;try{localStorage.setItem(HTK,JSON.stringify(l.slice(-6)))}catch(e){}},3000);
{const _h=halim;halim=function(){const l=htOku();return _h()+(l.length?`. Eski hatalar: ${l.join(' | ')}`:'')}}
/* ---------- deneme oyuncusu: ada "Otuz Gün" yazılınca 30 gün oynanmış kayıt açılır (otuzgun.js). Başka adların kaydına dokunmaz.
   Kayıttaki saatler açıldığı ana kaydırılır ki hep 30. günde dursun. Adı silip yeniden yazınca baştan yüklenir. Yayından önce kaldırılacak. */
const otzAd=a=>a.toLocaleLowerCase('tr').replace(/[ ._]/g,'')==='otuzgün'||a.toLocaleLowerCase('tr').replace(/[ ._]/g,'')==='otuzgun';
function otzKay({at,G:g}){const an=Date.now(),d=an-at,dg=satG(an)-satG(at);(function f(o){for(const k in o){const v=o[k];if(typeof v==='number'){if(v>1.6e12&&v<2.2e12)o[k]=v+d}else if(v&&typeof v==='object')f(v)}})(g);
 for(const p of g.yr)for(const t of p.kd?.tarla||[])if(t.t0>1e7)t.t0+=Math.round(d/12e4);g.gn0+=dg;if(g.grv?.g)g.grv.g+=dg;if(g.lig?.gd?.g)g.lig.gd.g+=dg;return g}
const OTZA='Otuz Gün';
function otzAc(a,u){const yz=t=>{if(u)u.textContent=t};yz('30. gün yükleniyor…');const s=document.createElement('script');s.src='otuzgun.js';s.onerror=()=>yz('Yüklenemedi, bir daha dene.');
 s.onload=()=>{try{localStorage.setItem(adKey(a),JSON.stringify(otzKay(window.OTUZ)))}catch(e){return yz('Yüklenemedi, bir daha dene.')}if(!KADL.some(b=>adKey(b)===adKey(a)))KADL.push(a);adGec(a)};document.head.append(s)}
{const _a=adAl;adAl=function(){const a=adUy($('mnad').value);if(!a||!otzAd(a)||KADL.some(b=>adKey(b)===adKey(a))||yerel(adKey(a)))return _a();otzAc(a,$('mnau'))}}
/* açılış ekranındaki kısa yol: her basışta 30. gün baştan açılır, oyuncunun kendi kaydı durur */
setInterval(()=>{const v=MNU&&MNU.s==='ana'&&!SHD&&!otzAd(KAD||''),e=$('otzb');if(!v)return e?.remove();if(e)return;const b=document.createElement('button');b.id='otzb';b.type='button';b.textContent='30. güne bak';if(!MNU.k)b.style.marginTop='84px';b.onclick=q=>{q.stopPropagation();ses('altin');otzAc(KADL.find(otzAd)||OTZA,b)};MNU.e.append(b)},250);
document.head.append(Object.assign(document.createElement('style'),{textContent:'#mnu #otzb{position:absolute;width:auto;right:auto;margin:0;left:14px;top:calc(env(safe-area-inset-top) + 74px);z-index:5;min-height:46px;padding:0 18px;border:0;border-radius:23px;background:#ffc52e;color:#3a1c0c;font:400 20px/1 Lalezar,sans-serif;box-shadow:0 3px 0 #b8841a}'}));
/* kayıttan girince üstteki altın 0 kalıyordu: sayaç gerçek altından ayrı düşerse yetişir. Alışveriş ve savaş sahneleri sayacı kendi oynatır, onlara karışmaz */
setInterval(()=>{if(G&&!MNU&&(!kilit||kartC)&&!GR&&!S&&!(typeof VRS!=='undefined'&&VRS)&&Math.round(G.altin)!==gA)altinYaz()},900);
