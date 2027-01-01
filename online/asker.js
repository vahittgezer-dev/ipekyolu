/* Kendi askerlerin (3012K). Savaşa yalnız köyde yetiştirdiğin askerler çıkar; hızlı savaş eskisi gibi hazır takımla.
   G.ord={no,l:[{no,ad,t,n:savaş sayısı,hp:toplam can (kaç savaş canı kaldı, ASHC'den başlar, 0 ölüm; ys/yi eski yara kaydı),kal:köyde kalsın,kl:kendi kılıcı}],
     ts:{tür:{t,n,bit,y:yedek mi}} yetişenler, her türden bir grup (3014J; eski kayıtta tek grup tl),od:ulufenin ödendiği an,sv:kışlanın büyüklüğü 1-3}. Süreler gerçek saattir (Date.now) */
Object.defineProperty(window,'ASDN',{get:()=>atlV()});/* deneme düğmeleri yalnız atlV adında açılır */const 
 ASY={yaya:{f:30,e:3,s:2},miz:{f:32,e:3,s:2},okcu:{f:36,e:3,s:3},atli:{f:56,e:4,s:4}},/* bir asker için altın, ekmek; beşi için saat */
 ASYT=[2,5,10,25,50],ASBY=[null,null,[3000,60,60],[8000,120,140]],ASAI=4,
 ASLK=['Kara','Sarı','Uzun','Koca','Deli','Küçük','Çakır','Yağız'],asSa=36e5,asGn=864e5;
KKG.splice(4,0,['ordu','Ordu']);
KKY.talim8=['Talim yeri',60,4,15,0,'ordu','Burada asker yetişir'];KKY.kisla8=['Kışla',120,4.4,30,20,'ordu','Askerlerin yatar, büyüdükçe yer açılır'];
for(const t of['talim8','kisla8']){const[ad,f,r,od,ts,,n]=KKY[t];PAR[t]={ad,f,r,od,ts,n,ck:0,ky:1}}KYKPS.add('talim8');
{const{yap,cati,temel,pencere,kapi,T,T2,O,K,DM}=YAPY,AL9=0xd9a53c,KZ=0xa8232f;
 /* saman adam, ok hedefi, silah askısı */
 const adam=(p,x,z,r)=>{p('kon',x,-.1,z,0,0,0,.17,1.5,.17,K,5,1);p('kutu',x,1.12,z,0,r,0,1.5,.11,.11,K,5,1);p('kure',x,.98,z,0,r,0,.62,.95,.5,0xdcb45c,12,1);p('kure',x,1.68,z,0,r,0,.42,.44,.42,0xe3c06e,12,1);p('sil',x,.95,z,0,r,0,.63,.09,.51,KZ,12,3);p('kon',x,1.83,z,0,0,0,.36,.3,.36,DM,7,3)},
  hedef8=(p,x,z)=>{for(const s of[-1,1])p('kutu',x+s*.45,-.1,z-.2,-.18,0,-s*.12,.1,1.9,.1,K,5,1);[[1.3,0xe9dcc0],[1,KZ],[.68,0xf4ead6],[.34,AL9]].forEach(([d,c],i)=>p('sil',x,1.05,z+.02+i*.035,1.45,0,0,d,.1,d,c,12,i?3:1))},
  aski=(p,x,z,r)=>{const c=Math.cos(r),s=Math.sin(r);for(const e of[-1,1])p('kutu',x+c*e*.95,-.1,z-s*e*.95,0,r,0,.13,1.35,.13,K,5,1);p('kutu',x,1.05,z,0,r,0,2.1,.1,.12,O[1],5,1);for(let i=0;i<5;i++){const e=(i-2)*.38;p('kon',x+c*e,0,z-s*e,.1,r,0,.07,i&1?1.9:1.5,.07,O[i%3],5,3);if(i&1)p('kon',x+c*e,1.85,z-s*e+.17,.1,r,0,.13,.34,.08,0xc6d0d6,7,3)}},
  flama=(p,x,z,b=4.4)=>{p('kon',x,-.1,z,0,0,0,.14,b,.14,K,5,1);p('kure',x,b,z,0,0,0,.24,.26,.24,AL9,7,2);p('kutu',x+.52,b-1.35,z,0,0,0,.9,1.15,.05,KZ,12,1);p('kutu',x+.52,b-.98,z+.03,0,0,.785,.34,.34,.03,AL9,12,3)};
 YPP.talim8=yap(p=>{p('sil',0,-.16,0,0,0,0,7.4,.2,7.4,0xd9bd88,11,0);for(let i=0;i<22;i++){const a=i*.2856;if(Math.abs(Math.sin(a/2-.785))<.26)continue;p('kon',Math.cos(a)*3.7,-.1,Math.sin(a)*3.7,0,0,0,.2,1.05,.2,K,5,1);p('kutu',Math.cos(a+.14)*3.66,.72,Math.sin(a+.14)*3.66,0,-a-.14+1.5708,0,1.1,.09,.09,O[i%3],5,1)}
  adam(p,-1.7,-1.2,.3);adam(p,0,-1.9,0);adam(p,1.75,-1.1,-.35);hedef8(p,-2.55,1);hedef8(p,2.6,1.05);aski(p,0,-3,0);flama(p,-3.1,-2.1)});
 YPP.kisla8=yap(p=>{temel(p,0,0,7.6,4.8,.45);p('kutu',0,.45,0,0,0,0,7.3,2.7,4.5,T2,8,1);for(let i=0;i<9;i++)p('kutu',-3.6+i*.9,.45,2.27,0,0,0,.13,2.7,.1,K,5,2);p('kutu',0,3.05,0,0,0,0,7.6,.2,4.8,K,5,1);cati(p,0,0,3.2,5.6,8.3,1.7,'x');
  kapi(p,0,.45,2.3,0x7a2a2a,1.6,2.35);for(const x of[-2.7,2.7])pencere(p,x,1.7,2.28,0,0x7a2a2a);p('sil',0,3.5,2.5,1.5708,0,0,1.05,.12,1.05,KZ,12,1);p('kure',0,3.56,2.62,0,0,0,.34,.34,.2,AL9,7,3);for(const s of[-1,1])p('kutu',s*.02,3.15,2.45,0,0,s*.8,.1,1.5,.05,0xc6d0d6,7,3);flama(p,-4.15,2.5,4.9);flama(p,3.2,2.9,4.9);aski(p,4.1,.2,1.5708)})}
