/* Çay: ezilen yaprak kararır, ateş durdurur. Nerede durdurursan çay o olur.
 ovl (yaprağı ov: ezilen kararmaya başlar, hırpalanan parçalanır), kav (tavada gezdir: ısınan yaprağın rengi durur, dibe oturan yanar), hrm (derde göre kat), dml (suyun kabarcığına bak, dök, rengi gelince süzgeci kaldır), icm (içir).
 cyOyna({hy,d dertli ya da null,sira,ym}) → {q,kn,tip,kat,v,M:{c,sk},kaza}. M.sk çayda kalan kusur: o renk, al alaca, kr kırık, yk yanık, hm ham, kf kokusu, dm damga.
 Zincir: ovulmayan yaprak geç kararır, tavaya alaca girer; ısı yetişene kadar kararma sürer; kırık yaprak çabuk ve acı dem verir; cins suyun sıcaklığını belirler.
 Ders yardımcıları demiroyun.js'teki dv*, kaydı G.ogr.cay. Suyu yüksekten dökünce sıcaklığın affedildiği SÖYLENMEZ; usta arkada öyle döker. */
Object.assign(KZA,{bsm:'Bas',ovl:'Ov',kav:'Kavur',hrm:'Harmanla',dml:'Demle',icm:'İçir'});
Object.assign(KZS,{bsm:'',ovl:'',kav:'',hrm:'',dml:'',icm:'Bardağı ileri sür'});
/* br kararma hızı, tl tolerans */
const CYH={u:{br:.85,tl:1.3},d:{br:1,tl:1},n:{br:1.3,tl:.82}},CYAG={bsm:.2,ovl:.2,kav:.34,hrm:.2,dml:.26},CYN=70,
 CYO=[1.65,.9,.02],CYT0=[0,1.0,0],CYB=[2.2,.87,.18],CYSB=[1.62,.87,.2],CYF=[3.3,.94,0],CYM=[-2.2,.7,.35],CYR=.5,
 cyKase=i=>[.95+(i%4)*.467,.88,i<4?-.44:.5],CYK=Object.keys(KTK);
const cyPuan=s=>{let a=0,b=0;for(const k in CYAG)if(s[k]!=null){a+=s[k]*CYAG[k];b+=CYAG[k]}return(b?a/b:1)*(KZ?.ra==null?1:kpC(KZ.ra))};
/* renge en yakın cins; dar olanlar (kızıl, ay ışığı) ancak rütbesi olana ve tam yerinde */
const cyCins=(o,rt)=>{for(const i of[3,4])if(rt>=CYT[i].r&&abs(o-CYT[i].t)<.05)return i;return[0,1,2].sort((a,b)=>abs(o-CYT[a].t)-abs(o-CYT[b].t))[0]};
function cyOyna(o){const M={c:0x6f8a34,sk:{...(o.ra?{ag:Math.round(o.ra*100)}:{}),...(o.kp==='tugla'?{tg:[100,100,100,100,100]}:{})}};return kzOyna({hk:null,t:'cay',c:0x6f8a34,hy:'d',tip:0,...o,M,bit(z){const q=cyPuan(z.sn),kn=z.kun||cyKun(z),k=M.sk;if(z.sn.ovl!=null)Object.assign(k,cySk(z));k.kf=z.kat?CYK.filter(a=>z.kat[a]>.4):[];if(z.rt>=3&&q>=70)k.dm=1;k.pr=Math.round(q);k.tp=z.tip;M.c=z.sn.dml!=null?cyDemR(z,z.p):CYT[z.tip].dem;return{q,ra:z.ra,kn,tip:z.tip,kat:z.kat||{},v:z.v,uy:z.sn.hrm,M,kaza:z.kaza}}})}
/* yaprakların kayda geçen hâli, yüzde */
function cySk(z){const l=z.l,n=l.length,o=dvOrt(l.map(q=>q.o));return{o:Math.round(o*100),al:Math.round(Math.sqrt(dvOrt(l.map(q=>(q.o-o)**2)))*100),kr:Math.round(l.filter(q=>q.k).length/n*100),yk:Math.round(l.filter(q=>q.h>1.2).length/n*100),hm:z.sn.kav==null?0:Math.round(l.filter(q=>q.h<.5).length/n*100)}}
/* ---------- parmak tezgâhın neresinde ---------- */
function cyBul(x,y,m){const o=izdus(...m),a=izdus(m[0]+.4,m[1],m[2]),b=izdus(m[0],m[1],m[2]+.4),ax=a[0]-o[0],ay=a[1]-o[1],bx=b[0]-o[0],by=b[1]-o[1],D=ax*by-ay*bx||1,X=x-o[0],Y=y-o[1];return[(X*by-Y*bx)/D*.4/CYR,(ax*Y-ay*X)/D*.4/CYR]}
/* küçük adlar: sahnedeki yerin altında durur */
function cyEt(l){const R=$('kzr');if(!R)return;let e=R.querySelector('.cye');if(!e){e=document.createElement('div');e.className='cye';e.innerHTML=l.map(q=>`<b>${q[0]}</b>`).join('');R.append(e)}l.forEach((q,i)=>{const p=izdus(...q[1]),b=e.children[i];if(b)b.style.transform=`translate(${p[0].toFixed(0)}px,${p[1].toFixed(0)}px) translate(-50%,0)`})}
const cyUst=()=>DUS6[G.sehir]||DUS6.halep,cyUsta=(x,zz,ry,e)=>{if(KZ?.dm)return;const U=cyUst();return koylu(x,e?.y||0,zz,ry,U.kad?4:1,{s:1.1,kad:!!U.kad,...U.g,kol:-.5,dir:-1.1,kol2:-.55,dir2:-1.25,basy:sin(KAM.Z*.5)*.15,bas:.2,...e})},
 cyAdam=(p,dt,yer)=>{if(!KZ.dm)return kzAdam(p,dt);const U=cyUst(),{x,z,ry,...r}=p;KZ.P=null;koylu(x,0,z,ry,U.kad?4:1,{s:1.1,kad:!!U.kad,...U.g,...r});if(yer)oyuncu(yer[0],0,yer[1],yer[2],{ben:1,w:0,f:0,bas:.2,kol:-.2,kol2:-.2})};
/* ---------- yapraklar: x y tabla içinde -1..1, b ezilme, o kararma, h ısı, s hırpalanma, k kırık ---------- */
/* ne kadar yaprak koyduysan tabakta o kadar */const cyYp=()=>Array.from({length:Math.round(CYN*kl(KZ?.ra||1,.35,1.7))},(_,i,)=>{const a=i*2.4,r=Math.sqrt(i/Math.round(CYN*kl(KZ?.ra||1,.35,1.7)))*.82;return{x:cos(a)*r,y:sin(a)*r,vx:0,vy:0,b:0,o:.02+h(i)*.02,h:0,s:0,k:0,a:i*1.7}});
function cyIt(l,dt,p,fx,fy,R){for(const q of l){if(p){const e=Math.hypot(q.x-p[0],q.y-p[1]);if(e<R){const w=1-e/R,v=Math.min(1.6,Math.hypot(fx,fy)*.35);q.vx+=(fx*.8-q.vx)*w*.5+rr(-1,1)*w*v;q.vy+=(fy*.8-q.vy)*w*.5+rr(-1,1)*w*v;q.a+=w*dt*fx*1.6}}
  q.vx-=q.x*dt*1.5;q.vy-=q.y*dt*1.5;q.x+=q.vx*dt;q.y+=q.vy*dt;const f=Math.exp(-dt*5);q.vx*=f;q.vy*=f;const r=Math.hypot(q.x,q.y);if(r>.88){q.x*=.88/r;q.y*=.88/r;q.vx*=-.4;q.vy*=-.4}}
 for(let n=0;n<60;n++){const a=l[Math.random()*l.length|0],b=l[Math.random()*l.length|0],dx=a.x-b.x,dy=a.y-b.y,d=Math.hypot(dx,dy);if(a!==b&&d<.14&&d>.001){const k=(.14-d)*.25/d;a.x+=dx*k;a.y+=dy*k;b.x-=dx*k;b.y-=dy*k}}}
