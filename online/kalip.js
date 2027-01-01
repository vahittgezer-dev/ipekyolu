/* Kalıp ve miktar: her atölyede önce NE yapacağını, sonra NE KADAR malzemeyle yapacağını seçersin.
 KLP[z]: kalıplar {k ad bl(tek satır huy) id(kararı) mn mx st tb(taban fiyat) r(rütbe) is(kim ister)}. ra = miktar/karar: iş boyunca KZ.ra, eserde sk.ag (yüzde).
 Açılan yükten artan G.hs'te durur (gram, metre, kilo). Kervanda kullanılan el işi G.kes'te. */
const KLP={
 demir:[{k:'hancer',ad:'Hançer',bl:'Kısa, ucu ince. Az demirle olur.',id:350,mn:150,mx:900,st:50,tb:24,is:'Hancılar'},
  {k:'duz',ad:'Düz kılıç',bl:'Eğriyi hiç affetmez. Suya dümdüz girmeli.',id:1000,mn:300,mx:2000,st:50,tb:46,is:'Askerler'},
  {k:'sem',ad:'Hilal kılıç',bl:'Kenarına vurarak bük. İyi keser, narindir.',id:900,mn:300,mx:2000,st:50,tb:52,is:'Süvariler'},
  {k:'yat',ad:'Yatağan',bl:'Kısa ve hızlı. Beli içe kıvrılır.',id:850,mn:300,mx:1800,st:50,tb:50,is:'Yolcular'},
  {k:'pala',ad:'Pala',bl:'Ucuna doğru genişler. Orayı çok döv.',id:1300,mn:400,mx:2400,st:50,tb:52,is:'Kale erleri'},
  {k:'cat',ad:'Çatal uçlu',bl:'Ucu ikiye yarılır. İki kol eşit olacak, ince yer çabuk çatlar.',id:1100,mn:400,mx:2000,st:50,tb:66,r:1,is:'Beyler'}],
 dokuma:[{k:'kaftan',ad:'Kaftan',bl:'Uzun kumaş ister, sonra kesip dikersin.',id:5,mn:2,mx:20,st:.5,tb:1,is:'Tüccarlar'},
  {k:'sarik',ad:'Sarık',bl:'İnce ve uzun. İpi ince eğir.',id:4,mn:1.5,mx:12,st:.5,tb:.72,is:'Hocalar'},
  {k:'kusak',ad:'Kuşak',bl:'Dar ama sıkı. Gevşek ilmek belde durmaz.',id:2,mn:.5,mx:8,st:.5,tb:.56,is:'Hamallar'},
  {k:'heybe',ad:'Heybe',bl:'Yük taşıyacak, kalın iplik ister.',id:2.5,mn:1,mx:10,st:.5,tb:.68,is:'Kervancılar'},
  {k:'kilim',ad:'Kilim',bl:'Deseni büyük. Kenarı düz gitmeli.',id:3,mn:1,mx:12,st:.5,tb:.95,r:1,is:'Han sahipleri'}],
 cam:[{k:'bardak',ad:'Bardak',bl:'Küçük nefes. Ağzı açık kalacak.',id:250,mn:100,mx:900,st:50,tb:20,is:'Çayhaneler'},
  {k:'surahi',ad:'Sürahi',bl:'Karnı geniş, boynu dar. Bol cam ister.',id:800,mn:300,mx:1800,st:50,tb:34,is:'Konaklar'},
  {k:'sise',ad:'Şişe',bl:'Boynu upuzun. Çok ısınırsa boynu sarkar.',id:450,mn:150,mx:1300,st:50,tb:26,is:'Attarlar'},
  {k:'kandil',ad:'Kandil',bl:'Ağzı en geniş yeri. İnce olursa ışığı güzel olur.',id:600,mn:200,mx:1500,st:50,tb:32,is:'Hanlar'},
  {k:'pencere',ad:'Pencere camı',bl:'Üfle, sonra hızla çevir, kendi kendine açılır. Yavaşlarsan kapanır.',id:1000,mn:400,mx:2000,st:50,tb:38,r:1,is:'Yapı ustaları'}],
 tas:[{k:'levha',ad:'Süslü levha',bl:'Yuvarlak yont, desenini oy.',id:20,mn:8,mx:48,st:2,tb:1,is:'Konaklar'},
  {k:'gulle',ad:'Gülle',bl:'Desen yok. Tam yuvarlak ve tam ağır olacak, yoksa düz gitmez.',id:28,mn:8,mx:64,st:2,tb:.86,is:'Kaleler'},
  {k:'zemin',ad:'Zemin taşı',bl:'Kenarları düz, köşeleri tam. Yanına bir tane daha gelecek.',id:12,mn:4,mx:36,st:2,tb:.8,is:'Yol ustaları'},
  {k:'sutun',ad:'Sütun başlığı',bl:'Altı dar, üstü geniş. İki yanı birbirinin aynı olacak.',id:40,mn:14,mx:90,st:2,tb:1.15,is:'Yapı ustaları'},
  {k:'heykel',ad:'Aslan heykeli',bl:'Kulağı, burnu ince yer. Oraya hafif vur.',id:34,mn:12,mx:80,st:2,tb:1.35,r:1,is:'Beyler'}],
 cay:[{k:'yesil',ad:'Yeşil çay',bl:'Az ov, çabuk ateşe al. Kaynar su sevmez.',id:200,mn:60,mx:600,st:20,tip:0,tb:1,is:'Hekimler'},
  {k:'altin',ad:'Altın çay',bl:'Yarı yolda durdur. Ne yeşil ne siyah.',id:220,mn:60,mx:640,st:20,tip:1,tb:1.1,is:'Saraylar'},
  {k:'siyah',ad:'Siyah çay',bl:'İyice ov, kararana kadar bekle. Kaynar su ister.',id:240,mn:60,mx:680,st:20,tip:2,tb:1,is:'Çayhaneler'},
  {k:'kizil',ad:'Kızıl çay',bl:'Siyaha varmadan yakala. Aralığı dar.',id:240,mn:60,mx:680,st:20,tip:3,tb:1.5,r:2,is:'Saraylar'},
  {k:'tugla',ad:'Kervan çayı',bl:'Kavrulan yaprağı kalıba basarsın. Yolda bozulmaz.',id:500,mn:160,mx:1300,st:20,tip:2,tb:1.35,r:1,is:'Kervancılar'}]};
