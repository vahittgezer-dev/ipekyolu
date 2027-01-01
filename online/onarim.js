/* Savaşın masrafı (3013Y). Köy basılınca yapılar hasar alır: q.hal=2. Hasarlı yapı yerinde durur ama iş görmez (kkSay, asVar, byVar, koYer saymaz),
   altın, taş ve odunla onarılır. Eksik taş ve odunun yerine altın ödenir (kkMz). Kendiliğinden düzelmez. Yanan yapı da artık onarım ister.
   Fırın, kuyu, tezgâh ve konak hasar almaz: köy aç ve susuz kalmasın. akn.hs: kaç baskın oldu (ilk üçünde en çok bir yapı) */
const ONRY=new Set(['kazik','fener','firin','kuyu','tezgah','konak','ates','golge','bahce']),ONRE=6,
 onrOl=q=>q.yp==null&&!q.yan&&!q.hal&&PAR[q.t]?.ad&&!ONRY.has(q.t)&&!['sus','ufak','agac'].includes(KKY[q.t]?.[5]),
 onrL=()=>G?.kyn&&!SHD?(kynP()?.parca||[]).filter(q=>q.hal):[],
 /* bir kervan aşağı yukarı bir tamiri çıkarır. Köy kalabalıklaştıkça usta parası artar (onrK). Büyük yapı fiyatının %10'u */
 onrK=()=>kl((kynP()?.nuf||0)/30,.5,2.2),onrSur=s=>Math.round((100-s.hp)*3*onrK()),
 onrM=l=>{let f=0,o=0,t=0;for(const q of l){const A=PAR[q.t],b=!!BYB[q.t];f+=b?A.f*.1:(60+A.f*1.2)*onrK();o+=b?A.od*.3:4+(A.od||0)*.3;t+=b?A.ts*.3:4+(A.ts||0)*.3}const m=kkMz(o,t);return{f:Math.round(f)+m.ek,m}},
 onrAd=l=>akYaz(l.map(q=>PAR[q.t].ad));
function onrVur(q){if(q.t==='e_carsi'){const p=kynP();q.kr9=p.byk?kynAn()-p.byk:0}q.hal=2}
/* baskının hasarı: kapı tuttuysa çoğu zaman yok, kırıldıysa 1-2, köy basıldıysa 2-3 yapı ve kalabalık köyde bir fazlası */
function onrHasar(p,r,A){A.hs=(A.hs||0)+1;const yn=p.parca.filter(q=>q.yan&&!ONRY.has(q.t)),s=akSur(p);for(const q of yn){q.yan=0;onrVur(q)}
 let n=r.kz?s&&!r.kr?(Math.random()<.3?1:0):1+(Math.random()<.5?1:0):2+(Math.random()<.5?1:0)+(p.nuf>=50?1:0);if(A.hs<=3)n=Math.min(1,n);n=Math.min(n-yn.length,ONRE-onrL().length);
 const l=[];let b=0;for(;n>0;n--){const L=p.parca.filter(onrOl),B=L.filter(q=>BYB[q.t]),K=L.filter(q=>!BYB[q.t]);const q=B.length&&!b&&Math.random()<.5?(b=1,sec(B)):K.length?sec(K):0;if(!q)break;onrVur(q);l.push(q)}
 return[yn,l]}
{const _b=akBit;akBit=function(D,r,oy){_b(D,r,oy);const p=kynP(),A=G.kyn.akn;if(!A.r)return;const[yn,l]=onrHasar(p,r,A);if(yn.length)A.r.l=A.r.l.map(t=>t.replace('yandı, ustalar yeniden yapıyor',yn.some(q=>t.startsWith(PAR[q.t].ad))?'yandı, onarım bekliyor':'yandı, ustalar yeniden yapıyor'));
 if(l.length)A.r.l.unshift(`Hasar gördü: ${onrAd(l)}`);if(l.length||yn.length){A.hy=1;durK=''}kaydet()}}
function onrYap(l){const{f,m}=onrM(l);if(!l.length)return 0;if(G.altin<f){ses('kotu');pop(`${f-Math.floor(G.altin)} altın eksik`,'#ffb09a');return 0}kazan(-f);kkMzAl({mz:m});const p=kynP();for(const q of l){delete q.hal;if(q.t==='e_carsi'){p.byk=kynAn()-(q.kr9||0);delete q.kr9}if(kynBu()&&mod==='yer')tz(q.x,yk(q.x,q.z)+.4,q.z,12,3)}
 ses('gum');pop(l.length>1?`${l.length} yapı onarıldı`:`${PAR[l[0].t].ad} onarıldı`,'#9df0ab');durK='';if(kynBu()&&mod==='yer'&&!YR.kus&&!KKR){nokKur();etkKur()}hud();kaydet();return 1}
