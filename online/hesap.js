/* Köyün hesabı (3101T): saatte ne üretiliyor, ne yeniyor, fark ne, açığı ne kapatır.
   Ambar sayfasının başında bütünü, Halk sayfasında ve çantanın kervan bölümünde özeti durur. Hız sayıları kkHes'ten gelir (dakikalık), burada saate çevrilir */
const hsS=v=>{const s=v*60;return Math.abs(s)>=10?String(Math.round(s)):kkS(s)},hsI=v=>(Math.round(v*60)<0?'−':'+')+String(Math.abs(Math.round(v*60))),
 /* fırın yokken buğdayın yarısı ekmek olur, dakikada en çok 1,2 buğday gider (kkTik ile aynı) */
 hsPis=r=>r.fir?Math.min(r.fir,r.bug):Math.min(r.bug,1.2)*.5,
 hsB=p=>{const r=kkHes(p),pis=hsPis(r),ck=ckYe(p),gel=pis+r.sut+r.bos;return{r,pis,ck,gel,ye:r.ye,net:gel-r.ye}},
 /* t işine bir kişi daha girse ekmek saatte kaç artar */
 hsDene=(p,t)=>{const o=kkIs(p),s={...o},n0=p.nuf,g0=hsB(p).gel;if(o[t]>=kkEnc(p,t))return 0;let d=0;try{p.is={...s,[t]:s[t]+1};if(kkBos({...p,is:{...s}})<1){const q=['odun','tas','yapi',...Object.keys(KKIY)].find(k=>s[k]>0);if(!q)return 0;p.is[q]--}d=hsB(p).gel-g0}finally{p.is=s;p.nuf=n0}return d};
/* [yazı, düğme yazısı, düğme] */
function hsOgut(p,h){const o=kkIs(p),K=kyVeri(p),b=kkBos(p),r=h.r;
 if(h.net>=-.005){const n=Math.floor((h.net+.005)/.03);return n>0?[`Köy doyuyor. Bu ekmek ${n} kişiye daha yeter.`]:['Ekmek ucu ucuna yetiyor. Köy büyürse yetmez.']}
 if(!K.tarla.length)return['Buğday yok. Önce bir tarla aç.','Tarla aç','kktl:tarla'];
 const ad={tarla:'Tarlaya',firin:'Fırına',otlak:'Otlağa'},L=Object.keys(ad).map(t=>[t,hsDene(p,t)]).filter(q=>q[1]>.004).sort((a,c)=>c[1]-a[1])[0];
 if(L)return[`${ad[L[0]]} bir kişi ver, ekmek saatte ${hsS(L[1])} artar.${b?'':' Boşta kimse yok, başka işten al.'}`,'Kim ne iş yapıyor','kksy:halk'];
 if(!kkSay(p,'firin'))return['Fırın yok, buğdayın yarısı boşa gidiyor. Fırın kur.','Fırın kur','kktl:bina'];
 if(r.fir<r.bug)return o.firin<kkEnc(p,'firin')?['Fırına adam yetişmiyor, başka işten al.','Kim ne iş yapıyor','kksy:halk']:['Buğday çok, fırın yetişemiyor. Bir fırın daha kur.','Fırın kur','kktl:bina'];
 return o.tarla<kkEnc(p,'tarla')?['Tarlada adam eksik, başka işten al.','Kim ne iş yapıyor','kksy:halk']:['Buğday az geliyor. Bir tarla daha aç.','Tarla aç','kktl:tarla']}
const hsSr=(a,v,c='')=>`<div class="hsr ${c}"><span>${a}</span><em>${v}</em></div>`,
 hsOz=(p,h)=>`<div class="hso ${h.net<-.005?'k':'i'}"><span>Saatte <b>${hsS(h.gel)}</b> ekmek çıkıyor, <b>${hsS(h.ye)}</b> yeniyor</span><em>${hsI(h.net)}</em></div>`;
