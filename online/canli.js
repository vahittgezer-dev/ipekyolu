/* Hazır modelli canlılar ve zenginlik basamakları.
   lv 0 Sade, 1 Güzel, 2 Usta işi, 3 Bey işi, 4 Efsane. Kaftan: o.lv, başlık: o.blv, kılıç: o.klv, at: tv, deve: yk.tv, ev: SUS */
const ALTN=0xf2b632,GUMS=0xdfe7ec,LVAD=['Sade','Güzel','Usta işi','Bey işi','Efsane'];
const parla=(m,x,y,z,r,c=0xffdf7a,p=.16)=>{if(BM!==I||Math.random()>p)return;const q=nd(m,x+rr(-r,r),y+rr(-r,r),z+rr(-r,r));pt(q[9],q[10],q[11],rr(-.1,.1),rr(.15,.5),rr(-.1,.1),rr(.6,1.2),.075,c,1,-.05,0,1)};
/* ---------- kılıç: m kabzada, +y namlu ---------- */
function kilicC(m,t=1){const c=[0x9a8f84,0xdfe8ee,0xeaf2f6,0xf6f2e2,0x8fe9ff][t],g=[0x4a4038,0x8a6a3a,GUMS,ALTN,ALTN][t],en=[.05,.06,.07,.095,.11][t],u=[.13,.145,.155,.17,.19][t];
 ek('kap',nd(m,0,-.13,0),.06+t*.006,.24,.06+t*.006,[0x4a3222,0x3a2418,0x7a1626,0x52136a,0x14204a][t],12);ek('kure',nd(m,0,-.15,0),.09+t*.018,.09+t*.018,.09+t*.018,g,7);ek('kap',nd(m,0,.11,-.16-t*.02,1.57),.06,.32+t*.04,.085,g,7);
 let b=nd(m,0,.13,0);for(let i=0;i<6;i++){const k=1+(i===3||i===4?(t>1?.45:.2):0);ek(i===5?'siv':'kutu',b,.022+t*.004,u*1.12,en*k*1.5,c,t===4?6:7);if(t===3&&i<5)ek('kutu',nd(b,0,0,-.01),.036,u,.022,ALTN,7);if(t===4&&i<5)ek('kutu',nd(b,0,0,en*.7),.045,u*1.1,.03,ALTN,7);b=nd(b,0,u,0,-.085)}
 if(t>1)for(const q of[-1,1])ek('kure',nd(m,q*.03,.11,0),.055,.075,.075,[0,0,0x2f7fd6,0xe0143a,0x6ff0ff][t],t===4?6:16);if(t===4){parla(m,0,.6,0,.25,0xa8f2ff,.3)}}
/* kında, belin solunda */
function kinC(m,t){const c=[0x4a3222,0x3a2a22,0x5c1424,0x2a1450,0x0f1c4a][t],g=[0x6a5a48,0x8a6a3a,GUMS,ALTN,ALTN][t],s=nd(m,0,0,0,2.55);let b=s;for(let i=0;i<4;i++){ek('kap',b,.075+t*.012,.2,.12+t*.014,c,t>2?16:12);if(t>0&&(i===0||i===3))ek('sil',nd(b,0,.05,0),.095+t*.014,.06,.14+t*.016,g,7);if(t>2)ek('kure',nd(b,-.05,.12,0),.05,.05,.05,t>3?0x6ff0ff:0xe0143a,t>3?6:16);b=nd(b,0,.17,0,-.09)}
 const k=nd(s,0,-.02,0);ek('kap',nd(k,0,-.03,0),.06+t*.006,-.22,.06+t*.006,[0x4a3222,0x3a2418,0x7a1626,0x52136a,0x14204a][t],12);ek('kure',nd(k,0,-.26,0),.09+t*.018,.09+t*.018,.09+t*.018,g,7);ek('kap',nd(k,0,-.04,-.14-t*.02,1.57),.06,.28+t*.04,.085,g,7)}
