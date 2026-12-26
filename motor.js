const TEMAN=1;let AOV=1;
/* görüntü düzeyi: 3 en güzel (bilgisayar), 2 temas gölgesiz, 1 telefon (hafif boyama), 0 en akıcı. KLS: elle seçilen, -1 otomatik */
let KLT=3,KLS=-1;{let a='',m=0;try{a=localStorage.getItem('ipek-goruntu2')||'';m=matchMedia('(pointer:coarse)').matches}catch(e){}const q=a.split(',').map(Number);KLT=m?1:3;if(q.length===3&&q.every(isFinite)){KLS=q[0];KLT=kl0(KLS>=0?KLS:q[1])}}
function kl0(v){return v<0?0:v>3?3:v|0}
AOV=KLT>2?1:0;
/* İpek Yolu Kervanı: 3B motor (şehir, harita ve savaş alanı aynı motoru kullanır). Dış kütüphane yok, saf WebGL2: gölge, ışık, araziyi köşe gölgelendiricisi kurar. */
const cv=document.createElement('canvas');cv.id='cv';
const gl=cv.getContext('webgl2',{antialias:false,alpha:false,depth:false,powerPreference:'high-performance'});
if(!gl){document.getElementById('kart').hidden=false;document.getElementById('kart').innerHTML='<div><h2>3B açılamadı</h2><p>Bu tarayıcı WebGL2 desteklemiyor. Başka bir tarayıcıda dene.</p></div>';throw Error('webgl2 yok')}
const PI=Math.PI,sin=Math.sin,cos=Math.cos,kl=(v,a=0,b=1)=>v<a?a:v>b?b:v,lp=(a,b,t)=>a+(b-a)*t,
 ys=(a,b,v)=>{v=kl((v-a)/(b-a));return v*v*(3-2*v)},h=n=>{const x=sin(n*127.1+3.7)*43758.5453;return x-Math.floor(x)};
/* uzak diyar: eski haritanın dışına eklenen dağlar, sular ve şehir düzlükleri. [x,z,enx,enz,yükseklik]. Eski bölgenin içinde hesaplanmaz, orası hiç değişmez */
const DYX=203,DYZ=121,ESX=99,ESZ=45,
 DAG2=[[-72,-66,17,5,9],[-128,-60,9,8,10],[-80,-92,13,5,10],[-124,-90,13,5,10],[-36,-80,9,7,9],[62,-68,13,5,9],[2,-93,15,4,8],[104,-60,13,7,11],[142,-74,14,7,9],[84,-92,14,4,8],[120,-6,5,9,8],[157,2,6,10,8],[126,-46,8,5,7],[84,62,6,4,6],[136,50,9,9,9],[136,86,12,5,8],[82,90,12,4,7],[4,64,8,5,7],[-62,90,13,4,7],[36,90,15,4,8],[-130,54,9,8,9],[-112,86,13,5,8],[-137,-32,8,6,8],[-60,68,6,5,6],[124,-114,8,6,12],[78,-117,9,4,10],[142,-98,11,6,9],[40,-114,14,4,9],[-10,-114,15,4,9],[-62,-115,14,4,10],[-150,-108,14,6,10],[-186,-78,9,11,9],[182,-16,8,8,8],[188,-68,9,9,9],[172,-104,13,6,9],[197,72,6,9,8],[180,112,14,5,8],[130,114,14,4,8],[78,117,9,4,7],[10,116,11,4,7],[-66,115,9,4,7],[-138,112,10,6,8],[-182,96,11,9,8]],
 SU2=[[-178,6,20,44],[-6,96,10,6],[166,74,15,22],[126,26,8,6],[-58,-84,7,4],[42,-92,10,6],[158,-46,9,9],[-144,80,11,8],[60,-101,8,5],[-38,-102,9,5],[198,18,15,7],[200,42,14,6],[-88,118,5,3]],
 DUZ2=[[-146,2],[-100,-77],[22,-76],[147,-26],[108,74],[-30,76],[-104,112],[46,112],[100,-111],[191,30]];
const UZF=v=>v.toFixed(3),UZGL=`const vec4 DG[${DAG2.length}]=vec4[](${DAG2.map(q=>'vec4('+q.slice(0,4).map(UZF)+')')});const float DH[${DAG2.length}]=float[](${DAG2.map(q=>UZF(q[4]))});const vec4 SG[${SU2.length}]=vec4[](${SU2.map(q=>'vec4('+q.map(UZF)+')')});const vec2 UD[${DUZ2.length}]=vec2[](${DUZ2.map(q=>'vec2('+q.map(UZF)+')')});
`,UZGL1=` bool uz=abs(q.x)>${UZF(ESX)}||abs(q.y)>${UZF(ESZ)};if(uz){for(int i=0;i<${DAG2.length};i++){e=(q-DG[i].xy)/DG[i].zw;float k=dot(e,e);if(k<9.)m+=DH[i]*exp(-k);}for(int i=0;i<${SU2.length};i++){e=(q-SG[i].xy)/SG[i].zw;float k=dot(e,e);if(k<9.)s+=exp(-k);}}
`,UZGL2=` if(uz)for(int i=0;i<${DUZ2.length};i++){e=(q-UD[i])/4.6;float k=dot(e,e);if(k<6.)o+=exp(-k*k);}
`;
/* ---------- gölgelendiriciler ---------- */
const VS=`#version 300 es
precision highp float;
uniform vec4 BG;
${UZGL}float hr(vec2 q){
 float m=0.,s=0.;vec2 e;
 e=(q-vec2(-72.000,6.000))/vec2(8.000,5.000);m+=7.000*exp(-dot(e,e));
 e=(q-vec2(-46.000,0.000))/vec2(5.000,11.000);m+=8.000*exp(-dot(e,e));
 e=(q-vec2(-58.000,-33.000))/vec2(15.000,4.000);m+=8.000*exp(-dot(e,e));
 e=(q-vec2(20.000,2.000))/vec2(7.000,12.000);m+=9.000*exp(-dot(e,e));
 e=(q-vec2(60.000,-6.000))/vec2(11.000,7.000);m+=11.000*exp(-dot(e,e));
 e=(q-vec2(61.000,27.000))/vec2(13.000,5.000);m+=8.000*exp(-dot(e,e));
 e=(q-vec2(8.000,-42.000))/vec2(20.000,4.000);m+=9.000*exp(-dot(e,e));
 e=(q-vec2(62.000,-36.000))/vec2(17.000,5.000);m+=10.000*exp(-dot(e,e));
 e=(q-vec2(36.000,17.000))/vec2(8.000,5.000);m+=5.500*exp(-dot(e,e));
 e=(q-vec2(96.000,-20.000))/vec2(7.000,8.000);m+=9.000*exp(-dot(e,e));
 e=(q-vec2(-26.000,34.000))/vec2(8.000,4.000);m+=6.000*exp(-dot(e,e));
 e=(q-vec2(-90.000,4.000))/vec2(5.000,4.000);m+=5.000*exp(-dot(e,e));
 e=(q-vec2(-114.000,10.000))/vec2(13.000,24.000);s+=exp(-dot(e,e));
 e=(q-vec2(-11.000,-1.000))/vec2(15.000,9.500);s+=exp(-dot(e,e));
 e=(q-vec2(-14.000,-58.000))/vec2(26.000,10.000);s+=exp(-dot(e,e));
 e=(q-vec2(42.000,56.000))/vec2(38.000,13.000);s+=exp(-dot(e,e));
 e=(q-vec2(-86.000,52.000))/vec2(26.000,11.000);s+=exp(-dot(e,e));
${UZGL1} float o=0.;
 e=(q-vec2(-84.000,-14.000))/4.6;o+=exp(-dot(e,e)*dot(e,e));
 e=(q-vec2(-60.000,24.000))/4.6;o+=exp(-dot(e,e)*dot(e,e));
 e=(q-vec2(-32.000,-25.000))/4.6;o+=exp(-dot(e,e)*dot(e,e));
 e=(q-vec2(3.000,27.000))/4.6;o+=exp(-dot(e,e)*dot(e,e));
 e=(q-vec2(37.000,-21.000))/4.6;o+=exp(-dot(e,e)*dot(e,e));
 e=(q-vec2(82.000,9.000))/4.6;o+=exp(-dot(e,e)*dot(e,e));
${UZGL2} float h=m*(.5+.7*abs(sin(q.x*.42+q.y*.17)*sin(q.y*.4-q.x*.13)))+.55+.3*sin(q.x*.21)*sin(q.y*.19)+.2*sin(q.x*.5+q.y*.3);
 h=mix(h,-2.4,smoothstep(.34,.56,s+sin(q.x*.5)*sin(q.y*.45)*.05));return mix(h,.6,min(o,1.));}
uniform vec4 YA[5];uniform float YB[5];float yk(vec2 q){if(BG.x<.5){float r=length(q),y=0.;for(int i=0;i<5;i++)if(YB[i]!=0.)y+=YB[i]*smoothstep(YA[i].z,YA[i].w,dot(YA[i].xy,q));return y+smoothstep(112.,175.,r)*(6.+5.*sin(q.x*.05)*sin(q.y*.043+1.));}
 if(BG.x<1.5)return hr(q);
 float r=length(q);return smoothstep(30.,85.,r)*(7.+6.*sin(q.x*.06+BG.z)*sin(q.y*.05+1.))+.35*sin(q.x*.16)*sin(q.y*.14);}
layout(location=0)in vec3 p;layout(location=1)in vec3 n;layout(location=2)in vec4 a;layout(location=3)in vec4 b;layout(location=4)in vec4 c;layout(location=5)in vec4 d;layout(location=6)in vec4 k;layout(location=7)in vec4 r7;
uniform mat4 VP,LP;uniform float ZM;out vec3 P,N,L,C;out vec4 S;flat out int M;flat out int TR;flat out vec3 KO;flat out int KB;
void main(){mat4 m=mat4(a,b,c,d);vec3 p1=p,n1=n;if(p.y>5.){/* yumuşak kenarlı kutu */vec3 z2=vec3(length(a.xyz),length(b.xyz),length(c.xyz));float rd=min(.17,.24*min(z2.x,min(z2.y,z2.z)));p1.y-=10.5;p1=sign(p1)*(.5-rd/z2)+n*rd/z2;p1.y+=.5;n1=n*z2;}vec4 w=m*vec4(p1,1.);L=p1;int mt=int(k.a+.5),DS=mt==60?0:mt/60;mt-=DS*60;bool g=mt==2;if(g)w.y=yk(w.xz);if(mt==14){float q=ZM*1.7+w.x*.35+w.z*.3;w.xz+=vec2(sin(q)+.4*sin(q*2.7),cos(q*.8))*.075*clamp(p1.y+abs(p1.x),0.,1.3)*length(b.xyz);w.y+=sin(q*1.3)*.03*p.y;}P=w.xyz;
 N=mat3(m)*(n1/vec3(dot(a.xyz,a.xyz),dot(b.xyz,b.xyz),dot(c.xyz,c.xyz)));if(g){float e=1.1;N=vec3(yk(w.xz-vec2(e,0))-yk(w.xz+vec2(e,0)),2.*e,yk(w.xz-vec2(0,e))-yk(w.xz+vec2(0,e)));}C=k.rgb;M=mt;TR=mt==58&&DS==1?58:0;KB=0;KO=m[3].xyz;if(M==59){/* takım bina: malzeme köşede yazılı */int q=int(r7.a*255.+.5);C=q>=128?k.rgb*r7.rgb*1.25:r7.rgb;M=q&127;if(M>=64){/* cilalanan taş: üst değerler ne kadar parladığı */L=vec3(float(M-64)/63.);M=61;}if(M==54)TR=9;}if(M==14&&DS>0)TR=DS;if(DS>0&&(M==12||M==17)){TR=10+DS;M=17;}else if(M==50){C=k.rgb*r7.rgb*2.;L=vec3(r7.a);}else if(M==38){C=DS==20?C*r7.rgb*1.25:r7.a<.5?C*r7.rgb*2.:r7.rgb;if(DS>0&&DS<20&&r7.a<.5)TR=40+DS;M=17;}else if(M>=18&&M<50){int t=(M-18)%4,lv=(M-18)/4,k=int(r7.a*4.+.5);vec3 tn=t==0?vec3(.93,.72,.55):t==1?vec3(.84,.6,.42):t==2?vec3(.7,.46,.3):vec3(.52,.33,.21),al=vec3(.95,.68,.2);KB=k==2?2:k==3?3:1;
 if(k==0){C=C*r7.rgb*2.;if(DS>0)TR=10+DS;else if(lv>1)TR=lv+1;}else if(k==1){C=(lv==0?C*.62:lv==1?mix(C,vec3(.95,.88,.72),.75):al)*(.4+r7.r*1.2);if(lv>1)TR=lv==4?2:1;}else if(k==2)C=tn*r7.rgb*2.;else if(k==3){C=(lv==0?vec3(.55,.42,.27):lv==1?vec3(.46,.22,.12):lv==2?vec3(.5,.1,.13):al)*(.4+r7.r*1.2);if(lv>2)TR=1;}else C=r7.rgb;M=17;}S=LP*vec4(P+normalize(N)*.07,1.);gl_Position=VP*w;}`;
