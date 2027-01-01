/* Diziliş ekranı (3012H): üstte ordu görünür, altta dört resimli kart. Seçilen kartın askerine bakış yaklaşır,
   değişen asker yeni yerine yürür, beşi birleşirken bir noktada toplanır, ayrılırken içinden dağılır */
let DZS=null,DZG=[],DZT=0;/* DZS: açık kart, DZG: yerini bırakan askerler */
const DZH=8.5,DZN={yaya:'Piyade',miz:'Mızraklı',okcu:'Okçu',atli:'Atlı'},
 /* rakibin silahına karşı işe yarayan seçim */DZI={yaya:o=>o.okcu?1:0,miz:o=>o.atli?0:1,okcu:o=>o.yaya?0:1,atli:o=>o.miz?1:0};
/* tür: son gösterilen değerler, değişince farkı yazılır */let DZF={};
IK.can9='<path d="M12 20C5 15 3 11.500 3 8.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 9 1.500c0 3-2 6.500-9 11.500Z" fill="currentColor"/>';
const dzCan=(T,t)=>Math.round(T.u.reduce((a,u)=>a+(u.t===t?u.mx:0),0)*10);
const dzSay=(T,t)=>T.u.reduce((a,u)=>a+(u.t===t?u.k:0),0),dzTur=()=>Object.keys(MEYO[MEYD.or].n);
/* bir askerin gücü: savaşta ekranda çıkan sayılarla aynı ölçü. Silah, zırh, binek, pişkinlik ve talim içinde */
function dzGuc(T,t){const L=T.u.filter(u=>u.t===t&&u.k);if(!L.length)return null;const tl=meyTal(T,t),n=L.reduce((a,u)=>a+u.k,0),o=[0,0,0,0,0,0];for(const u of L){const M=slM(u),W=SLH[t][u.w1||0],v=[u.mx/u.k*10,10*MEYG*M.g*tl.g*meyKat(T,t)*zrVur(T,u)*zrE(T,'kol')*(.8+.2*(u.wq??.6))/.92*(W.g||1),1/(M.cd*tl.cd),M.v*tl.v*bnE(u,0)*zrE(T,'bac'),M.y*(M.ok?zrTk(T,'k',1.09):1),(1-tl.al*zrTk(T,'t',.94))*100];v.forEach((q,i)=>o[i]+=q*u.k/n)}return o}
const DZGA=[['Can',1800,0],['Bir vuruşu',45,0],['Saniyede vuruş',1.35,1],['Koşu hızı',10,1],['Menzil',26,1],['Korunma',30,0]],
 dzYz=(v,i)=>{const d=DZGA[i][2],s=(Math.abs(v)<.5*10**-d?0:v).toFixed(d).replace('.',',').replace('-','−');return i===5?(s[0]==='−'?'−%'+s.slice(1):'%'+s):s},
 dzUst=(t,w)=>t==='okcu'?'Önlerine asker koy, o zaman çok sert vururlar.':'';
function dzGcH(T,t){const o=dzGuc(T,t);if(!o)return'';const k=[slSec(t),meyG().tl[t]||''].join(),e=DZF[t],es=e&&e.k!==k?e.o:e?.es,E9=(v,i)=>{const f=es?v-es[i]:0;return Math.abs(f)<.5*10**-DZGA[i][2]?'':`<em class="${f>0?'art':'az'}">${f>0?'+':'−'}${dzYz(Math.abs(f),i).replace('%','')}</em>`};DZF[t]={k,o,es};
 const okY=t!=='okcu'?'':(()=>{const y=meyOkV(T),d=Math.max(0,meyOkDep(T)),tp=y+d;if(T.dep&&!tp)return'<em class="dzok" style="color:#ff9d8a">Okun yok, okçular bıçakla dövüşür. Şehirdeki okçudan al ya da Silahlıkta yaptır.</em>';const oz=OKSR.slice(1).filter(k=>(T.okl?.[k]||0)+(T.dep?.[k]||0)>0).map(k=>`${Math.floor((T.okl?.[k]||0)+(T.dep?.[k]||0))} ${OKT[k].k.toLocaleLowerCase('tr')}`).join(', ');return`<em class="dzok">${T.dep?`Yanında ${y} ok${d?`, çadırda ${d} yedek`:''}${oz?` (${oz})`:''}`:`Kişi başı ${Math.round(T.okM/Math.max(1,dzSay(T,t)))} düz, ${MEYAO} ateşli ok taşır`}</em>`})();
 return`<div class="dzq"><h4>Bir askerin gücü<small>${MEYPS[S.kd?T.gu.tc[t]||0:meyTc(meyG().tc[t]||0)]}</small></h4>${o.map((v,i)=>`<span><b>${DZGA[i][0]}</b><strong>${E9(v,i)}${dzYz(v,i)}</strong><i><u style="width:${kl(v/DZGA[i][1]*100,3,100).toFixed(0)}%"></u></i></span>`).join('')}${okY}</div>`}
