/* 3101G, kullanıcının isteği: 1) Hücum'a basmadan oyuncunun takımı kimseye vurmaz (her savaşta). 2) Düşman uzaktan görür, peşe takılır, arada hızlanır. 3) Kampta toparlanmak vakit alır */
/* ---------- savaşı oyuncu başlatır: T.svs ---------- */
const svSus=T=>T.ben&&!S.oto&&!T.svs,
 /* 3101L: hedef, dokunulan düşmandır. Dokunulmadıysa önündeki yakın düşman seçilir; başka oyuncunun dövüştüğü ya da bize vuran öne geçer */
 svPu=(T,q)=>{const x=q.x-T.x,z=q.z-T.z,d=Math.hypot(x,z)||.1;let p=d+(1-(x*sin(T.ry)+z*cos(T.ry))/d)*7-(q===T.hedef?2:0)-(S.t-(T.sal.get(q)??-99)<3?4:0);if(d<28)for(const[a,t]of q.sal)if(a!==T&&a.e9&&!a.e9.npc&&S.t-t<3&&!meyDus(a,T)){p-=9;break}return p},
 svOl=(T,q,R)=>q&&S.T.includes(q)&&meyVar(q)&&meyDus(q,T)&&q.kor<=S.t&&Math.hypot(q.x-T.x,q.z-T.z)<R,
 svBul=T=>{if(svOl(T,T.hdS,34))return T.hdS;T.hdS=null;let m=1e9,r=null;for(const q of S.T)if(svOl(T,q,34)){const d=svPu(T,q);if(d<m){m=d;r=q}}return r};
function svBasla(T,g){if(T.olu||S.bit||S.kur)return 0;const en=svBul(T);if(!en)return 0;T.svs=S.t||.01;T.svH=en;T.hedef=en;T.svB=0;for(const u of T.u)u.ds=0;if(!meyHcm(T,en)&&g){hcGor(T,'h');ses('nara');ses('davul')}return 1}
EY.mhc=()=>{const T=S?.T?.[0];if(!T||S.bit||kilit||S.kur)return;if(T.svs||T.hcm){T.svs=T.hcm=0;for(const u of T.u)u.h=null;return hcGor(T,'g')}if(!svBasla(T,1)){ses('tik');pop('Yakında düşman yok','#ffe2a0')}};
/* ok yağmuru ve güçlü ok da saldırıdır: savaşı açar */
{const _g=meyGuc9;meyGuc9=function(T,k,n){const r=_g(T,k,n);if(r&&T.ben&&!T.svs&&(k==='ger'||k==='yag'))svBasla(T,1);return r}}
/* hedef düşünce ya da uzaklaşınca savaş kapanır. Bize vuran varsa açık kalır */
function svBak(T,dt){if(S.oto){T.svs=S.t||.01;return}if(!T.svs)return;if(T.olu){T.svs=0;return}const H=T.svH,y=q=>Math.hypot(q.x-T.x,q.z-T.z);let v=H&&meyVar(H)&&meyDus(H,T)&&y(H)<38;if(!v){const q=S.T.filter(q=>meyVar(q)&&meyDus(q,T)&&y(q)<28&&(q.hedef===T||S.t-(q.sal.get(T)??-99)<5||S.t-(T.sal.get(q)??-99)<5)).sort((a,b)=>y(a)-y(b))[0];if(q){T.svH=T.hedef=q;v=1;if(y(q)<18)meyHcm(T,q)}}T.svB=v?0:(T.svB||0)+dt;if(T.svB>1)T.svs=T.hcm=0}
{const _t=meyTakim;meyTakim=function(T,dt){_t(T,dt);if(T.ben){svBak(T,dt);svHd(T)}}}
/* savaş kapalıyken işaret hep Hücum'un gideceği düşmanda durur. Savaşırken başka düşmana yürürsen hedef ona geçer */
function svHd(T){if(S.oto||S.il===1||T.olu||S.bit||S.kur||S.hdT>S.t&&S.hdT-S.t<1)return;S.hdT=S.t+.2;if(!T.svs){const q=svBul(T);if(q)T.hedef=q;return}
 const H=T.svH;let q=svOl(T,T.hdS,34)?T.hdS:null;if(!q&&T.hz>2&&H){const y=q=>Math.hypot(q.x-T.x,q.z-T.z),b=q=>((q.x-T.x)*sin(T.ry)+(q.z-T.z)*cos(T.ry))/(y(q)||.1);q=svBul(T);if(q&&!(b(q)>.75&&y(q)<20&&(y(H)>y(q)+5||b(H)<0)))q=null}
 if(q&&q!==H){T.svH=T.hedef=q;if(T.hcm)T.hcH=q;for(const u of T.u){u.ds=0;u.h=null}}}
