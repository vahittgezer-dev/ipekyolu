/* Zanaat: demir. Rengine bakıp döv, su ver, menevişle */
const DTAV=['kara','koyu kırmızı','vişne','turuncu','sarı','beyaz'],dmAdR=T=>DTAV[T<.3?0:T<.44?1:T<.57?2:T<.75?3:T<.92?4:5];
const dmRmp=(R,t)=>{t=kl(t);for(let i=1;i<R.length;i++)if(t<=R[i][0]){const a=R[i-1],b=R[i];return zRen(a[1],b[1],(t-a[0])/(b[0]-a[0]))}return R.at(-1)[1]};
const DRNK=[[0,0x2a1412],[.3,0x4a1410],[.44,0x9a1f12],[.57,0xd8380f],[.68,0xff6a18],[.8,0xffa02e],[.92,0xffd870],[1,0xfff6dc]],DMNV=[[0,0xb8bec4],[.12,0xc9c4a8],[.24,0xe8cf7a],[.4,0xc07a34],[.54,0x8a3f62],[.68,0x6a3fae],[.84,0x2f62c4],[1,0x7f8c94]];
const dmCss=(R)=>`linear-gradient(90deg,${R.map(q=>renkH(q[1])+' '+q[0]*100+'%').join(',')})`;
const DTUR={hancer:{ad:'hançer',n:8,L:.82,W:.12,tb:24,saat:2,mn:.24,mr:'saman sarısı',f:14,sf:60},kilic:{ad:'kılıç',n:12,L:1.42,W:.125,tb:46,saat:3,mn:.68,mr:'mor',f:22,sf:90}};
const KBZ=[['Ceviz kabza','sade, elde iyi durur',4,1,0x6b4428],['Kemik kabza','ağırbaşlı',12,1.14,0xeadfc4],['Gümüş telli kabza','saray gözü bunu görür',30,1.24,0x3a2a4a]];
const dmSey=()=>kl((G.zan?.dn||0)/14),dmGen=()=>.075+dmSey()*.03+(ZN?.ilk?.055:0);
/* ağız: x boyunca, 0 kabza tarafı. p dövülme, T ısı */
let dmAgiz=()=>0;/* gövdesi maden.js'te */
function dmKabza(m,k){const K=KBZ[k||0],g=k===2?0xdfe6ea:k===1?0xb08a4a:0x5a6066;ek('kutu',nd(m,-.02,-.03,0),.05,.09,.34,g,7);for(const q of[-1,1])ek('kure',nd(m,-.02,.015,q*.17),.075,.075,.075,g,7);ek('sil',nd(m,-.03,.015,0,0,0,1.57),.075,.27,.085,K[4],k===1?15:5);if(k===2)for(let i=0;i<6;i++)ek('sil',nd(m,-.07-i*.038,.015,0,0,0,1.57),.082,.01,.092,0xdfe6ea,7);ek('kure',nd(m,-.31,.0,.03),.12,.1,.13,g,7)}
/* çarşıda, elde, resimde */
function dmMal(m,M){ek('kap',nd(m,0,-.02,0),1.02,.2,.62,0x7a1f3a,12);const s=M.z==='kilic'?.66:.86,n=nd(m,M.z==='kilic'?-.36:-.24,.3,.1,.62,.12,.1,s);dmAgiz(n,{t:M.z,c:M.c,des:M.des,sk:M.sk,N:12});dmKabza(n,M.kb)}
/* ---------- oda ---------- */
function demirKur(ad,gece){CRP=[];BZ=I;const T=koyu(TASR[ad],.62),A=0x5a3a22,TS=0x6a5a50;odaKabuk(-4,6.4,-2.8,4.6,3.9,T);
 // örs
 k2('sil',0,0,0,1.0,.5,1.0,A,5);k2('sil',0,.4,0,1.03,.05,1.03,0x2a2c30,7);k2('sil',0,.12,0,.99,.07,.99,0x2a2c30,7);for(let i=0;i<4;i++){const a=i*PI/2+PI/4;ek('sil',nd(I,cos(a)*.4,.5,sin(a)*.34),.05,.03,.05,0x2a2c30,7)}orsCiz(I);
 // ocak, davlumbaz, körük
 k2('kutu',3.2,0,-1.35,2.3,.82,1.7,TS,1);for(const q of[-1,1])k2('kutu',3.2+q*1.06,.8,-1.35,.2,.2,1.7,TS,1);k2('kutu',3.2,.8,-2.1,2.3,.75,.22,TS,1);k2('kon',3.2,2.35,-1.6,2.7,1.75,2,TS,1);for(const q of[-1,1])k2('kutu',3.2+q*1.05,.8,-2.1,.18,1.6,.18,TS,1);
 for(let i=0;i<26;i++)ek('kap',nd(I,2.35+h(i+3)*1.7,.8,-1.95+h(i+40)*1.15,h(i)*3,h(i+9)*3),.24,.16,.2,i%3?0x241a18:0x3a2620,11);
 // su yalağı ve yağ küpü
 for(const q of[-1,1]){k2('kutu',3.3,0,1.65+q*.365,2,.3,.075,A,5);k2('kutu',3.3,.31,1.65+q*.365,2,.33,.07,0x6b4629,5);k2('kutu',3.3+q*.965,0,1.65,.07,.6,.7,A,5);for(const w of[-.7,.7]){k2('kutu',3.3+w,.02,1.65+q*.41,.09,.6,.022,0x2a2c30,7);ek('kure',nd(I,3.3+w,.5,1.65+q*.425),.045,.045,.03,0x4a4e54,7)}}k2('kutu',3.3,.02,1.65,1.9,.42,.68,0x1f4a5a,10);k2('kap',4.9,0,1.5,.8,.9,.8,0x8a5230,15);
 // duvar: takım, nallar, bitmiş ağızlar
 k2('kutu',-1.9,2.15,-2.66,3.4,.1,.08,A,5);for(let i=0;i<7;i++){const n=nd(I,-3.4+i*.5,2.1,-2.55,0,0,-1.57);if(i<4){dmAgiz(nd(n,0,0,0,1.57),{t:i&1?'hancer':'kilic',N:9})}else cekicCiz(nd(I,-3.4+i*.5,1.62,-2.5,-PI/2,0,0),1.15)}
 for(let i=0;i<4;i++)for(let k=0;k<7;k++){const a=.6+k*.31;ek('kutu',nd(I,1.1+(i&1)*.42+sin(a*2+PI*.36)*.12,2.75-(i>>1)*.42+cos(a*2+PI*.36)*.14,-2.62),.05,.05,.05,0x8a9096,7)}
 for(let i=0;i<14;i++)ek('sil',nd(I,-3.5+(i%5)*.2,.1+Math.floor(i/5)*.17,-1.6,1.57),.16,1.1,.16,i&1?0x8a5a34:0x6b4527,5);k2('kutu',-3.2,0,1.6,1,.7,1.5,A,5);for(let i=0;i<5;i++)ek('kutu',nd(I,-3.3+(i&1)*.25,.7+(i>3?.12:0),1.15+i*.2,0,i*.3),.5,.12,.16,i%2?0x59616a:0x7a5a4a,7);
 ek('kem',nd(I,-.6,1.5,-2.76),.8,1.1,.1,SV);ek('kem',nd(I,-.6,1.55,-2.7),.62,.9,.1,0xe8b070,6)}