const KPBR={demir:['g',1e3],dokuma:['m',1],cam:['g',1e3],tas:['kg',1],cay:['g',1e3]},
 KPSZ={demir:['Karpuza değince kırılır','Hafif ve keskin, ama narin','Kararında','Ağır ve sağlam, kolu yorar','Bu kadarı kalıba sığmaz'],
  dokuma:['Yarısı açıkta kalır','Biraz kısa olur','Kararında','Bol gelir, kumaş artar','Dolanır, birbirine girer'],
  cam:['İncecik, üflerken patlar','İnce ve hafif, çabuk kırılır','Kararında','Kalın ve ağır','Çubuktan sarkar, toparlanmaz'],
  tas:['Yarısı eksik kalır','Küçük çıkar','Kararında','Büyük, çok yontma ister','Kaba kalır, bitmez'],
  cay:['Su gibi olur','Açık olur','Kararında','Koyu ve sert','Zehir gibi acı olur']},
 /* bir yükten kaç birim iş çıkar */KLY={demir:1e4,celik:1e4,sucel:5e3,pamuk:25,keten:20,ipek:20,kum:2e4,kumtas:60,mermer:60,yesim:20,lazurit:20,cay:5e3};
const kpB=(z,k)=>KLP[z].find(q=>q.k===k)||KLP[z][0],kpY=r=>r<.6?0:r<.85?1:r<=1.2?2:r<=1.6?3:4,
 kpM=(z,g)=>{const b=KPBR[z][0];return b==='g'&&g>=1e3?String(+(g/1e3).toFixed(2)).replace('.',',')+' kg':String(+g.toFixed(1)).replace('.',',')+' '+(b==='m'?'metre':b==='g'?'gram':b)},
 /* miktar yanlışsa iş ne kadar iyi olursa olsun tavanı düşer */kpC=r=>r==null?1:r<1?1-kl((.9-r)/.35)*.5:1-kl((r-1.15)/.55)*.55;