function hsTam(p){const h=hsB(p),r=h.r,og=hsOgut(p,h),o=kkIs(p),bd=p.am?.bugday||0,g=Math.floor(p.nuf),ck=G.kyn.ck?.l.length||0,yig=r.bug-r.fir,
  ml={};kyVeri(p).tarla.forEach((t,i)=>{const u=kkUr(t),m=u[4]||(u[2]==='mal'?u[3]:0);if(m)ml[m]=(ml[m]||0)+r.tr[i]*urVr(p,t)});
  const al=G.kyn.al.filter(a=>!a.is&&!a.y0).map(a=>[KYA[a.i],usUr(a)]).filter(q=>q[1]);
  const sr=m=>m>90?`${kkS(m/60)} saatte`:`${Math.round(m)} dakikada`;
 return`<div class="hs9"><div class="hsk"><h5>Ekmek, saatte</h5>${hsSr(r.fir?`Fırından${o.firin?`, ${o.firin} kişi`:''}`:'Buğdaydan, fırınsız','+'+hsS(h.pis),h.pis?'i':'')}${r.sut?hsSr('Hayvan, sebze ve meyve','+'+hsS(r.sut),'i'):''}${r.bos?hsSr('Bostan, kümes, arı','+'+hsS(r.bos),'i'):''}${hsSr(`${g} kişi yiyor`,'−'+hsS(h.ye-h.ck),'k')}${ck?hsSr(`${ck} çocuk yiyor`,'−'+hsS(h.ck),'k'):''}${hsSr(h.net<-.005?'Eksik':'Artan',hsI(h.net),'t '+(h.net<-.005?'k':'i'))}</div>
 <div class="hsk"><h5>Buğday, saatte</h5>${hsSr(`${kyVeri(p).tarla.length} tarladan, ${o.tarla} kişi`,'+'+hsS(r.bug),r.bug?'i':'')}${hsSr(r.fir?'Fırın en çok pişirir':kkSay(p,'firin')?'Fırında çalışan yok':'Fırın yok',r.fir?hsS(r.fir):'0')}${r.fir?yig>.02?hsSr('Pişmeden kalan','+'+hsS(yig),'t'):yig<-.02?hsSr(bd>=5?`Ambarda ${Math.floor(bd)} buğday birikmiş`:'Gelen buğdayın','hepsi pişiyor','t i'):hsSr('Fırına tam yetiyor','','t i'):''}<h5 class="h2">Gelen, saatte</h5>${hsSr(`Odun, ${o.odun} kişi`,'+'+hsS(r.odun),r.odun?'i':'')}${hsSr(`Taş, ${o.tas} kişi`,'+'+hsS(r.tas),r.tas?'i':'')}${Object.entries(ml).map(([m,v])=>hsSr(MAL[m].ad,'+'+kkS(v*60)+' yük',v?'i':'')).join('')}</div></div>
 <div class="hsn ${h.net<-.005?'k':'i'}"><span>${og[0]}</span>${og[1]?kkD(og[2],og[1],'nar'):''}</div>${al.length?`<div class="hsk hsa"><h5>Ailelerin yaptığı mal</h5>${al.map(([A,u])=>hsSr(`${A.ad}, ${u[0]==='erz'?'erzak':u[0]==='tas'?'taş':kc(MAL[u[0]]?.ad||u[0])}`,`${sr(u[1])} bir`)).join('')}</div>`:''}`}
{const _s=kkSay8;kkSay8=function(p,y){const r=_s(p,y);if(p!==kynP()||SHD||!Array.isArray(r))return r;if(y==='halk')r[1]=hsOz(p,hsB(p))+r[1];else if(y==='ambar'){r[0]='Köyün hesabı';const i=r[1].indexOf('<div class="am">');if(i>=0)r[1]=r[1].slice(0,i)+hsTam(p)+'<h5 class="hsb">Ambarda duran</h5>'+r[1].slice(i)}return r}}
{const _k=pKervan;pKervan=function(){let t=_k();const p=G?.kyn&&!SHD&&kynP();if(!p)return t;const h=hsB(p);return t+`<h4 class="kv8h">Köyün, yukarıdakinden ayrı</h4>${hsOz(p,h)}<p class="hsp">${Math.floor(p.erzak)} ekmek var. Yukarıdaki erzak yalnız yolda yenir. Ayrıntısı: köyde ev resimli düğme, sonra Ambar.</p>`}}
