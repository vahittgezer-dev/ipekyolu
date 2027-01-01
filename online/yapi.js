/* yapılar: ağaçlar, ev süsleri, tezgâhlar. Karakterlerin yanında oyuncak gibi değil, usta işi dursun */
const kar2=(a,b,t)=>{let r=0;for(const s of[16,8,0]){const x=a>>s&255,y=b>>s&255;r|=(x+(y-x)*t|0)<<s}return r};
{const _a=agac;agac=function(x,z,t,i,o=1){
 if(BG[0]===1||o<.45||t==='ladin')return _a(x,z,t,i,o);
 const y=T0(x,z)-.1*o,b=(.8+h(i)*.6)*o,Yp=(m,sx,sy,sz,c)=>ek('yapr',m,sx,sy,sz,c,74);
 if(t==='palm'||t==='cam'||t==='kavak'||t==='nar'||t===undefined||1){const k=t==='palm'?'palm':t==='kavak'?'servi':t==='cam'?'servi':i%4===1?'nar':'agac',s=k==='palm'?(.78+h(i+4)*.4)*o:k==='servi'?(.62+h(i)*.35)*o:(.8+h(i)*.4)*o;tak(k,nd(I,x,y,z,0,h(i+9)*6.28),0xffffff,s,s*(.92+h(i+3)*.2),s);return}
 if(t==='palm'){let m=nd(I,x,y,z,.04+h(i)*.13,h(i+9)*6,0,o);const H=5.6+h(i+4)*2.8,N=8;
  ek('kon',m,.95,.5,.95,0x7a5434,5);for(let k=0;k<N;k++){const r=.52-k*.026;ek('kon',nd(m,0,0,0,PI,0,0),r,-H/N*1.1,r,k&1?0x8a6040:0xa0754e,5);m=nd(m,0,H/N,0,.035)}
  ek('kurS',nd(m,0,.02,0),.72,.8,.72,0x6f5230,5);
  for(let k=0;k<11;k++){const u=k<6?0:1,a=u?(k-6)/5*2*PI+.4:k/6*2*PI,s=(u?2.3:2.9)+h(i+k)*.5;ek('dal',nd(m,0,.12+u*.18,0,u?-.42:.1+h(i+k+3)*.16,a),s,s,s,[0x4a7434,0x3f6830,0x587e3a][k%3],134)}
  for(let k=0;k<4;k++)ek('dal',nd(m,0,-.05,0,.95,k*1.57+.8),1.5,1.7,1.5,0xa8854a,134);
  if(i%2===0)for(let k=0;k<3;k++){const q=nd(m,0,-.1,0,0,k*2.1+i);for(let j=0;j<6;j++)ek('kurS',nd(q,(h(j+i)-.5)*.34,-.2-j*.11,.42+(h(j+i+4)-.5)*.3),.2,.24,.2,j&1?0xc9622a:0xe0923a,15)}}
 else if(t==='cam'){ek('kon',nd(I,x,y,z),.5*b,1.7*b,.5*b,0x5a3a24,5);for(let k=0;k<4;k++){const r=(3.1-k*.66)*b;ek('etek',nd(I,x,y+(.95+k*1.12)*b,z,0,k*.35+i),r,1.75*b,r,[0x2f5038,0x3a6042,0x487050,0x5a805c][k],14)}ek('siv',nd(I,x,y+5.25*b,z),.85*b,1.3*b,.85*b,0x64885f,14)}
 else if(t==='kavak'){ek('kon',nd(I,x,y,z),.5*b,2.4*b,.5*b,0x8a745a,5);for(let k=0;k<4;k++){const r=[1.9,2.1,1.7,1.05][k]*b;Yp(nd(I,x+(h(i+k)-.5)*.4*b,y+(2.6+k*1.45)*b,z+(h(i+k+3)-.5)*.4*b,0,k*1.7+i),r,2.5*b,r,[0x5d7c30,0x68883a,0x789a42,0x8aa84c][k])}}
 else{const c=[0x5f7f34,0x74913c,0x86a244,0x98b04e];ek('kon',nd(I,x,y,z),.78*b,1.5*b,.78*b,0x6a4a30,5);const n=5+(i%2),yr=h(i+20)*6;
  for(let k=0;k<3;k++){const a=yr+k*2.1;ek('kon',nd(I,x,y+1.15*b,z,.62,a),.36*b,1.7*b,.36*b,0x6a4a30,5)}
  for(let k=0;k<n;k++){const a=yr+k*2*PI/n,r=1.05*b;Yp(nd(I,x+sin(a)*r,y+(2.75+h(i+k)*.5)*b,z+cos(a)*r,0,k*2+i),(1.9+h(i+k+5)*.6)*b,1.7*b,(1.9+h(i+k+2)*.6)*b,c[k&1])}
  Yp(nd(I,x,y+3.75*b,z,0,i),2.3*b,1.9*b,2.3*b,c[2]);Yp(nd(I,x+.3*b,y+4.35*b,z,0,i+2),1.35*b,1.1*b,1.35*b,c[3]);
  const f=[0,0xd8362a,0xf08a24,0xf4b8c8][i%4];if(f)for(let k=0;k<11;k++){const a=k*2.4+i,e=.9+h(i+k+30)*1.1;ek('kurS',nd(I,x+sin(a)*1.72*b*Math.min(1,e*.72),y+(2.35+e*.95)*b,z+cos(a)*1.72*b*Math.min(1,e*.72)),.26*b,.26*b,.26*b,f,15)}}}}