/* ---------- sorguç ve başlıklar: B baş merkezi ---------- */
const tuy=(m,c,u,g=1)=>{let b=m;for(let i=0;i<5;i++){ek('kap',b,(.05+.075*sin((i+1)*.6))*g,u*.27,.035,c,17);b=nd(b,0,u*.21,0,-.2+sin(KAM.Z*2.2+i*.7)*.05)}};
function sapka2(B,o,uz){const t=o.blv||0,m=nd(B,0,-.05,0,0,0,0,2.35),y0=.235;if(t<2){sapka(m,y0,o,uz);if(t===1&&!uz&&o.b==='s')ek('kure',nd(m,0,y0+.16,.2),.07,.09,.05,ALTN,7);return}
 const c=o.bk||0xf4f0e4,on=nd(B,0,.74,.4);
 if(t<4){const g=t===3?1.16:1.05;for(const[y,w,h,e]of[[.56,1.06,.36,-.12],[.68,1.1,.38,.1],[.82,1,.36,-.05],[.95,.74,.3,.08]])ek('kure',nd(B,0,y,-.03,e*.6-.08,0,e),w*g,h,w*1.02*g,y>.6&&y<.7?koyu(c,.93):c,12);
  ek('kure',nd(B,0,1.08,-.05),.42,.36,.42,o.ku||0xb8143a,12);if(uz)return;for(let i=0;i<(t===3?11:7);i++){const a=(i/(t===3?10:6)-.5)*2.6;ek('kure',nd(B,sin(a)*.56*g,.66+cos(a*1.3)*.06,cos(a)*.55*g-.03),.075,.075,.075,t===3?(i&1?0xfaf6ee:ALTN):ALTN,t===3&&i&1?16:7)}}
 else{ek('sil',nd(B,0,.5,-.02),1.03,.2,1.05,ALTN,7);ek('kure',nd(B,0,.66,-.03),.96,.62,.98,0x4a0f5e,12);for(let i=0;i<9;i++){const a=i/9*2*PI;ek('siv',nd(B,sin(a)*.49,.68,cos(a)*.5-.02,cos(a)*.12,0,-sin(a)*.12),.17,i%9===0?.42:.27,.09,ALTN,7);ek('kure',nd(B,sin(a)*.525,.6,cos(a)*.535-.02),.085,.11,.085,i%3===0?0x6ff0ff:i%3===1?0xff2a4a:0x3dff9a,i%3===0?6:16)}if(uz)return;ek('kure',nd(B,0,1.0,-.03),.2,.2,.2,ALTN,7);parla(B,0,.95,0,.5,0xffe49a,.3)}
 /* sorguç */ek('kure',nd(on,0,0,.17),.2,.26,.12,ALTN,7);ek('kure',nd(on,0,0,.235),.12,.17,.07,[0,0,0x18a06a,0xe0143a,0x6ff0ff][t],t===4?6:16);
 for(let i=0;i<t-1;i++){const a=(i-(t-2)/2)*.5;tuy(nd(on,sin(a)*.08,.1,.1,-.1,0,-a),[[0xffffff],[0xffffff,0xe0143a],[0xffe7a0,0xffffff,0xffe7a0]][t-2][i],.62+t*.09,1.15)}}
/* kolu verilen noktaya uzatır: omuzdan dirseğe, dirsekten ele. S omuz (dünya), H hedef, u l boylar, p dirseğin düşeceği yön */
function kolIK(S,H,u,l,p,s){let d=[H[0]-S[0],H[1]-S[1],H[2]-S[2]],L=Math.hypot(...d)||1e-3;const n=d.map(v=>v/L),uz=kl(L/(u+l)*1.03,1,1.45);u*=uz;l*=uz;L=kl(L,Math.abs(u-l)+.01,u+l-.004);const a=(u*u-l*l+L*L)/(2*L),h2=Math.sqrt(Math.max(0,u*u-a*a)),k=p[0]*n[0]+p[1]*n[1]+p[2]*n[2];let q=p.map((v,i)=>v-n[i]*k);const ql=Math.hypot(...q)||1;q=q.map(v=>v/ql);const E=S.map((v,i)=>v+n[i]*a+q[i]*h2),T=S.map((v,i)=>v+n[i]*L),
 f=(A,B,Z0)=>{const y=nrm([A[0]-B[0],A[1]-B[1],A[2]-B[2]]),zk=Z0[0]*y[0]+Z0[1]*y[1]+Z0[2]*y[2],z=nrm(Z0.map((v,i)=>v-y[i]*zk)),x=[y[1]*z[2]-y[2]*z[1],y[2]*z[0]-y[0]*z[2],y[0]*z[1]-y[1]*z[0]];return Float32Array.from([...x.map(v=>v*s),...y.map(v=>v*s*uz),...z.map(v=>v*s),...A])};
 const z0=T.map((v,i)=>v-E[i]);return[f(S,E,z0),f(E,T,q.map(v=>-v))]}
