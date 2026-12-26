/* Veriş: ödül, hediye ve borç elden ele. Çarşıda altın sayılır, burada ağzı bağlı kese el değiştirir.
   ver(adım[],{k,l,yer,kim,kal,sv}): sahne biter, söz döner. İçeride de dışarıda da çalışır.
   adım {v:1 biz veririz 0 o verir, t:'kese|mektup|kagit|resim|berat|hali|mal|ekmek|cop', m mal, p altın, son:'koyun|koy|kaldir|ac|oku'}
   {t:'bol'} çetele ikiye bölünür, {t:'bir'} yarımlar birleşir, {t:'muhur'} mühür basılır.
   k: aynı gün ikinci kez kısa. l: son laf. yer: içerideki kişinin yeri. kim: kişiyi biz çizeriz. kal: arkadaki halk. sv: karşıdaki sevinir */
let VRS=null;
const vrSure={bol:1.75,bir:1.5,muhur:1.35},vrYer={han:[.1,-1.55],divan:[0,.55]};
function ver(ad,o={}){const ic=!!IC,dis=mod==='sehir'||mod==='yer'&&!YR?.ys;if(VRS||ELD||!canliS||GR||KL||KG||TVS||MZT||ES8||S||!ic&&!dis||!ic&&!o.kim&&(!KN||KN.nx==null))return Promise.resolve(0);
 return new Promise(r=>{const kis=o.k&&elKis('v'+o.k),e=VRS={...o,kis,ad:kis?ad.filter(a=>a.t!=='bol'&&a.t!=='bir'):ad,d:2,t:0,h:o.hz||(kis?1.8:1),i:0,ses:{},ic,g0:G.altin,ga:G.altin,r_:r,no:{},y:0};let t=.3;if(o.duz)t=.12;for(const a of e.ad){a.s=t;if(!a.u)a.u=vrSure[a.t]||(a.son==='ac'||a.son==='oku'?2.5:a.son==='kaldir'?2:1.65);t+=a.u*.94}e.eyv=o.duz?99:t;e.son=o.duz?t+.05:t+(e.sv?1.35:1.05);
  if(ic){const E=KAM.E,T=KAM.T,L=Math.hypot(T[0]-E[0],T[2]-E[2])||1,f=[(T[0]-E[0])/L,(T[2]-E[2])/L],c=vrYer[IC.t2]||[E[0]+f[0]*2.75,E[2]+f[1]*2.75];e.E0=E.slice();e.r=IC.t2==='han'||IC.t2==='divan'?0:Math.atan2(-f[1],f[0]);if(IC.t2==='han'||IC.t2==='divan')e.r=PI/2;e.x=c[0]-sin(e.r)*e.d/2;e.z=c[1]-cos(e.r)*e.d/2;e.f=.95;if(o.yer)e.n=o.yer}
  else{const q=o.kim?{nx:P.x-sin(P.ry)*1.2,nz:P.z-cos(P.ry)*1.2,ry:P.ry}:KN;e.q=q;[e.sx,e.sz]=o.sy||[q.nx,q.nz];e.r=q.ry+PI/2;elYan(e)}
  kilit++;$('kart').hidden=true;SH=null;balSil();KAM.zip=1;KAM.dib=0;hud()})}
