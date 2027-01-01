/* Elden ele: alışverişte mal ve altın gözünün önünde el değiştirir.
   elden({al,m,n,p,ne,l,kis}): yandan sahne. al: sen alıyorsun. m mal, n yük, p altın, ne(M): mal yerine çizilecek şey, l son laf, kis: kısa hâli.
   eldenK(para): kısa hâl, kendi gözünden. Kazan() içinden kendiliğinden çalışır, kimseyi bekletmez.
   İkisinde de karşıdaki adamı biz çizmeyiz, insan() içinden pozunu değiştiririz; o yüzden herkesle çalışır. */
let ELD=null,ELK=null,ELS=-9,ELG={g:0,n:{}};
const elW=(e,a,b,y)=>{const s=sin(e.r),c=cos(e.r);return[e.x+s*a+c*b,e.y+y,e.z+c*a-s*b]},el3=(a,b,u)=>a.map((q,i)=>lp(q,b[i],u)),
 elAltin=(p,i,s=1,z=1)=>{ek('sil',nd(I,p[0],p[1],p[2],z?sin(i*2.1)*.25+KAM.Z*z*9:0,i*1.7,0),.14*s,.035*s,.14*s,0xf2b632,7);ek('sil',nd(I,p[0],p[1]+(z?0:.004),p[2],z?sin(i*2.1)*.25+KAM.Z*z*9:0,i*1.7,0),.09*s,.042*s,.09*s,0xd9921c,7)},
 elYigin=(p,n,s=1)=>{for(let i=0;i<n;i++){const k=i%3,a=i*2.1;elAltin([p[0]+sin(a)*.06*s*(k?1:.2),p[1]+Math.floor(i/3)*.042*s,p[2]+cos(a)*.06*s*(k?1:.2)],i,1.15*s,0)}},
 elKese=(p,s=1)=>{const n=nd(I,...p,0,.4,sin(KAM.Z*5)*.05,s);ek('kure',n,.2,.2,.2,0x8a4526,12);ek('sil',nd(n,0,.085,0),.1,.03,.1,0xd9a53c,7);ek('kon',nd(n,0,.1,0),.1,.08,.1,0x8a4526,12)},
 elSay=p=>kl(Math.round(2+Math.sqrt(p)*.55),3,14);
/* kaçıncı kez: aynı kişiyle aynı gün ikinci alışveriş kısa oynar */
function elKis(k){if(ELG.g!==G.gun||ELG.o!==G)ELG={g:G.gun,o:G,n:{}};return(ELG.n[k]=(ELG.n[k]||0)+1)>1}
function elden(o){if(ELD||!canliS||!(o.q||KN)||(o.q||KN).nx==null||IC||GR||KL&&!o.q||!(mod==='sehir'||mod==='yer'&&!YR?.ys))return Promise.resolve(0);
 return new Promise(r=>{const q=o.q||KN,yy=mod==='yer'?yk(q.nx,q.nz):0,n=o.p>0?Math.min(elSay(o.p),o.kis?5:14):0,e=ELD={...o,q,sx:q.sx??q.nx,sz:q.sz??q.nz,y:yy,r:q.ry+PI/2,d:1.72,t:0,h:o.kis?1.9:1,na:n,ses:{},g0:G.altin,r_:r,gor:0,no:{},po:{}};
  /* zaman çizelgesi: M malın eli değiştirmesi, P paranın sayılması */
  const cp=n*.115+.55;if(o.al){e.P=n?.35:-9;e.M=n?e.P+cp+.25:.3;e.son=e.M+1.75}else{e.M=.35;e.P=n?1.75:-9;e.son=n?e.P+cp+1:2.1}if(!o.m&&!o.ne){e.M=-99;e.P=.3;e.son=.3+cp+.9}
  kilit++;$('kart').hidden=true;SH=null;balSil();elYan(e);KAM.zip=1;KAM.dib=0;hud()})}