/* tente eteği: ucu dilimli kumaş */
const fistan=(m,w,c,c2,n)=>{for(let j=0;j<n;j++){const q=nd(m,(j-(n-1)/2)*w/n,0,0);ek('kutu',nd(q,0,-.16,0),w/n*1.01,.18,.05,j&1?c2:c,12);ek('sil',nd(q,0,-.16,-.025,PI/2),w/n*1.0,.05,.34,j&1?c2:c,12)}};
/* asma fener */
const asFener=(m,g,c=0xe8862e,s=1)=>{ek('sil',nd(m,0,-.5*s,0),.025*s,.5*s,.025*s,0x3a2418);ek('siv',nd(m,0,-.62*s,0),.34*s,.2*s,.34*s,ALT,7);ek('kapS',nd(m,0,-.98*s,0),.3*s,.38*s,.3*s,c,g?6:16);ek('sil',nd(m,0,-1.02*s,0),.2*s,.06*s,.2*s,ALT,7)};
/* evlerin yüzü: kepenk, kiriş uçları, cumba, dam eşyası */
function evSus(q,c,ad,gece,m){const p=PALS[ad][0],Y=PALS[ad][1],i=q.i,w=q.w,e=q.e,A=0x6b4527,kp=p[(i*7+3)%4],R=n=>h(n*3.7+i*11);
 for(let k=0,n=Math.floor(w/1.05);k<n;k++)ek('sil',nd(m,(k-(n-1)/2)*w/n,e-.42,-.12,PI/2),.2,.52,.2,A,5);
 for(const s of[-1,1])for(let k=0;k<Math.floor(e/1.15);k++)ek('kutu',nd(m,s*(w/2-.2+(k&1)*.06),.1+k*1.15,-.18),.62-(k&1)*.16,.6,.46,koyu(c,k&1?1.12:.9),1);
 const cb=i%4===1&&w>4.2&&e>5.2;
 if(cb){const u=nd(m,0,e-3.05,.42),cw=Math.min(2.7,w*.55);for(const s of[-1,1])ek('kutu',nd(u,s*cw*.36,-.62,-.1,-.7),.2,1,.2,A,5);ek('kutu',nd(u,0,-.12,0),cw+.14,.2,1.2,koyu(A,1.2),5);ek('kutu',u,cw,1.9,1,kar2(kp,0xf0e0c0,.12),5);for(let k=0;k<3;k++){const x=(k-1)*cw*.31;ek('kem',nd(u,x,.55,.48),cw*.25,1.15,.08,gece?0xffb24d:0x2e201a,gece?6:0);for(let j=0;j<3;j++)ek('kutu',nd(u,x,.68+j*.28,.54),cw*.25,.04,.03,0xe8d2a0,5);ek('kutu',nd(u,x,.55,.54),.04,1.05,.03,0xe8d2a0,5)}ek('kutu',nd(u,0,.3,.52),cw*.96,.1,.08,0xe8d2a0,5);ek('kutu',nd(u,0,1.86,.1,.2),cw+.5,.2,1.6,0xa8502e,5);ek('kurS',nd(u,0,2.05,.1),.24,.3,.24,ALT,7)}
 else for(let k=0;k<Math.floor(w/2.2);k++){const x=-w/2+1.2+k*2.2,y=e-2.3;for(const s of[-1,1])ek('kutu',nd(m,x+s*.66,y+.02,.13,0,s*-.42),.44,1.12,.07,kp,5);ek('kutu',nd(m,x,y-.24,.18),1.1,.12,.36,A,5);if((i+k)%3===0){ek('kutu',nd(m,x,y-.12,.24),.95,.22,.26,0xb0613a,15);for(let j=0;j<5;j++){ek('kurS',nd(m,x-.36+j*.18,y+.12,.26),.26,.24,.26,Y,14);if(j&1)ek('kurS',nd(m,x-.36+j*.18,y+.24,.32),.12,.12,.12,p[(j+i)%3],15)}}}
 if(i%4===0){const n=7;ek('kutu',nd(m,0,2.98,.08),3.3,.12,.12,A,5);fistan(nd(m,0,2.77,1.37),3.15,p[i%4],0xf2e6cf,n)}
 if(i%7===2)asFener(nd(m,-.95,2.95,.5),gece);
 const g=nd(BZ,0,e+.28,0),t=(i*5+2)%7;/* dam */
 if(t===0){for(const a of[-1,1])for(const b of[-1,1])ek('sil',nd(g,a*w*.26-.5,0,b*.95+.3),.12,1.9,.12,A,5);for(let k=0;k<5;k++)ek('kutu',nd(g,-.5+(k-2)*w*.13,1.88,.3),.1,.1,2.3,koyu(A,1.2),5);for(let k=0;k<8;k++)ek('kurS',nd(g,-.5+(R(k)-.5)*w*.55,1.98,.3+(R(k+9)-.5)*2),.75,.42,.7,k&1?Y:koyu(Y,.82),14)}
 else if(t===1){for(let k=0;k<4;k++)ek('ibrik',nd(g,w*.18+k%2*.6,0,.5+(k>>1)*.7,0,k),.6,.85+R(k)*.3,.6,[0xb0613a,0x9a5230,0xc98a5a][k%3],15)}
 else if(t===2){for(const s of[-1,1])ek('sil',nd(g,s*w*.38,0,.9),.09,1.7,.09,A,5);ek('kutu',nd(g,0,1.62,.9),w*.76,.03,.03,0xd8c8a0);for(let k=0;k<5;k++)ek('kutu',nd(g,(k-2)*w*.145,.72+R(k)*.2,.9,.04*sin(k*3)),w*.12,.9-R(k)*.2,.03,p[(k+i)%5],12)}
 else if(t===3){for(let k=0;k<3;k++){ek('kapS',nd(g,-w*.2+k*.75,.02,.8,1.5,k),.6,.7,.32,p[(k+i)%4],12)}ek('kutu',nd(g,0,.0,.6),w*.6,.05,1.9,p[(i+1)%4],3)}
 else if(t===4){ek('sil',nd(g,w*.2,0,-.2),1.5,.5,1.5,c,1);ek('kubbe',nd(g,w*.2,.45,-.2),1.55,1.25,1.55,kar2(c,0xffffff,.3),1)}
 for(let k=0;k<4;k++){const s=k&1?1:-1,z=k&2?1:-1;ek('kutu',nd(g,s*(w/2-.1),-.02,z*(q.d/2-.1)),.6,.5,.6,SV,1);ek('kurS',nd(g,s*(w/2-.1),.58,z*(q.d/2-.1)),.36,.34,.36,c,1)}}