function vrBit(){const e=VRS;if(!e)return;VRS=null;ELS=KAM.Z;KAM.zip=1;KAM.dib=undefined;KAM.eld=.6;kilit--;gA=e.od?G.altin:Math.max(0,G.altin+e.ad.reduce((s,a)=>s+(a.p?a.v?-a.p:a.p:0),0));$('altin').classList.remove('zip');hud();e.r_(1)}
{const _k=kamera;kamera=function(dt){_k(dt);const e=VRS;if(!e)return;e.t+=dt*e.h;const v=KAM,dk=innerHeight>innerWidth,b=RAK&&!e.ic?rel(e.x,e.z):0,kx=e.kx=lp(e.kx||0,e.ad[0]?.b==='kalk'&&e.t<(e.jo==='gel'?1.7:9)?1:0,Math.min(1,dt*3.2)),D=(e.ic?dk?3.75:2.9:dk?4:3)+kx*(dk?1.1:.7)+(e.kal?dk?1.5:1:0)-ys(0,e.son,e.t)*.3;v.E=elW(e,e.d/2+sin(v.Z*.3)*.05+.15+kx*.55,-D,(e.kal?1.95:IC?.t2==='han'?1.75:1.45)+b);v.T=elW(e,e.d/2-(e.kal?.3:0)+kx*.55,0,(e.kal?1.12:1)+b);if(e.t>e.son)e.bit=1}}
/* içeride kim vereceğini gözümüzün önündeki kişiden anlarız, dışarıda KN'den */
{const _i=insan;insan=function(x,y,z,ry,o){const e=VRS;if(!e&&ELD&&BM===I&&!o.ben&&vrOn(x,z)&&!(abs(x-ELD.sx)<.35&&abs(z-ELD.sz)<.35)&&Math.hypot(x-ELD.x,z-ELD.z)>.1)return{el:[I,I]};if(!e||BM!==I||o.vr)return _i(x,y,z,ry,o);if(o.ben)return e.ic&&!o.vrb?{el:[I,I]}:_i(x,y,z,ry,o);let bu=0;
  if(!e.kim){if(e.ic){if(e.n)bu=Math.hypot(x-e.n[0],z-e.n[1])<.3;else{const E=e.E0,a=Math.atan2(sin(e.r+PI/2),cos(e.r+PI/2)),b=Math.atan2(x-E[0],z-E[2]),f=abs(Math.atan2(sin(a-b),cos(a-b)))+Math.hypot(x-E[0],z-E[2])*.04;if(f<e.f){e.f=f;e.a_=[x,z]}bu=e.a_&&e.t>.02&&Math.hypot(x-e.a_[0],z-e.a_[1])<.3}}else bu=abs(x-e.sx)<.35&&abs(z-e.sz)<.35}
  if(bu){e.gor=1;return _i(e.x+sin(e.r)*(e.nx||0),e.y+(e.ny||0),e.z+cos(e.r)*(e.nx||0),e.r-.4-(e.nr||0),{...o,an:0,e:0,w:0,otur:0,kol:undefined,kol2:undefined,dir:undefined,dir2:undefined,ac:undefined,ac2:undefined,don:0,...e.no})}if(vrOn(x,z))return{el:[I,I]};return _i(x,y,z,ry,o)}}
/* eşyalar. M'nin x'i kameradan öteye, z'si karşıdan bize doğru */
const vrKagit=(M,w=.34,y=.44,c=0xe6d3a2)=>{ek('kutu',nd(M,0,-y/2,0),.018,y,w,c,12);for(const q of[-1,1])ek('sil',nd(M,0,q*y/2-.018,-w/2,1.57),.045,w,.045,0xc9ae74,12)},
 vrMum=(M,s=1)=>{ek('sil',nd(M,-.012,0,0,0,0,1.57),.12*s,.03,.12*s,0xb0182c,17);ek('sil',nd(M,-.03,0,0,0,0,1.57),.075*s,.02,.075*s,0xd8384a,17)},
 vrKalp=(M,s,c=0xe8345a)=>{for(const q of[-1,1])ek('kap',nd(M,0,-.09*s,0,q*.62),.115*s,.21*s,.125*s,c,17)};