/* ---------- defter ---------- */
const asAn=()=>Date.now(),asVar=t=>!!G.kyn&&kynP().parca.some(q=>q.t===t&&!q.yan&&!(q.hal>1)&&q.yp==null);
function asG(){const o=G.ord??={no:1,l:[],od:asAn(),sv:1};if(!o.ts)o.ts={};if(o.tl){o.ts[o.tl.t]=o.tl;o.tl=null}if(!o.h9){o.h9=1;const q=G.kyn&&asListe();if(q&&(q.ev.length||q.dis.length))setTimeout(asEs,0);else{asKat('yaya',1);o.l[0].kl=1}}/* saat geri alınmışsa bekleyiş uzamasın */if(o.od>asAn())o.od=asAn();return o}
function asKat(t,n){const o=G.ord,v=new Set(o.l.map(a=>a.ad));for(let i=0;i<n;i++){let ad=sec(ISIM.filter(a=>!v.has(a)));if(!ad)for(let j=0;j<60&&(!ad||v.has(ad));j++)ad=sec(ASLK)+' '+sec(ISIM);v.add(ad);o.l.push({no:o.no++,ad,t,n:0,ys:0})}if(t==='okcu'&&typeof meyAcBak==='function')meyAcBak()}
/* Toplam can (3014E, kullanıcının kuralı): savaşa hep tam canla girilir, savaşta kaybettiği kadarı toplamdan düşer, toplam bitince ölür.
   a.hp savaş canı cinsinden: 5.5 = her savaşta düşse beş altı savaş. Ekranda sayı olarak yazılır */
