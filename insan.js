/* Chibi insanlar: yeni bedenler eski hareket karelerini kullanır; yalnız dönüşler alınır, eklem yerleri yeni bedenin kendi ölçüsüdür */
{const E=MO.i,J=KSI.b,D={an:E.an,k:KSI.k,b:J,n:E.n,par:{}},co=(s,T)=>{const q=atob(s),u=new Uint8Array(q.length);for(let i=0;i<u.length;i++)u[i]=q.charCodeAt(i);return T?new T(u.buffer):u.buffer};
 for(const p in KSI.par){const[nv,ni,v,i]=KSI.par[p];D.par[p]={nv,ni,v:new DataView(co(v)),i:co(i,Uint16Array)}}delete KSI.par;
 const AT=[['hips'],['spine','hips'],['chest','spine'],['head','chest'],...['l','r'].flatMap(q=>[['upperarm'+q,'chest'],['lowerarm'+q,'upperarm'+q],['wrist'+q,'lowerarm'+q],['hand'+q,'wrist'+q],['upperleg'+q,'hips'],['lowerleg'+q,'upperleg'+q],['foot'+q,'lowerleg'+q],['toes'+q,'foot'+q]])],nk=E.f.length/12/E.n,f=new Int16Array(E.f.length),
 R=(M,v)=>[M[0]*v[0]+M[3]*v[1]+M[6]*v[2],M[1]*v[0]+M[4]*v[1]+M[7]*v[2],M[2]*v[0]+M[5]*v[1]+M[8]*v[2]],ck=(A,B)=>{const o=new Array(9);for(let c=0;c<3;c++){const q=R(A,[B[c*3],B[c*3+1],B[c*3+2]]);o[c*3]=q[0];o[c*3+1]=q[1];o[c*3+2]=q[2]}return o},duz=(A,u)=>{const x=[1,0,0,0,1,0,0,0,1],o=A.map((v,i)=>i<9?v*(1-u)+x[i]*u:0),n=(a,b,c)=>{const l=Math.hypot(a,b,c)||1;return[a/l,b/l,c/l]},Y=n(o[3],o[4],o[5]);let X=[o[0],o[1],o[2]];const d=X[0]*Y[0]+X[1]*Y[1]+X[2]*Y[2];X=n(X[0]-d*Y[0],X[1]-d*Y[1],X[2]-d*Y[2]);return[...X,...Y,X[1]*Y[2]-X[2]*Y[1],X[2]*Y[0]-X[0]*Y[2],X[0]*Y[1]-X[1]*Y[0]]},tr=A=>[A[0],A[3],A[6],A[1],A[4],A[7],A[2],A[5],A[8]],ad=new Array(nk).fill('');
 for(const a in E.an)for(let i=0;i<E.an[a][1];i++)ad[E.an[a][0]+i]=a;
 for(let k=0;k<nk;k++){const M={},p={},N={},eski={},a=ad[k],yer=a==='otur'||a==='bagdas';for(const b in E.k){const m=mmat(E,k,b);for(let c=0;c<3;c++){const l=Math.hypot(m[c*3],m[c*3+1],m[c*3+2])||1;for(let i=0;i<3;i++)m[c*3+i]/=l}M[b]=m;const q=R(m,E.b[b]);eski[b]=[q[0]+m[9],q[1]+m[10],q[2]+m[11]]}
  const dar=a==='dur'?.12:a==='yur'||a==='salin'?.10:a==='kos'?.05:0;
  for(const[b,u]of AT){let m=M[b];if(dar&&/arm|wrist|hand/.test(b)){const q=b.endsWith('l')?-1:1,c=Math.cos(dar),s=Math.sin(dar)*q,z=[c,s,0,-s,c,0,0,0,1],C=M.chest;m=ck(ck(ck(C,z),tr(C)),m)}if(/leg|foot|toes/.test(b)){const u=/toes/.test(b)?1:a==='dur'||a==='sevin'||a==='anlat'?.72:a==='yur'?.38:a==='kos'?.15:0;if(u)m=/toes/.test(b)?N[b.replace('toes','foot')]:duz(m,u)}N[b]=m;
   if(!u){const e=eski.hips,o=E.b.hips;p[b]=yer?[e[0],e[1]+(a==='bagdas'?.02:.04),e[2]]:[J.hips[0]+(e[0]-o[0]),J.hips[1]+(e[1]-o[1])*1.1,e[2]-o[2]]}else{const q=R(N[u],J[b].map((v,i)=>v-J[u][i]));p[b]=p[u].map((v,i)=>v+q[i])}}
  let dy=0;if(!yer){let e=9,y=9;for(const b of['footl','footr','toesl','toesr']){e=Math.min(e,eski[b][1]-E.b[b][1]);y=Math.min(y,p[b][1]-J[b][1])}dy=e-y}
  const o0=k*E.n*12;for(let i=0;i<E.n;i++)f[o0+i*12]=f[o0+i*12+4]=f[o0+i*12+8]=8192;
  for(const[b]of AT){const o=o0+D.k[b]*12,m=N[b],q=R(m,J[b]);for(let i=0;i<9;i++)f[o+i]=Math.round(m[i]*8192);for(let i=0;i<3;i++)f[o+9+i]=Math.max(-32767,Math.min(32767,Math.round((p[b][i]-q[i]+(i===1?dy:0))*8192)))}}
 D.f=f;MO.i=D}
