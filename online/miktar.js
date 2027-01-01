/* Miktar çubuğu (3101T): sabit 10, 20, 50 yerine oyuncu kaydırıp istediği kadar seçer. Sınır yalnız paranın ya da elindekinin yettiği kadardır.
   mkSor({bas,soz,ad,mx,v,fy:n=>altın,alt:n=>yazı,dug:n=>yazı,ek:[[yazı,alt yazı]]}) → {n} ya da {e: ek düğmenin sırası}, kapatınca null */
let MKS=null;
const /* büyük sayıda çubuğun başı ince, sonu hızlı gider */mkN=(u,mx)=>{const n=1+(mx-1)*(mx>120?Math.pow(u,2.2):u),s=n<60?1:n<300?5:n<1500?10:50;return u>=1?mx:kl(Math.round(n/s)*s,1,mx)},
 mkU=(n,mx)=>mx<2?1:mx>120?Math.pow((n-1)/(mx-1),1/2.2):(n-1)/(mx-1);
function mkYaz(k){const s=MKS,e=$('mki'),y=$('mkn');if(!s||!e)return;s.n=kl(Math.round(s.n)||1,1,Math.max(1,s.mx));if(k!=='c')e.value=Math.round(mkU(s.n,s.mx)*1000);e.style.setProperty('--d',e.value/10+'%');if(k!=='y')y.value=s.n;
 $('mka').textContent=s.alt?s.alt(s.n):'';const b=$('kart').querySelector('[data-a="kart:0"]');if(!b)return;const yok=s.mx<1;b.disabled=yok;const t=yok?s.yok||'Paran yetmiyor':s.dug(s.n);let f=b.querySelector('.mkt');if(!f){const tu=b.querySelector('kbd,.tk,[class^=tus]');f=document.createElement('span');f.className='mkt';b.textContent='';b.append(f);if(tu)b.append(tu)}f.textContent=t}
async function mkSor(o){const mx=Math.max(0,Math.floor(o.mx)),s=MKS={...o,mx,n:kl(o.v||Math.min(20,mx),1,Math.max(1,mx))};
 const p=kart(o.bas,o.soz,[[s.dug(s.n),'','nar'],...(o.ek||[]).map(q=>[q[0],q[1]||'','alt',q[2]]),['Vazgeç','','alt']],[[`<div class="mk9"><div class="mkb"><input id="mkn" type="number" inputmode="numeric" min="1" max="${mx}" aria-label="Kaç tane"><b>${o.ad}</b></div><div class="kp-g"><button data-a="mkg:-1" class="alt" aria-label="Azalt">−</button><input type="range" id="mki" min="0" max="1000" aria-label="Kaydırarak seç"><button data-a="mkg:1" class="alt" aria-label="Artır">+</button></div><div class="mke"><span>1</span><span id="mka"></span><button data-a="mkg:h" class="alt">En çok ${mx.toLocaleString('tr')}</button></div></div>`]],'mkk');
 $('mki').oninput=e=>{s.n=mkN(e.target.value/1000,Math.max(1,mx));mkYaz('c')};const y=$('mkn');y.oninput=()=>{if(y.value==='')return;s.n=+y.value;mkYaz('y')};y.onchange=()=>mkYaz();y.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')y.blur()};mkYaz();
 const c=await p;MKS=null;const E=(o.ek||[]).length;return c===0?{n:s.n}:c>0&&c<=E?{e:c-1}:null}
EY.mkg=d=>{const s=MKS;if(!s)return;s.n=d==='h'?s.mx:s.n+ +d;ses('tik');mkYaz()};
const mkYet=(f,t=G.altin)=>{/* para kaç taneye yeter */let n=Math.floor(t/Math.max(.01,f));while(n>0&&Math.ceil(n*f)>t)n--;return Math.max(0,n)};
/* 3101V: tezgâhta duran ekmek. Hepsi tek seferde alınır, bitince gerçek saatle dolar. k: fırın ya da han, mx: dolu hali */
const MKFR={bol:150,idare:100,kit:50,ac:0},MKHN=60,MKDL=120,/* boşken dolması, dakika */
 mkDur=(k,mx)=>{const O=G.ekst??={},q=O[k]??={n:mx,t:Date.now()},d=Math.max(0,Date.now()-q.t)/6e4;q.t=Date.now();q.n=Math.min(mx,q.n+d*mx/MKDL);return Math.floor(q.n+1e-6)},
 mkDus9=(k,n)=>{G.ekst[k].n=Math.max(0,G.ekst[k].n-n)},
 /* yarısı dolana kadar geçecek süre */mkDol=(k,mx)=>{const d=Math.ceil(Math.max(0,mx/2-G.ekst[k].n)/mx*MKDL);return d<1?'':d<60?`${d} dakika`:`${Math.round(d/60)} saat`};
/* köye erzak bırakma: yolda lazım olan 1 erzak dışında hepsi bırakılabilir */
const mkBirak=async p=>{const mx=Math.min(Math.floor(G.erzak),Math.floor(erzMax(p)-p.erzak)),r=await mkSor({bas:'Köye erzak bırak',soz:`Sende ${Math.floor(G.erzak)} erzak var. Köyde ${Math.floor(p.erzak)} ekmek var, ambar ${Math.floor(erzMax(p))} alır.`,ad:'erzak',mx,v:Math.min(10,mx),yok:G.erzak<1?'Erzağın yok':'Ambar dolu',dug:n=>`${n} erzak bırak`,alt:n=>`Sende ${Math.floor(G.erzak)-n} kalır`});if(r?.n){G.erzak-=r.n;p.erzak+=r.n;ses('vur');pop(`Köye ${r.n} erzak bırakıldı`,'#9df0ab');hud();kaydet()}};
EY.kkerz=async()=>{if(kartC)return;await mkBirak(kynP());if(KKR)kkCiz()};
/* pazarlıkta kaç yük: düğmelerin altında çubuk */
{const _c=pzCiz;pzCiz=function(...a){const r=_c(...a),z=PZ,d=$('kart').querySelector('.adet');if(!z||!d||z.mx<6)return r;(d.closest('.pz-u')||d).insertAdjacentHTML('afterend',`<input type="range" id="pzn" min="1" max="${z.mx}" value="${z.n}" aria-label="Kaç yük">`);const e=$('pzn'),y=()=>e.style.setProperty('--d',(z.n-1)/(z.mx-1)*100+'%');y();e.oninput=()=>{z.n=+e.value;y();const b=d.querySelector('b');if(b)b.innerHTML=`${z.m?yu(z.n,z.m):z.n+' yük'}<small>${z.n} yük</small>`;pzTop()};e.onchange=()=>pzCiz();return r}}
