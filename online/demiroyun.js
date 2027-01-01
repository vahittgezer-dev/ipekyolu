/* Kılıç dövmek: döv, su ver, menevişle, bile, dene. Oyun hedefi gösterir, nerede ne kadar yapacağına oyuncu karar verir.
 Kusurlar gerçek ustalıktan: soğuk demir çatlar, beyaz demir yanar, suya yan giren eğrilir, taşta duran yer yanar.
 Kusur zinciri: yamuk dövülen (z.f) suda daha çok eğrilir, taşta daha çok iş ister. Sonuç şekli M.sk ile esere yapışır.
 İlk seferde usta her adımın önce yanlışını, sonra doğrusunu gösterir (G.ogr.dem). Sudan çıkan kılıcın birkaç saniye doğrultulabildiği SÖYLENMEZ. */
Object.assign(KZA,{dov:'Döv',suv:'Su ver',men:'Menevişle',bil:'Bile',den:'Dene'});Object.assign(KZS,{dov:'',suv:'',men:'',bil:'',den:'Karpuz gelince savur'});
const DVN=16,DVY={u:{so:.036,is:.23,ya:.97,tl:1.25},d:{so:.045,is:.27,ya:.94,tl:1},n:{so:.055,is:.31,ya:.915,tl:.85}},DVBK=[3.2,.985,-1.02],
 /* model: düz kılıcın üstüne eğri, fiyat; r: hangi rütbede açılır */DVM={yat:{ad:'yatağan',tb:54,r:2},sem:{ad:'şemşir',tb:62,r:3}};
/* düz çubuk kalıbın eğrisinden ne kadar uzak başlar: kenarına vurarak bükülür */const DVEG={sem:1.05,yat:.55,pala:.5};
/* bu işteki en yüksek rütben, şehir fark etmez */
const dvK=()=>KZ?.t==='tas'?'tas':KZ?.t==='cam'?'cam':KZ?.t==='kumas'?'kum':KZ?.t==='cay'?'cay':'dem',dvRt=(i='demir')=>{let r=0;for(const k in G.ust||{})if(k.startsWith(i+'|')){const q=G.ust[k];r=Math.max(r,q.b?3:q.h>=6?2:q.h>=2?1:0)}return r};
const dvOrt=a=>a.reduce((x,y)=>x+y,0)/a.length,dvL=()=>DTUR[KZ.t].L,dvSk=z=>({f:z.f?z.f.map(v=>Math.round(v*100)):null,yn:z.yn||0,bk:z.bk||0,md:z.md||'',ct:z.ct||[],yz:z.yz||null,...(z.ra!=null?{ag:Math.round(z.ra*100)}:{}),...(z.cf?{cf:z.cf.map(v=>Math.round(v*100)/100)}:{}),...(z.kk?{kk:z.kk}:{}),...(z.prl!=null&&z.ph!=='bil'?{pr:z.prl}:{})});
const dvP=(u,v=0)=>[(u-.5)*dvL(),.99,.02+agzEg(KZ.t,1,u,dvSk(KZ))+v],dvW=u=>{const D=DTUR[KZ.t];if(KZ.md&&KZ.t==='kilic')return D.W*.5*agzEn('kilic',KZ.md,u)*(u>.6&&KZ.cf?1.5:1);return D.W*.5*(u>.8?Math.pow(Math.max(0,(1-u)/.2),.62)*.97+.03:1)*(KZ.t==='kilic'?1+.2*Math.exp(-Math.pow((u-.72)/.1,2)):1+.16*(1-u))};
/* ekrandaki nokta kılıcın neresi: boyu iki ucundan, eni o yerin hizasından. Uzağa dokunulsa da şaşmaz */
const dvEk=(u,v)=>{const q=izdus(...dvP(u,v));return Array.isArray(q)?q:[q.x,q.y]},dvBul=(x,y)=>{const a=dvEk(0,0),b=dvEk(1,0),u=(x-a[0])/((b[0]-a[0])||1),k=kl(u),o=dvEk(k,0),i=dvEk(k,.05),v=(y-o[1])/((i[1]-o[1])||1)*.05;return[Number.isFinite(u)?u:.5,Number.isFinite(v)?v:0]};
const dvUy=t=>{const z=KZ;if(z.og||z.rt<2)kzYaz(t)};
/* ---------- düğmeler ---------- */
function dvDg(l){const k=$('kzr');k.innerHTML='';const d=document.createElement('div');d.className='dvd';for(const[id,ad,f,c]of l){const b=document.createElement('button');b.id='dv_'+id;b.className=c||'nar';b.innerHTML=ad;b.hidden=true;b.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();if(KZ&&!KZ.son&&!KZ.dur&&!KZ.fr){KZ.bo_=0;f()}});d.append(b)}
 const g=document.createElement('button');g.id='dv_gos';g.className='alt dvg';g.textContent='Usta göstersin';g.hidden=true;g.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();if(KZ&&!KZ.son&&!KZ.dm&&!KZ.dk&&!KZ.fr)dvGos()});k.append(d,g)}
const dvG=(id,a)=>{const e=$('dv_'+id);if(e&&e.hidden===!!a)e.hidden=!a};
/* ---------- ders ---------- */
function dvBas(){const z=KZ;z.og=!G.ogr?.[dvK()]?.[z.ph];z.tk=0;z.fr=0;z.dm=null;KZF[z.ph].S();if(z.og)dvGos();else{kzYaz(KZF[z.ph].ip);kzEl(KZF[z.ph].el||'')}}
function dvGos(){const z=KZ;KZF[z.ph].S();z.dm={t:0,k:0};kzEl('');dvG('gos',0);for(const b of document.querySelectorAll('.dvd button'))b.hidden=true;kzYaz('')}
function dvGosBit(){const z=KZ;if(!z.dm)return;z.dm=null;z.ks=null;KZF[z.ph].S();z.pt=0;kzBuy('Sıra sende','i');kzYaz(KZF[z.ph].ip);kzEl(KZF[z.ph].el||'')}
/* ders sahnesi: [saniye, iş] sırası */
function dvDers(dt,l,son){const z=KZ,d=z.dm;d.t+=dt;while(d.k<l.length&&d.t>=l[d.k][0])l[d.k++][1](z);if(d.t>=son)dvGosBit()}
/* kusur: derste durur ve o adım yeniden başlar, kalfa bir kere kurtarır. 1 dönerse kusur kaldı */
function dvHata(k,b,s){const z=KZ;if(z.dm)return 1;ses('kotu');KAM.sar=.12;
 if(z.og&&z.tk<2&&!(z.yanar===1&&YAN[dvK()]?.[k]?.[0]===1)){z.tk++;z.fr=2.2;z.el=0;kzBuy(b,'k');kzYaz(s);return 1}
 if(z.rt>=2&&!z.krt){z.krt=1;ses('altin');kzBuy('Usta eli, kurtardın!','i');return 0}
 z.ku[k]=(z.ku[k]||0)+1;kzBuy(b,'k');dvUy(s);yanBak(k);return 1}
/* ---------- hatanın bedeli: iş elden giderse malzeme de gider. Yalnız oyuncunun kendi malıyla yaptığı işte (yanar:1) ya da ustanın bedava ilk işinde (yanar:2, senden bir şey gitmez); yarışta yok. Kullanılmaz hale gelen parçanın yerine yenisi GELMEZ ----------
 YAN[atölye][kusur] = [kaçıncıda gider, ne oldu, usta sözü]. Camda çatlaklar birlikte sayılır */
const YCT=[3,'Cam tuzla buz oldu','“Çatlak çatlağı çağırır. Soğuk cama dokunma, külden erken çıkarma.”'],YAN={
 cam:{pat:[1,'Cam patladı','“Cam inceldikçe çabuk şişer. Çizgiye yaklaşınca azar azar üfle.”'],catlak:YCT,acik:YCT,erken:YCT,erime:[1,'Cam eridi, aktı','“Ocakta unuttun. Kızarınca hemen çek.”'],dus:[1,'Cam yere düştü','“Tepsi hangi yana yatarsa ters yana çek.”']},
 dem:{catlak:[4,'Demir ikiye ayrıldı','“Kararmış demire vurdun durdun. Turuncuyken vur.”'],yanik:[4,'Demir yandı','“Ateşte unuttun. Yanan demir bir daha demir olmaz.”']},
 tas:{dal:[9,'Kaya ters yarıldı','“Taşı dinlemedin. Sussun, sonra vur.”'],kopuk:[5,'Taş ufalandı','“Bir seferde çok aldın. Azar azar.”'],parca:[5,'Taş ikiye ayrıldı','“Damarda koşulmaz. Koyu çizgide yavaşla.”']},
 kum:{kop:[4,'Yün lime lime oldu','“İpi hep gerdin. Yeşilin önüne geçme.”'],kay:[3,'Kumaş lime lime oldu','“Makas çizgiden çıkarsa kumaş geri gelmez.”']},
 cay:{komur:[1,'Çay kömür oldu','“Tava kızgınken durulmaz. Hep karıştır.”']}};
