/* Silahlar (3012E). Vuruşun onda sekizi askerden, onda ikisi silahtan: silah kendi payının yüzde kaçı kaliteliyse o kadarını vurur.
   G.slh={sec:{yaya,miz,okcu,atli: 0|1},l:{'yaya0':[{q:kalite,mx:dövüldüğü günkü}]...},sen:'kilic'|'balta'|'kargi'|'yay',sn:{balta:{q,mx}..}}
   Her kayıt beş askerlik bir takımdır. Silahı olmayan asker eski silahıyla (%30) çıkar.
   u.w1: seçilen silah (0/1), u.wq: kalite 0-1, u.sw: başın silahı, u.M9: silahın değiştirdiği MEYT değerleri */
const SLH={yaya:[{ad:'Kılıç ve kalkan',k:'Kılıç',n:'Kalkan önden gelen oku ve darbeyi keser.',m:{demir:4,deri:1},e:'kilic'},{ad:'Balta',k:'Balta',n:'Çok sert vurur. Kalkanı yoktur, oktan daha çok yaralanır.',m:{demir:3,kereste:2},e:'hancer',g:1.35}],
 miz:[{ad:'Uzun mızrak',k:'Uzun',n:'Uzaktan saplar, atlıyı durdurur. Biraz yavaştır.',m:{demir:1,kereste:4},e:'hancer',g:1.17,y:1.15,cd:1.12},{ad:'Kısa mızrak',k:'Kısa',n:'Peş peşe saplar. Atlıya uzun mızrak kadar sert vurmaz.',m:{demir:2,kereste:2},e:'hancer',g:.93,y:.84,cd:.87}],
 okcu:[{ad:'Uzun yay',k:'Uzun',n:'Uzağa atar, sert vurur. Yavaş gerilir.',m:{kereste:5,deri:1},g:1.15,y:1.14,cd:1.2},{ad:'Kısa yay',k:'Kısa',n:'Çabuk gerilir, yürürken de atar. Menzili kısadır.',m:{kereste:3,deri:2},g:.82,y:.8,cd:.88,yr:1.25}],
 atli:[{ad:'Atlı kılıcı',k:'Kılıç',n:'Uzun süren kavgada iyidir.',m:{demir:4,deri:1},e:'kilic'},{ad:'Kargı',k:'Kargı',n:'Koşup ilk çarptığında iki kat vurur, sonra zayıflar.',m:{demir:1,kereste:5},e:'hancer',g:.95,y:1.2}]},
 SLB={kilic:{ad:'Kılıç',n:'Her işe yarar.'},balta:{ad:'Balta',n:'Ağır iner, yavaş kalkar.',m:{demir:3,kereste:1},e:'hancer',g:1.2,cd:1.18},kargi:{ad:'Kargı',n:'Koşup çarptığında iki kat vurur, sonra zayıflar.',m:{demir:1,kereste:3},e:'hancer',g:.95,y:1.25},hancer:{ad:'Bıçak',n:'Çok hızlı, ama kısa. Arkadan vurunca iki kat keser, arada kendiliğinden fırlar.',m:{demir:1},e:'hancer',g:.5,cd:.5,y:.86},yay:{ad:'Yay',n:'Uzaktan kendiliğinden atar, sen atını sür.',m:{kereste:3,deri:1},g:.62,y:3,ok:1,yr:1.2}},
 SLT={yaya:'Piyade',miz:'Mızraklı',okcu:'Okçu',atli:'Atlı'},SLKQ=[45,60,70,80,90],SLESK=30,SLUST=120,
 OKSR=['duz','ates','zirh','at'],
 OKT={duz:{ad:'Düz ok',k:'Düz ok',n:'Ucuz, her okçu atar. Ok kalmazsa bıçakla dövüşürler.',f:12,nA:50,u:3,uN:10,m:{kereste:1},nY:50,c:0xf2dfb0},
  ates:{ad:'Ateşli ok',k:'Ateşli ok',n:'Yanan ucuyla çok daha sert vurur.',f:28,nA:20,m:{kereste:1,mum:1},nY:20,c:0xff9a3c},
  zirh:{ad:'Zırh delen ok',k:'Zırh delen',n:'Kalkanı ve zırhı deler; piyade ve başa çok sert vurur.',f:34,nA:20,m:{demir:1,kereste:1},nY:20,c:0x7fd8ff},
  at:{ad:'At ürküten ok',k:'At ürküten',n:'Islıklı ucuyla atlıyı ürkütür; atlıya sert vurur ve kısa süre durdurur.',f:30,nA:20,m:{kereste:1,deri:1},nY:20,c:0xd8a8ff}};
