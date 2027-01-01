/* Demirhanenin gerçek biçimli parçaları: örs, çekiç, maşa ve ısısı köşe köşe değişen ağız.
 Malzeme 50 = dövme metal. Köşe renginin 4. baytı ısıdır: 0 soğuk çelik, 1 kendi ışıyan kor. */
const MDX={};
/* halkalardan yüzey: her halka K noktalık kapalı eğri, u 28 baytlık köşe düzeni (yer, yön, renk+ısı) */
function mdOr(k,R,cl,sert){const K=R[0].length,X=[],C=[];
 const g=(i,j)=>R[i][(j+K)%K],nor=(i,j)=>{const a=g(i,j-1),b=g(i,j+1),c=g(Math.max(0,i-1),j),d=g(Math.min(R.length-1,i+1),j),u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[d[0]-c[0],d[1]-c[1],d[2]-c[2]];return mdN(mdC(v,u))};
 const kos=(p,n,i,j)=>{X.push([...p,...n]);C.push(cl?cl(i,p,j):[128,128,128,0])},ix=[];
 for(let i=0;i<R.length-1;i++){const o=X.length;if(sert)for(let j=0;j<K;j++){const a=g(i,j),b=g(i,j+1),c=g(i+1,j),d=g(i+1,j+1),n=mdN(mdC([d[0]-a[0],d[1]-a[1],d[2]-a[2]],[b[0]-c[0],b[1]-c[1],b[2]-c[2]])),q=X.length;kos(a,n,i,j);kos(b,n,i,j);kos(c,n,i+1,j);kos(d,n,i+1,j);ix.push(q,q+1,q+3,q,q+3,q+2)}
  else{for(let j=0;j<K;j++)kos(g(i,j),nor(i,j),i,j);for(let j=0;j<K;j++)kos(g(i+1,j),nor(i+1,j),i+1,j);for(let j=0;j<K;j++){const b=(j+1)%K;ix.push(o+j,o+b,o+K+b,o+j,o+K+b,o+K+j)}}}
 for(const[i,y]of[[0,-1],[R.length-1,1]]){const r=R[i],m=[0,1,2].map(t=>r.reduce((a,p)=>a+p[t],0)/K),s=R[i?i-1:1],e=[0,1,2].map(t=>s.reduce((a,p)=>a+p[t],0)/K),n=mdN(m.map((v,t)=>v-e[t])),o=X.length;kos(m,n,i);for(const p of r)kos(p,n,i);for(let j=0;j<K;j++)ix.push(o,o+1+j,o+1+(j+1)%K)}
 const A=new ArrayBuffer(X.length*28),F=new Float32Array(A),U=new Uint8Array(A);X.forEach((v,i)=>{for(let j=0;j<6;j++)F[i*7+j]=v[j];for(let j=0;j<4;j++)U[i*28+24+j]=C[i][j]});
 gl.bindVertexArray(null);const yn=!vb[k];if(yn){vb[k]=gl.createBuffer();sira(k,new Uint16Array(ix))}else if(vb[k].n!==ix.length){/* halka sayısı değişti: eski bağlantı listesi kabzadan uca çöp üçgen çeker */gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,vb[k].ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(ix),gl.STATIC_DRAW)}gl.bindBuffer(gl.ARRAY_BUFFER,vb[k]);gl.bufferData(gl.ARRAY_BUFFER,A,yn?gl.STATIC_DRAW:gl.DYNAMIC_DRAW);vb[k].n=ix.length;vb[k].bk=0;vb[k].A=F}