let ONRA=0;
async function onrSor(){if(ONRA)return;ONRA=1;try{for(;;){const l=onrL();if(!l.length)return;const a=onrM(l),c=await kart('Köyde hasar var',`${l.length>1?`${l.length} yapı`:'Bir yapı'} baskında zarar gördü. Onarana kadar işe yaramaz, köylünün de keyfini kaçırır.`,[...(l.length>1?[['Hepsini onar',kkFy(a.f,a.m),'nar',G.altin<a.f]]:[]),['Sonra bakarım','','alt']],
  l.map(q=>{const o=onrM([q]);let r='';try{r=kkB(q.t)}catch(e){}return[`${r?`<img class="mr" src="${r}" alt="">`:''}<div><b>${PAR[q.t].ad}</b><small>${kkFy(o.f,o.m)}</small></div>`,'Onar',G.altin<o.f]}));
 if(c>=100){onrYap([l[c-100]]);continue}if(l.length>1&&c===0)onrYap(l);return}}finally{ONRA=0}}
/* baskının sonucu gösterildikten sonra sorulur */
{let ic=0;const _g=akGoster;akGoster=async function(){ic++;try{await _g()}finally{ic--}const A=G?.kyn?.akn;if(!ic&&A?.hy&&!A.r){A.hy=0;if(mod!=='meydan'&&!S)await onrSor()}}}
/* köyde yanına gidince */
{const _n=nokKur;nokKur=function(){_n();if(!kynBu()||biniyor())return;for(const q of onrL()){const i=YER.findIndex(y=>y.id==='kbp'+kynP().parca.indexOf(q));if(i>=0)YER.splice(i,1);YER.push({id:'onr'+Math.round(q.x*10)+'_'+Math.round(q.z*10),ad:'',nx:q.x,nz:q.z,ry:0,dg:`${PAR[q.t].ad}: onar`,f:onrSor,r:(PAR[q.t].r||3)+3.6,yok:1})}}}
{const _y=ksfYapi;ksfYapi=function(q){const o=_y(q);if(!q.hal)return o;const m=onrM([q]);return{...o,alt:'hasarlı',ic:ksfS('Durumu','Baskında zarar gördü. Onarana kadar işe yaramaz.')+ksfS('Onarmak için',kkFy(m.f,m.m)+'.'),dug:[['Onar',()=>onrYap([q]),'nar',G.altin<m.f]]}}}
EY.onr=()=>{const q=KKR?.sc?.k==='bina'&&KKR.sc.o;if(q?.hal&&onrYap([q]))kkCiz()};
{const _c=kkCiz;kkCiz=function(){_c();const q=KKR?.sc?.k==='bina'&&!KKR.yr&&KKR.sc.o;if(!q?.hal)return;const e=$('kkp'),s=e.querySelector('#kka .sz span'),d=e.querySelector('#kka .dz'),m=onrM([q]);if(s)s.textContent=`Hasarlı. ${kkFy(m.f,m.m)}`;d?.querySelector('[data-a="kksil"]')?.remove();d?.insertAdjacentHTML('beforeend',kkD('onr','Onar','nar',G.altin<m.f))}}
{const _s=EY.kksil;EY.kksil=(...a)=>KKR?.sc?.k==='bina'&&KKR.sc.o?.hal?ses('kotu'):_s(...a)}
{const _m=kkMut;kkMut=function(p){const r=_m(p),n=G.kyn&&p===kynP()?onrL().length:0;if(n){const v=-Math.min(8,n*2);r.l.push(['koyev','Hasarlı yapılar',v,0]);r.h=kl(r.h+v,0,100)}return r}}
/* hasarlı yapı: ince duman ve yere dökülmüş kırıklar */
{const _c=yerCiz;yerCiz=function(){_c();if(!G?.kyn||!kynBu()||YR.kus)return;for(const q of onrL()){if(Math.hypot(q.x-P.x,q.z-P.z)>70)continue;const R=ypR(q),y=yk(q.x,q.z);for(let i=0;i<7;i++){const a=i*.9+q.x,x=q.x+sin(a)*(R+.3),z=q.z+cos(a)*(R+.3);ek('kutu',nd(I,x,yk(x,z)+.08,z,.1,a*2.3,.12),.9+i%3*.3,.12,.24,i&1?0x5a3a22:0x7d6a58,5)}if(Math.random()<.05)duman(q.x+rr(-1,1),y+2.6,q.z+rr(-1,1),.6,0x7a736c)}}}