const cyRenk=q=>{const c=cyRen(q.o);return q.h>1.2?0x17120f:q.h>.95?koyu(c,1-(q.h-.95)*2.4):c};
/* bir yaprak: sivri iki ucu ve damarı var. w en, l boy; k kıvrım */
function cyLf(m,w,l,c,k,d){const g=w*(1-k*.55);ek('kure',m,g,l*(1-k*.12),.018+k*.03,c,12);ek('kon',nd(m,0,l*.3,0),g*.62,l*.36,.016+k*.02,c,12);if(d)ek('kutu',nd(m,0,-l*.42,.011+k*.014),.007,l*.86,.006,k>.5?koyu(c,.7):zRen(c,0xffffff,.32),12)}
/* taze yaprak düz ve geniş, ateşi yiyen kıvrılır, kırık ufalanır */
function cyYpCiz(l,m){l.forEach((q,i)=>{const k=ys(.3,.6,q.h),z=q.zp||0,n=nd(I,m[0]+q.x*CYR,m[1]+(i%5)*.011+z,m[2]+q.y*CYR,1.45+k*.25,-q.a),c=cyRenk(q),e=1-Math.min(1,q.b)*.16;if(q.k){for(let j=0;j<3;j++)ek('kap',nd(n,(j-1)*.045,(j&1)*.05,.004*j,0,0,j*2),.05,.055,.02,koyu(c,j&1?.8:.95),12)}else{cyLf(n,.115*e,.19,c,k,1)}})}
/* örnek kâseler: hangi renkte durursan o çay */
const cyOrn=()=>KZ.hk!=null?[KZ.hk]:[4,0,1,3,2].filter(i=>(CYT[i].r||0)<=KZ.rt);
function cyOrnek(X,Y,ZZ,ar=.36){const l=cyOrn(),n=l.length;ek('kutu',nd(I,X,Y-.05,ZZ),n*ar+.12,.04,.4,0x8a5a34,5);l.forEach((t,j)=>{const x=X+(j-(n-1)/2)*ar,c=cyRen(CYT[t].t);ek('sil',nd(I,x,Y,ZZ),.3,.05,.3,0xf0e6d2,15);for(let i=0;i<9;i++){const a=i*2.4,r=.032*Math.sqrt(i);cyLf(nd(I,x+cos(a)*r,Y+.06+(i%3)*.012,ZZ+sin(a)*r,1.45,a),.075,.13,koyu(c,.93+h(i)*.12),.3,1)}});cyEt(l.map((t,j)=>[CYT[t].ad,[X+(j-(n-1)/2)*ar,Y,ZZ+.17]]))}
const cyIsik=()=>{pl(-2.2,2.6,.9,1.05);pl(1.6,2.6,1.1,1.05);pl(3.3,1.4,.6,.5)};
/* parmağın hızı tabla yarıçapı/saniye */
function cyHiz(z,dt){const t=z.ts;if(t&&!z.el){const ax=(t.ArrowRight||t.KeyD?1:0)-(t.ArrowLeft||t.KeyA?1:0),ay=(t.ArrowDown||t.KeyS?1:0)-(t.ArrowUp||t.KeyW?1:0);if(ax||ay){z.fn??=[0,0];z.fn=[kl(z.fn[0]+ax*dt*4,-.9,.9),kl(z.fn[1]+ay*dt*4,-.9,.9)];z.kbd=1}else if(z.kbd){z.fn=z.fo=null;z.kbd=0}}if(!z.fn)return z.fo=null,z.hv=[0,0,0];z.fo??=[...z.fn];const fx=(z.fn[0]-z.fo[0])/dt,fy=(z.fn[1]-z.fo[1])/dt;z.fo=[...z.fn];const u=Math.min(1,dt*18);z.hv=z.hv||[0,0,0];z.hv=[lp(z.hv[0],fx,u),lp(z.hv[1],fy,u),0];z.hv[2]=Math.hypot(z.hv[0],z.hv[1]);return z.hv}
const cyTab={bas(m){return(x,y)=>{if(dvBasGec())return;kzEl('');KZ.fn=cyBul(x,y,m);KZ.fo=null;KZ.dk=1}},git(m){return(x,y)=>{const z=KZ;if(!z.dm&&!z.fr&&z.fn){const p=cyBul(x,y,m),r=Math.hypot(...p);z.fn=r>1?[p[0]/r,p[1]/r]:p}}},kal(){KZ.fn=KZ.fo=null}};
/* ---------- 1 ov: her yanını ez, hoyrat olma. Ezilen kararmaya başlar, beklemez ---------- */
const CYVM=8.5;
KZF.ovl={ip:'Yaprağı her yanından yavaşça ov',el:'bil',yol:z=>z.hk!=null&&z.ort_>CYT[z.hk].t-.14?['Örneğin rengine geldi, “Ateşe al” de','bil']:z.ort_>.09?['Örnekteki renge gelene kadar ov','bil']:[KZF.ovl.ip,'bil'],
 B(){dvDg([['at','Ateşe al',()=>KZF.ovl.bitir()]]);dvBas()},
 S(){const z=KZ;z.l=cyYp();z.fn=z.fo=null;z.hv=[0,0,0];z.dk=0;z.krk=0;z.ort_=0;z.sy=0},
 R(){const z=KZ;z.l.forEach(q=>{q.k=0;q.s=0;q.b=Math.min(q.b,.7);q.o=Math.min(q.o,.25)});z.krk=0;z.fn=null},
 bas:cyTab.bas(CYO),git:cyTab.git(CYO),kal:cyTab.kal,
 ak(dt,p,v,H){const z=KZ;let n=0;if(p)for(const q of z.l){const e=Math.hypot(q.x-p[0],q.y-p[1]);if(e>=.46)continue;const w=1-e/.46;q.b=Math.min(1.6,q.b+v*dt*w*.36*Math.pow(z.ra||1,-.6));if(!q.k){q.s+=(Math.max(0,v-CYVM*Math.sqrt(H.tl))*.16+(q.b>1.35?v*.022/H.tl:0))*dt*w*2;if(q.s>1){q.k=1;n++}}}
  for(const q of z.l)q.o=Math.min(1.05,q.o+dt*.11*H.br*(.03+Math.min(1,q.b)));z.krk+=n;return n},
 A(dt){if(dvOrtak(dt))return;const z=KZ,H=CYH[z.hy],v=cyHiz(z,dt);cyIt(z.l,dt,z.fn,v[0],v[1],.46);const n=KZF.ovl.ak(dt,z.fn,v[2],H);if(z.fn&&v[2]>1&&Math.random()<dt*7)ses('his');z.ort_=dvOrt(z.l.map(q=>q.o));
  if(n){ses('kir');if(z.krk>=9&&!z.sy){z.sy=1;if(!dvHata('kirik','Yaprak parçalandı!',v[2]>CYVM?'“Hoyratsın. Yavaş ov, suyu çıksın yeter.”':'“Aynı yeri ezip durma, her yanını gez.”')){for(const q of z.l)q.k=0,q.s=0;z.krk=0;z.sy=0}if(z.fr)return}}
  dvG('at',z.ort_>.09);if(z.ort_>.99||z.pt>60)KZF.ovl.bitir()},
 bitir(){const z=KZ,b=z.l.map(q=>Math.min(1.1,q.b)),o=dvOrt(b),s=Math.sqrt(dvOrt(b.map(v=>(v-o)**2)));z.ovs=s;z.fn=null;ses('uf');dvSon(100-Math.max(0,s-.1*Math.sqrt(CYH[z.hy].tl))*190-z.krk/z.l.length*170,.6)},
 D(dt){const z=KZ,t=z.dm.t,H=CYH.d,y=t<2.4,a=t*(y?17:5.2),r=y?.22:.25+.4*abs(sin(t*1.1)),p=y?[-.4+cos(a)*r,sin(a)*r*.6]:t<6.4?[cos(a)*r,sin(a)*r]:null;z.fn=p;const o=z.do_||p||[0,0],fx=p?(p[0]-o[0])/dt:0,fy=p?(p[1]-o[1])/dt:0;z.do_=p;cyIt(z.l,dt,p,kl(fx,-6,6),kl(fy,-6,6),.46);KZF.ovl.ak(dt*(y?1.5:1.5),p,y?13:5,H);if(Math.random()<dt*8)ses(y?'kir':'his');z.krk=0;
  dvDers(dt,[[0,()=>kzYaz('“Hoyrat ezersem...”')],[1.4,()=>{ses('kotu');kzYaz('“...yaprak parçalanır, çay acır.”')}],[2.5,q=>{q.l=cyYp();q.do_=null;kzYaz('“Yavaş yavaş, her yanını ov.”')}],[4.9,()=>kzYaz('“Ezilen yaprak kararır. İstediğin renge yaklaşınca ateşe al.”')]],7.6)},
 tus(c){if(KZ.dm)dvBasGec();else if(c==='Space'&&!$('dv_at')?.hidden)KZF.ovl.bitir()},
 kam:yu=>[[CYO[0],yu?3.0:2.6,yu?1.75:1.6],[CYO[0],yu?.86:.8,yu?-.12:.02]],
 ciz(dt){const z=KZ,Z=KAM.Z;cyIsik();ek('sil',nd(I,CYO[0],.86,CYO[2]),1.12,.035,1.12,0xc99a5a,5);for(let i=0;i<22;i++){const a=i*PI/11;ek('kutu',nd(I,CYO[0]+cos(a)*.56,.87,CYO[2]+sin(a)*.56,0,-a),.04,.07,.17,i&1?0xa8743a:0xb98548,5)}
  cyYpCiz(z.l,CYO);cyOrnek(CYO[0],.86,yuR()?.9:.86);const p=z.fn?[CYO[0]+z.fn[0]*CYR,1.0,CYO[2]+z.fn[1]*CYR]:[CYO[0]-.1,1.12,CYO[2]-.2];
  if(z.fn&&(z.hv?.[2]>2||z.dm)&&Math.random()<.25)pt(p[0],1,p[2],rr(-.4,.4),rr(.2,.6),rr(-.2,.4),.4,.03,0x9ccf5a,.8,3);
  cyAdam({x:CYO[0]+(p[0]-CYO[0])*.35,z:-.98,ry:0,hd:[p[0]+.1,p[1],p[2]-.02],hd2:[p[0]-.1,p[1],p[2]-.02],eg:.18,bas:.3},dt,[3.0,-.95,-.5]);cyUsta(3.05,-.95,-.5)}};