function eldBit(){const e=ELD;if(!e)return;ELD=null;ELS=KAM.Z;KAM.zip=1;KAM.dib=undefined;kilit--;if(e.p)gA=Math.max(0,e.g0+(e.al?-e.p:e.p));KAM.eld=.6;hud();e.r_(1)}
/* sahne tezgâhın önünde kurulur, tezgâh arkada kalır: önde açık bir yer ara */
function elYan(e){const q=e.q,sr=sin(q.ry),cr=cos(q.ry),yer=(f,s)=>[q.nx+sr*f+cr*s,q.nz+cr*f-sr*s],bos=(x,z)=>mod==='yer'||((!PS||planAc(x,z)>.3)&&!KUT.some(k=>abs(k[0]-x)<k[2]+.3&&abs(k[1]-z)<k[3]+.3)&&!CRP.some(c=>Math.hypot(c[0]-x,c[1]-z)<c[2]+.4));let en=-1,iy=[2.5,0];
 for(const f of Array.isArray(q.f)?q.f:(mod==='yer'?[1.3]:[2.5,2.9,2.1,3.4]))for(const s of[0,.7,-.7,1.4,-1.4]){let k=-abs(s)*.1;for(const[a,b,w]of[[0,-.65,3],[0,.65,3],[1,0,1],[1.8,.2,1],[2.5,.3,1],[3.1,.4,1]])if(bos(...yer(f+a,s+b)))k+=w;if(k>en+.01){en=k;iy=[f,s]}}
 [e.x,e.z]=yer(iy[0],iy[1]-e.d/2);if(mod==='yer')e.y=yk(e.x,e.z)}
{const _k=kamera;kamera=function(dt){const E0=KAM.E.slice(),T0=KAM.T.slice();_k(dt);const e=ELD;if(!e){return}
 e.t+=dt*e.h;const v=KAM,dk=innerHeight>innerWidth,b=RAK?rel(e.x,e.z):0,D=(dk?3.7:2.9)-ys(0,e.son,e.t)*.35,p=elW(e,e.d/2+sin(v.Z*.3)*.06+.2,-D,1.32+b),m=elW(e,e.d/2,0,.92+b);v.E=p;v.T=m;if(e.t>e.son)e.bit=1}}
/* karşıdakinin pozu */
{const _i=insan;insan=function(x,y,z,ry,o){const e=ELD,k=ELK;if(e&&BM===I){if(o.ben){const r=_i(x,y,z,ry,o);e.pel=r;return r}if(abs(x-e.sx)<.35&&abs(z-e.sz)<.35){e.gor=1;return e.nel=_i(e.x,e.y,e.z,e.r-.5,{...o,an:0,e:0,w:0,otur:0,kol:undefined,kol2:undefined,dir:undefined,dir2:undefined,don:0,...e.no})}}
  else if(k&&BM===I&&!o.ben){if(IC&&!k.N&&o.klv===undefined){const E=KAM.E,T=KAM.T,a=Math.atan2(T[0]-E[0],T[2]-E[2]),b=Math.atan2(x-E[0],z-E[2]),f=abs(Math.atan2(sin(a-b),cos(a-b)))+Math.hypot(x-E[0],z-E[2])*.04;if(f<(k.f??.95)){k.f=f;k.ad=[x,y,z,ry]}return _i(x,y,z,ry,o)}
   if(k.N&&k.el&&abs(x-k.N[0])<.06&&abs(z-k.N[2])<.06){const u=k.u;return _i(x,y,z,ry,{...o,e:0,kol2:undefined,hd2:el3([x-cos(ry)*.3,y+.62,z+sin(ry)*.3],k.el,u),kol:o.kol??-.3,dir:o.dir??-.6})}}
  return _i(x,y,z,ry,o)}}