/* ---------- oyun ---------- */
const dmYaz=t=>{const e=$('zs');if(e)e.textContent=t};
/* ---------- sahne ---------- */
function demCiz(dt){const Z=KAM.Z,c=IC,z=ZN?.dmr?ZN:null,U=DUS3[G.sehir],sk=Z<konusT;if(z)dmAdim(dt);const ph=z?.ph,oc=ph==='isit'||ph==='ssi',ko=oc?(ph==='ssi'?.6:TUT?1:.45):.3;c.ko=lp(c.ko??.3,ko,Math.min(1,dt*3));
 pl(-.4,3,1.9,.95);pl(3.2,1.5,-.7,.7+c.ko*1.5+sin(Z*9)*.08);pl(3.6,2.7,2.2,.6);
 for(let i=0;i<15;i++){const g=.35+c.ko*.55+sin(Z*3+i*1.9)*.12;ek('kap',nd(I,2.5+h(i+60)*1.4,.86,-1.85+h(i+80)*.95,h(i)*3,i),.22,.14,.18,dmRmp(DRNK,g),6)}if(Math.random()<c.ko*.7)alev(3.2+rr(-.6,.6),.98,-1.45+rr(-.3,.3),.3+c.ko*.55);if(c.ko>.8&&Math.random()<.3)pt(3.2+rr(-.5,.5),1.1,-1.3,rr(-.4,.4),rr(1,2.2),rr(-.2,.4),.8,.03,0xffc060,1,0,0,1);
 // körük
 {const s=oc&&TUT?.5+.5*sin(Z*7):.5,n=nd(I,4.75,.75,-1.3,0,-1.57);ek('kutu',nd(n,0,0,0),.8,.07,1,0x6b4527,5);ek('kap',nd(n,0,.05,0),.72,.28+s*.3,.9,0x4a2a1e,12);ek('kutu',nd(n,0,.3+s*.3,0,.1),.8,.07,1,0x7a5030,5);c.kr=1.12+s*.3}
 const o=z||c.top;let ben=null;
 if(o){const D=DTUR[o.t],p=o.i!=null?o.i/D.n:1,pg=c.pg=c.pg==null||!z||abs(c.pg-p)>.4?p:lp(c.pg,p,Math.min(1,dt*7)),L=lp(.42,D.L,pg),a={t:o.t,p:pg,l:o.l,des:(o.des||0)>.4,c:o.c,sk:o.sk,can:1};let m;
  if(oc){m=nd(I,3.3-L*.5,.985,-1.02+sin(Z*2)*.008,0,.04);a.T=z.T;const y=m,uc=nd(y,.03,.03,0),el=[2.06,1.12,-.86];if(z.T>.3)pl(3.3,1.3,-1,z.T*.7);masaCiz(el,[uc[9],uc[10],uc[11]],[0,0,1],.004);const k=TUT&&ph==='isit';ben={x:1.68,z:-1,ry:1.5,hd2:null,hd:el,kol2:-.3,dir2:-.5,eg:.12};dmUsta(4.75,-2.12,0,{hd:[4.98,c.kr,-1.55],hd2:[4.52,c.kr,-1.55],eg:.2+(k?.18*sin(Z*7):0),bas:.25})}
  else if(ph==='sda'){z.dy=lp(z.dy??1,z.bitti?1:0,Math.min(1,dt*9));const y=.5+z.dy*.72;m=nd(I,3.3-L/2,y,1.65);a.T=z.T;const el=[3.3-L/2+.18,y+.24+(1-z.dy)*.2,1.12];masaCiz(el,[3.33-L/2,y+.02,1.65],[1,0,0],.004);ben={x:3.12,z:.78,ry:0,hd2:el,kol:-.35,dir:-.7,eg:.16+(1-z.dy)*.14,bas:.3};if(!z.bitti&&z.d<2.1)for(let i=0;i<2;i++)if(Math.random()<.75)pt(3.3+rr(-.6,.6),.72,1.65+rr(-.2,.2),rr(-.2,.2),rr(.7,1.5),rr(-.2,.2),rr(.8,1.5),.32,0xeef2f2,.42*(1-z.d/2.6),0,.7);dmUsta(5.3,.2,-.5)}
  else{m=nd(I,-L/2,.944,.02);if(ph==='dov')a.T=z.T;if(ph==='men')a.men=z.p;const ux=-L/2+.03,el=[ux+.16,1.1,-.5];
   if(z){masaCiz(el,[ux,.965,.02],[1,0,0],.004);ben={x:-.12,z:-.8,ry:0,hd2:el,kol:-.35,dir:-.8,eg:.14,bas:.32}}else ben={x:-.1,z:-.85,ry:0,kol:-.45,dir:-1.5,kol2:-.45,dir2:-1.5,bas:.34};
   if(ph==='dov'){const kv=agzKv(o.t,pg,z.hx),x=z.vur<.3&&z.vx!=null&&!(z.in>0)?lp(z.vx,(z.hx-.5)*L,ys(.12,.3,z.vur)):(z.hx-.5)*L,H=lp(.12,.03,pg);
     /* k: 0 demirin üstünde, 1 omuz üstünde */const v=z.vur,k=z.in>0?Math.pow(z.in/.1,.6):v<.05?0:v<.09?.06:ys(.09,.42,v),th=-k*1.75,S=1.3,hx=x*(1-k*.45)+k*.34,h2=[hx,.944+H+.135*S+k*.34+(k>.95?sin(Z*3)*.008:0),.02+kv-.42*S+k*.22],hm=nd(nd(I,...h2,th,0,-k*.32),0,-.135*S,.42*S);cekicCiz(hm,S);
     ben={x:-.16+x*.38,z:-.88,ry:.12,hd:h2,dy:[.9,-.5,-.35],hd2:el,eg:.1+(1-k)*.14,bas:.3};pl(x*.3,1.35,.25,z.T*.55+(v<.1?1.1:0));
     const tx=(z.hd-.5)*L,tw=dmGen()*L,yz=.02+agzKv(o.t,pg,z.hd),b=.5+.5*sin(Z*7);ek('kutu',nd(I,tx,.9425,yz+.135),tw*2,.006,.03,0x39f08c,6);for(const q of[-1,1])ek('kutu',nd(I,tx+q*tw,.9425,yz+.03),.014,.006,.24,0x39f08c,6);const ok=nd(I,tx,1.13+b*.03,yz+.1);ek('siv',nd(ok,0,.04,0,PI),.05,.07,.05,0x39f08c,6)}
   dmUsta(-1.75,-1.35,.7)}
  dmAgiz(m,a);if(o.kb!=null)dmKabza(m,o.kb)}
 if(ben){const{x,z:zz,ry,...r}=ben;oyuncu(x,0,zz,ry,{w:0,f:0,basy:sin(Z*.6)*.05,...r})}
 if(!o){const v=(Z*1.05)%1,ok=c.gor==='ana'&&!usD('demir'),h2=v<.55?ys(0,.55,v):1-ys(.55,.66,v);if(!ok)dmUsta(-1.75,-.55,.62);else{const S=1.3,k=h2,H=[.12,1.12+k*.42,-.5+k*.1];if(v>.65&&v<.7&&Math.random()<.7)for(let i=0;i<5;i++)pt(0,1,0,rr(-1.8,1.8),rr(.5,2),rr(-1,1.6),.4,.022,0xffc060,1,6,0,1);dmAgiz(nd(I,-.5,.944,.02),{t:'kilic',T:.68,p:.75});cekicCiz(nd(nd(I,...H,-k*1.7),0,-.135*S,.42*S),S);const el=[-.32,1.1,-.46];masaCiz(el,[-.47,.965,.02],[1,0,0],.004);koylu(-.1,0,-.84,sk?.1:.05,U.kad?4:1,{s:1.18,kad:!!U.kad,...U.g,konus:sk,hd:H,hd2:el,eg:.1+(1-k)*.12,bas:sk?0:.28})}}}