let SLR=[{},{}];const SLKM={k:.85};/* kısa mızrağın atlıya vuruşu */
function slG(){const g=G.slh??={sec:{},l:{},sen:'kilic',sn:{}};if(!g.v){g.v=1;/* eski donanım basamakları silaha döner */const d=G.mey?.dn||{};for(const t in SLH)if(d[t])g.l[t+0]=Array.from({length:Math.min(4,d[t]+1)},()=>({q:42+d[t]*7,mx:42+d[t]*7}));if(G.mey)G.mey.dn={}}g.ok??={duz:120,ates:16,zirh:0,at:0};for(const k of OKSR)g.ok[k]??=0;g.okSec??='duz';return g}
const slOkG=()=>slG().ok,slOkTop=()=>OKSR.reduce((a,k)=>a+(slOkG()[k]||0),0);
const slL=(t,i)=>(slG().l[t+i]??=[]).sort((a,b)=>b.q-a.q),slSec=t=>slG().sec[t]||0,
 slSen=()=>{const g=slG();return g.sen==='kilic'||g.sn[g.sen]?g.sen:'kilic'},slKq=()=>G.gy.kilic===KNDI&&G.gy.el?Math.round(kl(G.gy.el.q||50,10,100)):SLKQ[G.gy.kilic]||SLKQ[LVG.kilic[G.gy.kilic]]||45,slSq=k=>k==='kilic'?slKq():slG().sn[k]?.q||SLESK,
 /* n asker bu silahla çıksa ortalama kalite */slOrt=(t,i,n)=>{if(!n)return 0;const L=slL(t,i);let s=0;for(let k=0;k<n;k++)s+=L[Math.floor(k/5)]?.q??SLESK;return Math.round(s/n)};
/* ---------- savaş ---------- */
/* iki tarafın silahları savaştan önce bellidir, dizilirken görünür */
function slZar(){SLR=[0,1].map(()=>{const o={};for(const t in SLH)o[t]=Math.random()<.45?1:0;return o})}
const slM=u=>u.M9||MEYT[u.t];
function slVer(T,us){const oz=T.ben&&!MEYHZ,n=G.mey?.n||0;T.sl=T.ben?Object.fromEntries(Object.keys(SLH).map(t=>[t,slSec(t)])):SLR[T.yan?1:0];T.slq??=T.ben?.7:kl(rr(.42,.62)+Math.min(12,n)*.02,0,.9);const s={};if(T.ben)T.wb=new Set;
 for(const u of us){let W;if(u.t==='sen'){u.sw=T.ben?slSen():T.sw??=sec(['kilic','balta','kargi','hancer']);u.wq=T.ben?slSq(u.sw)/100:T.slq;W=SLB[u.sw]}
  else{u.w1=T.sl[u.t]||0;W=SLH[u.t][u.w1];if(oz){const L=slL(u.t,u.w1);let a=0;for(let i=0;i<u.k;i++){const q=L[Math.floor((s[u.t]=(s[u.t]??-1)+1)/5)];if(q)T.wb.add(q);a+=q?.q??SLESK}u.wq=a/u.k/100}else u.wq=T.slq}
  const M=MEYT[u.t];u.M9=W.y||W.cd||W.yr||W.ok?{...M,y:M.y*(W.y||1),cd:M.cd*(W.cd||1),...(W.yr?{yr:W.yr}:{}),...(W.ok?{ok:1}:{})}:null}}