const ASHC=5.5,asCn=t=>Math.round(MEYT[t].can*MEYCN*10),asHp=a=>a.hp=Math.min(ASHC,a.hp??ASHC*(1-(a.ys||0)/3)),asSy=n=>Math.max(0,Math.round(n)).toLocaleString('tr-TR'),asHpY=a=>`${asSy(asHp(a)*asCn(a.t))} / ${asSy(ASHC*asCn(a.t))}`,asZyf=a=>asHp(a)<ASHC*.25;
/* v: savaşta kaybettiği can payı (1 = hepsi). 1 dönerse öldü */
function asVur9(a,v){a.hp=asHp(a)-kl(v,0,1);if(a.hp>.004)return 0;G.ord.l=G.ord.l.filter(q=>q!==a);return 1}
/* toplam can çubuğu */
const asBar=a=>{const v=asHp(a)/ASHC;return`<i class="asbr"><i style="width:${Math.max(3,v*100).toFixed(0)}%;background:${v<.25?'#c23a30':v<.5?'#d9962e':'#4f9a4a'}"></i></i>`},
 asAile=()=>Math.max(1,G.kyn?.al.length||0)*ASAI,asYatak=()=>asVar('kisla8')?ASYT[1+(asG().sv||1)]:asVar('talim8')?ASYT[1]:ASYT[0],
 asLim=()=>Math.min(asAile(),asYatak()),/* talimdekiler */asTaL=()=>Object.values(asG().ts),asTa=t=>asG().ts[t],asTaT=B=>{const m=B.length>2?`${B.reduce((a,q)=>a+q.n,0)} asker`:B.map(asTaY).join(', ');return m[0].toLocaleUpperCase('tr')+m.slice(1)},asTaY=q=>`${q.n===1?'bir':q.n} ${q.y?'yedek ':''}${SLT[q.t].toLocaleLowerCase('tr')}`,
 asTop=()=>asG().l.length+asTaL().reduce((a,q)=>a+(q.y?0:q.n),0),
 asSur=ms=>{const d=Math.max(1,Math.ceil(ms/6e4)),s=Math.floor(d/60),k=d%60;return s?`${s} saat${k?` ${k} dakika`:''}`:`${k} dakika`},
 /* günlük: herkese 1 altın, atlıya 2. Uzun ayrılıkta en çok üç gün birikir */asBorc=()=>{const o=asG(),g=Math.min(3,Math.floor((asAn()-o.od)/asGn));return g*o.l.reduce((a,q)=>a+(q.yl===1?0:q.t==='atli'?2:1),0)},
 /* savaşa çıkabilecekler: canı çok kalanlar önde. Atlı kadar hayvan yoksa fazlası köyde kalır */
 asHzr=()=>{if(asBorc())return[];let b=ahSec().length;return asG().l.filter(a=>!a.yl&&!a.kal).sort((a,b)=>asHp(b)-asHp(a)||b.n-a.n).filter(a=>a.t!=='atli'||b-->0)},
 asKac=n=>n<4?1:n<10?2:3,/* en çok üçe üç (kullanıcı kuralı, 3014K) */asKacY=n=>['','bire bir','ikiye iki','üçe üç'][asKac(n)],
 asSil=t=>(slL(t,0).length+slL(t,1).length)*5,asTur=t=>asG().l.filter(a=>a.t===t&&!a.kl).length+(asTa(t)&&!asTa(t).y?asTa(t).n:0);
/* yetişen varsa defterden orduya geçer */
function asTik(){if(MEYHZ||!G?.kyn||SHD||mod==='meydan'||!G.ord)return;const B=asTaL().filter(q=>q.bit<=asAn());if(!B.length)return;for(const q of B){delete G.ord.ts[q.t];if(q.y)asYdG()[q.t]=Math.min(ASYDK,asYdN(q.t)+q.n);else asKat(q.t,q.n)}kaydet();ses('davul');pop(`${asTaT(B)} yetişti`,'#9df0ab')}
/* yedekler (3014H, kullanıcının kararı): her türden en çok 5. Kışlada yer kaplamaz, günlük almaz, savaşmaz; orduda biri ölünce yerine geçer.
   G.ord.yd={tür:sayı}. Kaç kişinin yeri boş: G.ugl.ol (ustasor.js), asKat düşürür */
const ASYDK=5,asYdG=()=>asG().yd??={},asYdN=t=>asYdG()[t]||0,asYdB=t=>Math.max(0,ASYDK-asYdN(t));
function asYdGir(){if(MEYHZ||!G?.kyn||SHD||!G.ord?.yd||S||mod==='meydan'||mod==='savas'||typeof uglG!=='function')return;const o=uglG().ol,m=[];for(const t in ASY){const n=Math.min(asYdN(t),o[t]||0,Math.max(0,asLim()-asTop()));if(n>0){G.ord.yd[t]-=n;asKat(t,n);m.push(`${n===1?'bir':n} ${SLT[t].toLocaleLowerCase('tr')}`)}}if(m.length){kaydet();ses('davul');pop(`Yedekten orduya geçti: ${m.join(', ')}`,'#9df0ab')}}
setInterval(asYdGir,900);
setInterval(asTik,4000);
/* ---------- savaşta ---------- */
for(const k of['kendi','r1','r2','r3','r4','r5','r6','r7'])Object.defineProperty(MEYO,k,{value:{ad:'Askerlerin',n:{}},enumerable:false});
/* türün pişkinliği: çıkanların ortalaması */const asTc=()=>{const o={};for(const t in MEYO.kendi.n){const l=ASDZ.filter(a=>a.t===t);o[t]=l.length?Math.round(l.reduce((a,q)=>a+meyTc(q.n),0)/l.length):0}return o};
const asKen=()=>MEYD.or==='kendi';let ASDZ=[];
{const _a=meyAc;meyAc=function(){const k=!MEYHZ&&!(typeof ILM!=='undefined'&&ILM);if(k){const n={};ASDZ=asHzr();for(const t of['yaya','miz','okcu','atli']){const l=ASDZ.filter(a=>a.t===t).length;if(l)n[t]=l}MEYO.kendi.n=n;const bir={...MEYD.bir};let c=0;for(const t in n)c+=bir[t]===0?n[t]:Math.ceil(n[t]/5);if(c>MEYK)for(const t in n)bir[t]=1;MEYD={...MEYD,bir,or:'kendi'}}else if(asKen())MEYD={...MEYD,or:'denge'};DZS=null;return _a.apply(this,arguments)}}
{const _d=meyDiz;meyDiz=function(T,D){if(!T.ben||D.or!=='kendi'){T.tk9=0;return _d(T,D)}const n=MEYO.kendi.n;let k=0;for(const t in n)k+=D.bir[t]===0?n[t]:Math.floor(n[t]/5)+n[t]%5;T.tk9=k>MEYK;
 const r=_d(T,D),L={};for(const a of ASDZ)(L[a.t]??=[]).push(a);for(const u of T.u)if(u.t!=='sen')u.as=(L[u.t]||[]).splice(0,u.k);return r}}
