/* Silahın ömrü (3013Y, kullanıcının kuralı): sağlamlık 100'den başlar, savaşın sertliğine göre düşer. %1 kalsa da tam güçle vurur,
   savaşın içinde kırılmaz, savaş bitince biter. Sıradan silah ortalama 5, usta işi (%85 üstü) 15, en iyisi (%92 üstü) 20 savaş dayanır.
   Bileme yok, vakti gelen silah kırılır gider. Ligde, köy baskınında ve yol kavgasında da eskir; lig denemesinde ve hızlı savaşta eskimez. Zırh ve pelerin eskimez.
   q.om sağlamlık (yoksa 100). Kendi kılıcın: dövdüğün G.gy.el, satın aldığın G.gy.ko[i]. Eski kılıç (0) kırılmaz */
const soYz=q=>Math.max(1,Math.ceil(q?.om??100)),soGid=q=>{const k=q.mx??q.q;return k>=92?5:k>=85?6.7:20};
/* savaşın sertliği: süre ve aldığın yara. Ortası 1 */
const soSrt=(t,y)=>kl(.35+.45*Math.min(2,t/85)+.4*kl(y),.5,1.6),soSert=()=>{const T=S.T[0];return soSrt(S.t,1-meyCan(T)/(meyTop(T)||1))};
const SOEFS={};/* efsane kılıç: {sıra: savaş başına düşen}, sandikci.js yazar */
const soAnaO=()=>{const i=G.gy.kilic;if(!i)return null;if(i===KNDI)return G.gy.el||null;const K=G.gy.ko??={};return K[i]??={om:100,mx:85,i}},
 soAnaAd=()=>GIY.kilic[1][G.gy.kilic]?.[0]||'Kılıcın',
 soAnaY=()=>{const o=soAnaO();return o?`${soAnaAd()}, sağlamlığı %${soYz(o)}.`:'Eski kılıcın hiç kırılmaz.'},
 /* elindeki kılıç: ucuz pala 5 gibi değil, tek tek dövülür ya da alınır, 10-20 savaş gider */
 soAnaG=o=>o.i?SOEFS[o.i]||[0,10,7,5.8,5][o.i]||[0,10,7,5.8,5][LVG.kilic[o.i]]||10:(o.q>=85?5:10);
function soAnaKir(){const i=G.gy.kilic,ad=soAnaAd();if(i===KNDI)G.gy.el=null;else delete G.gy.ko[i];G.gy.has=G.gy.has.filter(k=>k!=='kilic'+i);G.gy.kilic=[3,2,1].find(k=>k!==i&&G.gy.has.includes('kilic'+k))||0;for(const k in RSM)if(k.startsWith('g_kilic'+i)||k.startsWith('ben'))delete RSM[k];return ad}
function soSavas(s=soSert(),W=S.T[0].wb||new Set,ben=1){const kr=[],az=[],g=slG();let n=0;const dus=(q,k)=>{q.om=(q.om??100)-k*s*rr(.85,1.15);n++;return q.om<=0};
 for(const k in g.l){const t=k.slice(0,-1),A=SLH[t]?.[+k.slice(-1)];g.l[k]=g.l[k].filter(q=>{if(!W.has(q))return true;if(dus(q,soGid(q))){kr.push(`beş ${kc(A.k)}`.replace('beş uzun',`beş uzun ${t==='miz'?'mızrak':'yay'}`).replace('beş kısa',`beş kısa ${t==='miz'?'mızrak':'yay'}`));return false}if(q.om<=20)az.push(1);return true})}
 const w=slSen();if(!ben);else if(w==='kilic'){const o=soAnaO();if(o){if(dus(o,soAnaG(o)))kr.push(soAnaKir());else if(o.om<=20)az.push(1)}}else{const q=g.sn[w];if(q){if(dus(q,soGid(q))){delete g.sn[w];g.sen='kilic';kr.push(`senin ${kc(SLB[w].ad)}`)}else if(q.om<=20)az.push(1)}}
 return{n,kr,az:az.length}}