/* bir vuruşun silahtan gelen çarpanı */
function slV(A,u,h,ok){const W=u.t==='sen'?SLB[u.sw]:SLH[u.t]?.[u.w1||0];if(!W)return 1;let k=(.8+.2*(u.wq??.6))/.92*(W.g||1);if(u.sw==='kargi'||u.t==='atli'&&u.w1){if(S.t-(u.kr9??-99)>5&&(u.w>.55||A.hz>3||u.drt)){k*=2.35;if(meyYak(h.x,h.z,24)){meyToz(h.x,h.z,1.3,8);ses('gum')}}u.kr9=S.t}
 if(u.t==='miz'&&u.w1&&h.t==='atli')k*=SLKM.k;if(ok&&h.t==='yaya'&&h.w1)k*=1.15;return k}
const slKal=(T,h)=>!(h?h.w1:T.sl?.yaya);
/* silahın ömrü silahomur.js'te */
function slSav(){if(MEYHZ||!S?.T||S.sl9||S.kur||S.il)return;S.sl9=1;S.slDet=soSavas();kaydet()}
{const _c=meyCik;meyCik=async function(){if(mod==='meydan'&&!kilit)slSav();return _c.apply(this,arguments)}}
/* başın duruşu: kargıyla saplar, yayla gerer */
function slPoz(T,u,Z,o){const w=u.sw;if(!w||w==='kilic')return o;const zrh=o.zrh;if(o.sag)return{...o,e:w==='yay'?0:w==='balta'?'bal9':'miz',mb:1.1};if(w==='balta')return{...o,e:'bal9'};const vt=S?.tk?S.t-(u.vt??-9):9;
 if(w==='kargi'){const d=kl(vt/.72),g=ys(0,.34,d),v=ys(.34,.52,d),b=ys(.68,1,d),q=(a,x,c)=>lp(lp(lp(a,x,g),c,v),a,b);return{e:'miz',mb:1.1,ks:1.28,sb:1.4,zrh,kol:q(-.8,-.35,-1.5),dir:q(-.85,-2,-.05),kol2:q(-.5,-.3,-1.2),dir2:q(-.9,-1.6,-.5),don:q(.15,.95,-.6),eg:q(.03,-.18,.42),me:q(-.25,0,0),klk:.08*v*(1-b)}}
 const hv=u.h&&!u.h.olu,c=vt<.28?vt/.28*.18:hv?.18+.82*kl(1-u.cd/1.05):.6;return{...okcuPoz(c),ks:1.28,sb:1.45,mb:1.1,zrh}}