/* karşındakiler senin kadar kalabalık olur, küçük orduyla küçük savaş */
{const _k=meyKur;meyKur=function(D){const s=_k(D);if(D.or!=='kendi')return s;const n=ASDZ.length,k=LGS==='lig'?LGK?.b.length||3:asKac(n);s.kd=1;s.vk=k<2?2.4:k<3?2.2:n<10?1.7:1;s.T=s.T.filter(T=>T.no<k);let i=0;for(const T of s.T){if(T.ben)continue;const M=MEYO[lgOr(T)||T.D.or].n,o={},h2=Math.max(n?1:0,Math.round(n*(n>4&&LGS!=='lig'?rr(.9,1.1):1)));let c=0;const e=Object.entries(M).map(([t,v])=>[t,v/30*h2]);for(const[t,v]of e){o[t]=Math.floor(v);c+=o[t]}for(const[t]of e.sort((a,b)=>b[1]%1-a[1]%1+rr(-.3,.3)))if(c<h2){o[t]++;c++}for(const t in o)if(!o[t])delete o[t];
  const or='r'+ ++i;MEYO[or].n=o;const Y={...T.D,or};meyBotGuc(T,Y);T.sl=null;meyDiz(T,Y);T.kc9=Object.entries(Y.bir).length;meyYerles(T)}return s}}
/* az kişilik savaşta vuran da azdır: sürüncemede kalmasın diye vuruşlar sertleşir */
{const _v=meyVur;meyVur=function(A,u,T,h,g,ok){return _v(A,u,T,h,g*(S.vk||1),ok)}}
/* kazanınca düşenler meydandan toplanır: kaybın bir kısmı toplam candan düşmez (3014F) */
const ASKZ=.55,asPay=()=>S.bit&&S.pu[1]>S.pu[0]?ASKZ:1,asAdl=l=>l.length>3?`${l.slice(0,2).join(', ')} ve ${l.length-2} asker daha`:l.length>1?l.slice(0,-1).join(', ')+' ve '+l.at(-1):l[0];
function asSav(){if(MEYHZ||!S?.kd||S.as9||S.kur||!G.ord)return'';S.as9=1;const yr=[],ol=[];let kb=0;for(const u of S.T[0].u){if(!u.as?.length)continue;const v=(u.olu?1:1-kl(u.can/u.mx,0,1))*asPay();for(const a of u.as){a.n++;kb+=v*asCn(a.t);if(asVur9(a,v))ol.push(a.ad);else if(asZyf(a))yr.push(a.ad)}}
 S.asDet={yr,ol,kb};kaydet();return ol.length?` ${asAdl(ol)} öldü, toplam canı bitti.`:''}
{const _s=ahSav;ahSav=function(){const a=asSav();return a+_s()}}
/* ---------- ekranlar ---------- */
const asDur=a=>a.yl?['','kervanla yolda','kalede nöbette','yoldaşınla yolda'][a.yl]:a.kal?'köyde kalıyor':'hazır',asPs=a=>MEYPS[meyTc(a.n)].toLocaleLowerCase('tr');
async function asOde(){const b=asBorc();if(!b)return 1;if(G.altin<b){ses('kotu');pop(`${b-Math.floor(G.altin)} altın eksik`,'#ffb09a');return 0}kazan(-b);G.ord.od=asAn();ses('altin');kaydet();return 1}
/* asAc, asYet, asTek ekranları askerek.js'te */
/* ---------- savaşa çıkış ---------- */
{const _g=EY.mgir;EY.mgir=async()=>{if(kilit||!meyOlur())return;if(G.i10===4||G.i10&&G.i10<4)return _g();asEs();asTik();for(;;){const b=asBorc(),n=asHzr().length,z=asG().l.filter(a=>asZyf(a)&&!a.yl).length,yd=asG().l.filter(a=>a.yl).length,c=await kart('Savaş',b?`Askerlerinin günlüğü birikti: ${b} altın. Ödemezsen savaşa yalnız girersin.`:`${n?`${n} askerin hazır`:'Hazır askerin yok, savaşa yalnız girersin'}${z?`, ${z} tanesinin toplam canı azaldı`:''}${yd?`, ${yd} asker yolda`:''}. Savaş ${asKacY(n)} olur${n<10?`, ${n<4?4:10} askerin olunca büyür`:''}.`,[b?['Öde, savaşa gir',`${b} altın`,'nar',G.altin<b]:['Savaşa gir','','nar'],['Askerlerin','','alt'],...(b?[['Yalnız gir','','alt']]:[]),['Şimdi değil','','alt']]);
  if(c===1){await asAc();continue}if(c===0&&b&&!await asOde())continue;if(c===0||b&&c===2)await perde('Savaş meydanı',meyAc);return}}}
