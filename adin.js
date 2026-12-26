/* Adın: söz, nam, gölge ne işe yarar. Kapı = koddaki gerçek eşik; eşik değişirse burası da değişmeli.
 v: 's' o şehirdeki değer, 'e' en yüksek olduğu şehir, 'o' en iyi altı şehrin ortalaması (sanO) */
Object.assign(IK,{kil0:'<path d="M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3"/>',ok0:'<path d="M7 10l5 5 5-5"/>'});
const AD0={
 nam:{ad:'Nam',s:'Seni tanırlar mı',c:'#d9932a',sv:[[8,'Tanımıyorlar'],[18,'Duyan var'],[30,'Tanıyorlar'],[55,'Herkes bilir'],[999,'Dillerdesin']],
  k:[[NAMB,'s','Bey seni huzuruna alır'],[dkNam(1),'s','Arka sokaktaki dükkânı satın alabilirsin'],[NAMG[3],'e','Güzel kıyafetler sana da satılır'],[26,'o','Kilimine bir müşteri fazla gelir'],[dkNam(0),'s','Çarşıdaki dükkânı satın alabilirsin'],[NAMK,'s','Hükümdar seni huzuruna alır',['soz',SOZK]],[NAMG[4],'e','En gösterişli kıyafetler sana da satılır']],
  a:'Turnuva, güzel kaftan, usta işi eser, şehir kurmak',d:'Eşkıyadan kaçarken mal bırakmak',son:'Bundan sonra arttıkça dükkân kiran ucuzlar.'},
 soz:{ad:'Söz',s:'Sana güvenirler mi',c:'#2f8a4e',sv:[[8,'Daha bilmiyorlar'],[22,'Fena değil diyorlar'],[45,'Güveniyorlar'],[999,'Sözün senet']],
  k:[[SOZK,'s','Hükümdar seni huzuruna alır',['nam',NAMK]],[22,'s','Tüccarlar sana sözleşme önerir'],[45,'s','Divanda dilin sürçse de beratın yazılır']],
  a:'İşi gününde bitirmek, sözleşmeyi tutmak, yolda yardım etmek',d:'Yalana yakalanmak, sözleşmeyi bozmak, çürük mal satmak',son:'Bundan sonra arttıkça berat vergin düşer.'},
 golge:{ad:'Gölge',s:'Senden çekinirler mi',c:'#7a3d8f',sv:[[8,'Çekinmiyorlar'],[20,'Biraz tedirginler'],[39,'Çekiniyorlar'],[999,'Korkuyorlar']],
  k:[[8,'o','Karanlık işler seni bulur'],[39,'o','Tahsildar yerlerine dokunmadan döner']],
  a:'Gece pazarı, rüşvet, sahipsiz mala el koymak',d:'Yolda merhametli davranmak',son:'Bundan sonra arttıkça berat vergin düşer.'}};
let AD0S='',AD0A='';
const ad0V=(t,v,s)=>v==='s'?G.sn[s]?.[t]||0:v==='e'?Math.max(0,...Object.values(G.sn).map(q=>q[t])):sanO(t),
 ad0Ac=(t,k,s)=>ad0V(t,k[1],s)>=k[0]&&(!k[3]||ad0V(k[3][0],'s',s)>=k[3][1]),
 ad0Say=(t,k,s)=>{const a=Math.floor(Math.min(ad0V(t,k[1],s),k[0]));return a<k[0]||!k[3]?a+'/'+k[0]:AD0[k[3][0]].ad.toLocaleLowerCase('tr')+' '+Math.floor(ad0V(k[3][0],'s',s))+'/'+k[3][1]},
 ad0Yer=k=>k[1]==='e'?'en çok tanındığın şehre bakar':k[1]==='o'?'altı şehrin ortalaması':'',
 ad0L=()=>Object.keys(SEH).filter(s=>G.gor.includes(s)||s===G.sehir),
 ad0Bu=()=>{const l=ad0L();if(l.includes(AD0S))return AD0S;return AD0S=G.sehir&&SEH[G.sehir]?G.sehir:l.sort((a,b)=>G.sn[b].nam-G.sn[a].nam)[0]||Object.keys(SEH)[0]};