const yuR=()=>innerWidth<innerHeight*1.1;
/* ---------- 2 kavur: ortası kızgın. Isınan yaprağın kararması durur; dipte kalan yanar, kenarda kalan ham kalır ---------- */
KZF.kav={ip:'Karıştır, hepsi ortadan geçsin',el:'dai',ilr:z=>z.psn,yol:z=>z.psn>.95?['Hepsi kıvrıldı, tavadan al']:[KZF.kav.ip,'dai'],
 B(){const z=KZ;z.l??=cyYp().map(q=>({...q,b:.8,o:.24+h(q.a)*.05}));z.l0=z.l.map(q=>({...q}));dvDg([['al','Tavadan al',()=>KZF.kav.bitir()]]);dvBas()},
 S(){const z=KZ;z.l=z.l0.map(q=>({...q,h:0}));z.fn=z.fo=null;z.hv=[0,0,0];z.dk=0;z.sy=0;z.psn=0},
 bas:cyTab.bas(CYT0),git:cyTab.git(CYT0),kal:cyTab.kal,
 isi(dt){const z=KZ,H=CYH[z.hy];let yn=0;for(const q of z.l){const d=q.x*q.x+q.y*q.y;q.h+=dt*(.04+.44*Math.exp(-d*7.5))*Math.pow(z.ra||1,-.5)*(q.k?1.25:1);if(q.h<.5)q.o=Math.min(1.05,q.o+dt*.03*H.br*(.05+Math.min(1,q.b)));else if(!q.p_){q.p_=1}if(q.h>1.2)yn++}z.yn_=yn;z.psn=z.l.filter(q=>q.h>=.5).length/z.l.length},
 A(dt){if(dvOrtak(dt))return;const z=KZ,v=cyHiz(z,dt);cyIt(z.l,dt,z.fn,kl(v[0],-7,7),kl(v[1],-7,7),.4);KZF.kav.isi(dt);if(v[2]>1.5&&Math.random()<dt*7)ses('his');
  if(z.yn_>=5&&!z.sy){z.sy=1;if(!dvHata('yanik','Dibi yandı!','“Ortada yatan yanar. Durma, karıştır.”')){z.l.forEach(q=>q.h=Math.min(q.h,1.05));z.sy=0}if(z.fr)return}
  dvG('al',z.psn>.45);if(z.yanar&&z.yn_>z.l.length*.5&&(z.yanar===1||!z.og||z.tk>1))yanGit(YAN.cay.komur,'komur');else if(z.yn_>z.l.length*.6||z.pt>50)KZF.kav.bitir()},
 bitir(){const z=KZ,H=CYH[z.hy],k=cySk({...z,sn:{kav:1}}),o=k.o/100;z.cns=cyCins(o,z.rt);z.tip=z.hk!=null&&abs(o-CYT[z.hk].t)<.16?z.hk:z.cns;const T=CYT[z.hk??z.tip];z.of_=o-T.t;z.als=k.al/100;z.fn=null;Object.assign(z.M.sk,k);const d=Math.max(0,(z.tip===2?Math.max(0,-z.of_):abs(z.of_))-T.g*H.tl);z.tpd=d;ses('altin');dvSon(100-d*330-Math.max(0,z.als-.075*H.tl)*340-k.yk*1.5-Math.max(0,k.hm-3)*2,1.5);kzBuy(d>.05?(z.of_>0?'Fazla karardı':'Az karardı'):T.ad+' çay!',d>.05?'k':'i');z.ypk=z.l},
 D(dt){const z=KZ,t=z.dm.t,y=t<2.6,a=t*5.5,r=.55,p=y?null:[cos(a)*r*abs(cos(t*1.3)),sin(a)*r];z.fn=p;const o=z.do_||p||[0,0];cyIt(z.l,dt,p,p?kl((p[0]-o[0])/dt,-7,7):0,p?kl((p[1]-o[1])/dt,-7,7):0,.4);z.do_=p;KZF.kav.isi(dt*(y?1.15:1.35));if(y&&t>1.2&&Math.random()<.2)pt(rr(-.15,.15),1.12,rr(-.15,.1),0,rr(.6,1),-.2,.9,.1,0x6a6460,.32,0,.3);
  dvDers(dt,[[0,()=>kzYaz('“Karıştırmazsam...”')],[1.7,()=>{ses('kotu');kzYaz('“...ortası yanar, kenarı ham kalır.”')}],[2.7,q=>{q.l=q.l0.map(w=>({...w,h:0}));q.do_=null;kzYaz('“Hepsi ortadan geçsin.”')}],[5,()=>kzYaz('“Kıvrılanın rengi artık durdu. Hepsi kıvrılınca al.”')]],7.4)},
 tus(c){if(KZ.dm)dvBasGec();else if(c==='Space'&&!$('dv_al')?.hidden)KZF.kav.bitir()},
 son(){const z=KZ;z.M.c=CYT[z.tip].dem;return 0},
 kam:yu=>[[0,yu?3.05:2.65,yu?1.7:1.6],[0,yu?.95:.84,yu?-.12:.02]],
 ciz(dt){const z=KZ,Z=KAM.Z;cyIsik();pl(0,1.6,.7,.7);cyTavaCiz();ek('kurS',nd(I,0,.997,0),.46+.03*sin(Z*5),.012,.46+.03*sin(Z*5),0xd8480c,6);cyYpCiz(z.l,[0,1.02,0]);if(Math.random()<.3*(1-(z.psn||0))+.05)pt(rr(-.3,.3),1.1,rr(-.3,.3),0,rr(.4,.9),0,1.1,.15,0xeef2e4,.3,0,.4);if(z.yn_>2&&Math.random()<.14)pt(rr(-.15,.15),1.12,rr(-.1,.1)-.1,0,rr(.6,1),-.2,.9,.09,0x6a6460,.3,0,.3);
  cyOrnek(0,.86,yuR()?.9:.86,yuR()?.36:.34);const p=z.fn?[z.fn[0]*CYR,1.13,z.fn[1]*CYR]:[.2,1.32,-.3];/* tahta kaşık */masaKas(p);cyAdam({x:p[0]*.35,z:-1.08,ry:0,hd:[p[0]+.05,p[1]+.24,p[2]-.24],hd2:[-.62,1.12,-.22],eg:.16,bas:.3},dt,[1.35,-.95,-.5]);cyUsta(1.35,-.95,-.5)}};
const masaKas=p=>{const n=nd(I,p[0],p[1]-.08,p[2],-.72);ek('sil',nd(n,0,.02,0),.045,.62,.045,0xa8743a,5);ek('kure',nd(n,0,0,0),.17,.07,.13,0xb98548,5)};
function cyTavaCiz(){ek('sil',nd(I,0,.95,0),1.06,.05,1.06,0x2c2a2c,7);for(let i=0;i<20;i++){const a=i/20*2*PI;ek('kutu',nd(I,cos(a)*.55,.97,sin(a)*.55,0,-a),.05,.13,.19,0x4a474a,7)}ek('sil',nd(I,-.56,1.03,0,0,0,1.45),.06,.7,.06,0x6b4527,5)}
/* ---------- 3 harmanla: kâseye basılı tut, tuttukça dökülür. Kattığını geri alamazsın ---------- */
const cyTop=k=>Object.values(k).reduce((a,b)=>a+b,0),CYPR=[0xf0b030,0xd8502a,0xf07aa8,0x9a8478,0x5fc06a],
 /* çayın tadı beş yapraklı çiçek: dolu olan seninki, çizgi istenen. Kalfaya çizgi yok */
 cyCic=(v,w)=>{const mx=Math.max(...v,.01),mw=w?Math.max(...w):1,P=(i,r)=>{const a=i*72-90;return`<g transform="rotate(${a})"><path d="M0 0C${r*.3} ${-r*.6} ${r*.85} ${-r*.55} ${r} 0C${r*.85} ${r*.55} ${r*.3} ${r*.6} 0 0Z"/></g>`};return`<svg viewBox="-78 -76 156 152">${v.map((q,i)=>`<g fill="${renkH(CYPR[i])}">${P(i,6+q/mx*38)}</g>`).join('')}${w?`<g fill="none" stroke="#fff" stroke-width="2.6" stroke-dasharray="5 3">${w.map((q,i)=>q>.05?P(i,6+q/mw*38):'').join('')}</g>`:''}${TAT.map((t,i)=>{const a=(i*72-90)*PI/180;return`<text x="${cos(a)*60}" y="${sin(a)*60+4}">${t}</text>`}).join('')}</svg>`};