const FS=`#version 300 es
precision highp float;precision highp sampler2DShadow;
uniform vec4 PC[40];uniform float PR[40];uniform int PN;uniform vec4 KNL[3];uniform float KNH;
in vec3 P,N,L,C;in vec4 S;flat in int M;flat in int TR;flat in vec3 KO;flat in int KB;out vec4 O;precision mediump sampler2DArray;uniform sampler2DArray DA,DB;
uniform vec3 E,SD,SC,AU,AD,FG;uniform float FD,HS,ZM,TMA;uniform vec3 TA,TB;uniform sampler2D IZ,UL,BY,SN;uniform sampler2DArray KMS;
uniform vec4 BG;
${UZGL}float hr(vec2 q){
 float m=0.,s=0.;vec2 e;
 e=(q-vec2(-72.000,6.000))/vec2(8.000,5.000);m+=7.000*exp(-dot(e,e));
 e=(q-vec2(-46.000,0.000))/vec2(5.000,11.000);m+=8.000*exp(-dot(e,e));
 e=(q-vec2(-58.000,-33.000))/vec2(15.000,4.000);m+=8.000*exp(-dot(e,e));
 e=(q-vec2(20.000,2.000))/vec2(7.000,12.000);m+=9.000*exp(-dot(e,e));
 e=(q-vec2(60.000,-6.000))/vec2(11.000,7.000);m+=11.000*exp(-dot(e,e));
 e=(q-vec2(61.000,27.000))/vec2(13.000,5.000);m+=8.000*exp(-dot(e,e));
 e=(q-vec2(8.000,-42.000))/vec2(20.000,4.000);m+=9.000*exp(-dot(e,e));
 e=(q-vec2(62.000,-36.000))/vec2(17.000,5.000);m+=10.000*exp(-dot(e,e));
 e=(q-vec2(36.000,17.000))/vec2(8.000,5.000);m+=5.500*exp(-dot(e,e));
 e=(q-vec2(96.000,-20.000))/vec2(7.000,8.000);m+=9.000*exp(-dot(e,e));
 e=(q-vec2(-26.000,34.000))/vec2(8.000,4.000);m+=6.000*exp(-dot(e,e));
 e=(q-vec2(-90.000,4.000))/vec2(5.000,4.000);m+=5.000*exp(-dot(e,e));
 e=(q-vec2(-114.000,10.000))/vec2(13.000,24.000);s+=exp(-dot(e,e));
 e=(q-vec2(-11.000,-1.000))/vec2(15.000,9.500);s+=exp(-dot(e,e));
 e=(q-vec2(-14.000,-58.000))/vec2(26.000,10.000);s+=exp(-dot(e,e));
 e=(q-vec2(42.000,56.000))/vec2(38.000,13.000);s+=exp(-dot(e,e));
 e=(q-vec2(-86.000,52.000))/vec2(26.000,11.000);s+=exp(-dot(e,e));
${UZGL1} float o=0.;
 e=(q-vec2(-84.000,-14.000))/4.6;o+=exp(-dot(e,e)*dot(e,e));
 e=(q-vec2(-60.000,24.000))/4.6;o+=exp(-dot(e,e)*dot(e,e));
 e=(q-vec2(-32.000,-25.000))/4.6;o+=exp(-dot(e,e)*dot(e,e));
 e=(q-vec2(3.000,27.000))/4.6;o+=exp(-dot(e,e)*dot(e,e));
 e=(q-vec2(37.000,-21.000))/4.6;o+=exp(-dot(e,e)*dot(e,e));
 e=(q-vec2(82.000,9.000))/4.6;o+=exp(-dot(e,e)*dot(e,e));
${UZGL2} float h=m*(.5+.7*abs(sin(q.x*.42+q.y*.17)*sin(q.y*.4-q.x*.13)))+.55+.3*sin(q.x*.21)*sin(q.y*.19)+.2*sin(q.x*.5+q.y*.3);
 h=mix(h,-2.4,smoothstep(.34,.56,s+sin(q.x*.5)*sin(q.y*.45)*.05));return mix(h,.6,min(o,1.));}
uniform vec4 YA[5];uniform float YB[5];float yk(vec2 q){if(BG.x<.5){float r=length(q),y=0.;for(int i=0;i<5;i++)if(YB[i]!=0.)y+=YB[i]*smoothstep(YA[i].z,YA[i].w,dot(YA[i].xy,q));return y+smoothstep(112.,175.,r)*(6.+5.*sin(q.x*.05)*sin(q.y*.043+1.));}
 if(BG.x<1.5)return hr(q);
 float r=length(q);return smoothstep(30.,85.,r)*(7.+6.*sin(q.x*.06+BG.z)*sin(q.y*.05+1.))+.35*sin(q.x*.16)*sin(q.y*.14);}
uniform vec4 PL[8];uniform sampler2DShadow SM;
float r(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
float va(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(r(i),r(i+vec2(1,0)),f.x),mix(r(i+vec2(0,1)),r(i+vec2(1,1)),f.x),f.y);}
#ifdef HF
uniform sampler2D NT,YT;uniform vec4 YTB;
float v(vec2 p){return texture(NT,p/32.).g;}
float fb(vec2 p){return texture(NT,p/32.).r;}
#else
float v(vec2 p){return va(p);}
float fb(vec2 p){return v(p)*.55+v(p*2.1+7.)*.28+v(p*4.3+3.)*.17;}
#endif
void main(){
 vec3 n=normalize(N),b=C;float mh=0.,H=0.,sp=0.,sh=20.,em=0.;vec3 an=abs(n);
 vec2 u=an.y>.7?P.xz:an.x>an.z?P.zy:P.xy;
 float ds=length(E-P);
 int ly=M==0||M==1?0:M==8||M==9?1:M==5?3:M==12||M==54?5:M==11||M==61?4:M==15?10:M==7?9:M==14?11:M==3||M==4?12:M==51?6:M==52?2:M==53?13:M==55?7:-1;
 if(ly>=0){
  vec3 q=P-KO,t=an.y>.995?vec3(1.,0.,0.):normalize(vec3(n.z,0.,-n.x)),k=an.y>.995?vec3(0.,0.,1.):cross(n,t);float nr=length(n.xz);
  vec2 uw=vec2(dot(q,t)+(an.y>.995?0.:atan(n.x,n.z)*dot(q.xz,n.xz)/max(nr,.05)),dot(q,k))+fract(KO.xz*.37)*(M==3||M==4||M==54?0.:5.);
  float ts=ly==0?3.4:ly==1?3.:ly==2?1.7:ly==3?1.25:ly==4?2.6:ly==5?1.7:ly==6?2.3:ly==7?4.2:ly==9?.9:ly==10?.8:ly==11?1.5:ly==12?1.7:ly==13?1.:2.;
  if(ly==3&&abs(dot(k,vec3(0,1,0)))<.5&&fwidth(uw.x)>=0.)uw=uw.yx;
  vec3 d=texture(DA,vec3(uw/ts,float(ly))).rgb,lk=texture(DA,vec3(uw/11.+KO.xz*.013,14.)).rgb;vec2 um=uw/ts;if(M==54&&TR!=9)um=(an.y>.7?L.xz:abs(L.x)>.49?L.zy:L.xy)*vec2(1.,1.)+.5;float ma=texture(DB,vec3(um,M==54?15.:float(ly))).r;
  float gu=ly==11?.7:ly==5?.22:ly==4?(M==61?.3*(1.-smoothstep(.3,.95,L.x)):.35):.10;vec2 e=(d.rg-.502)*2.*gu;n=normalize(n+t*e.x+k*e.y);
  float yk0=P.y-KO.y;/* chibi: düz, yumuşak, hafif benekli yüzey */
  if(ly==5){if(M==54){float g=ma*3.;vec3 c1=C*.45,c2=vec3(.93,.86,.72),c3=vec3(.84,.60,.26);b=g<.5?C:g<1.5?c1:g<2.5?c3:c2;}b*=mix(1.,d.b*1.12,.35)*(.96+.08*lk.g);}
  else if(ly==12){vec3 zm=vec3(.95,.93,.86),lac=vec3(.12,.42,.52),tu=C;if(M==4){zm=C;lac=C*.7;tu=C*1.12;}b=ma<.16?zm:ma<.42?mix(tu,lac,.15):ma<.8?lac:vec3(.88,.66,.28);if(M==4)b=mix(C,b,.12);sp=.35;sh=45.;}
  else if(ly==9){sp=.9;sh=38.;b*=.92;}
  else if(ly==11){b*=TR==1?mix(.6,1.1,smoothstep(.36,.5,length(L)))*(.80+.34*smoothstep(-.5,.45,L.y)):.88+.2*smoothstep(0.,.9,TR==2?L.z:L.y);}
  else if(ly==3){b*=mix(1.,d.b*1.12,.35)*(.92+.16*lk.g);}
  else if(ly==4)b*=mix(1.,d.b*1.1,.45);
  else b*=.90+.20*lk.g;
  if(M!=12&&M!=14&&M!=54&&TMA>.5&&an.y<.8)b=mix(b,b*vec3(.80,.72,.64),.45*smoothstep(1.0,-.1,yk0));
  if(M==9&&an.y<.7){float q2=abs(fb(u*.62+11.)-.47),z=smoothstep(1.02-HS*.95,1.12-HS*.95,v(u*.33+4.)+.18);b*=1.-smoothstep(.013+HS*.02,.0,q2)*z*step(.12,HS)*.85;}
 }else if(M==2){if(KNH>0.&&BG.x<.5)for(int i=0;i<3;i++){vec2 A=KNL[i].xy,B2=KNL[i].zw-A,Q=P.xz-A;if(length(Q-B2*clamp(dot(Q,B2)/dot(B2,B2),0.,1.))<KNH)discard;}float g=fb(P.xz*.35),eg=1.-n.y;
  if(BG.x<.5){float R=length(P.xz),tp=max(smoothstep(33.,27.,max(abs(P.x),abs(P.z-4.))+g*3.),max(smoothstep(15.,9.,length(vec2(abs(P.x)-60.,P.z-4.))+g*4.),smoothstep(3.4,2.4,abs(P.z-5.4)+g)*step(abs(P.x),62.)));
   if(PN>0){float dm=1e3;
#ifdef HF
   dm=texture(YT,(P.xz-YTB.xy)/YTB.zw).r*8.-4.;
#else
   for(int i=0;i<PN;i++){vec2 A=PC[i].xy,B2=PC[i].zw-A,Q=P.xz-A;float t2=clamp(dot(Q,B2)/max(dot(B2,B2),.001),0.,1.);dm=min(dm,length(Q-B2*t2)-PR[i]);}
#endif
   tp=smoothstep(1.1,-.5,dm+(g-.5)*1.6);}
   vec3 ts=texture(DA,vec3(P.xz/4.4,7.)).rgb,tp2=texture(DA,vec3(P.xz/3.1,8.)).rgb,lk=texture(DA,vec3(P.xz/23.,14.)).rgb;float mt2=texture(DB,vec3(P.xz/4.4,7.)).r,mk=texture(DB,vec3(P.xz/9.7,8.)).r;
   vec3 tb=mix(mix(TB,TA,.55),vec3(.90,.80,.63),.55),ta=mix(TA,vec3(.90,.76,.54),.35);ts.b=mix(.88,ts.b,.42);mt2*=.42;tp2.b=mix(.88,tp2.b,.5);ts.rg=mix(vec2(.502),ts.rg,.55);
   vec3 yl=mix(tb*ts.b*1.10,ta*.70*tp2.b,mt2);float kum=smoothstep(.50,.72,lk.g*.75+mk*.35+(PN>0?.0:0.))*tp;yl=mix(yl,ta*.92*tp2.b*1.05,kum*.35);yl*=.80+.16*lk.b;
   vec3 tpk=ta*tp2.b*1.1*(.80+.36*lk.b);b=mix(tpk,yl,tp);vec2 e=mix(tp2.rg,ts.rg,tp*(1.-kum*.8))-.502;n=normalize(n+vec3(e.x,0.,e.y)*1.7*smoothstep(60.,10.,ds));sp=tp*.07;H=0.;
  }else if(BG.x<1.5){vec2 q=P.xz,mu=(q+vec2(210.,130.))/vec2(420.,260.);vec4 by=texture(BY,mu);float uz=smoothstep(60.,20.,ds),n1=fb(q*.11+4.),n2=fb(q*.34+11.),k1=.5+.5*uz;
   /* kum: açık ve koyu yamalar, kumul sırtları */
   vec3 kc=mix(vec3(.97,.78,.49),vec3(.92,.68,.40),smoothstep(.47,.53,n1));float kd=sin(q.x*.55+q.y*1.15+n1*13.),ks=smoothstep(.72,.98,kd)*smoothstep(.42,.56,n1);kc=mix(kc,vec3(1.,.88,.63),ks*.75);kc*=1.-.10*smoothstep(.55,.95,sin(q.x*.55+q.y*1.15+n1*13.-.95))*smoothstep(.42,.56,n1);
   /* çayır: iki ton, kenarı belirgin */
   vec3 yc=mix(vec3(.62,.72,.33),vec3(.50,.64,.27),smoothstep(.47,.52,n2*.5+n1*.5));yc=mix(yc,vec3(.74,.78,.40),smoothstep(.60,.64,n2)*.8);
   float ye=smoothstep(.40,.56,by.g+(n2-.5)*.45);b=mix(kc,mix(vec3(.80,.74,.42),yc,smoothstep(.45,.95,ye)),ye);
   b=mix(b,vec3(.34,.50,.25),smoothstep(.30,.46,by.r+(n2-.5)*.35)*.9);
   if(ds<75.){vec2 g2=q*1.15,gi=floor(g2),gf=fract(g2)-.5-(vec2(r(gi),r(gi+7.))-.5)*.6;float c2=r(gi+3.),bh=step(.55,fb(q*.13+30.))*step(.35,c2);float fl=smoothstep(.13,.08,length(gf))*bh*ye*(1.-smoothstep(.25,.4,by.r));b=mix(b,c2>.78?vec3(1.,.93,.55):c2>.58?vec3(.98,.98,.94):vec3(.93,.45,.42),fl*uz);}
   /* yöreler */
   float kar=smoothstep(.96,.80,length((q-vec2(-100.,-80.))/vec2(46.,27.))+(n2-.5)*.45);b=mix(b,mix(vec3(.93,.96,1.),vec3(.82,.89,.97),smoothstep(.48,.54,n1)),kar);
   float pb=smoothstep(.96,.80,length((q-vec2(-104.,112.))/vec2(42.,24.))+(n2-.5)*.4);b=mix(b,mix(vec3(.93,.70,.55),vec3(.86,.58,.45),smoothstep(-.1,.1,sin(P.y*9.+q.y*.5+n1*6.))),pb*.9);
   float ay=smoothstep(.96,.80,length((q-vec2(100.,-112.))/vec2(40.,22.))+(n2-.5)*.4);{vec2 kq=q*.2,ki=floor(kq),kf=fract(kq)-.5;float kr=length(kf-(vec2(r(ki),r(ki+7.))-.5)*.4)/(.16+.18*r(ki+3.));vec3 ab=vec3(.70,.71,.82);ab=mix(ab,vec3(.56,.57,.70),smoothstep(1.,.9,kr));ab=mix(ab,vec3(.82,.83,.92),smoothstep(.16,.08,abs(kr-1.08)));b=mix(b,ab,ay);}
   float yy=smoothstep(.96,.80,length((q-vec2(46.,110.))/vec2(38.,20.))+(n2-.5)*.4);b=mix(b,mix(vec3(.95,.76,.30),vec3(.70,.76,.34),step(.5,fract(q.x*.16+floor(q.y*.2)*.37))),yy*.8);
   /* dağ eteği */
   b=mix(b,vec3(.68,.57,.45),smoothstep(1.7,2.5,P.y+(n2-.5)*1.6)*(1.-kar*.6));
   /* yol: belirgin toprak şerit, koyu kenar */
   float yl=texture(IZ,mu+(vec2(v(q*1.1),v(q*1.1+9.))-.5)*vec2(.0014,.0022)).r;b=mix(b,b*vec3(.80,.72,.62),smoothstep(.07,.15,yl));b=mix(b,mix(vec3(.93,.77,.55),vec3(.88,.70,.47),smoothstep(.45,.55,n2)),smoothstep(.16,.23,yl));
   /* kıyı kumu */
   b=mix(b,vec3(.98,.88,.66),smoothstep(.42,.22,P.y+(n2-.5)*.25)*(1.-kar)*(1.-ay));b=mix(b,vec3(.80,.68,.48),smoothstep(-.02,-.14,P.y));
   /* sınır */
   float kar2=step(-.12,P.y);vec4 ul=texture(UL,mu);b=mix(b,ul.rgb,(ul.a>.02?.10*smoothstep(0.,.3,ul.a)+.34*smoothstep(.45,1.,ul.a):0.)*kar2*(1.+.5*(1.-uz)));float sn=texture(SN,mu).r,w=max(fwidth(sn),.04);b=mix(b,ul.rgb*.62,smoothstep(.36-w,.36+w,sn)*kar2);
   /* haritanın kenarı: parşömen */
   {vec2 e=abs(q)-vec2(201.,121.);float d2=max(e.x,e.y)+(n2-.5)*2.4+(v(q*1.7)-.5)*1.2;if(d2>-1.){vec3 pr=vec3(.95,.86,.66)*(.93+.14*fb(q*.05));vec2 e2=abs(q)-vec2(212.,132.);float d3=max(e2.x,e2.y);pr=mix(pr,vec3(.62,.36,.22),smoothstep(.5,.2,abs(d3))+smoothstep(.35,.1,abs(d3-2.2))*.9);b=mix(b,vec3(.50,.32,.20),smoothstep(-1.,.0,d2));b=mix(b,pr,smoothstep(.0,.7,d2));}}
   H=0.;
  }else{b=mix(TA,TB,smoothstep(.38,.66,fb(P.xz*.12+BG.z)))*(.8+g*.38);H=(sin(P.x*2.2+P.z*5.+fb(P.xz*.5)*9.)*.014+v(P.xz*14.)*.02)*smoothstep(60.,10.,ds);}
  if(BG.x>.5&&BG.x<1.5)b*=.73;
  if(BG.x>1.5){b=mix(vec3(dot(b,vec3(.3,.59,.11))),b,.82)*.80;vec3 tp2=texture(DA,vec3(P.xz/3.1,8.)).rgb;b*=tp2.b*1.16;n=normalize(n+vec3(tp2.r-.502,0.,tp2.g-.502)*1.3*smoothstep(60.,10.,ds));}
 }else if(M==10&&BG.x>.5&&BG.x<1.5&&P.y<-.1){vec2 q=P.xz,mu=(q+vec2(210.,130.))/vec2(420.,260.);float h2=texture(BY,mu).b*3.6-2.4,d=clamp((-.22-h2)/2.1,0.,1.),a=fb(q*.5+ZM*.05),t=ZM*.55;
  b=mix(vec3(.50,.86,.80),vec3(.16,.58,.68),smoothstep(.10,.62,d+(a-.5)*.2));b=mix(b,vec3(.10,.45,.60),smoothstep(.75,.95,d+(fb(q*.12)-.5)*.5)*.7);
  float w=v(q*1.3+t*.4)*.10;b=mix(b,vec3(1.),smoothstep(.13,.08,d+w*.6-.02));b=mix(b,vec3(.90,1.,.97),smoothstep(.035,.012,abs(d-.27-.05*sin(t+q.x*.2)+w))*.65);
  float ds2=smoothstep(110.,30.,ds);vec2 g2=vec2(q.x*.5,q.y*1.4),gi=floor(g2),gf=fract(g2)-.5;float rr2=r(gi+3.);b=mix(b,vec3(.75,.95,.95),smoothstep(.10,.04,abs(gf.y+.10*cos(gf.x*6.)))*smoothstep(.42,.3,abs(gf.x))*step(.86,rr2)*(.5+.5*sin(ZM*1.3+rr2*60.))*ds2*step(.4,d));
  {vec2 e=abs(q)-vec2(201.,121.);float n2=fb(q*.34+11.),d2=max(e.x,e.y)+(n2-.5)*2.4+(v(q*1.7)-.5)*1.2;if(d2>-1.){vec3 pr=vec3(.95,.86,.66)*(.93+.14*fb(q*.05));vec2 e2=abs(q)-vec2(212.,132.);float d3=max(e2.x,e2.y);pr=mix(pr,vec3(.62,.36,.22),smoothstep(.5,.2,abs(d3))+smoothstep(.35,.1,abs(d3-2.2))*.9);b=mix(b,vec3(.50,.32,.20),smoothstep(-1.,.0,d2));b=mix(b,pr,smoothstep(.0,.7,d2));}}
  b*=.82;sp=0.;H=0.;
 }else if(M==58){if(TR==58){float a=atan(L.x,L.z),j=.13*sin(a*7.)+.08*sin(a*13.+KO.x)+.04*sin(a*23.),yh=P.y-KO.y,kr2=mix(4.6,17.,smoothstep(-45.,12.,KO.z))-(length((KO.xz-vec2(-100.,-80.))/vec2(46.,27.))<1.?3.:0.);
   b*=.86+.18*smoothstep(.1,.9,L.y);b=mix(b,b*vec3(.86,.82,.80),step(.5,fract(L.y*3.6+j*.8+KO.z*.3))*.55);b=mix(b,b*vec3(.80,.92,.62)*1.02,smoothstep(.30,.16,L.y+j*.35)*(1.-smoothstep(20.,50.,KO.z))*.8);b=mix(b,vec3(.97,.98,1.),smoothstep(-.06,.06,yh-kr2+j*2.6)*step(.45,L.y));}
  else if(C.r>.93&&C.g>.93)b=mix(vec3(.78,.84,.95),vec3(1.),smoothstep(-.5,.5,n.y));else b*=.80+.34*smoothstep(-.4,.5,L.y-(L.y>.51?.5:0.));
 }else if(M==56){/* kumaş: katman, şerit, şerit sayısı renkte */vec4 k=texture(KMS,vec3(L.x+.5,(floor(C.g*255.+.5)+1.-L.y)/max(1.,floor(C.b*255.+.5)),floor(C.r*255.+.5)));if(k.a<.5)discard;b=k.rgb*.86;
 }else if(M==10){float a=va(P.xz*1.6+ZM*.5)+va(P.xz*3.1-ZM*.7);H=a*.05;sp=BG.x>.5&&BG.x<1.5?.25:1.4;sh=70.;b*=.8+.25*a;
 }else if(M==13){b*=.95+.1*v(P.xy*14.);sp=.16;sh=16.;
 }else if(M==16){sp=2.4;sh=90.;b*=.8+.35*smoothstep(0.,1.,L.y);
 }else if(M==17){float f=fb(L.xy*2.2+L.zx*1.7+C.rg*5.);b*=.9+f*.2;b*=.86+.2*smoothstep(-.7,.6,n.y);sp=.1;sh=14.;if(TR==1||TR==2){sp=1.5;sh=34.;}else if(TR>40){/* at donları */int t=TR-40;vec2 q=vec2(L.z,L.y);float f2=fb(q*1.5+L.x*.8+3.);if(t==1){float s=smoothstep(.49,.52,f2);b=mix(b,vec3(.93,.9,.84),s);}else if(t==2){vec2 g=q*7.+L.x*3.,i=fract(g)-.5;float s=smoothstep(.3,.22,length(i+(vec2(r(floor(g)),r(floor(g)+5.))-.5)*.35)/(.55+.5*r(floor(g)+9.)))*step(.35,r(floor(g)+2.));b=mix(b,b*.42,s);}else if(t==3){float s=smoothstep(.1,.35,sin(L.z*19.+f2*7.+L.y*3.));b=mix(b,vec3(.1,.08,.08),s);}else if(t==4){b=mix(b,vec3(.94,.92,.88),smoothstep(.62,.5,L.y+f2*.12));}else if(t==5){b*=mix(.3,1.08,smoothstep(.25,1.15,L.y));}else if(t==6){vec2 g=q*8.,i=fract(g)-.5;float a=smoothstep(.0,-.45,L.z+f2*.5-.2)*step(.7,L.y);b=mix(b,vec3(.95,.92,.87),a);b=mix(b,vec3(.3,.18,.12),a*smoothstep(.2,.13,length(i+(vec2(r(floor(g)),r(floor(g)+5.))-.5)*.4)));}else{vec2 g=q*9.+L.x*4.,i=fract(g)-.5;float s=smoothstep(.13,.03,length(i+(vec2(r(floor(g)),r(floor(g)+5.))-.5)*.6))*step(.45,r(floor(g)+2.));b=mix(b*(1.+.5*smoothstep(.9,1.6,L.y)),vec3(1.5,1.4,1.),s*(.6+.4*sin(ZM*3.+r(floor(g))*20.)));sp=.7;}}else if(TR>10){/* kumaş desenleri */int t=TR-11,rk=t/6;t-=rk*6;float ya2=smoothstep(20.,9.,ds),s=0.;vec2 q=vec2(L.x+(abs(n.z)<.5?L.z:0.),L.y);if(t==0)s=smoothstep(.02,.08,abs(fract(q.x*6.)-.5)-.17);else if(t==1)s=smoothstep(.02,.08,abs(fract(q.y*7.+sin(q.x*9.)*.12)-.5)-.2);else if(t==2){vec2 g=q*8.;g.x+=.5*mod(floor(g.y),2.);s=smoothstep(.27,.21,length(fract(g)-.5));}else if(t==3){vec2 g=q*5.;g.x+=.5*mod(floor(g.y),2.);vec2 i=fract(g)-.5;float a=atan(i.y,i.x),l=length(i);s=smoothstep(.03,-.03,l-.24-.11*cos(a*5.))*smoothstep(.06,.1,l);}else if(t==4)s=smoothstep(.02,.08,abs(fract(q.y*5.+abs(fract(q.x*4.)-.5)*1.2)-.5)-.22);else s=smoothstep(.15,.3,sin(q.y*26.+fb(q*4.)*9.)*(.55+.45*sin(q.x*7.+q.y*3.)));vec3 kr=rk==0?vec3(.96,.9,.76):rk==1?vec3(.97,.72,.24):C*.28;b=mix(b,kr,s*ya2*.9);if(rk==1){sp=.2+.9*s*ya2;sh=30.;}}else if(TR>2){float ya2=smoothstep(17.,7.,ds);vec2 q=vec2(L.x+(abs(n.z)<.5?L.z:0.),L.y)*(TR==3?6.:8.);q.x+=.5*mod(floor(q.y),2.);vec2 i=fract(q)-.5;float k=abs(i.x)+abs(i.y),s=smoothstep(.07,.02,abs(k-.34))*(TR>3?1.:.0)+smoothstep(.2,.14,k)+(TR>4?smoothstep(.09,.05,length(abs(i)-.5)):0.);b=mix(b,vec3(.97,.72,.24),clamp(s,0.,1.)*ya2*(TR==3?.7:.92));sp=.35+.5*s*ya2;sh=26.;}
 }else if(M==14&&ly==11){b*=vec3(1.45,1.35,1.0);}else if(M==50){sp=1.5*(1.-L.x);sh=52.;b*=.86+.22*v(u*16.)+.1*v(u*47.);}else if(M==61){/* ham yüz tozlu ve soluk, sonra ince çizikli, en son koyu ve ıslak gibi */float q=L.x,c1=v(vec2(u.x*3.+u.y*2.,u.y*34.-u.x*22.)),c2=v(vec2(u.x*2.-u.y*2.,u.y*60.+u.x*52.));b=mix(mix(b,vec3(dot(b,vec3(.33))),.35)*1.02,b*b*.45+b*.62,q);b*=1.-(.34*smoothstep(.56,.78,c1)*smoothstep(.2,.5,q)+.2*smoothstep(.6,.8,c2)*smoothstep(.35,.7,q))*(1.-smoothstep(.75,.97,q));sp=.05+1.1*smoothstep(.55,1.,q);sh=16.+60.*q;}else if(M==6){em=1.;}else if(M==57){float ge=1.-smoothstep(.5,1.6,SC.r);em=ge*.85;b=mix(C*.62+.06,C,ge);sp=.3*(1.-ge);sh=30.;}
 if(KB>0){vec2 q=an.y>.72?L.xz:an.x>.72?L.zy:L.xy;if(KB==1){vec3 d2=texture(DA,vec3(q*1.3,14.)).rgb;b*=.93+.14*d2.g;}else if(KB==2){sp=.12;sh=14.;}else{sp=.2;sh=18.;}}
#ifdef HF
 H=M==10?H:ds<28.?mh*.05:0.;
#endif
 if(H!=0.&&ds<70.){vec3 dx=dFdx(P),dy=dFdy(P);if(BG.x<.5||BG.x>1.5)H*=smoothstep(.016,.004,max(length(dx),length(dy)));vec3 r1=cross(dy,n),r2=cross(n,dx);float dt=dot(dx,r1);n=normalize(abs(dt)*n-sign(dt)*(dFdx(H)*r1+dFdy(H)*r2)+1e-6*n);}
 if(M==13||M==17||M==50)b=mix(vec3(dot(b,vec3(.3,.59,.11))),b,.86);
 b=pow(b,vec3(2.2));
 b=min(b,vec3(.92));vec3 s=S.xyz/S.w*.5+.5;float g=1.;
 if(all(greaterThan(s,vec3(0.)))&&all(lessThan(s,vec3(1.)))){g=0.;float z=s.z-.0013;
#ifdef HF
  for(int i=0;i<4;i++)g+=texture(SM,vec3(s.xy+(vec2(i&1,i>>1)-.5)*.0011,z-.0004));g*=.25;
#else
  for(int i=0;i<9;i++){vec2 o=vec2(i%3-1,i/3-1);g+=texture(SM,vec3(s.xy+o*.00062,z));}g/=9.;
#endif
  }
 float dn=dot(n,SD),nl=max(dn,0.);vec3 V=normalize(E-P);bool cn=M==56||M==12||M==13||M==15||M==14||M==17;if(cn)nl=max((dn+.28)/1.28,0.);if(M==13)nl=max((dn+.45)/1.45,0.);
 vec3 li=mix(AD,AU,n.y*.5+.5)*(.8+.2*clamp(P.y,0.,1.))+SC*nl*g;
 for(int i=0;i<8;i++){if(PL[i].w<=0.)break;vec3 q=PL[i].xyz-P;float D=dot(q,q),W=PL[i].w,F=.16;if(W>10.){W-=10.;F=.3+D*.012;}li+=vec3(1.,.45,.14)*W*(max(dot(n,normalize(q)),0.)*.8+.2)/(1.+D*F);}
 vec3 c=b*li+SC*sp*g*pow(max(dot(n,normalize(SD+V)),0.),sh);float fr=1.-max(dot(n,V),0.);if(cn)c+=(AU*.55+SC*.1*g)*(b*.6+.25)*pow(fr,3.);if(M==16)c=mix(c+b*b*.3,(FG+AU+SC*.2)*.7,.04+.55*pow(fr,3.));if(M==13)c+=b*vec3(.35,.07,.03)*SC*.16*pow(fr,2.);if(M==10)c=mix(c,(FG+AU)*.75,.12+.68*pow(fr,4.));
 if(TR==2)c+=vec3(1.,.6,.14)*(.3+.18*sin(ZM*2.2+P.y*5.));if(TR==5)c+=b*b*.35;
 if(M==50){float hl=n.y*.6+.4;vec3 rf=reflect(-V,n);float gk=smoothstep(-.1,.35,rf.y)*(.55+.45*smoothstep(.9,.3,abs(rf.x*1.3+rf.z*.4)));c+=(AU+SC*.35)*b*gk*.9*(1.-L.x);c=mix(c,b*(1.15+.95*max(dot(n,V),0.))+vec3(.35,.05,.0)*pow(fr,2.),L.x);}
 if(M==61){float q=smoothstep(.6,1.,L.x),t=fract(ZM*.22)*4.-1.4,d=P.x*.9+P.y*.7-1.-t;vec3 rf=reflect(-V,n);c+=vec3(1.,.95,.85)*q*(.10*smoothstep(-.2,.6,rf.y)+.42*exp(-d*d*42.)+.16*exp(-(d+.26)*(d+.26)*300.));}
 if(M==60){/* kor cam: ortası aydınlık, kenarı koyu bal, üstünde ıslak parıltı */float q=max(dot(n,V),0.);c=mix(b*b*vec3(1.1,.62,.4),b*2.1,smoothstep(.05,.85,q))+vec3(1.,.86,.62)*(.8*pow(max(dot(n,normalize(vec3(-.25,.85,.5))),0.),46.)+.22*pow(max(dot(n,normalize(vec3(.3,.5,.8))),0.),14.));}
 if(em>0.)c=b*2.2;
 if(TMA>.5&&(BG.x<.5||BG.x>1.5)){float sg=pow(max(dot(-V,normalize(vec3(SD.x,.12,SD.z))),0.),5.);c=mix(c,FG*(1.+sg*.5),(1.-exp(-ds*.0024))*(.5+.5*exp(-max(P.y,0.)*.10)));c+=FG*sg*(1.-exp(-ds*.008))*.06;}
 c=mix(c,FG,(1.-exp(-pow(ds*FD,1.6)))*(TMA>.5?.6:1.));
 if(TMA>.5)c=max(mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.16),0.);c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);O=vec4(pow(c,vec3(.4545)),1.);}`;