/* düğme: düşman menzildeyken parlar */
{const _c=meyHcCiz;meyHcCiz=function(){_c();const T=S?.T?.[0],e=$('mhc');if(!e||!T)return;if(!(S.svD>S.t)||S.svD-S.t>1){S.svD=S.t+.25;e.toggleAttribute('data-hz',!T.svs&&!T.olu&&!S.bit&&!!svBul(T));if(!T.svs&&!S.svU&&S.t-(T.sn??-9)<1&&!T.olu){S.svU=1;pop(`Saldırıya uğradın! Karşılık vermek için ${matchMedia('(pointer:coarse)').matches?'':'Boşluk ya da '}Hücum’a bas`,'#ffb09a')}}}}
/* ---------- düşman peşe takılır ---------- */
const EHGO=[26,29,32,35,42],/* ilk görüş, metre */EHPS=[26,30,34,40,30];/* vuruşma olmadan en çok kaç saniye kovalar */
function psKov(T,en){const e=T.e9,d=Math.hypot(en.x-T.x,en.z-T.z);if(T.pH!==en){T.pH=en;T.pT=S.t;T.pA=S.t+rr(2,4);if(en.ben&&d>9&&!(S.psU>S.t)){S.psU=S.t+14;ses('nara');pop(`${e.ad} peşine takıldı!`,'#ffb09a')}}if(S.t-(T.sv??-9)<1.5)T.pT=S.t;
 /* arada atılır: üç saniye hızlı koşar */if(S.t>T.pA){T.pA=S.t+rr(7,10);T.pB=S.t+3;if(meyYak(T.x,T.z,34))meyToz(T.x,T.z,1.5,9)}
 const a=T.pB>S.t,v=en.hz||0;T.kv9=d>meyAra(T,en)+1.5?Math.min(e.rs?8:9.6,Math.max(6.2,v*(a?1.4:1.04))):0;if(a&&T.hz>5&&Math.random()<.3&&meyYak(T.x,T.z,34))tz(T.x+rr(-2,2),meyY(T.x,T.z)+.1,T.z+rr(-2,2),1,.8);
 /* kaçtığı yerin önüne koşar */if(T.hd&&d>8&&v>1){const k=Math.min(1.6,d/12);T.hd=[T.hd[0]+(en.yx||0)*v*k,T.hd[1]+(en.yz||0)*v*k]}}
/* kim kimi görür: canı azalanı daha uzaktan görür, bir kişinin peşinde en çok üç takım olur */
function psSec(T,D){const e=T.e9,L=D.filter(q=>!ehKampta(q.e9)),y=q=>Math.hypot(q.x-T.x,q.z-T.z);if(T.pH&&!e.rs){const q=T.pH;if(L.includes(q)&&y(q)<60&&S.t-T.pT<EHPS[e.tip])return q;if(meyVar(q)&&!ehKampta(q.e9))T.pY=S.t+10;T.pH=null}
 const vr=T.sn&&S.t-T.sn<4;if(T.pY>S.t&&!vr)return null;let m=1e9,r=null;for(const q of L){const d=y(q),z=e.rs?0:meyCan(q)/q.tp9<.5?9:0;if(d>(vr?44:EHGO[e.tip]+z)||d>=m)continue;if(!vr&&S.T.filter(o=>o!==T&&o.pH===q&&!o.olu).length>=3)continue;m=d;r=q}if(!r)T.pH=null;return r}