const soKr=kr=>{const m={};for(const k of kr||[])m[k]=(m[k]||0)+1;return Object.entries(m).map(([k,n])=>n>1?k.replace(/^beş/,['','','on','on beş','yirmi','yirmi beş','otuz'][n]||n*5):k)};
const soSonY=()=>{const d=S?.slDet;if(!d)return'';const L=soKr(d.kr);
 return(L.length?`<span class="sokr">Kırılan: <b>${akYaz(L)}</b></span>`:'')+(d.az?`<span><b>${d.az>1?d.az+' takım':'Bir'}</b> silah kırılmak üzere</span>`:'')};
/* köy baskını (3014A): askerin elindeki takımlar ve sen savaştaysan kendi silahın da eskir. D.as'taki sırayla dağıtılır, slVer gibi */
const soTk=L=>{const s={};return L.map(t=>slL(t,slSec(t))[Math.floor((s[t]=(s[t]??-1)+1)/5)])},
 /* silahın baskındaki gücü: silahsız asker %30, iyi kılıçlı daha sert. 1 = %60 kalite */soGc=q=>(.8+.2*(q??SLESK)/100)/.92;
function soBaskin(D,r,oy){const W=new Set(soTk((D.as||[]).map(a=>a[0])).filter(Boolean));if(!W.size&&!oy)return'';const d=soSavas(soSrt(r.sn*2.5/* baskın kısa sürer */,(r.ol?.length||0)/Math.max(1,D.as.length)),W,oy?1:0),L=soKr(d.kr);return(L.length?`Kırılan: ${akYaz(L)}`:'')+(d.az?`${L.length?'. ':''}${d.az>1?d.az+' takım':'Bir takım'} silah kırılmak üzere`:'')}
let soAna;/* silahlik.js */
/* yapı fiyatı (3014N, kullanıcının kararı): köydeki en ucuz bina 1000 altın, indirimle de altına inmez. FYT yalnız satın alma fiyatıdır;
   süre, tamir ve deneyim eski PAR.f ile hesaplanır. Aynı binanın ikincisi yarım kat pahalı. Süs, ağaç ve ufak eşya bina sayılmaz, eski fiyatın 10 katı. */
const FYS=new Set(['sus','ufak','agac']),FYT={odunluk:1000,firin:1000,cesme:1000,ates:1000,ari:1000,kuyu:1200,tasci:1200,kumes:1200,bahce:1500,tezgah:1500,depo:1800,cayhane:2200,agil:2500,talim8:2500,terzi8:2800,marangoz:3000,degirmen:3500,oda:4000,ambar:4000,nalbant:4500,sifa:4500,okul:5000,kisla8:5000,kule:5000,hamam:6000,mescit:7500,konak:10000,e_konak:20000,e_saray:40000,e_carsi:60000,e_cami:90000},
 fySus=t=>FYS.has(KKY[t]?.[5])||t==='golge',fyKy=()=>!!G?.kyn&&!SHD&&(typeof YR==='undefined'||!YR?.pl||YR.pl.id===G.kyn.id);
/* indirimsiz fiyat */
function fyTam(t){const f=PAR[t].f;if(!fyKy()||t==='kazik'||t==='fener')return f;if(fySus(t))return f*10;const n=t.startsWith('e_')?0:(kynP()?.parca||[]).filter(q=>q.t===t).length;return Math.round((FYT[t]||Math.max(1000,f*40))*(1+n*.5)/100)*100}
/* kaldırınca geri gelen */const fyGer=q=>q.bd?0:Math.round((fyKy()?fySus(q.t)?PAR[q.t].f*10:Math.max(FYT[q.t]||PAR[q.t].f*40,0):PAR[q.t].f*.5/.3)*.3*(q.t==='fener'?0:1));
document.head.append(Object.assign(document.createElement('style'),{textContent:'.snx .sokr{color:#a8232f}'}));