/* ---------- açılmış yük: kalanı heybede durur ---------- */
const kpVar=m=>(G.hs?.[m]||0)+(G.mal[m]?.n||0)*(KLY[m]||1),
 kpF=(m,g)=>Math.max(1,Math.round(MAL[m].f*1.25*g/KLY[m]));
/* birim fiyatı: metresi, kilosu */const kpBF=(m,b=1)=>{const f=MAL[m].f*1.25*b/KLY[m];return(f<10?String(+f.toFixed(1)).replace('.',','):Math.round(f))+' altın'};
function kpAl(m,g){const h2=G.hs??={},x=G.mal[m];let top=0;if(kpVar(m)>=g){while((h2[m]||0)<g&&x?.n>0){h2[m]=(h2[m]||0)+KLY[m];x.n--;(G.hf??={})[m]=x.f}if(x&&x.n<=0)delete G.mal[m];h2[m]=+(h2[m]-g).toFixed(1);top=Math.round((G.hf?.[m]??MAL[m].f)*g/KLY[m]);if(h2[m]<=0)delete h2[m];return Math.max(1,top)}const f=kpF(m,g);kazan(-f);return f}
/* ---------- resimler: kesik çizgi kalıp, dolu yer senin işin ---------- */
const kpP=l=>'M'+l.map(q=>q.map(v=>v.toFixed(1)).join(' ')).join('L')+'Z';
/* kabza solda, uç sağda; iki kenarı dolaşan nokta dizisi */
function kpBic(t,sk,cx=0){const L=DTUR[t].L,W=DTUR[t].W,S=112/1.42,a=[],b=[],X0=t==='hancer'?26:4,n=26,f=sk.f;for(let i=0;i<=n;i++){const u=i/n*(cx?sk.cf?.[cx<0?0:1]??1:1),v=cx&&u>.6?u:i/n,g=f?dvF(f,v)/100:1,kv=agzEg(t,1,v,sk)+(cx?agzYr(v)*cx:0),w=W*.5*agzEn(t,sk.md,v,cx)*(g<1?lp(.42,1,g):1+(g-1)*1.15)*agzAg(sk);a.push([X0+v*L*S,26+(kv-w*1.45)*S*.95-(sk.bk||0)*6*v*v]);b.unshift([X0+v*L*S,26+(kv+w*1.45)*S*.95-(sk.bk||0)*6*v*v])}return kpP([...a,...b])}
const KPR={demir(k,M,r){const t=k==='hancer'?k:'kilic',md=k==='hancer'?'':k,yk=k==='cat'?[-1,1]:[0],i=s=>yk.map(c=>`<path d="${kpBic(t,s,c)}"/>`).join(''),id=i({md}),s=M?.sk||(r?{md,ag:r*100}:0),pr=s?.pr;return[id,s?i({...s,md:s.md??md}):'',renkH(pr==null?0x9fb0bc:zRen(0x6a6058,0xd8e6ee,pr/100)),`<path d="M${t==='hancer'?26:4} 17v18M${t==='hancer'?16:-6} 26h10" stroke="#6b4428" stroke-width="5" fill="none"/>`]},
 /* ağzı yukarıda duran cam */cam(k,M,r){const c=renkH(M?.c??0x6fb8a0);if(k==='pencere'){const y=(q,e=0)=>`<ellipse cx="30" cy="30" rx="${26*q*(1+e*.5)}" ry="${26*q*(1-e*.6)}"/>`,q=M?(M.sk.pn||100)/100:r?r<1?.55+.45*r:r>1.6?.82:1:0;return[y(1),q?y(q,M?.sk.ey||0):'',c,`<g fill="none" stroke="#0003"><circle cx="30" cy="30" r="${14*(q||1)}"/><circle cx="30" cy="30" r="4" fill="#0003"/></g>`]}
  const D=cmD(k),L=52*Math.min(1.05,D.ln||1),y0=58-L,f=(p,s=1,e=0)=>{const a=[],b=[];p.forEach((v,i)=>{const u=i/(CN-1),y=58-(1-u)*L*s,x=30+e*18*sin(PI*u);a.push([x+v*17*s,y]);b.unshift([x-v*17*s,y])});return`<path d="${kpP([...a,...b])}"/>`};return[f(D.p)+(k==='surahi'?`<path d="M${30+17*.34} ${y0+8}q19 4 9 ${L*.42}"/>`:''),M?f(M.cz.map(v=>v/100),1,M.sk.ey):r?f(D.p,r<1?.62+.38*r:1+(r-1)*.3):'',c]},
 tas(k,M,r){const f=(q,s=1)=>`<path d="${kpP(Array.from({length:q.length},(_,i)=>{const a=i/q.length*2*PI;return[30+cos(a)*q[i]*25*s,30-sin(a)*q[i]*25*s]}))}"/>`,H=Array.from({length:64},(_,i)=>TYKP[k](i/64*2*PI)),ek=k==='levha'?TDES.lale.c:TYOY[k],s=r?r<1?.55+.45*r:1+(r-1)*.35:1;return[f(H),M?f(M.sk.kn.map(v=>v/100)):r?f(H,s):'',renkH(M?.c??0xb0a08a),(M?.cz?.length?M.cz:ek||[]).map(l=>`<path d="M${l.map(p=>(30+(p[0]-50)*.5).toFixed(1)+' '+(30+(p[1]-50)*.5).toFixed(1)).join('L')}" fill="none" stroke="#0006" stroke-width="1.6"/>`).join('')+(k==='gulle'?'<circle cx="22" cy="21" r="5" fill="#fff5"/>':'')]},
 cay(k,M,r){const T=CYT[kpB('cay',k).tip],c=M?.c??(r?r<1?zRen(0xe6e2cc,T.dem,kl((r-.3)/.7)):koyu(T.dem,1-kl((r-1)*.8,0,.75)):T.dem);if(k==='tugla'){const f=(l,s=1)=>`<path d="M6 48V${(48-24*l[0]*s).toFixed(1)}${l.map((v,i)=>`H${6+(i+.0)*9.6}V${(48-24*v*s).toFixed(1)}H${(6+(i+1)*9.6).toFixed(1)}`).join('')}V48Z"/>`,l=[1,1,1,1,1];return[f(l),M?f((M.sk.tg||[]).map(v=>v/100)):r?f(l,r<1?.4+.6*r:1+(r-1)*.4):'',renkH(koyu(cyRen(T.t),1.25)),'<path d="M19 22V48M41 22V48" stroke="#d9b56a" stroke-width="2.5"/>']}
  const g='<path d="M18 6C18 18 24 24 24 31C24 39 17 44 18 52Q30 58 42 52C43 44 36 39 36 31C36 24 42 18 42 6Z"/>';return[g,'<path d="M19.500 14C21 22 24 25 24 31C24 39 17 44 18 52Q30 58 42 52C43 44 36 39 36 31C36 25 39 22 40.500 14Z"/>',renkH(c),'<ellipse cx="30" cy="56" rx="19" ry="3" fill="none" stroke="#a87a3a" stroke-width="2"/>']}};