function yanBak(k){const z=KZ,K=dvK(),Y=z.yanar&&YAN[K]?.[k];if(!Y||z.yandi)return;const n=Y===YCT?z.M.sk.ct.length:z.ku[k];if(n>=Y[0])yanGit(Y,k);else if(n===Y[0]-1)kzYaz('Bir daha olursa elden gider!')}
let YANS=null;/* en son neden elden gitti: [ne oldu, usta sözü] */
function yanGit(Y,k){const z=KZ;YANS=[Y[1],Y[2]];z.yandi={k,ph:z.ph,ad:Y[1],s:Y[2],t:0};z.kir=1;z.fr=0;z.son=2.3;kzEl('');kzBuy(Y[1]+'!','k');kzYaz('Malzeme gitti');$('kzr').querySelectorAll('button').forEach(b=>b.hidden=true);ses('kir');ses('gum');ses('kotu');KAM.sar=.22;$('kzr').querySelectorAll('canvas').forEach(b=>b.remove());if(k==='komur')for(const q of z.l||[])q.h=Math.max(q.h,1.45);
 if(z.t==='kilic'||z.t==='hancer')z.kk=k==='yanik'?.34:.52;const p=yanYer(),c=k==='yanik'||k==='komur'?0x2a2420:k==='erime'?0xff8a2a:z.t==='kumas'?(z.M.c&&z.ph!=='egr'?z.M.c:z.ham):z.t==='cay'?0x2a2420:z.t==='tas'||z.t==='cam'?z.c:0x8a9098;
 for(let i=0;i<46;i++)pt(p[0]+rr(-.4,.4),p[1]+rr(-.25,.25),p[2]+rr(-.1,.2),rr(-2.2,2.2),rr(-.3,2.6),rr(-.6,1.8),rr(.5,1.1),rr(.03,.08),i%3?c:zRen(c,0xffffff,.4),.95,6,0,z.t==='cam'?1:0);
 z.yp=Array.from({length:z.t==='tas'?13:z.t==='cam'?16:z.t==='kumas'?14:0},(_,i)=>({p:[p[0]+rr(-.45,.45),p[1]+rr(-.3,.3),p[2]+rr(-.05,.2)],v:[rr(-1.1,1.1),rr(.2,1.6),rr(.1,.9)],b:z.t==='tas'?rr(.1,.27):rr(.05,.13),a:rr(0,6)}))}
const yanYer=()=>{const z=KZ;return z.t==='cam'?z.oc?[3.0,1.1,.15]:z.ph==='tsi'?[z.X+.2,1.7,1.35]:z.ph==='ufl'?[.35,1.06,1.35]:z.ph==='kul'?[5.4,.8,1.1]:CMC:z.t==='tas'?z.ph==='yar'?[TYX,1.15,.1]:TYC:z.t==='kumas'?z.ph==='egr'?[2.2,1.3,-.4]:(l=>kdMP(dvOrt(l.map(q=>q.p[0])),dvOrt(l.map(q=>q.p[1]))))(kdKes(z.kp).l):z.t==='cay'?[0,1.05,0]:z.ph==='dov'&&!z.oc?dvP(.5):[3.2,1.1,-1]};
/* dağılan parçalar: taş yere yığılır, cam kırığı saçılır; yanan tüter */
function yanCiz(dt){const z=KZ,y=z.yandi;y.t+=dt;const yr=z.t==='cam'&&z.ph==='kul'?.66:z.ph==='yar'?.2:z.t==='tas'?.9:z.ph==='kes'?.93:.06;for(const q of z.yp){if(q.p[1]>yr+q.b*.3){q.v[1]-=7*dt;for(let i=0;i<3;i++)q.p[i]+=q.v[i]*dt;q.a+=dt*6;if(q.p[1]<yr+q.b*.3){q.p[1]=yr+q.b*.3;ses('tik')}}if(z.t==='tas')ek('kap',nd(I,...q.p,q.a,q.a*.7),q.b*1.4,q.b,q.b*1.1,z.c,11);else if(z.t==='kumas'){if(z.ph==='egr')ek('kure',nd(I,...q.p,q.a,q.a*.7),q.b*1.6,q.b*.7,q.b*1.2,0xf4ead6,12);else ek('kutu',nd(I,...q.p,.12*sin(q.a),q.a),q.b*2.4,.012,q.b*1.5,koyu(z.M.c,.8+(q.b*90%1)*.15),12)}else if(y.k==='erime')ek('kure',nd(I,...q.p),q.b*1.7,q.b*(q.p[1]>yr+.1?2.4:.5),q.b*1.7,zRen(0xff9a2a,0x8a2c10,kl(y.t/2.2)),6);else ek('kon',nd(I,...q.p,q.a,q.a*.7),q.b,q.b*1.5,.02,z.c,16)}
 if((y.k==='yanik'||y.k==='komur')&&Math.random()<.6){const p=yanYer();pt(p[0]+rr(-.3,.3),p[1],p[2]+rr(-.1,.1),rr(-.1,.1),rr(.6,1.3),0,1.2,.16,0x3a3430,.5,-.05,.4)}}
/* iş bitti: ne gitti, ne kadar. 1 dönerse oyuncu yeni malzemeyle baştan dener */
async function yanKart(U,at,d,kp,mal,az){const y=d.yandi,ad={cam:'cam',demir:'demir',tas:'taş',dokuma:'kumaş',cay:'çay'}[at];usIsle(at,8);ses('kotu');
 const c=await kart(y?.ad||az[0],y?.s||az[1],[['Baştan dene',mal?'yeni malzemeyle':'','nar'],['Bırak','','alt']],[[mal?`<div class="yan8"><b>${buyuk(kpM(at,kp.g))} ${ad} gitti</b><small>${Math.round(mal)} altınlık maldı, geri gelmez</small></div>`:'<div class="yan8"><b>Ustanın malıydı</b><small>Senden bir şey gitmedi</small></div>']],'yan8k');kaydet();return!c}
/* her adımın ortak başı: derste ya da donmuşsa 1 döner */
function dvOrtak(dt){const z=KZ,F=KZF[z.ph];if(z.dm){F.D(dt);return 1}if(z.fr){z.fr-=dt;if(z.fr<=0){z.fr=0;(F.R||F.S)();z.pt=0;kzYaz(F.ip)}return 1}dvG('gos',!z.dk);dvYol(dt);return 0}
/* oyuncu duraksarsa ne yapacağını yazı ve elle yeniden söyle. Adımın yol(z) işlevi o anki duruma göre [söz, el] verir, 0 verirse susar */
function dvYol(dt){const z=KZ;if(z.el||z.ts&&Object.values(z.ts).some(Boolean)){z.bo_=0;return}z.bo_=(z.bo_||0)+dt;if(z.bo_<3.5)return;const F=KZF[z.ph],y=F.yol?F.yol(z):[F.ip,F.el];if(!y)return;kzYaz(y[0]);if($('kzh').className!==(y[1]||''))kzEl(y[1])}
function dvSon(q,sn){const z=KZ;z.dgv=0;((G.ogr??={})[dvK()]??={})[z.ph]=1;kzSon(q,sn);$('kzr').querySelectorAll('button').forEach(b=>b.hidden=true)}
const dvBasGec=()=>{const z=KZ;if(z.dm){if(z.dm.t>.5)dvGosBit();return 1}return z.fr?1:0};
/* derste işi usta yapar, sen kenarda izlersin */
function dvAdam(ben,dt,yer){const z=KZ;if(!z.dm)return kzAdam(ben,dt);const U=DUS3[G.sehir]||DUS3.halep,{x,z:zz,ry,...r}=ben;koylu(x,0,zz,ry,U.kad?4:1,{s:1.12,kad:!!U.kad,...U.g,...r});z.P=null;oyuncu(yer[0],0,yer[1],yer[2],{ben:1,w:0,f:0,bas:.15,kol:-.2,kol2:-.2})}
const dvUsta=(x,zz,ry,e)=>{if(!KZ.dm)kzUsta(x,zz,ry,e)};
/* demirhanenin yanan ocağı */
function dvOcak(at){const z=KZ,Z=KAM.Z;pl(-.4,3,1.9,.95);pl(3.2,1.5,-.7,.7+at*1.4+sin(Z*9)*.08);pl(3.6,2.7,2.2,.6);for(let i=0;i<15;i++){const x=2.5+h(i+60)*1.4,o=Math.exp(-Math.pow((x-3.2)/.38,2));ek('kap',nd(I,x,.86,-1.85+h(i+80)*.95,h(i)*3,i),.22,.14,.18,dmRmp(DRNK,Math.min(1,.18+at*.35+o*.45*at+sin(Z*3+i*1.9)*.08)),6)}if(Math.random()<at*.8)alev(3.2+rr(-.4,.4),.98,-1.45+rr(-.3,.3),.25+at*.5);
 const s=.5+.5*sin(Z*3)*(at>.7?1:.15),n=nd(I,4.75,.75,-1.3,0,-1.57);ek('kutu',n,.8,.07,1,0x6b4527,5);for(let i=0;i<4;i++)ek('kap',nd(n,0,.05+i*(.05+s*.42)/4,0),.74-(i&1)*.08,(.08+s*.42)/3.6,.92-(i&1)*.08,i&1?0x3a2014:0x5a3524,12);ek('kutu',nd(n,0,.1+s*.42,0),.84,.07,1.04,0x7a5030,5)}
