/* Türlü türlü insan: baş örgüsü parçalarına ayrılır (göz, kaş, burun, bıyık, sakal...), her tipte başka ölçüyle yeniden kurulur.
   yu: kişinin kimliği. Aynı kimlik hep aynı yüzü, saçı, teni ve başlığı alır */
const YZA={};function yzAyr(k){if(YZA[k])return YZA[k];const P=MO.i.par[k],V=P.v,n=P.nv,U=Int32Array.from({length:n},(_,i)=>i),f=i=>{while(U[i]!==i)i=U[i]=U[U[i]];return i},m=new Map(),X=new Float32Array(n*3);for(let i=0;i<n;i++){for(let j=0;j<3;j++)X[i*3+j]=V.getInt16(i*19+j*2,true)/8192;const q=X[i*3].toFixed(3)+','+X[i*3+1].toFixed(3)+','+X[i*3+2].toFixed(3);if(m.has(q))U[f(i)]=f(m.get(q));else m.set(q,i)}
 for(let i=0;i<P.ni;i+=3){U[f(P.i[i])]=f(P.i[i+1]);U[f(P.i[i+2])]=f(P.i[i+1])}const B={};for(let i=0;i<n;i++){const q=B[f(i)]??={n:0,a:[9,9,9],b:[-9,-9,-9],r:V.getUint8(i*19+9)};q.n++;for(let j=0;j<3;j++){q.a[j]=Math.min(q.a[j],X[i*3+j]);q.b[j]=Math.max(q.b[j],X[i*3+j])}}
 for(const i in B){const q=B[i],cx=(q.a[0]+q.b[0])/2,cy=(q.a[1]+q.b[1])/2,w=q.b[0]-q.a[0],hh=q.b[1]-q.a[1];q.s=cx<0?-1:1;q.t=w>.8&&q.b[1]<1.64?'kafa':w>.8?'sac':cy<.92&&w<.25&&q.a[2]<0?'boyun':q.r>240?'par':q.r===14?hh<.05?'kir':'goz':Math.abs(cx)<.03&&w<.2&&q.b[2]>.46&&cy>1.03?'burun':Math.abs(cx)>.36?'kulak':q.r===65&&Math.abs(cx)>.2&&hh<.12&&cy<1.12&&w<.13?'yanak':hh<.05&&cy<1.03?'agiz':hh<.05&&cy<1.12?'alt':cy>1.36?'percem':cy>1.29&&hh<.12?'kas':w>.3&&cy>1.2?'on':w>.28&&cy<1.12?'biyik':'sakal'}
 return YZA[k]={P,X,B,c:Array.from({length:n},(_,i)=>B[f(i)])}}
/* S: [göz eni, göz boyu, göz arası, kaş kalınlığı, kaş eğimi, burun eni, burun boyu, çene eni, çene boyu, sakal boyu, sakal eni, çatal] at: çizilmeyecek parçalar */
function yzKur(ad,taban,S,at=[],goz=[14,7,5],ek8){const A=yzAyr(taban),V=A.P.v,X=A.X,g=[],y=new Int32Array(A.P.nv).fill(-1),[gx,gy,gd,kk,ke,bx,by,cw,ch,sl,sw,ct]=S;for(let i=0;i<A.P.nv;i++){const q=A.c[i];if(at.includes(q.t)||ek8&&!ek8.includes(q.t))continue;y[i]=g.length;g.push(i)}
 const W=new DataView(new ArrayBuffer(g.length*19));g.forEach((i,j)=>{const o=j*19,q=A.c[i],t=q.t;for(let a=0;a<19;a++)W.setUint8(o+a,V.getUint8(i*19+a));let x=X[i*3],yy=X[i*3+1],z=X[i*3+2];const s=q.s;
  if(t==='goz'||t==='par'||t==='kir'){const cx=s*.16,cy=1.185;x=cx+(x-cx)*gx+s*gd;yy=cy+(yy-cy)*gy;if(t==='goz'){W.setUint8(o+9,goz[0]);W.setUint8(o+10,goz[1]);W.setUint8(o+11,goz[2])}if(gx>1.02)z+=.006;if(t==='par')z+=.004}
  else if(t==='kas'){const cx=s*.155,cy=1.333,dx=(x-cx)*(1+(kk-1)*.25),dy=(yy-cy)*kk;x=cx+dx+s*gd;yy=cy+dy+dx*s*ke+(gy-1)*.08;z+=(kk-1)*.02}
  else if(t==='burun'){x*=bx;yy=1.12+(yy-1.12)*by;z=.37+(z-.37)*(.6+.4*Math.max(bx,by))}
  else if(t==='yanak')x=x*cw+0;else if(t==='kulak'){const u=.8+h(ad.length*3+ad.charCodeAt(1))*.55;x=s*.43+(x-s*.43)*u;yy=1.19+(yy-1.19)*u}
  else if(t==='sakal'){const u=1.05-yy;if(u>0){yy=1.05-u*sl;x=x*sw+s*0+Math.sign(x)*ct*u*.6;z=.2+(z-.2)*(.75+.25*sw)}}
  else if(t==='biyik'){const u=Math.max(0,Math.abs(x)-.05);x*=sw;yy=1.03+(yy-1.03)*(.7+.3*sw)-u*ct*.5}
  if(t==='kafa'||t==='sac'||t==='sakal'||t==='biyik'||t==='agiz'){const u=kl((1.2-yy)/.36,0,1.3);x*=1+(cw-1)*u;if(t==='kafa')yy=yy<1.2?1.2-(1.2-yy)*ch:yy;else if(t!=='sac')yy-=(ch-1)*.18}
  W.setInt16(o,Math.round(x*8192),true);W.setInt16(o+2,Math.round(yy*8192),true);W.setInt16(o+4,Math.round(z*8192),true)});
 const ix=[];for(let i=0;i<A.P.ni;i+=3){const a=y[A.P.i[i]],b=y[A.P.i[i+1]],c=y[A.P.i[i+2]];if(a<0||b<0||c<0)continue;ix.push(a,b,c)}MO.i.par[ad]={nv:g.length,ni:ix.length,v:W,i:new Uint16Array(ix)};HFF.add(ad)}