KPR.dokuma=(k,M,r)=>{const c=M?.c??0xb8443a,a=renkH(M?.a?.[0]??0xf4ead2),s=M?.sk,q=s?.ks,f=(l,o=1)=>`<path d="${kpP(l.map(p=>[30+p[0]*o,4+p[1]]))}"/>`,ks=k==='kaftan'?(M?kdKisa(s.ag/100):r?kdKisa(r):1):1;
 if(k==='kaftan'){const id=kdKes('kaftan').l.filter((_,i)=>i%2===0).map(p=>[p.p[0]*52,-p.p[1]*46]),ic=M?kdBic(M).map(p=>[p[0]*52,-p[1]*46]):id;return[f(id),M||r?f(ic.map(p=>[p[0]*(r>1.25?1+(r-1)*.12:1),Math.min(p[1],54*ks)])):'',renkH(c),`<path d="M30 9V${(4+50*ks).toFixed(0)}" stroke="${a}" stroke-width="2"/>`]}
 const o=M?(s.ag||100)/100:r||1,w=kl(.5+o*.5,.6,1.3);if(k==='sarik'){const g=z=>`<ellipse cx="30" cy="34" rx="${25*z}" ry="${15*z}"/><path d="M${30-15*z} ${34-10*z}Q30 ${34-36*z} ${30+15*z} ${34-10*z}Z"/>`;return[g(1),M||r?g(w):'',renkH(c),`<path d="M8 30Q30 48 52 30M10 38Q30 22 51 39" fill="none" stroke="${a}" stroke-width="2"/>`]}
 if(k==='kusak'){const g=z=>`<rect x="22" y="4" width="16" height="${46*z}"/>`;return[g(1),M||r?g(Math.min(1.15,w)):'',renkH(c),`<path d="M22 14h16M22 24h16M22 34h16" stroke="${a}" stroke-width="3"/><path d="M24 50v6M28 50v6M32 50v6M36 50v6" stroke="${a}"/>`]}
 if(k==='heybe'){const g=z=>`<path d="M6 10H54V18H${54}V${18+32*z}H34V20H26V${18+32*z}H6Z"/>`;return[g(1),M||r?g(Math.min(1.2,w)):'',renkH(c),`<path d="M9 32h14M37 32h14" stroke="${a}" stroke-width="4"/>`]}
 const g=z=>`<rect x="6" y="${30-22*z}" width="48" height="${44*z}"/>`;return[g(1),M||r?g(Math.min(1.12,w)):'',renkH(c),`<path d="M10 14h40M10 46h40M30 20l10 10-10 10-10-10Z" fill="none" stroke="${a}" stroke-width="3"/>`]};