function vrEsya(a,M,u,e){const t=a.t;
 if(t==='kese'){const p=[M[9],M[10]+.13,M[11]];elKese(p,a.p>=200?1.75:1.45)}
 else if(t==='mektup'){const m=nd(M,0,.17,0);ek('kutu',nd(m,0,-.13,0),.03,.26,.42,0xe8d6a8,12);for(const q of[-1,1])ek('kutu',nd(m,-.017,.045,q*.1,q*.5),.008,.012,.24,0xb39a62,12);vrMum(nd(m,-.018,-.01,0),1.1)}
 else if(t==='kagit'){const m=nd(M,0,.22,0);vrKagit(m);for(let i=0;i<3;i++)ek('kutu',nd(m,-.012,.02-i*.07,.03),.006,.018,.2-i*.03,0x6a5038);if(a.m)mali(nd(m,-.05,.1,0,0,0,0,.2),a.m)}
 else if(t==='resim'){const m=nd(M,0,.24,0);vrKagit(m,.4,.5,0xe8d2a0);const f=nd(m,-.012,.05,0);ek('sil',nd(f,0,0,0,0,0,1.57),.2,.012,.2,0xc98a5c,12);ek('kutu',nd(f,-.008,.075,0),.012,.055,.23,0x8a1c2a,12);for(const q of[-1,1]){ek('kure',nd(f,-.01,.02,q*.04),.012,.025,.022,0x1c1410);ek('kutu',nd(f,-.012,-.035,q*.035,q*-.35),.012,.022,.08,0x1c1410);if(a.v){ek('kutu',nd(m,-.03,.02,0,q*.75),.012,.035,.5,0xc01c30)}}ek('kutu',nd(m,-.012,-.15,0),.006,.03,.26,0x4a3020)}
 else if(t==='berat'){const m=nd(M,0,.27,0);vrKagit(m,.44,.54,0xead7a6);for(let i=0;i<3;i++)ek('sil',nd(m,-.012,.14-i*.012,-.05+i*.05,0,0,1.57),.1-i*.015,.012,.1-i*.015,[0xd9a53c,0xf2c860,0xd9a53c][i],7);for(let i=0;i<3;i++)ek('kutu',nd(m,-.012,.0-i*.05,0),.006,.014,.28,0x6a5038);vrMum(nd(m,-.012,-.19,.1),1.15)}
 else if(t==='hali'){const ac=ys(0,1,u),L=.95*ac,m=nd(M,0,.12,0);for(let i=0;i<8;i++){if(i/8>ac)break;const k=Math.min(1,ac*8-i),y=-(i+.5)*.119;ek('kutu',nd(m,0,y+.06,0),.03,.119*k,.8,i%7===0?0x7a5a3a:i%2?0x9a4a44:0x8a3a3c,12);if(i>0&&i<7){ek('kutu',nd(m,-.018,y+.06,0,.785),.008,.07,.07,0xc9a86a,12);for(const q of[-1,1])ek('kutu',nd(m,-.018,y+.06,q*.24,.785),.008,.045,.045,0x4a6a72,12);for(const q of[-1,1])ek('kutu',nd(m,-.017,y+.06,q*.36),.008,.119,.035,0xc9a86a,12)}}
  ek('sil',nd(m,0,.06-L,-.4,1.57),lp(.24,.06,ac),.8,lp(.24,.06,ac),0x8a3a3c,12);if(ac<.1)for(const q of[-1,1])ek('sil',nd(m,0,.06,q*.2-.02,1.57),.255,.04,.255,0xc9a86a,12)}
 else if(t==='ekmek')for(let i=0;i<3;i++)ek('kure',nd(M,0,.1+(i===1?.12:0),(i-1)*.2),.28,.2,.34,0xd08a3c,12);
 else if(a.m){const s=.56*lp(.6,1,ys(0,.25,a.T));mali(nd(M,0,0,0,0,sin(KAM.Z*1.4)*.06,0,s),a.m);if(a.n>1)mali(nd(M,.03,.26,-.02,0,.5,0,s*.8),a.m)}}
