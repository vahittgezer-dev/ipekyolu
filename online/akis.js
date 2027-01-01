/* Kim ne veriyor: her alışverişin tepesinde aynı şerit. Solda senden çıkan, sağda sana gelen.
   Yeşil kart: para sana gelir. Sarı: para verip mal alırsın. Kırmızı: karşılığında mal yok, para gider. */
const AKP='<i class="akp"></i>',akM=m=>MAL[m]?.kl&&MAL[m].sk?kutucuk(m):RSM[m]?`<img src="${RSM[m]}" alt="">`:`<i class="r" style="background:${renkH(MAL[m].c)}"></i>`;
const akis=(bas,ver,gel)=>`<div class="ak">${bas?`<b class="ak-b">${bas}</b>`:''}<div class="ak-s"><div class="ak-v"><small>Senden çıkan</small><div>${ver}</div></div><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8h15M14 3.500L18.500 8 14 12.500M21 16H6M10 11.500L5.500 16 10 20.500"/></svg><div class="ak-g"><small>Sana gelen</small><div>${gel}</div></div></div></div>`;
/* para isteyen kart: hazır tuş yok, ilk yarım saniye basılmaz ki müşteriye basarken yanlışlıkla ödenmesin */
function paraKart(kim,ne,n,krs,soz,dug){const p=kart('',soz,dug,[],'yon yon-git'),k=$('kart');k.querySelector('.ak')?.remove();k.insertAdjacentHTML('afterbegin',akis(`${kim} ${ne}`,`${AKP}<em>−${n}</em>`,`<em class="yz">${krs}</em>`));k.style.pointerEvents='none';setTimeout(()=>k.style.pointerEvents='',canliS?550:0);return p}
/* altınlar keseden çıkıp gider */
function paraGit(n){const b=$('altin').getBoundingClientRect(),h=$('altin').parentNode;h.classList.remove('eksi');void h.offsetWidth;h.classList.add('eksi');setTimeout(()=>h.classList.remove('eksi'),1100);const s=document.createElement('b');s.className='eksiy';s.textContent='−'+n;s.style.left=b.left+'px';s.style.top=b.bottom+8+'px';document.body.append(s);s.animate([{transform:'none',opacity:1},{transform:'translateY(14px)',opacity:1,offset:.7},{transform:'translateY(34px)',opacity:0}],{duration:1500}).onfinish=()=>s.remove();
 for(let i=0;i<Math.min(14,4+n/8);i++){const c=document.createElement('i');c.className='para';c.style.left=b.left+'px';c.style.top=b.top+'px';document.body.append(c);const x=innerWidth/2-b.left+rr(-50,50),y=innerHeight*.42-b.top+rr(-20,20);c.animate([{transform:'none',opacity:1},{transform:`translate(${x*.5}px,${y*.35}px) scale(1.15)`,opacity:1,offset:.5},{transform:`translate(${x}px,${y}px) scale(.5)`,opacity:0}],{duration:650+i*45,easing:'ease-in'}).onfinish=()=>c.remove()}}