/* ---------- insan ---------- */
let YENI=1;
const imek=(pr,kr,m,c,mt)=>mek('i'+pr+(kr<0?'':kr),MO.i,pr,kr,m,1,1,1,c,mt);
function insan2(x,y,z,ry,o){/* kameranın dibine giren çizilmez, görüntüyü kapatmasın */if(mod==='sehir'&&!IC&&!KL&&!KG&&!PZ&&!GR&&BM===I&&!o.ben&&KAM.dib!==0){const a=x-KAM.E[0],b=z-KAM.E[2];if(a*a+b*b<2.6)return}const f=o.f||0,w=o.w??0,s=o.s||1.12,ya=o.yat||0,Z=KAM.Z,no=x*3.1+z*1.7,uz=Math.hypot(x-KAM.E[0],z-KAM.E[2])>20&&BM===I||BM!==I&&BG[0]===1,D=MO.i,ten=(o.ten??(Math.abs(o.k||0)%4))%4,lv=o.lv||0,mt=18+ten+4*lv,ks=Math.abs((o.k||0)>>4)+Math.abs((o.sak||0)>>5)+ten*5+(o.bk||0)%7;
 const er=!o.kad&&o.sak!==0,yz=o.yz??(er?['bB','bK','bM','bB','bR'][ks%5]:o.kad?['oM','oR'][ks%2]:['bM','bK','bR'][ks%3]),gv=o.zirh?'K':o.gv||(lv||o.kad&&ks%2?'M':ks%3?'R':'B');
 const m=nd(BM,x,y+Math.abs(ya)*.16,z,-ya*1.45,ry,0,s),ot=o.otur||o.binek,kr=o.an&&D.an[o.an]?mkar(D,o.an,o.at??Z/(D.an[o.an][2]||1)+no):ot?mkar(D,'otur',Z*.25+no):w>(o.ben?.45:.75)?mkar(D,'kos',f/PI/2):w>.12?mkar(D,'yur',f/PI/2):mkar(D,'dur',Z*.35+no),oz=!(o.an&&o.an!=='yur')&&(o.kol!==undefined||o.kol2!==undefined||o.dir!==undefined||o.hd||o.hd2||o.e&&o.e!=='fen');
 const t=nd(m,0,ot?o.binek?.1:.02:0,0,(o.eg||0)*.6,ot?0:(o.don||0)*.6);imek('g'+gv,kr,t,o.k,mt);
 const cm=mcar(t,mmat(D,kr,'chest')),g=nd(cm,0,.5976,0),kf=o.ku||0x8c1c30;
 /* baş */const bb=D.b.head,B=nd(mcar(t,mmat(D,kr,'head')),bb[0],bb[1],bb[2],o.bas||0,o.basy??(1-w)*sin(Z*.55+no*2)*.22),sac=o.kad?o.bk||0xe8d9c0:o.sak||[0x2e2018,0x4a2e1a,0x1c1512,0x6b4526][ks%4];
 imek(yz,-1,nd(B,-bb[0],-bb[1],-bb[2]),sac,18+ten);
 if(!uz&&er&&yz!=='bB'){for(const q of[-1,1])ek('kap',nd(B,q*.01,.21,.41,0,0,-q*1.75),.085,.23,.07,sac,17);if(ks%2)ek('kure',nd(B,0,.0,.24,.25),.46,.32,.36,sac,17)}if(o.uzs)ek('kap',nd(B,0,.08,.3,.1),.3,-.55,.16,sac,17);
 if(o.konus)ek('kure',nd(B,0,.15,.385),.15,.03+.07*Math.abs(sin(Z*9+sin(Z*5)*2)),.07,0x4a1812);
 /* etek: kadında hep, erkekte usta işinden yukarı uzun kaftan */
 if(o.kad||lv>1&&!o.zirh){const e=nd(t,0,ot?.3:.14,0),b2=1.02+w*.12+(lv>2?.08:0);ek('etek',e,b2,.46,.88+w*.18,o.k,17);if(lv>1&&!uz)for(let i=0;i<14;i++){const a=i/14*2*PI;ek('kure',nd(e,sin(a)*b2*.49,.03,cos(a)*(.88+w*.18)*.49),.09,.07,.09,lv>2&&i&1?0xfaf6ee:ALTN,lv>2&&i&1?16:7)}}
 if(o.kad){const c=o.bk||0xe8d9c0;ek('kap',nd(B,0,.62,-.19,.1),.86,-1.02,.48,c,17);const bl=o.blv||0;if(!uz){ek('sil',nd(B,0,.6,-.04,-.42),1.02,.05+bl*.02,1,o.ku||0xd9a53c,7);if(bl||lv>1){ek('kure',nd(B,0,.72,.4),.13,.17,.08,0xe0143a,16)}}if(bl>1)sapka2(B,o,uz)}else sapka2(B,o,uz);
 if(o.ort)ek('kure',nd(B,0,.2,.1,.1),1,.5,.95,o.ort,12);
 /* kollar: ya yürüyüşün kendi kolu ya da işe göre bükülen kol */
 const hi=[];for(const q of[1,-1]){const y=q>0?'l':'r',us='u'+y+gv,al='k'+y+gv;if(!oz){imek(us,-1,mcar(t,mmat(D,kr,'upperarm'+y)),o.k,mt);const c=mcar(t,mmat(D,kr,'lowerarm'+y));imek(al,-1,c,o.k,mt);const h=D.b['hand'+y],e=nd(mcar(t,mmat(D,kr,'hand'+y)),h[0],h[1],h[2],0,0,q*PI/2);if(q>0)hi.push(e,0);else hi.push(e,e)}
  else{const ko=q>0?(o.kol??sin(f+PI)*w*.6):(o.kol2??sin(f)*w*.6),di=q>0?(o.dir??(-.22-w*.5)):(o.dir2??(-.22-w*.5)),S=D.b['upperarm'+y],L=D.b['lowerarm'+y],hd=q>0?o.hd:o.hd2,sw=hd&&nd(cm,S[0],S[1],S[2]),ik=hd&&kolIK([sw[9],sw[10],sw[11]],hd,.2415*s,.33*s,(q>0?o.dy:o.dy2)||[(q>0?1:-1)*cos(ry)*.7,-1,-(q>0?1:-1)*sin(ry)*.7],s),a=hd?ik[0]:nd(cm,S[0],S[1],S[2],ko,0,q*(q>0?o.ac||(o.e?.34:.5):o.ac2||(o.e?.34:.5))),r=nd(a,0,0,0,0,0,-q*PI/2);imek(us,-1,nd(r,-S[0],-S[1],-S[2]),o.k,mt);
   const c=hd?ik[1]:nd(a,0,-.2415,0,di),r2=nd(c,0,0,0,0,0,-q*PI/2);imek(al,-1,nd(r2,-L[0],-L[1],-L[2]),o.k,mt);if((hd||di<-.7)&&!uz)ek('kure',c,.2,.2,.2,koyu(o.k,lv?.95:.8),17);const e=nd(c,0,-.33,.01);if(q>0)hi.push(e,ko+di);else hi.push(c,e)}}
 /* ---- zenginlik ---- */
 if(lv>2||o.pel){const pc=o.pel||kf;const p=nd(cm,0,1.06,-.05,-.05-w*.5+sin(Z*2.4+no)*.03);imek('pel',-1,nd(p,0,-1.06,.02,0,0,0),pc,17);if(lv>2)ek('kap',nd(p,-.3,-.02,-.12,0,0,-1.57),.17,.6,.17,0xfbf4e4,17)}
 if(lv>2&&!uz){/* kürk yaka */for(let i=0;i<11;i++){const a=(i/10-.5)*4.6;ek('kure',nd(cm,sin(a)*.31,1.17-cos(a)*.04,cos(a)*.27),.23,.2,.23,i&1?0xfbf4e4:0xeadfc8,17)}ek('kure',nd(cm,0,1.0,.36),.19,.22,.08,ALTN,7);ek('kure',nd(cm,0,1.0,.395),.12,.15,.06,lv>3?0x6ff0ff:0xe0143a,lv>3?6:16)}
 if(lv===4){for(const q of[-1,1]){ek('kure',nd(cm,q*.33,1.13,0,0,0,-q*.3),.34,.2,.36,ALTN,7);ek('siv',nd(cm,q*.44,1.16,0,0,0,-q*.9),.13,.24,.13,ALTN,7)}if(!uz){parla(t,0,.7,0,.75,0xffdf7a,.4);if(BM===I&&!o.binek&&!ot){const h=nd(m,0,.03,0,0,Z*.6);for(let i=0;i<10;i++){const a=i/10*2*PI;ek('kutu',nd(h,sin(a)*.72,0,cos(a)*.72,0,a),.2,.012,.045,0xffc94a,6)}}}}
 if(o.ksm&&!uz)kesim(cm,t,o.ksm,o,ot,w,no);
 if(o.klv!==undefined&&o.e!=='kil'&&!uz)kinC(nd(t,.36,.62,-.02,0,-.1,.12),o.klv);
 elde(hi,g,o.e==='kil'?{...o,e:0}:o,uz);if(o.e==='kil'){if(o.an)kilicC(nd(hi[2],0,0,.03,1.5),o.klv??1);else kilicC(nd(hi[0],0,0,.03,1.5),o.klv??1)}
 m.el=[hi[0],hi[3]];return m}