/* çetele: çentikli çubuk, boyuna iki yarım. s: alt 0, üst 1 */
const vrCop=(M,s,al=0)=>{ek('kutu',nd(M,0,s?.032:-.032,0),.085,.058,.68,al?0xf2c860:s?0xb98a54:0xa87844,al?7:5);for(let i=0;i<5;i++)ek('kutu',nd(M,-.01,s?.012:-.012,-.2+i*.1),.085,.03,.026,0x3a2214)};
function vrCiz(){const e=VRS,t=e.t,ce=(a,s)=>{const k=a.s+s;if(!e.ses[k]){e.ses[k]=1;return 1}},d=e.d,W=(a,b,y)=>elW(e,a,b,y);
 const nh=[W(.12,.34,.6),W(.12,-.34,.6)],bh=[W(d-.12,-.34,.62),W(d-.12,.34,.62)];let NE=0,PE=0,NB=0,PB=0,ny=0,py=0,nk=0;
 const tut=(v,i,p,g)=>{const l=v?bh:nh;l[i]=el3(l[i],p,g)};
 for(const a of e.ad){const T=a.T=t-a.s;if(T<0||T>a.u)continue;const v=a.v?1:0,X=q=>v?d-q:q;/* X: verenden uzaklık */
  if(a.t==='jst'){jsCiz(e,a,T,nh,bh,W,ce);continue}
  if(a.t==='bol'||a.t==='bir'){const bol=a.t==='bol',gl=ys(0,.4,T),ay=bol?ys(.8,1.02,T):1-ys(.45,.7,T),gt=bol?ys(1.15,1.6,T):0,gz=bol?gl:1,al=!bol&&T>.7,sar=bol&&T<.8?sin(T*50)*.012*ys(.45,.8,T):0;
   if(bol&&T>.86&&ce(a,'c')){ses('vur');ses('tik');for(let i=0;i<7;i++){const p=W(d/2,-.1,1);pt(p[0],p[1],p[2],rr(-.7,.7),rr(.4,1.4),rr(-.7,.7),.5,.035,0xd9a86a,1,5)}}if(al&&ce(a,'c')){ses('zafer');for(let i=0;i<12;i++){const p=W(d/2+rr(-.3,.3),-.1,1.05);pt(p[0],p[1],p[2],rr(-.5,.5),rr(.3,1.2),rr(-.5,.5),.7,.05,0xffe28a,1,1,0,1)}}
   for(const s of[0,1]){const yn=s?1:-1,g0=bol?0:1-ys(0,.35,T),ic=Math.max(gt,g0),A=lp(d/2+yn*ay*.4,s?d-.18:.18,ic),y=lp(1+yn*ay*.05+sar,.72,ic),b=-.3*(1-ic)-.1*ic,m=nd(I,...W(A,b,y),yn*ay*-.35+(ic?ic*1.2*yn:0),e.r,0,1.45*(1-ic*.5));if(gz>.05&&ic<.97)vrCop(m,s,al);const el=W(A+yn*(.44-.2*ay),b-.02,y);tut(s,s?0:1,el,gz*(bol?1:1))}
   NE+=.1*gl;PE+=.1*gl;if(al)ny=py=abs(sin((T-.7)*9))*.03;continue}
  if(a.t==='muhur'){/* kâğıt karşıdakinin elinde, mühür iner */const vur=T<.75?ys(.3,.7,T)-0:1-ys(.85,1.15,T),p=W(.92,-.4,.72),m=nd(I,...p,0,e.r,0,1.25);vrEsya({t:'berat'},m,1,e);tut(0,0,W(.62,-.36,.85),1);const h=W(1.02,-.52,lp(1.6,1.02,T<.75?Math.pow(vur,3):vur));ek('sil',nd(I,h[0],h[1]-.09,h[2]),.13,.14,.13,0x8a5a34,5);ek('kure',nd(I,h[0],h[1]+.03,h[2]),.12,.12,.12,0xd9a53c,7);tut(0,1,h,ys(0,.25,T));if(T>.7&&ce(a,'m')){ses('gum');KAM.sar=.12;for(let i=0;i<9;i++)pt(h[0],h[1]-.15,h[2],rr(-.8,.8),rr(.2,.8),rr(-.8,.8),.4,.04,0xd8384a,1,4)}NE+=.18;continue}
  const by=a.t==='mal'||a.t==='hali'||a.t==='ekmek',kal=ys(0,.28,T),uz=ys(.3,.62,T),gec=ys(.68,.95,T),sn=a.son||(by?'koy':'koyun'),k=ys(1.12,1.5,T),bas=by?.36:.3,on=by?.36:.36;
  let q=lp(bas,d/2-.12,uz);q=lp(q,d-on,gec);let y=lp(by?.35:.62,by?.78:.86,kal)+sin(uz*PI)*.05,b=by?-.2:-.4,sc=by?1.45:1.4,ac=0,gz=T>.02,rx=0;
  if(gec>0&&gec<1){y+=sin(gec*PI)*.05}if(a.t==='kese'&&T>.95){const w=T-.95;y-=Math.exp(-w*7)*Math.abs(sin(w*16))*.13}
  let tk=1;/* alan ne kadar tutuyor */
  if(sn==='koyun'){q=lp(q,d-.17,k);y=lp(y,.72,k);b=lp(b,-.08,k);sc=1.4-1.1*k;gz=gz&&k<.96;tk=1-ys(1.45,1.65,T)}
  else if(sn==='koy'){q=lp(q,d-.02,k);b=lp(b,-.72,k);y=lp(y,.02,k)+sin(k*PI)*.16;tk=1-ys(1.35,1.6,T);if(k>.98&&ce(a,'y')){ses('vur');const f=W(X(d-.02),-.72,.05);tz(f[0],f[1],f[2],4,.7)}}
  else if(sn==='kaldir'){q=lp(q,d-.14,k);y=lp(y,1.9,k)+sin(k*PI)*.1;b=lp(b,-.22,k);sc=lp(1.45,2.1,k);q=lp(q,d-.02,k)}
  else if(sn==='ac'){y=lp(y,1.02,k);ac=kl((T-1.25)/.6);q=lp(q,d/2+.04,k);b=lp(b,-.5,k);sc=lp(1.45,1.25,k)}
  else if(sn==='oku'){y=lp(y,.72,k);q=lp(q,d/2+.02,k)+sin(T*3)*.006;b=lp(b,-.42,k);sc=1.4+.3*k;const s2=ys(2.05,2.4,T);y=lp(y,.72,s2);q=lp(q,d-.17,s2);sc=lp(sc,.3,s2);gz=gz&&s2<.95;tk=1-s2;if(v?1:0)NB+=.2*k*(1-s2);else PB+=.12*k*(1-s2)}
  const m=nd(I,...W(X(q),b,y),rx,e.r,0,sc);if(gz)vrEsya(a,m,ac,e);
  if(T>.8&&ce(a,'g')){ses(a.t==='kese'?'altin':'tik');if(a.t==='kese'){const p=W(X(q),b,y+.2);for(let i=0;i<6;i++)pt(p[0],p[1],p[2],rr(-.35,.35),rr(.3,.9),rr(-.35,.35),.5,.045,0xffe28a,1,1.5,0,1)}}
  if(a.t==='kese'&&T>1.02&&ce(a,'g2')){ses('para');if(a.p){a.b0=e.ga;e.ga=Math.max(0,e.ga+(v?-a.p:a.p));$('altin').classList.toggle('zip',!v)}}
  if(a.b0!=null){const n=Math.round(lp(a.b0,e.ga,kl((T-1.02)/.5)));$('altin').textContent=n;gA=n}
  /* eller: büyük şeyler iki elle, küçükler yakın elle */
  const w=by?.21:.02,hy=y+(by?a.t==='hali'?.17:.1:a.t==='kese'?.05:.05),g1=kal*(1-ys(.92,1.2,T)),g2=ys(.45,.68,T)*tk,yk2=v?0:1,al=v?1:0;
  const pn=W(X(q),b-w,hy),pf=W(X(q),b+w,hy);
  if(a.t==='hali'){for(const s of[0,1]){const vz=(s?1:-1)*.36;const pp=W(X(q)+vz*(ac>0||1?1:0),b-.04,hy);/* halı bize doğru enli durur, uçlarından tutulur */tut(v,s?1:0,pp,g1);tut(1-v,s?0:1,pp,g2)}}
  else{tut(v,v?0:1,pn,g1);tut(1-v,v?1:0,pn,g2);if(by||sn==='kaldir'||sn==='oku'){tut(v,v?1:0,by?pf:pn,g1*(by?1:0));tut(1-v,v?0:1,pf,g2)}}
  const eg1=.2*uz*(1-ys(.95,1.3,T)),eg2=.17*g2*(sn==='kaldir'||sn==='ac'?0:1);if(v){PE+=eg1;NE+=eg2}else{NE+=eg1;PE+=eg2}
  if(sn==='kaldir'&&k>.6){const j=abs(sin((T-1.3)*8))*.13;if(v)ny=j;else py=j;if(ce(a,'z'))ses('zafer')}}
 /* eyvallah: el göğse, hafif eğilme */
 const T=t-e.eyv,g=ys(0,.3,T)*(1-ys(.75,1,T)*.6);if(T>0){if(e.sv){ny=Math.max(ny,abs(sin(T*7.5))*.16);nh[0]=el3(nh[0],W(.1,.34,1.55+ny),ys(0,.25,T));nh[1]=el3(nh[1],W(.1,-.34,1.55+ny),ys(0,.25,T))}else{nh[1]=el3(nh[1],W(.27,-.04,.74),g);NE+=.26*g;NB+=.15*g}bh[0]=el3(bh[0],W(d-.27,-.04,.74),g);PE+=.24*g;PB+=.15*g;
  if(e.sv&&ce({s:'son'},'s')){ses('zafer')}if(e.l&&!e.kis&&ce({s:'son'},'l')){const h=W(0,0,2.05);balon(h[0],h[1],h[2],e.l.replace(/[“”]/g,''),2.4+e.l.length*.03,'','eld')}}
 const kt=e.ad.find(a=>a.son==='kaldir'),k0=e.sv?e.eyv:kt?kt.s+1.3:null;/* kalpler */if(k0!=null&&t>k0)for(let i=0;i<(e.kal?9:3);i++){const u=((t-k0)*.75-i*(e.kal?.13:.24));if(u<0||u>1)continue;const p=W((e.kal?-1.6+h(i)*2.2:-.12+i*.27),(e.kal?h(i+4)*1.1-.3:-.3),1.75+u*.9+sin(u*6+i)*.03);vrKalp(nd(I,...p,sin(u*5+i)*.25,e.r),(1.35+h(i+2)*.6)*Math.min(1,u*6)*(1-ys(.75,1,u)))}
 if(!e.duz)e.no={hd:nh[0],hd2:nh[1],eg:NE,bas:NB,basy:0,konus:e.l&&T>0&&sin(KAM.Z*3)>-.4,kas:e.sv&&T>0?1:0};
 if(e.kim){e.gor=1;const p=W(0,0,0),q=e.kim;insan(p[0],p[1]+ny,p[2],e.r-.4,{...KIMV(q.i||0),...q,vr:1,...e.no,otur:0})}if(!e.duz)e.ny=ny;
 for(let i=0;i<(e.kal||0);i++){const a=[-.75,-.1,.65,-1.2,.2,1.5,-.6,.9,1.9][i]+h(i)*.15,b=[.75,1.05,.95,1.5,1.95,1.35,2.2,2,2.1][i],z=k0!=null&&t>k0+i*.07,j=z?abs(sin((t-k0)*7+i*1.3))*.2:0,p=W(a,b,j+(e.ic?0:0));insan(p[0],p[1],p[2],e.r-1.35+a*-.0+h(i)*.3,{...KIMV(i+2),vr:1,s:i%4===3?.74:1,...(z?{kol:-2.7+sin(KAM.Z*9+i)*.3,kol2:-2.7-sin(KAM.Z*9+i)*.3,dir:-.2,dir2:-.2}:{kol:-.4,dir:-.7,bas:sin(KAM.Z*2+i)*.06})})}
 const bz=e.bz||{},p=W(d-(bz.x||0),0,0);oyuncu(p[0],p[1]+py,p[2],e.r+PI+.45+(bz.ry||0),{ben:1,vrb:1,w:0,f:0,hd:bh[0],hd2:bh[1],bas:PB,basy:0,eg:PE,e:0,...bz.w!==undefined?{w:bz.w,f:bz.f,eg:bz.eg,bas:bz.bas,basy:bz.basy,kas:bz.kas,don:bz.don}:{}});
 if(!e.gor&&t>.35||e.bit)vrBit()}