KPR.vb={demir:'-9 3 134 46',cam:'0 0 60 60',tas:'0 0 60 60',cay:'0 0 60 60',dokuma:'0 0 60 60'};
function kpRes(z,k,M,r,x=''){const[id,ic,c,ek='']=KPR[z](k,M,r);return`<svg viewBox="${KPR.vb[z]}" class="kpr ${x}" aria-hidden="true">${ic?`<g fill="${c}" stroke="none">${ic}</g>`:`<g fill="${c}" opacity=".55">${id}</g>`}${ek}<g fill="none" stroke="#a01030" stroke-width="1.6" stroke-dasharray="4 3">${id}</g></svg>`}
/* ---------- seçim kartı ---------- */
let KPS=null;
/* o: {bed: bedava, hm: malın adı (MAL), pay: ocak ve usta payı, sabit: kalıp belli, yalnız miktar} → {k,g,ra,K,mal} ya da null */
async function kpSec(z,o={}){const l=KLP[z].filter(q=>o.sabit?q.k===o.sabit:q.k!==o.yok),rt=o.bed==='hep'?3:dvRt(z);let i=l.findIndex(q=>q.k===(G.klS?.[z]));if(i<0||(l[i].r||0)>rt)i=0;const s=KPS={z,l,i,rt,o,g:0};kpBas();const p=kart('','',[[o.dug||'İşe başla'],...(o.vaz?[['Vazgeç','','alt']]:[])],[[`<div class="kp">${l.length>1?`<div class="kp-s" style="--n:${l.length}">${l.map((q,j)=>`<button data-a="kpk:${j}" class="${(q.r||0)>rt?'yk':''}">${kpRes(z,q.k)}<small>${q.ad}</small></button>`).join('')}</div>`:''}<div id="kpb"></div><div class="kp-g"><button data-a="kpg:-1" class="alt" aria-label="Azalt">−</button><input type="range" id="kpi" aria-label="Miktar"><button data-a="kpg:1" class="alt" aria-label="Artır">+</button></div>${o.ek&&!o.bed?`<label class="kp-e"><input type="checkbox" id="kpe"> ${o.ek.ad} <small>+${o.ek.f} altın</small></label>`:''}<div id="kpa"></div></div>`]],'kpk');
 const e=$('kpi');e.oninput=()=>{s.g=+e.value;kpYaz()};const e2=$('kpe');if(e2)e2.onchange=()=>{s.ek=e2.checked;kpYaz()};kpBas(1);const c=await p;KPS=null;if(c)return null;const K=l[s.i];(G.klS??={})[z]=K.k;return{k:K.k,K,g:s.g,ek:s.ek,ra:s.g/K.id,mal:o.bed?0:(o.hm?kpAl(o.hm,s.g):0)+(kazan(-kpPy(o,K,s.ek)),kpPy(o,K,s.ek))}}