KZF.hrm={ip:'Kâseye basılı tut, tuttukça dökülür',el:'bas_',yol:z=>cyTop(z.kat)>.6?['Çiçek dolunca “Tamam” de']:[KZF.hrm.ip,'bas_'],
 B(){const z=KZ;dvDg([['tm','Tamam',()=>KZF.hrm.bitir()]]);$('kzr').insertAdjacentHTML('beforeend','<div class="cyc"></div>');z.w=z.d?.w;dvBas()},
 S(){const z=KZ;z.kat={};z.dam=[];z.tt=null;z.dk=0;z.cz=9;z.sy=0;z.v=cyVek(z.tip,{});z.uy=0;KZF.hrm.say()},
 say(){const z=KZ,t=cyTop(z.kat);z.v=cyVek(z.tip,z.kat);z.cs=cyKos(z.v,z.w);z.uy=t<.05?0:kl((z.cs-.52)/.42)*100-Math.max(0,t-6)*14;const e=document.querySelector('.cyc');if(e)e.innerHTML=cyCic(z.v,z.og||z.dm||z.rt<2?z.w:null)},
 bas(x,y){const z=KZ;if(dvBasGec())return;let b=1e9,j=0;for(let i=0;i<8;i++){const p=izdus(...cyKase(i)),d=Math.hypot(p[0]-x,p[1]-y);if(d<b){b=d;j=i}}if(b<Math.min(innerWidth,600)*.2){z.tt=CYK[j];z.dk=1;kzEl('');ses('tik')}},
 kal(){KZ.tt=null},
 dok(k,a){const z=KZ;z.kat[k]=(z.kat[k]||0)+a;z.dc=(z.dc||0)+a;while(z.dc>.12){z.dc-=.12;z.dam.push({k,x:rr(-.24,.24),z:rr(-.2,.2),y:.45,a:rr(0,6)});if(z.dam.length>90)z.dam.shift();if(Math.random()<.4)ses('his')}},
 A(dt){if(dvOrtak(dt))return;const z=KZ;if(z.tb!=null){const c=['KeyA','KeyS','KeyD','KeyW'];if(!Object.values(z.ts||{}).some(Boolean)){z.tb=null;z.tt=null}}const o=z.uy;if(z.tt)KZF.hrm.dok(z.tt,dt*1.5);z.cz+=dt;if(z.cz>.1){z.cz=0;KZF.hrm.say();z.gk=lp(z.gk||0,z.uy/100,.5)}const t=cyTop(z.kat);dvG('tm',t>.6);
  if(t>6.3&&!z.sy){z.sy=1;if(!dvHata('bas','Çayı bastırdı!','“Çok kattın, çayın kendi sesi duyulmuyor.”')){for(const k in z.kat)z.kat[k]*=.7;z.sy=0}if(z.fr)return}if(t>10)KZF.hrm.bitir()},
 bitir(){const z=KZ;KZF.hrm.say();z.tt=null;ses('altin');dvSon(z.uy)},
 son(){const z=KZ;if(!z.ym&&!z.og&&Math.random()<.1){cyKazaK();return 1}},
 D(dt){const z=KZ,t=z.dm.t,w=z.w,s=CYK.map(k=>[k,cyKos(KTK[k][2],w)]).sort((a,b)=>b[1]-a[1]),iy=s[0][0],kt=s.at(-1)[0];z.tt=t>.4&&t<1.7?kt:t>3.2&&t<4.7?iy:null;if(z.tt)KZF.hrm.dok(z.tt,dt*1.7);z.cz+=dt;if(z.cz>.1){z.cz=0;KZF.hrm.say();z.gk=lp(z.gk||0,z.uy/100,.4)}
  dvDers(dt,[[0,()=>kzYaz('“Derdine uymayanı katarsam...”')],[1.8,()=>{ses('kotu');kzYaz('“...yüzünü ekşitir.”')}],[3,q=>{q.kat={};q.dam=[];kzYaz('“Derdini dinle, ona göre kat.”')}],[4.8,()=>kzYaz('“Çiçek çizgiye otursun. Kattığını geri alamazsın.”')]],6.4)},
 tus(c){const z=KZ;if(z.dm)return dvBasGec();if(c==='Space'&&!$('dv_tm')?.hidden)KZF.hrm.bitir()},
 kam:yu=>[[1.65,yu?3.35:2.75,yu?2.35:1.75],[1.65,yu?.8:.95,yu?-.15:-.2]],
 ciz(dt){const z=KZ,Z=KAM.Z,T=CYT[z.tip];cyIsik();ek('kase',nd(I,1.65,.86,.02),.86,.24,.72,0xe8e0d0,15);ek('sil',nd(I,1.65,1.0,.02),.66,.03,.56,koyu(cyRen(T.t),.9),12);for(let i=0;i<30;i++){const a=i*2.4,r=.052*Math.sqrt(i);cyLf(nd(I,1.65+cos(a)*r,1.04+(i%4)*.008,.02+sin(a)*r*.85,1.4,a),.055,.12,koyu(cyRen(T.t),.8+h(i)*.4),.6,0)}
  z.dam.forEach((q,i)=>{q.y=Math.max(0,q.y-dt*2.6);cyTane(nd(I,1.65+q.x,1.07+q.y+(i%7)*.004,.02+q.z,1.2,q.a),q.k,i)});
  CYK.forEach((k,i)=>{const p=cyKase(i),t=z.tt===k,dk=t?1:0,n=nd(I,p[0]+(1.65-p[0])*.3*dk,p[1]+.24*dk,p[2]*(1-.3*dk),dk*(p[2]>0?-.5:.5),0,dk*(p[0]<1.65?-.4:.4));ek('kase',n,.36,.15,.36,0x9a5a3a,15);ek('siv',nd(n,0,.09,0),.29,.13,.29,KTK[k][1],k==='bal'?16:12);if(t&&Math.random()<.8)pt(p[0]+(1.65-p[0])*.5,1.2,p[2]*.5,rr(-.1,.1),-.4,-p[2]*.6,.35,.035,KTK[k][1],1,3)});
  cyEt(CYK.map((k,i)=>[k==='portakal'?'Portakal':KTK[k][0],[cyKase(i)[0],i<4?1.0:.9,cyKase(i)[2]+(i<4?-.02:.15)]]));
  /* dertli karşıda koklar: yüzü ne düşündüğünü söyler */const g=z.gk||0,d=z.d,dk=cyTop(z.kat)>.3;if(d)koylu(1.65,-.05,-1.42,0,d.k?4:d.i,{s:1.04,...cyDk(d),kol:-.6,dir:-1,kol2:-.6,dir2:-1,...(dk&&g>.72?{eg:.16+sin(Z*5)*.03,bas:.12,kol:-1.5,kol2:-1.5,dir:-1.7,dir2:-1.7}:dk&&g<.3?{eg:-.14,bas:-.1,basy:sin(Z*6)*.28}:{eg:.08,bas:.2,basy:sin(Z)*.06})});cyUsta(2.95,-1.2,-.6);cyTavaCiz();cyGug(nd(I,...CYF),.1)}};
const cyDk=d=>({kad:!!d.k,k:[0x3a6a7a,0x8a4a3a,0x5a4a7a,0x9a6a8a,0x6a7a4a][d.i],b:d.i&1?'t':'s'}),
 cyTane=(m,k,i)=>{const s=.045+h(i)*.03;ek(k==='nane'||k==='gul'?'kap':k==='bal'?'kurS':'kutu',m,s,k==='tarcin'?s*3:s*1.3,s*.6,KTK[k][1],k==='bal'?16:12)};
