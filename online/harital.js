/* Büyük haritanın yeri: şehirler, iki yol, ırmaklar, dağlar, klan yerleri. Arazi yüklenirken bir kere hesaplanır,
   hem oyun (hr) hem ekran kartı aynı tabloyu okur. Ölçüler kroki noktasıdır (1800 x 1200), HN2 dünyaya çevirir */
/* HRSK: ülkenin sıklığı, küçüldükçe şehirler yaklaşır */
const HRSK=.78,HN2=(a,b)=>[(a-900)*.222*HRSK,(b-600)*.2*HRSK];
const HY=(()=>{const W=420,Hh=260,X0=209.5,Z0=129.5,N=W*Hh,sin=Math.sin,kl=(v,a=0,b=1)=>v<a?a:v>b?b:v,lp=(a,b,t)=>a+(b-a)*t,ys=(a,b,v)=>{v=kl((v-a)/(b-a));return v*v*(3-2*v)};
 const sh={halep:[215,560],bagdat:[470,900],tebriz:[560,320],isfahan:[890,640],semerkant:[1290,330],kasgar:[1610,590]};
 /* klan yerleri: [x,z,özellik,ad] */
 const klan=[[365,440,'gecit','Kartal Geçidi'],[235,975,'vaha','Üç Hurma'],[715,480,'gecit','Rüzgâr Kapısı'],[705,1000,'su','Körfez Ağzı'],[655,120,'su','Göl Başı'],[1090,500,'su','Söğütlü Kıyı'],[1045,860,'vaha','Saklı Pınar'],[1300,680,'otlak','Uzun Çayır'],[1115,130,'otlak','Yılkı Ovası'],[1520,240,'maden','Demir Kapı'],[1385,985,'vaha','Kervan Suyu'],[1665,905,'maden','Mavi Damar']];
 /* k kuzey, g güney: iki şehir arası, aradaki duraklarla */
 const yol=[['halep','tebriz','k',[[290,505],[365,455],[460,372]]],['tebriz','isfahan','k',[[638,398],[715,494],[790,560]]],['isfahan','semerkant','k',[[985,570],[1090,516],[1190,440]]],['semerkant','kasgar','k',[[1390,392],[1480,445],[1560,520]]],
  ['halep','bagdat','g',[[222,660],[262,768],[350,860]]],['bagdat','isfahan','g',[[570,890],[700,836],[800,740]]],['isfahan','kasgar','g',[[950,760],[1045,846],[1140,910],[1230,925],[1385,972],[1500,890],[1565,800],[1625,700]]]];
 const irmak=[[[478,410],[430,480],[418,560],[452,650],[438,740],[500,830],[556,905],[600,985],[665,1050],[735,1100],[790,1140]],[[1432,560],[1385,500],[1310,470],[1225,455],[1150,436],[1095,410],[1040,350],[985,290]]];
 const dag=[[470,190,150,70,10],[330,300,80,60,9],[610,440,95,50,9],[790,440,45,55,8],[790,610,40,40,7],[640,650,95,60,9],[1450,130,190,70,11],[1660,340,95,110,12],[1420,590,70,40,8],[1760,690,60,150,11],[1560,1080,240,80,10],[1500,720,60,55,8],[1190,350,38,45,7],[200,130,130,70,9],[1290,1140,150,40,7],[890,1010,80,45,7],[90,1110,70,60,7],[1130,700,75,35,6],[340,650,45,40,6],[1700,120,130,90,11],[1270,820,70,35,6]];
 const RT=new Float32Array(65536);{let t=1271;for(let i=0;i<65536;i++){t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);t=t+0x6D2B79F5|0;RT[i]=((t^t>>>14)>>>0)/4294967296}}
 const g=(x,z,q=0)=>{const i=Math.floor(x),j=Math.floor(z);let a=x-i,b=z-j;a=a*a*(3-2*a);b=b*b*(3-2*b);const I=i+q*37&255,I1=I+1&255,J=(j+q*91&255)<<8,J1=(j+1+q*91&255)<<8;return(RT[J|I]*(1-a)+RT[J|I1]*a)*(1-b)+(RT[J1|I]*(1-a)+RT[J1|I1]*a)*b},f=(x,z,q)=>g(x,z,q)*.6+g(x*2.1+5,z*2.1,q+1)*.28+g(x*4.3,z*4.3+9,q+2)*.12;
 /* duraklardan geçen yumuşak eğri, her adımı bir birim */
 const egri=(P,kiv,t)=>{const o=[],n=P.length;for(let i=0;i<n-1;i++){const[a,b,c,d]=[P[Math.max(0,i-1)],P[i],P[i+1],P[Math.min(n-1,i+2)]],L=Math.ceil(Math.hypot(c[0]-b[0],c[1]-b[1]));for(let k=0;k<L;k++){const u=k/L,w=q=>.5*(2*b[q]+(c[q]-a[q])*u+(2*a[q]-5*b[q]+4*c[q]-d[q])*u*u+(3*b[q]-a[q]-3*c[q]+d[q])*u*u*u);let x=w(0),z=w(1);const s=kiv*Math.min(1,(o.length)/8);x+=(f(x*.13,z*.13,t)-.5)*s;z+=(f(x*.13+9,z*.13,t+3)-.5)*s;o.push([x,z])}}o.push(P[n-1].slice());const e=o.length-1;if(kiv)for(let k=1;k<9;k++){const q=o[e-k],u=1-k/9;q[0]=lp(q[0],lp(P[n-1][0],P[n-2][0],k/Math.hypot(P[n-1][0]-P[n-2][0],P[n-1][1]-P[n-2][1])),u);q[1]=lp(q[1],lp(P[n-1][1],P[n-2][1],k/Math.hypot(P[n-1][0]-P[n-2][0],P[n-1][1]-P[n-2][1])),u)}return o};
 const S={};for(const k in sh){const[x,z]=HN2(...sh[k]);S[k]=[+x.toFixed(1),+z.toFixed(1)]}const kapi=k=>[S[k][0],S[k][1]+4];
 const R=irmak.map((r,i)=>egri(r.map(q=>HN2(...q)),7,20+i));
 const Y=yol.map(([a,b,t,d],i)=>({a,b,t,p:egri([kapi(a),...d.map(q=>HN2(...q)),kapi(b)],4,40+i*7)}));for(const y of Y){y.L=0;for(let i=1;i<y.p.length;i++)y.L+=Math.hypot(y.p[i][0]-y.p[i-1][0],y.p[i][1]-y.p[i-1][1])}
 const K=klan.map(([x,z,t,ad],i)=>{const q=HN2(x,z);return{id:'kl'+(i+1),n:i+1,t,ad,x:q[0],z:q[1]}});
 /* en yakın yol ve ırmak uzaklığı: noktaların çevresi damgalanır */
 const mes=(L,r)=>{const o=new Float32Array(N).fill(99);for(const p of L)for(const[x,z]of p){const a=x+X0,b=z+Z0;for(let j=Math.max(0,Math.ceil(b-r));j<=Math.min(Hh-1,b+r);j++)for(let i=Math.max(0,Math.ceil(a-r));i<=Math.min(W-1,a+r);i++){const d=Math.hypot(i-a,j-b),n=j*W+i;if(d<o[n])o[n]=d}}return o};
 const dY=mes(Y.map(y=>y.p),11),dR=mes(R,16);
 const oku=(T,x,z)=>{const a=kl(x+X0,0,W-1.001),b=kl(z+Z0,0,Hh-1.001),i=a|0,j=b|0,u=a-i,v=b-j,n=j*W+i;return(T[n]*(1-u)+T[n+1]*u)*(1-v)+(T[n+W]*(1-u)+T[n+W+1]*u)*v};
 /* köprüler: yolun suya girdiği yerin ortası */
 const kop=[];for(const y of Y){let b=-1;for(let i=0;i<=y.p.length;i++){const s=i<y.p.length&&oku(dR,...y.p[i])<3.1;if(s&&b<0)b=i;if(!s&&b>=0){const m=(b+i-1)>>1,p=y.p[Math.max(0,b-2)],q=y.p[Math.min(y.p.length-1,i+1)],c=y.p[m];if(!kop.some(k=>Math.hypot(k.x-c[0],k.z-c[1])<8))kop.push({x:(p[0]+q[0])/2,z:(p[1]+q[1])/2,r:Math.atan2(q[0]-p[0],q[1]-p[1]),L:Math.hypot(q[0]-p[0],q[1]-p[1])});b=-1}}}
 const kopUs=(x,z,w=1.5)=>{for(const k of kop){const a=x-k.x,b=z-k.z,u=a*sin(k.r)+b*Math.cos(k.r),v=a*Math.cos(k.r)-b*sin(k.r);if(Math.abs(u)<k.L/2+.6&&Math.abs(v)<w)return true}return false};
 const D=dag.map(q=>{const[x,z]=HN2(q[0],q[1]);return[x,z,q[2]*.222*HRSK,q[3]*.2*HRSK,q[4]]}),duz=[...Object.values(S).map(q=>[...q,8,14]),...K.map(q=>[q.x,q.z,5,11])];
 const el=(x,z,a,b,c,d)=>{const u=(x-(a-900)*.222*HRSK)/(c*.222*HRSK),v=(z-(b-600)*.2*HRSK)/(d*.2*HRSK);return Math.sqrt(u*u+v*v)};
 const H=new Float32Array(N),G2=new Float32Array(N),KR2=new Float32Array(N),CO=new Float32Array(N),OR2=new Float32Array(N);
 for(let j=0;j<Hh;j++)for(let i=0;i<W;i++){const x=i-X0,z=j-Z0,n=j*W+i,n1=f(x*.05,z*.05,1),n2=f(x*.13,z*.13,5),n3=f(x*.3+3,z*.3,8);let m=0;const wx=x+(n1-.5)*16+(n2-.5)*6,wz=z+(f(x*.05+40,z*.05,2)-.5)*14+(n3-.5)*3;
  for(const q of D){const a=(wx-q[0])/q[2],b=(wz-q[1])/q[3],e=a*a+b*b;if(e<4)m=Math.max(m,q[4]*Math.exp(-Math.pow(e,1.5)*1.15))+(m>0?.12*q[4]*Math.exp(-e):0)}
  let du=ys(1.8,9,dY[n]);for(const q of duz)du=Math.min(du,ys(q[2],q[3],Math.hypot(x-q[0],z-q[1])));du=Math.min(du,ys(3,10,dR[n]));
  /* oyun alanının dışı: kuzey ve doğu dağ, güney tepe; ülke kesilmeden sise karışır */
  m=Math.max(m,ys(-92,-112,z+(n1-.5)*16)*9.5*ys(-150,-120,x),ys(158,180,x+(n1-.5)*18)*9.5,ys(96,114,z+(n1-.5)*16)*5*ys(-120,-90,x));
  const s1=1-Math.abs(2*g(x*.13+n2*1.2,z*.13+n1*1.4,11)-1),s2=1-Math.abs(2*g(x*.31+n1*2,z*.31,13)-1),s3=1-Math.abs(2*g(x*.7,z*.7+n2,17)-1);m*=du*(.16+.62*s1*s1*s1+.50*s2*s2*(.3+.7*s1)+.24*s3*(.2+.8*s2));
  /* çöl payı, yeşillik, kar */
  const col=Math.max(ys(1.15,.55,el(x,z,1120,1000,330,200)+(n1-.5)*.5),ys(1.2,.5,el(x,z,230,1050,230,190)+(n1-.5)*.5)),kum=col*(1-ys(6,2,dY[n]))*ys(6,12,dR[n]);
  let y=m+.55+.28*sin(x*.21)*sin(z*.19)+.16*sin(x*.5+z*.3)+(n2-.5)*.5*Math.min(1,du*1.5)+kum*.75*Math.pow(1-Math.abs(sin(x*.17+z*.36+n1*9)),2);
  /* su: batı denizi, kuzey gölü, güney körfezi, ırmaklar */
  let s=-(x+173*HRSK-(n1-.5)*44-(n2-.5)*12);s=Math.max(s,(1-el(x,z,885,170,118,150)-(n1-.5)*.35-(n2-.5)*.22)*20,(1-el(x,z,800,1230,230,120)-(n1-.5)*.35-(n2-.5)*.2)*20,2.15+Math.min(1.1,(n2-.3)*1.5)-dR[n]);s-=(1-du)*(dY[n]>98||dR[n]<4?0:3);
  y=lp(y,-2.4,kl((s+1.7)/4.1));let o=0;for(const q of duz)o=Math.max(o,1-ys(q[2]*.7,q[2]*1.25,Math.hypot(x-q[0],z-q[1])));y=lp(y,.6,o);if(kopUs(x,z,1.9))y=Math.max(y,.42);H[n]=y;CO[n]=col;
  const su=Math.max(ys(13,3,dR[n]),ys(1.75,1.05,el(x,z,885,170,118,150))*.9,ys(1.6,1,el(x,z,800,1230,230,120))*.6,ys(-120*HRSK,-172*HRSK,x)*.35),bz=ys(1.2,.55,el(x,z,1200,190,300,190)+(n1-.5)*.4);let ye=.41+(n1-.5)*1.15+(n2-.5)*.35-z*.0042/HRSK+su*.62-col*.95+ys(120*HRSK,185*HRSK,x)*.25;for(const q of K)if(q.t!=='maden')ye+=.75*ys(8,3,Math.hypot(x-q.x,z-q.z));ye=lp(ye,.50+(n2-.5)*.25,bz*.85*(1-su*.7));G2[n]=kl(ye);
  KR2[n]=kl(Math.max(ys(1.35,.7,el(x,z,1560,170,330,170)+(n1-.5)*.4),ys(1.3,.7,el(x,z,1700,380,110,120)+(n1-.5)*.4),.9*ys(1.3,.7,el(x,z,430,170,240,110)+(n1-.5)*.4)));
  OR2[n]=ys(.49,.58,f(x*.075+20,z*.075+7,9)+.04*(z<-20))*ys(.42,.62,G2[n])*(1-bz*.85)}
 /* yolun izi: yol dokusuna bununla basılır */
 return{W,Hh,X0,Z0,S,K,Y,R,D,kop,kopUs,H,ye:G2,kar:KR2,col:CO,orm:OR2,dY,dR,oku}})();