/* ---------- kampta toparlanma: boştan doluya EHTPL saniye ---------- */
const EHTPL=50;
function kmpDol(T,dt){let e=0;for(const u of T.u)if(!u.olu&&u.can<u.mx){e=1;u.can=Math.min(u.mx,u.can+u.mx*dt/EHTPL)}const y=T.u.find(u=>u.olu);if(y){e=1;T.kl9=(T.kl9??3)-dt;if(T.kl9<0){T.kl9=3;y.olu=0;y.kd=0;y.can=y.mx*.2;y.h=null;y.vt=-9;const[x,z]=meyDon(T,y.ox*1.3,y.oz-4);y.x=x;y.z=z;if(meyYak(x,z,30))meyToz(x,z,.8,5)}}return e}
/* oklar da taşınır, birden dolmaz */
function kmpOk(T,dt){if(!T.okCap)return 0;let e=0;T.okl??={};for(const k in T.okCap){const c=T.okCap[k],v=T.okl[k]||0;if(v<c){e=1;T.okl[k]=Math.min(c,v+c*dt/EHTPL)}}T.ok=T.okl.duz;T.ates=T.okl.ates;T.dep=null;return e}
/* kaç saniye kaldı */
function kmpKal(T){let s=0,n=0;for(const u of T.u)if(u.olu){n++;s=Math.max(s,n*3+EHTPL*.8)}else s=Math.max(s,(1-u.can/u.mx)*EHTPL);if(T.okCap)for(const k in T.okCap)if(T.okCap[k]>0)s=Math.max(s,(1-(T.okl?.[k]||0)/T.okCap[k])*EHTPL);return Math.ceil(s)}
document.head.append(Object.assign(document.createElement('style'),{textContent:`/* düşman hücum menziline girdi: tuş altın gibi parlar */#mey .mse #mhc[data-hz]{background:linear-gradient(105deg,#fff0 42%,#fffb 50%,#fff0 58%) 140% 0/260% 100% no-repeat,linear-gradient(#ffe680,#ffb520);color:#5a0a1c;animation:svhz .9s ease-in-out infinite,svis 1.5s linear infinite}#mey .mse #mhc[data-hz] svg{color:#5a0a1c}@keyframes svis{to{background-position:-60% 0,0 0}}@keyframes svhz{0%,100%{filter:drop-shadow(0 0 5px #ffc83a)}50%{scale:1.08;filter:drop-shadow(0 0 16px #ffc83a) brightness(1.08)}}@media(prefers-reduced-motion:reduce){#mey .mse #mhc[data-hz]{animation:none;filter:drop-shadow(0 0 12px #ffc83a)}}`}));
/* ---------- etkinlikten çıkmak: kavgada olmaz, dışarıda on saniye beklenir, kampta hemen ---------- */
const CKSN=10,ckKav=()=>{const B=S.T[0];if(B.olu)return 0;return B.svs||S.t-Math.max(B.sn??-99,B.sv??-99)<8||S.T.some(q=>!q.ben&&meyVar(q)&&q.hedef===B&&meyDus(q,B)&&Math.hypot(q.x-B.x,q.z-B.z)<45)},
/* ekranda görünen ganimet: gösterisi bitmeyeni söylemez */ehGrn=()=>{let g=S.eh.ben.gm-vgnBek();for(const q of S.cn||[])g-=q.v;return Math.max(0,Math.round(g))};
ehBirak=async function(){const s=S,o=s.eh,b=o.ben,g=ehGrn();if(o.ck){o.ck=0;$('ckz')?.remove();ses('tik');return pop('Çıkmaktan vazgeçtin','#ffe2a0')}if(ckKav()){ses('kotu');return pop('Savaşın ortasında çıkamazsın. Önce yen ya da izini kaybettir.','#ffb09a')}
 const kp=()=>s.T[0].olu||ehKampta(b),c=await kart('Etkinlikten çıkalım mı?',`${g?`Üstünde <b>${g}</b> ganimet var, kampa götürmeden çıkarsan gider. `:''}Kampa götürdüğün: <b>${o.ev}</b>. Devirdiğin düşman takımı: <b>${o.ds}</b>${o.oy?`, oyuncu: <b>${o.oy}</b>`:''}.${kp()?'':` Çıkış ${CKSN} saniye sürer, o sırada saldırıya uğrarsan iptal olur.`}`,[['Devam et','','nar'],['Köye dön','','alt']]);
 if(c!==1||S!==s)return hud();if(kp())return meyCik();hud();if(ckKav())return pop('Savaşın ortasında çıkamazsın','#ffb09a');o.ck=CKSN;const e=document.createElement('div');e.id='ckz';e.innerHTML=`<b>${CKSN}</b><span>Köye dönüyorsun</span>`;$('ckz')?.remove();document.body.append(e)};
{const _t=ehTik;ehTik=function(dt){_t(dt);const o=S?.eh,e=$('ckz');if(!o?.ck){e?.remove();return}if(ckKav()){o.ck=0;e?.remove();ses('kotu');pop('Düşman geldi, çıkış iptal oldu','#ffb09a');return}o.ck-=dt;if(o.ck<=0){o.ck=0;e?.remove();meyCik();return}const n=Math.ceil(o.ck)+'';if(e&&e.firstChild.textContent!==n){e.firstChild.textContent=n;ses('tik')}}}
{const _a=adim;adim=function(dt){_a(dt);if(!S?.eh)$('ckz')?.remove()}}
document.head.append(Object.assign(document.createElement('style'),{textContent:`#ckz{position:fixed;z-index:61;left:50%;top:22%;translate:-50%;pointer-events:none;display:grid;justify-items:center;padding:10px 24px 12px;border-radius:20px;background:#2a1006e6;box-shadow:inset 0 0 0 3px #ffd35a;color:#fff}#ckz b{font:400 56px/1 Lalezar,sans-serif;color:#ffd35a;padding-top:6px}#ckz span{font:600 15px/1.2 Vazirmatn,sans-serif}`}));