/* ---------- dört ayaklılar ---------- */
const hmek=(a,kr,m,c)=>mek(a+'g'+kr,MO[a],'govde',kr,m,1,1,1,c,38);
const hkr=(D,f,w,Z,no,h=.18)=>w>.75&&D.an.kos?mkar(D,'kos',f/PI/2):w>.1?mkar(D,'yur',f/PI/2):(mod==='yer'||mod==='sehir')&&BM===I&&!KAM.kutu&&!KN&&!GR&&!ELD&&typeof hyKare!=='undefined'&&(D===MO.d||D===MO.a||D===MO.e)?hyKare(D===MO.d?'d':D===MO.a?'a':'e',D,Z,no):mkar(D,'dur',Z*h+no*.1);
function agiz(D,h,c){if(!BM.vit)return;const a=D.b.agiz,A=nd(h,a[0],a[1]+.12,a[2]-.53);BM.bas=A;disler(A,-.12,.53,.17,c)}
const puskul=(m,x,y,z,c,s=1)=>{ek('kure',nd(m,x,y,z),.07*s,.07*s,.07*s,ALTN,7);ek('kap',nd(m,x,y,z,sin(KAM.Z*2.6+x*3+z*4)*.16),.07*s,-.2*s,.07*s,c,17)};
function deve2(x,y,z,ry,f,w,yk,s,cok){const D=MO.d,Z=KAM.Z,no=x+z*2,kr=cok>.5?D.an.cok[0]:hkr(D,f,w,Z,no),t=nd(BM,x,y,z,0,ry,0,s),m=nd(BM,x,y+Math.abs(sin(f))*w*.05-cok*1.02*s,z,0,ry,sin(f)*w*.03,s),tv=yk?.tv||0;hmek('d',kr,t,yk?.r?(yk.r&0xffffff)+0x14000000:0xffffff);
 const h=mcar(t,mmat(D,kr,'Head')),kp=(Z*.29+no)%1>.96?.02:.07,uz=BG[0]===1;for(const q of['L','R'])ek('kure',nd(h,...D.b['Xtra_Eye_'+q]),.05,kp,.075,0x1a100a,16);
 const hb=D.b.Xtra_Mouth;ek('sil',nd(h,0,hb[1]-.06,hb[2]+.16,1.35),.25,.035,.27,tv>1?ALTN:0xb8143a,tv>1?7:12);agiz(D,h,0xa67848);
 deveyuk(m,m,f,w,yk);if(!tv||uz&&tv<3)return;const o=yk.o;
 /* örtü: uzun, saçaklı */for(const q of[-1,1]){if(tv>1){ek('kutu',nd(m,q*.49,.98,-.08,0,0,q*.07),.045,1.1,1.5,o,12);ek('kutu',nd(m,q*.53,.98,-.08,0,0,q*.07),.045,.1,1.54,ALTN,7);ek('kutu',nd(m,q*.52,1.45,-.08,0,0,q*.07),.045,.06,1.52,ALTN,7)}for(let i=0;i<(tv>1?8:5);i++)puskul(m,q*(tv>1?.55:.5),tv>1?1:1.17,-.78+i*(tv>1?.2:.32),tv>2?(i&1?0xffffff:0xe0143a):0xe7c24f,1.15)}
 /* boyunluk ve alın */const by=D.b.Neck2,bn=mcar(t,mmat(D,kr,'Neck2'));ek('sil',nd(bn,by[0],by[1]-.02,by[2]+.02,.75),.4,.09,.46,tv>1?ALTN:o,tv>1?7:12);for(let i=0;i<5;i++){const a=(i-2)*.5;puskul(bn,by[0]+sin(a)*.2,by[1]-.02-cos(a)*.08,by[2]+.04+cos(a)*.2,tv>2?0xffffff:0xe0143a)}
 if(tv>1){const e=D.b.Head,a=nd(h,0,e[1]+.13,e[2]+.12);ek('kure',a,.17,.1,.2,ALTN,7);ek('kure',nd(a,0,.03,.09),.09,.07,.07,tv>3?0x6ff0ff:0xe0143a,tv>3?6:16);for(let i=0;i<tv-1;i++)tuy(nd(a,0,.03,-.03,-.25-i*.1,0,(i-(tv-2)/2)*.45),[0xffffff,0xe0143a,0xffe7a0][i],.5)}
 if(tv>2){/* ipek tahtırevan */const T=nd(m,0,cok>.5?2.0:2.25,-.1);for(const a of[-1,1])for(const b of[-1,1]){ek('sil',nd(T,a*.56,0,b*.66),.07,1.3,.07,ALTN,7);ek('kure',nd(T,a*.56,1.36,b*.66),.13,.15,.13,tv>3?0xffd98a:ALTN,tv>3?6:7);ek('kap',nd(T,a*.57,1.28,b*.58,0,0,a*.03),.13,-1.1,.32,0xf4e9d0,12)}
  ek('kutu',nd(T,0,1.26,0),1.3,.1,1.5,ALTN,7);ek('kubbe',nd(T,0,1.33,0),1.25,.72,1.45,o,12);for(let i=0;i<6;i++){const a=i/6*2*PI;puskul(T,sin(a)*.62,1.26,cos(a)*.74,0xffffff)}ek('kure',nd(T,0,2.06,0),.17,.2,.17,ALTN,7);ek('siv',nd(T,0,2.12,0),.09,.32,.09,ALTN,7);
  if(tv>3){for(const q of[-1,1])ek('kure',nd(m,q*.5,1.75,.72),.12,.5,.5,ALTN,7);ek('kure',nd(m,0,1.62,1),.52,.62,.2,ALTN,7);ek('kure',nd(m,0,1.64,1.1),.16,.2,.08,0x6ff0ff,6);parla(m,0,2.6,0,1.1,0xffdf7a,.5)}}}