/* başlık: H baş kemiğinin kendi eksenleri */
function sapka3(H,o,uz,ten){const t=o.blv||0,c=sakR(o.bk||0xf0ece0),p=(ad,r)=>imk(ad,-1,H,r,18+ten);
 if(o.kad)p('ort',c);else if(o.b==='s'||t>1){p('sar',t===4?0x4a2058:c);p('kvk',sakR(o.ku||0x8c1c30))}else if(o.b==='t')p('fes',sakR(o.bk||0x5c1424));else p('mig',0xffffff);
 if(uz||!t)return;const y=o.kad?1.50:1.545,z=o.kad?.405:.455,G=t===2?GUMS:ALTN;ek('kure',nd(H,0,y,z),.12,.15,.07,G,7);ek('kure',nd(H,0,y,z+.03),.075,.095,.05,[0,0x2f7fd6,0x18a06a,0xe0143a,0x6ff0ff][t],t===4?6:16);
 if(o.kad){for(let i=-3;i<=3;i++)if(i)ek('kure',nd(H,Math.sin(i*.24)*.43,y+.006*i*i*.3,Math.cos(i*.24)*.42),.045,.055,.04,G,7)}
 else for(let i=0;i<t-1;i++){const a=(i-(t-2)/2)*.4;tuy(nd(H,sin(a)*.09,y+.06,z-.02,-.1,0,-a),[0xffffff,0xb02038,0xffe7a0][i],.40+t*.04,.85)}
 if(t>2)for(let i=0;i<11;i++){const a=(i/10-.5)*2.7;ek('kure',nd(H,sin(a)*.475,1.44+cos(a)*.03,cos(a)*.455),.05,.05,.05,i&1?0xfaf6ee:ALTN,i&1?16:7)}
 if(t===4){halk4(H);parla(H,0,1.95,0,.45,0xffe49a,.3)}}