/* askerin elinde silahıyla resmi */
const dzRes=(t,w)=>{const T=S.T[0],c=T.zr?.k||MEYR[0][1],o=()=>({...ASK,...zrAs(T),k:c,ku:0xf0c050,gr:3,ten:1,b:'s',uzk:2,f:0,w:0,e:t==='miz'||t==='atli'&&w?'miz':t==='yaya'&&w?'bal9':'kil',kal:t==='yaya'&&!w,mb:t==='miz'?w?.74:1.15:1,ks:1.3,sb:t==='miz'||t==='atli'&&w?1.3:1.85,...(t==='okcu'?{...okcuPoz(.9),mb:w?.72:1.1,sb:1.45}:t==='miz'?{kol:-.8,dir:-.85,kol2:-.5,dir2:-.9}:{})});
 return resCek('dz'+t+w+c+(zrA(T)||''),()=>{if(t==='atli')atli(0,0,0,.75,0,0,o(),0x7a5030);else if(t==='okcu'){/* yay gövdenin dönüşünü BM'den alır */BM=nd(I,0,0,0,0,1.05);insan(0,0,0,0,o())}else insan(0,0,0,.4,o())},t==='atli'?[.4,2.3,7.2]:[.2,1.45,5],t==='atli'?[0,1.5,0]:[0,.95,0],0x5a4030)};
function meyKurCiz(){const T=S.T[0],L=dzTur(),s=T.u.length-1,c=s>MEYK,g=meyG(),o9=SLR[0],E=meyEl(),e0=E.querySelector('.dza');if(DZS&&!L.includes(DZS))DZS=null;const t=DZS,
  sg=(a,l,v,e='')=>`<span class="dzg">${l.map(([k,q])=>`<button data-a="${a}:${k}" aria-pressed="${k===v}">${q}</button>`).join('')}${e}</span>`;
 let d='';if(t){const n=dzSay(T,t),w=slSec(t),tl=g.tl[t]||'denge',iyi=DZI[t](o9);
  d=`<div class="dzd"><div class="dzw">${SLH[t].map((W,i)=>`<button data-a="slsc:${t}:${i}" aria-pressed="${i===w}">${img(slRes(t,i))}<span><b>${W.ad}</b><small>${MEYHZ?'':`kalitesi %${slOrt(t,i,n||1)}`}</small>${i===iyi?'<em>Rakibe iyi gelir</em>':''}</span></button>`).join('')}</div><p>${SLH[t][w].n} ${dzUst(t,w)}</p>${dzGcH(T,t)}
  <div class="dzr">${sg('mby:'+t,[[0,'Ayrı'],[1,'Birleşik']],MEYD.bir[t]?1:0)}${sg('myr:'+t,[[0,'Ön'],[1,'Orta'],[2,'Arka']],MEYD.yer[t]??1)}</div>
  ${sg('mtl:'+t,[['denge','Dengeli'],...Object.entries(MEYTL).map(([k,q])=>[k,q.ad])],tl)}</div>`}
 E.className='kr dzl'+(t?' acik':'');E.innerHTML=`<div class="dzu"><b>Rakip</b>${Object.keys(SLH).map(k=>`<i title="${SLH[k][o9[k]||0].ad}">${img(slRes(k,o9[k]||0))}</i>`).join('')}</div><button class="dzx" data-a="mcik" aria-label="${meyDn()}">×</button>
 <section class="dza">${MEYD.or==='kendi'?'':`<nav class="dzo">${Object.entries(MEYO).map(([k,q])=>`<button data-a="mor:${k}" aria-pressed="${k===MEYD.or}">${q.ad}</button>`).join('')}</nav>`}
 <div class="dzk">${L.map(k=>`<button data-a="dzs:${k}" aria-pressed="${k===t}">${img(dzRes(k,slSec(k)))}<u>${dzSay(T,k)}</u><b>${DZN[k]}<small>${ik('can9',12)}${dzCan(T,k)}</small></b></button>`).join('')}</div>${d||ahSira()}
 <div class="dzs"><button class="dzp" data-a="gca" aria-label="Güçlerin">${g.gs.map(k=>`<i class="${MEYGU[k].t&&!L.includes(MEYGU[k].t)?'yok':''}">${gcIm(k)}</i>`).join('')}${g.os&&!g.ps||meyGelV()?'<em>+</em>':''}</button><button data-a="mbas" class="dzb" ${c?'disabled':''}>${c?`Çok kalabalık, birleştir (${s}/${MEYK})`:'Savaşa gir'}</button></div></section>`;
 if(e0&&t)E.querySelector('.dzd').classList.add('ayni')}