const KIMV=i=>{const q=KOY[i%5];return{k:q[0],bk:[0xf4ecd8,0xe0a93b,0xf0d2a4,0x3aa39d,0xf4ecd8,0xd98050][i%6],b:i%2?'t':'s',ten:i%4,kad:i%3===1,ku:0xe8d6ae,sak:i%3===2?0x5a4030:undefined}};
/* sahnenin önünden ve içinden geçen yolcu, deve, yük bu sırada çizilmez */
const vrOn=(x,z)=>{const e=VRS||ELD;if(!e||e.ic)return 0;const dx=x-e.x,dz=z-e.z,a=sin(e.r)*dx+cos(e.r)*dz,b=cos(e.r)*dx-sin(e.r)*dz;return a>-2.6&&a<e.d+1.8&&b>-7&&b<(e.kim?e.kal?3:1.6:KL?.9:-.55)};
{const _d=deve;deve=function(x,y,z,...a){return(VRS||ELD)&&BM===I&&vrOn(x,z)?undefined:_d(x,y,z,...a)}}
{const f=_c=>function(...a){let r;if(VRS&&!VRS.ic){const E=ek;ek=(s,m,...q)=>vrOn(m[9],m[11])&&m[10]<3.2?0:E(s,m,...q);try{r=_c(...a)}finally{ek=E}}else r=_c(...a);if(VRS)vrCiz();return r};sehirCiz=f(sehirCiz);yerCiz=f(yerCiz);icCiz=f(icCiz)}
addEventListener('pointerdown',e=>{if(VRS&&VRS.t>.25)vrBit()},true);addEventListener('keydown',e=>{if(VRS&&VRS.t>.25&&['KeyE','Space','Enter','Escape'].includes(e.code)){e.stopPropagation();e.preventDefault();vrBit()}},true);