function at2(x,y,z,ry,f,w,c,tv=0){const ES=c===0x7a6a58||c===0x8a8078,D=ES?MO.e:MO.a,Z=KAM.Z,no=x*2+z,kr=hkr(D,f,w,Z,no,.16),t=nd(BM,x,y,z,0,ry,0,ES&&c===0x7a6a58?1.12:1.02);hmek(ES?'e':'a',kr,t,c);
 const uz=BG[0]===1,h=mcar(t,mmat(D,kr,'Head')),kp=(Z*.27+no)%1>.965?.012:.05;for(const q of['L','R'])ek('kure',nd(h,...D.b['Xtra_Eye_'+q]),.045,kp,.06,0x120a06,16);agiz(D,h,koyu(c,.6));
 const S=D.b.Spine1,sp=mcar(t,mmat(D,kr,'Spine1')),m=nd(sp,0,0,0),oy=ES?-.28:0,K=[0x7a5a3a,0x8c1c30,0x1c3f7a,0x5c0f2a,0x2a0f52][tv],G=tv>1?tv===2?GUMS:ALTN:0xd9a53c,sr=(X,Y,Q,W)=>nd(m,X,Y+oy,Q,0,0,W||0);
 if(ES||tv<0)return m;
 ek('kap',nd(sr(0,1.47,tv>1?-.5:-.4),0,0,0,1.57),tv>1?.8:.64,tv>1?1.04:.86,.36,K,12);for(const q of[-1,1]){const u=tv>1?.95:.55;ek('kutu',sr(q*(tv>1?.4:.35),1.54-u,.02,q*(tv>1?.06:.1)),.035,u,tv>1?1.05:.72,K,12);ek('kutu',sr(q*(tv>1?.415:.365),1.54-u,.02,q*(tv>1?.06:.1)),.04,.08,tv>1?1.08:.76,tv?G:0x5a4028,tv>1?7:12);if(tv>1&&!uz)for(let i=0;i<6;i++)puskul(m,q*.42,1.54-u,-.45+i*.19,tv>2?0xffffff:0xe0143a,.9)}
 ek('kap',nd(sr(0,1.62,-.24),0,0,0,1.57),.38,.5,.16,tv>2?0x8a1626:0x4a2a18,tv>2?12:0);ek('kure',sr(0,1.72,.26),.13,.2,.12,tv?G:0x5a3a22,tv?7:0);if(tv>1)ek('kure',sr(0,1.72,-.3),.34,.24,.1,G,7);
 if(uz&&tv<3)return m;/* dizgin */const a=D.b.agiz,hd=D.b.Head;const YZ=(q)=>[0,lp(hd[1],a[1],q),lp(hd[2],a[2],q)];{const p=YZ(.68);ek('sil',nd(h,p[0],p[1],p[2]-.06,2.4),.2,.03,.23,tv>1?G:0x3a2418,tv>1?7:0)}
 if(tv>1){const bn=mcar(t,mmat(D,kr,'Neck1')),b=D.b.Neck1;ek('sil',nd(bn,0,b[1]-.0,b[2]+.05,.9),.34,.08,.6,G,7);for(let i=0;i<5;i++)puskul(bn,(i-2)*.08,b[1]-.2+Math.abs(i-2)*.05,b[2]+.24,tv>2?0xffffff:0xe0143a,1);
  const u=nd(h,0,hd[1]+.13,hd[2]+.08);for(let i=0;i<tv-1;i++)tuy(nd(u,0,0,-.02,-.2-i*.12,0,(i-(tv-2)/2)*.4),[0xffffff,0xe0143a,0xffe7a0][i],.46)}
 if(tv>2){/* zırh: alınlık, göğüslük, sağrılık */for(let i=0;i<4;i++){const p=YZ(.12+i*.2);ek('kure',nd(h,0,p[1]+.075,p[2]+.075,.85),.17-i*.018,.22,.07,G,7)}{const p=YZ(.16);ek('kure',nd(h,0,p[1]+.125,p[2]+.13),.08,.08,.06,tv>3?0x6ff0ff:0xe0143a,tv>3?6:16)}
  ek('kure',sr(0,1.22,.72),.56,.5,.2,G,7);ek('kure',sr(0,1.24,.82),.14,.18,.08,tv>3?0x6ff0ff:0xe0143a,tv>3?6:16);for(const q of[-1,1])ek('kure',sr(q*.24,1.36,-.78,q*.2),.2,.5,.5,G,7);ek('kure',sr(0,1.52,-.8),.42,.16,.52,G,7);
  if(tv>3){for(const q of[-1,1])for(const n of['Finger01','Toe01']){const k=(q>0?'L_':'R_')+n;if(D.b[k]&&D.k[k]!==undefined){const p=nd(mcar(t,mmat(D,kr,k)),...D.b[k]);ek('sil',nd(p,0,.05,0),.17,.05,.17,0xffc94a,6);if(w>.2&&BM===I&&Math.random()<.2)pt(p[9],p[10],p[11],rr(-.4,.4),rr(.3,.9),rr(-.4,.4),rr(.4,.8),.09,0xffc94a,1,.5,0,1)}}parla(m,0,1.4,0,.9,0xffdf7a,.45)}}
 return m}