function eldCiz(){const e=ELD,t=e.t,ce=s=>{if(!e.ses[s]){e.ses[s]=1;return 1}},al=e.al,d=e.d,W=(a,b,y)=>elW(e,a,b,y),ph=e.P+.38,n=e.na;
 /* verenin ve alanın el yerleri. N: karşıdaki 0'da durur, biz d'de */
 const N0=[W(.12,.34,.6),W(.12,-.34,.6)],P0=[W(d-.12,-.34,.62),W(d-.12,.34,.62)],nh=[...N0],bh=[...P0];/* [sol,sağ] */
 let NB=0,PB=0,NE=0,PE=0;
 if(e.M>-9){const T=t-e.M,ver=al?0:1;/* T: 0 mal elde yükselir, .45 uzatılır, .8 karşıya geçer, 1.2 yerine konur */
  const kal=ys(-.3,.15,T),uz=ys(.2,.55,T),gec=ys(.55,.8,T),koy=ys(1,1.4,T),bas=al?.36:d-.36,vr=al?.66:d-.66,sn=al?d-.36:.36;
  /* malın yeri: verenin elinde, ortada, alanın elinde, alanın yanında */
  let a=lp(bas,vr,uz),y=lp(.35,.78,kal)+sin(uz*PI)*.05;a=lp(a,sn,gec);y=lerpY(y,.74,gec)+sin(gec*PI)*.07;let b=-.3;
  if(koy>0){if(al){/* biz: koltuk altına */a=lp(a,d-.2,koy);b=lp(b,-.56,koy);y=lp(y,.64,koy)+sin(koy*PI)*.22}else{/* o: yanına yere */a=lp(a,.05,koy);b=lp(b,-.78,koy);y=lp(y,.02,koy)+sin(koy*PI)*.14}}
  const w=W(a,b,y),k=lp(kal,0,0),gz=al?T>-.3:T>-.35;
  if(gz){const dn=e.r+(al?0:PI)+sin(KAM.Z*1.4)*.06,s=.56,m=nd(I,w[0],w[1],w[2],0,dn,0,s*lp(.6,1,ys(-.3,0,T)));if(e.ne)e.ne(m);else{mali(m,e.m);if((e.n||1)>1&&!e.kis)mali(nd(m,.05,.46,-.03,0,.5,0,.8),e.m)}}
  const tut=[-.23,.23].map(q=>elW(e,a,b+q,y+.1)),V=ver?bh:nh,A=ver?nh:bh,vb=ver?[1,0]:[1,0];/* veren iki elle tutar */
  const g1=ys(-.3,.1,T)*(1-ys(.75,1.05,T)),g2=ys(.3,.6,T)*(1-ys(al?9:1.25,al?9.1:1.6,T));
  /* solu sağı: N'in solu +b, bizim solumuz -b */
  const nS=[tut[1],tut[0]],pS=[tut[0],tut[1]];for(let i=0;i<2;i++){if(ver){bh[i]=el3(bh[i],pS[i],g1);nh[i]=el3(nh[i],nS[i],g2)}else{nh[i]=el3(nh[i],nS[i],g1);bh[i]=el3(bh[i],pS[i],g2)}}
  NE+=(ver?g2:g1)*.2;PE+=(ver?g1:g2)*.2;if(T>.62&&ce('gec')){ses('tik')}if(T>1.36&&ce('koy')){ses('vur');if(!al){const f=W(.05,-.78,.06);tz(f[0],f[1],f[2],4,.7)}}
  if(al&&T>1.35)PB=-.12}
 if(n){const T=t-e.P,ac=ys(0,.35,T),bt=n*.115+.38,kp=ys(bt+.25,bt+.6,T),g=ac*(1-kp),ver=al?1:0;/* veren eli üstte, alan avcu altta */
  const mr=.72,Va=al?mr+.07:mr-.07,Aa=al?mr-.1:mr+.1,vp=W(Va,-.36,.98+abs(sin(T*27))*.018*(T<bt?1:0)),ap=W(Aa,-.34,.7);
  /* veren sağ eliyle */if(al){bh[0]=el3(bh[0],vp,g);nh[1]=el3(nh[1],ap,g)}else{nh[1]=el3(nh[1],vp,g);bh[0]=el3(bh[0],ap,ac*(1-ys(bt+.6,bt+1,T)))}
  let dus=0;for(let i=0;i<n;i++){const u=(T-.38-i*.115)/.2;if(u>=1){dus++;if(ce('c'+i))ses('altin')}else if(u>0)elAltin([lp(vp[0],ap[0],u),lp(vp[1]-.04,ap[1]+.05,u*u),lp(vp[2],ap[2],u)],i,1.35,1)}
  if(e.p&&T>.3){const v=Math.round(e.g0+(al?-1:1)*e.p*dus/n);if(v!==e.yz){e.yz=v;const h=$('altin');h.textContent=Math.max(0,v);gA=Math.max(0,v);h.classList.toggle('zip',!al&&dus<n)}}
  if(T>.05&&dus<n)elKese([vp[0],vp[1]+.07,vp[2]],1.05);
  if(dus&&g>.02){const A=al?nh[1]:bh[0];elYigin([A[0],A[1]+.06,A[2]],Math.ceil(dus*(1-kp)));if(Math.random()<.25)pt(A[0]+rr(-.08,.08),A[1]+.12,A[2],0,.35,0,.5,.05,0xffe28a,1,0,0,1)}
  const bk=ac*(1-kp);NE+=.16*bk;PE+=.16*bk;NB+=al?.3*bk:.24*bk;PB+=.26*bk;if(T>bt+.3&&ce('bit')){$('altin').classList.remove('zip');ses('para')}
  if(T>bt+.3){const u=T-bt-.3;NB+=sin(kl(u/.5)*PI)*.32;PB+=sin(kl(u/.5)*PI)*.2}}
 if(t>e.son-1.15&&ce('laf')&&e.l&&!e.kis){const h=W(0,0,2.05);balon(h[0],h[1],h[2],e.l.replace(/[“”]/g,''),2.6+e.l.length*.03,'','eld')}
 e.no={hd:nh[0],hd2:nh[1],bas:NB,basy:0,eg:NE,konus:e.l&&t>e.son-1.1&&sin(KAM.Z*3)>-.4,kas:0};
 const p=W(d,0,0);oyuncu(p[0],p[1],p[2],e.r+PI+.5,{ben:1,w:0,f:0,hd:bh[0],hd2:bh[1],bas:PB,basy:0,eg:PE,e:0});
 if(!e.gor&&t>.25||e.bit)eldBit()}
