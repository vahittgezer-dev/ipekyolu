/* Kartların sağ üst köşesindeki çarpı: kartta zaten "çıkış" düğmesi varsa ona basar, yoksa görünmez */
const CRP9=document.createElement('button'),CRPL=/^(Geri|Geri dön|Eyvallah( usta| nine)?|Kalk|Ayrıl|Vazgeç|Vazgeçtim|Kapat|Tamam|Çık|Sonra|Sonra gelirim|Sonra uğrarım|Şimdi değil)$/;
CRP9.id='crp9';CRP9.type='button';CRP9.hidden=true;CRP9.setAttribute('aria-label','Kapat');CRP9.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';$('kart').after(CRP9);
function crpBul(){const k=$('kart');if(k.hidden||!k.getClientRects().length)return null;const l=[...k.querySelectorAll('button')].filter(b=>!b.disabled&&b.getClientRects().length);if(l.length<2)return null;
 return l.find(b=>b.dataset.a==='pz:cik'||b.dataset.a==='kl:topla')||l.findLast(b=>CRPL.test((b.firstChild?.textContent||'').trim()))||null}
function crpYer(){const b=SOR||MNU?null:crpBul();CRP9.hidden=!b;if(!b)return;const r=$('kart').getBoundingClientRect(),o=CRP9.offsetParent?.getBoundingClientRect()||{left:0,top:0};CRP9.style.left=Math.round(Math.min(r.right-52,innerWidth-50)-o.left)+'px';CRP9.style.top=Math.round(Math.max(4,r.top-22)-o.top)+'px'}
CRP9.onclick=e=>{e.stopPropagation();crpBul()?.click();crpYer()};
new MutationObserver(crpYer).observe($('kart'),{childList:true,subtree:true,attributes:true,attributeFilter:['class','hidden','disabled']});new ResizeObserver(crpYer).observe($('kart'));addEventListener('resize',crpYer);setInterval(crpYer,250);
/* pazarlığa girip hiçbir şey yapmadan çıkan o malı o gün için kapatmış olmaz; dönünce aynı fiyatı bulur */
let PZB=0;const PZY={},pzAnh=o=>[G.gun,G.sehir,o.kind,o.m,!!o.ger].join();
{const _p=pazarlik;pazarlik=o=>{const r=_p(o),z=PZ,k=o.m&&pzAnh(o),e=k&&PZY[k];if(z){z.sab0=z.sab;z.anh=k;if(e){z.acg=z.ac0=e.acg;z.lim=e.lim;z.tek=z.al?z.acg*.78:z.acg*1.3}}return r}}
PZE.cik=()=>{const z=PZ;PZB=z.anh&&z.acg===z.ac0&&z.sab===z.sab0&&!Object.keys(z.kul).length&&!z.sohbet&&!z.tks?1:0;if(PZB)PZY[z.anh]={acg:z.acg,lim:z.lim};pzBit(0)};