/* usta: iş yaparken yanında durur, konuşunca elini sallar */
function dmUsta(x,z,ry,e={}){const Z=KAM.Z,U=DUS3[G.sehir],sk=Z<konusT;koylu(x,0,z,ry,U.kad?4:1,{s:1.15,kad:!!U.kad,...U.g,konus:sk,...(e.hd?{}:{kol:sk?-.8+sin(Z*2.2)*.3:-.5,dir:-1.1+(sk?sin(Z*2.9)*.4:0),kol2:-.55,dir2:-1.25,basy:sin(Z*.5)*.2,bas:.2}),...e})}
/* ---------- akış ---------- */
const dmMlz=()=>zVar().filter(m=>MAL[m].z==='kilic'||MAL[m].z==='hancer');
async function demirci(){const U=DUS3[G.sehir];await icGir('demir','Demirhane');G.zan??={n:0,h:0,t:{},top:0};let soz=G.zan.di?yeni('dmac',DML.ac):DML.ilk;G.zan.di=1;if(!await usGiris('demir',U,soz)){ZN=null;await icCik();kaydet();return}soz=yeni('dmac',DML.ac);if((G.zan.dn||0)>=2&&Math.random()<.2)await kilicci();
 for(;;){IC.gor='ana';const v=dmMlz(),c=await kart(U.ad,soz,[usDug('demir','Demir döv','ocak yanıyor'),['Bir sır ver','günde bir tane','alt',G.zan.dg===G.gun],['Askerini kuşat',v.length?'dövdüğünü birine ver':'verecek bir şeyin yok','alt',!v.length||!G.as.length],['Ustayla aran',USA[usD('demir')],'alt'],['Kalk','','alt']],[],'ikl');if(c===4)break;if(c===3){await usAra('demir',U);soz=yeni('dmac',DML.ac);if(G.saat>=19.5)break;continue}
  if(c===1){G.zan.dg=G.gun;soz=yeni('dms',DMS);continue}if(c===2){soz=await kusat()||yeni('dmac',DML.ac);continue}
  soz=await demirYap(U)||yeni('dmac',DML.ac);if(G.saat>=19.5){await kart(U.ad,'“Ocak uyuyacak. Uykusuz ocak ters yanar. Yarın gel.”',[['Eline sağlık']]);break}}
 ZN=null;await icCik();kaydet()}