const GV=`#version 300 es
in vec2 p;out vec2 q;void main(){q=p;gl_Position=vec4(p,.9999,1.);}`;
const GF=`#version 300 es
precision highp float;in vec2 q;out vec4 O;uniform vec3 F,R,U,Z,G,SD,SK;uniform vec2 T;uniform float NG,ZM,TMA;
float r(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
float v(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(r(i),r(i+vec2(1,0)),f.x),mix(r(i+vec2(0,1)),r(i+vec2(1,1)),f.x),f.y);}
void main(){vec3 d=normalize(F+R*q.x*T.x+U*q.y*T.y);float y=max(d.y,0.);vec3 c=mix(G,Z,TMA>.5?smoothstep(.0,.5,pow(y,.8)):pow(y,.42));
 float a=max(dot(d,SK),0.);
 if(NG>.02){vec2 s=vec2(atan(d.x,d.z),d.y)*90.;vec2 i=floor(s);float k=r(i+5.);vec2 o=fract(s)-.5;c+=step(.965,k)*smoothstep(.16,.0,length(o))*NG*(.55+.45*sin(ZM*2.+k*900.))*smoothstep(.02,.2,d.y);
  c+=NG*vec3(.95,.92,.8)*smoothstep(.9994,.9996,a)*(.75+.25*v(d.xy*90.))+NG*vec3(.2,.25,.4)*pow(a,60.);}
 c+=(1.-NG)*(vec3(1.6,1.3,.8)*smoothstep(.9994,.9998,a)*1.6+vec3(.55,.33,.14)*pow(a,14.));
 vec2 w=d.xz/(d.y+.12)*1.1+ZM*.012;float b=v(w)*.55+v(w*2.3)*.3+v(w*5.)*.15;c=mix(c,G*1.3+.16*(1.-NG),smoothstep(.6,.92,b)*.55*smoothstep(.02,.25,d.y));
 c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);O=vec4(pow(c,vec3(.4545)),1.);}`;
const DV=`#version 300 es
layout(location=0)in vec3 p;layout(location=2)in vec4 a;layout(location=3)in vec4 b;layout(location=4)in vec4 c;layout(location=5)in vec4 d;layout(location=6)in vec4 k;uniform mat4 LP;void main(){gl_Position=int(k.a+.5)==56?vec4(2.,2.,2.,1.):LP*mat4(a,b,c,d)*vec4(p,1.);}`;
const DF=`#version 300 es
precision mediump float;void main(){}`;
const TV=`#version 300 es
layout(location=0)in vec4 p;layout(location=1)in vec4 c;uniform mat4 VP;uniform float K;out vec4 k;void main(){k=c;gl_Position=VP*vec4(p.xyz,1.);gl_PointSize=min(p.w*K/gl_Position.w,220.);}`;
const TF=`#version 300 es
precision mediump float;in vec4 k;out vec4 O;void main(){float d=length(gl_PointCoord-.5)*2.;float a=abs(k.a)*smoothstep(1.,.15,d);O=vec4(k.rgb*a*(k.a<0.?1.5:1.),k.a<0.?a*.15:a);}`;
function prog(v,f){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}
 gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
 const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const a=gl.getActiveUniform(p,i).name;u[a.replace('[0]','')]=gl.getUniformLocation(p,a)}return{p,u}}
const anaKur=()=>prog(VS,KLT<2?FS.replace('#version 300 es','#version 300 es\n#define HF'):FS);let ana=anaKur(),anaH=KLT<2;const gok=prog(GV,GF),der=prog(DV,DF),toz=prog(TV,TF);
/* ---------- örgüler ---------- */
function torna(pr,sg,yum){const o=[],ns=[];
 for(let i=0;i<pr.length-1;i++){const dx=pr[i+1][0]-pr[i][0],dy=pr[i+1][1]-pr[i][1],l=Math.hypot(dx,dy)||1;ns.push([dy/l,-dx/l])}
 const nv=(i,j)=>{if(!yum)return ns[i];const a=ns[Math.max(0,j-1)],b=ns[Math.min(ns.length-1,j)],x=a[0]+b[0],y=a[1]+b[1],l=Math.hypot(x,y)||1;return[x/l,y/l]};
 for(let i=0;i<pr.length-1;i++)for(let s=0;s<sg;s++){const q=(j,k)=>{const a=(s+k)/sg*2*PI,n=nv(i,j);o.push(pr[j][0]*sin(a),pr[j][1],pr[j][0]*cos(a),n[0]*sin(a),n[1],n[0]*cos(a))};q(i,0);q(i,1);q(i+1,1);q(i,0);q(i+1,1);q(i+1,0)}
 return o}
function kutu(){const o=[];for(const[n,a,b]of[[[0,0,1],[1,0,0],[0,1,0]],[[0,0,-1],[-1,0,0],[0,1,0]],[[1,0,0],[0,0,-1],[0,1,0]],[[-1,0,0],[0,0,1],[0,1,0]],[[0,1,0],[1,0,0],[0,0,-1]],[[0,-1,0],[1,0,0],[0,0,1]]])
 for(const[x,y]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])o.push((n[0]+a[0]*x+b[0]*y)/2,(n[1]+a[1]*x+b[1]*y)/2+.5,(n[2]+a[2]*x+b[2]*y)/2,...n);return o}
function kemer(yarim){const k=[];for(let i=0;i<=8;i++){const t=i/8;k.push([-.5*Math.pow(1-t,.62),.58+.42*Math.pow(t,.85)])}
 const p=[[-.5,0],...k,[0,0]],o=[];const c=yarim?[-.2,.3]:[0,.4];
 const f=(a,b)=>{o.push(c[0],c[1],.5,0,0,1,a[0],a[1],.5,0,0,1,b[0],b[1],.5,0,0,1);const nx=a[1]-b[1],ny=b[0]-a[0],l=Math.hypot(nx,ny)||1;const n=[-nx/l,-ny/l,0];for(const[q,z]of[[a,.5],[b,.5],[b,-.5],[a,.5],[b,-.5],[a,-.5]])o.push(q[0],q[1],z,...n)};
 const w=yarim?p:[...p.slice(0,-1),...k.slice(0,-1).reverse().map(q=>[-q[0],q[1]]),[.5,0]];
 for(let i=0;i<w.length;i++)f(w[i],w[(i+1)%w.length]);return o}