/* örsün üstüne uzun demir tabla: kılıcın her yeri dövülsün */
const dvTabla=()=>ek('kutu',nd(I,0,.925,-.03),1.66,.03,.4,0x353b42,50);
const dvKiv=(p,g)=>{for(let i=0;i<18*g+8;i++){const a=rr(0,2*PI),v=rr(1,2.4+g);pt(p[0],1,p[2],sin(a)*v,rr(.4,1.8+g*.6),cos(a)*v*.8,rr(.2,.6),rr(.014,.034),i&1?0xffeab0:0xffa040,1,7,0,1)}pt(p[0],1.02,p[2],0,0,0,.14,.5*g,0xffd080,.85,0,1.5,1)};
/* ---------- 1 döv: ocakla örs arasında, nereye ne kadar sert vuracağın sende ---------- */
/* kalıbın en boş yeri: -1 ise dolu */const dvEks=z=>{let m=.88,k=-1;for(let i=1;i<DVN-1;i++)if(z.f[i]<m){m=z.f[i];k=i}return k<0?-1:k/(DVN-1)};
/* vurulacak yer: önce bük, sonra en boş yeri doldur */const dvHed=z=>z.cf?null:abs(z.yn)>.2?[.72,Math.sign(z.yn)*dvW(.72)]:(z.og||z.rt<1||(z.bo_||0)>2)&&dvEks(z)>0?[dvEks(z),0]:null;
KZF.dov={ip:'Kızınca ocaktan çek',
 ilr:z=>dvOrt(z.f.map(v=>Math.min(1,v)))/.92,yol:z=>z.oc?z.T<.6?['Isınıyor, bekle']:['Kızdı, ocaktan çek']:z.T<.5?['Soğudu, ocağa sok']:z.ra>1.6&&z.vu>14?['Bu kadar demir kalıba sığmıyor. “Suya hazır” de, bir dahakine az koy']:z.md==='cat'&&!z.cf&&dvF(z.f,.85)>.7?['Ucu inceldi, “Ucu yar” de']:z.cf&&Math.min(...z.cf)<.86?['Kısa kalan kola vur, iki kol eşit olsun','bas_']:abs(z.yn)>.2?[z.yn>0?'Ucu aşağıda kaldı. Mavi halkaya vur, kalksın':'Fazla büküldü. Mavi halkaya vur']:Math.max(...z.f)>1.2&&dvOrt(z.f)<.86?['Kırmızı yer fazla ezildi. Mavilere vur']:dvEks(z)<0?['Kalıp doldu, “Suya hazır” de']:['Mavi yerler boş, oraya vur'],
 B(){dvDg([['cek','Ocaktan çek',()=>KZF.dov.ocak(0)],['yr','Ucu yar',()=>KZF.dov.yar()],['oc','Ocağa sok',()=>KZF.dov.ocak(1),'alt'],['bt','Suya hazır',()=>KZF.dov.bitir()]]);dvBas()},
 S(){const z=KZ;/* demir her seferinde başka yerinden kalın gelir: ezber tutmaz */if(z.ph==='dov'&&z.dc0==null){z.dc0=rr(.15,.85);z.dc1=(z.dc0+rr(.3,.6))%1}z.f=Array.from({length:DVN},(_,i)=>{const u=i/(DVN-1);return .36-.24*agzCan(u,z.dc0,.17)-.13*agzCan(u,z.dc1,.12)+.05*h(i*7+(z.dc0*97|0))});z.cf=null;z.yn=DVEG[z.md]||0;z.bk=0;z.ct=[];z.T=.25;z.oc=1;z.ot=0;z.isn=1;z.yk=0;z.vt=9;z.hk=.45;z.bs=null;z.u=.5;z.v=0;z.vu=0;z.dk=0;z.sz_=''},
 yar(){const z=KZ;if(z.cf||z.oc||z.T<.5)return kzYaz('Soğuk uç yarılmaz, ocağa sok');z.cf=[rr(.4,.7),rr(.4,.7)];ses('vur');ses('celik');ses('gum');KAM.sar=.1;dvKiv(dvP(.85),1.2);kzYaz('İki kolu eşit uzat')},
 R(){const z=KZ;z.ct=[];z.yk=0;z.T=.5;z.oc=1;z.ot=0;z.bs=null},
 ocak(a){const z=KZ;if(a===z.oc||z.ot<.35)return;z.oc=a;z.ot=0;z.bs=null;z.dk=1;if(a){z.isn++;kzYaz('Kızınca ocaktan çek')}else{ses('celik');kzYaz(z.vu?'Çizgiyi doldur':'Basılı tut kaldır, bırak vur')}kzEl('')},
 nis(x,y){const z=KZ,p=dvBul(x,y);z.u=kl(p[0],.02,.98);z.v=kl(p[1]*(abs(z.yn)>.2&&z.u>.4?.95:.45),-.1,.1)/* parmak kalın: kenara kaçmak kolay olmasın */},
 bas(x,y){const z=KZ;if(dvBasGec())return;if(z.oc)return z.ot>.45?KZF.dov.ocak(0):0;if(z.ot<.3)return;KZF.dov.nis(x,y);z.bs=z.pt},
 git(x,y){const z=KZ;if(z.bs!=null&&!z.dm)KZF.dov.nis(x,y)},
 kal(){const z=KZ;if(z.bs==null||z.dm||z.fr)return;const g=.35+kl((z.pt-z.bs)/.42)*.65;z.bs=null;if(!z.oc)KZF.dov.vur(z.u,z.v,g)},
 /* vuruş: demir sıcaksa yayılır, soğuksa çatlar; kenara vurursan kılıç yana kaçar */
 vur(u,v,g){const z=KZ,T=z.T,q=T>.5?lp(.72,1.05,kl((T-.5)/.35)):T>.38?.4:.08,p=dvP(u,v);z.vt=0;z.vx=u;z.vv=v;z.vu++;z.dk=1;ses('vur');ses('celik');if(g>.85)ses('gum');KAM.sar=.03+g*.05;if(T>.38)dvKiv(p,g*q*1.3);
  const ra=z.ra||1,kz=ra>1?Math.pow(1/ra,1.25):Math.pow(1/ra,.45),kol=z.cf&&u>.6,mxf=ra>1.6?.78:1.7;for(let i=0;i<DVN;i++)z.f[i]=Math.max(z.f[i],Math.min(mxf,z.f[i]+.6*g*q*kz*(kol?.15:abs(v/dvW(u))>.45?.4:1)*Math.exp(-Math.pow((i/(DVN-1)-u)/.095,2))));if(kol){const j=v<0?0:1;z.cf[j]=Math.min(1.35,z.cf[j]+.2*g*q*kz)}if(ra>1.6&&z.vu===12)dvUy('Demir çok, çizgiye sığmıyor');const w=kol?0:v/dvW(u);if(abs(w)>.45){const y0=abs(z.yn);z.yn=kl(z.yn-Math.sign(w)*(Math.min(1.3,abs(w))-.45)*.5*g*q*(.3+u),-1.2,1.2);if(!z.dm){if(y0>.2&&abs(z.yn)<=.2)kzBuy('Kalıba oturdu!','i');else if(abs(z.yn)>y0+.12&&abs(z.yn)>.2)dvUy('Kenarına vurdun, demir yana kaçtı')}}z.T-=.012;
  if(T<.38+Math.max(0,1-ra)*.16+(kol?.07:0)){z.ct.push(u);ses('kir');if(!dvHata('catlak','Çıt!','“Soğuk demire vurdun, çatladı. Ocağa sok.”'))z.ct.pop()}else if(T<.52)dvUy('Soğuyor, ocağa sok')},
 A(dt){if(dvOrtak(dt))return;const z=KZ,H=DVY[z.hy],t=z.ts;z.ot+=dt;z.vt+=dt;
  /* ne yapacağı her durumda hemen yazsın *//* uyarı yazısı bir saniye okunsun, sonra sıradaki iş; vuruş arası kısa olsa da yazı geride kalmaz */z.yzt=$('kzs')?.textContent===z.sz_?9:(z.yzt>5?0:z.yzt||0)+dt;if(z.vt>.3&&z.yzt>1&&z.ot>.5){const y=KZF.dov.yol(z);if(y[0]!==z.sz_){z.sz_=y[0];kzYaz(y[0])}}
  if(t){if(!z.oc){const a=(t.ArrowRight||t.KeyD?1:0)-(t.ArrowLeft||t.KeyA?1:0);if(a)z.u=kl(z.u+a*dt*.6,.02,.98);z.v=z.cf&&z.u>.6?(z.cf[0]<z.cf[1]?-.05:.05):abs(z.yn)>.2&&z.u>.4?Math.sign(z.yn)*dvW(z.u)*.75:0;if(t.Space&&z.bs==null){z.bs=z.pt;z.tb=1}if(!t.Space&&z.tb){z.tb=0;KZF.dov.kal()}}}
  if(z.oc){z.T+=dt*H.is*(1.25-z.T);if(z.T>H.ya){z.yk+=dt;for(let i=0;i<3;i++)pt(3.2+rr(-.6,.6),1.05,-1.05,rr(-1.4,1.4),rr(1,3),rr(-.2,1.4),rr(.3,.8),.045,0xffffd8,1,4,0,1);if(!z.yu){z.yu=1;dvUy('Beyazladı, yanıyor!');ses('uf')}if(z.yk>.7){z.yk=0;if(!dvHata('yanik','Demir yandı!','“Beyaza bıraktın, içi pul pul oldu. Turuncuyken çek.”'))KZF.dov.ocak(0)}}else z.yu=0}
  else z.T=Math.max(.2,z.T-dt*H.so*(z.ra<1?Math.pow(1/z.ra,.55):1));
  const o=dvOrt(z.f);dvG('cek',z.oc&&z.ot>.35);dvG('oc',!z.oc);dvG('yr',z.md==='cat'&&!z.cf&&!z.oc&&dvF(z.f,.85)>.7);dvG('bt',!z.oc&&(z.ra>1.6?z.vu>12:o>.72&&(z.md!=='cat'||z.cf)));if(z.pt>90&&!z.oc&&!z.yandi)KZF.dov.bitir()},
 bitir(){const z=KZ,H=DVY[z.hy],e=dvOrt(z.f.map(v=>Math.max(0,abs(v-1)-.09*H.tl)));z.dq1=e;ses('zafer');dvSon(100-e*235-Math.max(0,abs(z.yn)-(z.md==='duz'?.05:.1))*(z.md==='duz'?60:44)-(z.md==='cat'?z.cf?(Math.max(0,abs(z.cf[0]-1)-.12)+Math.max(0,abs(z.cf[1]-1)-.12))*46+Math.max(0,abs(z.cf[0]-z.cf[1])-.07)*70:35:0)-z.ct.length*11-(z.ku.yanik||0)*14-Math.max(0,z.isn-3)*3)},
 tus(c){const z=KZ;if(z.dm){dvBasGec();return}if(z.fr)return;if(z.oc){if(c==='Space'||c==='ArrowDown'||c==='KeyS'){KZF.dov.ocak(0);z.ts={}}}else if(c==='ArrowUp'||c==='KeyW')KZF.dov.ocak(1);else if((c==='ArrowDown'||c==='KeyS')&&!$('dv_bt')?.hidden)KZF.dov.bitir()},
 son(){const z=KZ;if(!z.ym&&!z.og&&!z.ilk&&Math.random()<.1){kzKaza();return 1}},
 D(dt){const z=KZ,V=(u)=>q=>{q.u=u;q.bs=null;KZF.dov.vur(u,0,1)},K=u=>q=>{q.u=u;q.v=0;q.bs=q.pt};z.vt+=dt;if(z.oc){z.oc=0;z.ot=1}
  dvDers(dt,[[0,q=>{q.T=.34;kzYaz('“İyi bak. Soğukken vurursam...”');q.u=.5;q.bs=q.pt}],[1.1,V(.5)],[1.15,()=>kzYaz('“...çatlar.”')],[2.4,q=>{q.ct=[];q.T=.9;q.u=.3;q.bs=q.pt;kzYaz('“Kızgınken vur, çizgiyi doldur.”')}],[2.9,V(.3)],[3.0,K(.45)],[3.4,V(.45)],[3.5,K(.6)],[3.9,V(.6)],[4.0,K(.75)],[4.4,V(.75)],...(DVEG[z.md]?[[4.9,q=>{q.u=.72;q.v=dvW(.72);q.bs=q.pt;q.T=.9;kzYaz('“Ucu eğri olacaksa alt kenarına vur, yukarı bükülür.”')}],...[5.5,6.2,6.9].flatMap(t=>[[t,q=>{q.bs=null;KZF.dov.vur(.72,dvW(.72),1)}],[t+.15,q=>{q.u=.72;q.v=dvW(.72);q.bs=q.pt}]]),[7.3,q=>{q.bs=null}]]:[])],DVEG[z.md]?8:5.2)},
 kam:yu=>KZ.oc?[[3.02,2.35,yu?1.75:.95],[3.1,.9,-1.08]]:[[.02,yu?3.05:2.45,yu?1.25:1.0],[.01,yu?.9:.95,yu?.02:-.02]],
 ciz(dt){const z=KZ,Z=KAM.Z,L=dvL(),sk=dvSk(z),a={t:z.t,T:z.T,c:0x6a6460,can:1,sk};dvOcak(z.oc?.5+z.T*.5:.45);let m;dvTabla();
  if(z.oc){m=nd(I,DVBK[0]-L*.5,DVBK[1],DVBK[2]);const el=[DVBK[0]-L*.5-.55,1.12,-.86];masaCiz(el,[m[9]+.03,m[10]+.02,m[11]],[0,0,1],.004);pl(3.3,1.3,-1,z.T*.8);dvAdam({x:el[0]-.38,z:-1,ry:1.5,hd:el,kol2:-.3,dir2:-.5,eg:.12},dt,[0,1,0]);dvUsta(4.75,-2.12,0,{hd:[4.98,1.2+.2*sin(Z*3),-1.55],hd2:[4.52,1.2+.2*sin(Z*3),-1.55],eg:.2+.12*sin(Z*3),bas:.25})}
  else{m=nd(I,-L/2,.955,.02);const el=[-L/2-.02,1.12,-.5],v=z.vt,k0=z.bs!=null?lp(.45,1,kl((z.pt-z.bs)/.42)):v<.06?0:v<.1?.06:.45;z.hk=v<.06&&z.bs==null?0:lp(z.hk,k0,Math.min(1,dt*(z.bs!=null?16:9)));masaCiz(el,[-L/2+.03,.975,.02],[1,0,0],.004);
   const on=z.bs==null&&v<.25,p=dvP(on?z.vx:z.u,on?z.vv:z.v),k=z.hk,S=1.35,H=.05,hx=p[0]*(1-k*.3)+k*.26,h2=[hx,.955+H+.135*S+k*.36,p[2]-.42*S+k*.2];cekicCiz(nd(nd(I,...h2,-k*1.75,0,-k*.32),0,-.135*S,.42*S),S);
   if(z.bs!=null){const g=kl((z.pt-z.bs)/.42);ek('sil',nd(I,p[0],1.0,p[2]),.07+g*.13,.006,.07+g*.13,0xffe04a,6)}
   dvAdam({x:-.16+p[0]*.4,z:-.9,ry:.1,hd:h2,dy:[.9,-.5,-.35],hd2:el,eg:.08+(1-k)*.16,bas:.3},dt,[1.35,-.5,-.9]);dvUsta(1.35,-.95,-.6,{kol:-.5,dir:-1.2,bas:.3});pl(p[0]*.3,1.35,.25,z.T*.6);
   /* olması gereken kenar: beyaz eksik, yeşil tam, kırmızı fazla */
   const s0={...sk,yn:0};{/* sarı halka: buraya vur */const h2=!z.oc&&!z.dm&&z.bs==null&&z.vt>.3&&dvHed(z);if(h2){const p=dvP(h2[0],h2[1]),r=.062+.012*sin(Z*6);for(let i=0;i<14;i++){const a=i*PI/7;ek('kutu',nd(I,p[0]+sin(a)*r,1.015,p[2]+cos(a)*r,0,a),.032,.012,.016,0x22b8ff,6)}if(h2[1]){const q=Math.sign(h2[1]);ek('siv',nd(I,p[0],1.0,p[2]+q*(.125+.014*sin(Z*6)),-q*PI/2),.075,.11,.03,0x22b8ff,6)}}
   /* kalıbın içi: dolmayan yer sarı parlar, demir yayıldıkça örtülür */for(let i=0;i<32;i++){const u=(i+.5)/32;if(z.md==='cat'&&u>.6)break;const f=dvF(z.f,u);if(f<.88||abs(z.yn)>.2)ek('kutu',nd(I,(u-.5)*L,.952,.02+agzEg(z.t,1,u,s0)),L/32,.005,dvW(u)*2,f<.88?0x1f86c8:0x2f7a58,6)}}for(let i=0;i<24;i++){const u=(i+.5)/24;if(z.md==='cat'&&u>.6){for(const j of[0,1]){const q=j?1:-1,F2=z.cf?.[j]??0,uf=(u-.6)/.4,c=!z.cf?0xffffff:F2>1.13?0xff4a3a:F2>.87?0x3ff08a:uf<F2?0xffd35a:0xffffff,zz=.02+agzEg(z.t,1,u,s0)+agzYr(u)*q;ek('kutu',nd(I,(u-.5)*L,.945,zz+q*DTUR.kilic.W*.5*agzEn('kilic','cat',u,q)),.034,.012,.011,c,6)}continue}const f=dvF(z.f,u),c=f>1.13?0xff4a3a:f>.88?0x3ff08a:0xffffff,w=dvW(u),x=(u-.5)*L,zz=.02+agzEg(z.t,1,u,s0);for(const q of[-1,1])ek('kutu',nd(I,x,.945,zz+q*(w+.008)),.034,.012,.011,c,6)}}
  z.ms=null;dmAgiz(m,a)}};