const lerpY=(a,b,u)=>lp(a,b,u);
/* kısa hâl: karşıdakinin eli uzanır, altınlar senin elinle onunki arasında gider gelir */
function eldenK(p){if(ELD||!canliS||KL||GR||S||KG||TVS||MZT||ES8||abs(p)<1||KAM.Z-ELS<1.4)return;if(ELK&&KAM.Z-ELK.s<.5)return;if(!IC&&(!KN||KN.nx==null||KN.yok||!(mod==='sehir'||mod==='yer')))return;const q=KN;ELK={s:KAM.Z,al:p<0,n:Math.min(8,elSay(abs(p))),u:0,c:{},N:IC?null:[q.nx,0,q.nz,q.ry]}}
function elkCiz(){const k=ELK,t=KAM.Z-k.s,bt=.35+k.n*.09+.3;if(t>bt+.55||!IC&&!KN||ES8||TVS){ELK=null;return}if(IC&&!k.N){if(k.ad)k.N=k.ad;else if(t>.2)ELK=null;return}
 const E=KAM.E,[x,,z]=k.N,y=mod==='yer'&&!IC?yk(x,z):k.N[1],a=Math.atan2(E[0]-x,E[2]-z),g=ys(0,.3,t)*(1-ys(bt,bt+.45,t));k.u=g;k.el=[x+sin(a)*.62,y+.98,z+cos(a)*.62];
 const h0=onum(.2,-.75+.72*g,1.15);elKese(h0,.72);const el=[h0[0],h0[1]+.09,h0[2]],ko=[k.el[0],k.el[1]+.07,k.el[2]];let d=0;
 for(let i=0;i<k.n;i++){const u=(t-.3-i*.09)/.34;if(u>=1){d++;if(!k.c[i]){k.c[i]=1;ses('altin')}continue}if(t<.12)continue;const[b,s]=k.al?[el,ko]:[ko,el],v=kl(u),p=el3(b,s,v);p[1]+=sin(v*PI)*.24;if(u>0)elAltin(p,i,lp(k.al?.55:1,k.al?1:.55,v),1);else if(k.al)elAltin([b[0]+sin(i*2)*.03,b[1]+i*.008,b[2]+cos(i*2)*.03],i,.55,0)}
 if(d&&g>.05)elYigin(k.al?ko:[el[0],el[1]-.05,el[2]],d,k.al?1:.5)}
{const f=function(_c){return function(...a){const r=_c(...a);if(ELD)eldCiz();else if(ELK)elkCiz();return r}};sehirCiz=f(sehirCiz);yerCiz=f(yerCiz);icCiz=f(icCiz)}
/* kısa hâli kazan() çağırır; iki boyutlu uçan altınlar sahneyle üst üste binmesin */
{const _u=paraUc;paraUc=function(){if(KAM.Z-ELS<1.4)return;if(ELK)setTimeout(_u,650);else _u()};const _g=paraGit;paraGit=function(n){if(KAM.Z-ELS<1.4)return;_g(n)}}
/* tezgâhta tek satırlık alışverişler için */
const elMal=(al,m,n,p)=>elden({al,m,n,p,kis:elKis(KN?.id||m)}),elEkmek=p=>elden({al:1,p,kis:elKis('ekmek'),ne:M=>{for(let i=0;i<3;i++){const n=nd(M,(i-1)*.26,.14+(i===1?.16:0),0,0,.2*i,0);ek('kure',n,.3,.24,.62,0xd08a3c,12);for(const q of[-.14,0,.14])ek('kure',nd(n,0,.1,q,.2),.2,.05,.05,0xf0c988,12)}ek('kutu',nd(M,0,.02,0),.95,.05,.6,0xa8713c,5)}});
/* dokununca sona atla */
addEventListener('pointerdown',()=>{if(ELD&&ELD.t>.25)eldBit()},true);addEventListener('keydown',e=>{if(ELD&&ELD.t>.25&&['KeyE','Space','Enter','Escape'].includes(e.code)){e.stopPropagation();e.preventDefault();eldBit()}},true);
/* çarşı pazarlığı: anlaşınca kart kapanır, sahne oynar */
{const _s=pzSon;pzSon=function(f){const z=PZ;if(!z.m||!KN||IC||MH)return _s(f);const p=Math.max(0,Math.round(f)*z.n-pzT(z));elden({al:z.al,m:z.m,n:z.n,p,l:z.sonl,kis:elKis(KN.id)}).then(v=>{if(!v)return _s(f);SH=null;MH=null;pzBit(f)})}}