EY.dzs=t=>{DZF={};DZS=DZS===t?null:t;ses('tik');meyKurCiz()};
EY.mas=()=>{ses('tik');meyYeni()};EY.mtl=(t,k)=>{const g=meyG();g.tl[t]=k==='denge'?null:k;ses('tik');if(!MEYHZ)kaydet();meyYeni();dzGos(t)};
{const _s=EY.slsc;EY.slsc=(t,i)=>{_s(t,i);dzGos(t)}}
/* seçilen silahı bir kere savururlar */
function dzGos(t){for(const u of S.T[0].u)if(u.t===t)u.dg=KAM.Z+rr(0,.35)}
/* ---------- yürüyerek yerleşme ---------- */
{const _d=meyDiz;meyDiz=function(T,D){const es=T.ben&&S?.kur&&S.T[0]===T&&T.u?.length?T.u:null,r=_d(T,D);if(es)dzYer(T,es);return r}}
function dzYer(T,es){DZG=DZG.filter(q=>q.kc);for(const t of['yaya','miz','okcu','atli']){const adm=[];for(const u of es)if(u.t===t)for(let i=0;i<u.k;i++)adm.push(u);let i=0;const kul=new Set;
  for(const u of T.u)if(u.t===t){const k=[...new Set(adm.slice(i,i+u.k))];i+=u.k;const o=k[0],hx=u.x,hz=u.z;if(!o){/* yeni gelen arkadan koşar */const[x,z]=meyDon(T,u.ox*1.2,u.oz-13);u.x=x;u.z=z;continue}u.no=o.no;u.f=o.f;
   if(u.k>1&&o.k===1){u.gz=1;u.bk=k.length;for(const q of k){kul.add(q);DZG.push({...q,hd:u})}u.x=hx;u.z=hz}
   else{if(o.k>u.k){const a=(i%5)*1.257;u.x=o.x+cos(a)*.6;u.z=o.z+sin(a)*.6;if(!kul.has(o)){meyToz(o.x,o.z,1.2,9);ses('gum')}}else{u.x=o.x;u.z=o.z;u.ry=o.ry;if(o.dg)u.dg=o.dg}kul.add(o)}}
  for(const o of es)if(o.t===t&&!kul.has(o)&&!o.gz){const[x,z]=meyDon(T,o.ox*1.4,o.oz-15);DZG.push({...o,kc:KAM.Z+1.5,hx:x,hz:z})}}
 const b=es.find(u=>u.t==='sen');if(b){T.u[0].no=b.no;T.u[0].f=b.f}}