const YZG=[[14,7,5],[52,27,12],[30,17,9],[34,62,40],[38,66,104],[72,46,18]];
/* erkek tipleri: [taban, ölçüler, çizilmeyen, göz rengi] */
const YZE=[['bB',[1,1,0,1,0,1,1,1,1,1,1,0],[],0],['bM',[.86,.82,0,1.5,-.25,1.35,1.1,1.05,1,1,1.12,.1],[],1],['bK',[1.08,1.06,0,.9,.1,.9,.95,.96,1,1,1,0],['percem'],2],['bB',[.8,.86,.012,1.7,-.4,1.2,1.35,1.12,1.02,.55,1.1,0],[],0],['bR',[.88,.72,0,1.25,.3,1.15,1.2,.94,1.02,1.2,.86,0],[],4],
 ['bB',[1.1,1.02,0,.85,.22,.8,.9,.9,1.05,.38,.9,0],['biyik'],3],['bK',[.84,.9,.01,1.6,-.15,1.5,1,1.12,.98,1,1,0],['percem'],1],['bM',[1.05,1,-.008,1,.3,.85,1.4,.88,1.1,1,.72,-.5],[],5],['bB',[.92,.95,0,1.3,0,1.45,.95,1.08,1,1.3,1,.35],[],2],['bB',[1,.8,.008,1.15,-.1,1,1.15,.92,1.04,.85,.7,0],['biyik'],0],
 ['bM',[.94,1.08,0,.8,.12,1.1,.9,1.1,.96,1,1.3,.5],[],4],['bR',[.82,.8,.01,1.8,.05,1.6,1.1,1.1,1,.7,1.2,0],[],1],['bK',[1.14,1.12,-.004,.75,-.05,.78,.86,.86,1.04,1,1,0],['percem'],5],['bB',[1.04,.92,0,1.4,.18,1,1.5,.86,1.12,1.55,.62,0],['biyik'],3]],
 /* kadın tipleri */
 YZK=[['oM',[1,1,0,1,0,1,1,1,1,1,1,0],[],0],['oM',[.88,.86,.008,1.35,-.2,1.2,1.15,1.06,1,1,1,0],['kir'],1],['oR',[.86,.82,0,.9,.2,1.35,1.1,1.05,1,1,1,0],['kir'],2],['oM',[1.14,1.1,-.004,.8,.12,.75,.85,.88,1.05,1,1,0],[],3],['oM',[1.02,.9,0,1.15,-.28,.9,1.3,.92,1.08,1,1,0],[],4],['oR',[.94,.9,.006,1.2,.05,1.1,1.35,.94,1.04,1,1,0],[],0],['oM',[.92,1.04,.01,.75,.25,1.3,.9,1.12,.96,1,1,0],['kir'],5],['oM',[1.08,.96,0,1.5,-.08,1,.95,1,1.02,1,1,0],[],2]],
 YZC=[['bK',[1.28,1.26,0,.75,.1,.7,.75,.96,.94,1,1,0],[],2],['bK',[1.2,1.14,.012,.95,-.12,.9,.8,1.04,.92,1,1,0],[],1],['oM',[1.26,1.24,0,.7,.1,.68,.75,.96,.94,1,1,0],[],3]];
