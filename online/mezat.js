/* Han mezadı: sahibi bir yıldır dönmeyen kervanın mühürlü odası. Kapı bir nefes açılır, sonra tellal bağırır.
 G.mzt={g,s,son,bit,B,kap,l:[{k:'mal',m,n}|{k:'altin',v}|{k:'har'}|{k:'giy',q}|{k:'cop',a}],ac:[görünenler]} */
let MZT=null,MZX=null,MZK='';
const MZR=[{ad:'Eskici Feride',kad:1,g:{k:0x7a3f6a,bk:0xf0e2c4},l:['Ben tozdan anlarım.','Bu oda beni çağırıyor.']},{ad:'Koca Bahri',s:1.2,g:{k:0x2f5d8c,b:'t',bk:0x8a1f2e,sak:0x2e2018},l:['Benim depom büyük, dert etmem.','Arttırdım. Ne aldığımı bilmiyorum.']},{ad:'Meraklı Nazmi',s:.95,g:{k:0x5f7a34,b:'s',bk:0xf0c860,sak:0xb8b0a4},l:['Para değil, merak meselesi.','Görmeden uyuyamam.']}],
 MZC=['Kırk tane sol terlik','Bir küp kum, etiketli','Yarım kalmış bir mektup','İçi boş, ağır bir sandık','Uyuyan bir kedi','Hiç çalmamış bir davul'],
 MZS2=['Saffet Efendi’nin odası. Hemen dönecekti.','İki kardeşin odası. İkisi de öbürünü bekliyor sandı.','Bir baharatçının odası. Hancı kapıyı koklayıp geçiyor.','Adını yazmayan bir yolcunun odası. Borcunu yazmış.'],
 mztBu=s=>G.mzt&&!G.mzt.bit&&G.mzt.s===s&&G.gun<=G.mzt.son?G.mzt:null,
 mztDeg=(q,s=G.sehir)=>q.k==='mal'?Math.round(fair(s,q.m)*q.n):q.k==='altin'?q.v:0,
 mztAd=q=>q.k==='mal'?`${yu(q.n,q.m)} ${kc(MAL[q.m].ad)}`:q.k==='altin'?'Bir kese altın':q.k==='har'?'Hazine haritası':q.k==='giy'?GIY[q.q.k][1][q.q.i][0]:q.a;
/* odanın içi: çoğu orta, bazısı boş, azı servet */
function mztOda(s,B){const u=Math.random(),kap=u<.4?0:u<.78?1:u<.95?2:3,V=B*[rr(.2,.5),rr(.75,1.25),rr(1.5,2.1),rr(2.8,3.8)][kap],l=[],ms=Object.keys(MAL).filter(m=>!MAL[m].z);let kl2=V;const n=ri(2,3);
 for(let i=0;i<n;i++){const p=i===n-1?kl2:kl2*rr(.35,.6),uy=ms.filter(m=>!l.some(q=>q.m===m)&&fair(s,m)<=p*1.15&&fair(s,m)>=p/8);if(uy.length&&Math.random()<.85){const m=sec(uy),a=Math.max(1,Math.round(p/fair(s,m)));l.push({k:'mal',m,n:a})}else l.push({k:'altin',v:Math.max(3,Math.round(p))});kl2-=p}
 if(kap>0&&Math.random()<.16)l.push({k:'har'});while(l.length<5)l.push({k:'cop',a:sec(MZC.filter(a=>!l.some(q=>q.a===a)))});l.sort(()=>Math.random()-.5);const ac=[0,1,2,3,4].sort(()=>Math.random()-.5).slice(0,2);return{kap,l,ac}}