const hayM=(a,x,y,z,r,f,w,c,s=1,h=.18)=>{const D=MO[a],kr=hkr(D,f,w,KAM.Z,x+z*2,h),t=nd(BM,x,y,z,0,r,0,s);hmek(a,kr,t,c);return t};
const okuz2=(m,f,w,c=0xffffff,s=1)=>hmek('o',hkr(MO.o,f,w,KAM.Z,0),nd(m,0,0,0,0,0,0,s),c);
/* ---------- ev, bark, tuğla, taş ---------- */
let SUS=0;const SUSL=[['Kerpiç ve ahşap',0],['Kesme taş',900],['Mermer ve çini',3200],['Altın kubbeli saray',9500]];
const SUSY=['','Duvarlar kesme taş oldu. Sokak köpekleri bile ayaklarını silerek geçiyor.','Mermer geldi, çini döşendi. Komşular gelip duvarında saçını düzeltiyor.','Kubbe altınla kaplandı. Güneş sabah önce sana uğruyor, sonra işe gidiyor.'];
function susle(c,mt){const L=SUS;if(mt===1||mt===8||mt===9||mt===0&&c===0xc98a5a)return c===SV?[[0,0xb9a98c,0x0e8c96,ALTN][L],[0,8,3,7][L]]:[[0,0xddd2ba,0xf3eee4,0xfaf6ee][L],L===1?8:L===2?9:1];if(mt===5)return[[0,0x5c3620,0x4a2430,0x6a1f3a][L],5];if(c===SV)return[[0,0xb9a98c,0x0e8c96,ALTN][L],[0,mt,3,7][L]];if(c===0xa8623a||c===0xa8623c||mt===14&&c>0xb00000)return[[0,0x8c3a2a,0x0e7f86,ALTN][L],[0,mt,3,7][L]];if(mt===12&&L===3&&(c===0xb8143a||c===0xa62c2c))return[0x5a1a7a,12];return[c,mt]}
const susla=(p,f)=>{SUS=YENI!==undefined?p?.sus||0:0;try{return f()}finally{SUS=0}};
/* evin etrafı: basamak yükseldikçe bahçe büyür */
function susBahce(p,yy){const L=p.sus||0;if(!L)return;const Z=KAM.Z,o=p.parca.find(q=>q.t==='oda'&&!q.yan)||p.parca.find(q=>q.t==='tezgah'&&!q.yan);if(!o)return;const ev=o.t==='oda',m=nd(I,o.x,yy(o.x,o.z),o.z,0,o.r),on=ev?2.2:1.8,gc=KAM.gun<.24||KAM.gun>.8,tas=[0,0xcfc3a8,0xf3eee4,0xfaf6ee][L];
 /* halı yol ve direkler */ek('kutu',nd(m,0,.03,on+2.1),1.5,.05,4.2,[0,0x8a7a62,0x0e7f86,0xb8143a][L],L>1?12:8);if(L>1)for(const q of[-1,1])ek('kutu',nd(m,q*.7,.05,on+2.1),.12,.05,4.2,ALTN,L>2?7:12);
 for(const q of[-1,1])for(let i=0;i<(L>1?3:1);i++){const d=nd(m,q*1.35,0,on+.6+i*1.6);ek('kutu',d,.4,.18,.4,tas,8);ek('sil',nd(d,0,.15,0),.17,1.5,.17,tas,L>1?1:8);ek('kutu',nd(d,0,1.62,0),.34,.1,.34,L>2?ALTN:tas,L>2?7:8);ek('kure',nd(d,0,1.86,0),.28,.34,.28,gc||L>2?0xffc46a:0xf0e0b8,gc||L>2?6:16);if(gc&&i===0){const b=nd(d,0,1.9,.3);pl(b[9],b[10],b[11],1.6)}}
 for(const q of[-1,1]){const d=nd(m,q*2.7,0,on+.4),k=KFT[G.gy.kaftan][1];ek('sil',d,.1,4.2+L*.5,.1,L>1?ALTN:0x6b4527,L>1?7:5);ek('kure',nd(d,0,4.3+L*.5,0),.24,.28,.24,ALTN,7);for(let i=0;i<4;i++)ek('kutu',nd(d,.18+i*.24,3.1+L*.5+sin(Z*3.4-i*.8)*.05*i,sin(Z*3-i*.9)*.07*i),.25,.9,.04,i===3?ALTN:k,12)}
 if(L>1){/* havuz */const h=nd(m,0,0,on+5.6);ek('sil',h,2.9,.42,2.9,tas,8);ek('sil',nd(h,0,.4,0),2.5,.05,2.5,0x2fb4cc,10);ek('sil',nd(h,0,.4,0),.3,.75,.3,tas,8);ek('kase',nd(h,0,1.05,0),1.2,.34,1.2,L>2?ALTN:tas,L>2?7:8);ek('siv',nd(h,0,1.3,0),.16,.6,.16,0x9fe4f0,10);if(Math.random()<.7){const a=rr(0,6.28),b=nd(h,0,1.85,0);pt(b[9],b[10],b[11],cos(a)*.8,1.1,sin(a)*.8,.9,.07,0xbfeef6,.8,4)}
  for(const q of[-1,1])for(let i=0;i<2;i++){const d=nd(m,q*2.7,0,on+2.2+i*1.7);ek('sil',d,.7,.4,.7,0xb0613a,L>2?7:8);ek('siv',nd(d,0,.35,0),.75,1.9,.75,0x3f7a3a,14)}}
 if(L>2&&ev){for(const a of[-1,1])for(const b of[-1,1]){const d=nd(m,a*2.35,3.05,b*2.05);ek('sil',d,.3,.7,.3,tas,8);ek('kubbe',nd(d,0,.7,0),.5,.5,.5,ALTN,7);ek('siv',nd(d,0,1.15,0),.08,.4,.08,ALTN,7)}ek('siv',nd(m,0,4.4,0),.14,1,.14,ALTN,7);ek('kure',nd(m,0,5.35,0),.26,.26,.26,ALTN,7);parla(m,0,4.4,0,2.2,0xffe49a,.5);parla(m,0,1,on+5.6,1.6,0xffe49a,.2)}}