/* ---------- köyde ---------- */
{const _n=nokKur;nokKur=function(){_n();if(!kynBu()||biniyor())return;for(const q of kynP().parca)if((q.t==='talim8'||q.t==='kisla8')&&q.yp==null&&!q.yan)YER.push({id:'as'+q.t+Math.round(q.x),ad:'',nx:q.x+sin(q.r)*2.6,nz:q.z+cos(q.r)*2.6,ry:0,dg:'Askerlerine bak',f:asAc,r:4.2,yok:1})}}
const asYer=(q,a,b)=>[q.x+cos(q.r)*a+sin(q.r)*b,q.z-sin(q.r)*a+cos(q.r)*b];
{const _c=yerCiz;yerCiz=function(){_c();if(!kynBu()||YR.kus||!G.ord)return;const p=YR.pl,Z=KAM.Z,o=G.ord,ta=p.parca.find(q=>q.t==='talim8'&&q.yp==null&&!q.yan),ks=p.parca.find(q=>q.t==='kisla8'&&q.yp==null&&!q.yan),L=[];
 if(ta){const G9=asTaL(),T9=[];for(let i=0;i<5;i++)for(const q of G9)if(i<q.n)T9.push(q.t);[[-1.7,.25,0],[0,-.45,0],[1.75,.35,0],[-2.55,2.6,1],[2.6,2.65,1]].slice(0,T9.length).forEach(([a,b],i)=>L.push([ta,a,b,PI,1,i,T9[i]]))}
 if(ks)o.l.filter(a=>!a.yl).slice(0,6).forEach((a,i)=>L.push([ks,-2.6+i*1.05+(i>2?.5:0),3.7,0,0,a.no,a.t]));
 for(const[q,a,b,r,t,i,tr]of L){const[x,z]=asYer(q,a,b);if(Math.hypot(x-KAM.E[0],z-KAM.E[2])>48)continue;const v=t?Math.pow(Math.max(0,sin(Z*2.6+i*1.3)),3):0,ok=tr==='okcu',c={...ASK,k:0x1f6fa8,ku:0xf0c050,gr:i,ten:i%4,b:['s','t','k','y'][i%4],f:Z*1.6+i,w:0,e:t&&ok?0:tr==='miz'?'miz':ok?0:'kil',kal:!t&&tr==='yaya'};insan(x,yk(x,z)+(t?.05:0),z,q.r+r,ok&&t?{...c,...okcuPoz(.4+.6*Math.abs(sin(Z*.9+i)))}:t?{...c,kol:-2.3+v*2.1,dir:-.5+v*.3,kol2:-.6,dir2:-.9}:c)}}}
{const _k=kynAk;kynAk=function(){const a=_k();if(a||!G?.kyn||SHD||!kynBu()||!(G.i10>8||!G.i10)||(G.ord?.l.length||0)>5||asTop()>1||asTaL().length)return a;return asVar('talim8')?{t:'Talim yerine git, asker yetiştir'}:{t:'Ev düğmesine dokun, Ordu bölümünden talim yeri kur'}}}
