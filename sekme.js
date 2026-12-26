/* Defter beş sayfa: eski sayfalar iki sayfada açılır başlık oldu. Boş olanlar görünmez */
const SKB={mulk:[['yerler','Yerlerin',()=>G.yr.length],['dukkan','Dükkânların',()=>Object.keys(G.dk||{}).length],['kervanlar','Kervanların',()=>kbL().length],['kanun','Kanunların',()=>G.yr.filter(p=>p.nuf).length]],
 insan:[['krallik','Krallıklar',()=>Object.keys(KR).filter(k=>dhSeh(k).length).length],['tacir','Tüccarlar',()=>Object.keys(TCR).filter(k=>tcG(k)?.tan).length],['tanidik','Çarşı esnafı',()=>Object.values(G.tan).filter(q=>q.kez).length],['adin','Sana ne diyorlar',()=>G.gor.length]]};
const SKA={mulk:'',insan:'krallik'},SKE={yerler:'Haritada “Yere in” de, beğendiğin yere kazık çak.',dukkan:'Şehirlerde “Boş dükkân” yazan yere bak.',kervanlar:'İlk hanını kurunca kapılarda kervanbaşı bekler.'};
for(const s in SKB)PSAY[s]=()=>{const l=SKB[s].filter(q=>q[2]()>0),y=SKB[s].filter(q=>!q[2]()&&SKE[q[0]]);if(!l.some(q=>q[0]===SKA[s])&&SKA[s]!==0)SKA[s]=l[0]?.[0]||'';
 return l.map(([k,ad,n])=>`<section class="skb ${SKA[s]===k?'ac':''}"><button data-a="skb:${s}:${k}" aria-expanded="${SKA[s]===k}"><span>${ad}</span><b>${n()}</b></button>${SKA[s]===k?`<div>${PSAY[k]()}</div>`:''}</section>`).join('')+(s==='mulk'&&y.length?`<div class="ske">${y.map(([k,ad])=>`<p><b>${ad}</b>${SKE[k]}</p>`).join('')}</div>`:'')};
EY.skb=(s,k)=>{SKA[s]=SKA[s]===k?0:k;ses('tik');panelCiz()};
/* eski adla açılan sayfa doğru başlığa gider */
{const _p=panelCiz;panelCiz=function(){for(const s in SKB)if(SKB[s].some(q=>q[0]===sek)){SKA[s]=sek;sek=s}return _p()}}
