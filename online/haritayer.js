/* Yeni büyük haritada kim nerede: altı şehir, kasabalar, hanlar, köyler, ocaklar. Eski uzak şehirler kalkar, boyaları kasabalarda yaşar */
{for(const s of UZAK){delete SEH[s];delete TUC[s]}UZAK.length=0;for(const s in ILKU)if(!SEH[s])delete ILKU[s];
/* her şehrin malı kendine: başka yerde ucuz olmaz */
for(const[s,l]of[['isfahan',['bakir','hali']],['semerkant',['kagit']],['kasgar',['lazurit']]])for(const m of l)delete SEH[s].u[m];SEH.isfahan.i.bakir=1.3;SEH.semerkant.i.kagit=1.4;SEH.kasgar.i.kagit=1.5;SEH.kasgar.i.lazurit=1.35;SEH.bagdat.u.kagit=.62;
const YR9={/* kasabalar: her şehre bir tane */kirkkemer:[965,850],gecikme:[238,722],dolapbasi:[548,800],yelkapan:[1180,235],guguklu:[1490,625],kovanpinar:[720,290],
 /* hanlar */han1:[282,796],han12:[642,372],han15:[690,868],han7:[1460,412],han6:[985,590],
 /* köyler */golge:[165,650],borc:[285,455],yarim:[405,860],koy1:[535,425],ucbacak:[820,700],sirt:[1000,655],uyku:[1355,300],odunc:[1560,655],
 harabe:[310,560],vaha:[330,1110],harabe2:[1000,1060],oba2:[1250,195],uturbe:[600,215],tharabe:[170,870],
 /* ocaklar */t2:[850,540],o1:[390,360],c1:[1530,500],b1:[655,360],k2:[290,1050],l1:[1370,205],g1:[1590,240],e1:[255,310],e2:[1230,510],z1:[185,770],i1:[530,1050]},
YS={golge:['halep'],borc:['halep','tebriz'],islak:['bagdat'],yarim:['bagdat','halep'],keci:['tebriz'],koy1:['tebriz','halep'],ucbacak:['isfahan','bagdat'],derin:['isfahan'],sirt:['isfahan'],koy2:['semerkant','isfahan'],uyku:['semerkant'],sontarla:['semerkant','kasgar'],odunc:['kasgar'],coven:['kasgar'],golgelik:['isfahan'],dunku:['bagdat'],kozalak:['tebriz'],ikindi:['semerkant'],cirit:['kasgar'],yengec:['halep'],emanet:['bagdat','isfahan'],sobali:['tebriz','halep']};
/* yerine oturt: geçilir, düz, yoldan ve komşudan uzak en yakın nokta */
const dolu=[...HY.K.map(k=>[k.x,k.z,7.5]),...Object.values(HY.S).map(q=>[...q,10])],otur=(q,r)=>{const[X,Z]=HN2(...YR9[q.id]);let b=[X,Z],e=1e9;for(let R=0;R<24&&e>1e8;R+=1)for(let i=0;i<(R?16:1);i++){const x=X+cos(i*.3927)*R,z=Z+sin(i*.3927)*R,y=hr(x,z);if(!gecer(x,z)||abs(x)>DYX-7||abs(z)>DYZ-6||y<.2||y>2.5||HY.dY[Math.round(z+129.5)*420+Math.round(x+209.5)]<2.6||dolu.some(o=>Math.hypot(o[0]-x,o[1]-z)<o[2]+r))continue;const t=R+abs(y-.8)*2;if(t<e){e=t;b=[x,z]}}q.x=+b[0].toFixed(2);q.z=+b[1].toFixed(2);dolu.push([q.x,q.z,r])},ayik=(L,r)=>{const g={};for(let i=L.length-1;i>=0;i--){const q=L[i];if(!YR9[q.id]||g[q.id]&&0)L.splice(i,1)}for(const q of L.slice()){if(g[q.id]){L.splice(L.indexOf(q),1);continue}g[q.id]=1;otur(q,r)}};
for(const id in KASABA){if(!YR9[id])delete KASABA[id];else{KASABA[id].id=id;otur(KASABA[id],4)}}
for(let i=HANLAR.length-1;i>=0;i--){const h2=HANLAR[i];if(!YR9[h2[0]]){HANLAR.splice(i,1);continue}const q={id:h2[0]};otur(q,2.6);h2[2]=q.x;h2[3]=q.z}
ayik(YERL,2.6);for(const q of YERL)if(YS[q.id])q.s=YS[q.id];
for(let i=KOYU.length-1;i>=0;i--){const k=KOYU[i],y=YERL.find(q=>q.id===k.id&&q.ad===k.ad);if(!y)KOYU.splice(i,1);else Object.assign(k,{x:y.x,z:y.z,s:y.s})}
ayik(KAY,2)}
/* yol ağı: her parça iki şehir arası, k kuzey (dağ, kısa, eşkıyalı), g güney (çöl, uzun, sakin) */
function hyYol(a,b,yo){const u={[a]:0},on={},b2=new Set(Object.keys(HY.S));while(b2.size){let s=null;for(const k of b2)if(u[k]!=null&&(s===null||u[k]<u[s]))s=k;if(s===null||s===b)break;b2.delete(s);for(const y of HY.Y){const t=y.a===s?y.b:y.b===s?y.a:0;if(!t)continue;const w=u[s]+y.L*(yo==='g'&&y.t==='k'?3.2:1);if(u[t]==null||w<u[t]){u[t]=w;on[t]=[s,y]}}}
 const l=[];for(let k=b;k!==a;k=on[k][0])l.unshift(on[k]);let p=[],L=0,K=0;const U=[];for(const[s,y]of l){const q=y.a===s?y.p:y.p.slice().reverse();p=p.length?p.concat(q.slice(1)):q.slice();L+=y.L;if(y.t==='k')K+=y.L;U.push(y.a===s?y.b:y.a)}return{p,L,K,u:U.slice(0,-1)}}