/* ---------- 2 su ver: önce her yeri aynı renk, sonra düz daldır ---------- */
/* yalağın suyu: kılıç değince iki yana dalga verir, kızgın ağzın korunu yüzünde taşır, sonra kaynar */
function suyKur(z){const N=30,M=10,W=.93,D=.33,Z=KAM.Z,gi=z.gi,ab=gi!=null?Math.exp(-gi*1.1):.12+.3*(z.a==='yum'?Math.exp(-z.at_*1.2):0),ky=gi!=null?kl(1.3-gi):0,L=dvL(),yk=z.gi==null?kl(1-z.dy)*.8:kl(1-gi*1.4),R=[],T=[];
 for(let i=0;i<=N;i++){const x=-W+2*W*i/N,l=[],tt=[],e=kl(1-(abs(x)-L*.5)/.2);for(let j=0;j<M;j++){const w=-D+2*D*j/(M-1),d=abs(w),y=(sin(d*34-Z*13)*.022*Math.exp(-d*3)*e+sin(x*7+Z*2.1)*.004+sin(w*11-Z*1.7+x*3)*.004)*(ab*1.6+.35)+ky*e*Math.exp(-d*d*50)*(.03+.035*sin(x*41+Z*31)*sin(x*23-Z*19));l.push([x,y,w]);tt.push([yk*e*Math.exp(-d*d*32),kl(y*22)])}l.push([x,-.1,D],[x,-.1,-D]);tt.push([0,0],[0,0]);R.push(l.reverse());T.push(tt.reverse())}
 mdOr('mdSuY',R,(i,p,j)=>{const[k,f]=T[i][((j??0)+M+2)%(M+2)],v=(a,b,c)=>Math.round(kl(lp(lp(a,b,f*.6),c,k))*204);return[v(.27,.8,1),v(.5,.92,.5),v(.58,.95,.16),128+10]})}