async function cyKazaK(){const z=KZ,k=yeni('ykaza',YKZ);z.dur=1;ses('tik');$('kz').hidden=true;const c=await kart('A!',k.s,[['Kalsın, bakalım ne olacak','','nar'],['Kaşıkla al','','alt']]);if(KZ!==z)return;$('kz').hidden=false;if(!c)z.kaza=k;z.dur=0;kzGec()}
/* ---------- 4 demle: su ocakta kabarır. Güğümü bardağın üstüne çek, dolunca bekle, süzgeci kaldır ---------- */
const cyDemR=(z,p)=>{const T=CYT[z.tip].dem;let c=p<1?zRen(0xe6e2cc,T,Math.pow(kl(p),.8)):koyu(T,1-kl((p-1)*.62,0,.68));const b=(z.M.sk.hm||0)/100;return b>.15?zRen(c,0x8a9070,kl((b-.1)*.8,0,.4)):c};
/* az yaprağın demi bir yerden sonra koyulaşmaz */const cyPmx=z=>z.ra<1?Math.max(.25,1.35-(1-z.ra)*1.9):9;
/* ---------- 2b bas: yalnız kervan çayı. Kabaran yere bastır, yanı yükselir; hepsi çizgide bitsin ---------- */
/* sıkışan çay: tek parça yaprak yığını. Kabaran yer gevşek ve açık, bastıkça sıkılaşıp koyulaşır */
function tugKur(z,c){const N=50,K=16,R=[],T=[],yk=x=>{const q=kl((x+.525)/.21-.5,0,4),i=Math.min(3,q|0),f=q-i,g=kl((f-.5)*2.1+.5);return lp(z.bh[i],z.bh[i+1],g*g*(3-2*g))};
 for(let i=0;i<=N;i++){const x=-.53+1.06*i/N,v=yk(x),gv=kl((v-.95)*1.6),l=[],tt=[];for(let j=0;j<K;j++){const w=-.235+.47*j/(K-1),n=yrG(x*26,w*26,3),n2=yrG(x*60+n*3,w*44,8),e=1-Math.pow(abs(w)/.235,8)*.12;l.push([x,v*.21*e+n*(.012+gv*.05)+n2*.012,w]);tt.push([n,n2,gv])}l.push([x,.0,.235],[x,.0,-.235]);tt.push([-.4,yrG(x*50,1,2),gv],[-.4,0,gv]);R.push(l.reverse());T.push(tt.reverse())}
 mdOr('mdTug',R,(i,p,j)=>{const[a,b,g]=T[i][((j??0)+K+2)%(K+2)],t=(.62+g*.2+a*.6+b*.75)/1.25,s=b>.2?.16:0,k=(o,w)=>Math.round(kl(lp((c>>o&255)/255,w,s)*t)*255);return[k(16,.62),k(8,.6),k(0,.3),128+12]})}
KZF.bsm={ip:'Kabaran yere basılı tut',el:'bas_',ilr:z=>1-Math.max(0,Math.max(...z.bh)-1)/.8,yol:z=>[Math.max(...z.bh)<1.1&&z.dk?'Hepsi çizgideyse “Kalıptan çıkar” de':KZF.bsm.ip,'bas_'],
 B(){dvDg([['ck','Kalıptan çıkar',()=>KZF.bsm.bitir()]]);dvBas()},S(){const z=KZ;z.bh=[0,1,2,3,4].map(i=>1.45+.35*sin(i*2.1+(G.gun||0)+z.ms.length));z.bu=null;z.dk=0;z.tk_=0},R(){KZ.bu=null},
 sec(x){const a=izdus(-.5,1.1,.1),b=izdus(.5,1.1,.1);KZ.bu=kl(Math.round((x-a[0])/(b[0]-a[0])*5-.5),0,4)},
 bas(x){if(dvBasGec())return;kzEl('');KZF.bsm.sec(x)},git(x){const z=KZ;if(!z.dm&&!z.fr&&z.bu!=null)KZF.bsm.sec(x)},kal(){KZ.bu=null},
 it(i,dt){const z=KZ,v=dt*.62*Math.max(.12,(z.bh[i]-.55)*1.15);z.dk=1;z.bh[i]-=v;for(const k of[i-1,i+1])if(z.bh[k]!=null)z.bh[k]=Math.min(1.9,z.bh[k]+v*.2);z.tk_+=dt;if(z.tk_>.22){z.tk_=0;ses('his')}if(z.bh[i]<.72&&!(z.ku.ezik)&&!dvHata('ezik','Orası ezildi!','“Çizgide dur. Ezilen yaprak suyunu salmaz.”'))z.bh[i]=.95},
 A(dt){if(dvOrtak(dt))return;const z=KZ,t=z.ts;if(t){for(const[c,d]of[['ArrowRight',1],['KeyD',1],['ArrowLeft',-1],['KeyA',-1]])if(t[c]){t[c]=0;z.bk2=kl((z.bk2??2)+d,0,4)}if(t.Space){z.bu=z.bk2??2;z.kbd=1}else if(z.kbd){z.bu=null;z.kbd=0}}if(z.bu!=null)KZF.bsm.it(z.bu,dt);dvG('ck',z.dk&&Math.max(...z.bh)<1.3);if(z.pt>40)KZF.bsm.bitir()},
 bitir(){const z=KZ,e=dvOrt(z.bh.map(v=>Math.max(0,abs(v-1)-.04)));z.bse=e;z.bu=null;z.M.sk.tg=z.bh.map(v=>Math.round(v*100));ses('gum');KAM.sar=.06;dvSon(100-e*300)},
 D(dt){const z=KZ,t=z.dm.t;z.bu=t<2?2:t>2.8&&t<5?Math.floor((t-2.8)*2.3)%5:null;if(z.bu!=null&&z.bh[z.bu]>(t<2?.6:1))KZF.bsm.it(z.bu,dt*1.6);dvDers(dt,[[0,()=>kzYaz('“Hep aynı yere basarsam...”')],[1.5,()=>{ses('kotu');kzYaz('“...orası ezilir, yanı kabarır.”')}],[2.7,q=>{KZF.bsm.S();kzYaz('“Kabaran yere bas, hepsi çizgiye insin.”')}]],5.4)},
 tus(){if(KZ.dm)dvBasGec()},kam:yu=>[[0,yu?2.15:1.9,yu?2.2:1.8],[0,yu?1.0:1.06,0]],
 ciz(dt){const z=KZ;cyIsik();const c=koyu(cyRen(CYT[z.tip].t),.9);ek('kutu',nd(I,0,.86,.1),1.3,.05,.62,0x6b4527,5);for(const q of[-1,1]){ek('kutu',nd(I,0,.9,.1+q*.27),1.16,q>0?.1:.34,.05,0x9a6a3c,5);ek('kutu',nd(I,q*.56,.9,.1),.05,.34,.5,0x9a6a3c,5)}
  tugKur(z,c);ek('mdTug',nd(I,0,.9,.1),1,1,1,0xffffff,59);z.bh.forEach((v,i)=>{const x=-.42+i*.21,H=v*.21;for(let j=0;j<9;j++)cyLf(nd(I,x+(h(i*5+j)-.5)*.2,.898+H+Math.max(0,v-1)*.012*j%.02,.1+(h(i*7+j)-.5)*.42,1.52-h(j)*.25*kl(v-.8),j*1.7+i),.034,.085,koyu(c,.7+h(j+i)*.55),.6,0);const k=abs(v-1)<.09?0x3ff08a:v>1?0xffffff:0xff4a3a;ek('kutu',nd(I,x,1.11,.35),.17,.016,.012,k,6)});
  /* baskı tokmağı */const u=z.bu,p=[u==null?.75:-.42+u*.21,u==null?1.25:.93+z.bh[u]*.21,.12];ek('kutu',nd(I,...p),.2,.12,.4,0x8a5a34,5);ek('sil',nd(I,p[0],p[1]+.1,p[2]),.07,.26,.07,0x6b4527,5);cyAdam({x:p[0]*.4,z:-.98,ry:0,hd:[p[0]+.03,p[1]+.36,p[2]-.03],hd2:[p[0]-.05,p[1]+.3,p[2]-.05],eg:.2+(u!=null?.06:0),bas:.3},dt,[1.35,-.95,-.5]);cyUsta(1.45,-.95,-.5)}};