/* ---------- kedi ve fil ---------- */
function kedi2(x,y,z,r,f,k,c,g=1){const D=MO.m,Z=KAM.Z,no=x*3+z*5,kr=k==='yur'?mkar(D,'yur',f):mkar(D,k,Z*(k==='yala'?.45:.3)+no),t=nd(BM,x,y,z,0,r,0,g);hmek('m',kr,t,c);if(BG[0]===1)return t;
 const h=mcar(t,mmat(D,kr,'Bone004')),b=D.b,kp=(Z*.13+no)%1>.965?.15:1;for(const e of['g0','g1']){const q=b[e][2]<b.bu[2]?-1:1,[X,Y,W]=b[e];ek('kure',nd(h,X,Y,W),.044,.044*kp,.03,0xd8ff6a,geceMi()?6:16);if(kp===1)ek('kure',nd(h,X+.0085,Y+.0085,W+q*.002),.03,.036,.014,0x14100c,16)}ek('kure',nd(h,...b.bu),.022,.02,.018,0xc4646a,16);return t}
function fil2(m0,c,v,ort,S){const D=MO.f,s=v===0,kr=s?0:mkar(D,'dur',v*.14),m=nd(m0,0,0,0,0,0,0,S),K=koyu(c,.9);hmek('f',kr,m,c);const h=mcar(m,mmat(D,kr,'Bone003')),b=D.b;
 for(const e of['g0','g1'])ek('kure',nd(h,...b[e]),.09,(v*.21)%1>.95?.02:.11,.11,0x1a1210,16);
 for(const q of[-1,1]){const a=nd(h,q*.36,.98,.5,.12,q*(.5+sin(v*1.1)*.2),q*.12);ek('kure',nd(a,q*.42,0,0),1.05,1.3,.13,K,17);ek('kure',nd(a,q*.45,-.04,.045),.78,1,.08,mix3(c),17)}
 if(ort){ek('kutu',nd(m,0,3.3,0),1.5,.12,1.9,ort,3);for(const q of[-1,1]){ek('kutu',nd(m,q*.93,2,0,0,0,q*.12),.07,1.3,1.9,ort,3);for(let k=0;k<6;k++)ek('sil',nd(m,q*1.03,1.86,-.85+k*.34),.1,.2,.1,ALT,7)}}}
const mix3=c=>{const f=s=>c>>s&255;return Math.min(255,f(16)*1.05+22)<<16|Math.min(255,f(8)*.95+8)<<8|Math.min(255,f(0)*.95+8)};
