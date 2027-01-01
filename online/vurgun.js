/* Ganimet yazısı (3101I): kazandığın ganimet ekranın üstünde dolar yeşili bir yazıyla çıkar, 7 saniyede solar. Sandık ve şans şeridi kalktı, katlama aynı şansla arkada yapılır.
   Katlama yalnız düşman takımlarında: VRO [kat, yüzde]. Üç kere x1 çıkarsa sıradaki en az x2 (G.etk.sb) */
const VRO=[[1,50],[2,30],[3,13],[5,5.5],[10,1.5]],VGSN=7;
const vgnKat=()=>{const g=etkG(),m=cmSec((g.sb||0)>=3?VRO.slice(1):VRO);g.sb=m>1?0:(g.sb||0)+1;return m},vgnCal=(k,v,r)=>{if(SS?.b?.kucuk&&ak?.state==='running')ssCal(k,v,r)},vgnTit=n=>{try{navigator.vibrate?.(n)}catch(e){}};
function vgnEkle(q){(S.vq??=[]).push(q)}
/* düşman daha patlamadıysa üst çubuk o ganimeti saymaz */
const vgnBek=()=>{let n=0;for(const q of S.vq||[])if(!q.kmp)n+=q.n;return n};
function vgnYaz(q){let e=$('vrg');if(!e){e=document.createElement('div');e.id='vrg';e.setAttribute('role','status');document.body.append(e)}while(e.children.length>2)e.firstChild.remove();
 const d=document.createElement('p'),b=document.createElement('b'),k=[q.ad,q.m>1?`Şansın tuttu, ${q.m} katı`:''].filter(Boolean).join(' · ');d.append(b);if(k){const s=document.createElement('span');s.innerHTML=k;d.append(s)}e.append(d);b.textContent=`+${gnS(q.n)} ganimet${q.kmp?'':' alındı'}`;
 setTimeout(()=>{d.remove();if(!e.children.length)e.remove()},VGSN*1e3);vgnCal('altin',.45,1);vgnCal('para',.35,1);vgnTit(q.m>1?[25,30,40]:25);if(q.es)setTimeout(()=>{if(S?.eh)esHazir(q.es)},1200)}
function vgnAdim(dt){if(!S?.eh||!S.vq?.length)return;S.vq=S.vq.filter(q=>{q.bk-=dt;if(q.bk>0)return 1;vgnYaz(q);return 0})}
{const _a=meyGucAdim;meyGucAdim=function(dt){_a(dt);vgnAdim(dt)}}
/* haritadan çıkınca ekranda kalmasın */
{const _a=adim;adim=function(dt){_a(dt);if(!S?.eh&&$('vrg'))$('vrg').remove()}}
ehGan=function(n,ne,e,pay=1){const o=S.eh,b=o.ben;if(n<=0)return;const rs=e?.rs,g=etkG();if(rs){if(g.rs>=4){pop('Bugünkü dört reis payını aldın, yarın yine gelir','#ffe2a0');return}g.rs=(g.rs||0)+1}
 const npc=!!e?.npc&&!MEYHZ&&!!G?.kyn,m=npc?vgnKat():1;b.gm+=n*m;o.gt=KAM.Z;const T=e?.T,u=T?.u?.[0],x=T?u.x:e?.x??S.T[0].x,z=T?u.z:e?.z??S.T[0].z;let es=null;
 if(npc&&(rs?pay>.03:Math.random()<EDS[e.tip]*Math.min(1,pay*1.2)))try{es=esVer(e.tip)}catch(x){console.error(x)}if(es)o.es9=(o.es9||0)+1;
 const bk=u?.oy==='hzn'&&u.olu>0?Math.max(.1,OLP+.05-(S.t-u.olu)):.25;
 vgnEkle({n:n*m,m,es,ad:ne||(npc?`${e.ad} devrildi`:''),bk});o.fis={x,z,t:S.t+bk,n,rs};if(npc)kaydet()};
/* patlama anında yere saçılan altınlar yalnız gösteridir */
{const _a=meyGucAdim;meyGucAdim=function(dt){_a(dt);const f=S.eh?.fis;if(f&&S.t>=f.t){S.eh.fis=null;const L=S.cn?.length||0;gnFis(f.x,f.z,f.n,f.rs,null);for(const q of S.cn.slice(L))q.v=0}}}
gnKamp=function(n,f){if(MEYHZ||!G)return;const g=etkG(),n0=g.gn||0;g.gn=n0+n;kaydet();vgnEkle({kmp:1,n,m:1,bk:0,ad:`Kampta güvende, toplam ${gnS(n0+n)}${f>0?`. ${f} tanesi lig payın`:''}`})};
document.head.append(Object.assign(document.createElement('style'),{textContent:`
#vrg{position:fixed;z-index:60;left:0;right:0;top:max(102px,14.2vh);pointer-events:none;display:grid;justify-items:center;gap:8px;text-align:center}
#vrg p{margin:0;animation:vgy ${VGSN}s linear both}@keyframes vgy{0%{opacity:0;translate:0 14px;scale:.92}4%{opacity:1;translate:0 0;scale:1.05}7%{scale:1}35%{opacity:1;translate:0 0}100%{opacity:0;translate:0 -22px}}
#vrg b{display:block;font:400 clamp(28px,5.1vh,46px)/1.1 Lalezar,sans-serif;color:#a4f56a;-webkit-text-stroke:5px #10260c;paint-order:stroke;stroke-linejoin:round}#vrg span{display:block;font:700 16px/1.35 Vazirmatn,sans-serif;color:#e6f7d8;-webkit-text-stroke:4px #10260c;paint-order:stroke}/* savaş uyarıları ganimet yazısının altına iner */body:has(#vrg) #oyun.meyv #pop{top:calc(max(102px,14.2vh) + 82px)}@media(prefers-reduced-motion:reduce){@keyframes vgy{0%,35%{opacity:1}100%{opacity:0}}}`}));