KZF.dml={ip:'Kabarcığa bak, güğümü bardağa çek',el:'yat',yol:z=>z.a==='su'?z.f>0?['Bardak dolsun, güğümü geri çek','yat']:[KZF.dml.ip,z.s>CYT[z.tip].su-.05?'yat':'']:[z.ra<.85&&z.p>=cyPmx(z)-.02?'Bu kadar yapraktan daha koyu çıkmaz, süzgeci kaldır':'Rengi örneğe benzeyince süzgeci kaldır'],
 B(){dvDg([['sz','Süzgeci kaldır',()=>{KZ.lF=1}]]);dvBas()},
 S(){const z=KZ;z.s=.04;z.kx=0;z.ky=0;z.kX=0;z.kY=0;z.f=0;z.p=0;z.lf=0;z.lF=0;z.dt_=0;z.dw=0;z.yz=0;z.dsk=0;z.a='su';z.dk=0;z.ln=0;z.ev=-1;z.szk=0;z.sy=0},
 R(){const z=KZ,s0=z.tk<2&&z.a==='su'?.04:CYT[z.tip].su;KZF.dml.S();z.s=s0*.6},
 bas(){if(dvBasGec())return;kzEl('');const z=KZ;z.b0=[z.kX,z.kY,z.lF];z.dk=1},
 git(x,y){const z=KZ;if(z.dm||z.fr||!z.b0)return;const W=Math.min(innerWidth,600),dx=x-z.x0,dy=y-z.y0;if(z.a==='su'){z.kX=kl(z.b0[0]-dx/(W*.42),0,1.25);z.kY=kl(z.b0[1]-dy/(innerHeight*.24))}else z.lF=kl(z.b0[2]-dy/(innerHeight*.17))},
 kal(){const z=KZ;if(z.a==='su'&&z.f<1){z.kX=0;z.kY=0}z.b0=null},
 /* dökülüyor mu: güğümün ağzı bardağın üstünde */us(){const z=KZ,u=.3-.13*z.ky;return z.kx>.42&&abs(z.kx-1)<u?1:z.kx>.42?.5:0},
 ak(dt){const z=KZ,T=CYT[z.tip],H=CYH[z.hy];z.kx=lp(z.kx,z.kX,Math.min(1,dt*10));z.ky=lp(z.ky,z.kY,Math.min(1,dt*10));z.lf=lp(z.lf,z.lF,Math.min(1,dt*12));
  if(z.a==='su'){if(z.kx<.12)z.s=Math.min(1.1,z.s+dt*(.066+z.s*.035));else z.s=Math.max(.05,z.s-dt*.022);const e=z.s<.28?0:z.s<.46?1:z.s<.74?2:3;if(e!==z.ev){z.ev=e;ses('su')}else if(e>1&&Math.random()<dt*e*.8)ses('su');
   const u=KZF.dml.us();if(u===1){z.f+=dt/2.1;z.dt_+=z.s*dt;z.dw+=dt;z.yz+=z.ky*dt;if(Math.random()<dt*9)ses('su')}else if(u&&z.kx>.72){z.dsk+=dt;if(Math.random()<dt*9)ses('his')}
   if(z.f>0)z.p=Math.min(cyPmx(z),z.p+dt*.08*z.f*(z.ra||1));if(z.f>=1){z.f=1;z.a='dem';z.kX=0;z.kY=0;z.b0=null;z.st=z.dt_/z.dw;z.yk_=kl((z.yz/z.dw-.35)/.3);KZF.dml.dok()}}
  else{const kr=(z.M.sk.kr||0)/100;if(z.lf<.55)z.p=Math.min(cyPmx(z),z.p+dt*.17*(.55+z.st*.55)*(1+kr*1.3)*(H.tl<1?1.12:1)*Math.pow(z.ra||1,1.3));else if(z.lf>.9){z.p+=dt*.015;z.ln+=dt}if(z.lf<.55)z.ln=0}},
 dok(){const z=KZ,T=CYT[z.tip],d=z.st-T.su,tl=.05*CYH[z.hy].tl*(1+z.yk_*1.1);z.sd=Math.sign(d)*Math.max(0,abs(d)-tl);kzYaz('Rengi örneğe benzeyince süzgeci kaldır');kzEl('yuk_');if(abs(z.sd)>.09){if(!dvHata(d>0?'hasla':'ilik',d>0?'Yaprak haşlandı!':'Su ılık kaldı!',d>0?`“${T.ad} çay ${T.suad} ister, bu fazla kaynadı.”`:`“${T.ad} çay ${T.suad} ister, su daha uyanmamış.”`))z.sd*=.2}},
 A(dt){if(dvOrtak(dt))return;const z=KZ,t=z.ts;if(t){if(z.a==='su'){if(t.ArrowLeft||t.KeyA){z.kX=1;z.dk=1}else if(z.klv){z.kX=0;z.kY=0}z.klv=t.ArrowLeft||t.KeyA;if(t.ArrowUp||t.KeyW)z.kY=kl(z.kY+dt*2)}else if(t.ArrowUp||t.KeyW||t.Space)z.lF=kl(z.lF+dt*4)}
  KZF.dml.ak(dt);dvG('sz',z.a==='dem'&&z.lF<.9);if(z.a==='su'&&z.kx>.3&&z.kx<.7&&z.f>0&&!z.sy){z.sy=1}
  if(z.a==='dem'&&(z.ln>.7||z.p>2.3||z.pt>45))KZF.dml.bitir();if(z.a==='su'&&z.pt>60)z.kX=1},
 bitir(){const z=KZ,H=CYH[z.hy],d=z.p-1,b=Math.max(0,abs(d)-.055*H.tl);z.pd=d;z.lF=1;ses('altin');z.M.c=cyDemR(z,z.p);dvSon(100-abs(z.sd)*260-b*(d>0?120:150)-Math.max(0,z.dsk-.25)*16)},
 D(dt){const z=KZ,t=z.dm.t;if(t<2.5){z.s=1;z.kX=t>.3&&t<1.9?1:0;z.kx=lp(z.kx,z.kX,dt*8);if(z.kx>.75)z.f=Math.min(1,z.f+dt*.9);z.p=lp(z.p,1.9,dt*1.2)}else if(t<6.3){const T=CYT[z.tip];if(t<3.9){z.s=lp(.05,T.su,(t-2.5)/1.4);z.kX=0}else z.kX=t<5.6?1:0;z.kx=lp(z.kx,z.kX,dt*8);if(z.kx>.75)z.f=Math.min(1,z.f+dt*.8);z.p=z.f*.35}else{z.kX=0;z.kx=lp(z.kx,0,dt*8);z.p=Math.min(1,z.p+dt*.55);z.lf=ys(7.6,8,t)}
  dvDers(dt,[[0,()=>kzYaz('“Kaynar suyu düşünmeden dökersem...”')],[1.5,()=>{ses('kotu');kzYaz('“...yaprak haşlanır, çay acır.”')}],[2.5,q=>{q.f=0;q.p=0;q.kx=0;kzYaz(`“Kabarcığa bak. ${CYT[q.tip].ad} çay ${CYT[q.tip].suad} ister.”`)}],[6.3,()=>kzYaz('“Rengi örneğe benzeyince süzgeci kaldır.”')]],8.8)},
 tus(){if(KZ.dm)dvBasGec()},
 kam:yu=>[[yu?2.6:2.45,yu?2.65:2.25,yu?3.6:2.5],[yu?2.55:2.4,yu?1.02:1.08,.02]],
 ciz(dt){const z=KZ,Z=KAM.Z,T=CYT[z.tip];cyIsik();cyTavaCiz();pl(2.3,2.2,1.6,.5);
  /* örnek bardak ve suyun gözü */cyBar(CYSB,1,T.dem,.8);cyBar(CYB,Math.max(z.f*.92,.02),cyDemR(z,z.p),1);
  /* süzgeç */{const n=nd(I,CYB[0],CYB[1]+.4+z.lf*.4,CYB[2]);for(let i=0;i<14;i++){const a=i*PI/7;ek('kutu',nd(n,cos(a)*.19,0,sin(a)*.19,0,-a),.025,.05,.095,ALTN,7)}ek('kase',nd(n,0,-.15,0),.36,.17,.36,0xc9a24a,7);if(z.lf<.3||z.lf>.6)for(let i=0;i<12;i++){const a=i*2.4,r=.045*Math.sqrt(i);cyLf(nd(n,cos(a)*r,.0+(i%3)*.01,sin(a)*r,1.45,a),.06,.12,koyu(cyRen(T.t),.85+h(i)*.25),.5,0)}ek('sil',nd(n,.2,.01,0,0,0,-1.3),.03,.32,.03,ALTN,7);if(z.lf>.5&&Math.random()<.3)pt(CYB[0],n[13]-.16,CYB[2],0,-.4,0,.35,.03,cyDemR(z,z.p),.9,5)}
  if(z.f>.3&&Math.random()<.3)pt(CYB[0]+rr(-.1,.1),CYB[1]+.6,CYB[2],rr(-.05,.05),rr(.3,.6),0,1.1,.12,0xf4f4ee,.28,0,.3);
  /* güğüm: ocaktan bardağa, dökerken yatar */const k=kl(z.kx,0,1.25),kb=ys(.0,.3,k),dk=KZF.dml.us()===1||z.dm&&k>.75&&z.f<1||k>.72&&z.a==='su'?1:0;z.eg=lp(z.eg||0,dk,Math.min(1,dt*9));const kx=lp(CYF[0],CYB[0]+.62,k),ky=CYF[1]+kb*.42+(z.ky||0)*.62+sin(k*PI)*.05,kz_=lp(CYF[2],CYB[2],Math.min(1,k)),m=nd(I,kx,ky,kz_,0,0,z.eg*.62);cyGug(m,z.s,z.eg);
  if(z.eg>.6&&k>.7){const x=kx-.44*cos(.6),y=ky+.09,yd=z.f<1&&abs(k-1)<.35-.13*(z.ky||0)?CYB[1]+.45:.88,L=y-yd;ek('sil',nd(I,x,yd,kz_),.045,Math.max(.05,L),.045,0xbfe0e4,16);if(Math.random()<.7)pt(x,yd+.03,kz_,rr(-.3,.3),rr(.2,.7),rr(-.2,.3),.3,.03,0xdff2f2,.8,4);if((z.ky||0)>.55&&yd>1)for(let i=0;i<3;i++)ek('kure',nd(I,CYB[0]+rr(-.12,.12),CYB[1]+.03+z.f*.42,CYB[2]+rr(-.12,.12)),.05,.03,.05,0xf6efdc,12)}
  cyEt([[T.ad,[CYSB[0],.86,CYSB[2]+.22]]]);
  cyAdam({x:lp(2.95,2.5,Math.min(1,k)),z:-1.0,ry:0,...(z.a==='dem'?{hd:[CYB[0]+.42,CYB[1]+.45+z.lf*.4,CYB[2]-.05],hd2:[CYB[0]-.35,.95,-.3]}:{hd:[kx+.42,ky+.34,kz_-.12],hd2:[kx-.05,ky+.36,kz_-.36]}),eg:.12,bas:.28},dt,[1.05,-.95,.5]);
  /* usta arkada kendi bardağını doldurur: ibriği hep yukarıdan akıtır */if(!z.dm){const yu=yuR(),X=yu?1.3:.95,ZZ=yu?-.35:-.3,u=(Z*.3)%1,q=u<.62?ys(0,.22,u):1-ys(.62,.75,u),Y=1.12+q*.95,ak=u>.08&&u<.64;ek('sil',nd(I,X,.86,ZZ),.15,.18,.15,0xc8862a,16);ek('ibrik',nd(I,X+.2,Y,ZZ-.03,0,PI,q*.0+(ak?-.55:0)),.42,.5,.42,0xc8702f,7);if(ak)ek('sil',nd(I,X,1.03,ZZ),.026,Math.max(.02,Y+.1-1.03),.026,0xd8a040,16);cyUsta(X-.1,-.98,.05,{hd:[X+.32,Y+.18,ZZ-.05],hd2:[X-.16,1.02,ZZ-.1],bas:.1,basy:0,eg:.04})}}};