/* ---------- kısa yollar ---------- */
const HANY=()=>IC?.t2==='han'?[IC.hx,IC.hz]:null,KTP={i:1,kad:0,b:'s',bk:0xf4f0e4,k:0x2f4a6a,sak:0x4a3a2c},ULK={i:2,kad:0,b:'t',bk:0xb8143a,k:0x3f7a4a,sak:0};
/* han işi: önce kanıt, sonra kese */
const vrIsAl=q=>ver([{v:0,...(q.t==='mektup'?{t:'mektup'}:q.t==='mal'?{t:'kagit',m:q.mal,son:'oku'}:{t:'resim',son:'oku'})}],{k:'is',yer:HANY()}),
 vrIsVer=q=>ver([{v:1,...(q.t==='mektup'?{t:'mektup',son:'oku'}:q.t==='mal'?{t:'mal',m:q.mal,n:q.n}:{t:'resim'})},{v:0,t:'kese',p:q.od}],{k:'od',yer:HANY()}),
 vrKese=(v,p,o={})=>ver([{v,t:'kese',p}],o),
 vrBorc=(p,o={})=>ver([{v:1,t:'kese',p},{t:'bol'}],o),vrOde=(p,o={})=>ver([{t:'bir'},{v:0,t:'kese',p}],o),
 vrMal=(m,o={})=>ver([{v:1,t:'mal',m,n:1,son:o.kal?'kaldir':'koy'}],{sv:1,...o});