const halk4=H=>{for(let i=0;i<18;i++){const a=i/18*2*PI;ek('kure',nd(H,sin(a)*.47,1.405,cos(a)*.45),.075,.05,.075,ALTN,7)}};
let IU='';/* '_': uzaktaki insanın hafif bedeni */const imk=(pr,kr,m,c,mt)=>{if(IU&&MO.i.par[pr+IU])pr+=IU;mek('y'+pr+(kr<0?'':kr),MO.i,pr,kr,m,1,1,1,c,mt)};
insan2=function(x,y,z,ry,o){/* kameranın dibine giren çizilmez, görüntüyü kapatmasın */if(mod==='sehir'&&!IC&&!KL&&!KG&&!PZ&&!GR&&BM===I&&!o.ben&&KAM.dib!==0){const a=x-KAM.E[0],b=z-KAM.E[2];if(a*a+b*b<2.6)return}
 const f=o.f||0,w=o.w??0,s=o.s||1.12,ya=o.yat||0,Z=KAM.Z,no=x*3.1+z*1.7,uzk=Math.hypot(x-KAM.E[0],z-KAM.E[2]),uz=uzk>20&&BM===I||BM!==I&&BG[0]===1,D=MO.i,ten=(o.ten??(Math.abs(o.k||0)%4))%4,lv=o.lv||0,mt=18+ten+4*lv,ks=Math.abs((o.k||0)>>4)+Math.abs((o.sak||0)>>5)+ten*5+(o.bk||0)%7;
 IU=BM!==I&&!uz||o.ben||uzk<(KLT<2?6:11)?'':'_';
 const er=!o.kad&&o.sak!==0,yz0=o.uzs?'bR':o.yz??(er?['bB','bM','bB','bR','bK'][ks%5]:o.kad?['oM','oR'][ks%2]:'bK'),yz=D.par[yz0]?yz0:'bB',gv=o.kisa?'B':o.zirh?'K':o.kad?'O':lv?'M':o.gv||['M','R','M','B'][ks%4],kc=sakR(o.k);
 const m=nd(BM,x,y+Math.abs(ya)*.16,z,-ya*1.45,ry,0,s),ot=o.otur||o.binek,hz=f/PI/3.3,kr=o.an&&D.an[o.an]?mkar(D,o.an,o.at??Z/(D.an[o.an][2]||1)+no):ot?mkar(D,'otur',Z*.25+no):w>(o.ben?.45:.75)?mkar(D,'kos',hz):w>.12?mkar(D,'yur',hz):mkar(D,'dur',Z*.35+no),oz=!(o.an&&o.an!=='yur')&&(o.kol!==undefined||o.kol2!==undefined||o.dir!==undefined||o.hd||o.hd2||o.e&&o.e!=='fen');
 const t=nd(m,0,ot?o.binek?.04:0:0,0,(o.eg||0)*.6,ot?0:(o.don||0)*.6);imk('g'+gv,kr,t,kc,mt);
 const cm=mcar(t,mmat(D,kr,'chest')),g=nd(cm,0,.64,0),kf=sakR(o.ku||0x8c1c30),sm=mcar(t,mmat(D,kr,'spine')),cE=nd(cm,0,-.02,0,0,0,0,.75),tE=nd(sm,0,.21,0,0,0,0,.68);imk('kus'+gv,-1,sm,kf,18+ten);
 /* baş */const bb=D.b.head,B=nd(mcar(t,mmat(D,kr,'head')),bb[0],bb[1],bb[2],o.bas||0,o.basy??(1-w)*sin(Z*.55+no*2)*.22),H=nd(B,-bb[0],-bb[1],-bb[2]),sac=o.kad?0x1c1512:kar2(o.sak||[0x2e2018,0x4a2e1a,0x1c1512,0x5b3a22][ks%4],0x8a7460,.3),yk=!IU;
 imk(yz+(yk?'':'_'),-1,H,sac,18+ten);
 if(o.konus&&!uz)ek('kure',nd(H,0,1.00,.39),.13,.02+.07*Math.abs(sin(Z*9+sin(Z*5)*2)),.02,0x3a1410);
 sapka3(H,o,uz,ten);if(o.ort)ek('kure',nd(H,0,1.08,.10),.80,.42,.72,sakR(o.ort),12);
 /* kollar: ya yürüyüşün kendi kolu ya da işe göre bükülen kol */
 const hi=[],U=.175,A=.215;for(const q of[1,-1]){const y=q>0?'l':'r',us='u'+y+gv,al='k'+y+gv;if(!oz){imk(us,-1,mcar(t,mmat(D,kr,'upperarm'+y)),kc,mt);const c=mcar(t,mmat(D,kr,'lowerarm'+y));imk(al,-1,c,kc,mt);const h=D.b['hand'+y],e=nd(mcar(t,mmat(D,kr,'hand'+y)),h[0],h[1],h[2],0,0,q*PI/2);if(q>0)hi.push(e,0);else hi.push(e,e)}
  else{const ko=q>0?(o.kol??sin(f+PI)*w*.6):(o.kol2??sin(f)*w*.6),di=q>0?(o.dir??(-.22-w*.5)):(o.dir2??(-.22-w*.5)),S=D.b['upperarm'+y],L=D.b['lowerarm'+y],hd=q>0?o.hd:o.hd2,sw=hd&&nd(cm,S[0],S[1],S[2]),ik=hd&&kolIK([sw[9],sw[10],sw[11]],hd,U*s,A*s,(q>0?o.dy:o.dy2)||[(q>0?1:-1)*cos(ry)*.5,-1,-(q>0?1:-1)*sin(ry)*.5],s),a=hd?ik[0]:nd(cm,S[0],S[1],S[2],ko,0,q*((q>0?o.ac:o.ac2)??(o.e?.3:.36))*.5),r=nd(a,0,0,0,0,0,-q*PI/2);imk(us,-1,nd(r,-S[0],-S[1],-S[2]),kc,mt);
   const c=hd?ik[1]:nd(a,0,-U,0,di),r2=nd(c,0,0,0,0,0,-q*PI/2);imk(al,-1,nd(r2,-L[0],-L[1],-L[2]),kc,mt);const e=nd(c,0,-A,.01);if(q>0)hi.push(e,ko+di);else hi.push(c,e)}}
 /* zenginlik */
 if(lv>2||o.pel)imk('pel',-1,nd(nd(cm,0,.86,-.01,.02+w*.25+sin(Z*2.4+no)*.02),0,-.86,.01),sakR(o.pel||o.ku||0x8c1c30),18+ten);
 if(lv>2){imk('yak',-1,cm,0xe6dcc4,18+ten);if(!uz){ek('kure',nd(cm,0,.76,.215),.11,.12,.05,ALTN,7);ek('kure',nd(cm,0,.76,.235),.07,.08,.035,lv>3?0x6ff0ff:0xe0143a,lv>3?6:16)}}
 if(lv===4&&!uz){for(const q of[-1,1])ek('kure',nd(cm,q*.225,.845,0,0,0,-q*.35),.21,.11,.24,ALTN,7);parla(t,0,1,0,.6,0xffdf7a,.4)}
 if(o.ksm&&!uz)kesim(cE,tE,o.ksm.length&&o.ksm[0].filter?[o.ksm[0].filter(k=>k!==5),o.ksm[1]]:o.ksm,{...o,k:kc},ot,w,no);
 if(o.srt&&!uz)srtCiz(cm,o);if(o.bel&&!uz)belCiz(sm);if(o.ymk&&!uz)kdYama(sm);
 if(o.klv!==undefined&&o.e!=='kil'&&!uz)kinC(nd(sm,.27,.55,-.02,0,-.1,.12,.8),o.klv);
 const e2=h=>nd(h,0,0,0,0,0,0,.85),hs=hi.map((h,i)=>Array.isArray(h)?e2(h):h);elde(hs,nd(cm,0,.62,0),o.e==='kil'?{...o,e:0}:o,uz);if(o.e==='kil')kilicC(nd(o.an?hs[2]:hs[0],0,0,.03,1.5),o.klv??1);
 m.el=[hi[0],hi[3]];IU='';return m};
