/* Paranın uzun yolu: büyüyen kervanın büyüyen gideri ve göz koyulan mal.
 - kapı resmi: 12 yükten sonra malın değerinden pay, yük arttıkça artar. Güzel kaftan ve söz indirir.
 - bakım: hayvan başına günlük para, sürü büyüdükçe tane başı da artar.
 - G.hdf={k,i}: göz koyduğun eşya, üstte yüzük içinde durur. k 'hay' ise i hayvan türü. */
const bakim=()=>{const n=G.hay.length;return n<3?0:Math.round(G.hay.reduce((a,h)=>a+(HAYV[h.t]?.f||100)*.014,0)*(1+.11*(n-2)))},
 /* han: sen 4, yanındaki her asker ve hayvan 2 altın */
 hanF=()=>4+2*(G.as.length+G.hay.length),
 surK=()=>1+.12*Math.max(0,G.hay.length-2),
 kpInd=s=>1-[0,.05,.15,.3,.5][gyL('kaftan')]-((G.sn?.[s]?.soz||0)>45?.15:0),
 kpOran=(s,n=yukN())=>kl((n-12)*.0042,0,.17)*kpInd(s),
 namEn=()=>Math.max(0,...Object.values(G.sn||{}).map(q=>q.nam)),NAMG=[0,0,0,18,40];
const KPL=['Kapı kâtibi yükü saydı, sonra seni, sonra yine yükü.','Kâtip “bu kadar deve bana hep bir şey hatırlatır,” dedi. Vergiyi.','Terazi kapıda. Kedi de terazide. Kediyi düşmeden yazdılar.','“Kervan değil, mahalle,” dedi kâtip, kalemi yaladı.'];
function kapiResmi(s){G.rsb=0;const o=kpOran(s);if(o<=0||!yukN())return;let d=0;for(const m in G.mal)d+=G.mal[m].n*fair(s,m);const a=Math.round(d*o);if(a<4)return;const p=Math.min(a,Math.floor(G.altin*.5));if(p){kazan(-p);gid9('ver',p)}G.rsb=a-p;const iy=gyL('kaftan')>1?' Kaftanına bakıp biraz düştüler.':'';
 pop(`${yeni('kpl',KPL)} Kapı resmi ${a} altın.${G.rsb?` ${G.rsb} altını satıştan kesecekler.`:''}${iy}`,'#ffce7a','hbr')}
/* satışta borç kalan resim kesilir */
function resimKes(g){if(!G.rsb||g<=0)return;const a=Math.min(G.rsb,Math.floor(g*.5));if(!a)return;G.rsb-=a;kazan(-a);gid9('ver',a);pop(`Kapı resmi: −${a} altın${G.rsb?`, ${G.rsb} kaldı`:', bitti'}`,'#ffce7a')}
{const _v=varinca;varinca=function(s,...a){kapiResmi(s);return _v(s,...a)}}
/* ---------- göz koymak ---------- */
const hdF=()=>{const h=G.hdf;return!h?0:h.k==='hay'?Math.round(HAYV[h.i].f*surK()):GIY[h.k][1][h.i].at(-1)},hdAd=()=>G.hdf.k==='hay'?HAYV[G.hdf.i].ad:GIY[G.hdf.k][1][G.hdf.i][0],hdN=()=>G.hdf.k==='hay'?0:NAMG[LVG[G.hdf.k][G.hdf.i]],
 hdYer=()=>{const h=G.hdf,l=h.k==='hay'?Object.keys(AHR).filter(s=>AHR[s].includes(h.i)):YOR[h.k][h.i];return l?l.map(s=>SEH[s].ad).join(', ')+(h.k==='hay'?' hayvan pazarı':' terzisi'):h.k==='hay'?'her hayvan pazarı':'her terzi'};
const HDL=['Artık yolda gözünün önünde yürüyecek.','Gözün kaldı orada. Gözsüz de yürünür, ama yavaş.','Eşya da sana baktı. Karşılıklı bu iş.'];
function hdKoy(k,i){G.hdf={k,i};pop(`${hdAd()}: ${yeni('hdl',HDL)}`,'#ffd35a');ses('zafer');hdYaz();kaydet()}
let hdS='';function hdYaz(){let e=$('hdf');if(!e){e=document.createElement('button');e.id='hdf';e.dataset.a='hedefim';$('ust').children[0].after(e)}if(!G?.hdf||GR){e.hidden=true;hdS='';return}const f=hdF(),o=kl(G.altin/f),s=G.hdf.k+G.hdf.i,t=o>=1&&namEn()>=hdN();e.hidden=false;if(hdS!==s){hdS=s;e.innerHTML=`<img src="${G.hdf.k==='hay'?hayRes(G.hdf.i):giyRes(G.hdf.k,G.hdf.i)}" alt="">`;e.setAttribute('aria-label','Göz koyduğun: '+hdAd())}e.style.setProperty('--o',(o*360|0)+'deg');e.classList.toggle('tm',t);if(t&&!G.hdf.t&&!kilit){G.hdf.t=1;pop(`${hdAd()} artık elini uzatsan senin. ${hdYer()}.`,'#ffd35a','hbr');ses('zafer')}if(o<.9)G.hdf.t=0}
EY.hedefim=async function(){if(kilit||!G.hdf)return;const f=hdF(),n=hdN(),e=Math.max(0,f-G.altin),r=G.hdf.k==='hay'?hayRes(G.hdf.i):giyRes(G.hdf.k,G.hdf.i);const c=await kart('Göz koyduğun',`${hdAd()}. ${f} altın, ${e?e+' altın daha lazım':'kesen yetiyor'}.${n?` Adın da ${n} olmalı, şimdi ${Math.round(namEn())}.`:''} Yeri: ${hdYer()}.`,[['Az kaldı'],['Gözümü çektim','','alt']],[[`<img class="mr" src="${r}" alt="" style="width:104px;height:104px;margin:auto">`]]);if(c===1){G.hdf=null;hdYaz();kaydet()}};
{const _h=hud;hud=function(...a){const r=_h(...a);if(G)hdYaz();return r}}
setInterval(()=>{if(typeof G==='object'&&G&&G.hdf)hdYaz()},900);