async function kusat(){const v=dmMlz(),c=await kart('Hangisini?','',[['Vazgeç','','alt']],v.map(m=>[`${kutucuk(m)}<div><b>${MAL[m].ad}</b><small>+${Math.round(MAL[m].q*(MAL[m].z==='kilic'?.3:.17))} can, daha sert vurur</small></div>`,'Seç']));if(c<100)return;const m=v[c-100],d=await kart('Kime?','Askerler sıraya girdi. Hepsi başka yere bakıyormuş gibi yapıyor.',[['Vazgeç','','alt']],G.as.map(a=>[`<div><b>${a.ad}</b><small>${ASKT[a.t].ad}, ${a.sil?a.sil.ad:'eski kılıcı var'}</small></div>`,'Ver']));if(d<100)return;const a=G.as[d-100],k=MAL[m].z==='kilic'?1:.55;a.sil={ad:MAL[m].ad,c:Math.round(MAL[m].q*.3*k),g:+(MAL[m].q*.07*k).toFixed(1)};a.can=Math.min(amax(a),a.can+a.sil.c);if(--G.mal[m].n<=0)delete G.mal[m];ses('celik');san('soz',1);kaydet();return`${a.ad} kılıcı iki eliyle aldı. Teşekkür etmeyi unuttu, sonra hatırlayıp iki kere etti.`}
const dmBilgi=async(k,b,t)=>{if(G.zan[k])return;G.zan[k]=1;await kart(b,t,[['Devam et']])};
function dmEkle(o){const z={id:'z'+(G.zs=(G.zs||0)+1),e:'Z',t:o.t,h:'bakir',sap:1,g:G.gun,...o};(G.zk??=[]).push(z);if(G.zk.length>70)G.zk=G.zk.filter(x=>zSak(x.id)).concat(G.zk.filter(x=>!zSak(x.id)).slice(-20));zTanit(z);malEkle(z.id,1,o.mal);return z}
async function demirBit(U,o){usIsle('demir',o.d.q);await usYuk('demir',U);let q=hzU((o.d.q*.5+o.sq*.28+o.mq*.22)*kpC(o.kp?.ra),o.hz),nad='',c=o.su?0x8f9cab:0xb9c3ca,soz=o.cit?'Yüzünde saç teli kadar bir çatlak var. ':'',bl='';if(o.kir)q*=.85;const kz=o.d.kaza;
 if(kz){if(Math.random()<.34){nad=kz.ad;c=kz.c;bl=kz.s;soz='Usta kılıcı bıraktı, dışarı çıktı, bir nefes aldı, geri geldi. Hâlâ oradaydı. '}else{q-=16;soz=kz.b+' '}}if(!nad&&Math.random()<.025){const s=yeni('dsn',DSN);nad=s[0];c=s[1];soz=s[2]+' ';bl='Sebebi yok, denk geldi'}
 q=Math.round(kl(q,3,nad?100:99));if(nad)q=Math.max(q,60);const des=o.su&&o.d.des>.4?1:0,f=Math.max(4,Math.round(o.D.tb*(.3+Math.pow(q/100,2.1)*2)*KBZ[o.kb][3]*(nad?3.1:1)*(o.su?des?2.1:1.3:o.hz?.t==='d'?1.7:1)));let isim='';IC.top={t:o.t,l:[],sk:o.d.sk,des,c,kb:o.kb};IC.gor='ors';
 if(nad){for(let i=0;i<40;i++)pt(rr(-.8,.8),rr(1,1.3),rr(-.2,.3),rr(-.3,.3),rr(.4,1.4),rr(-.3,.3),rr(1,2),.07,0xffe9a0,1,.3,0,1);san('nam',2)}
 const ad=nad?`“${nad}” ${o.D.ad}`:`%${q} ${o.su?des?'su çeliği ':'solgun çelik ':o.hz?.t==='d'?'çelik ':''}${o.D.ad}`,z=dmEkle({t:o.t,ad,f,c,q,nad,kb:o.kb,des,is:nad,mal:o.mal,sk:o.d.sk,kn:o.d.kn,...(o.kp?{kl:'demir'+o.kp.k,mk:o.kp.g}:{})});G.zan.dn=(G.zan.dn||0)+1;G.zan.top=Math.max(G.zan.top||0,q);if(nad&&!G.zan.t[nad])G.zan.t[nad]={c,s:bl};xpKat(nad?80:12+q*.3);
 const kc9=await es8Sahne({hz:o.hz,z:'demir',M:{z:o.t,c,des,kb:o.kb,sk:o.d.sk},q,nad,ad:buyuk(o.D.ad),mal:z.id,al:'Zanaatkâr',soz,kn:o.d.kn,kus:1,kl:o.kp&&{k:o.kp.k,ra:o.kp.ra}});
 if(!nad&&q>=85){const l=DMAD.filter(a=>!(G.zan.ka||[]).includes(a)).sort(()=>Math.random()-.5).slice(0,3),k=await kart('Buna bir ad ver','',[...l.map((a,i)=>[`“${a}”`,'',i?'alt':'nar']),['Adsız kalsın','','alt']],[],'ikl');if(l[k]){isim=l[k];(G.zan.ka??=[]).push(isim);z.is=isim;z.ad=`“${isim}”, %${q} ${o.D.ad}`;zTanit(z)}};if(kc9===0){if(--G.mal[z.id].n<=0)delete G.mal[z.id];kzKusan({id:z.id,z:o.t,c,des,kb:o.kb,sk:o.d.sk},buyuk(z.ad),q,nad);ses('zafer');pop(`Belinde: ${kc(z.ad)}`,'#ffd35a')}kaydet();return q>=80||nad?yeni('dmi',DML.iyi):q>=50?yeni('dmo',DML.orta):yeni('dmk',DML.kot)}