/* tezgâh: dilimli tente, topuzlu direk, eğik sergi, tabela, fener */
{const _t=PRC.tez;PRC.tez=function(k,i,pal){_t(k,i,pal);const[x,z]=NOK[k],c=[0xb8143a,0x0e7f86,0xd98a2b,0x6b3a7a][i],m=nd(I,x,0,z,0,Math.atan2(-x,-z*.4)),g=G.saat<6||G.saat>=19,A=0x6b4527;
 fistan(nd(m,0,2.68,1.5),5.58,c,0xf2e6cf,9);
 for(const a of[-2.3,2.3])for(const b of[-1.6,1.1]){const y=b<0?3.5:2.9;ek('kure',nd(m,a,y+.2,b),.26,.3,.26,ALT,7);ek('sil',nd(m,a,0,b),.34,.3,.34,koyu(A,.8),5);ek('sil',nd(m,a,1.5,b),.23,.1,.23,ALT,7)}
 ek('kutu',nd(m,0,.12,1.26),4.1,.7,.05,koyu(c,.8),3);for(let j=0;j<9;j++)ek('sil',nd(m,-1.9+j*.475,.02,1.24),.11,.92,.11,A,5);fistan(nd(m,0,.98,1.32),4.4,c,ALTN,11);
 for(const y of[1.42,2.05])ek('kutu',nd(m,0,y,-1.5),4.5,.09,.5,0x9a6a40,5);
 asFener(nd(m,-1.75,2.9,.95),g);asFener(nd(m,1.75,2.9,.95),g,0xd2542a);
 const T=nd(m,0,3.62,-1.35,-.12);ek('kutu',T,2.3,.78,.12,0x7a4b28,5);ek('kutu',nd(T,0,.09,.05),2.05,.6,.08,kar2(c,0x201010,.25),5);
 const w=nd(T,0,.4,.12);if(i===0){for(let j=0;j<3;j++)ek('sil',nd(w,-.45,-.16+j*.15,.04,0,0,-PI/2),.17,.9,.17,[0xe8c050,0xf2e6cf,0x3f9aa8][j],12)}else if(i===1){for(let j=-1;j<2;j++){ek('kase',nd(w,j*.5,-.2,.06),.42,.2,.2,0xd8a040,7);ek('siv',nd(w,j*.5,-.02,.06),.34,.26,.18,[0xd8531e,0xe8b020,0x8a9a3a][j+1],15)}}else if(i===2){ek('kutu',nd(w,-.1,-.05,.05,0,0,.7),.1,.62,.08,0xd8a878,5);ek('kutu',nd(w,.12,.12,.05,0,0,.7),.24,.2,.42,0x9aa4aa,7);ek('ibrik',nd(w,.6,-.24,.05),.4,.5,.2,0xd8a040,7)}else{ek('kure',w,.34,.34,.14,0x40e0c0,16);for(let j=0;j<8;j++)ek('kurS',nd(w,sin(j*.785)*.27,cos(j*.785)*.24,0),.11,.11,.1,ALT,7)}
 /* ön sergi */
 for(const s of[-1,1]){const q=nd(m,s*2.75,0,1.7,0,s*.35);ek('kutu',q,1.05,.42,.85,0x8a5a34,5);const v=nd(q,0,.46,0,.32);ek('kutu',v,1.12,.09,.95,0xb07a48,5);if(i===0)for(let j=0;j<4;j++)ek('kapS',nd(v,-.4+j*.27,.2,-.42,PI/2),.25,.85,.25,pal[(j+i)%4],12);else if(i===1)for(let j=0;j<4;j++){const u=nd(v,-.26+(j&1)*.52,.09,-.22+(j>>1)*.45);ek('kase',u,.46,.2,.42,0xc98a5a,15);ek('siv',nd(u,0,.17,0),.4,.3,.36,[0xd8531e,0xe8b020,0x8a9a3a,0x8a3020][(j+(s>0?1:0))%4],15)}else if(i===2)for(let j=0;j<3;j++)ek(j&1?'sise':'ibrik',nd(v,-.33+j*.33,.09,(j&1)*.2-.1,0,j),.36,.5,.36,[0xd8a040,0xb86a3a,0x9aa4aa][j],7);else{ek('kutu',nd(v,0,.08,0),1,.06,.84,0x5a1a3a,17);for(let j=0;j<6;j++)ek('kurS',nd(v,-.34+(j%3)*.34,.18,-.2+(j/3|0)*.4),.17,.2,.17,[0xff4060,0x40e0c0,0xffd050,0x6080ff,0xb060ff,0xf4f4f4][j],16)}}}}