YZE.forEach((q,i)=>yzKur('e'+String.fromCharCode(97+i),q[0],q[1],q[2],YZG[q[3]]));YZK.forEach((q,i)=>yzKur('n'+String.fromCharCode(97+i),q[0],q[1],q[2],YZG[q[3]]));YZC.forEach((q,i)=>yzKur('c'+String.fromCharCode(97+i),q[0],q[1],q[2],YZG[q[3]]));
yzKur('pr','bK',[1,1,0,1,0,1,1,1,1,1,1,0],[],YZG[0],['percem']);yzKur('ks','bB',[1,1,0,1,0,1,1,1,1,1,1,0],[],YZG[0],['sac']);
const YZS=[0x1c1410,0x2e2018,0x4a2e1a,0x6b3d1e,0x8a4a22,0x8a8078,0xd8d2c8,0x3a2418,0x9a6a34];
/* kimlikten yüz, saç, ten */
function yzSec(o,ks){const y=o.yu!=null?o.yu:ks,u=h(y*7+3),cc=(o.s||1.12)<.92,sk8=o.sak===0,L=o.kad?YZK:YZE;let i=Math.floor(u*L.length);if(cc)return{b:'c'+String.fromCharCode(97+(o.kad?2:i%2)),s:YZS[Math.floor(h(y*3+1)*5)]};if(sk8&&!o.kad)i=[2,6,12][i%3];
 const e=!o.kad&&(i===4||i===11)||o.kad&&(i===2||i===5);return{b:(o.kad?'n':'e')+String.fromCharCode(97+i),s:e?YZS[5+Math.floor(h(y+5)*2)]:YZS[[0,1,2,3,4,7,8,1,0][Math.floor(h(y*5+2)*9)]]}}
/* başlıklar: takke, börk, külah, başı açık */
function yzBas(H,o,b,c,k,sac,ten,uz){if(b==='k'){ek('kure',nd(H,0,1.5,-.01),.86,.44,.84,c,12);ek('sil',nd(H,0,1.44,-.01),.89,.12,.87,k,12);if(!uz)ek('kure',nd(H,0,1.71,-.01),.07,.06,.07,k,12)}
 else if(b==='b'){ek('kure',nd(H,0,1.6,-.02),.8,.52,.78,c,12);for(let i=0;i<(uz?8:13);i++){const a=i/(uz?8:13)*6.283;ek('kure',nd(H,sin(a)*.4,1.44+(i&1)*.02,cos(a)*.39-.01),.25,.23,.25,i&1?0x5a4030:0x6b4e3a,12)}}
 else if(b==='c'){ek('kon',nd(H,0,1.4,-.02,-.06),.84,.82,.82,c,12);ek('sil',nd(H,0,1.38,-.02),.9,.13,.88,koyu(c,.82),12)}
 else if(b==='y'){imk('pr',-1,H,sac,18+ten);ek('kure',nd(H,0,1.42,-.07),.88,.48,.84,koyu(sac,.55),12)}
 else if(b==='o'){/* örgülü saç, küçük takke */ek('kure',nd(H,0,1.4,-.08),.9,.56,.86,koyu(sac,.8),12);ek('sil',nd(H,0,1.52,-.03,-.08),.66,.14,.64,c,12);if(!uz)for(let i=0;i<9;i++){const a=(i/8-.5)*2.4;ek('kure',nd(H,sin(a)*.33,1.53,cos(a)*.32-.03),.05,.06,.04,0xd9a53c,7)}for(const q of[-1,1])for(let i=0;i<(uz?2:4);i++)ek('kure',nd(H,q*(.4-.02*i),1.12-i*(uz?.28:.14),.1+.02*i),.17-.015*i,uz?.3:.2,.17-.015*i,koyu(sac,i&1?.75:.85),12);if(!uz)for(const q of[-1,1])ek('kure',nd(H,q*.34,.56,.16),.1,.08,.1,k,12)}}