const mztB=()=>Math.round(kl(60+G.altin*.22,90,1600));
function mztKur(s){if(G.ist.sefer<5||SEH[s]==null||G.mzt&&(G.gun-G.mzt.g<2||mztBu(G.mzt.s))||tvBu(s)||Math.random()>.55)return;const B=mztB();G.mzt={g:G.gun,s,son:G.gun+1,bit:0,B,h:sec(MZS2),...mztOda(s,B)}}
{const _v=varinca;varinca=function(s,...a){const r=_v(s,...a);mztKur(s);if(mztBu(s))setTimeout(()=>{if(G.sehir===s&&mod==='sehir'&&!MZT)haber('Hanın önünde mezat var: sahibi dönmeyen mühürlü oda satılıyor','#ffd35a')},canliS?3800:0);return r}}
/* rakiplerin en çok vereceği: gördüklerine göre tahmin ederler */
function mztRak(o){const go=o.ac.reduce((a,i)=>a+mztDeg(o.l[i]),0),T=o.B*.55+go*.55;return MZR.map(r=>({...r,lim:Math.round(T*rr(.58,1.24)),out:0,t:0}))}
/* ---------- yeri ---------- */
const mztD=(q,x,z)=>[q.x+x*cos(q.r)+z*sin(q.r),q.z-x*sin(q.r)+z*cos(q.r)];
function mztBul(){const hn=YER.find(y=>y.id==='han')||{nx:0,nz:8},h0=isPos(hn),o=YER.filter(y=>y.id!=='mezat').map(isPos);let b=null,bp=1e9;for(const w of[3.2,2.6]){for(let x=h0[0]-30;x<=h0[0]+30;x+=1.5)for(let z=h0[1]-30;z<=h0[1]+30;z+=1.5){if(!yAcik(x,z))continue;for(let k=0;k<4;k++){const q={x,z,r:k*PI/2};let ok=1;for(let a=-w;a<=w&&ok;a+=w/3)for(let c=-3;c<=4.6;c+=.95)if(!yAcik(...mztD(q,a,c))){ok=0;break}if(!ok||o.some(p=>Math.hypot(p[0]-x,p[1]-z)<5.6)||ynYasak(x,z,2)||ynYasak(...mztD(q,1.9,1),1))continue;let d=4.6;while(d<7.8&&yAcik(...mztD(q,0,d+.4))&&yAcik(...mztD(q,.6,d+.4)))d+=.4;q.d=d;const p=Math.hypot(x-h0[0],z-h0[1])+(7.8-d)*5;if(p<bp){bp=p;b=q}}}if(b)break}return b}
function mztAdim(){if(mod!=='sehir'||IC||GR||KG||!G.sehir||!durK.startsWith('sehir'))return;const o=MZT?.o||mztBu(G.sehir);if(!o){if(MZK){MZK='';YER=YER.filter(y=>y.id!=='mezat');KUT=KUT.filter(k=>!k.mz);YAK='';etkKur()}return}
 const k=G.sehir+o.g;if(MZK!==k){MZK=k;KUT=KUT.filter(q=>!q.mz);MZX=mztBul()}if(!MZX)return;
 if(!KUT.some(q=>q.mz)){const[cx,cz]=mztD(MZX,0,-1.5),d=sin(MZX.r)**2>.5,w=[cx,cz,d?1.6:2.1,d?2.1:1.6];w.mz=1;KUT.push(w);YAK=''}
 if(!YER.some(y=>y.id==='mezat')){const[x,z]=mztD(MZX,1.9,1);YER.push({id:'mezat',ad:'Han mezadı',nx:x,nz:z,ry:MZX.r,dg:'Mezada bak',f:mztAga,r:4.2,yok:1});etkKur()}
 for(const w of HALK){const dx=w.x-MZX.x,dz=w.z-MZX.z,u=dx*cos(MZX.r)-dz*sin(MZX.r),v=dx*sin(MZX.r)+dz*cos(MZX.r);if(abs(u)<3.6&&v>-3&&v<(MZT?7:3)){[w.x,w.z]=mztD(MZX,u<0?-4.4:4.4,5+(w.i%3));w.v=0}}
 if(MZT){MZT.kap2=lp(MZT.kap2||0,MZT.acik?1:0,Math.min(1,(KAM.dt||.02)*5));const[a,b]=mztD(MZX,-3.1,3);P.x=a;P.z=b;P.w=0;P.ry=MZX.r+PI-.5}}
{const _s=sehirAdim;sehirAdim=function(dt){_s(dt);mztAdim()}}
function mztKam(v){const q=MZX,dk=innerHeight>innerWidth,k=$('kart').hidden?.1:kl($('kart').offsetHeight/innerHeight,.1,.66),sl=sin(v.Z*.4);let E,T,D;if(MZT.gor==='oda'){D=dk?3.5:3.1;E=[sl*.12,1.9,D-.6];T=[0,1.2-k*D*.62,-1.6]}else{D=Math.min(dk?6.6:5.4,q.d-.7);E=[sl*.5,2.7,D+.6];T=[0,1.45-k*D*.72,.6]}const e=mztD(q,E[0],E[2]),t=mztD(q,T[0],T[2]);return[[e[0],E[1],e[1]],[t[0],T[1],t[1]]]}
/* ---------- çizim ---------- */
function mztSey(m,q,s=1){if(q.k==='mal'){tane(nd(m,-.16,0,.05,.3),q.m,.62*s);if(q.n>1)tane(nd(m,.2,0,-.12,1.1),q.m,.62*s);if(q.n>3)tane(nd(m,0,.42,-.05,.6),q.m,.55*s)}else if(q.k==='altin'){ek('kure',nd(m,0,.17,0),.46,.4,.44,0x7a4a28,12);ek('sil',nd(m,0,.4,0),.17,.05,.17,0xe7c24f,7);for(let i=0;i<7;i++)ek('sil',nd(m,cos(i*2.4)*.34,.01,sin(i*2.4)*.3),.12,.025,.12,0xf2c33a,7)}else if(q.k==='har'){ek('sil',nd(m,-.3,.1,0,.3,0,-1.57),.16,.62,.16,0xe8d4a0,12);ek('sil',nd(m,-.08,.1,.07,.3,0,-1.57),.18,.1,.18,0xb8143a,12)}else{ek('kutu',nd(m,0,0,0,.2),.62,.36,.44,0x8a7a62,5);ek('kutu',nd(m,0,.36,0,.2),.66,.05,.48,0x6a5a48,5)}}
const MZY=[[-.95,-1.1],[.05,-1.0],[1,-1.15],[-.5,-2],[.6,-2.05]];
function mztCiz(){const o=MZT?.o||mztBu(G.sehir),q=MZX,Z=KAM.Z;if(!o||!q||!MZK.startsWith(G.sehir)||Math.hypot(P.x-q.x,P.z-q.z)>44||!YER.some(y=>y.id==='mezat'))return;const M=nd(I,q.x,0,q.z,0,q.r),T=0xb09a7c,A=0x5a3a22;
 // oda
 ek('kutu',nd(M,0,0,-2.8),3.6,2.9,.3,T,1);for(const s of[-1,1]){ek('kutu',nd(M,s*1.75,0,-1.5),.3,2.9,2.9,T,1);ek('kutu',nd(M,s*1.38,0,-.05),1,2.9,.34,T,1)}ek('kutu',nd(M,0,2.3,-.05),2,.6,.34,T,1);ek('kutu',nd(M,0,2.9,-1.45),4,.2,3.3,koyu(T,.8),1);ek('kutu',nd(M,0,.01,-1.4),3.2,.02,2.6,0x6a5442,5);for(let i=0;i<5;i++)ek('kutu',nd(M,-1.6+i*.8,3.1,.05),.42,.34,.3,T,1);
 // kapı
 const a=(MZT?.kap2||0)*1.9;for(const s of[-1,1]){const n=nd(M,s*.88,0,.1,0,s*a);ek('kutu',nd(n,-s*.44,0,0),.86,2.28,.09,A,5);for(const y of[.4,1.7])ek('kutu',nd(n,-s*.44,y,.05),.8,.1,.03,0x3c4248,7)}
 if(a<.2)ek('sil',nd(M,0,1.2,.17,0,1.57),.34,.05,.34,0xb8143a,7);
 // eşyalar
 if(a>.05){pl(...(([x,z])=>[x,1.9,z])(mztD(q,0,-1)),1.1);o.l.forEach((e,i)=>{const[x,z]=MZY[i],n=nd(M,x,.03,z),v=o.ac.includes(i)||MZT?.ac?.includes(i),u=MZT?.uc===i?kl((Z-MZT.ut)/.5):v?1:0;if(v)mztSey(nd(n,0,MZT?.uc===i?sin(Math.min(1,u)*PI)*.35:0,0,MZT?.uc===i?Z*.8:0),e);if(u<1){ek('kap',nd(n,0,.28+u*1.4,u*.6,u*2),.92*(1-u*.5),.66*(1-u*.4),.78*(1-u*.5),[0x6a4a5a,0x4a5a6a,0x5a5a3a][i%3],12)}})}
 // tellal, taşın üstünde
 {const[x,z]=mztD(q,1.9,1);ek('sil',nd(M,1.9,0,1),1,.42,1,0xcab08a,1);const b=MZT?.say||0;koylu(x,.42,z,q.r-(MZT?.gor==='mey'?.35:0)+sin(Z*.5)*.15,2,{s:1.15,k:0x9a1f32,ku:0xe7c24f,b:'s',bk:0x1f6f78,sak:0x3a2a20,ten:1,konus:!MZT||sin(Z*2)>0,kol:-1.6-(MZT?.vur>Z?1.2:0)+sin(Z*3)*.2,dir:-.5,kol2:-.8,dir2:-1.2})}
 // rakipler ve kalabalık
 if(MZT?.gor!=='oda')MZR.forEach((r,i)=>{const[x,z]=MZT?mztD(q,-2.2+i*1.12,1.5-(i===1?.45:0)):mztD(q,-.75+i*1.05,3.1+(i===1?.35:0)),R=MZT?.R?.[i],l=MZT?.lid===i;koylu(x,l?abs(sin(Z*6))*.06:0,z,q.r+(MZT?sin(Z*.6+i)*.25+.15:PI+sin(Z*.5+i)*.3),i,{...r.g,s:(r.s||1)*1.1,kad:!!r.kad,ten:i+1,konus:l,...(R?.out?{kol:-.3,dir:-1.2,bas:.35}:l?{kol:-2.7,dir:-.2}:{kol:-.6,dir:-1.1})})});
 for(let i=0;i<5;i++){const s=i&1?1:-1,[x,z]=mztD(q,s*(3+(i>>1)*.5),1.6+(i>>1)*1.1);if(PS&&planAc(x,z)<.7||KUT.some(k=>!k.mz&&abs(x-k[0])<k[2]+.3&&abs(z-k[1])<k[3]+.3)||MZT&&Math.hypot(x-KAM.E[0],z-KAM.E[2])<2.4)continue;koylu(x,0,z,q.r+PI+s*.7,i+3,{kol:-.6,dir:-1.1,basy:sin(Z*.8+i)*.3,konus:sin(Z+i*2)>.6})}}
{const _c=sehirCiz;sehirCiz=function(...a){_c(...a);if(!GR&&!KG)mztCiz()}}
/* ---------- akış ---------- */
const mztKoy=(b,ic)=>{$('kart').className='';$('kart').innerHTML=`<h2>${b}</h2>${ic}`;$('kart').hidden=false},mztAra=async t=>{if(!canliS)t=Math.min(t,60);await bekle(t)},mztAdm=f=>Math.max(2,f<60?10:f<150?15:f<300?25:f<900?50:100);
async function mztAga(){const o=mztBu(G.sehir);if(!o)return;MZT={o,gor:'mey',R:mztRak(o),lid:-1,ac:[],uc:-1};KN=null;KM=null;KAM.zip=1;mztAdim();hud();try{const f0=Math.max(5,Math.round(o.B*.28/5)*5);
 if(await kart('Han mezadı',`“${o.h}” Bir yıl oldu, gelen yok. Oda, içindekiyle satılıyor.`,[['Kapıdan bir bak',cips(cip('Bedava','i'),cip(`Açılış ${f0} altın`))],['Geç','','alt']]))return;
 MZT.gor='oda';MZT.acik=1;ses('tas_kot');KAM.zip=1;kilit++;hud();mztKoy('İyi bak, kapı kapanıyor!','<div class="mzs"><i></i></div>');await mztAra(4200);MZT.acik=0;ses('vur');await mztAra(500);kilit--;MZT.gor='mey';
 const go=o.ac.map(i=>o.l[i]);if(await kart('Ne gördün?','',[['Mezada gir'],['Bana göre değil','','alt']],[...go.map(q=>[`${q.k==='mal'?kutucuk(q.m):''}<div><b>${mztAd(q)}</b></div>${mztDeg(q)?cip('≈ '+mztDeg(q),'i','altin'):cip('0','k','altin')}`]),['<div><b>3 örtülü yığın</b></div>'+cip('?')]]))return;
 await mztSat(o,f0)}finally{const[a,b]=mztD(MZX,-1,3.4);MZT=null;P.x=a;P.z=b;KAM.zip=1;$('kart').hidden=true;$('kart').className='';hud();kaydet()}}