KZF.suv={ip:'Ateşte gezdir, her yeri aynı renk olsun',el:'yat',
 yol:z=>z.a==='is'?[z.at_>1&&Math.min(...z.ha)>.58?'Her yeri aynı renkse “Suya ver” de':KZF.suv.ip,Math.min(...z.ha)>.58?'':'yat']:z.a==='su'&&z.gi==null?['Aşağı çek, suya indir','su']:0,
 B(){const z=KZ;z.f??=Array(DVN).fill(1);dvDg([['su','Suya ver',()=>KZF.suv.suya()]]);z.yn??=0;z.ct??=[];dvBas()},
 S(){const z=KZ;z.a='is';z.at_=0;z.bx=0;z.bk=0;z.dk=0;z.ha=Array.from({length:DVN},(_,i)=>.36+.05*sin(i*.9));z.dy=1;z.cx=0;z.th=0;z.fz=rr(0,6);z.gr=0;z.gi=null;z.sp0=0;z.dg_=0;kzEl('yat')},
 suya(){const z=KZ;if(z.a!=='is'||z.at_<1)return;z.a='su';z.at_=0;z.dk=1;z.el=0;kzEl('su');kzYaz('Düz tut, bir çırpıda suya indir');ses('celik')},
 bas(){if(dvBasGec())return;kzEl('')},
 git(x,y,dx,dy){const z=KZ,W=Math.min(innerWidth,700),H=innerHeight;if(z.dm||z.fr)return;z.dk=1;if(z.a==='is')z.bx=kl(z.bx+dx/(W*.6),-.62,.62);else if(z.a==='su'){z.cx=kl(z.cx+dx/(W*.45),-1.6,1.6);if(z.at_>.45&&z.gi==null)z.dy=kl(z.dy-dy/(H*.2))}else if(z.a==='yum'){const o=z.bk;z.bk=kl(z.bk-dy/H*2.3,-1.2,1.2);z.dg_+=abs(z.bk-o)}},
 /* ısı: ateşin göbeği ortada; ince ve fazla dövülmüş yer çabuk ısınır */
 isit(dt){const z=KZ,H=DVY[z.hy],uc=.5-z.bx/dvL();const o=z.ha.slice();for(let i=0;i<DVN;i++){const u=i/(DVN-1),k=((o[Math.max(0,i-1)]+o[Math.min(DVN-1,i+1)])/2-o[i])*Math.min(.45,dt*3);z.ha[i]=Math.max(.2,o[i]+k+dt*(H.is*.95*Math.exp(-Math.pow((u-uc)/.26,2))*(1+.35*(z.f[i]-1))*(1.3-o[i])-.022))}},
 egri(th){const z=KZ,n=DVN/2,s=a=>dvOrt(a.slice(n))-dvOrt(a.slice(0,n));return kl(th*3+s(z.ha)*1.3+s(z.f)*.7+(z.yn||0)*.25+(z.md==='sem'?.14:0),-1.2,1.2)},
 A(dt){if(dvOrtak(dt))return;const z=KZ,H=DVY[z.hy],t=z.ts,ax=t?(t.ArrowRight||t.KeyD?1:0)-(t.ArrowLeft||t.KeyA?1:0):0;z.at_+=dt;if(ax)z.dk=1;
  if(z.a==='is'){z.bx=kl(z.bx+ax*dt*.8,-.62,.62);KZF.suv.isit(dt);const mx=Math.max(...z.ha);dvG('su',z.at_>1);
   if(mx>H.ya-.06){z.yk2=(z.yk2||0)+dt;if(Math.random()<.6)pt(3.2+rr(-.2,.2),1.05,-1.05,rr(-1,1),rr(1,2.4),rr(-.2,1),rr(.3,.7),.04,0xffffd8,1,4,0,1);dvUy('Orası yanıyor, kaydır!');if(z.yk2>.6){z.yk2=-1;if(dvHata('yanik','Bir yeri yandı!','“Ateşin göbeğinde bekletme, gezdir.”')&&!z.fr)z.yan2=1}}
   if(z.at_>40)KZF.suv.suya();return}
  dvG('su',0);
  if(z.a==='su'){const s=Math.min(1,z.at_*2);z.cx=kl(z.cx+ax*dt*1.5,-1.6,1.6);if(t&&(t.ArrowDown||t.KeyS||t.Space)&&z.at_>.45&&z.gi==null)z.dy=kl(z.dy-dt*4);
   if(z.gi==null){z.th=(.15*sin(z.at_*1.7+z.fz)+.07*sin(z.at_*3.1+z.fz*2))*s-z.cx*.17;if(z.at_>.45)for(let i=0;i<DVN;i++)z.ha[i]=Math.max(.2,z.ha[i]-dt*H.so*.8);if(z.dy<.66){if(!z.gr){ses('su');z.gir=z.th;KAM.sar=.05}z.gr+=dt;if(z.dy<.12||z.gr>1.8)KZF.suv.don()}}
   else{z.gi+=dt;z.dy=0;z.th*=Math.pow(.05,dt);if(z.gi>1){z.a='yum';z.at_=0;z.el=0;ses('celik');const e=abs(z.bk);if(z.kir)return;kzYaz(e>.3?'Kılıç eğrildi':'')}}
   return}
  /* çıktıktan sonra çelik kısa bir süre yumuşak: bükmek serbest, kimse söylemez */
  z.dy=lp(z.dy,1,Math.min(1,dt*7));z.th*=Math.pow(.02,dt);if(ax)0;if(t){const ay=(t.ArrowUp||t.KeyW?1:0)-(t.ArrowDown||t.KeyS?1:0);if(ay){z.bk=kl(z.bk+ay*dt*.7,-1.2,1.2);z.dg_+=dt*.7}}
  if(z.at_>2.9){ses('tik');ses('celik');const d=abs(z.bk1)-abs(z.bk);if(z.dg_>.12&&d>.12)kzBuy('Doğrulttun!','i');KZF.suv.bitir()}},
 /* suya girdi: renk ve duruş kılıcın kaderi */
 don(){const z=KZ,H=DVY[z.hy];z.gi=0;z.dy=0;ses('su');for(let i=0;i<30;i++)pt(kzSu[0]+rr(-.7,.7),.7,kzSu[1]+rr(-.2,.2),rr(-.6,.6),rr(1.4,3),rr(-.3,.5),rr(.3,.6),.05,0xbfe6f0,.9,8);
  z.yms=dvOrt(z.ha.map(v=>Math.max(0,.57-v)*3.2));z.des_=dvOrt(z.ha.map(v=>Math.max(0,abs(v-.7)-.1*H.tl)));z.bk=z.bk1=KZF.suv.egri(z.gir||0);z.gec=Math.max(0,z.gr-.55);
  if(abs(z.bk)>.55&&!dvHata('egri','Eğrildi!',abs(z.gir||0)>.09?'“Suya yan girdi, eğrildi. Dümdüz daldır.”':'“Bir yanı çok, bir yanı az kızgındı. Su affetmez.”'))z.bk=z.bk1=z.bk*.2},
 bitir(){const z=KZ;z.bk=Math.round(z.bk*100)/100;if(abs(z.bk)<.3&&z.ku.egri)delete z.ku.egri;const s=100-z.des_*330-z.yms*45-z.gec*30-Math.max(0,abs(z.bk)-(z.md==='duz'?.04:.07))*(z.md==='duz'?92:62)-(z.yan2?12:0);z.des=z.su?(s>45?1:.2):0;dvSon(s)},
 tus(c){const z=KZ;if(z.dm){dvBasGec();return}if(z.fr)return;if(z.a==='is'&&(c==='ArrowDown'||c==='KeyS'||c==='Space')){KZF.suv.suya();z.ts={}}},
 D(dt){const z=KZ,d=z.dm;z.at_+=dt;const g=(t,a,b)=>ys(a,b,t);if(d.t<4.7){z.a='su';z.ha=Array(DVN).fill(d.t<2.2?.7:.7);const y1=d.t<2.3,u=y1?d.t:d.t-2.4;z.th=y1?.24*(1-g(d.t,1.2,1.7)):0;z.dy=u<.6?1:u<1.35?1-g(u,.6,.85):g(u,1.35,1.7);z.gi=u>.8&&u<1.4?.1:null;if(u>1.3)z.ha=Array(DVN).fill(.2);z.bk=y1?-.9*g(u,.8,1.1):0}
  else{z.a='is';z.ha=Array.from({length:DVN},(_,i)=>lp(.4,.7,kl(g(d.t,4.7,6.8)*1.2-abs(i/(DVN-1)-.5)*(1-g(d.t,5.2,6.8)))));z.bx=.5*sin((d.t-4.7)*3.4)}
  dvDers(dt,[[0,()=>kzYaz('“Suya yan sokarsam...”')],[.8,()=>ses('su')],[1.25,()=>{kzYaz('“...eğrilir.”');ses('kotu')}],[2.4,()=>kzYaz('“Düz ve bir çırpıda.”')],[3.2,()=>ses('su')],[4.7,()=>kzYaz('“Ama önce ateşte gezdir, her yeri aynı renk olsun.”')]],7)},
 kam:yu=>KZ.a==='is'?[[3.2,2.4,yu?1.95:1.0],[3.2,.9,-1.08]]:[[yu?3.5:3.35,yu?2.0:1.9,yu?4.75:4.2],[yu?3.54:3.45,yu?.85:.98,1.4]],
 ciz(dt){const z=KZ,Z=KAM.Z,L=dvL(),sk=dvSk(z),a={t:z.t,c:0x77797a,can:1,sk};dvOcak(z.a==='is'?1:.45);let m;if(Math.max(...z.ha)>.22&&!(z.a==='yum'))a.ha=z.ha;
  if(z.a==='is'){m=nd(I,DVBK[0]-L*.5+z.bx,DVBK[1],DVBK[2]);const el=[m[9]-.5,1.12,-.86];masaCiz(el,[m[9]+.03,m[10]+.02,m[11]],[0,0,1],.004);pl(3.3,1.3,-1,.6);dvAdam({x:el[0]-.38,z:-1,ry:1.5,hd:el,kol2:-.3,dir2:-.5,eg:.12},dt,[1.5,.3,2]);dvUsta(4.75,-2.12,0,{hd:[4.98,1.2+.2*sin(Z*3),-1.55],hd2:[4.52,1.2+.2*sin(Z*3),-1.55],eg:.2+.12*sin(Z*3),bas:.25})}
  else{suyKur(z);ek('mdSuY',nd(I,3.3,.545,1.65),1,1,1,0xffffff,59);if(z.gi!=null&&z.gi<1.2)for(let i=0;i<20;i++){const u=(Z*(1.6+h(i)*1.4)+h(i+5))%1,r=.014+.03*u*(1+h(i+7));ek('kure',nd(I,kzSu[0]+(h(i+2)-.5)*1.3,.55+u*.03,kzSu[1]+(h(i+3+(Z*2|0))-.5)*.3),r*2,r*1.1,r*2,0xa8ccd4,16)}const yy=.5+z.dy*.62,sr=z.gi!=null&&z.gi<1?sin(Z*43)*.006:0;m=nd(nd(I,kzSu[0],yy+sr,kzSu[1],0,0,z.th||0),-L/2,0,0);const p=nd(m,.06,.02,0),q=nd(m,.3,.02,0),el=[p[9]+.1,p[10]+.34,1.2];masaCiz(el,[p[9],p[10],p[11]],[1,0,0],.004);const e2=z.a==='yum'?[kzSu[0]+.42,p[10]+.12+z.bk*.06,1.45]:[q[9]+.3,p[10]+.42,1.16];
   dvAdam({x:3.02,z:.72,ry:0,hd2:el,hd:e2,eg:.12+(1-z.dy)*.2,bas:.32},dt,[1.75,1.1,1.2]);
   if(z.gi!=null&&z.dy<.2)for(let i=0;i<3;i++)if(Math.random()<.8)pt(kzSu[0]+rr(-.7,.7),.72,kzSu[1]+rr(-.2,.2),rr(-.25,.25),rr(.8,1.9),rr(-.2,.3),rr(.8,1.5),.34,0xeef2f2,.4*kl(1.2-z.gi),0,.7);
   if(z.a==='yum'&&Math.random()<.5*kl(1-z.at_/2.9))pt(kzSu[0]+rr(-.6,.6),yy+.05,kzSu[1],0,rr(.3,.8),0,rr(.6,1.1),.16,0xeef2f2,.3,0,.6);if(a.ha)pl(3.3,1.4,1.7,.5);
   /* usta arkada kendi işinde: sudan çıkanı dizinde doğrultuyor. Gören kapar */
   if(!z.dm){const w=(Z*.42)%1,e=w<.25?1:1-ys(.25,.6,w),b=w>.25&&w<.62?sin((w-.25)/.37*PI*3)*.03:0,ux=4.42,uz=.3,n=nd(I,ux-.27,.93-b,uz+.74,.5,.1,0,.72);dmAgiz(n,{t:'hancer',c:0x77797a,sk:{bk:Math.round(e*9)/10}});if(w<.6&&Math.random()<.3)pt(ux+rr(-.3,.3),1.0,uz+.74,0,.5,0,.7,.1,0xeef2f2,.3,0,.5);kzUsta(ux,uz,-.1,{hd:[ux+.27,.99-b,uz+.7],hd2:[ux-.27,.95,uz+.7],eg:.1+abs(b)*3,bas:.35,basy:0})}}
  z.ms=null;dmAgiz(m,a)}};