function kapiO(){const o=[],k=[];for(let i=0;i<=14;i++){const t=i/14;k.push([-.31*Math.pow(1-t,.62),.36+.24*Math.pow(t,.85)])}const w=[...k,...k.slice(0,-1).reverse().map(q=>[-q[0],q[1]])],d=(a,b,c,e,n)=>{for(const q of[a,b,c,a,c,e])o.push(...q,...n)};for(const z of[.5,-.5]){const n=[0,0,z*2],f=(x0,y0,x1,y1,x2,y2,x3,y3)=>z>0?d([x0,y0,z],[x1,y1,z],[x2,y2,z],[x3,y3,z],n):d([x1,y1,z],[x0,y0,z],[x3,y3,z],[x2,y2,z],n);f(-.5,0,-.31,0,-.31,1,-.5,1);f(.31,0,.5,0,.5,1,.31,1);for(let i=1;i<w.length;i++)f(w[i-1][0],w[i-1][1],w[i][0],w[i][1],w[i][0],1,w[i-1][0],1)}const h2=[[-.31,0],...w,[.31,0]];for(let i=1;i<h2.length;i++){const[a,b]=[h2[i-1],h2[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,n=[(b[1]-a[1])/l,-(b[0]-a[0])/l,0];d([a[0],a[1],.5],[a[0],a[1],-.5],[b[0],b[1],-.5],[b[0],b[1],.5],n)}for(const x of[-.5,.5])d([x,0,-x],[x,0,x],[x,1,x],[x,1,-x],[x*2,0,0]);d([-.5,1,.5],[.5,1,.5],[.5,1,-.5],[-.5,1,-.5],[0,1,0]);return o}
const kur=[];for(let i=0;i<=8;i++){const a=-PI/2+i/8*PI;kur.push([.5*cos(a),.5*sin(a)])}
/* pileli etek: y=0 etek ucu, y=1 bel */
function etekO(){const o=[],P0=(i,j)=>{const a=i/30*2*PI,y=j/4,q=lp(.5,.27,Math.pow(y,.75))*(1+.075*cos(a*9)*(1-y));return[q*sin(a),y,q*cos(a)]},N0=(i,j)=>{const a=P0(i-1,j),b=P0(i+1,j),c=P0(i,Math.max(0,j-1)),d=P0(i,Math.min(4,j+1)),u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[d[0]-c[0],d[1]-c[1],d[2]-c[2]],n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n)||1,k=P0(i,j),s=n[0]*k[0]+n[2]*k[2]<0?-1:1;return n.map(q=>q/l*s)};for(let j=0;j<4;j++)for(let i=0;i<30;i++)for(const[p,q]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])o.push(...P0(i+p,j+q),...N0(i+p,j+q));return o}
/* kenarı yuvarlak kutu: ölçüyü gölgelendirici bilir, y+10 işaretidir */
function yumO(){const o=[],V=(c,n)=>o.push(c[0]*.5,c[1]*.5+10.5,c[2]*.5,...n),ax=[[1,0,0],[0,1,0],[0,0,1]],T=(a,b,c)=>{const g=q=>q[0].map((v,i)=>v*.35+q[1][i]*.15),[A,B,D2]=[a,b,c].map(g),u=B.map((v,i)=>v-A[i]),w=D2.map((v,i)=>v-A[i]),n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]],k=n[0]*A[0]+n[1]*A[1]+n[2]*A[2]<0;for(const q of k?[a,c,b]:[a,b,c])V(...q)},Q=(a,b,c,d)=>{T(a,b,c);T(a,c,d)};
 for(let i=0;i<3;i++){const j=(i+1)%3,k=(i+2)%3;for(const s of[-1,1]){const n=ax[i].map(v=>v*s),c=(a,b)=>{const r=[0,0,0];r[i]=s;r[j]=a;r[k]=b;return r};Q([c(-1,-1),n],[c(1,-1),n],[c(1,1),n],[c(-1,1),n]);for(const t of[-1,1]){const n2=ax[j].map(v=>v*t);Q([c(t,-1),n],[c(t,1),n],[c(t,1),n2],[c(t,-1),n2])}}}
 for(const x of[-1,1])for(const y of[-1,1])for(const z of[-1,1])T([[x,y,z],[x,0,0]],[[x,y,z],[0,y,0]],[[x,y,z],[0,0,z]]);return o}
/* yaprak topu: üstü kabarcıklı küre */
function yaprO(){const K=[];for(let i=0;i<34;i++){const y=1-2*(i+.5)/34,r=Math.sqrt(1-y*y),a=i*2.39996+sin(i*7.1)*.25;K.push([cos(a)*r,y,sin(a)*r])}const R2=(d)=>{let m=0;for(const k of K){const c=d[0]*k[0]+d[1]*k[1]+d[2]*k[2];if(c>m)m=c}return .5*(.8+.24*Math.sqrt(Math.max(0,1-(1-m)*(1-m)*190)))},A=18,B=10,D2=(i,j)=>{const a=i/A*2*PI,b=-PI/2+j/B*PI;return[cos(b)*sin(a),sin(b),cos(b)*cos(a)]},Pn=d=>d.map(v=>v*R2(d)),o=[];
 const N=d=>{const e=.09,t=Math.abs(d[1])>.9?[1,0,0]:[0,1,0],u=[d[1]*t[2]-d[2]*t[1],d[2]*t[0]-d[0]*t[2],d[0]*t[1]-d[1]*t[0]],l=Math.hypot(...u),U=u.map(v=>v/l),W=[d[1]*U[2]-d[2]*U[1],d[2]*U[0]-d[0]*U[2],d[0]*U[1]-d[1]*U[0]],f=(a,b)=>{const q=d.map((v,i)=>v+a*U[i]+b*W[i]),k=Math.hypot(...q);return Pn(q.map(v=>v/k))},p=f(e,0),q=f(-e,0),r=f(0,e),s=f(0,-e),x=p.map((v,i)=>v-q[i]),y=r.map((v,i)=>v-s[i]),n=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]],g=Math.hypot(...n)||1;return n.map((v,i)=>v/g*.65+d[i]*.35)};
 for(let j=0;j<B;j++)for(let i=0;i<A;i++)for(const[p,q]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){const d=D2(i+p,j+q);o.push(...Pn(d),...N(d))}return o}
/* hurma dalı: +z'ye uzanır, ucu sarkar */
function dalO(){const o=[],Y=t=>.42*sin(t*2.1)-.62*t*t,C2=(a,b,c)=>{const u=b.map((v,i)=>v-a[i]),w=c.map((v,i)=>v-a[i]);let n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];const l=Math.hypot(...n)||1;n=n.map(v=>v/l);if(n[1]<0){[b,c]=[c,b];n=n.map(v=>-v)}const m=[n[0]*.6,n[1]*.6+.5,n[2]*.6];for(const q of[a,b,c])o.push(...q,...m);for(const q of[a,c,b])o.push(...q,-n[0],-n[1]*.4+.25,-n[2])},n=15;
 for(let i=0;i<n;i++){const t=.1+i/n*.9,t2=t+.075,w=.3*Math.pow(sin(PI*Math.min(1,t*.86+.1)),.8);for(const s of[-1,1])C2([0,Y(t),t],[0,Y(t2),t2],[s*w,Y(t)-.12-w*.35,t+.13])}for(let i=0;i<6;i++){const a=i/6,b=(i+1)/6,r=.022*(1-a)+.006;for(const s of[-1,1]){C2([s*r,Y(a)-.01,a],[0,Y(a)+r,a],[0,Y(b)+r*.8,b]);C2([s*r,Y(a)-.01,a],[0,Y(b)+r*.8,b],[s*r*.8,Y(b)-.01,b])}}return o}
const OR={kutu:kutu(),yum:yumO(),yapr:yaprO(),dal:dalO(),sil:torna([[0,0],[.5,0],[.5,1],[0,1]],20),silI:torna([[0,0],[.5,0],[.5,1],[0,1]],8),kon:torna([[0,0],[.5,0],[.27,1],[0,1]],12),siv:torna([[.5,0],[0,1]],16),kure:torna(kur,14,1),kap:torna([[0,0],[.27,.025],[.43,.1],[.5,.24],[.5,.74],[.43,.89],[.27,.975],[0,1]],12,1),gov:torna([[0,-.02],[.38,0],[.42,.12],[.44,.34],[.48,.58],[.5,.72],[.47,.82],[.38,.91],[.24,.98],[0,1.03]],16,1),etek:etekO(),sise:torna([[0,0],[.3,0],[.42,.05],[.5,.2],[.47,.36],[.3,.5],[.13,.6],[.1,.74],[.11,.88],[.19,.97],[.17,1],[.08,.98],[0,.95]],20,1),ibrik:torna([[0,0],[.3,0],[.26,.05],[.22,.09],[.42,.22],[.5,.38],[.45,.54],[.26,.66],[.17,.74],[.17,.86],[.24,.92],[.2,.95],[.1,1],[.05,1.04],[.07,1.09],[0,1.12]],20,1),kase:torna([[0,0],[.22,0],[.24,.06],[.4,.3],[.5,.85],[.5,1],[.45,1],[.42,.8],[0,.72]],20,1),
 kubbe:torna([[.44,0],[.49,.1],[.5,.2],[.475,.34],[.41,.48],[.31,.62],[.19,.75],[.08,.87],[.02,.96],[0,1]],36,1),kem:kemer(),kpi:kapiO(),kurS:torna([0,1,2,3,4].map(i=>{const a=-PI/2+i/4*PI;return[.5*cos(a),.5*sin(a)]}),7,1),kapS:torna([[0,0],[.43,.1],[.5,.5],[.43,.89],[0,1]],7,1),yar:kemer(1)};
/* arazinin aynısı JS tarafında: BG[0]: 0 şehir, 1 harita, 2 savaş alanı */
const BG=[0,0,0,0],abs=Math.abs;
function hr(x,z){
 let m=0,s=0,e,g;
 e=(x-(-72))/8;g=(z-(6))/5;m+=7*Math.exp(-e*e-g*g);
 e=(x-(-46))/5;g=(z-(0))/11;m+=8*Math.exp(-e*e-g*g);
 e=(x-(-58))/15;g=(z-(-33))/4;m+=8*Math.exp(-e*e-g*g);
 e=(x-(20))/7;g=(z-(2))/12;m+=9*Math.exp(-e*e-g*g);
 e=(x-(60))/11;g=(z-(-6))/7;m+=11*Math.exp(-e*e-g*g);
 e=(x-(61))/13;g=(z-(27))/5;m+=8*Math.exp(-e*e-g*g);
 e=(x-(8))/20;g=(z-(-42))/4;m+=9*Math.exp(-e*e-g*g);
 e=(x-(62))/17;g=(z-(-36))/5;m+=10*Math.exp(-e*e-g*g);
 e=(x-(36))/8;g=(z-(17))/5;m+=5.5*Math.exp(-e*e-g*g);
 e=(x-(96))/7;g=(z-(-20))/8;m+=9*Math.exp(-e*e-g*g);
 e=(x-(-26))/8;g=(z-(34))/4;m+=6*Math.exp(-e*e-g*g);
 e=(x-(-90))/5;g=(z-(4))/4;m+=5*Math.exp(-e*e-g*g);
 e=(x-(-114))/13;g=(z-(10))/24;s+=Math.exp(-e*e-g*g);
 e=(x-(-11))/15;g=(z-(-1))/9.5;s+=Math.exp(-e*e-g*g);
 e=(x-(-14))/26;g=(z-(-58))/10;s+=Math.exp(-e*e-g*g);
 e=(x-(42))/38;g=(z-(56))/13;s+=Math.exp(-e*e-g*g);
 e=(x-(-86))/26;g=(z-(52))/11;s+=Math.exp(-e*e-g*g);
 const uz=abs(x)>ESX||abs(z)>ESZ;if(uz){for(const q of DAG2){e=(x-q[0])/q[2];g=(z-q[1])/q[3];g=e*e+g*g;if(g<9)m+=q[4]*Math.exp(-g)}for(const q of SU2){e=(x-q[0])/q[2];g=(z-q[1])/q[3];g=e*e+g*g;if(g<9)s+=Math.exp(-g)}}
 let o=0;
 e=(x-(-84))/4.6;g=(z-(-14))/4.6;g=e*e+g*g;o+=Math.exp(-g*g);
 e=(x-(-60))/4.6;g=(z-(24))/4.6;g=e*e+g*g;o+=Math.exp(-g*g);
 e=(x-(-32))/4.6;g=(z-(-25))/4.6;g=e*e+g*g;o+=Math.exp(-g*g);
 e=(x-(3))/4.6;g=(z-(27))/4.6;g=e*e+g*g;o+=Math.exp(-g*g);
 e=(x-(37))/4.6;g=(z-(-21))/4.6;g=e*e+g*g;o+=Math.exp(-g*g);
 e=(x-(82))/4.6;g=(z-(9))/4.6;g=e*e+g*g;o+=Math.exp(-g*g);
 if(uz)for(const q of DUZ2){e=(x-q[0])/4.6;g=(z-q[1])/4.6;g=e*e+g*g;if(g<6)o+=Math.exp(-g*g)}
 let H=m*(.5+.7*abs(sin(x*.42+z*.17)*sin(z*.4-x*.13)))+.55+.3*sin(x*.21)*sin(z*.19)+.2*sin(x*.5+z*.3);
 H=lp(H,-2.4,ys(.34,.56,s+sin(x*.5)*sin(z*.45)*.05));return lp(H,.6,Math.min(o,1))}
const yk=(x,z)=>{const r=Math.hypot(x,z);if(BG[0]===0)return ys(112,175,r)*(6+5*sin(x*.05)*sin(z*.043+1))+(RAK?rel(x,z):0);if(BG[0]===1)return hr(x,z);return ys(30,85,r)*(7+6*sin(x*.06+BG[2])*sin(z*.05+1))+.35*sin(x*.16)*sin(z*.14)};
OR.yer=[];
/* harita dağı ve çamı: tek parça, yumuşak sırtlı */
const dagO=s=>{const A=26,B=9,p=(i,j)=>{const a=i/A*2*PI,t=j/B,k=.5*Math.pow(1-Math.pow(t,1.15),.92)*(1+(.15*sin(a*4+s)+.08*sin(a*7+s*3)+.05*sin(a*11+s*5))*(1-t*.35));return[k*sin(a)+.05*t*sin(s),t-(j===B?.012:0),k*cos(a)+.05*t*cos(s)]},o=[];const N=(i,j)=>{const a=p(i-1,j),b=p(i+1,j),c=p(i,Math.max(0,j-1)),d=p(i,Math.min(B,j+1)),u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[d[0]-c[0],d[1]-c[1],d[2]-c[2]],n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n);if(l<1e-6)return[0,1,0];const k=n[1]<0?-1:1;return n.map(q=>q/l*k)};for(let j=0;j<B;j++)for(let i=0;i<A;i++)for(const[a,b]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])o.push(...p(i+a,j+b),...N(i+a,j+b));return o};
for(let i=0;i<3;i++)OR['dag'+i]=dagO(1+i*2.3);
OR.cam1=torna([[0,.02],[.45,.02],[.25,.37],[.38,.40],[.19,.67],[.27,.70],[0,1]],7,1);OR.yap1=torna([[0,-.5],[.34,-.42],[.52,-.05],[.42,.28],[.2,.46],[0,.5]],8,1);
/* örnek listeleri: st durağan, dy her kare */
for(const k of['sise','kase','kandil','gul','bal',0,1,2,3,4,5,6,7])OR['cm'+k]=torna([[0,0],[.5,0],[.5,1],[0,1]],20,1);
/* ---------- yontulmuş gövdeler: parçalar birbirine yumuşak kaynar, tek örgü çıkar ----------
 parça: [x,y,z,r, x2,y2,z2,r2] iki ucu farklı kalınlıkta çubuk; üç elemanlı r: [rx,ry,rz] yumurta */
function yont(P,K,H){const f=(x,y,z)=>{let d=9;for(const p of P){let e;if(p.length<5){const r=p[3],a=(x-p[0])/r[0],b=(y-p[1])/r[1],c=(z-p[2])/r[2],k=Math.hypot(a,b,c),g=Math.hypot(a/r[0],b/r[1],c/r[2])||1;e=k*(k-1)/g}else{const a=p[4]-p[0],b=p[5]-p[1],c=p[6]-p[2],t=kl(((x-p[0])*a+(y-p[1])*b+(z-p[2])*c)/(a*a+b*b+c*c),0,1);e=Math.hypot(x-p[0]-a*t,y-p[1]-b*t,z-p[2]-c*t)-lp(p[3],p[7],t)}const k=p.k||K,h=Math.max(k-Math.abs(d-e),0)/k;d=Math.min(d,e)-h*h*k*.25}return d};
 const lo=[9,9,9],hi=[-9,-9,-9];for(const p of P)for(const[a,r]of p.length<5?[[p,p[3]]]:[[p,p[3]],[p.slice(4),p[7]]])for(let i=0;i<3;i++){const q=(r.length?r[i]:r)+K*.4+H;lo[i]=Math.min(lo[i],a[i]-q);hi[i]=Math.max(hi[i],a[i]+q)}
 const N=lo.map((a,i)=>Math.ceil((hi[i]-a)/H)+1),V=new Float32Array(N[0]*N[1]*N[2]),ix=(i,j,k)=>i+N[0]*(j+N[1]*k);for(let k=0;k<N[2];k++)for(let j=0;j<N[1];j++)for(let i=0;i<N[0];i++)V[ix(i,j,k)]=f(lo[0]+i*H,lo[1]+j*H,lo[2]+k*H);
 const U={},nokta=(i,j,k)=>{const a=ix(i,j,k);if(U[a])return U[a];let s=[0,0,0],n=0;const C=(q)=>[i+(q&1),j+(q>>1&1),k+(q>>2&1)];for(let q=0;q<8;q++)for(const b of[1,2,4])if(!(q&b)){const A=C(q),B=C(q|b),u=V[ix(...A)],v=V[ix(...B)];if(u<0!==v<0){const t=u/(u-v);for(let e=0;e<3;e++)s[e]+=A[e]+(B[e]-A[e])*t;n++}}
  const p=s.map((q,e)=>lo[e]+q/n*H),e=H*.35,g=[f(p[0]+e,p[1],p[2])-f(p[0]-e,p[1],p[2]),f(p[0],p[1]+e,p[2])-f(p[0],p[1]-e,p[2]),f(p[0],p[1],p[2]+e)-f(p[0],p[1],p[2]-e)],l=Math.hypot(...g)||1;return U[a]=[...p,g[0]/l,g[1]/l,g[2]/l]};
 const o=[];for(let k=1;k<N[2]-1;k++)for(let j=1;j<N[1]-1;j++)for(let i=1;i<N[0]-1;i++){const u=V[ix(i,j,k)]<0;for(const[a,b]of[[[1,0,0],[[0,0],[1,0],[1,1],[0,1]]],[[0,1,0],[[0,0],[0,1],[1,1],[1,0]]],[[0,0,1],[[0,0],[1,0],[1,1],[0,1]]]]){if(u===V[ix(i+a[0],j+a[1],k+a[2])]<0)continue;const q=b.map(([s,t])=>a[0]?nokta(i,j-1+s,k-1+t):a[1]?nokta(i-1+s,j,k-1+t):nokta(i-1+s,j-1+t,k));if(!u)q.reverse();o.push(...q[0],...q[1],...q[2],...q[0],...q[2],...q[3])}}return o}