/* bir askeri hedefine yürütür, vardıysa 1 */
function dzYur(u,x,z,ry,dt){const a=x-u.x,b=z-u.z,l=Math.hypot(a,b),hz=u.t==='sen'?0:Math.max(DZH,l*2.6);let h=ry,v=0;if(l>.06){const k=Math.min(1,hz*dt/l);u.x+=a*k;u.z+=b*k;if(l>.5){h=Math.atan2(a,b);v=1}}u.w=lp(u.w||0,v,Math.min(1,dt*10));u.f+=v?hz*dt*1.75:dt;let e=h-u.ry;e=Math.atan2(sin(e),cos(e));u.ry+=e*Math.min(1,dt*(v?14:8));return l<.3}
{const _a=meyAdim;meyAdim=function(dt){const s=S;if(!s.kur)return _a(dt);const T=s.T[0];s.t+=dt;P.x=T.x;P.z=T.z;
  for(const u of T.u){if(u.gz)continue;if(!u.dzk){u.dzk=1;u.w=u.w||0}const[x,z]=meyDon(T,u.ox,u.oz),v=dzYur(u,x,z,T.ry,dt);if(u.dg&&v&&KAM.Z>u.dg){u.dg=0;u.vt=s.t;if(u.t==='okcu')u.cek=s.t}}
  /* yay: gerer, bırakır */for(const u of T.u)if(u.cek){const k=(s.t-u.cek)/1.5;if(k<1){u.h={olu:0};u.cd=1.05*(1-k)}else{u.cek=0;u.h=null;u.vt=s.t}}
  DZG=DZG.filter(q=>{if(q.kc){dzYur(q,q.hx,q.hz,T.ry,dt);return KAM.Z<q.kc}const u=q.hd,a=(q.no||0)%6.28,[x,z]=meyDon(T,u.ox,u.oz);if(!T.u.includes(u))return 0;if(!dzYur(q,x+cos(a)*.35,z+sin(a)*.35,T.ry,dt))return 1;if(--u.bk<=0){u.gz=0;u.x=x;u.z=z;u.ry=T.ry;meyToz(x,z,1.5,12);meyFx('hal',x,z,0xffd98a,2.6,.5);ses('gum');u.dg=KAM.Z+.1}return 0});
  for(const u of T.u)if(u.gz&&!DZG.some(q=>q.hd===u))u.gz=0}}
/* seçilen askerin önünü kapatanlar o sırada çizilmez */
const dzOn=u=>{if(!S.kur||!DZS||u.t===DZS)return 0;const L=S.T[0].u.filter(q=>q.t===DZS);if(!L.length)return 0;let x=0,z=0;for(const q of L){x+=q.x/L.length;z+=q.z/L.length}const E=KAM.E,a=x-E[0],b=z-E[2],l=Math.hypot(a,b)||1,p=((u.x-E[0])*a+(u.z-E[2])*b)/l,y=Math.abs((u.x-E[0])*b-(u.z-E[2])*a)/l;return p<l-1.2&&y<3.4*p/l+(u.t==='sen'?1.6:.8)};
{const _k=meyKisi;meyKisi=function(T,u){if(!u.gz&&!(T.ben&&dzOn(u)))_k(T,u)}}
{const _c=meyCiz;meyCiz=function(){const r=_c();if(S.kur){for(const q of DZG)meyKisi(S.T[0],q);meyFxCiz();const T=S.T[0];if(DZS)for(const u of T.u)if(u.t===DZS&&!u.gz)meySisK(u.x,u.z,(MEYT[u.t].m?1.9:1.15)*(u.k>1?1.42:1),0xffc23a,.85)}return r}}
{const _a=meyAc;meyAc=function(){DZS=null;DZG=[];return _a.apply(this,arguments)}}
{const _b=EY.mbas;EY.mbas=()=>{if(!S?.kur)return;const T=S.T[0];S.t=0;DZG=[];DZS=null;for(const u of T.u){const[x,z]=meyDon(T,u.ox,u.oz);u.gz=u.dg=u.cek=0;u.h=null;u.vt=-9;u.x=x;u.z=z;u.ry=T.ry;u.w=0}S.fx=[];_b()}}
/* ---------- bakış: ordu, kartların bıraktığı boşluğa sığar ---------- */
function dzKam(b){const W=innerWidth,H=innerHeight,r=document.querySelector('#mey .dza,#mey .mkr')?.getBoundingClientRect(),yan=W>H*1.05,x1=yan&&r?r.left:W,y0=yan?20:92,y1=yan||!r?H-12:Math.max(y0+90,r.top-6),tv=KAM.yz,th=tv*W/H,L=DZS?S.T[0].u.filter(u=>u.t===DZS):S.T[0].u;
 let a0=99,a1=-99,b0=99,b1=-99,m=0;for(const u of L){a0=Math.min(a0,u.ox);a1=Math.max(a1,u.ox);b0=Math.min(b0,u.oz);b1=Math.max(b1,u.oz);if(MEYT[u.t].m||u.k>1)m=1}if(!L.length)a0=a1=b0=b1=0;
 const[cx,cz]=meyDon(b,(a0+a1)/2,(b0+b1)/2),gn=Math.max(a1-a0+(m?3.6:2.6),DZS?8.5:0),el=DZS?.4:.42,yk9=(m?3.4:2.4)*cos(el)+(b1-b0)*sin(el)+(DZS?.4:1.8),nx=x1/W,ny=(y1-y0)/H,D=Math.max(gn/2/(th*nx)+(b1-b0)/2,yk9/2/(tv*ny)+(b1-b0)/2,6)*(yan?S.il||!document.querySelector('#mey .odw')?1.5:2.05:1.04),a=b.ry+.3+sin(KAM.Z*.3)*.08+P.az,
  C=[cx,meyY(cx,cz)+(m?1.5:1.05),cz],d=[sin(a)*cos(el),sin(el),cos(a)*cos(el)],E=C.map((v,i)=>v+d[i]*D);
 /* ortası boşluğun ortasına gelsin */const sy=1-(y0+y1)/H,sx=(x1/W-1)*(yan&&document.querySelector('#mey .odw')?.86:1),p=el+Math.atan(sy*tv),q=a+PI+Math.atan(sx*th);return[E,[E[0]+sin(q)*cos(p)*D,E[1]-sin(p)*D,E[2]+cos(q)*cos(p)*D]]}