/* ---------- 3 menevişle: kızgın demiri sırtında gezdir, renk her yerde aynı aksın ---------- */
KZF.men={ip:'Kızgın demiri kılıcın üstünde gezdir',el:'bil',
 yol:z=>dvOrt(z.mn)>.12?[z.t==='kilic'?'Mor olunca “Suya bas” de':'Saman sarısı olunca “Suya bas” de','bil']:[KZF.men.ip,'bil'],
 B(){const z=KZ;z.f??=Array(DVN).fill(1);z.yn??=0;z.bk??=0;z.ct??=[];z.hd_=DTUR[z.t].mn;dvDg([['sb','Suya bas',()=>KZF.men.bitir()]]);$('kzr').insertAdjacentHTML('beforeend',`<div class="dvr" style="background:${dmCss(DMNV.filter(q=>q[0]>=.12&&q[0]<=.9))}"><b>Keskin</b><b>Esnek</b></div>`);dvBas()},
 S(){const z=KZ;z.mn=Array(DVN).fill(.03);z.mi=Array(DVN).fill(0);z.u=.08;z.dk=0;z.kk=0},
 yer(x,y){KZ.u=kl(dvBul(x,y)[0])},
 bas(x,y){if(dvBasGec())return;kzEl('');KZ.dk=1;KZF.men.yer(x,y)},git(x,y){if(!KZ.dm&&!KZ.fr)KZF.men.yer(x,y)},
 isit(dt,b){const z=KZ,H=DVY[z.hy],g=z.t==='kilic'?1:.62;if(b)for(let i=0;i<DVN;i++)z.mi[i]+=dt*.8*g*Math.exp(-Math.pow((i/(DVN-1)-z.u)/.12,2))/Math.sqrt(H.tl);/* ısı yayılır, renk biraz geriden gelir */const o=z.mi.slice();for(let i=0;i<DVN;i++){const l=o[Math.max(0,i-1)],r=o[Math.min(DVN-1,i+1)];z.mi[i]+=((l+r)/2-o[i])*Math.min(.4,dt*1.2);const a=z.mi[i]*Math.min(1,dt*4.5);z.mi[i]-=a;z.mn[i]=Math.min(1.05,z.mn[i]+a)}},
 A(dt){if(dvOrtak(dt))return;const z=KZ,t=z.ts,ax=t?(t.ArrowRight||t.KeyD?1:0)-(t.ArrowLeft||t.KeyA?1:0):0;if(ax)z.u=kl(z.u+ax*dt*.8),z.dk=1;const b=z.el||!!t?.Space;if(b)z.dk=1;KZF.men.isit(dt,b);z.bb=b;const o=dvOrt(z.mn),mx=Math.max(...z.mn);dvG('sb',o>.12);
  if(mx>.97&&!z.kk){z.kk=1;if(!dvHata('yumusak','Orası küle döndü!','“Bir yerde durdun, yumuşadı. Gezdir.”'))z.mn=z.mn.map(v=>Math.min(v,.7))}
  if(o>.92||z.pt>45)KZF.men.bitir()},
 bitir(){const z=KZ;z.mn=z.mn.map((v,i)=>v+z.mi[i]);const o=dvOrt(z.mn),s=Math.sqrt(dvOrt(z.mn.map(v=>(v-o)**2))),H=DVY[z.hy];z.mo=o;ses('su');for(let i=0;i<34;i++)pt(rr(-.7,.7),1,rr(-.1,.1),rr(-.3,.3),rr(.6,1.8),rr(-.2,.4),rr(.7,1.4),.26,0xeef2f2,.4,0,.7);dvSon(100-Math.max(0,abs(o-z.hd_)-.13*H.tl)*170-Math.max(0,s-.035)*260-(z.ku.yumusak||0)*8)},
 tus(c){if(KZ.dm){dvBasGec();return}if((c==='ArrowDown'||c==='KeyS')&&!$('dv_sb')?.hidden&&!KZ.fr)KZF.men.bitir()},
 D(dt){const z=KZ,d=z.dm;z.bb=1;if(d.t<1.6)z.u=.5;else if(d.t>2.5){z.u=.5+.5*sin((d.t-2.5)*3.2-1.5)}KZF.men.isit(dt*(d.t<1.6?1.5:d.t<2.5?0:1.6),d.t<1.6||d.t>2.5);dvDers(dt,[[0,()=>kzYaz('“Su verdik, cam gibi oldu. Biraz yumuşatacağız.”')],[1.6,()=>{kzYaz('“Bir yerde durursan orası gevşer.”');ses('kotu')}],[2.5,q=>{q.mn=Array(DVN).fill(.03);q.mi=Array(DVN).fill(0);kzYaz('“Gezdir. Sarı keskindir, mavi esnek.”')}],[4.4,()=>kzYaz(z.t==='kilic'?'“Kılıcın kararı mordur.”':'“Hançer saman sarısı ister.”')]],5.8)},
 kam:yu=>[[.02,yu?2.95:2.55,yu?2.1:1.4],[.01,yu?.83:.95,yu?.0:-.02]],
 ciz(dt){const z=KZ,L=dvL(),sk=dvSk(z);dvOcak(.45);dvTabla();const m=nd(I,-L/2,.955,.02);dmAgiz(m,{t:z.t,c:z.c,can:1,sk,mn:z.mn});const p=dvP(z.u,-.02),b=z.bb&&!z.son,y=b?1.0:1.09,el=[p[0]+.2,1.3,-.46],k=nd(I,p[0],y,p[2],0,.12);if(!z.son){ek('kap',k,.13,.07,.3,0xff7a22,6);ek('kap',nd(k,0,.012,0),.09,.07,.24,0xffc860,6);masaCiz(el,[p[0],y+.05,p[2]-.12],[1,0,0],.03);pl(p[0],1.25,.3,.8);if(b&&Math.random()<.3)pt(p[0]+rr(-.05,.05),1.05,p[2],0,rr(.2,.5),0,.7,.08,0xd8d0c8,.3,0,.4)}
  dvAdam({x:-.05+p[0]*.45,z:-.9,ry:.05,hd:z.son?[.4,1.2,-.4]:el,hd2:[-L/2+.05,1.02,-.3],eg:.14,bas:.34},dt,[1.35,-.5,-.9]);dvUsta(1.35,-.95,-.6,{kol:-.5,dir:-1.2,bas:.3});z.ms=null}};