const cift=(...l)=>l.flatMap(p=>[p,p.length<5?[-p[0],...p.slice(1)]:[-p[0],p[1],p[2],p[3],-p[4],p[5],p[6],p[7]]]);
Object.assign(OR,{
 /* deve: karın arkaya doğru toplanır, göğüs derin, hörgüç yumuşak bir tepe */
 dvG:yont([[0,1.62,.42,[.42,.5,.62]],[0,1.7,-.45,[.4,.4,.66]],[0,2.06,-.12,[.27,.42,.56]],[0,2.36,-.14,[.15,.2,.26]],...cift([.2,1.52,-.68,[.2,.4,.34]],[.2,1.5,.6,[.18,.4,.26]]),[0,1.6,.7,.38,0,1.66,1.14,.26],[0,1.66,1.14,.26,0,1.84,1.41,.2],[0,1.84,1.41,.2,0,2.06,1.49,.17]],.26,.115),
 dvB:yont([[0,-.06,-.04,.19,0,.42,.07,.158],[0,.42,.07,.158,0,1.05,.03,.128],[0,1.17,.1,[.155,.165,.21]],[0,1.13,.2,.115,0,1.06,.5,.09],[0,1.09,.54,[.115,.085,.1]],[0,.99,.48,[.085,.06,.12]],...cift([.115,1.24,.17,[.05,.05,.075]],[.045,1.12,.6,[.04,.035,.04]])],.1,.06),
 dvK:yont([[0,0,0,.05,0,.15,-.02,.035]],.04,.03),
 /* at: yay gibi sırt, dolgun sağrı, kavisli boyun */
 atG:yont([[0,1.32,.3,[.31,.37,.5]],[0,1.34,-.3,[.31,.33,.55]],...cift([.13,1.36,-.62,[.2,.33,.34]],[.13,1.28,.52,[.17,.34,.27]]),[0,1.32,.55,.27,0,1.52,.82,.235]],.2,.1),
 atB:yont([[0,-.16,-.02,[.19,.3,.29]],[0,.0,-.02,.2,0,.5,-.02,.15],[0,.0,.1,.17,0,.5,.03,.13],[0,.5,-.01,.145,0,.9,.02,.115],[0,.95,.09,[.125,.15,.17]],[0,.86,.16,[.095,.13,.13]],[0,.98,.2,.105,0,1,.5,.075],[0,.99,.55,[.085,.095,.085]]],.1,.062),
 /* insan başı: yanak, burun, kulak, çene bir arada */
 bas:yont([[0,.0,-.01,.062,0,.14,0,.06],[0,.25,-.005,[.148,.172,.158]],[0,.15,.035,[.108,.095,.112]],...cift([.066,.185,.085,[.055,.05,.055]],[.152,.225,-.005,[.022,.045,.03]]),Object.assign([0,.222,.142,.012,0,.192,.162,.021],{k:.035})],.05,.029),
 /* sivri burunlu çizme */
 cizme:yont([[0,.02,-.01,.07,0,.2,-.02,.078],[0,-.03,.0,.068,0,-.045,.13,.06],[0,-.045,.13,.055,0,.0,.25,.022]],.05,.038),
 bacU:torna([[0,-1.1],[.3,-1.07],[.32,-1],[.33,-.9],[.31,-.76],[.36,-.55],[.54,-.3],[.72,-.05],[.7,.12],[.45,.25],[0,.3]],12,1),
 bacA:torna([[0,-1.06],[.33,-1.03],[.42,-.95],[.36,-.82],[.3,-.5],[.36,-.2],[.44,-.02],[.38,.08],[0,.14]],12,1),
 pati:torna([[0,-1],[.62,-1],[.74,-.93],[.66,-.8],[.42,-.62],[.32,-.35],[.38,-.05],[.3,.06],[0,.1]],12,1),
 toynak:torna([[0,-1],[.6,-1],[.56,-.86],[.44,-.68],[.3,-.4],[.36,-.05],[.3,.06],[0,.1]],12,1),
 /* kol: omuz gövdeye gömülür, yen bileğe doğru açılır */
 kolU:torna([[0,-1.08],[.3,-1.05],[.41,-.95],[.4,-.7],[.42,-.4],[.45,-.1],[.41,.08],[.27,.2],[0,.25]],12,1),
 kolA:torna([[0,-.97],[.36,-1],[.54,-1],[.52,-.9],[.45,-.6],[.4,-.25],[.4,-.02],[.3,.1],[0,.14]],12,1)});
/* ---------- hazır modeller: her poz karesi ayrı örgü, ilk kullanıldığında kurulur ---------- */
const MO={};{const co=(t,T)=>{const q=atob(t),b=new Uint8Array(q.length);for(let i=0;i<q.length;i++)b[i]=q.charCodeAt(i);return T?new T(b.buffer):b.buffer};
 for(const k in MDL){const q=MDL[k],m=MO[k]={an:q.an,k:q.k,b:q.b,n:q.n,f:co(q.kar,Int16Array),par:{}};for(const p in q.par){const[nv,ni,v,i]=q.par[p];m.par[p]={nv,ni,v:new DataView(co(v)),i:co(i,Uint16Array)}}delete MDL[k]}}
const mmat=(m,kr,ad)=>{const o=(kr*m.n+m.k[ad])*12,r=new Array(12);for(let i=0;i<12;i++)r[i]=m.f[o+i]/8192;return r};
const mcar=(m,q)=>{const r=nd(m,q[9],q[10],q[11]),o=new Array(12);for(let i=0;i<3;i++)for(let j=0;j<3;j++)o[i*3+j]=m[j]*q[i*3]+m[3+j]*q[i*3+1]+m[6+j]*q[i*3+2];o[9]=r[9];o[10]=r[10];o[11]=r[11];return o};
/* ortak bina takımı: ilk kullanıldığında açılır. m: yer, c: boyanacak sıva rengi */
function takYuk(k,ad){const[nv,ni,s]=TAKM[ad],b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<u.length;i++)u[i]=b.charCodeAt(i);const p=new Int16Array(u.buffer,0,nv*3),ix=u.slice(nv*6,nv*6+ni*2),q=new Int8Array(u.buffer,nv*6+ni*2,nv*3),c=nv*9+ni*2,A=new ArrayBuffer(nv*28),F=new Float32Array(A),U=new Uint8Array(A);for(let i=0;i<nv;i++){for(let j=0;j<3;j++){F[i*7+j]=p[i*3+j]/6800;F[i*7+3+j]=q[i*3+j]/127;U[i*28+24+j]=u[c+i*3+j]}U[i*28+27]=u[c+nv*3+i]}
 gl.bindVertexArray(null);const v=vb[k]=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,v);gl.bufferData(gl.ARRAY_BUFFER,A,gl.STATIC_DRAW);sira(k,new Uint16Array(ix.buffer));v.n=ni}
const tak=(ad,m,c=0xffffff,sx=1,sy=1,sz=1)=>{if(KLT<2&&TAKM[ad+'_'])ad+='_';const k='tk_'+ad;if(!vb[k])takYuk(k,ad);ek(k,m,sx*4,sy*4,sz*4,c,59)};
/* baş örgüleri poza bağlı değil: baş kemiğine göre durur */
function mdol(k,m,pr,kr){const P=m.par[pr],n=P.ni,A=new ArrayBuffer(P.nv*28),F=new Float32Array(A),U=new Uint8Array(A),V=P.v,X=new Float32Array(P.nv*6),M=new Float32Array(m.n*12);if(kr<0)for(let j=0;j<m.n;j++)for(let i=0;i<4;i++){if(i<3)M[j*12+i*4]=1}else for(let i=0;i<M.length;i++)M[i]=m.f[kr*m.n*12+i]/8192;
 for(let i=0;i<P.nv;i++){const o=i*19,x=V.getInt16(o,1)/8192,y=V.getInt16(o+2,1)/8192,z=V.getInt16(o+4,1)/8192,a=V.getInt8(o+6)/127,b=V.getInt8(o+7)/127,c=V.getInt8(o+8)/127;for(let q=0;q<3;q++){const w=V.getUint8(o+16+q)/255;if(!w)continue;const h=V.getUint8(o+13+q)*12;for(let j=0;j<3;j++){X[i*6+j]+=w*(M[h+j]*x+M[h+3+j]*y+M[h+6+j]*z+M[h+9+j]);X[i*6+3+j]+=w*(M[h+j]*a+M[h+3+j]*b+M[h+6+j]*c)}}}
 for(let v=0;v<P.nv;v++){const i=v;for(let j=0;j<6;j++)F[i*7+j]=X[v*6+j];for(let j=0;j<4;j++)U[i*28+24+j]=V.getUint8(v*19+9+j)}
 gl.bindVertexArray(null);gl.bindBuffer(gl.ARRAY_BUFFER,vb[k]);gl.bufferData(gl.ARRAY_BUFFER,A,gl.STATIC_DRAW);vb[k].n=n;gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,P.ib??=(sira(k,P.i),vb[k].ib));vb[k].ib=P.ib}
/* aynı köşeyi bir kere hesaplat: köşe listesi + sıra listesi */
const sira=(k,ix)=>{gl.bindVertexArray(null);const b=vb[k].ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,b);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,ix,gl.STATIC_DRAW)};
function sadele(a){const m=new Map(),v=[],x=new Uint16Array(a.length/6);for(let i=0;i<x.length;i++){let s='';for(let j=0;j<6;j++)s+=Math.round(a[i*6+j]*1e5)+',';let q=m.get(s);if(q===undefined){q=v.length/6;m.set(s,q);for(let j=0;j<6;j++)v.push(a[i*6+j])}x[i]=q}return[new Float32Array(v),x]}
function yerAg(){const X=79,Z=103,v=new Float32Array(X*Z*6),x=new Uint16Array(78*102*6);let o=0;for(let i=0;i<X;i++)for(let j=0;j<Z;j++){v[o++]=(i-39)*2.4;v[o++]=0;v[o++]=(j-22)*2.4;v[o++]=0;v[o++]=1;v[o++]=0}o=0;for(let i=0;i<78;i++)for(let j=0;j<102;j++)for(const[a,b]of[[0,0],[0,1],[1,1],[0,0],[1,1],[1,0]])x[o++]=(i+a)*Z+j+b;return[v,x]}
const mek=(k,m,pr,kr,...a)=>{if(!vb[k]){vb[k]=gl.createBuffer();mdol(k,m,pr,kr)}ek(k,...a)};
const bagV=(l,k,hz)=>{const ad=hz?28:24;gl.bindVertexArray(l.vao);if(vb[k].ib)gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,vb[k].ib);gl.bindBuffer(gl.ARRAY_BUFFER,vb[k]);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,ad,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,3,gl.FLOAT,false,ad,12);if(hz){gl.enableVertexAttribArray(7);gl.vertexAttribPointer(7,4,gl.UNSIGNED_BYTE,true,28,24)}
 gl.bindBuffer(gl.ARRAY_BUFFER,l.buf);for(let i=0;i<5;i++){gl.enableVertexAttribArray(2+i);gl.vertexAttribPointer(2+i,4,gl.FLOAT,false,80,i*16);gl.vertexAttribDivisor(2+i,1)}gl.bindVertexArray(null)};
let SADE=0;/* uzaktaki evlerde yumuşak kenar yok */const hzL=k=>{const l=hed[k]={a:new Float32Array(40),n:0,buf:gl.createBuffer(),vao:gl.createVertexArray(),hz:1};bagV(l,k,1);return l};
const mkar=(m,ad,f)=>{const[a,n]=m.an[ad];return a+((Math.floor(f*n)%n)+n)%n};
function liste(){const l={};for(const k in OR)l[k]={a:new Float32Array(20*64),n:0,buf:gl.createBuffer(),vao:gl.createVertexArray()};return l}
const vb={},st=liste(),dy=liste(),s1=liste(),s2=liste(),s3=liste();
for(const k in OR){vb[k]=gl.createBuffer();const cm=k.startsWith('cm'),[v,x]=cm?[new Float32Array(OR[k]),0]:k==='yer'?yerAg():sadele(OR[k]);if(x)sira(k,x);gl.bindBuffer(gl.ARRAY_BUFFER,vb[k]);gl.bufferData(gl.ARRAY_BUFFER,v,gl.STATIC_DRAW);vb[k].n=x?x.length:v.length/6;for(const l of[st,dy,s1,s2,s3])bagV(l[k],k)}
gl.vertexAttrib4f(7,.5,.5,.5,0);let hed=dy,ANK=null,RAK=0,YD=null,rel=()=>0;/* ANK: parçanın taban yüksekliği, RAK: şehir yokuşlu mu, YD: taşınan parça */
const rk={},renk=c=>rk[c]||(rk[c]=[(c>>16)/255,(c>>8&255)/255,(c&255)/255]);
function ek(k,m,x,y,z,c,mt=0){if(c>0xffffff){/* üst bayt desen */const d=c>>24;c&=0xffffff;if(mt===12||mt>=17)mt+=60*d}if(mt===3&&k==='kutu'&&(y<=.07||z<=.07||x<=.07))mt=54;if(BG[0]!==1&&!SADE){if(k==='kutu'){if(x>.2&&y>.2&&z>.2&&mt!==2&&mt!==3&&mt!==10&&mt!==6&&x<20&&z<20)k='yum'}else if(k==='kure'&&mt===14){k='yapr';mt=74}else if(k==='sil'&&x<.36&&z<.36&&y>.1)k='silI'}if(SUS&&mt<59)[c,mt]=susle(c,mt);const l=hed[k]||hzL(k);if((l.n+1)*20>l.a.length){const y2=new Float32Array(l.a.length*2);y2.set(l.a);l.a=y2}
 const a=l.a,o=l.n++*20,r=renk(c);a[o]=m[0]*x;a[o+1]=m[1]*x;a[o+2]=m[2]*x;a[o+3]=0;a[o+4]=m[3]*y;a[o+5]=m[4]*y;a[o+6]=m[5]*y;a[o+7]=0;a[o+8]=m[6]*z;a[o+9]=m[7]*z;a[o+10]=m[8]*z;a[o+11]=0;a[o+12]=m[9];a[o+13]=RAK&&k!=='yer'?m[10]+(ANK===null?rel(m[9],m[11]):ANK):m[10];a[o+14]=m[11];a[o+15]=1;a[o+16]=r[0];a[o+17]=r[1];a[o+18]=r[2];a[o+19]=mt}
const I=[1,0,0,0,1,0,0,0,1,0,0,0];
/* m * T(x,y,z) * Ry * Rx * Rz */
function nd(m,x,y,z,rx=0,ry=0,rz=0,s=1){const a=cos(ry),b=sin(ry),c=cos(rx),d=sin(rx),e=cos(rz),f=sin(rz);
 const r=[(a*e+b*d*f)*s,c*f*s,(-b*e+a*d*f)*s,(-a*f+b*d*e)*s,c*e*s,(b*f+a*d*e)*s,b*c*s,-d*s,a*c*s],o=new Array(12);
 for(let i=0;i<3;i++){const p=r[i*3],q=r[i*3+1],w=r[i*3+2];for(let j=0;j<3;j++)o[i*3+j]=m[j]*p+m[3+j]*q+m[6+j]*w}
 for(let j=0;j<3;j++)o[9+j]=m[j]*x+m[3+j]*y+m[6+j]*z+m[9+j];return o}
const kt=(k,x,y,z,sx,sy,sz,c,mt,ry=0)=>ek(k,nd(I,x,y,z,0,ry),sx,sy,sz,c,mt);
/* ---------- parçacıklar ---------- */
const PR=[];const pb=gl.createBuffer(),pv=gl.createVertexArray();gl.bindVertexArray(pv);gl.bindBuffer(gl.ARRAY_BUFFER,pb);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,4,gl.FLOAT,false,32,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,4,gl.FLOAT,false,32,16);gl.bindVertexArray(null);
const rr=(a,b)=>a+Math.random()*(b-a);
function pt(x,y,z,vx,vy,vz,o,s,c,a,g=0,b=0,ek=0){if(YD){const T=YD,X=x,V=vx;x=T[0]*X+T[6]*z+T[9];z=T[2]*X+T[8]*z+T[11];vx=T[0]*V+T[6]*vz;vz=T[2]*V+T[8]*vz}if(RAK)y+=rel(x,z);if(PR.length<900)PR.push({x,y,z,vx,vy,vz,o,t:0,s,c:renk(c),a,g,b,ek})}
const tz=(x,y,z,n=1,s=1)=>{for(let i=0;i<n;i++)pt(x+rr(-.4,.4)*s,y+rr(0,.2),z+rr(-.4,.4)*s,rr(-.5,.5)*s,rr(.2,.8)*s,rr(-.5,.5)*s,rr(.8,1.7),.5*s,0xd9a878,.32,0,1.3*s)};
const alev=(x,y,z,s=1)=>{pt(x+rr(-.08,.08)*s,y,z+rr(-.08,.08)*s,rr(-.15,.15),rr(.9,1.7)*s,rr(-.15,.15),rr(.25,.5),.42*s,Math.random()<.5?0xff8a2a:0xffc45a,.8,0,-.6*s,1)};
const duman=(x,y,z,s=1,c=0x6e6258)=>pt(x+rr(-.2,.2)*s,y,z+rr(-.2,.2)*s,rr(.1,.5),rr(.7,1.3),rr(-.15,.15),rr(2,3.6),.6*s,c,.28,0,.9*s);
const kivil=(x,y,z,n=6)=>{ses('celik');for(let i=0;i<n;i++)pt(x,y,z,rr(-2,2),rr(.5,3),rr(-2,2),rr(.2,.5),.13,0xffd27a,1,7,0,1)};
/* ---------- canlılar ---------- */
const abs2=Math.abs;let BM=I,AGIZ=0;/* diş kontrolü: dudak kalkar */
const disler=(h2,y,z,g,c)=>{if(!BM.vit)return;BM.bas=h2;if(AGIZ<.05)return;const a=AGIZ;ek('kure',nd(h2,0,y-.05*a,z-.02),g*1.1,.09+.1*a,.16,0x7a2430,13);for(const u of[0,1])for(let i=0;i<5;i++)ek('kap',nd(h2,(i-2)*g*.2,y+(u?-.085*a:.02*a),z+.05-abs2(i-2)*.012),g*.19,u?.055:-.055,.035,i===3&&!u?0xd9c27a:0xf4ecd4);ek('kap',nd(h2,0,y+.05+.05*a,z+.02,1.2),g*1.25,.12,.09,c,15);ek('kap',nd(h2,0,y-.11-.09*a,z-.04,1.3),g*1.1,.14,.08,c,15)};
const TENL=[0xc98f68,0xb57a52,0xd9a27c,0x9c6644],koyu=(c,q=.72)=>(c&0x7f000000)+(Math.min(255,(c>>16&255)*q)<<16|Math.min(255,(c>>8&255)*q)<<8|Math.min(255,(c&255)*q));
/* o: k kaftan, k2 şalvar, ku kuşak, b başlık(m/s/t/k), bk, f yürüyüş fazı, w genlik, kol/kol2 omuz, dir/dir2 dirsek, don gövde dönüşü,
   bas baş eğimi, basy baş dönüşü, e alet, kal kalkan, yat, eg, kad kadın, sak sakal rengi (0 yok), konus ağız */