/* balta tek parça: hilal ağızlı, arkası çekiçli */
{const Y8=YVR(8),ag=[],kn=[];for(let i=0;i<=18;i++){const u=i/9-1,a=Math.abs(u),y=.7+u*.27+.02*u*u,e=-(.37-.1*a*a),c=lp(-.02,e+.012,Math.pow(a,1.25)),h=Math.max(.006,(c-e)/2);ag.push([0,y,(c+e)/2,.034*(1-a*.65)+.004,h]);kn.push([0,y,e+.03*(1-a*.8)-.004,.0135*(1-a*.55),.034*(1-a*.8)])}
 orxKoy('baltv',[[ag,NML,0x7f8b94,7],[kn,NML,0xeef4f7,7],
  [[[0,-.3,0,.026,.026],[0,-.29,0,.038,.042],[0,-.1,.006,.028,.032],[0,.2,-.004,.027,.031],[0,.55,0,.027,.031],[0,.9,0,.024,.027],[0,.93,0,.004,.004]],Y8,0x5a3620,5],
  [[[0,.555,0,.03,.03],[0,.565,0,.048,.052],[0,.7,0,.052,.056],[0,.835,0,.048,.052],[0,.845,0,.03,.03]],Y8,0x59656e,7],
  [[[0,.62,.1,.004,.004],[0,.625,.1,.036,.07],[0,.7,.105,.042,.075],[0,.775,.1,.036,.07],[0,.78,.1,.004,.004]],Y8,0x66727b,7],
  [[[0,.5,0,.028,.03],[0,.51,0,.04,.043],[0,.545,0,.04,.043],[0,.555,0,.028,.03]],Y8,0xe0a83a,7],
  [[[0,.86,0,.026,.028],[0,.868,0,.037,.04],[0,.89,0,.037,.04],[0,.9,0,.02,.02]],Y8,0xe0a83a,7],
  [[[0,-.2,.004,.031,.035],[0,-.19,.004,.037,.041],[0,.1,.002,.034,.038],[0,.11,.002,.029,.033]],Y8,0x7a1f2a,12],
  [[[0,-.33,0,.004,.004],[0,-.325,0,.034,.036],[0,-.27,0,.046,.05],[0,-.24,0,.03,.034]],Y8,0xe0a83a,7]])}
{const _e=elde;elde=function(hi,g,o,uz){if(o.e!=='bal9')return _e(hi,g,o,uz);const m=nd(nd(hi[0],0,0,.03,1.5,0,o.bz||0),0,0,0,0,o.by||0);KLJM=m;ek('baltv',m,1.15,1.12,1.15,0xffffff,59);if(o.kal)_e(hi,g,{...o,e:0},uz)}}
/* seçilen silahlı askerler dizilirken hazırlanır, savaşa girince şekil değişmez */
{let sn='';const _h=ordHazir;ordHazir=function(){_h();if(!S?.kur||!S.T)return;const k=JSON.stringify([S.T[0].sl,SLR,ORDZ]);if(k===sn&&S.o9w)return;sn=k;S.o9w=1;S.T.forEach((T,j)=>{for(const u of T.u)if(u.w1&&(!j||T.yan||j===1))for(let i=0;i<(KLT?2:1);i++)ordAsker(u.t,u.k>1?5:1,i,T.ben?ORDZ||'':'',u.dv&&u.t==='atli',u.w1)})}}
/* ---------- resim ---------- */
const slRes=(t,i)=>resCek('w_'+t+(i??''),()=>{const c=t==='sen'?i:null,k=c==='kilic'||t==='yaya'&&!i||t==='atli'&&!i?'kil':c==='hancer'?'bic':c==='balta'||t==='yaya'?'bal':c==='yay'||t==='okcu'?'yay':'miz',kis=t!=='sen'&&i&&t!=='atli';
  if(k==='kil'){const m=nd(I,-.1,-.2,0,0,1.2,-.5,1.25);ek('kilij',m,1.2,1,1.25,0xb4c4d0,59);if(t==='yaya'){const d=nd(I,.34,.1,-.12,1.35,0,-.3);ek('sil',d,.75,.06,.75,0x0e7f86,12);ek('sil',nd(d,0,-.012,0),.8,.05,.8,0xb08a3e,7);ek('kure',nd(d,0,.07,0),.24,.16,.24,0xd2a44a,7)}}
  else if(k==='bic')ek('bicv',nd(I,-.2,.02,0,0,.5,-.6,1.5),1.25,1.1,1.25,0xffffff,59);
  else if(k==='bal'){const b=KLJM;elde([nd(nd(I,.1,0,0,0,1.35,-.5,1.35),0,0,0,-1.5),0],I,{e:'bal9'},0);KLJM=b}
  else if(k==='miz')for(let j=0;j<(c==='kargi'?1:2);j++)ek('mizr',nd(I,-.12+j*.3,.2-(kis?0:.3),j*.05,0,.6+j,-.55+j*.25,.62),1.3,kis?.7:1,1.3,0xffffff,59);
  else{const b=kis?.6:.85,cz=(a,d,x,r,mt=5)=>{const v=d.map((q,j)=>q-a[j]),L=Math.hypot(...v);ek('silI',nd(I,a[0],a[1],0,0,0,-Math.atan2(v[0],v[1])),x,L,x,r,mt)},P=[[0,.1],[.03,.35],[-.1,.7],[-.3,.95],[-.26,1.12]].map(q=>[q[0]*b+.15,q[1]*b]);for(const s of[-1,1])for(let j=0;j<4;j++)cz([P[j][0],P[j][1]*s+.1],[P[j+1][0],P[j+1][1]*s+.1],.09-j*.012,j>2?0xe8d3a0:0x8a4a20);cz([.15,-.1*b+.1],[.15,.1*b+.1],.1,0x5c1f22,12);cz([P[4][0],-P[4][1]+.1],[P[4][0],P[4][1]+.1],.02,0xfaf4e4,12)}},[0,.75,4.3],[0,.36,0],0x6a4a2c);
