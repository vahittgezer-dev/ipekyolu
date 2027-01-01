/* Savaş yeri (3012S): köydeki savaş düğmesi günün üç görevini açar. Görevler gerçek günle değişir, herkeste o gün aynıdır.
   G.grv={g:gün,b:{görev:1 bitti},n:toplam}. S.gr={k,...} savaşın görevi. Serbest savaş (er meydanı) da buradan */
const GRVS={
 kop:{ad:'Köprüyü tutan eşkıyayı dağıt',n:'Köprünün başına oturmuşlar, geçenden haraç alıyorlar. Hepsini dağıt.',od:90,ek:['duz',40],r:13},
 krv:{ad:'Kervanı geçide kadar koru',n:'Üç deve meydanın öbür ucuna varacak. Yanında yürü, eşkıyayı develere yaklaştırma.',od:120,ek:['ates',10],r:14},
 pst:{ad:'Pusudan kurtul',n:'Dönüş yolunda etrafını sardılar. Savaş burun buruna başlar.',od:110,ek:['zirh',10],r:15},
 bas:{ad:'Eşkıya başını kendin düşür',n:'Karşıdaki komutanlardan birini senin takımın yere serecek, sonra savaşı kazanacaksın.',od:100,ek:['at',10],r:12},
 sui:{ad:'Reisi sessizce indir',n:'Haydut reisi ateşin başında. Nöbetçilere görünme, arkasından yaklaş, bıçakla indir.',od:130,ek:['zirh',8],r:10},
 hiz:{ad:'Haydutlar kaçmadan yetiş',n:'Çaldıkları malla kaçacaklar. Üç dakika dolmadan hepsini dağıt.',od:100,ek:['duz',50],r:7}},
 grGun=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5),
 grL=()=>grG().l.filter(k=>GRVS[k]),
 grG=()=>{if(G.grv?.g!==grGun()||!G.grv.l)grGun3(G.grv);return G.grv},grIm=(i,c='')=>`<i class="grs ${c}" style="background-position:${i%4*33.333}% ${(i>>2)*33.333}%"></i>`;
let GRSC=null;/* seçilen görev, savaş bitip köye dönene kadar durur */
const grKal=()=>{const d=new Date(),y=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1);return asSur(y-d)};
function grCiz(){let e=$('grv');if(!e){e=document.createElement('div');e.id='grv';e.setAttribute('role','dialog');$('oyun').append(e);kilit++;hud()}asEs();asTik();const o=grG(),n=asHzr().length,L=asG().l,z=L.filter(a=>asZyf(a)&&!a.yl).length,b=asBorc(),bt=grL().filter(k=>o.b[k]).length;
 const cn=G.cml?.k?.length||0;e.innerHTML=`<div><header><div><h2>Bugünün görevleri</h2><small>${bt}/3 bitti, yenileri ${grKal()} sonra</small></div><button data-a="grkap" aria-label="Kapat">×</button></header><main>${cn&&!kynBu()/* köyde Sandıklar düğmesinde durur */?`<div class="gsd">${sdIk(sdKod(G.cml.k[0]))}<span>${cn===1?'Açılmayı bekleyen bir sandığın var.':`${cn} sandığın seni bekliyor.`}</span><button data-a="cmac">Aç</button></div>`:''}${G.i10===4&&kynBu()?`<button data-a="grilk" class="grg hyd">${grIm(GRVS.kop.r)}<span><b>Sakız Hatun seni bekliyor</b><small>Köprüyü Haydar’dan geri alacaksınız. Önce bu işi bitir, köyün yolu açılsın.</small></span></button>`:''}${grL().map(k=>{const q=GRVS[k],t=o.b[k],s=q.tp==='S',sv=s&&!kynBu(),il=!t&&q.il?q.il(grDt(k)):sv&&!t?'Köyünde, buradan savaşa girersin':'';return`<button data-a="${s&&!sv?'grbas':'grac'}:${k}" class="grg ${t?'bt':''}" ${t?'disabled':''}>${grRs(k)}<span><b>${grAd(k)}</b><small>${grN(k)}</small>${il?`<u class="gil" style="text-decoration:none">${il}</u>`:''}<em>${t?'Bitti':`${grAlt(k)} altın ${sdIk('gorev')} sandık`}</em></span></button>`}).join('')}
 <div class="gsd">${sdIk(sdGun())}<span>${sdYn()}<b>${SDT[sdGun()].ad}</b><br>${o.bn?'Üçünü de bitirdin, senin oldu.':'Üç görevi de bitir, senin olsun.'}</span></div>${!kynBu()?'':`<button data-a="erac" class="grg er">${grIm(12)}<span><b>Er meydanı</b><small>Lig maçı yap, basamak çık. Ordunu da burada denersin.</small><em>${lgAdi(lgG().s)}</em></span></button>${ehKart()}`}</main>
 ${!kynBu()?"":`<footer><p>${n?`<b>${n} askerin hazır</b>`:'<b>Hazır askerin yok</b> Yalnız çıkarsın.'}${z?` ${z} tanesinin toplam canı azaldı.`:''}${b?` Günlükleri birikti: ${b} altın.`:''}</p><button data-a="grask">Askerlerin</button></footer>`}</div>`}