function sapka(b,y0,o,uz){
 if(o.kad){const c=o.bk||0xe8d9c0;ek('kure',nd(b,0,y0+.045,-.035),.37,.4,.36,c,12);ek('kap',nd(b,0,y0+.06,-.12,.18),.36,-.52,.16,c,12);if(!uz)ek('kap',nd(b,-.13,y0+.155,.1,0,0,-1.57),.05,.26,.05,o.ku||0xd9a53c,7)}
 else if(o.b==='s'){const c=o.bk||0xf0ece0;ek('kure',nd(b,0,y0+.13,-.01,-.12),.43,.2,.44,c,12);ek('kure',nd(b,.02,y0+.185,-.02,.1,0,.16),.38,.18,.38,koyu(c,.93),12);ek('kure',nd(b,0,y0+.25,-.02),.24,.17,.24,o.ku||0x8c1c30,12);if(!uz){ek('kure',nd(b,0,y0+.16,.2),.05,.07,.04,0xd9a53c,7);ek('kap',nd(b,.16,y0+.1,-.12,.2,0,-.1),.1,-.3,.05,c,12)}}
 else if(o.b==='t'){ek('kap',nd(b,0,y0+.06,-.01,-.14),.31,.34,.31,o.bk||0x5c1424,12);ek('kure',nd(b,0,y0+.115,0,-.1),.39,.13,.4,0x4a382c,15)}
 else{ek('kubbe',nd(b,0,y0+.07,0),.345,.33,.36,0xa9b4b8,7);ek('sil',nd(b,0,y0+.06,0),.36,.045,.375,0xc79a3e,7);ek('kap',nd(b,0,y0+.12,-.08,.12),.34,-.34,.2,0x7d888d,7)}
}
function elde(hi,g,o,uz){
 const e=hi[0],kd=hi[1],Z=KAM.Z;
 if(o.e==='miz'){const d=nd(e,0,0,0,-kd+(o.me||0));ek('sil',nd(d,0,-.85,0),.045,2.5,.045,0x6b4527,5);ek('siv',nd(d,0,1.62,0),.12,.36,.05,0xd5dde0,7);if(!uz)ek('kap',nd(d,0,1.5,0,.3+sin(Z*4)*.2),.1,-.3,.04,0xb8143a,12)}
 else if(o.e==='kil'){const d=nd(e,0,0,0,1.5);ek('kap',nd(d,0,-.1,0),.05,.16,.05,0x3a2418);ek('kap',nd(d,0,.05,-.13,1.57),.05,.26,.07,0xc79a3e,7);ek('kutu',nd(d,0,.06,0),.02,.55,.065,0xe6edf0,7);ek('kutu',nd(d,0,.58,0,-.22),.02,.32,.075,0xe6edf0,7);ek('siv',nd(d,0,.88,-.068,-.42),.03,.18,.09,0xe6edf0,7)}
 else if(o.e==='cek'){const d=nd(e,0,0,0,1.45);ek('sil',nd(d,0,-.08,0),.045,.55,.045,0x6b4527,5);ek('kutu',nd(d,0,.42,0),.13,.14,.3,0x59626a,7)}
 else if(o.e==='mes'){const d=nd(e,0,0,0,-kd);ek('sil',d,.06,.75,.06,0x5a3a20,5);const q=nd(d,0,.8,0);ek('kure',q,.16,.24,.16,0xffa53a,6);if(Math.random()<.5&&BM===I)alev(q[9],q[10],q[11],.7)}
 else if(o.e==='yay'){const d=nd(e,0,.02,.06,-kd);for(const q of[-1,1])ek('kap',nd(d,0,0,0,q*.42),.045,.64*q,.05,0x7a4a24);ek('kutu',nd(d,0,-.56,-.25),.01,1.12,.01,0xeeeeee)}
 else if(o.e==='cuval'){ek('kap',nd(g,.12,.42,-.2,0,0,1.35),.46,.8,.42,0xc9ab7c,12)}
 else if(o.e==='tef'){ek('sil',nd(e,0,0,.08,1.5),.4,.06,.4,0xe8d3a6)}
 if(o.e==='fen'){const d=nd(e,0,-.04,.02,-kd);ek('sil',nd(d,0,-.12,0),.02,.14,.02,0x3a2418);fenerC(nd(d,0,-.12,0),.95)}
 if(o.kal){const d=nd(hi[2],-.07,-.2,.06,1.35,.35);ek('sil',d,.6,.05,.6,o.kr||0x0e7f86,12);ek('sil',nd(d,0,-.012,0),.64,.045,.64,0xb08a3e,7);ek('kure',nd(d,0,.05,0),.2,.14,.2,0xd2a44a,7)}
}
function insan(x,y,z,ry,o){if(YENI)return insan2(x,y,z,ry,o);const f=o.f||0,w=o.w??0,s=o.s||1.12,ya=o.yat||0,Z=KAM.Z,no=(x*3.1+z*1.7),ne=(1-w)*sin(Z*1.7+no),uz=Math.hypot(x-KAM.E[0],z-KAM.E[2])>20&&BM===I||BM!==I&&BG[0]===1,ten=TENL[o.ten??(Math.abs(o.k||0)%4)];
 const m=nd(BM,x,y+(Math.abs(cos(f))*.055-.03)*w+Math.abs(ya)*.16,z,-ya*1.45,ry,sin(f)*w*.035,s);
 if(!o.binek)for(const q of[-1,1]){const ph=q>0?f:f+PI,t=nd(m,q*.115,.86,0,o.otur?-1.42:sin(ph)*w*.62-w*.06,0,q*(o.otur?.13:.03)),d=o.otur?1.38:Math.max(0,-cos(ph))*w*1.05+w*.12+(ya?Math.abs(ya)*(q>0?.5:.15):0);ek('kap',t,.235,-.5,.25,o.k2||0x4a3a30,12);const c=nd(t,0,-.42,0,d);ek('kap',c,uz?.17:.155,uz?-.44:-.34,uz?.18:.16,uz?0x3a2418:o.k2||0x4a3a30,uz?0:12);if(uz)ek('kap',nd(c,0,-.4,-.07,1.45-sin(ph)*w*.25),.14,.31,.13,0x3a2418);else ek('cizme',nd(c,0,-.35,0,-sin(ph)*w*.25),1.12,1.12,1.08,0x3a2418,13)}
 const g=nd(m,0,.86,0,(o.eg||0)+w*.07+ne*.008,(o.don||0)-sin(f)*w*.16,0);
 ek('etek',nd(m,0,o.binek||o.otur?.6:.4,0,(o.eg||0)*.3-w*.05,-sin(f)*w*.1,sin(f)*w*.05),.74+w*.05,o.binek||o.otur?.38:.58,.6+w*.16,o.k,12);ek('gov',g,.54,.65+ne*.006,.4+ne*.007,o.k,12);
 ek('sil',nd(g,0,.03,0),.53,.115,.4,o.ku||0x8c1c30,12);if(!uz){ek('kap',nd(g,.12,.09,.18,.25,0,.12),.085,-.36,.05,o.ku||0x8c1c30,12);ek('kap',nd(g,0,.13,.192,-.07),.09,.46,.05,o.ku||0x8c1c30,12);ek('sil',nd(g,0,.575,.012,.1),.27,.07,.25,o.ku||0x8c1c30,12)}
 if(o.zirh){ek('gov',nd(g,0,.17,0),.61,.46,.44,0x98a4aa,7);if(!uz)for(const q of[-1,1])ek('kure',nd(g,q*.29,.52,0),.25,.2,.27,0x98a4aa,7)}
 const b=nd(g,0,.6,.01,(o.bas||0)-w*.05+ne*.02,(o.basy??(1-w)*sin(Z*.55+no*2)*.22)+sin(f)*w*.1,0,1.16);const y0=.235;if(uz){ek('kap',b,.14,.16,.14,ten,13);ek('kure',nd(b,0,y0,.01),.295,.36,.315,ten,13);ek('kure',nd(b,0,y0-.09,.045),.225,.2,.23,ten,13)}else ek('bas',b,1,1,1,ten,13);
 if(!uz){const gz=o.uyu||(Z*.31+no)%1>.965?.012:.05;for(const q of[-1,1]){ek('kure',nd(b,q*.062,y0+.025,.143),.056,gz,.035,0xf6f1e8);ek('kure',nd(b,q*.06,y0+.024,.158),.03,gz*.72,.02,0x20140e);ek('kap',nd(b,q*.095,y0+.066+(o.kas||0)*.02,.142,0,0,q*1.45+(o.kas||0)*q*.25),.022,.07*1,.02,o.sak||0x2e2018);}
  if(!o.konus&&(o.kad||o.sak===0))ek('kap',nd(b,-.032,y0-.088,.143,0,0,-1.57),.016,.064,.02,0x8a3a30,13);if(o.konus)ek('kure',nd(b,0,y0-.1,.145),.07,.012+.035*Math.abs(sin(Z*9+sin(Z*5)*2)),.03,0x4a1812)}
 if(!o.kad&&o.sak!==0){const c=o.sak||0x2e2018;ek('kure',nd(b,0,y0-.13,.07,.2),.235,.2+(o.uzs||0),.19,c,15);if(!uz)for(const q of[-1,1])ek('kap',nd(b,q*.005,y0-.068,.168,0,0,-q*1.75),.036,.1,.032,c,15)}
 if(o.ort)ek('kure',nd(b,0,y0-.09,.035,.1),.33,.25,.345,o.ort,12);
 sapka(b,y0,o,uz);
 let hi;for(const q of[1,-1]){const ko=q>0?(o.kol??sin(f+PI)*w*.6+ne*.03):(o.kol2??sin(f)*w*.6-ne*.03),di=q>0?(o.dir??(-.22-w*.5)):(o.dir2??(-.22-w*.5)),a=nd(g,q*.232,.525,0,ko,0,q*(q>0?o.ac||.17:o.ac2||.17));ek('kolU',a,.2,.29,.21,o.k,12);const c=nd(a,0,-.29,0,di);ek('kolA',c,.19,.3,.2,o.k,12);if(!uz)ek('sil',nd(c,0,-.29,0),.215,.045,.225,o.ku||0x8c1c30,12);const e=nd(c,0,-.33,.01);ek('kure',e,.105,.14,.115,ten,13);if(!uz)ek('kap',nd(e,-q*.045,.01,.045,-.5),.036,-.09,.036,ten,13);if(q>0)hi=[e,ko+di];else hi.push(c,e)}
 elde(hi,g,o,uz);
 m.el=[hi[0],hi[3]];return m}
/* dört ayaklılar: iki eklemli bacak; w>.8 dörtnal, altı tırıs */
function bacak(m,f,w,L,R,y,c,k,ay,yan){const dg=ys(.7,1,w);for(let i=0;i<4;i++){const q=i&1?1:-1,on=i<2,tr=yan?(q>0?0:PI):(i===0||i===3?0:PI),ga=(on?0:PI*.95)+(q>0?.5:0),ph=f+lp(tr,ga,dg),A=w*lp(.55,.85,dg),l=nd(m,q*R,y,on?L:-L,sin(ph)*A+(on?-.05:.08)),kn=Math.max(0,-cos(ph))*A*1.25*(on?1:-1)+(on?.02:-.3);ek('bacU',l,k*1.9,y*.45,k*(on?2:2.5),c,17);const d=nd(l,0,-y*.45,0,kn);ek('bacA',d,k*1.3,y*.32,k*1.4,c,17);const e=nd(d,0,-y*.32,0,-kn*.55+(on?0:.22));ek(yan?'pati':'toynak',nd(e,0,0,yan?.02:0),k*(yan?1.12:1.25),y*.3,k*(yan?1.35:1.4),yan?koyu(c,.9):ay,17)}}
function deve(x,y,z,ry,f,w,yk,s=1,cok=0){if(YENI)return deve2(x,y,z,ry,f,w,yk,s,cok);const c=0xbd8d5a,c2=0xa67848,c3=0x7d5532,Z=KAM.Z,no=x+z*2,m=nd(BM,x,y+Math.abs(sin(f))*w*.09-cok*1.02*s,z,sin(f*2)*w*.015,ry,sin(f)*w*.055,s),ne=sin(Z*1.2+no)*.012;
 if(cok>.5)for(const q of[-1,1])for(const p of[-1,1]){ek('kap',nd(m,q*.33,1.16,p*.55-.42,1.57),.27,.95,.3,c2,15);ek('kap',nd(m,q*.36,1.05,p*.55-.35,1.57),.16,.85,.18,c2,15)}else bacak(m,f,w*.72,.6,.24,1.42,c2,.17,0x5a3c28,1);
 ek('dvG',nd(m,0,-ne*2,0),1+ne,1+ne,1,c,17);ek('kure',nd(m,0,2.46,-.14),.24,.2,.36,c2,17);
 const b=nd(m,0,1.78,1.46,.1+sin(f)*w*.1+(1-w)*sin(Z*.5+no)*.05,(1-w)*sin(Z*.37+no)*.25);ek('dvB',b,1,1,1,c,17);
 const h2=nd(b,0,1.1,.06,.12);ek('kure',nd(h2,0,.2,-.03,.3),.22,.14,.24,c2,17);disler(h2,-.12,.53,.17,c2);for(const q of[-1,1]){ek('dvK',nd(h2,q*.12,.13,-.06,-.35+sin(Z*1.9+no+q)*.1,0,-q*.75),1.1,1,1.1,c2,17);const kp=(Z*.29+no)%1>.96?.02:.085;ek('kure',nd(h2,q*.142,.075,.13),.055,kp,.085,0x1a100a,16);ek('kap',nd(h2,q*.138,.118,.07,1.45,0,0),.05,.13,.035,c2,17)}
 ek('sil',nd(h2,0,.0,.27,1.42),.262,.035,.25,0xb8143a,12);for(let i=0;i<3;i++)ek('kap',nd(m,0,1.66-i*.2,-1.08-i*.06,.25+sin(Z*2+no+i*.6)*.2),.07,-.26,.07,i>1?c3:c2,15);
 deveyuk(m,b,f,w,yk)}
function deveyuk(m,b,f,w,yk){
 if(Array.isArray(yk)&&!yk.cip){const o=yk.o??0xb8143a;ek('kap',nd(m,0,1.98,-.75,1.57),.98,1.3,.6,o,12);for(const q of[-1,1]){ek('kutu',nd(m,q*.455,1.2,-.08,0,0,q*.05),.05,.85,1.12,o,12);ek('kutu',nd(m,q*.475,1.16,-.08,0,0,q*.05),.05,.09,1.16,0xe7c24f,12);for(let i=0;i<5;i++)ek('kap',nd(m,q*.48,1.17,-.56+i*.24,sin(f+i)*w*.2),.045,-.17,.045,0xe7c24f,12)}if(yk.can)ek('kon',nd(b,0,.36,.24),.16,.2,.16,0xe7b53a,7);
  yk.forEach((c4,i)=>{const q=i&1?1:-1;if(i<2){const n=nd(m,q*.72,1.2,-.08,0,0,q*.07+sin(f)*w*.03);ek('kap',nd(n,0,.02,0),.56,.82,.98,c4,12);for(const g of[-.22,.2])ek('kap',nd(n,0,-.01,g),.585,.86,.07,0x5a3a20)}else{const n=nd(m,q*.33,2.42,-.68,1.57);ek('kap',n,.54,1.2,.54,c4,12);for(const g of[.3,.82])ek('sil',nd(n,0,g,0),.56,.06,.56,0x5a3a20)}})}}
function at(x,y,z,ry,f,w,c=0x4a2a1c,tv=0){if(YENI)return at2(x,y,z,ry,f,w,c,tv);const Z=KAM.Z,no=x*2+z,dg=ys(.7,1,w),m=nd(BM,x,y+Math.abs(sin(f+.4))*w*.17,z,sin(f+.6)*w*.09*dg,ry,sin(f)*w*.02,1.05),y2=0x17100c,ne=(1-w)*sin(Z*1.4+no)*.01;bacak(m,f,w,.52,.17,1.12,c,.135,0x1b130f);
 ek('atG',nd(m,0,-ne*2,0),1+ne,1+ne,1,c,17);
 const ns=sin(f+1)*w*.13+(1-w)*sin(Z*.6+no)*.04,b=nd(m,0,1.4,.66,.62+ns+w*.22,(1-w)*sin(Z*.4+no)*.2);ek('atB',b,1,1,1,c,17);
 const h2=nd(b,0,.93,.04,.95-w*.18);ek('kure',nd(b,0,.99,.57),.165,.17,.13,koyu(c,.62),17);for(const q of[-1,1])ek('kure',nd(b,q*.045,1.02,.625),.028,.035,.025,0x140c08);if(BM.vit)disler(nd(h2,0,.5,.24,-.95),-.02,.06,.13,koyu(c,.6));for(const q of[-1,1]){ek('siv',nd(h2,q*.075,-.08,-.1,-1.1+sin(Z*2.3+no)*.12,0,-q*.25),.075,.2,.06,c,15);ek('kure',nd(b,q*.108,1.02,.16),.045,(Z*.27+no)%1>.965?.015:.07,.07,0x120a06,16)}
 for(let i=0;i<6;i++)ek('kap',nd(b,0,.08+i*.165,-.17+i*.014,-.28+sin(f*1.0-i*.5)*w*.35+sin(Z*2+i)*.05),.09,-.36,.2,y2,17);ek('kap',nd(b,0,1.1,.03,1.95),.1,.26,.07,y2,17);
 let t=nd(m,0,1.52,-.92,.75+w*.55+sin(f)*w*.15);for(let i=0;i<4;i++){ek('kap',t,.15-i*.018,-.3,.15-i*.018,y2,15);t=nd(t,0,-.23,0,-.22+sin(Z*2.2+no-i*.7)*.12+sin(f-i*.6)*w*.2)}
 ek('kap',nd(m,0,1.42,-.42,1.57),.66,.92,.52,0x8c1c30,12);for(const q of[-1,1]){ek('kutu',nd(m,q*.305,1.03,-.0,0,0,q*.05),.035,.52,.72,0x8c1c30,12);ek('kutu',nd(m,q*.318,1,-.0,0,0,q*.05),.035,.07,.76,0xd9a53c,12)}ek('kap',nd(m,0,1.62,-.26,1.57),.4,.52,.16,0x4a2a18);ek('kure',nd(m,0,1.72,.2),.13,.18,.12,0xd9a53c,7);
 return m}
