/* Kendi köyünün kuralları: eski şehir düzeninden kalan gün hesapları köyün yeni düzenini bozmasın.
   Köy ancak savaş gününde zarar görür, yoldan geçen ordu dokunmaz. */
const kmBu=p=>!!G?.kyn&&!SHD&&p?.id===G.kyn.id;
/* ilk yürüyüşlerde yol kesilmez */
{const _h=haritaAc;haritaAc=function(){_h();if(G?.kyn&&!SHD&&!kynIc()&&G.ist.sefer<4)H.gec=60}}
/* gezgin ordu köye saldırmaz, köy ordunun yoluna hedef seçilmez */
{const _s=savasGun;savasGun=function(){const p=!SHD&&kynP(),k=p&&p.k;if(!p)return _s();p.k=null;try{_s()}finally{p.k=k}}}
{const _o=orduUgra;orduUgra=function(p,g){if(!kmBu(p))return _o(p,g);if(p.uyr!==g.id){p.uyr=g.id;haber(`${KR[g.k].ad} ordusu ${p.ad} yanından geçti, çocuklar el salladı`,'#9df0ab')}}}
/* yanan yapıyı köyün ustaları yeniden kurar */
{const _k=kkTik;kkTik=function(){const p=!SHD&&kynP();if(p)for(const q of p.parca)if(q.yan){q.yan=0;if(q.t!=='kazik')q.yp=.1;durK=''}_k()}}
/* gün dönünce: ailelerin evi ve sayısı eksilmez, mutluluğu yalnız köyün kendi hesabı belirler, ihtiyaç tezgâh olmasa da işler */
{const _s=sehirGun;sehirGun=function(){const p=!SHD&&kynP();if(!p)return _s();const ev=p.ev.slice(),hz=p.huz,nf=p.nuf,n=G.kyn.al.reduce((a,q)=>a+KYA[q.i].n,0),gn=p.ins&&varmi(p,'tezgah');_s();if(!gn)ihtGun(p);if(ev.some(e=>!p.ev.includes(e)))p.ev=[...ev,...p.ev.filter(e=>!ev.includes(e))];p.huz=hz;/* köy yalnız ailelerle ve büyüyen çocuklarla kalabalıklaşır (cocuk.js) */p.nuf=Math.max(n,nf)}}
{const _m=kkMut;kkMut=function(p){const m=_m(p),v=kl(Math.round(kanT(p,'h')),-10,10);if(v){m.l.push(['sancak','Kanunların',v,10]);m.h=kl(m.h+v,0,100)}return m}}
/* yolcu köyde zaten olan yapıyı istemez */
{const _z=ziyaret;ziyaret=function(p,g){if(kmBu(p))for(const q of p.parca)if(!p.ac.includes(q.t))p.ac.push(q.t);return _z(p,g)}}
/* boşta kimse yokken açılan tarlaya oduncu ya da taşçı geçer */
{const _o=kkOto;kkOto=function(p,t,n){if(t==='tarla'){const o=kkIs(p);while(kkBos(p)<n){const k=['odun','tas'].filter(k=>o[k]).sort((a,b)=>o[b]-o[a])[0];if(!k)break;o[k]--}}return _o(p,t,n)}}

/* ---------- anlatım kısa sürer ----------
   Tarla, fırın ve ilk kervandan sonra (en geç 15 dakikalık oyunda) susar. Sonra yalnız gereken yerde konuşur:
   kervan beklerse, köy aç kalırsa, oyuncu 3 dakika hiçbir şey yapmazsa (20 saniye görünür). K.ogr anlatımda geçen saniye, K.ogb bitti */
const kmOg=()=>{const K=G?.kyn;if(!K||SHD)return false;if(K.ogb)return true;const p=kynP();if(!p)return false;if(K.al.length>3||(K.ogr||0)>900||K.ay>0&&kyVeri(p).tarla.length&&p.parca.some(q=>q.t==='firin')){K.ogb=1;return true}return false},
 kmAc=()=>{const p=kynP();return!!p&&kyVeri(p).tarla.length>0&&srAcik(p)&&p.erzak<p.nuf*.6};
let KMDI='',KMDT=0;const kmDur=()=>KMDT>180&&KMDT<200;
setInterval(()=>{const K=G?.kyn;if(!K||SHD||MNU||GR||window.KYT||document.hidden)return;if(!K.ogb)K.ogr=(K.ogr||0)+1;const p=kynP(),i=[mod,G.sehir,Math.round(G.altin),K.al.length,K.kv.length,K.ay,K.bk,p?.parca.length,p&&kyVeri(p).tarla.length,!!KKR,Object.values(G.mal).reduce((a,x)=>a+x.n,0)].join();const e=kmDur();if(i!==KMDI){KMDI=i;KMDT=0}else if(!kilit)KMDT++;if(e!==kmDur())hud()},1000);
{const _s=srSira;srSira=function(){if(kmAc())return _s();if(kmOg())return null;/* fırın da kurulduysa sıra kervanda */return kynP()?.parca.some(q=>q.t==='firin')&&kyVeri(kynP()).tarla.length?null:_s()}}
{const _k=kynAk;kynAk=function(){const a=_k();if(!G?.kyn||SHD)return a;if(kynBu()&&kmOg()&&kmAc()&&!a?.ev&&!G.kyn.kv.some(k=>k.es||k.yer))return{t:'Ekmek bitiyor, ev düğmesine dokun',ev:1};if(!a||!kmOg()||kmDur())return a;if(kynBu()){if(G.kyn.kv.some(k=>k.es||k.yer)&&a.b==='kynk')return a;if(kmAc()&&a.ev)return a}return null}}