let mztEl=null;EY.mzt=v=>mztEl?.(+v);
/* pey: her artırışta sayma baştan başlar */
async function mztSat(o,f0){const S=MZT;let f=f0,say=0,t=0,ben=0,soz='“Kim başlatıyor?”',dir=1,ilk=1,son=saatMs();S.R.forEach(r=>r.t=rr(1.2,3));kilit++;hud();
 const hal=r=>r.out?'<small class="mzc">çekildi</small>':cip(...(f/r.lim<.6?['istekli','k']:f/r.lim<.85?['düşünüyor']:['terliyor','i'])),
 yaz=()=>{const a=mztAdm(f),n1=ilk?f:f+a,n2=f+a*3;mztKoy(say?['','Bir…','İki…','Sattım!'][say]:'Han mezadı',`<div class="mzf${S.lid===3?' be':''}"><b>${f}</b><small>${S.lid<0?'açılış':S.lid===3?'Sen öndesin':S.R[S.lid].ad+' önde'}</small></div><div class="mzr">${S.R.map((r,i)=>`<div class="${S.lid===i?'on':''}"><b>${r.ad.split(' ').at(-1)}</b>${hal(r)}</div>`).join('')}</div><p class="mzl">${soz}</p><div class="iki">${B('mzt:1',`${n1} ver`,`class="nar"${S.lid===3||G.altin<n1?' disabled':''}`)}${B('mzt:3',`${n2} ver${cips(cip('▼ Rakip','i'))}`,`class="alt"${S.lid===3||G.altin<n2?' disabled':''}`)}</div>${B('mzt:0','Çekil',`class="alt" style="width:100%;margin-top:8px"${S.lid===3?' disabled':''}`)}`)},
 art=(w,y)=>{f=y;ilk=0;S.lid=w;say=0;t=0;S.vur=KAM.Z+.4;ses('altin');S.R.forEach(r=>r.t=rr(.6,2.7));yaz()};
 mztEl=v=>{if(!dir)return;if(v===0){if(S.lid===3)return;ben=-1;dir=0;return}const a=mztAdm(f),y=v===3?f+a*3:ilk?f:f+a;if(S.lid===3||G.altin<y)return;if(v===3)S.R.forEach(r=>r.lim*=.92);soz='“Yeni bir ses! Güzel bir ses!”';art(3,y)};
 yaz();while(dir){await bekle(90);const n=saatMs(),dt=Math.min(.8,(n-son)/1000);son=n;t+=dt;const a=mztAdm(f),ye=ilk?f:f+a;let dg=0;S.R.forEach(r=>{if(!r.out&&ye>r.lim){r.out=1;dg=1}});
  const i=S.R.map((r,i)=>i).filter(i=>i!==S.lid&&!S.R[i].out&&t>S.R[i].t).sort(()=>Math.random()-.5)[0];if(i!=null){soz=`${S.R[i].ad}: “${sec(S.R[i].l)}”`;art(i,ye);continue}
  const k=t>4.6?3:t>3.5?2:t>2.4?1:0;if(k!==say){say=k;if(k){ses('davul');S.vur=KAM.Z+.4}if(k===3){if(S.lid<0&&S.R.every(r=>r.out)||S.lid<0){dir=0;break}yaz();dir=0;break}dg=1}if(dg)yaz()}
 mztEl=null;await mztAra(700);kilit--;o.bit=1;
 if(ben<0)for(let g=0;g<60;g++){const y0=S.lid<0?f:f+mztAdm(f),y=[0,1,2].filter(i=>i!==S.lid&&S.R[i].lim>=y0);if(!y.length)break;f=y0;S.lid=sec(y)}
 if(S.lid<0){await kart('Mezat bitti','Kimse ses vermedi. Hancı odayı geri mühürledi.',[['Eyvallah']]);return}
 const biz=S.lid===3;if(biz){kazan(-f);paraGit(f)}await mztAcl(o,f,biz)}