const kpPy=(o,K,e)=>Math.round(typeof o.pay==='function'?o.pay(K):o.pay||0)+(e&&o.ek?o.ek.f:0);
function kpBas(y){const s=KPS,K=s.l[s.i];if(!y){s.g=Math.round((K.mn+(K.mx-K.mn)*.12)/K.st)*K.st;return}const e=$('kpi');e.min=K.mn;e.max=K.mx;e.step=K.st;e.value=s.g;kpYaz()}
function kpYaz(){const s=KPS,K=s.l[s.i],z=s.z,o=s.o;const e2=$('kpe');if(e2){const n=o.ek.no===K.k;e2.disabled=n;if(n)e2.checked=s.ek=false}const r=s.g/K.id,y=kpY(r),kp=(K.r||0)>s.rt;document.querySelectorAll('.kp-s button').forEach((b,j)=>b.classList.toggle('a',j===s.i));
 $('kpb').innerHTML=`${kpRes(z,K.k,null,r,'b')}<div><h2>${K.ad}</h2><p>${K.bl}</p></div>`;const py=kpPy(o,K,s.ek),vr=o.hm&&kpVar(o.hm)>=s.g,f=o.bed?0:(vr||!o.hm?0:kpF(o.hm,s.g))+py;
 $('kpa').innerHTML=`<b class="kp-m">${kpM(z,s.g)}</b><b class="kp-y ${['k','u','i','u','k'][y]}">${KPSZ[z][y]}</b>${o.bed?'':`<small>${o.hm?`${MAL[o.hm].ad} ${vr?'heybenden':kpF(o.hm,s.g)+' altın'}`:''}${py?`${o.hm?', ':''}${o.py||'ocak ve usta payı'} ${py} altın`:''}</small>`}`;
 const b=$('kart').querySelector('[data-a="kart:0"]');if(b){b.disabled=kp||G.altin<f;b.textContent=kp?(K.r>1?'Kalfa olunca':'Çırak olunca'):G.altin<f?'Altının yetmiyor':o.dug||'İşe başla'}}