/* bir özellik: çubuk, üstünde kapıların yeri, altında sıradaki kapı */
function ad0Kut(t,s,ac){const o=AD0[t],v=G.sn[s][t],n=o.k.find(k=>ad0V(t,k[1],s)<k[0])||o.k.find(k=>!ad0Ac(t,k,s)),ic=(k,y)=>'<span class="ad0k '+(y?'ac':'')+'">'+ik(y?'tik':'kil0',16)+'<span>'+k[2]+(ac&&!y&&ad0Yer(k)?'<small>'+ad0Yer(k)+'</small>':'')+'</span>'+(y?'':'<em>'+ad0Say(t,k,s)+'</em>')+'</span>';
 return'<span class="ad0u"><b>'+o.ad+'</b><i>'+o.sv.find(q=>v<q[0])[1]+'</i><em>'+Math.round(v)+'</em></span><span class="ad0b"><u style="width:'+kl(v/60)*100+'%"></u>'+[...new Set(o.k.filter(k=>k[1]==='s').map(k=>k[0]))].map(x=>'<s class="'+(v>=x?'ac':'')+'" style="left:'+x/.6+'%"></s>').join('')+'</span>'
 +(ac?'<span class="ad0g">'+o.k.map(k=>ic(k,ad0Ac(t,k,s))).join('')+'</span>'+'<span class="ad0n">'+o.son+'</span><span class="ad0n"><b class="p">Artırır</b>'+o.a+'</span><span class="ad0n"><b class="m">Düşürür</b>'+o.d+'. Sayı eşiğin altına inerse kapı yeniden kapanır.</span>':n?ic(n,0):'<span class="ad0k ac">'+ik('tik',16)+'<span>Bütün kapıları açık</span></span>')}
PSAY.adin=()=>{const s=ad0Bu(),q=G.sn[s],l=ad0L();return'<div class="ad0s">'+(l.length>1?'<button data-a="ad0s:-1" aria-label="Önceki şehir">‹</button>':'')+'<div><b>'+SEH[s].ad+'</b><small>'+(q.l?'“'+q.l+'”':'Adını daha duymamışlar.')+'</small></div>'+(l.length>1?'<button data-a="ad0s:1" aria-label="Sonraki şehir">›</button>':'')+'</div>'
 +'<div class="ad0h '+(AD0A?'tek':'')+'">'+Object.keys(AD0).filter(t=>!AD0A||t===AD0A).map(t=>'<button class="ad0 '+(AD0A===t?'ac':'')+'" style="--c:'+AD0[t].c+'" data-a="ad0a:'+t+'" aria-expanded="'+(AD0A===t)+'">'+ad0Kut(t,s,AD0A===t)+'</button>').join('')+'</div><p class="mut">Yaptığın bir şehirde duyulur, ötekilere kervan hızında yayılır.</p>'+panelUn()};
EY.ad0a=t=>{AD0A=AD0A===t?'':t;ses('tik');panelCiz()};
EY.ad0s=d=>{const l=ad0L(),i=l.indexOf(ad0Bu());AD0S=l[(i+ +d+l.length)%l.length];ses('tik');panelCiz()};
EY.ad0g=()=>{ses('tik');sek='adin';panelCiz();hud()};
{const _e=EY.panel;EY.panel=function(...a){AD0S='';return _e(...a)}}
/* karakter ekranındaki kısa hâli */
function ad0Kis(){const s=ad0Bu();return'<h3>'+SEH[s].ad+' seni nasıl bilir</h3>'+Object.keys(AD0).map(t=>'<div class="ad0" style="--c:'+AD0[t].c+'">'+ad0Kut(t,s,0)+'</div>').join('')+B('ad0g','Ne işe yarar?','class="nar"')}
/* kapı açılınca ya da kapanınca o anda söyle */
{const _y=sanYaz;sanYaz=function(s,t,v,d){const o=AD0[t],L=o&&!rhVar()&&!GR?Object.keys(AD0).flatMap(u=>AD0[u].k.filter(k=>(u===t||k[3]?.[0]===t)&&(k[1]!=='s'||s===G.sehir)&&!(k[3]&&u!==t)).map(k=>[u,k,ad0Ac(u,k,s)])):[];_y(s,t,v,d);const D={};for(const[u,k,e]of L){const y=ad0Ac(u,k,s);if(y!==e)((D[[u,k[0],+y,k[1]]]??={u,k,y,l:[]}).l).push(kc(k[2]))}for(const{u,k,y,l}of Object.values(D))haber((k[1]==='s'?SEH[s].ad+', ':'')+AD0[u].ad.toLocaleLowerCase('tr')+' '+k[0]+(y?' oldu: ':'’in altına indi. Kapanan: ').replace('’in',({6:'’nın',0:k[0]===30?'’un':'’ın',2:'’nin',5:'’in',4:'’ün',8:'’in',9:'’un'})[k[0]%10]||'’in')+l.join(', '),y?'#9df0ab':'#ff9aa8')}}