const grKapa=()=>{const e=$('grv');if(!e)return;e.remove();kilit--;hud()};
EY.grkap=()=>{ses('tik');grKapa()};
EY.grask=async()=>{ses('tik');const e=$('grv');e.hidden=true;kilit--;await asAc();kilit++;e.hidden=false;grCiz()};
EY.grbas=async k=>{const e=$('grv');if(!e||e.hidden)return;ses('tik');e.hidden=true;kilit--;const geri=()=>{kilit++;e.hidden=false;LGS?lgCiz():grCiz()},b=LGS==='lig'&&LGK?.yl?0:asBorc();/* ligde para aramadan önce soruldu */if(b){const c=await kart('Askerlerinin günlüğü birikti',`${b} altın istiyorlar. Ödemezsen savaşa yalnız girersin.`,[['Öde, savaşa gir',`${b} altın`,'nar',G.altin<b],['Yalnız gir','','alt'],['Vazgeç','','alt']]);if(c===2||c<0||c==null)return geri();if(!c&&!await asOde())return geri()}
 GRSC=k==='er'?null:k;e.remove();hud();await perde(k==='er'?'Er meydanı':GRVS[k].ad,meyAc)};
/* düğme her zaman listeyi açar. Açılıştaki köprü işi (G.i10===4) listenin başında durur */EY.mgir=()=>{if(kilit||!meyOlur())return;ses('tik');grCiz()};
EY.grilk=()=>{ses('tik');grKapa();return ilTk(()=>ilCagir(ILK.gel2))};
/* ---------- köydeki resimli düğmeler: Görevler ve Sandıklar ---------- */
{const _d=kynDug;/* const olduğundan yerHud içindeki metne eklenir */const _h=yerHud;yerHud=function(){const t=_h();if(!t.includes('class="kyd8"')||!meyOlur0())return t;const o=grG(),n=grL().filter(k=>!o.b[k]).length+(akVar()?1:0),y=G.i10===4;return t.replace('<div class="kyd8">',`<div class="kyd8 uc"><button data-a="mgir" class="kyt8 svs ${y?'nar':''}"><i></i><b>Görevler</b>${n?`<u>${n}</u>`:''}</button>${typeof sndDug==='function'?sndDug():''}`)}}
function meyOlur0(){const k=kilit;kilit=0;try{return meyOlur()}finally{kilit=k}}
{const _m=meyDug;meyDug=function(){_m();$('mdnm')?.remove()}}
/* ---------- savaşın görevi ---------- */
{const _a=meyAc;meyAc=function(){const ilk=typeof ILM!=='undefined'&&ILM;_a();if(MEYHZ||ilk||S.il||!GRSC||!GRVS[GRSC]||grG().b[GRSC])return;grKur(GRSC);hud()}}
{const _c=meyCik;meyCik=function(){GRSC=null;return _c()}}
function grKur(k){const s=S;s.gr={k,t:0};const D=s.T.filter(T=>!T.yan),A=['Kara Haydar','Topal Cafer','Çolak Memiş','Kör Bekir'];D.forEach((T,i)=>{if(k!=='bas'||!i)T.ad=A[(i+grGun())%4]});
 /* eşkıya, er meydanındaki takımlar kadar iyi donanmış değil */for(const T of D)for(const u of T.u){u.mx*=.84;u.can*=.84}
 const koy=(T,x,z)=>{T.x=x;T.z=z;T.ry=Math.atan2(s.T[0].x-x,s.T[0].z-z);meyYerles(T)};
 if(k==='kop')D.forEach((T,i)=>koy(T,4+(i%2?1:-1)*(i?8:0),-13-(i>>1)*9));
 if(k==='krv')s.gr={k,x:4,z:MEYB-16,can:100,hz:0,f:0,don:0}}