EY.kpk=j=>{if(!KPS)return;KPS.i=+j;ses('tik');kpBas();kpBas(1)};
EY.kpg=d=>{const s=KPS;if(!s)return;const K=s.l[s.i];s.g=kl(+(s.g+d*K.st).toFixed(1),K.mn,K.mx);$('kpi').value=s.g;ses('tik');kpYaz()};
/* ---------- kılıcın huyu: hafif hızlı ve keskin, ağır sağlam ---------- */
const KLH={duz:[0,0,8],sem:[5,10,-8],yat:[9,4,0],pala:[-14,12,10],cat:[0,4,-14]};
function kpHuy(o){const s=o.sk||{},a=s.ag||100,q=o.q||50,h2=KLH[s.md]||[0,0,0],k=v=>Math.round(kl(v,5,100));return{hiz:k(58+(100-a)*.7+h2[0]),kes:k(q*.6+(s.pr??60)*.25+(110-a)*.2+h2[1]),sag:k(42+(a-80)*.7+q*.3-(s.ct?.length||0)*15+h2[2])}}
const kpCub=l=>`<div class="kp-c">${l.map(([a,v])=>`<span>${a}<i><u style="width:${v}%"></u></i></span>`).join('')}</div>`,kpHuyC=o=>{const h2=kpHuy(o);return kpCub([['Hız',h2.hiz],['Keskinlik',h2.kes],['Sağlamlık',h2.sag]])};
/* eser sahnesinde: işin kalıbın üstüne oturtulmuş hâli */const kpUst=o=>`<div class="kp-u">${kpRes(o.z,o.k,o.M,o.ra)}${o.z==='demir'?kpHuyC({sk:o.M.sk,q:o.q}):''}</div>`;
/* ---------- hangi şehir hangi kalıbı arıyor: dokuz günde bir değişir ---------- */
const kpAr=s=>{const L=Object.entries(KLP).flatMap(([z,l])=>l.map(q=>z+q.k)),n=L.length,t=Math.floor(G.gun/9),a=[...s].reduce((x,c)=>x*31+c.charCodeAt(0)|0,7);return[0,1,2].map(i=>L[Math.abs((a+t*7919+i*104729+t*i*31)|0)%n])},
 KPF=1.35,kpIst=(s,m)=>{const k=MAL[m]?.kl;return k?kpAr(s).includes(k)?KPF:.96:1};
/* bu eseri şu an arayan şehir: [şehir, kalıp] */
const kpNer=kl2=>Object.keys(SEH).filter(s=>!SEH[s].k&&(G.gor||[]).includes(s)&&kpAr(s).includes(kl2));
const kpAlan=(z,k)=>{const l=kpNer(z+k),K=kpB(z,k);return l.length?`${K.is} arıyor: <b>${SEH[l[0]].ad}</b>, fazla öder`:`${K.is} alır`};
/* ---------- işten artan: ne yapılır ---------- */
const KPK={demir:{ad:'çakı',mn:150,t:'hancer',e:'Z',h:'bakir',f:7},dokuma:{ad:'mendil',mn:.5,t:'kumas',e:'K',h:'pamuk',f:6},cam:{ad:'boncuk',mn:80,t:'camis',e:'Z',h:'cam',f:7},tas:{ad:'havan',mn:4,t:'tas',e:'M',h:'lazurit',f:8},cay:{ad:'deneme kesesi',mn:60,t:'harman',e:'B',h:'cay',f:4}};
async function kpArt(z,hm,g,c,q,M){const K=KPK[z];if(!(g>=K.mn))return;const n=Math.min(z==='dokuma'?6:4,Math.max(1,Math.floor(g/(K.mn*2.2)))),f=Math.max(2,Math.round(K.f*(.6+q/125)*(K.t==='tas'||z==='dokuma'?1:1)));
 const s=await kart('Elinde artan var',`${buyuk(kpM(z,g))} ${z==='dokuma'?'kumaş':z==='demir'?'demir':z==='cam'?'cam':z==='tas'?'taş':'yaprak'} arttı.`,[[`${n>1?n+' ':''}${K.ad} yap`,`tanesi ${f} altına gider`,'nar'],...(z==='dokuma'||z==='cay'?[]:[['Hurda diye geri koy','bir dahaki işe','alt']]),['Çöpe at','','alt']],[],'ikl');
 if(s===0){const o=dmEkle({e:K.e,t:K.t,h:K.h,ad:buyuk(K.ad),f,c,q:Math.round(q),nad:'',mal:0,kk:1,...(z==='cam'?{cz:KPBN,ct:'boncuk'}:{}),...(z==='tas'?{cz:[],yv:1}:{})});if(n>1)malEkle(o.id,n-1,0);ses('altin');pop(`+${n} ${K.ad}`,'#9df0ab')}else if(s===1&&z!=='dokuma'&&z!=='cay'&&hm){(G.hs??={})[hm]=+((G.hs[hm]||0)+g).toFixed(1);ses('vur')}}
const KPBN=Array.from({length:16},(_,i)=>Math.round(100*Math.sin(Math.PI*(i+1)/17)));
