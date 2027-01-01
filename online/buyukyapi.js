/* Köyün büyük yapıları (3013D): kervansaray, kapalı çarşı, büyük cami. Çizimleri sehirkur.js ESR'den gelir.
   Altın, odun, taş ve mal ister; ustalar gerçek saatle bitirir: parça kaydında yp (0..1), b0 başlangıç, b1 bitiş anı.
   BYB: sa kaç saat sürer, m istediği mallar. Kervansaray bir kervan yeri açar (kynEnC), çarşı her saat kira biriktirir (p.byk an, en çok BYKS saat), cami mutluluk verir */
const BYB={e_saray:{ad:'Kervansaray',f:12000,r:4.9,od:120,ts:200,sa:48,n:'Aynı anda bir kervan daha yollarsın',m:{kumas:10,comlek:6}},
 e_carsi:{ad:'Kapalı çarşı',f:20000,r:4.9,od:150,ts:250,sa:72,n:'Dükkânlar her saat 60 altın kira verir',m:{ipek:6,baharat:8,bakir:8}},
 e_cami:{ad:'Büyük cami',f:30000,r:5.4,od:100,ts:350,sa:96,n:'Köyün mutluluğu 10 artar',m:{cini:8,cam:10,hali:10,mum:6}}},BYKR=60,BYKS=24;
KKG.push(['buyuk','Büyük']);
for(const t in BYB){const B8=BYB[t];KKY[t]=[B8.ad,B8.f,B8.r,B8.od,B8.ts,'buyuk',B8.n,0];PAR[t]={ad:B8.ad,f:B8.f,r:B8.r,od:B8.od,ts:B8.ts,n:B8.n,ck:0,ky:1}}
const byBul=t=>G?.kyn&&kynP()?.parca.find(q=>q.t===t),byVar=t=>{const q=byBul(t);return!!q&&q.yp==null&&!q.hal},
 byEk=t=>Object.entries(BYB[t].m).filter(([m,n])=>Math.floor(kynN(m))<n),
 byKal=q=>isYz((q.b1-kynAn())/6e4),
 byKira=p=>byVar('e_carsi')&&p.byk?Math.floor(Math.min(BYKS,Math.max(0,(kynAn()-p.byk)/36e5))*BYKR):0;