/* bardak: f dolu, ince belli gibi altı kalın */
function cyBar(p,f,c,s){const[x,y,z]=p;ek('sil',nd(I,x,y-.005,z),.56*s,.03,.56*s,0xf0e8d8,15);ek('sil',nd(I,x,y+.02,z),.38*s,.04*s,.38*s,0xdfeeea,16);if(f>.03){ek('sil',nd(I,x,y+.055*s,z),.36*s,.42*s*f,.36*s,c,12);ek('sil',nd(I,x,y+.055*s+.42*s*f,z),.35*s,.012,.35*s,zRen(c,0xffffff,.14),12)}for(let i=0;i<14;i++){const a=i*PI/7;ek('kutu',nd(I,x+cos(a)*.188*s,y+.5*s,z+sin(a)*.188*s,0,-a),.014,.022,.09*s,0xeaf6f4,16)}for(let i=0;i<4;i++){const a=.5+i*1.9;ek('kutu',nd(I,x+cos(a)*.19*s,y+.04,z+sin(a)*.19*s,0,-a),.01,.46*s,.02,0xeaf6f4,16)}}
/* ağzı açık bakır güğüm: s ısı, kabarcığın boyu ısıyı söyler */
function cyGug(m,s,eg){const Z=KAM.Z;ek('sil',m,.8,.34,.8,0xb8662f,7);ek('sil',nd(m,0,.27,0),.87,.06,.87,0xc8762f,7);ek('sil',nd(m,0,.33,0),.75,.02,.75,0x5f9aa8,10);ek('kon',nd(m,-.4,.25,0,0,0,1.2),.2,.2,.2,0xc8762f,7);for(const q of[-1,1])ek('kutu',nd(m,.1,.34,q*.36,0,0,0),.06,.34,.05,0x6b4527,5);ek('sil',nd(m,.1,.68,-.38,1.57),.06,.76,.06,0x6b4527,5);
 const n=s<.08?6:s<.28?24:s<.46?26:s<.74?22:30;for(let i=0;i<n;i++){const u=(Z*(1.1+s)+i*.37)%1,a=i*2.4,r=.33*Math.sqrt((i+.5)/n),b=s<.28?.026:s<.46?.055:s<.74?.095:.14+.05*sin(i);ek('kure',nd(m,cos(a)*r,.345+(s>.74?sin(Z*13+i)*.03:0),sin(a)*r),b*u*1.25,b*u,b*u*1.25,0xeaf6f4,16)}if(s>.25&&Math.random()<s*.6)pt(m[12]+rr(-.25,.25),m[13]+.5,m[14]+rr(-.2,.2),rr(-.1,.1),rr(.5,1.1),0,1.2,.2,0xf0f0ea,.12+s*.16,0,.5)}
/* ---------- 5 içir: bardağı sür, içsin, yüzünden oku ---------- */
KZF.icm={B(){const z=KZ;z.dq=cyPuan(z.sn);z.kun=cyKun(z);z.bt=null;z.oku=null;z.kyz=0;z.kyd=0;z.iy=0;kzEl('yuk')},
 bas(){const z=KZ;if(z.oku!=null){if(z.oku>.4)z.oku=Math.floor(z.oku/2)*2+2}else if(z.bt>2)z.bt=9},
 git(x,y,dx,dy){const z=KZ;if(z.oku!=null||z.bt!=null)return;z.kyd=kl(z.kyd-dy/(innerHeight*.16));if(z.kyd>.95)KZF.icm.ver()},kal(){const z=KZ;if(z.oku==null&&z.bt==null&&z.kyd<.1)KZF.icm.ver()},tus(){const z=KZ;if(z.oku!=null||z.bt!=null)KZF.icm.bas();else KZF.icm.ver()},
 ver(){const z=KZ;if(z.pt<.4||z.bt!=null)return;z.bt=0;kzEl('');kzYaz('');ses('tik')},
 A(dt){const z=KZ;if(z.oku!=null)return cyOku.A(dt);if(z.bt==null){if(z.pt>4)KZF.icm.ver();return}z.kyd=lp(z.kyd,1,Math.min(1,dt*8));z.bt+=dt;const q=z.dq;if(z.bt>.7&&!z.iy){z.iy=1;ses('su')}
  if(z.bt>1.5&&z.iy<2){z.iy=2;kzBuy(q>=70?'Ohh!':q>=45?'İçilir':'Püff!',q>=70?'i':q>=45?'':'k');ses(q>=70?'zafer':q>=45?'altin':'kotu');KAM.sar=q<45?.12:.05;if(q>=70)for(let i=0;i<40;i++)pt(CYM[0]+rr(-.7,.7),rr(1,2),-.4,rr(-.3,.3),rr(.3,1.3),rr(-.1,.5),rr(.7,1.4),.06,0xffe9a0,1,.4,0,1);if(q<45)for(let i=0;i<60;i++)pt(CYM[0]+rr(-.05,.05),1.55,-.4,rr(-.9,.9),rr(.1,1.5),rr(1.4,3.4),rr(.4,.9),.05,z.M.c,1,5)}
  const g=!G.ogr?.cay?.oku;if(g&&z.bt>2.8){z.oku=0;return}if(!g&&z.bt>1.9&&!z.kyz){z.kyz=1;ses('tik');$('kzr').innerHTML=`<div class="dvk">${z.kun.map(k=>`<b class="${k[1]?'i':'k'}">${k[0]}</b>`).join('')}</div>`}if(z.bt>4.2)kzSon(z.dq,.05)},
 kam:yu=>KZ.oku!=null?[[CYO[0],yu?2.15:1.95,yu?2.15:1.7],[CYO[0],yu?1.0:1.1,.05]]:[[CYM[0]+.1,1.75,yu?3.5:2.75],[CYM[0],yu?1.05:1.2,-.35]],
 ciz(dt){const z=KZ,Z=KAM.Z;if(z.oku!=null)return cyOku.ciz(dt);cyIsik();pl(CYM[0],2.2,1.6,.8);const b=z.bt,q=z.dq,ic=b==null?0:b<1.45?ys(.45,.8,b):1-ys(1.45,1.7,b),X=CYM[0],bx=[X,lp(.72,1.36,ic),lp(lp(.72,.1,z.kyd),-.42,ic)];cyBar(bx,b>1.2?.45:.9,z.M.c,.62);if(b==null||b<.5)for(let i=0;i<2;i++)if(Math.random()<.4)pt(X,1.15,bx[2],rr(-.05,.05),rr(.3,.5),0,1,.1,0xf4f4ee,.3,0,.25);
  const el={hd:[bx[0]+.13,bx[1]+.14,bx[2]-.05],hd2:[bx[0]-.13,bx[1]+.14,bx[2]-.05]},r=b>1.6,p={...(b==null||b<.35||r&&b>1.75?{kol:-.6,dir:-1.1,kol2:-.6,dir2:-1.1}:el),bas:ic>.5?-.12:.08,...(r?q>=70?{an:'sevin'}:q>=45?{bas:.12+sin(Z*5)*.08}:{eg:.2,bas:.25,basy:sin(Z*14)*.3}:{})},d=z.d;
  if(d)koylu(X,-.1,-.72,0,d.k?4:d.i,{s:1.04,...cyDk(d),...p});else{const U=cyUst();koylu(X,0,-.72,0,U.kad?4:1,{s:1.08,kad:!!U.kad,...U.g,...p})}if(d)cyUsta(X+1.25,-.6,-.6,{});kzAdam({x:X-1.15,z:.35,ry:.9,...(b==null?{hd:[bx[0]-.17,.92,bx[2]]}:r&&q>=70?{an:'sevin'}:{})},dt)}};