const KLOZ={gecit:['Dağ geçidi','Yoldan geçen her kervan buradan geçer'],vaha:['Vaha','Çölde tek su burada'],su:['Su kıyısı','Toprağı en bereketli yer'],otlak:['Otlak','At ve deve burada yetişir'],maden:['Maden dağı','Demir ve değerli taş çıkar']};
/* krallıklar kalkınca eski kayıt: her şehir kendi başına, süren savaş ve ordular biter */
function hyKral(){if(!G||G.ulke?.halep==='halep')return;const I=G.izn;if(I)for(const s in KRE)if(I[KRE[s]])I[s]=JSON.parse(JSON.stringify(I[KRE[s]]));G.ulke={...ILKU};G.kr=Object.fromEntries(Object.keys(KR).map(s=>[s,{g:66}]));G.savas=null;G.bor=null;if(G.dh){G.dh.k=null;G.dh.d=null;G.dh.al={}}if(G.fr){G.fr.a=[];G.fr.g=[]}G.grup=(G.grup||[]).filter(g=>g.t!=='ordu');G.klc=[];for(const p of G.yr||[])if(p.k&&p.k!=='ben')p.k=sahip(p.x,p.z)}
/* eski haritadan kalan kayıt: köy Halep'in yanındaki yeni yerine taşınır, kalkan şehirler silinir */
function hyGoc(){if(G.hrt===3)return;const v=s=>!!SEH[s];for(const o of['ulke','se','sn','stk'])for(const s in G[o]||{})if(!v(s))delete G[o][s];G.gor=(G.gor||[]).filter(v);G.grup=[];G.iz=[];G.kb=[];G.yolb={};G.gez=null;G.gz=null;
 const K=G.kyn;if(K){if(!v(K.s))K.s='halep';for(const k of K.kv){for(const a of['yer','to','fr'])if(k[a]&&k[a]!=='ev'&&!v(k[a]))k[a]='isfahan';k.yo='k'}}
 G.yr=(G.yr||[]).filter(p=>p.id===K?.id);for(const p of G.yr){const[x,z]=kynYerAra(K.s);p.x=x;p.z=z;p.arz=arazi(x,z)}const p=G.yr[0],q=SEH[K?.s||'halep'];G.x=p?p.x:q.x;G.z=p?p.z:q.z+4;if(G.sehir&&!v(G.sehir))G.sehir=null;H.yol=H.hedef=null;try{localStorage.removeItem(KEY+'-iz')}catch(e){}}