/* karakterin kendi eli ve kısa yeni: kol uzamaz, dirsekte biter. p avucun yeri; yen rx,ry,rz ile döner (0: yukarı) */
function biEl(p,rx=0,ry=0,rz=0,S=1.3,us){const D=MO.i,k=KFT[G.gy.kaftan],c=sakR(us?us[1]:k[1]),ten=us?us[2]??1:1,L=D.b.lowerarml,m=nd(I,p[0],p[1],p[2],rx,ry,rz,S),r=nd(nd(m,0,.215,0),0,0,0,0,0,-PI/2);imk('klM',-1,nd(r,-L[0],-L[1],-L[2]),c,18+ten);const e=us?koyu(c,.8):k[2];ek('sil',nd(m,0,.075,0),.125,.035,.125,e,12);ek('kure',nd(m,0,.195,0),.215,.12,.215,c,12)}

/* kilimdeki müşteri: malı kilimden alır, koltuğuna sokar, altını tasa sayar, malla gider */
function klVer(o,k,c,Z){const t=Z-c.s,g=nd(I,c.x,0,c.z,0,o.r+PI),yr=(x,y,z)=>{const m=nd(g,x,y,z);return[m[9],m[10],m[11]]},al=c.ph==='al',a0=c.yer||klY(o,0,.9),t1=al?t:9,u=ys(.1,.6,t1),v=ys(.6,.95,t1),on=yr(0,.72,.5),kt=yr(.42,.66,.16);let p=el3([a0[0],.12,a0[1]],on,u);p[1]+=sin(u*PI)*.35;p=el3(p,kt,v);
 if(!(c.ph==='git'&&t>1.75)){const m=nd(I,...p,0,o.r+(al?0:PI*.8),0,.52);if(k.mal?.includes('eski')&&c.oz)eskiHali(m,1);else{mali(m,c.m);if(c.n>1)mali(nd(m,.05,.46,0,0,.5,0,.8),c.m)}}
 if(!al)return;const n=c.na,ts=klY(o,1.5,1.72),tp=[ts[0],.2,ts[1]],h=yr(-.3,.95,.55);for(let i=0;i<n;i++){const w=(t-1-i*.1)/.36;if(w>=1){if((c.ds||0)<=i){c.ds=i+1;ses('altin');k.tas=Math.min(30,(k.tas||0)+1)}}else if(w>0){const q=el3(h,tp,w);q[1]+=sin(w*PI)*.3;elAltin(q,i,1.35,1)}}}
/* kilimde satış: çarşıdaki sahnenin aynısı, kilimin önünde. Müşteri altını eline sayar */
const klEl=(c,p,l,y=klY(KL.o,0,2.75))=>elden({m:c.oz?undefined:c.m,ne:c.oz?M=>KL?.mal?.includes('eski')?eskiHali(M,1):mali(M,c.m):undefined,n:c.n,p,l,kis:elKis('kilim'),q:{nx:KL.o.x,nz:KL.o.z,ry:KL.o.r,sx:y[0],sz:y[1],f:[2.6,2.9]}});
function klTas(o,k){const n=k.tas||0;if(!n&&!k.n)return;const[x,z]=klY(o,1.5,1.72),m=nd(I,x,.05,z);ek('sil',m,.46,.06,.46,0x5a2f1a,7);ek('sil',nd(m,0,.05,0),.56,.05,.56,0x7a4326,12);for(let i=0;i<n;i++){const a=i*2.4,r=.17*Math.sqrt((i%10)/10);elAltin([x+sin(a)*r,.13+Math.floor(i/10)*.045,z+cos(a)*r],i,1,0)}}