const vrEkmek=()=>ver([{v:1,t:'ekmek'}],{sv:1});
/* krallığın borcu ulakla gelir: para ilk şehirde elden ödenir (G.ulk) */
function ulkKur(k,p,l){(G.ulk??=[]).push({k,p,l})}
let ULT=0;
{const _s=sehirAdim;sehirAdim=function(dt){_s(dt);if(!G.ulk?.length||mod!=='sehir'||kilit||IC||GR||KG||KL||S||TVS||MZT||VRS||ELD||!durK.startsWith('sehir')||kartC||geceMi()&&G.saat<5){ULT=0;return}ULT+=dt;if(ULT<3)return;ULT=0;ulkGel()}}
async function ulkGel(){const q=G.ulk.shift();if(!G.ulk.length)delete G.ulk;ses('davul');const s=ver([{t:'bir'},{v:0,t:'kese',p:q.p}],{kim:ULK,l:q.l});G.altin+=q.p;/* para hemen yazılır: sahne yarıda kalsa da kaybolmaz */if(VRS)VRS.od=1;kaydet();await s;ELS=KAM.Z;haber(`${KR[q.k].ad} borcunu ödedi: +${q.p} altın`,'#9df0ab');hud()}
/* ferman okununca toplanan halk (ferman.js) */
{const _k=kamera;kamera=function(dt){_k(dt);const k=FRK;if(!k?.m||k.gt||mod!=='sehir')return;const u=KAM.Z-k.m,dk=innerHeight>innerWidth,D=dk?5.9:5.4,a=P.ry+PI*.5+u*.12;let bx=k.a8;if(bx==null){let en=-9;for(let i=0;i<12;i++){const q=i*PI/6;let m=9;for(const d of[4,6,D])m=Math.min(m,PS?planAc(k.c[0]+sin(q)*d,k.c[1]+cos(q)*d):3);if(m>en){en=m;bx=q}}k.a8=bx}const q=bx+(u-1.9)*.09;KAM.E=[k.c[0]+sin(q)*D,2.7,k.c[1]+cos(q)*D];KAM.T=[k.c[0],dk?1.35:1.1,k.c[1]]}}
{const _c=sehirCiz;sehirCiz=function(...a){const r=_c(...a);frHalk();return r}}