/* ok: cilalı gövde, tüyler, çeşidine göre temren. Boyu 1.6, ortası 0 */
{const Y8=YVR(8),tm={duz:[[0,.02,.02],[.03,.05,.03],[.09,.115,.036],[.17,.1,.03],[.3,.05,.018],[.4,.004,.004]],zirh:[[0,.03,.03],[.02,.055,.055],[.06,.055,.055],[.1,.044,.044],[.34,.026,.026],[.46,.004,.004]],at:[[-.1,.2,.008],[-.03,.17,.026],[.05,.12,.034],[.16,.085,.03],[.3,.042,.018],[.4,.004,.004]]},
 rk={duz:0xdfe8ee,zirh:0x9fc4dc,at:0xb9a2dc};
 for(const k of['duz','ates','zirh','at']){const P=[[[[0,-.8,0,.034,.034],[0,-.78,0,.038,.038],[0,.42,0,.034,.034]],Y8,0xd9a864,5],[[[0,-.86,0,.03,.03],[0,-.85,0,.047,.047],[0,-.79,0,.047,.047],[0,-.78,0,.03,.03]],Y8,0x7a2a1e,5],[[[0,.33,0,.036,.036],[0,.335,0,.05,.05],[0,.42,0,.05,.05],[0,.425,0,.03,.03]],Y8,0x6b3a1c,12],...[-.3,-.72].map(y=>[[[0,y,0,.036,.036],[0,y+.005,0,.046,.046],[0,y+.035,0,.046,.046],[0,y+.04,0,.036,.036]],Y8,0xf0e2bc,12])];
  if(k==='ates')P.push([[[0,.4,0,.03,.03],[0,.42,0,.085,.085],[0,.5,0,.11,.11],[0,.58,0,.105,.105],[0,.66,0,.06,.06],[0,.68,0,.01,.01]],Y8,0x3a2a22,12],...[.45,.54,.62].map(y=>[[[0,y-.02,0,.09,.09],[0,y-.01,0,.116-(y>.6?.03:0),.116-(y>.6?.03:0)],[0,y+.012,0,.116-(y>.6?.03:0),.116-(y>.6?.03:0)],[0,y+.02,0,.09,.09]],Y8,0xb8895a,12]));
  else P.push([tm[k].map(([y,a,b])=>[0,.42+y,0,a,b]),k==='zirh'?YVR(4):NML,rk[k],7]);orxKoy('okv_'+k,P)}
 orxKoy('oktuyv',[[[[0,-.68,.05,.006,.02],[0,-.66,.1,.012,.07],[0,-.6,.125,.012,.095],[0,-.45,.105,.011,.075],[0,-.3,.05,.006,.02]],Y8,0xffffff,12]])}
const slOkRes=k=>resCek('ok_'+k,()=>{const tc={duz:[0xf6efe0,0xc23a30],ates:[0xe8842a,0xf6efe0],zirh:[0x3f86b4,0xf6efe0],at:[0x7d5ab0,0xf6efe0]}[k];
 for(const[x,z,a,d]of[[-.2,-.16,.42,.5],[.2,-.08,-.42,.2],[0,.12,0,.9]]){const m=nd(I,x*.35,.86,z,0,d,a,1.15);ek('okv_'+k,m,1,1,1,0xffffff,59);for(let i=0;i<3;i++)ek('oktuyv',nd(m,0,0,0,0,i*2.094+.5),1,1,1,tc[i?0:1],12);
  if(k==='ates')for(const[y,r,c]of[[.57,.21,0xe8501c],[.6,.15,0xffa02c],[.62,.09,0xffe88a]]){ek('kure',nd(m,0,y,.02),r,r*1.2,r,c,6);ek('siv',nd(m,0,y+r*.3,.02),r*.8,r*1.5,r*.8,c,6)}}},[0,1.05,4.7],[0,.84,0],0x6a4a2c);