/* binici: at sırtında oturur, bacaklar eyerin iki yanında */
function atli(x,y,z,ry,f,w,o,c,tv=0){if(c==='deve'){deve(x,y,z,ry,f,w,null,1,0);const s2=sin(f);insan(x-sin(ry)*.1,y+1.72+Math.abs(s2)*w*.05,z-cos(ry)*.1,ry,{...o,binek:1,f:0,w:0,s:1.04});return}at(x,y,z,ry,f,w,c,tv);const yy=Math.abs(sin(f+.4))*w*.17,sc=1.04,m=nd(BM,x,y+yy+.87+sin(f*2)*w*.02,z,0,ry,0,sc);if(!YENI)for(const q of[-1,1]){const t=nd(m,q*.15,.72,.0,-1.0,0,q*.42);ek('kap',t,.22,-.46,.24,o.k2||0x4a3a30,12);const d=nd(t,0,-.4,0,1.25,0,-q*.35);ek('kap',d,.165,-.44,.18,0x3a2418);ek('kap',nd(d,0,-.42,-.05,1.3),.13,.28,.12,0x3a2418)}
 insan(x,y+yy+.87,z,ry,{...o,s:sc,w:0,binek:1,eg:(o.eg||0)+w*.22+sin(f)*w*.05,ac2:o.kal?.3:.2,kol2:o.kol2??-.75,dir2:-.7})}
const ASK={k:0x0e7f86,k2:0x3d3a3a,ku:0xb8143a,zirh:1},DUS={k:0x35222c,k2:0x241a1e,ku:0x7c1a28,b:'t',kr:0x5c1424},KOY=[[0xc46a2c,0xf0ece0],[0x7a3b69,0xd9c48a],[0x4f7a45,0xf0ece0],[0x2f5d8c,0xe7d7b0],[0xa63a2e,0xf4f0e4]];
const koylu=(x,y,z,ry,i,o)=>{const q=KOY[i%5];return insan(x,y,z,ry,{k:q[0],bk:[0xf4ecd8,0xe0a93b,0xf0d2a4,0x3aa39d,0xf4ecd8,0xd9805a,0xa3b56c,0xdf9fae][(i*3+(i/5|0))%8],b:i%3===1?'t':'s',k2:0xb9a27c,ku:[0x8c1c30,0xd9a53c,0x0e6a72][i%3],sak:[0x2e2018,0x8a8078,0x5a3820,0x1c1410][i%4],kad:i%5===3,...o})};
function yukle(l,m){for(const k in l){const q=l[k];if(!q.n)continue;gl.bindBuffer(gl.ARRAY_BUFFER,q.buf);gl.bufferData(gl.ARRAY_BUFFER,q.a.subarray(0,q.n*20),m);q.o=null;q.am=q.ag=-1}}
/* durağan eşya: ekrana girmeyeni ve uzaktaki ufağı çizme, gölgeye yalnız yakındakini sok. Süzülenler ayrı küçük listede; kamera biraz oynamadan yeniden süzülmez */
let AYV=0,AYG=0,AYB=new Float32Array(20*2048);const AYE={e:[1e9,0,0],f:[0,0,0],t:0,k:[1e9,0]};
const suzL=(q,k,a)=>q[a]||(q[a]={buf:gl.createBuffer(),vao:gl.createVertexArray(),n:0},bagV(q[a],k,q.hz),q[a]);
function ayik(E,B,th,tv,kc,s){const Y=AYE,sh=mod==='sehir'&&RAK;if(Math.hypot(E[0]-Y.e[0],E[1]-Y.e[1],E[2]-Y.e[2])>1.2||dot(Y.f,B.f)<.9945||Math.abs(Y.t-th*9-tv)>.02){AYV++;Y.e=E.slice();Y.f=B.f;Y.t=th*9+tv}if(Math.hypot(kc[0]-Y.k[0],kc[2]-Y.k[1])>3){AYG++;Y.k=[kc[0],kc[2]]}
 const T=Math.tan(Math.atan(th)+.12),U=Math.tan(Math.atan(tv)+.12),t2=Math.hypot(1,T),u2=Math.hypot(1,U),R=s*1.45+3,ES=KLT<2?.0135:.0105,[ex,ey,ez]=E,F=B.f,X=B.r,W=B.u;
 for(const l of[st,...BOL])for(const k in l){const q=l[k],n=q.n;if(!n||q.am===AYV&&q.ag===AYG)continue;const a=q.a;if(!q.o){const o=q.o=new Float32Array(n);for(let i=0;i<n;i++){const j=i*20;o[i]=Math.max(Math.hypot(a[j],a[j+1],a[j+2]),Math.hypot(a[j+4],a[j+5],a[j+6]),Math.hypot(a[j+8],a[j+9],a[j+10]))}}
  if(AYB.length<n*20)AYB=new Float32Array(n*30|0);const o=q.o,D=AYB,eh=q.hz?2.2:.1;
  if(q.am!==AYV){q.am=AYV;let m=0;for(let i=0;i<n;i++){const j=i*20,x=a[j+12]-ex,y=a[j+13]-ey,z=a[j+14]-ez,w=o[i];if(sh&&w<Math.hypot(x,z)*ES)continue;const r=w*1.75+eh+1.4,f=x*F[0]+y*F[1]+z*F[2];if(f<-r)continue;const d=x*X[0]+y*X[1]+z*X[2];if((d<0?-d:d)>T*f+r*t2)continue;const g=x*W[0]+y*W[1]+z*W[2];if((g<0?-g:g)>U*f+r*u2)continue;for(let c=0,p=m*20;c<20;c++)D[p+c]=a[j+c];m++}const c=suzL(q,k,'c1');c.n=m;if(m){gl.bindBuffer(gl.ARRAY_BUFFER,c.buf);gl.bufferData(gl.ARRAY_BUFFER,D.subarray(0,m*20),gl.DYNAMIC_DRAW)}}
  if(sh&&q.ag!==AYG){q.ag=AYG;let m=0;for(let i=0;i<n;i++){const j=i*20,w=o[i],d=Math.hypot(a[j+12]-kc[0],a[j+14]-kc[2]);if(d>R+w||w<.12)continue;for(let c=0,p=m*20;c<20;c++)D[p+c]=a[j+c];m++}const c=suzL(q,k,'c0');c.n=m;if(m){gl.bindBuffer(gl.ARRAY_BUFFER,c.buf);gl.bufferData(gl.ARRAY_BUFFER,D.subarray(0,m*20),gl.DYNAMIC_DRAW)}}else if(!sh)q.ag=AYG}return sh}
/* hafif boyamanın hazır dokuları: gürültü (R: üç katlı, G: tek katlı) ve şehrin yol uzaklığı */
function gurT(){const N=256,u=new Uint8Array(N*N*2),h=(x,y,p)=>{x=((x%p)+p)%p;y=((y%p)+p)%p;const s=sin(x*127.1+y*311.7+p)*43758.5453;return s-Math.floor(s)},v=(x,y,p)=>{const i=Math.floor(x),j=Math.floor(y);let f=x-i,g=y-j;f=f*f*(3-2*f);g=g*g*(3-2*g);return lp(lp(h(i,j,p),h(i+1,j,p),f),lp(h(i,j+1,p),h(i+1,j+1,p),f),g)};
 for(let y=0,o=0;y<N;y++)for(let x=0;x<N;x++){const X=x/8,Y=y/8,a=v(X,Y,32);u[o++]=255*(a*.55+v(X*2+7,Y*2+7,64)*.28+v(X*4+3,Y*4+3,128)*.17);u[o++]=255*a}
 const t=gl.createTexture();gl.activeTexture(gl.TEXTURE7);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.RG8,N,N,0,gl.RG,gl.UNSIGNED_BYTE,u);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.activeTexture(gl.TEXTURE0);return t}
/* gerçek yüzey dokuları: 4x4 kağıt, 16 katmana ayrılır */
let DKA=null,DKB=null;function yuzDoku(){const kur=(yer,W)=>{const t=gl.createTexture();gl.activeTexture(yer);gl.bindTexture(gl.TEXTURE_2D_ARRAY,t);const n=1+Math.log2(W);gl.texStorage3D(gl.TEXTURE_2D_ARRAY,n,gl.RGBA8,W,W,16);const f=new Uint8Array(W*W*4);for(let i=0;i<f.length;i+=4){f[i]=f[i+1]=128;f[i+2]=215;f[i+3]=255}if(yer===gl.TEXTURE10)f.fill(0);for(let i=0;i<16;i++)gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,0,0,0,i,W,W,1,gl.RGBA,gl.UNSIGNED_BYTE,f);gl.generateMipmap(gl.TEXTURE_2D_ARRAY);gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MAG_FILTER,gl.LINEAR);const e=gl.getExtension('EXT_texture_filter_anisotropic');if(e)gl.texParameterf(gl.TEXTURE_2D_ARRAY,e.TEXTURE_MAX_ANISOTROPY_EXT,4);gl.activeTexture(gl.TEXTURE0);return t};
 DKA=kur(gl.TEXTURE9,512);DKB=kur(gl.TEXTURE10,256);const al=(src,yer,t,W)=>{const i=new Image;i.onload=()=>{const c=document.createElement('canvas');c.width=c.height=W;const x=c.getContext('2d',{willReadFrequently:true});gl.activeTexture(yer);gl.bindTexture(gl.TEXTURE_2D_ARRAY,t);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);for(let k=0;k<16;k++){x.drawImage(i,(k%4)*W,(k>>2)*W,W,W,0,0,W,W);gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,0,0,0,k,W,W,1,gl.RGBA,gl.UNSIGNED_BYTE,x.getImageData(0,0,W,W))}gl.generateMipmap(gl.TEXTURE_2D_ARRAY);gl.activeTexture(gl.TEXTURE0);DOKH++};i.src=src};al(DOKA,gl.TEXTURE9,DKA,512);al(DOKB,gl.TEXTURE10,DKB,256)}let DOKH=0;
let NTX=null,YTX=null,YTP=null,YTB=[0,0,1,1];
function yolT(p){if(YTP===p.yol)return;YTP=p.yol;const N=256,u=new Uint8Array(N*N),l=p.yol.slice(0,40);let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const q of l){a=Math.min(a,q[0],q[2]);c=Math.max(c,q[0],q[2]);b=Math.min(b,q[1],q[3]);d=Math.max(d,q[1],q[3])}a-=14;b-=14;c+=14;d+=14;YTB=[a,b,c-a,d-b];const L=l.map(q=>{const x=q[2]-q[0],z=q[3]-q[1];return[q[0],q[1],x,z,1/Math.max(x*x+z*z,.001),q[4]]});
 for(let j=0,o=0;j<N;j++)for(let i=0;i<N;i++){const x=a+(i+.5)/N*(c-a),z=b+(j+.5)/N*(d-b);let m=9;for(let k=0;k<L.length;k++){const q=L[k],X=x-q[0],Z=z-q[1];let t=(X*q[2]+Z*q[3])*q[4];t=t<0?0:t>1?1:t;const e=X-q[2]*t,f=Z-q[3]*t,w=Math.sqrt(e*e+f*f)-q[5];if(w<m)m=w}u[o++]=kl((m+4)/8)*255}
 gl.activeTexture(gl.TEXTURE8);YTX??=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,YTX);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,N,N,0,gl.RED,gl.UNSIGNED_BYTE,u);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);gl.activeTexture(gl.TEXTURE0)}
/* çizilmiş kumaşlar: 6 katman, dikis.js doldurur (malzeme 56) */
const KMN=768,KMK=6;let KMT=null;function kumYaz(i,c){gl.activeTexture(gl.TEXTURE13);if(!KMT){KMT=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D_ARRAY,KMT);gl.texStorage3D(gl.TEXTURE_2D_ARRAY,8,gl.RGBA8,KMN,KMN,KMK);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D_ARRAY,k,v);const e=gl.getExtension('EXT_texture_filter_anisotropic');if(e)gl.texParameterf(gl.TEXTURE_2D_ARRAY,e.TEXTURE_MAX_ANISOTROPY_EXT,4)}else gl.bindTexture(gl.TEXTURE_2D_ARRAY,KMT);
 gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,0,0,0,i,KMN,KMN,1,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D_ARRAY);gl.activeTexture(gl.TEXTURE0)}
/* düzey değişince: boyama, gölge boyu ve ekran hedefi yenilenir */
function kalKur(v){KLT=kl0(v);AOV=KLT>2?1:0;if(KLT<2!==anaH){gl.deleteProgram(ana.p);ana=anaKur();anaH=KLT<2}golBoy();FB.kir=1;AYV++}
/* ---------- ışık ---------- */
const AY=[ // p, yön, renk, üst, alt, zenit, ufuk, gece
 [0,[.5,.68,.54],[2.05,1.8,1.45],[.2,.31,.47],[.24,.16,.1],[.035,.17,.42],[.42,.47,.46],0],
 [.2,[.9,.28,.36],[3.3,1.45,.55],[.36,.34,.5],[.3,.19,.16],[.1,.14,.36],[1.05,.45,.2],0],
 [.34,[.95,.05,.3],[0,0,0],[.17,.18,.34],[.13,.1,.13],[.03,.05,.17],[.36,.17,.23],.5],
 [.5,[-.52,.62,.58],[.42,.55,.95],[.1,.14,.29],[.07,.07,.12],[.007,.014,.055],[.05,.07,.17],1],
 [.7,[-.8,.3,.5],[.1,.13,.25],[.14,.17,.32],[.1,.09,.13],[.02,.04,.14],[.28,.17,.25],.6],
 [.82,[-.9,.18,.4],[2.7,1.5,.85],[.32,.35,.5],[.28,.2,.18],[.08,.18,.4],[.95,.5,.36],0],
 [1,[.5,.68,.54],[2.05,1.8,1.45],[.2,.31,.47],[.24,.16,.1],[.035,.17,.42],[.42,.47,.46],0]];
function isik(p){let i=0;while(i<AY.length-2&&AY[i+1][0]<=p)i++;const a=AY[i],b=AY[i+1],t=kl((p-a[0])/(b[0]-a[0])),m=j=>a[j].map((v,k)=>lp(v,b[j][k],t));const d=m(1),l=Math.hypot(...d)||1;return{d:d.map(v=>v/l),c:m(2),u:m(3),a:m(4),z:m(5),g:m(6),n:lp(a[7],b[7],t)}}
/* ---------- matris ---------- */
const carp=(a,b)=>{const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++)o[i*4+j]=a[j]*b[i*4]+a[4+j]*b[i*4+1]+a[8+j]*b[i*4+2]+a[12+j]*b[i*4+3];return o};
const nrm=a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l)},crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
function bak(e,t){const f=nrm([t[0]-e[0],t[1]-e[1],t[2]-e[2]]),r=nrm(crs(f,[0,1,0])),u=crs(r,f);return{f,r,u,m:[r[0],u[0],-f[0],0,r[1],u[1],-f[1],0,r[2],u[2],-f[2],0,-dot(r,e),-dot(u,e),dot(f,e),1]}}
let SB=0,GSY=0,GLP=null;const sfb=gl.createFramebuffer(),stx=gl.createTexture();function golBoy(){const b=KLT<2?1024:1536;if(b===SB)return;SB=b;GLP=null;gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,stx);gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,SB,SB,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null)}golBoy();
for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL]])gl.texParameteri(gl.TEXTURE_2D,k,v);
gl.bindFramebuffer(gl.FRAMEBUFFER,sfb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,stx,0);gl.drawBuffers([gl.NONE]);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
const dq=gl.createVertexArray();gl.bindVertexArray(dq);{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(gok.p,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0)}gl.bindVertexArray(null);