/* örtüler tek tek kalkar */
async function mztAcl(o,f,biz){const S=MZT;S.gor='oda';S.acik=1;S.ac=o.ac.slice();KAM.zip=1;kilit++;hud();let top=0;const sr=[...o.ac,...[0,1,2,3,4].filter(i=>!o.ac.includes(i)).sort((a,b)=>mztDeg(o.l[a])-mztDeg(o.l[b]))],kim=biz?'Senin oldu':`${MZR[S.lid].ad} aldı`;ses('tas_kot');await mztAra(700);TVHZ=0;
 for(const i of sr){const q=o.l[i],d=mztDeg(q);if(!S.ac.includes(i)){S.ac.push(i);S.uc=i;S.ut=KAM.Z}top+=d;ses(d>o.B*.5?'zafer':d?'altin':q.k==='har'?'zafer':'kotu');mztKoy(kim,`<div class="mzf be"><b>${mztAd(q)}</b>${q.k==='har'?cip('▲ Hazine','i'):d?cip('+'+d,'i','altin'):cip('0','k','altin')}</div><div class="mzr"><div><b>Ödenen</b>${cip(f,'k','altin')}</div><div><b>Çıkan</b>${cip(top,top>=f?'i':'','altin')}</div></div>${B('tvgec','Çabuk geç','class="alt" style="width:100%"')}`);await tvBek(o.ac.includes(i)?800:1500)}
 kilit--;const k=top-f,cp=cip(`${k>=0?'▲ '+k+' kâr':'▼ '+-k+' zarar'}`,k>=0?'i':'k','altin');if(!biz){await kart(k>0?'Kaçırdın':'İyi ki almadın',k>0?`${MZR[S.lid].ad} odada dans ediyor.`:`${MZR[S.lid].ad} odaya baktı, kapıyı geri kapattı.`,[['Eyvallah']],[['<div><b>Sen alsaydın</b></div>'+cp]]);san('soz',.5);return}
 let sat=0,yk=0;for(const q of o.l){if(q.k==='altin')sat+=q.v;else if(q.k==='har')gzHarEkle(1);else if(q.k==='mal'){const n=Math.min(q.n,Math.max(0,yukM()-yukN()));if(n){malEkle(q.m,n,fair(G.sehir,q.m));yk+=n}sat+=Math.round((q.n-n)*fair(G.sehir,q.m)*.85)}}if(sat){kazan(sat);paraUc()}xpKat(20);if(k>0)san('nam',1);
 await kart(k>=0?'İyi aldın!':'Oda seni aldı',k>=0?'Hancı odaya bir daha baktı. Keşke daha önce baksaydı.':'Hancı “hayırlısı” dedi. Hızlı hızlı dedi.',[['Topla']],[['<div><b>Mezat hesabı</b></div>'+cp],...(yk?[[`<div><b>${yk} yük devene bindi</b></div>`]]:[]),...(sat?[['<div><b>Kesene giren</b><small>altın ve sığmayan mal</small></div>'+cip('+'+sat,'i','altin')]]:[])])}