/* ---------- yürüme halkası yalnız sağ alt köşede ---------- */
function joyAl(x,y){const W=innerWidth,H=innerHeight;if(mod==='meydan'&&S?.kur)return false;if(W>H)return x>W*.6&&y>H*.42;return y>H*.77&&x>W*.46||y>H*.68&&x>W*.62}
/* halka köşeden taşmaz */
const joyYer=(x,y)=>{const W=innerWidth,H=innerHeight;return[kl(x,(W>H?W*.6:W*.46)+58,W-60),kl(y,(W>H?H*.42:H*.68)+58,H-60)]};

/* ---------- takımın düştüyse: bakış dosta kayar, savaş hızlı izlenebilir ---------- */
function meyIzle(T,dt){if(!T.ben||S.t-T.olu<3)return;let q=S.izT;if(!q||q.olu){q=null;let m=1e9;for(const o of S.T)if(o.yan===T.yan&&!o.olu){const d=Math.hypot(o.x-T.x,o.z-T.z);if(d<m){m=d;q=o}}S.izT=q}if(!q)return;const k=Math.min(1,dt*1.6),e=q.ry-T.ry;T.x+=(q.x-T.x)*k;T.z+=(q.z-T.z)*k;T.ry+=Math.atan2(sin(e),cos(e))*Math.min(1,dt*2)}
{const _a=meyAdim;meyAdim=function(dt){const s=S;_a(dt);if(s.hzl)for(let i=0;i<8&&S===s&&!s.bit&&!kilit;i++)_a(Math.min(.05,dt||.033))}}
{const _y=meyYazi;meyYazi=function(){_y();if(!S?.T||S.il===1||S.eh)return;const v=!!S.T[0].olu&&!S.bit,e=$('mhzl');$('mey')?.classList.toggle('dst9',!!S.T[0].olu);if(v&&!e){const m=$('mey');if(!m)return;m.insertAdjacentHTML('beforeend','<button data-a="mhzl" id="mhzl">Savaşı hızlı izle</button>')}else if(!v&&e)e.remove()}}
EY.mhzl=()=>{if(!S?.T||S.bit)return;S.hzl=S.hzl?0:1;ses('tik');const e=$('mhzl');if(e)e.textContent=S.hzl?'Normal hıza dön':'Savaşı hızlı izle'};