/* kapıdaki kılıç: doğru da olabilir, yalan da */
async function kilicci(){const g=Math.random()<.42?1:0;let l=yeni('kll',DKLL),T=[0,1];for(;;){const c=await kart('Kapıda biri',l,[['Al','90 altın','nar',G.altin<90],...T.map(i=>[['Tıklat','sesini dinle','alt'],['Esnet','dizine daya','alt']][i]),['Yoluna git','','alt']],[],'ikl');if(c===0){kazan(-90);const q=g?ri(88,96):ri(14,30);IC.top={t:'kilic',l:g?[]:[{x:.3,e:.7,y:1},{x:.6,e:.6,y:-1}],des:g,c:g?0x8f9cab:0x9a948a,kb:g?2:0};IC.gor='ors';const z=dmEkle({t:'kilic',ad:g?`“Nehrin geri verdiği”, %${q} kılıç`:`%${q} oyuncak kılıç`,f:Math.round(46*(.3+Math.pow(q/100,2.1)*2)*(g?2.1:.8)),c:IC.top.c,q,nad:'',kb:IC.top.kb,des:g,is:g?'Nehrin geri verdiği':'',mal:90});ses(g?'zafer':'kotu');await kart(MAL[z.id].ad,g?DKLG:DKLY,[[g?'Heybeye koy':'Olur böyle']]);return}if(c>T.length)return;const i=T[c-1];l=DKLT[Math.random()<.82?g:1-g][i];T=T.filter(x=>x!==i)}}
/* hükümdara kılıç */
const dmSaray=()=>dmMlz().filter(m=>MAL[m].q>=60);
async function kilicSun(k){const l=dmSaray(),pr=m=>Math.round(fair(G.sehir,m)*1.65);const c=await kart('Kılıcını göster','Kapıdaki muhafızlar kılıcı görünce gerildi, sonra sapından tuttuğunu görünce gevşedi.',[['Vazgeç','','alt']],l.map(m=>[`${kutucuk(m)}<div><b>${MAL[m].ad}</b><small>çarşıda ${Math.round(fair(G.sehir,m))} altın</small></div>`,MAL[m].q>=80||zKay(m)?.nad?pr(m)+' altın':'Göster']));if(c<100)return;const m=l[c-100],z=zKay(m);if(!(z.q>=80||z.nad)){await kart(KR[k].kat,KRRE[0],[['Anladım']]);return}const a=pr(m);await ver([{v:1,t:'mal',m,n:1,son:'kaldir'},{v:0,t:'kese',p:a}],{kim:KTP,k:'klcs'});if(--G.mal[m].n<=0)delete G.mal[m];kazan(a);paraUc();ses('celik');san('nam',z.nad?9:5);san('soz',3);(G.ksn??={})[k]=G.gun;(G.klc??=[]).push({k,ad:z.is||z.ad.replace(/^%\d+ /,''),g:G.gun});xpKat(40);await kart(KR[k].reis,KRLL[k][0],[['Eyvallah']]);kaydet()}
function klcHaber(){const q=(G.klc||[]).find(q=>G.gun-q.g>=3);if(!q)return;G.klc=G.klc.filter(x=>x!==q);haber(yeni('dklh',DKLH).replace(/%k/g,KR[q.k].ad).replace(/%a/g,q.ad),'#ffd35a');san('nam',3)}
/* demirhanenin dışarıdaki ustası */
const DMRY=[-75.1,.1];
function dmDis(){const Z=KAM.Z;if(geceMi()||Math.hypot(P.x+77,P.z-1.6)>40)return;const U=DUS3[G.sehir],v=(Z*1.1)%1,h2=v<.55?ys(0,.55,v):1-ys(.55,.68,v);koylu(-77.35,0,.75,1.45,U.kad?4:1,{kad:!!U.kad,...U.g,kol:-1-h2*1.4,dir:-.5-h2*.5,kol2:-.8,dir2:-1,bas:.2});if(v>.66&&v<.7&&Math.random()<.6)for(let i=0;i<3;i++)pt(-76.4,1,1,rr(-1.4,1.4),rr(.5,1.8),rr(-1.4,1.4),.4,.04,0xffc060,1,6,0,1);if(Math.random()<.12)alev(-78.4,1.1,2.8,.5);ek('kutu',nd(I,-76.4,.93,1,0,.2),.5,.05,.08,0xff6a22,6)}