/* ---------- silahlık ---------- */
const slVarM=(m,k=1)=>Object.entries(m).every(([a,n])=>meyVarN(a)>=n*k),slMy=m=>Object.entries(m).map(([a,n])=>`${MAL[a].ad} ${Math.min(meyVarN(a),n)}/${n}`).join(', '),
 slLy=L=>{if(!L.length)return'yeni yapmadın, elde eskiler var, kalitesi %'+SLESK;const ar=l=>{const a=Math.min(...l),b=Math.max(...l);return a===b?'%'+a:`%${a} ile %${b} arası`};return`${L.length*5} askere yeter, kalitesi ${ar(L.map(q=>q.q))}, sağlamlığı ${ar(L.map(soYz))}`},
 /* sınır (kullanıcının kuralı, 3014H): ordunun kullanabileceği kadar, bir o kadar da yedek. Ok sınırsız. Takım sayısı (takım = 5 asker) */
 slSn=()=>G?.kyn?2*Math.max(1,Math.ceil(asLim()/5)):12;
/* ekranları silahlik.js'te */let slAc,okAc,okBak,slBak;
/* demirci oyunu köyde: bıçak ağzı ya da kılıç dövülür, hepsi bu işin kalitesidir */
async function slDov(W){const s0=G.sehir,b0=BG[0],p0={x:P.x,z:P.z,ry:P.ry},gt=()=>{IC=null;G.sehir=s0;BG[0]=b0;P.x=p0.x;P.z=p0.z;P.ry=p0.ry;P.w=0;durK='';KAM.zip=1;OY=null;PRV={};window.SLD9=0;$('oyun').classList.remove('yanda')};window.SLD9=1;let d=null;
 try{await perde('Demirhane',()=>{G.sehir=G.kyn?.s||'halep';BG[0]=0;IC={t2:'demir',ph:'dur',t:0,gor:'ana',hx:-.95,hz:.15,hr:.25,cat:'kaftan'};KAM.zip=1;P.w=0});d=await kzOyna({t:W.e,md:W.e==='kilic'?'pala':'',su:false,c:0xb9c3ca,kb:0,hy:'d',ra:1,yanar:1})}catch(e){console.error(e)}finally{await perde('Köyün',gt)}
 hud();return!d||d.kir?null:d.top??d.q*.6+d.mq*.4}
/* yay germe: ağaç kızarıp titreyince bırak. Her çekişte çatlama yeri başkadır */
function slGer(){return new Promise(r=>{kilit++;hud();const e=document.createElement('div');e.id='slg';e.innerHTML='<b>1. çekiş</b><p>Basılı tut, yay gerilsin. Ağaç kızarıp titreyince bırak.</p><canvas width="600" height="640"></canvas>';$('oyun').append(e);const g=e.querySelector('canvas').getContext('2d'),[bs,sz]=e.children,Q=[];let t=0,el=0,L=rr(.62,.95),n=1,cat=0,son=0,ks=0,z0=performance.now(),gc=0;
 const yeni9=()=>{t=0;el=0;ks=0;L=rr(.62,.95);bs.textContent=n+'. çekiş';sz.textContent='Basılı tut, kızarıp titreyince bırak.'},bit=()=>{son=1;clearInterval(iv);e.remove();kilit--;KAM.zip=1;hud();r(cat>1?null:Q.reduce((a,b)=>a+b,0)/3)},
  not=(q,s)=>{Q.push(q);ks=1;bs.textContent=s;ses(q>64?'altin':q>30?'tik':'kir');setTimeout(()=>{if(cat>1||++n>3)bit();else yeni9()},950)},
  bas=()=>{if(!ks&&!son)el=1},kal=()=>{if(!el||ks||son)return;el=0;if(t<.12){t=0;return}const u=L-t;not(Math.round(kl(100-Math.max(0,u-.035)*330,20,100)),u<.06?'Tam yerinde!':u<.17?'İyi':'Erken bıraktın');ses('ok')};
 e.addEventListener('pointerdown',v=>{v.preventDefault();try{e.setPointerCapture(v.pointerId)}catch(_){}bas()});for(const q of['pointerup','pointercancel'])e.addEventListener(q,kal);
 const iv=setInterval(()=>{const y=performance.now(),dt=Math.min(.05,(y-z0)/1e3);z0=y;if(!e.isConnected){clearInterval(iv);return}if(el&&!ks){t+=dt*(.34+.16*sin(y/420+L*9));if(t>L-.13&&(gc-=dt)<0){gc=.16;ses('tik')}if(t>=L){el=0;cat++;KAM.sar=.1;not(10,cat>1?'Yay kırıldı!':'Çatladı!')}}else if(ks)t=Math.max(0,t-dt*5);
  const k=kl((t-(L-.13))/.13),x9=k&&el?sin(y/14)*5*k:0,G2=t,rn=`rgb(${Math.round(lp(138,226,k))},${Math.round(lp(82,56,k))},${Math.round(lp(40,30,k))})`;g.clearRect(0,0,600,640);g.save();g.translate(250+x9,320);g.lineCap='round';const uy=270-G2*70,ux=-20-G2*150;
  for(const s of[-1,1]){g.strokeStyle='#2a1409';g.lineWidth=34;for(const c of[0,1]){if(c){g.strokeStyle=rn;g.lineWidth=24}g.beginPath();g.moveTo(90,0);g.bezierCurveTo(100,s*110,40-G2*30,s*(190-G2*25),ux,s*uy);g.stroke()}}
  g.strokeStyle='#fff4d8';g.lineWidth=4;g.beginPath();g.moveTo(ux,-uy);g.lineTo(ux-G2*150,0);g.lineTo(ux,uy);g.stroke();g.strokeStyle='#5c1f22';g.lineWidth=38;g.beginPath();g.moveTo(92,-42);g.lineTo(92,42);g.stroke();if(cat){g.strokeStyle='#1a0c06';g.lineWidth=4;g.beginPath();g.moveTo(74,-90);g.lineTo(92,-104);g.lineTo(84,-118);g.lineTo(100,-130);g.stroke()}g.restore()},16)})}