/* pusu: diziliş bitince düşman iki yandan çıkar */
{const _b=EY.mbas;EY.mbas=(...a)=>{const s=S,k=s?.kur;const r=_b(...a);if(k&&s===S&&!s.kur&&s.gr){const b=s.T[0],D=s.T.filter(T=>!T.yan);if(s.gr.k==='pst')D.forEach((T,i)=>{const w=[-1,1,-.35,.35][i]*1.75,x=kl(b.x+sin(w)*20,-MEYW+4,MEYW-4),z=b.z-cos(w)*20;T.x=x;T.z=z;T.ry=Math.atan2(b.x-x,b.z-z);meyYerles(T)});pop(GRVS[s.gr.k].ad,'#ffd35a');grCub()}return r}}
{const _d=meyDusun;meyDusun=function(T){_d(T);const g=S.gr;if(g?.k!=='krv'||T.kac||T.ben)return;if(T.yan){/* iki arkadaş takım kervanla yürür */if(T.no<3&&!S.T.some(q=>!q.yan&&meyVar(q)&&Math.hypot(q.x-T.x,q.z-T.z)<18)){T.hedef=null;T.hd=[g.x+(T.no===1?-6:6),g.z-5]}return}const y=S.T.some(q=>q.yan&&meyVar(q)&&Math.hypot(q.x-T.x,q.z-T.z)<13);if(!y&&(T.no%2===0||Math.hypot(g.x-T.x,g.z-T.z)<26)){T.hedef=null;T.hd=[g.x+(T.no-2)*1.6,g.z-3]}}}
function grBit(yen){const s=S;if(s.bit)return;s.bit=1;s.pu=yen?[0,Math.max(1,s.pu[1])]:[Math.max(1,s.pu[0]),0];grCub();meySon()}
{const _a=meyAdim;meyAdim=function(dt){const s=S,g=s?.gr;if(!g||s.kur||s.bit||s.son9)return _a(dt);_a(dt);if(S!==s||s.bit)return;g.t+=dt;
 if(g.k==='hiz'&&g.t>180){pop('Haydutlar malla kaçtı','#ff9aa8');return grBit(0)}
 if(g.k==='krv'){let n=0,y=0;for(const T of s.T)if(!T.yan&&meyVar(T)){const d=Math.hypot(T.x-g.x,T.z-g.z);if(d<8.5)n++;if(d<14)y=1}
  g.hz=lp(g.hz,y?0:2.3,Math.min(1,dt*1.5));g.z-=g.hz*dt;g.f+=g.hz*dt*2.2;if(n){g.can-=Math.min(n,2)*1.15*dt;if((g.sv=(g.sv||0)-dt)<0){g.sv=2.2;ses('cok');if(Math.random()<.6)pop('Kervana saldırıyorlar!','#ff9aa8')}}
  if(g.can<=0){pop('Kervan dağıldı','#ff9aa8');return grBit(0)}if(g.z<-MEYB+8){pop('Kervan geçide vardı!','#9df0ab');return grBit(1)}}
 if((g.ct=(g.ct||0)-dt)<0){g.ct=.25;grCub()}}}
function grCub(){const g=S?.gr,m=$('mey');if(!g||!m)return;let e=$('grc');if(S.bit||S.kur){e?.remove();return}if(!e){e=document.createElement('div');e.id='grc';m.append(e)}const q=GRVS[g.k],sn=Math.max(0,180-Math.floor(g.t));let t=q.ad,v=null;if(g.k==='krv'){t=g.hz<.5?'Kervan durdu, düşmanı uzaklaştır':'Kervan yürüyor, yanında kal';v=kl(g.can,0,100)}
 if(g.k==='hiz')t=`Kaçmalarına ${Math.floor(sn/60)}:${String(sn%60).padStart(2,'0')}`;if(g.k==='bas')t=S.rap?.dusTur?.sen?'Eşkıya başı düştü, savaşı bitir':'Komutanlardan birini kendin düşür';const y=g.k==='krv'?kl((MEYB-16-g.z)/(2*MEYB-24)*100,0,100):0;
 const h2=`<b>${t}</b>${v!=null?`<i><u style="width:${v.toFixed(0)}%"></u></i><small>Kervanın canı %${Math.ceil(v)}, yolun %${Math.round(y)} bitti</small>`:''}`;if(e.h!==h2){e.h=h2;e.innerHTML=h2}}
{const _c=meyCiz;meyCiz=function(){_c();const g=S?.gr;if(g?.k!=='krv'||S.son9||S.sn)return;for(let i=0;i<3;i++){const z=g.z+i*3.6,x=g.x+sin(i*2.1)*.35,y=meyY(x,z);if(!meyGor(x,y+1,z))continue;const c=[[0xb8143a,0x2f7fb0],[0x2f8f5a,0xd9a53c],[0x7d3a8a,0xc98a5a]][i].slice();c.o=[0xd9a53c,0xb8143a,0x2f7fb0][i];c.can=1;deve(x,y,z,PI,g.f+i*1.3,g.hz>.3?.6:0,c,1.05,0)}meySisD(g.x,g.z+3.6,8.5,0xffd35a,.22)}}
/* ödül: görev bitince ganimetin içine katılır */
{const _g=meyGan;meyGan=function(b,e,dus){const g=_g(b,e,dus),r=S?.gr,q=r&&GRVS[r.k];if(!g||!q)return g;const tm=b&&(r.k!=='bas'||S.rap?.dusTur?.sen)&&(r.k!=='tam'||!grDus());S.grS=tm?1:0;if(!tm){if(b)haber(r.k==='tam'?'Düşen askerin oldu, görev açık kaldı':'Eşkıya başını senin takımın düşürmedi, görev açık kaldı');return g}
 if(r.k==='hyd'||r.k==='kov'){const a=grAlt(r.k),[k,n]=q.ek;kazan(a);g.altin+=a;slOkG()[k]+=n;g.ok[k]=(g.ok[k]||0)+n;GRSC=null;kaydet();return g}g.altin+=grTm(r.k);return g}}