/* ---------- künye: [söz, iyi mi, nerede: y yaprak, b bardak] ---------- */
function cyKun(z){const l=[],s=z.sn,k=z.M.sk,T=CYT[z.tip];
 if(s.ovl!=null){const kr=z.krk/z.l.length;if(kr>.08)l.push(['Yaprağı parçalanmış',0,48+kr*90,'y']);else if(z.ovs>.2)l.push(['Yer yer ovulmamış',0,40+z.ovs*70,'y']);else l.push(['Yaprağı bütün',1,s.ovl-8,'y'])}
 if(s.kav!=null){if(k.yk>4)l.push(['Yanık kokuyor',0,60+k.yk,'y']);if(k.hm>8)l.push(['Ham yaprak kalmış',0,46+k.hm,'y']);if(z.tpd>.05)l.push([z.hk!=null?z.of_>0?'Fazla kararmış':'Az kararmış':'Ne yeşil ne siyah',0,45+z.tpd*200,'y']);else if(z.als>.13)l.push(['Rengi alacalı',0,36+z.als*200,'y']);else l.push([`Tam ${T.n} çay`,1,s.kav+2,'y'])}
 if(s.hrm!=null)l.push(s.hrm>=62?['Derdine göre',1,s.hrm,'b']:cyTop(z.kat)>6?['Baharatı çayı bastırmış',0,55,'b']:['Derdine uymuyor',0,75-s.hrm*.5,'b']);
 if(s.bsm!=null)l.push(z.bse>.1?['Tuğlası dalgalı',0,40+z.bse*150,'y']:['Tuğlası sıkı',1,s.bsm,'y']);if(z.ra!=null&&s.dml!=null){const r=z.ra;if(r<.6)l.push(['Su gibi, tadı yok',0,120,'b']);else if(r>1.6)l.push(['Zehir gibi acı',0,120,'b']);else if(r>1.2)l.push(['Koyu, dili buruyor',0,45+(r-1.2)*90,'b']);else if(r<.85)l.push(['Açık, tadı az',0,45+(.85-r)*120,'b'])}
 if(s.dml!=null){if(z.sd>.03)l.push(['Suyu haşlamış',0,42+z.sd*170,'b']);else if(z.sd<-.03)l.push(['Suyu ılık kalmış',0,42-z.sd*170,'b']);if(z.pd>.2)l.push(['Demi acı',0,38+z.pd*70,'b']);else if(z.pd<-.16)l.push(['Demi açık',0,38-z.pd*90,'b']);else if(abs(z.sd)<=.03)l.push([z.tip===2?'Tavşan kanı':'Demi yerinde',1,s.dml,'b'])}
 return l.sort((a,b)=>a[1]-b[1]||b[2]-a[2]).slice(0,3).map(q=>[q[0],q[1],q[3]])}
/* ilk çayda usta yaprağı ve bardağı gösterir */
const cyOku={A(dt){const z=KZ,o=z.oku+=dt,i=Math.floor(o/2);if(i>=z.kun.length){((G.ogr??={}).cay??={}).oku=1;return kzSon(z.dq,.05)}if(z.oi!==i){z.oi=i;const k=z.kun[i];ses(k[1]?'altin':'tik');kzYaz(i?'':'“Gel bakalım, ne yapmışız.”');$('kzr').innerHTML=`<div class="dvk"><b class="${k[1]?'i':'k'}">${k[0]}</b></div>`}},
 ciz(dt){const z=KZ,Z=KAM.Z,k=z.kun[Math.min(z.oi||0,z.kun.length-1)],y=k[2]==='y',X=CYO[0],p=y?[X-.36,.98,.15]:[X+.42,1.25,.15];cyIsik();pl(X,2.1,1.4,.8);cyYig(nd(I,X-.36,.86,.15,0,0,0,1.5),z.M.sk.o!=null?z.M.sk:{o:CYT[z.tip].t*100,al:4},26);cyBar([X+.42,.87,.15],.92,z.M.c,.95);for(let i=0;i<12;i++){const a=i/12*2*PI+Z;ek('kure',nd(I,p[0]+cos(a)*.3,y?.92:.96,p[2]+sin(a)*.3),.055,.055,.055,k[1]?0x18b858:0xe02414,6)}
  const v=.05*sin(Z*7),U=cyUst();koylu(X,0,-.85,0,U.kad?4:1,{s:1.1,kad:!!U.kad,...U.g,konus:1,hd:[p[0]+(y?.05:-.02),p[1]+.16+v,p[2]-.14],hd2:[X+(y?.42:-.5),1.05,-.25],bas:.25,eg:.1});oyuncu(X+1.25,0,-.75,-.6,{ben:1,w:0,f:0,bas:.2,...(k[1]&&z.dq>=70?{an:'sevin'}:{})})}};
/* ---------- yaprak yığını: kusuru üstünde. m yerde, sk yüzde ---------- */
function cyYig(m,s,n=22){for(let i=0;i<n;i++){const a=i*2.4,r=.045*Math.sqrt(n-i),y=.03+(i/n)*.1,o=kl(s.o/100+(h(i*3+1)-.5)*(s.al||0)/42,0,1),yk=h(i*5+2)*100<(s.yk||0),kr=h(i*7+3)*100<(s.kr||0),c=yk?0x17120f:cyRen(o),q=nd(m,cos(a)*r,y,sin(a)*r,1.35,a);if(kr)for(let j=0;j<3;j++)ek('kap',nd(q,(j-1)*.035,(j&1)*.03,0,0,0,j*2),.035,.045,.02,koyu(c,j&1?.8:1),12);else cyLf(q,.07,.13,c,.6,0)}(s.kf||[]).forEach((k,i)=>{for(let j=0;j<3;j++)if(KTK[k])cyTane(nd(m,cos(i*2+j*2.2)*.13,.13+j*.005,sin(i*2+j*2.2)*.13,1.2,j),k,j)})}
/* kervan çayı tuğlası: bastığın yerin yüksekliği üstünde kalır */
function cyTug(m,M){const s=M.sk,c=koyu(cyRen((s.o??90)/100),(s.pr??70)<50?.75:1);ek('kutu',nd(m,0,-.02,0),1,.04,.62,0x9a6a3c,5);s.tg.forEach((v,i)=>{ek('kutu',nd(m,-.36+i*.18,.02,0),.182,v/100*.26,.44,koyu(c,.95+(i&1)*.08),12);for(let j=0;j<4;j++)cyLf(nd(m,-.36+i*.18+(h(i*5+j)-.5)*.14,.026+v/100*.26,(h(i*7+j)-.5)*.36,1.5,j*1.7),.04,.1,koyu(c,.8+h(i+j)*.6),.5,0)});for(const q of[-1,1])ek('kutu',nd(m,q*.24,.0,0),.03,.31,.47,0xd9b56a,12);ek('sil',nd(m,0,.29,0),.2,.02,.2,s.dm?0xf0b830:0xa01030,7)}
/* gösterme sahnesi ve turnuva tezgâhı: tepside bardak ve kendi yaprağı */
function cyEser(m,M){if(M.sk?.tg)return cyTug(m,M);ek('kap',nd(m,0,-.02,0),1.0,.08,.62,0x8a2f2a,7);for(let i=0;i<20;i++){const a=i*PI/10;ek('kutu',nd(m,cos(a)*.47,.045,sin(a)*.29,0,-a),.03,.05,.13,0xd9a53c,7)}
 {const n=nd(m,-.2,.05,0),c=M.c;ek('sil',n,.32,.02,.32,0xf0e8d8,15);ek('sil',nd(n,0,.02,0),.2,.05,.2,0xdfeeea,16);[.2,.185,.165,.15,.15,.165,.185,.2].forEach((w,k)=>ek('sil',nd(n,0,.06+k*.038,0),w,.0385,w,koyu(c,.92+k*.015),12));ek('sil',nd(n,0,.364,0),.19,.006,.19,zRen(c,0xffffff,.16),12);for(let i=0;i<14;i++){const a=i*PI/7;ek('kutu',nd(n,cos(a)*.104,.385,sin(a)*.104,0,-a),.008,.012,.048,0xeaf6f4,16)}for(let i=0;i<3;i++){const a=.6+i*2.1;ek('kutu',nd(n,cos(a)*.102,.33,sin(a)*.102,0,-a),.006,.06,.014,0xeaf6f4,16)}}
 ek('sil',nd(m,.23,.03,.02),.4,.03,.4,0xf0e6d2,15);cyYig(nd(m,.23,.05,.02),M.sk);if(M.sk.dm)ek('sil',nd(m,.23,.06,.27,1.3),.1,.02,.1,0xf0b830,7);if(Math.random()<.25)pt(m[12]-.15,m[13]+.7,m[14],rr(-.05,.05),rr(.2,.4),0,1,.1,0xf4f4ee,.25,0,.2)}