/* ---------- çizim ---------- */
const KAM={E:[0,8,-14],T:[0,3,10],yz:.75,sis:0,sisr:null,gun:0,yer:[0,0],sar:0,Z:0},TR=[[.93,.71,.5],[.78,.62,.46]];
let PLt=[],VPs=null,oz=1,EKW=1,EKH=1;const pa=new Float32Array(900*8);
const pl=(x,y,z,g)=>{if(YD){const X=x;x=YD[0]*X+YD[6]*z+YD[9];z=YD[2]*X+YD[8]*z+YD[11]}if(RAK)y+=rel(x,z);if(PLt.length<8)PLt.push([x,y,z,g*(.85+.15*sin(KAM.Z*17+x)+.1*sin(KAM.Z*29))])};
function izdus(x,y,z){if(RAK)y+=rel(x,z);const m=VPs,w=m[3]*x+m[7]*y+m[11]*z+m[15];return[(.5+(m[0]*x+m[4]*y+m[8]*z+m[12])/w*.5)*EKW,(.5-(m[1]*x+m[5]*y+m[9]*z+m[13])/w*.5)*EKH,w>0]}
function parca(dt){for(let i=PR.length;i--;){const p=PR[i];p.t+=dt;if(p.t>p.o){PR[i]=PR[PR.length-1];PR.pop();continue}p.vy-=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.s=Math.max(.02,p.s+p.b*dt)}}
function resim(){
 const KU=KAM.kutu,W=KU||cv.clientWidth,Hh=KU||cv.clientHeight;if(!W||!Hh)return;const dp=KU?1:KAM.ici||KAM.net?Math.min(devicePixelRatio||1,2)*Math.max(.8,oz):Math.min(devicePixelRatio||1,KLT>1?1.5:KLT?1.35:1.1)*oz,w=Math.round(W*dp),hh=Math.round(Hh*dp);if(!KU){EKW=W;EKH=Hh}if(cv.width!==w||cv.height!==hh){cv.width=w;cv.height=hh}
 const L=isik(KAM.gun),Z=KAM.Z;
 const [ox,oy]=KAM.yer;dy.yer.n=0;hed=dy;{const q=KAM.yo||1,k=2.4*q;const yn=KAM.ykn||1;for(let i=0;i<yn;i++)ek('yer',nd(I,Math.round(ox/k)*k+(i-(yn-1)/2)*78*k,0,Math.round((oy+(KAM.ya||0))/k)*k),q,1,-q,0xffffff,2);if(BG[0]===1)ek('kutu',nd(I,ox,-.62,oy-60),900,.4,700,0x2b7f9c,10)};yukle(dy,gl.DYNAMIC_DRAW);
 const as=w/hh;let tv=KAM.yz,th=tv*as;if(th>.95){th=.95;tv=th/as}
 const q0=KAM.sar,t=KAM.T.map((v,i)=>v+sin(Z*(47+i*5))*q0*.25),E=KAM.E.slice();E[1]=Math.max(E[1],yk(E[0],E[2])+(KAM.alcak?.3:1.3));
 const B=bak(E,t),n=.25,f=BG[0]===1?Math.max(320,(KAM.Dd||0)*2.4):320,pr=[1/th,0,0,0,0,1/tv,0,0,0,0,(f+n)/(n-f),-1,0,0,2*f*n/(n-f),0],VP=VPs=carp(pr,B.m);KAM.B=B;KAM.th=th;KAM.tv=tv;KAM.Ek=E;
 const s=KAM.gs||34,kc=[Math.round(ox/2)*2,KAM.yy||0,Math.round((oy-(KAM.gz??8))/2)*2],l=kc.map((v,i)=>v+L.d[i]*70),lm=bak(l,kc).m,LP0=carp([1/s,0,0,0,0,1/s,0,0,0,0,-2/140,0,0,0,-1,1],lm);
 gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.disable(gl.CULL_FACE);gl.depthFunc(gl.LEQUAL);
 const suz=!KU&&!KAM.ici&&BG[0]!==1,gs2=suz&&ayik(E,B,th,tv,kc,s),cl=g=>{for(const q of KU?[dy]:[st,...BOL,dy])for(const k in q){let c=q[k];if(!c.n||k==='yer'&&(!g||KU||KAM.ici))continue;if(q!==dy)c=g?suz?c.c1:c:gs2?c.c0:c;if(!c.n)continue;gl.bindVertexArray(c.vao);const e=vb[k];if(e.ib)gl.drawElementsInstanced(gl.TRIANGLES,e.n,gl.UNSIGNED_SHORT,0,c.n);else gl.drawArraysInstanced(gl.TRIANGLES,0,e.n,c.n)}};
 /* gölge: telefonda iki karede bir tazelenir */
 if(KU||KLT>1||!GLP||GLP.s!==s||GLP.m!==durK||Math.hypot(GLP.k[0]-kc[0],GLP.k[2]-kc[2])>4||++GSY%2===0){GLP={s:KU?-1:s,k:kc,L:LP0,m:durK};gl.bindFramebuffer(gl.FRAMEBUFFER,sfb);gl.viewport(0,0,SB,SB);gl.clear(gl.DEPTH_BUFFER_BIT);gl.useProgram(der.p);gl.uniformMatrix4fv(der.u.LP,false,LP0);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.5,3);cl(0);gl.disable(gl.POLYGON_OFFSET_FILL)}const LP=GLP.L;
 fbKur(w,hh);gl.bindFramebuffer(gl.FRAMEBUFFER,FB.m);gl.viewport(0,0,w,hh);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 const u=ana.u;gl.useProgram(ana.p);gl.uniformMatrix4fv(u.VP,false,VP);gl.uniformMatrix4fv(u.LP,false,LP);gl.uniform3fv(u.E,E);gl.uniform3fv(u.SD,L.d);gl.uniform3fv(u.SC,L.c);gl.uniform3fv(u.AU,L.u);gl.uniform3fv(u.AD,L.a);gl.uniform4fv(u.BG,BG);{const p=RAK?PS:null;gl.uniform1i(u.PN,p?Math.min(40,p.yol.length):0);gl.uniform1f(u.KNH,p&&p.kanal?p.kanal.w:0);if(p&&p.kanal)gl.uniform4fv(u.KNL,new Float32Array(p.kanal.l.flat()));const A=new Float32Array(20),B3=new Float32Array(5);if(p){const c=new Float32Array(160),r2=new Float32Array(40);p.yol.slice(0,40).forEach((q,i)=>{c.set(q.slice(0,4),i*4);r2[i]=q[4]});gl.uniform4fv(u.PC,c);gl.uniform1fv(u.PR,r2);p.yuk.forEach((q,i)=>{A.set(q.slice(0,4),i*4);B3[i]=q[4]})}gl.uniform4fv(u.YA,A);gl.uniform1fv(u.YB,B3)}gl.uniform3fv(u.TA,TR[0]);gl.uniform3fv(u.TB,TR[1]);
 const fg=KAM.sisr?L.g.map((v,i)=>lp(v,KAM.sisr[i],KAM.sis)):L.g;gl.uniform3fv(u.FG,fg);gl.uniform1f(u.FD,lp(KAM.fd||.0068,.04,KAM.sis));gl.uniform1f(u.HS,0);gl.uniform1f(u.TMA,KU||KAM.ici?0:TEMAN);gl.uniform1f(u.ZM,Z);const q=new Float32Array(32);(anaH&&PLt.length>5?PLt.map(p=>[Math.hypot(p[0]-t[0],p[2]-t[2])-p[3],p]).sort((a,b)=>a[0]-b[0]).slice(0,5).map(p=>p[1]):PLt).forEach((p,i)=>q.set(p,i*4));gl.uniform4fv(u.PL,q);
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,stx);gl.uniform1i(u.SM,0);if(!DKA)yuzDoku();gl.uniform1i(u.DA,9);gl.uniform1i(u.DB,10);gl.uniform1i(u.KMS,13);gl.uniform1i(u.IZ,3);gl.uniform1i(u.UL,4);gl.uniform1i(u.BY,11);gl.uniform1i(u.SN,12);if(anaH){NTX??=gurT();gl.uniform1i(u.NT,7);if(RAK&&PS)yolT(PS);gl.uniform1i(u.YT,8);gl.uniform4fv(u.YTB,YTB)}cl(1);
 const g=gok.u,ng=L.n>.4;gl.useProgram(gok.p);gl.uniform3fv(g.F,B.f);gl.uniform3fv(g.R,B.r);gl.uniform3fv(g.U,B.u);gl.uniform2f(g.T,th,tv);gl.uniform3fv(g.Z,L.z.map((v,i)=>lp(v,fg[i],KAM.sis)));gl.uniform3fv(g.G,fg);gl.uniform3fv(g.SK,ng?nrm([.35,.34,-.87]):nrm([L.d[0]*.7,.08+L.d[1]*.42,-.8]));gl.uniform1f(g.NG,L.n);gl.uniform1f(g.TMA,TEMAN);gl.uniform1f(g.ZM,Z);gl.bindVertexArray(dq);gl.drawArrays(gl.TRIANGLES,0,3);
 if(PR.length){let i=0;const pk=kl((L.u[1]+L.c[1]*.3)*1.1,.12,1);for(const p of PR){const a=p.a*Math.min(1,(1-p.t/p.o)*1.6)*Math.min(1,p.t*8+.2),k=p.ek?1:pk;pa.set([p.x,p.y,p.z,p.s,p.c[0]*k,p.c[1]*k,p.c[2]*k,p.ek?-a:a],i++*8)}
  gl.useProgram(toz.p);gl.uniformMatrix4fv(toz.u.VP,false,VP);gl.uniform1f(toz.u.K,hh/tv/2);gl.bindVertexArray(pv);gl.bindBuffer(gl.ARRAY_BUFFER,pb);gl.bufferData(gl.ARRAY_BUFFER,pa.subarray(0,i*8),gl.DYNAMIC_DRAW);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.drawArrays(gl.POINTS,0,i);gl.depthMask(true)}
 sonIsle(w,hh,L.n)}

/* son işleme: MSAA hedef, parlama, renk ve kenar kararması */
const PV=`#version 300 es
in vec2 p;out vec2 u;void main(){u=p*.5+.5;gl_Position=vec4(p,0.,1.);}`,
 pbl=prog(PV,`#version 300 es
precision mediump float;in vec2 u;out vec4 O;uniform sampler2D T;uniform vec2 D;uniform float ES;void main(){vec3 c=vec3(0.);float w[5]=float[5](.227,.194,.121,.054,.016);for(int i=-4;i<=4;i++){vec3 q=texture(T,u+D*float(i)).rgb;if(ES>.5)q*=smoothstep(.72,1.,max(q.r,max(q.g,q.b)));c+=q*w[abs(i)];}O=vec4(c,1.);}`),
 pso=prog(PV,`#version 300 es
precision highp float;in vec2 u;out vec4 O;uniform sampler2D T,G,AO,DT;uniform float GC,TMA,AV;uniform vec2 DF;float zz(vec2 p){float d=texture(DT,p).r*2.-1.;return 2.*.25*320./(320.25-d*319.75);}float cc(float z){return clamp((abs(z-DF.x)-DF.x*.12)/z*DF.y,0.,1.);}void main(){vec3 c=texture(T,u).rgb;if(DF.x>0.){float z=zz(u),k=cc(z),R=.017;vec2 as=vec2(float(textureSize(T,0).y)/float(textureSize(T,0).x),1.)*R;vec3 s=c;float w=1.;for(int i=0;i<30;i++){float f=sqrt((float(i)+.5)/30.),a=float(i)*2.39996;vec2 q=u+vec2(cos(a),sin(a))*f*as;float tz=zz(q),tk=cc(tz);float g=smoothstep(f-.12,f+.12,tz>z?min(tk,k):tk);s+=texture(T,q).rgb*g;w+=g;}c=s/w;}vec3 g=texture(G,u).rgb;if(AV>.5){vec2 px=1./vec2(textureSize(AO,0));float a=0.;for(int i=0;i<16;i++)a+=texture(AO,u+(vec2(i%4,i/4)-1.5)*px).r;a/=16.;c*=mix(TMA>1.5?vec3(.62,.56,.66):vec3(.34,.27,.34),vec3(1.),a);}c=1.-(1.-c)*(1.-g*.62);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.16);c=mix(c,c*c*(3.-2.*c),.32);c*=mix(vec3(1.0,1.,.985),vec3(.93,.98,1.08),GC);if(TMA>1.5){c=pow(c,vec3(.9));float L=dot(c,vec3(.3,.59,.11));c=mix(vec3(L),c,1.02);c=mix(c,c*vec3(1.02,.99,1.0)+vec3(.05,.035,.045),1.-L);c=mix(c,vec3(1.,.96,.9),.05);}else if(TMA>.5){float L=dot(c,vec3(.3,.59,.11));c=mix(vec3(L),c,.84);c=mix(c,c*vec3(.96,.99,1.06)+vec3(.006,.009,.014),(1.-smoothstep(.0,.5,L))*.6);}else if(TMA<-.5){float L=dot(c,vec3(.3,.59,.11));c=mix(vec3(L),c,.62)*vec3(.97,1.,1.04);}vec2 q=u-.5;c*=1.-dot(q,q)*(TMA>.5?.26:.5);O=vec4(c,1.);}`);
const pao=prog(PV.replace('out vec2 u;','out vec2 u0;').replace('{u=p','{u0=p'),`#version 300 es
precision highp float;in vec2 u0;out vec4 O;uniform sampler2D D;uniform vec2 T,PX;
float z(vec2 p){float d=texture(D,p).r*2.-1.;return 2.*.25*320./(320.25-d*319.75);}
void main(){vec2 u=(floor(u0/PX+.25)+.5)*PX;float c=z(u);if(c>90.){O=vec4(1.);return;}vec3 P=vec3((u*2.-1.)*T*c,c);vec3 dx=vec3(((u+vec2(PX.x,0.))*2.-1.)*T,1.)*z(u+vec2(PX.x,0.))-P,ex=P-vec3(((u-vec2(PX.x,0.))*2.-1.)*T,1.)*z(u-vec2(PX.x,0.)),dy=vec3(((u+vec2(0.,PX.y))*2.-1.)*T,1.)*z(u+vec2(0.,PX.y))-P,ey=P-vec3(((u-vec2(0.,PX.y))*2.-1.)*T,1.)*z(u-vec2(0.,PX.y));if(abs(ex.z)<abs(dx.z))dx=ex;if(abs(ey.z)<abs(dy.z))dy=ey;vec3 n=normalize(cross(dy,dx));if(dot(n,P)>0.)n=-n;
 float a=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))*6.283,o=0.;for(int i=0;i<14;i++){float f=(float(i)+.5)/14.,g=a+float(i)*2.4,R=1.15*f;vec2 q=u+vec2(cos(g),sin(g))*R/(T*c)*.5;vec3 S=vec3((q*2.-1.)*T,1.)*z(q)-P;float l=length(S);o+=max(dot(S/max(l,.001),n)-.08,0.)*smoothstep(1.7,.5,l);}
 O=vec4(vec3(clamp(1.-o/14.*2.7,0.,1.)),1.);}`);
const FB={w:0,h:0};function fbKur(w,h2){if(FB.w===w&&FB.h===h2&&!FB.kir)return;FB.kir=0;if(FB.w){gl.deleteFramebuffer(FB.ao.f);gl.deleteTexture(FB.ao.t);gl.deleteTexture(FB.dt);gl.deleteFramebuffer(FB.m);gl.deleteRenderbuffer(FB.rc);gl.deleteRenderbuffer(FB.rd);for(const q of[FB.r,FB.a,FB.b]){gl.deleteFramebuffer(q.f);gl.deleteTexture(q.t)}}FB.w=w;FB.h=h2;const ms=Math.min([0,2,4,4][KLT],gl.getParameter(gl.MAX_SAMPLES));FB.m=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,FB.m);
 FB.rc=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,FB.rc);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,ms,gl.RGBA8,w,h2);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.RENDERBUFFER,FB.rc);FB.rd=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,FB.rd);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,ms,gl.DEPTH_COMPONENT24,w,h2);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,FB.rd);
 const t=(w,h2)=>{const t=gl.createTexture(),f=gl.createFramebuffer();gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h2,0,gl.RGBA,gl.UNSIGNED_BYTE,null);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return{t,f,w,h:h2}};FB.r=t(w,h2);const a=Math.max(1,w>>2),b=Math.max(1,h2>>2);FB.a=t(a,b);FB.b=t(a,b);FB.ao=t(Math.max(1,w>>1),Math.max(1,h2>>1));{const q=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,q);gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,w,h2,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.NEAREST],[gl.TEXTURE_MAG_FILTER,gl.NEAREST],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);gl.bindFramebuffer(gl.FRAMEBUFFER,FB.r.f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,q,0);FB.dt=q}}
const pq={};for(const[k,p]of[['bl',pbl],['so',pso],['ao',pao]]){pq[k]=gl.createVertexArray();gl.bindVertexArray(pq[k]);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(p.p,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0)}gl.bindVertexArray(null);
function sonIsle(w,h2,gc){gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);gl.bindFramebuffer(gl.READ_FRAMEBUFFER,FB.m);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,FB.r.f);gl.blitFramebuffer(0,0,w,h2,0,0,w,h2,gl.COLOR_BUFFER_BIT|(AOV||KAM.dof&&KLT>1?gl.DEPTH_BUFFER_BIT:0),gl.NEAREST);gl.invalidateFramebuffer(gl.READ_FRAMEBUFFER,[gl.COLOR_ATTACHMENT0,gl.DEPTH_ATTACHMENT]);
 if(AOV&&!KAM.kutu){gl.useProgram(pao.p);gl.bindVertexArray(pq.ao);gl.bindFramebuffer(gl.FRAMEBUFFER,FB.ao.f);gl.viewport(0,0,FB.ao.w,FB.ao.h);gl.activeTexture(gl.TEXTURE5);gl.bindTexture(gl.TEXTURE_2D,FB.dt);gl.uniform1i(pao.u.D,5);gl.uniform2f(pao.u.T,KAM.th,KAM.tv);gl.uniform2f(pao.u.PX,1/w,1/h2);gl.drawArrays(gl.TRIANGLES,0,3)}
 gl.useProgram(pbl.p);gl.bindVertexArray(pq.bl);gl.activeTexture(gl.TEXTURE1);gl.uniform1i(pbl.u.T,1);const g=(k,d,x,y,e)=>{gl.bindFramebuffer(gl.FRAMEBUFFER,d.f);gl.viewport(0,0,d.w,d.h);gl.bindTexture(gl.TEXTURE_2D,k.t);gl.uniform2f(pbl.u.D,x,y);gl.uniform1f(pbl.u.ES,e);gl.drawArrays(gl.TRIANGLES,0,3)};g(FB.r,FB.a,1.4/FB.a.w,0,1);g(FB.a,FB.b,0,1.4/FB.a.h,0);g(FB.b,FB.a,2.6/FB.a.w,0,0);g(FB.a,FB.b,0,2.6/FB.a.h,0);
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,w,h2);gl.useProgram(pso.p);gl.bindVertexArray(pq.so);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,FB.r.t);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,FB.b.t);gl.uniform1i(pso.u.T,1);gl.uniform1i(pso.u.G,2);gl.uniform1f(pso.u.GC,gc);gl.uniform1f(pso.u.TMA,KAM.kutu?0:KAM.ici?-1:TEMAN);gl.uniform1f(pso.u.AV,KAM.kutu?0:AOV);gl.activeTexture(gl.TEXTURE6);gl.bindTexture(gl.TEXTURE_2D,FB.ao.t);gl.uniform1i(pso.u.AO,6);gl.activeTexture(gl.TEXTURE5);gl.bindTexture(gl.TEXTURE_2D,FB.dt);gl.uniform1i(pso.u.DT,5);gl.uniform2fv(pso.u.DF,KAM.dof&&!KAM.kutu&&KLT>1?KAM.dof:[0,0]);gl.drawArrays(gl.TRIANGLES,0,3);gl.activeTexture(gl.TEXTURE0);gl.bindVertexArray(null)}
/* ekrandan yere ışın */
function yereIn(px,py){const B=KAM.B,x=(px/cv.clientWidth*2-1)*KAM.th,y=(1-py/cv.clientHeight*2)*KAM.tv,d=nrm([0,1,2].map(i=>B.f[i]+B.r[i]*x+B.u[i]*y)),E=KAM.Ek;for(let t=2;t<240;t+=.35){const X=E[0]+d[0]*t,Y=E[1]+d[1]*t,Z=E[2]+d[2]*t;if(Y<=Math.max(yk(X,Z),-.2))return[X,Z]}return null}