/* ---------- 4 bile: hem gezdir hem açıyı koru ---------- */
KZF.bil={ip:'Taşta gezdir, elini sabit tut',el:'bil',
 ilr:z=>dvOrt(z.bil.map((b,i)=>Math.min(1,b/z.ih[i]/.82))),yol:z=>[z.dk?'Karanlık yer kalmasın, oraya sürt':KZF.bil.ip,'bil'],
 B(){const z=KZ;z.f??=Array(DVN).fill(1);z.yn??=0;z.bk??=0;z.ct??=[];dvDg([['yt','Yeter',()=>KZF.bil.bitir()]]);dvBas()},
 S(){const z=KZ;z.u=.5;z.uy=.5;z.bil=Array(DVN).fill(0);z.wi=Array(DVN).fill(0);z.yz=Array(DVN).fill(0);z.ih=z.f.map(v=>1+Math.min(1.1,Math.max(0,abs(v-1)-.08)*2.6));z.asn=0;z.ac=.5;z.oy=0;z.cw=0;z.gc=0;z.dk=0;z.tb=0},
 bas(){if(dvBasGec())return;kzEl('');KZ.dk=1;KZ.a0=KZ.ac},
 git(x,y,dx,dy){const z=KZ;if(z.dm||z.fr)return;z.u=kl(z.u-dx/(Math.min(innerWidth,700)*.62));z.ac=kl(z.ac+dy/(innerHeight*.5));if(z.dk)z.oy+=Math.max(0,abs(dy)-.6)/innerHeight},
 sur(dt,d){const z=KZ,H=DVY[z.hy],x=z.u*(DVN-1);let y=0;for(let i=0;i<DVN;i++){const k=d?Math.max(0,1-abs(i-x)/1.9):0,o=z.bil[i];z.bil[i]+=k*dt*2.5;z.wi[i]=Math.max(0,z.wi[i]+dt*(k*1.25-.42));if(z.wi[i]>1.15*Math.sqrt(H.tl)&&!z.yz[i]){z.yz[i]=1;y=1;z.wi[i]=.4}if(o<z.ih[i]+1.7&&z.bil[i]>=z.ih[i]+1.7){z.asn++;ses('kotu');dvUy('Orası aşındı, geç!')}}return y},
 A(dt){if(dvOrtak(dt))return;const z=KZ,t=z.ts,ax=t?(t.ArrowRight||t.KeyD?1:0)-(t.ArrowLeft||t.KeyA?1:0):0;if(z.pt<.4)return;if(ax){z.u=kl(z.u-ax*dt*.75);z.dk=1}if(t){const ay=(t.ArrowDown||t.KeyS?1:0)-(t.ArrowUp||t.KeyW?1:0);if(ay){z.ac=kl(z.ac+ay*dt*.6);z.oy+=dt*.1}}const d=z.el||!!ax||!!t?.Space;z.cw=lp(z.cw,d?1:0,Math.min(1,dt*14));if(d)z.gc+=dt;
  if(KZF.bil.sur(dt,d)){if(!dvHata('yanikagiz','Cızz! Orası yandı','“Bir yerde bekledin, taş ısıttı, suyu kaçtı.”'))z.yz=z.yz.map(()=>0)}
  if(d){if(Math.random()<dt*9)ses('celik');KZF.bil.kiv()}
  dvG('yt',KZF.bil.ilr(z)>.6);if(z.fr)return;if(z.bil.every((b,i)=>b>=z.ih[i]*.82)||z.pt>45)KZF.bil.bitir()},
 bitir(){const z=KZ;{z.tam=dvOrt(z.bil.map((b,i)=>Math.min(1,b/z.ih[i])));const oy=z.oy/Math.max(1.5,z.gc);z.oyo=oy;z.prl=Math.round(kl((z.tam*100-Math.min(30,oy*140)-z.yz.filter(Boolean).length*6-45)/52)*100);ses('zafer');dvSon(z.tam*100-z.yz.filter(Boolean).length*7-z.asn*5-Math.min(24,Math.max(0,oy-.05)*150)-(abs(z.ac-.5)>.42?8:0),.8)}},
 kiv(){const p=kzTas,z=KZ,w=z.wi[Math.round(z.u*(DVN-1))]>.75;for(let i=0;i<(w?5:3);i++)pt(p[0]+rr(-.05,.05),p[1]+.36,p[2]+.05,rr(-.5,.5),rr(-.2,1),rr(1.4,3.2),rr(.2,.5),rr(.012,.03),w?0xff6a3a:0xffe2a0,1,7,0,1)},
 D(dt){const z=KZ,d=z.dm;const s=d.t<2.1;z.cw=1;z.u=s?.45:.5+.48*sin((d.t-2.9)*3);if(s){for(let i=5;i<9;i++)z.wi[i]=Math.min(1.1,d.t*.7);if(d.t>1.5)z.yz[6]=z.yz[7]=1}else if(d.t>2.9)KZF.bil.sur(dt*1.6,1);if(s||d.t>2.9){KZF.bil.kiv();if(Math.random()<dt*9)ses('celik')}
  dvDers(dt,[[0,()=>kzYaz('“Taşta bir yerde beklersem...”')],[1.5,()=>{kzYaz('“...yanar, morarır, suyu kaçar.”');ses('kotu')}],[2.9,q=>{q.yz=Array(DVN).fill(0);q.wi=Array(DVN).fill(0);q.bil=Array(DVN).fill(0);kzYaz('“Gezdir. Karanlık yer daha çok ister. Elin titremesin.”')}]],5.6)},
 tus(){if(KZ.dm)dvBasGec()},
 kam:yu=>[[-1.5,2.0,yu?3.75:3.2],[-1.45,1.0,1.1]],
 ciz(dt){const z=KZ,Z=KAM.Z,L=dvL();dvOcak(.45);const[tx,ty,tz_]=kzTas,R=.36;for(const q of[-1,1])ek('kutu',nd(I,tx+q*.2,ty/2,tz_,0,0,q*.06),.08,ty+.06,.34,0x6b4527,5);ek('kutu',nd(I,tx,.1,tz_),.62,.1,.62,0x5a3a22,5);const n=nd(I,tx,ty,tz_,Z*9);ek('sil',nd(nd(n,-.09,0,0),0,0,0,0,0,-1.57),R*2,.18,R*2,0x9a9488,11);for(let i=0;i<6;i++)ek('kutu',nd(nd(n,0,0,0,i*PI/3),0,R*.62,0),.186,.1,.03,0x7a7468,11);ek('sil',nd(I,tx-.32,ty,tz_,0,0,-1.57),.07,.64,.07,0x3a3c40,7);
  z.uy=lp(z.uy??z.u,z.u,Math.min(1,dt*18));const sk=dvSk(z),by=ty+R+.05*(1-z.cw),m=nd(nd(I,tx,by,tz_,.05+z.ac*.6),-z.uy*L,0,-agzEg(z.t,1,z.uy,sk)),e1=nd(m,-.16,.02,0),e2=nd(m,L*.93,.06,agzEg(z.t,1,.93,sk)),cx=tx+(.5-z.uy)*L*.55;dvAdam({x:cx,z:.36,ry:0,hd2:[e1[9],e1[10]-.02,e1[11]],hd:[Math.min(e2[9],cx+.52),e2[10]+.03,e2[11]-.02],eg:.2,bas:.35},dt,[.1,.8,-1]);dvUsta(-.2,.1,-.75,{konus:0});pl(tx,2,2.2,.5+z.cw*.5);
  dmAgiz(m,{t:z.t,c:z.c,can:1,sk,des:z.su&&z.des>.4,bil:z.bil.map((b,i)=>b/z.ih[i])});dmKabza(m,z.kb||0);z.ms=null}};