/* kilimde fiyat çubuğu oynadıkça */
function klYaz(){const c=KL?.c;if(!c||!$('klv'))return;const v=+$('kls').value,n=c.n||1,b=c.oz?0:G.mal[c.m]?.f||0;$('klv').textContent='+'+v*n;cubYaz('kls');const t=$('klt');if(t){const k=Math.round((v-b)*n);t.innerHTML=`${n>1?`${yuT(c.m)} ${v}, `:''}${c.oz?'':k>=0?`<u>${k} kâr</u>`:`<s>${-k} zarar</s>`}`}}
/* çarşı pazarlığı */
function pzAk(){const z=PZ,t=Math.max(0,z.tek*z.n-pzT(z));return`<small>${z.al?'Senden çıkan':'Sana gelen'}</small><div>${AKP}<em class="${z.al?'eks':'art'}">${z.al?'−':'+'}${t}</em></div>${z.tks?`<small>ve ${yu(z.tks.n,z.tks.m)} ${kc(MAL[z.tks.m].ad)}</small>`:''}`}
/* pencere kaymasın: sığmazsa içi biraz küçülür */
function kartSig(){const k=$('kart'),d=k.firstElementChild;if(!d||!k.matches('.pzk,.klk'))return;for(let u=1;u>=.7;u-=.04){d.style.zoom=u;if(k.scrollHeight<=k.clientHeight+1)break}}
Object.assign(IK,{sus:'<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3.500"/>',goz:'<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="3"/>',blof:'<path d="M4 6c5-2 11-2 16 0 0 8-3 13-8 14C7 19 4 14 4 6z"/><path d="M8 11h2.500M13.500 11H16M9 15.500c2 1 4 1 6-.5"/>',kapi:'<path d="M13 4H5v16h8M10 12h11M17.500 8l3.500 4-3.500 4"/>',tks:'<path d="M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4"/>'});
const TKI={laf:'dil',incele:'goz',sus:'sus',rakip:'blof',kalk:'kapi',takas:'tks'};
/* fiyat çubuğu: senin rakamın başparmağın üstünde, karşı tarafınki kendi ucunda durur */
const fcub=(id,lo,hi,v,oz,sag)=>`<div class="cub"><output id="${id}b">${v}</output><input type="range" id="${id}" min="${lo}" max="${hi}" value="${v}" aria-label="Fiyatın">${oz?`<div class="cub-o ${sag?'sag':''}"><span>${oz}</span></div>`:''}</div>`;
function cubYaz(id){const e=$(id),b=$(id+'b');if(!e||!b)return;const k=(e.value-e.min)/Math.max(1,e.max-e.min);b.innerHTML=`Sen <b>${e.value}</b>`;b.style.left=`calc(${k*100}% + ${(.5-k)*30}px)`;b.style.setProperty('--k',k);e.style.setProperty('--d',k*100+'%')}

/* ---------- tüccar kendi malını tanır ----------
   Defterinde bir hafta durur: sana sattığını geri alırken sattığından ucuza, senden aldığını geri verirken pahalıya. */
const TCG=7,tcBil=(tn,s,m)=>{const d=tn.sat?.[m],n=d&&olG()-d.g<=TCG?Math.min(d.n,yrN(G.mal[m],s)):0;return n>0?{n,f:Math.max(1,Math.round(d.f))}:null},tcAld=(tn,m)=>{const d=tn.ald?.[m];return d&&olG()-d.g<=2?Math.round(d.f):0};
function tcDus(tn,s,m,n){const d=tn?.sat?.[m],y=G.mal[m]?.yr?.[s];if(!d)return;const k=Math.min(n,d.n);if(y)y.n=Math.max(0,Math.min(y.n,G.mal[m].n)-k);d.n-=k;if(d.n<=0)delete tn.sat[m]}
/* malı düşmeden önce çağrılır */
function tcYaz(tn,al,s,m,r,ger){if(al){const e=tcBil(tn,s,m),n=e?.n||0;(tn.sat??={})[m]={n:n-0+r.n,f:((e?.f||0)*n+r.f*r.n)/(n+r.n),g:olG()}}else if(ger)tcDus(tn,s,m,r.n);else(tn.ald??={})[m]={f:r.f,g:olG()}}
const GERI=['“Dur bir dakika. Bunu benden aldın sen. %f altına.” Mala baktı, sana baktı. “Ne oldu, geçinemediniz mi?”','“Bu düğümü ben attım. %f altına verdim, daha dün gibi aklımda. İade diyorsan indirimli iade.”','Malı görünce güldü. “Hoş geldin evladım. Sana değil, mala dedim.” %f altına sattığını da unutmamış.','“Kendi malımı bana satacaksın, ha? Cesaretini sevdim. %f altını unut ama.”'],
 GERP=['“Ben bunu sana %f altına sattım. Yolda okul mu okudu bu mal?”','“%f altına verdim, üstüne para mı vereyim? Ben tüccarım, hayrat değilim.”','Defteri açtı, satırı gösterdi. “%f. Kendi yazım. Kendi yazıma da inanırım.”'],
 GERH=['Hayvan celebi görünce kafasını çevirdi. “Tanıdı beni,” dedi celep. “%f altına vermiştim. Şimdi ikinci el.”','“Bunu %f altına ben sattım sana. Geri geldiyse ya o seni beğenmedi ya sen onu.”'],
 TABL=['“Bunu bana sen sattın, %f altına. Pişman mı oldun? Pişmanlığın da bir fiyatı var.”','“Aynı malı geri mi istiyorsun? Bende bir gece kaldı, kirası var. %f altına almıştım.”'];