/* saat ilerledikçe yapı yükselir, oyun kapalıyken de */
function byTik(){if(!G?.kyn||SHD||GR||MNU||window.KYT)return;const p=kynP();if(!p)return;for(const q of p.parca){if(!BYB[q.t]||q.yp==null)continue;q.b0??=kynAn();q.b1??=q.b0+BYB[q.t].sa*36e5;q.yp=kl((kynAn()-q.b0)/(q.b1-q.b0),0,.995);if(kynAn()>=q.b1){delete q.b0;delete q.b1;if(q.t==='e_carsi')p.byk=kynAn();khBit({q});san('nam',10);xpKat(200);haber(`${BYB[q.t].ad} bitti`,'#ffd35a');if(kynBu()&&!YR.yap&&!YR.sur){ses('zafer');nokKur();etkKur()}kaydet()}}}
setInterval(byTik,1000);
/* mutluluk */
{const _m=kkMut;kkMut=function(p){const r=_m(p);if(byVar('e_cami')&&p===kynP()){r.l.push(['koyev','Büyük cami',10,10]);r.h=kl(r.h+10,0,100)}return r}}
/* listede istediği mallar da görünür, her birinden bir tane kurulur */
{const _s=kkSay8;kkSay8=function(p,y){if(y!=='bina'||KKR.gr!=='buyuk')return _s(p,y);const r=_s(p,y);const k=r[1].indexOf('<div class="gr">');
 return[r[0],r[1].slice(0,k)+`<div class="byl">${Object.keys(BYB).map(t=>{const B8=BYB[t],m=kkMz(B8.od,B8.ts),f=pfi(t)+m.ek,q=byBul(t),ek=byEk(t);return`<div class="${q?'var':''}"><img src="${kkB(t)}" alt=""><section><b>${B8.ad}</b><p>${B8.n}. ${q?q.yp!=null?`<u>${byKal(q)} sonra biter</u>`:'<u>Köyünde var</u>':`${isYz(B8.sa*60)} sürer.`}</p>${q?'':`<p class="mlz">${Object.entries(B8.m).map(([a,n])=>{const v=Math.min(n,Math.floor(kynN(a)));return`<span class="${v>=n?'tm':''}">${y8Rs(a)}${kc(MAL[a].ad)} ${v}/${n}</span>`}).join('')}</p>`}</section>${q?'':`<button data-a="kkbn:${t}" ${ek.length||G.altin<f?'disabled':''}><b>Kur</b>${kkEm(f,m)}</button>`}</div>`}).join('')}</div>`]}}
{const _b=EY.kkbn;EY.kkbn=t=>{if(BYB[t]&&(byBul(t)||byEk(t).length))return ses('kotu');_b(t)}}
{const _t=EY.kktam;EY.kktam=()=>{const Y=KKR?.yr,t=Y&&!Y.tas&&Y.k==='bina'&&BYB[Y.t]?Y.t:0;if(!t)return _t();if(byBul(t)||byEk(t).length)return ses('kotu');const n=kynP().parca.length;_t();const q=kynP().parca[n];if(q?.t!==t)return;for(const m in BYB[t].m)kynDus(m,BYB[t].m[m]);q.b0=kynAn();q.b1=q.b0+BYB[t].sa*36e5;pop(`Ustalar başladı, ${isYz(BYB[t].sa*60)} sonra biter`,'#ffd35a');kaydet()}}
/* seçince ne kadar kaldığı; denemede beklemeden bitirme */
EY.byson=()=>{const q=KKR?.sc?.o;if(!ASDN||!q?.b1)return;q.b1=kynAn();byTik();kkCiz()};
{const _c=kkCiz;kkCiz=function(){_c();const q=KKR?.sc?.k==='bina'&&KKR.sc.o;if(!q||!BYB[q.t]||q.yp==null||q.b1==null)return;const e=$('kkp'),s=e.querySelector('#kka .sz span'),d=e.querySelector('#kka .dz');if(s)s.textContent=`${byKal(q)} sonra biter`;if(ASDN&&d)d.insertAdjacentHTML('beforeend','<button data-a="byson" class="alt">Bitir (deneme)</button>')}}
/* çarşının kirası */
function byTopla(){const p=kynP(),n=byKira(p);if(!n)return pop('Kasa daha boş','#ffe29a');p.byk=kynAn();kazan(n);paraUc();ses('para');pop(`+${n} altın kira`,'#ffd35a');nokKur();etkKur();hud();kaydet()}
{const _n=nokKur;nokKur=function(){_n();if(!kynBu()||biniyor())return;const q=byBul('e_carsi');if(q&&q.yp==null&&!q.yan&&!q.hal)YER.push({id:'bycarsi',ad:'',nx:q.x+sin(q.r)*4.4,nz:q.z+cos(q.r)*4.4,ry:0,dg:'Kirayı topla',f:byTopla,r:3.6,yok:1})}}
/* yapının sayfası */
{const _y=ksfYapi;ksfYapi=function(q){const B8=BYB[q.t];if(!B8)return _y(q);const p=kynP();let ic='';
 if(q.yp!=null)ic=ksfS('Durumu',`Ustalar çalışıyor. ${q.b1?byKal(q):isYz(B8.sa*60)} sonra biter. Oyun kapalıyken de iş sürer.`);
 else if(q.t==='e_saray')ic=ksfS('Faydası',`Aynı anda ${kynEnC()} kervan yollayabilirsin. Biri kervansaraydan geliyor.`)+ksfS('Şimdi',G.kyn.kv.length?`${G.kyn.kv.length} kervanın yolda.`:'Bütün kervanların köyde.');
 else if(q.t==='e_carsi')ic=ksfS('Faydası',`Dükkânlar her saat ${BYKR} altın kira verir.`)+ksfS('Kasa',`${byKira(p)} altın birikti. Kasa ${BYKR*BYKS} altında dolar, günde bir kere uğrayıp toplaman yeter.`);
 else ic=ksfS('Faydası','Köyün mutluluğu 10 artar. Mutlu köylü daha çok çalışır.');return{ad:B8.ad,alt:B8.n,ic,dug:[]}}}
{const s=document.createElement('style');s.textContent=`.byl{display:grid;gap:8px}.byl>div{display:flex;align-items:center;gap:9px;padding:6px;background:#fffaf0;border:2px solid #d0a968;border-radius:14px;color:#3a1c0c;text-align:left}.byl>.var{background:#eef3dc}.byl img{width:84px;height:74px;object-fit:cover;border-radius:10px;flex:none}.byl section{flex:1;min-width:0}.byl section>b{font:400 18px/1.1 Lalezar,sans-serif}.byl p{margin:2px 0 0;font:500 13px/1.25 Vazirmatn,sans-serif}.byl u{text-decoration:none;font-weight:700;color:#3f6b1f}.byl .mlz{display:flex;flex-wrap:wrap;gap:3px 8px}.byl .mlz span{display:inline-flex;align-items:center;gap:3px;color:#a02a20;font-weight:700}.byl .mlz .tm{color:#3f6b1f}.byl .mlz img,.byl .mlz .r8s{width:20px;height:20px;border-radius:5px}.byl button{flex:none;padding:6px 10px;min-height:48px;border-radius:12px}.byl button em{display:flex;flex-wrap:wrap;justify-content:center;gap:2px;max-width:92px;font:400 13px/1.1 Lalezar,sans-serif;font-style:normal}.byl button em i{width:10px;height:10px;border-radius:50%;background:#ffc52e}.byl button em u,.byl button em u svg{width:13px;height:13px;color:inherit}`;document.head.append(s)}