const mdC=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],mdN=a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l)};
/* yuvarlak köşeli dikdörtgen halka: y yüksekliğinde, x ve z yarı ölçü */
const mdKare=(y,a,b,p=.12,n=4,ox=0,oz=0)=>{const o=[],r=Math.min(a,b)*p;for(const[s,t,w]of[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let i=0;i<n;i++){const q=(w+i/(n-1||1))*PI/2;o.push([ox+s*(a-r)+cos(q)*r,y,oz+t*(b-r)+sin(q)*r])}return o};
const mdYan=(R)=>R.map(r=>r.map(([x,y,z])=>[y,-x,z]));/* y ekseni x'e yatar */
const mdVar=(k,f)=>{if(!MDX[k]){MDX[k]=1;f('md'+k)}return'md'+k};
/* ---------- örs: üstü y=.94 ---------- */
function orsCiz(m,e=ek){const g=mdVar('ors',k=>mdOr(k,[[0,.36,.27],[.06,.36,.27],[.075,.345,.255],[.13,.25,.17],[.18,.2,.13],[.22,.185,.12],[.25,.2,.13],[.285,.3,.165],[.31,.4,.195],[.33,.42,.205],[.425,.42,.205],[.435,.412,.197]].map(([y,a,b])=>mdKare(y,a,b,.16))));
 const b=mdVar('boy',k=>mdOr(k,mdYan([[0,.085,.165,.02],[.08,.082,.15,.018],[.2,.07,.115,.012],[.32,.052,.078,0],[.42,.032,.045,-.016],[.48,.014,.018,-.027],[.5,.004,.005,-.032]].map(([y,h2,w,o])=>{const r=[];for(let i=0;i<20;i++){const a=i/20*2*PI,s=sin(a),c=cos(a);r.push([-(Math.min(h2*.72,s*h2)+o),y,c*w])}return r}))));
 e(g,nd(m,0,.505,0),1,1,1,0x3f454c,50);e(b,nd(m,.4,.835,0),1,1,1,0x454b53,50);e('kutu',nd(m,-.33,.9385,.06),.06,.004,.06,0x0c0d0f,0);e('sil',nd(m,-.2,.9385,-.09),.035,.004,.035,0x0c0d0f,0)}
/* ---------- çekiç: m vuruş yüzünün ortası, +y yukarı, sap -z'ye uzanır ---------- */
function cekicCiz(m,s=1){const g=mdVar('cek',k=>mdOr(k,[[0,.052,.052,.5],[.012,.062,.062,.5],[.05,.062,.062,.5],[.062,.05,.05,.6],[.085,.047,.047,.6],[.1,.06,.056,.35],[.17,.06,.056,.35],[.185,.05,.044,.35],[.25,.052,.02,.4],[.275,.05,.008,.4]].map(([y,a,b,p])=>mdKare(y,a,b,p)),0,1));
 const p=mdVar('sap',k=>{const l=[[-.09,.019,.024],[-.02,.02,.026],[.06,.018,.025],[.2,.0165,.022],[.36,.02,.028],[.46,.023,.033],[.53,.021,.031],[.55,.013,.02]];mdOr(k,l.map(([y,a,b])=>mdKare(y,a,b,.9,5)))});
 ek(g,m,s,s,s,0x5d656d,50);ek(p,nd(m,0,.135*s,0,-PI/2),s,s,s,0xb98046,5);ek('kutu',nd(m,0,.13*s,.088*s),.012*s,.02*s,.012*s,0x3a3f44,7)}
/* iki nokta arası çubuk yönü */
const mdYon=(a,b)=>{const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=Math.hypot(...d)||1e-3;return[nd(I,...a,Math.acos(kl(d[1]/l,-1,1)),Math.atan2(d[0],d[2])),l]};
const mdCub=(a,b,r,c,mt=50)=>{const[m,l]=mdYon(a,b);ek('silI',m,r*2,l,r*2,c,mt)};
/* ---------- maşa: a avuç, b demirin ucu; ağız b'yi iki yandan tutar ---------- */
function masaCiz(a,b,yan=[0,0,1],ac=0){const c=0x4d545b,L=(t,s)=>[0,1,2].map(i=>a[i]+(b[i]-a[i])*t+yan[i]*s),w=.028+ac;for(const q of[-1,1]){const p=[L(-.12,q*(w+.012)),L(.35,q*w*.8),L(.7,q*.008),L(.76,-q*.03),L(.86,-q*.05),L(1.02,-q*.026),L(1.16,-q*.024)];for(let i=0;i<p.length-1;i++){const r=i>2?.013:.0105;mdCub(p[i],p[i+1],r,c);ek('kure',nd(I,...p[i+1]),r*2,r*2,r*2,c,50)}ek('kure',nd(I,...p[0]),.03,.03,.03,c,50)}ek('kure',nd(I,...L(.72,0)),.045,.045,.045,0x6a727a,50)}
/* ---------- ağız: x boyunca, 0 kabza tarafı. p dövülme, T ısı ---------- */
const mdRenk=(c,h)=>[(c>>16&255)>>1,(c>>8&255)>>1,(c&255)>>1,Math.round(kl(h)*255)];
const agzKv=(t,p,x)=>t==='kilic'?-.27*p*Math.pow(x,2.2):-.035*p*sin(x*6);
/* sk: elle dövülmüş şekil {f: yer yer genişlik yüzdesi, yn: yana kaçık, bk: ucu yukarı aşağı eğri, md: model, ct: çatlaklar, yz: yanık yerler, dm: damga} */
const dvF=(a,u)=>{const x=kl(u)*(a.length-1),i=Math.floor(x);return lp(a[i],a[Math.min(a.length-1,i+1)],x-i)},
 agzEg=(t,p,u,s)=>agzKv(t,p,u)+(s?p*(s.md==='yat'?.27*Math.pow(u,2.2)-.13*sin(u*5.3):s.md==='sem'?-.2*Math.pow(u,2.6):s.md==='duz'||s.md==='cat'?.27*Math.pow(u,2.2):s.md==='pala'?.1*Math.pow(u,2.2):0)+(s.yn||0)*.2*u*u:0);
/* kalıbın eni: u boyunca çarpan. cx çatalın kolu (-1, 1) */
const agzUc=(u,b)=>u>1-b?Math.pow(Math.max(0,(1-u)/b),.62)*.97+.03:1,agzCan=(u,a,b)=>Math.exp(-Math.pow((u-a)/b,2)),agzYr=u=>u>.58?.018+.1*Math.pow((u-.58)/.42,1.35):0,
 agzAg=s=>{const g=(s?.ag||100)/100;return g<1?lp(.6,1,kl((g-.35)/.65)):1+Math.min(.42,(g-1)*.45)};
function agzEn(t,md,u,cx=0){if(t!=='kilic')return agzUc(u,.2)*(1+.16*(1-u));if(cx&&u>.58)return lp(.62,.4,(u-.58)/.42)*agzUc(u,.2);
 return md==='duz'?agzUc(u,.12)*(1.04-.22*u):md==='sem'?agzUc(u,.34)*(.94+.06*u):md==='yat'?agzUc(u,.2)*(1.04-.2*agzCan(u,.34,.2)):md==='pala'?agzUc(u,.13)*(.84+.12*u+.72*agzCan(u,.78,.16)):md==='cat'?1:agzUc(u,.2)*(1+.2*agzCan(u,.72,.1))}
function agzKur(k,o){const D=DTUR[o.t],p=o.p??1,L=lp(.42,D.L,p),N=o.N||44,R=[],K=[],s=o.sk,sc=o.ha||o.T!=null&&agzS(o.T),cx=o.cx||0,U1=Math.min(s?.kk||1,1),AG=agzAg(s);
 for(let i=0;i<=N;i++){let u=i/N*U1;if(cx&&s.cf)u=u>.58?.58+(u-.58)*Math.max(.12,s.cf[cx<0?0:1]):u;const uv=cx&&u>.58?i/N:u,x=u*L,z0=agzEg(o.t,p,u,s)+(cx?agzYr(u)*cx:0),uc=lp(1,u>.8?Math.pow(Math.max(0,(1-u)/.2),.62)*.97+.03:1,Math.min(1,p*1.6)),kab=o.t==='kilic'?1+.2*p*Math.exp(-Math.pow((u-.72)/.1,2)):1+.16*(1-u),dip=u<.03?lp(1,.7,p):1;
  let W=lp(.15,D.W*(s?.md?agzEn(o.t,s.md,uv,cx):uc*kab),p)*dip,H=lp(.12,.03*(.55+.45*uc),p)*(u<.02?.85:1),ez=0;for(const q of o.l||[]){const d=abs(u-q.x);if(d<.1){const g=.5+.5*cos(d/.1*PI);W+=q.e*.075*g*(q.y||1);ez+=q.e*g}}if(s?.f){const f=dvF(s.f,u)/100;W*=f<1?lp(.42,1,f):1+(f-1)*1.15;H*=f<1?lp(2.4,1,f):lp(1,.55,Math.min(1,f-1))}if(AG!==1){W*=lp(1,AG,.75);H*=AG<1?AG:1+(AG-1)*1.6}W=Math.max(W,.006);const yb=(s?.bk||0)*.2*u*u;
  const cik=1-p,r=[];/* p küçükken dört köşe çubuk, büyüdükçe iki yüzü sırtlı ağız */
  for(const[a,b]of[[.5,0],[.34,.36],[.14,.5],[0,.44],[-.14,.5],[-.34,.36],[-.5,0],[-.34,-.36],[-.14,-.5],[0,-.44],[.14,-.5],[.34,-.36]]){const ka=abs(a)<.01?0:Math.sign(a)*(abs(a)>.4?.5:abs(a)>.2?.47:.2),kb=abs(a)>.4?0:abs(a)>.2?Math.sign(b)*.45:Math.sign(b)*.5;r.push([x,yb+(lp(b,kb,cik)+.5)*H+(ez?sin(u*90)*.003*ez:0),z0+lp(a,ka,cik)*W])}R.push(r);
  const vu=(o.l||[]).reduce((t,q)=>t+Math.max(0,1-abs(u-q.x)/.07),0);K.push([u,uc,vu])}
 const cl=(i,q)=>{const[u,uc,vu]=K[i],zq=q[2]-agzEg(o.t,p,u,s)-(cx?agzYr(u)*cx:0),zk=abs(zq)/Math.max(.02,D.W*.5);if(s?.ct?.some(x=>abs(u-x)<.014))return mdRenk(0x0c0808,0);if(sc){const t=kl((o.ha?dvF(o.ha,u):o.T)*(1.04-.42*Math.pow(abs(u-.55)*1.7,2)-.07*zk)-Math.min(.1,vu*.022)+sin(u*37+q[2]*50)*.018);return mdRenk(dmRmp(DRNK,t),ys(.24,.5,t))}
  let c=o.mn?dmRmp(DMNV,Math.max(0,dvF(o.mn,u)-(zq>0?.09*zk:0))):o.men!=null?dmRmp(DMNV,o.men+(u-.5)*.1):o.c||0xb9c3ca;if(o.bil){const b=kl(o.bil[Math.min(o.bil.length-1,Math.floor(u*o.bil.length))]);if(b<1)return mdRenk(zRen(koyu(0x4a4440,.8+.4*sin(u*83+q[2]*70)),c,b*b),0);c=koyu(c,1.12)}if(o.des){const d=sin(u*61+sin(u*23+q[2]*40)*2.4+q[2]*90);c=koyu(c,.82+.3*d)}else if(o.men==null)c=koyu(c,zk>.8?1.18:zk<.3?.8:.98);/* bilenmiş ağız parlar, acele bırakılan mat ve lekeli kalır */if(s?.pr!=null&&!o.mn&&o.men==null){const y=s.pr/100;c=y<.62?zRen(c,0x5b534b,(.62-y)*(1.05+.7*sin(u*47+q[2]*60)*sin(u*19))):koyu(c,1+(y-.62)*.5+(sin(u*9+q[2]*14)>.72?(y-.62)*.7:0))}if(s?.yz&&zq>-.01){const y=dvF(s.yz,u);if(y>.1)c=zRen(c,0x2c3f86,y*.75)}return mdRenk(c,0)};
 mdOr(k,R,cl);return L}
const agzS=T=>T>.2;let AGN=0;
dmAgiz=function(m,o){if(o.sk?.md==='cat'&&!o.cx&&(o.sk.cf||!o.can))o={...o,cx:-1};const D=DTUR[o.t],p=o.p??1,L=lp(.42,D.L,p);let k;if(o.can){k='mdAg'+(KAM.kutu?'k':'')+(o.cx>0?'c':'');agzKur(k,o)}else{const a='A'+[o.cx||0,o.t,p.toFixed(2),o.T==null?'':o.T.toFixed(2),o.c||0,o.des?1:0,o.men??'',(o.l||[]).map(q=>q.x.toFixed(2)+q.e.toFixed(2)).join(''),o.sk?JSON.stringify(o.sk):''].join('_');if(!MDX[a]&&++AGN>160)return L;k=mdVar(a,k2=>agzKur(k2,o))}ek(k,m,1,1,1,0xffffff,50);if(o.sk?.md==='cat'&&(o.sk.cf||!o.can)&&o.cx<0)dmAgiz(m,{...o,cx:1});if(o.sk?.dm&&!(o.cx>0))ek('sil',nd(m,.16*L,.02,agzEg(o.t,p,.16,o.sk)),.045,.02,.045,0xf0b830,7);return L};