/* ---------- düğmeler ---------- */
IK.slh='<path d="M4 6h11a5 5 0 0 0 5 3v2h-5v3l3 4H8l3-4v-3a6 6 0 0 1-7-5Z"/>';
EY.slac=()=>{if(!kilit&&meyOlur())slAc()};
{const _d=meyDug;meyDug=function(){_d();let e=$('slnm');if(!meyOlur()||kilit||biniyor()){e?.remove();return}if(!e){e=document.createElement('button');e.id='slnm';e.dataset.a='slac';e.innerHTML='<s class="dgr" style="--k:1"></s>';e.setAttribute('aria-label','Silahlık')}if(e.parentNode!==$('dug'))$('dug').append(e)}}
EY.slsc=(t,i)=>{slG().sec[t]=+i;ses('tik');if(!MEYHZ)kaydet();meyYeni()};
EY.sls=k=>{const g=slG();if(k!=='kilic'&&!g.sn[k])return pop(`${SLB[k].ad} köydeki silahlıkta yapılır`,'#ffe2a0');g.sen=k;KK9.t=KAM.Z;ses('celik');kay9()};
/* dizilişte her askerin silahı */
const slSira=(t,n)=>`<span class="msg slm">${SLH[t].map((W,i)=>`<button data-a="slsc:${t}:${i}" class="${i===slSec(t)?'s':''}">${W.k}${MEYHZ?'':` %${slOrt(t,i,n)}`}</button>`).join('')}</span>`,
 slKrs=()=>{const o=SLR[0];return`<p class="slk">Karşıda ${o.yaya?'baltalı':'kalkanlı'} piyade, ${o.miz?'kısa':'uzun'} mızraklı, ${o.okcu?'kısa':'uzun'} yaylı okçu, ${o.atli?'kargılı':'kılıçlı'} atlı var.</p>`};
EY.slk=i=>{slG().sen='kilic';EY.giy('kilic',i)};
/* karakter ekranında silah elde */
const slDur=()=>{const w=slSen(),o=slPoz(null,{sw:w,vt:-9,cd:0,h:null},KAM.Z,{});if(w==='yay'){const p=okcuPoz(.72+.14*sin(KAM.Z*.8));return{...p,sb:1.3,mb:1}}return w==='hancer'?{e:'bic9',sb:1.35,ac:.75,kol:-.05,dir:-1.35,bz:-.5,by:-.6}:w==='balta'?{e:'bal9',sb:1.35,ac:.75,kol:-.05,dir:-1.35,bz:-.62,by:-.75}:{e:'miz',sb:1.05,mb:.95,kol:-.35,dir:-1.2,ac:.75,bz:-.5}};