/* ---------- 5 deneme: karpuz havada, savur; sonra usta kılıcı okur ---------- */
KZF.den={ip:'Karpuz gelince savur',
 B(){const z=KZ;z.og=0;z.dm=null;z.ks=null;z.sv2=null;z.kir=z.ra!=null&&(z.ra<.6||z.ra<.76&&z.ct?.length>0||z.ct?.length>3);z.kun=dvKun(z);z.dq=z.kir?8:dvPuan(z.sn);z.kt=-.35;z.at=0;z.ip=0;kzYaz(KZF.den.ip);kzEl('den')},
 bas(){const z=KZ;z.sv=0;if(z.oku!=null&&z.oku>.4)z.oku=Math.floor(z.oku/2)*2+2},git(x,y){const z=KZ;if(!z.sv&&Math.hypot(x-z.x0,y-z.y0)>32){z.sv=1;kzSavur(Math.atan2(y-z.y0,x-z.x0))}},kal(){if(!KZ.sv)kzSavur(-.5)},tus(c){if(c==='Space')KZ.oku!=null?KZF.den.bas():kzSavur(-.5)},
 /* ilk kılıçta usta tezgâha yatırır, iyisini kötüsünü parmağıyla gösterir */
 okut(dt){const z=KZ,o=z.oku+=dt,i=Math.floor(o/2);if(i>=z.kun.length){(G.ogr.dem??={}).oku=1;return kzSon(z.dq,.05)}if(z.oi!==i){z.oi=i;const k=z.kun[i];ses(k[1]?'altin':'tik');kzYaz(i?'':'“Gel bakalım, ne yapmışız.”');$('kzr').innerHTML=`<div class="dvk"><b class="${k[1]?'i':'k'}">${k[0]}</b></div>`}},
 A(dt){const z=KZ;if(z.oku!=null)return KZF.den.okut(dt);if(z.sv2!=null){z.sv2+=dt;if(!z.ks&&z.sv2>.145){kzKes();if(z.kir){z.kk=.52;ses('kir');ses('celik');kzBuy('Kılıç kırıldı!','k');kzYaz(z.ra<.76?'Demir azdı, ağız kâğıt gibi kaldı':'Çatlaklar birleşti');for(let i=0;i<20;i++)pt(z.ks.p[0],z.ks.p[1],z.ks.p[2],rr(-2,2),rr(0,2.5),rr(-1,2),.6,.05,0xdfe8ee,1,7)}}if(z.ks&&z.sv2>1.5&&!(G.ogr??={}).dem?.oku&&!z.son){z.oku=0;$('kzr').innerHTML='';return}if(z.ks&&z.sv2>.75&&!z.kyz&&G.ogr?.dem?.oku){z.kyz=1;$('kzr').innerHTML=`<div class="dvk">${z.kun.map(k=>`<b class="${k[1]?'i':'k'}">${k[0]}</b>`).join('')}</div>`;ses('tik')}if(z.ks&&z.sv2>3&&!z.son)kzSon(z.dq,.05);return}
  const u=kzKar(z.kt)[3],y=u>.55&&u<1.3;z.kt+=dt*(y?.27:1);if(u>.35&&!z.ip){z.ip=1;kzBuy('Savur!','i');ses('davul')}if(u>1.75){z.kt=-.2;z.ip=0;z.at++;ses('gum');kzYaz('Kaçtı. Usta bir tane daha atıyor')}if(z.at>1&&u>.92)kzSavur(-.5)},
 kam:yu=>KZ.oku!=null?KZF.men.kam(yu):[[yu?-3.2:-2.9,yu?2.3:2.05,yu?4.5:3.85],[yu?-.8:-.6,yu?1.0:1.12,yu?1.55:1.6]],
 ciz(dt){const z=KZ;if(z.oku!=null){const L=dvL(),k=z.kun[Math.min(z.oi||0,z.kun.length-1)],p=dvP(k[2]??.5,.05),u=z.oku%2,v=ys(0,.35,u),b=sin(KAM.Z*7)*.02;dvOcak(.45);dvTabla();const m=nd(I,-L/2,.955,.02);dmAgiz(m,{t:z.t,c:z.c,can:1,sk:dvSk(z),des:z.su&&z.des>.4});dmKabza(m,z.kb||0);
  ek('sil',nd(I,p[0],.957,p[2]-.03),.2,.006,.2,k[1]?0x3ff08a:0xff5a3a,6);kzUsta(-.1+p[0]*.4,-.9,.1,{hd:[p[0]+.02,1.13-v*.05+b,p[2]-.06],hd2:[-L/2+.02,1.03,-.25],eg:.12,bas:.32,basy:0});oyuncu(1.35,0,-.6,-.8,{ben:1,w:0,f:0,bas:.2,eg:.06,...(k[1]&&z.dq>=70?{an:'sevin'}:{})});pl(p[0],1.6,.5,.5);return}
  pl(-.4,3,1.9,.95);pl(3.6,2.7,2.2,.6);kzDenCiz(dt)}};
/* ---------- puan ve künye ---------- */
const DVAG={dov:.5,suv:.17,men:.11,bil:.22};
function dvPuan(s,z=KZ){let a=0,b=0;for(const k in DVAG)if(s[k]!=null){a+=s[k]*DVAG[k];b+=DVAG[k]}return b?a/b*kpC(z?.ra):1}
/* [söz, iyi mi]: en çok üç, önce kusurlar */
function dvKun(z){const l=[],s=z.sn,K=z.ku||{};
 if(z.ra!=null&&s.dov!=null){const r=z.ra;if(r<.6)l.push(['Demiri çok az',0,120,.6]);else if(r>1.6)l.push(['Demiri çok fazla',0,120,.5]);else if(r>1.2)l.push(['Ağır, kol yorar',0,45+(r-1.2)*90,.4]);else if(r<.85)l.push(['Hafif ama narin',0,45+(.85-r)*120,.6])}if(z.cf&&abs(z.cf[0]-z.cf[1])>.14)l.push(['Çatalın bir kolu kısa',0,70,.9]);
 if(z.ct?.length)l.push(['Çatlağı var',0,95,z.ct[0]]);if(K.yanik)l.push(['Demiri yanmış',0,90,.5]);
 if(s.dov!=null){const n=DVN/3|0,P=[0,1,2].map(i=>dvOrt((i<2?z.f.slice(i*n,i*n+n):z.f.slice(2*n)))-1),i=P.map(abs).indexOf(Math.max(...P.map(abs)));if(abs(P[i])>.1)l.push([['Dibi','Ortası','Ucu'][i]+(P[i]>0?' fazla ezilmiş':' kalın kalmış'),0,40+abs(P[i])*120,[.17,.5,.85][i]]);else l.push(['Dengeli dövülmüş',1,s.dov,.5]);if(abs(z.yn)>.25)l.push([z.yn>0&&DVEG[z.md]?'Eğrisi az kalmış':DVEG[z.md]?'Fazla bükülmüş':'Yana kaçık',0,45+abs(z.yn)*40,.92])}
 if(s.suv!=null){const b=abs(z.bk||0);if(b>.18)l.push([b>.5?'Ucu eğri':'Ucu hafif eğri',0,40+b*60,.92]);else l.push(['Suda eğrilmemiş',1,s.suv,.9]);if(z.yms>.25)l.push(['Suyu tutmamış',0,70,.6])}
 if(s.men!=null){const d=z.mo-z.hd_;l.push(d<-.17?['Keskin ama kırılgan',0,50-d*60,.6]:d>.17?['Esnek ama yumuşak',0,50+d*60,.6]:['Suyu yerinde',1,s.men,.35])}
 if(s.bil!=null)l.push(z.yz?.some(Boolean)?['Ağzı yer yer yanık',0,65,Math.max(0,z.yz.findIndex(Boolean))/15]:z.oyo>.13?['Ağzı dalgalı',0,55,.45]:s.bil>=75?[z.ac>.68?'Ağzı kalın, sağlam':z.ac<.32?'Ağzı jilet gibi':'Ağzı keskin',1,s.bil,.7]:['Ağzı kör kalmış',0,60,.7]);
 return l.sort((a,b)=>a[1]-b[1]||b[2]-a[2]).slice(0,3).map(q=>[q[0],q[1],q[3]])}
