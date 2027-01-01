/* tükenmeden tekrar etmeyen laf seçici: aynı laf, ötekiler bitmeden dönmez */
function yeni(k,l){G.lf??={};const s=G.lf[k]??=[];let a=l.map((_,i)=>i).filter(i=>!s.includes(i));if(!a.length){const e=s.at(-1);s.length=0;if(l.length>1)s.push(e);a=l.map((_,i)=>i).filter(i=>i!==e||l.length===1)}const i=sec(a);s.push(i);return l[i]}
/* ---------- yola devam ---------- */
const yolSak=()=>{const o=H.hedef;if(!o||o.g)return;G.yol0=o.s?{s:o.s}:o.yr?{yr:o.yr}:o.ky?{ky:o.ky.id}:o.y?{y:o.y.id}:null;if(G.yol0)G.yol0.ad=o.ad};
function yolHedef(){const q=G.yol0;if(!q)return null;if(q.s)return{s:q.s,ad:SEH[q.s].ad,x:SEH[q.s].x,z:SEH[q.s].z+3.4};if(q.yr){const p=G.yr.find(p=>p.id===q.yr);return p&&{yr:p.id,ad:p.ad,x:p.x,z:p.z}}if(q.ky){const k=KAY.find(k=>k.id===q.ky);return k&&{ky:k,ad:k.ad,x:k.x,z:k.z}}const y=YERL.find(y=>y.id===q.y);return y?{y,ad:y.ad,x:y.x,z:y.z}:null}
const yolYakin=()=>{const o=yolHedef();return!o||Math.hypot(o.x-G.x,o.z-G.z)<3.2};
function devam(){const o=yolHedef();if(!o)return;hedefSec(o);EY.git()}
/* ---------- uzayan kervan: herkes senin geçtiğin yerden geçer ---------- */
const IZK=[];function izYaz(){const a=IZK[0];if(!a||Math.hypot(a[0]-G.x,a[1]-G.z)>6){IZK.length=0;for(let i=0;i<90;i++)IZK.push([G.x-sin(P.ry)*i*.25,G.z-cos(P.ry)*i*.25]);return}if(Math.hypot(a[0]-G.x,a[1]-G.z)>.25){IZK.unshift([G.x,G.z]);if(IZK.length>90)IZK.pop()}}
const izAl=d=>{let i=Math.min(IZK.length-2,Math.max(0,Math.floor(d/.25))),t=d/.25-i;const a=IZK[i],b=IZK[i+1];return[lp(a[0],b[0],kl(t)),lp(a[1],b[1],kl(t)),Math.atan2((IZK[Math.max(0,i-1)][0]-b[0])||.001,(IZK[Math.max(0,i-1)][1]-b[1])||.001)]};
function kervanCiz(par){izYaz();if(H.kamp)return kampCiz(par);const g=H.git&&!kilit,Z=KAM.Z;let d=1.05;const w=g?.8:.05,yan=(p,s)=>[p[0]+cos(p[2])*s,p[1]-sin(p[2])*s];let on=null;G.hay.slice(0,14).forEach((q,i)=>{const p=izAl(d),r=g?p[2]:p[2];if(on){const h=.34,a=[on[0]-sin(on[2])*.36,yk(on[0],on[1])+1.45*h,on[1]-cos(on[2])*.36],b=[p[0]+sin(p[2])*.5,yk(p[0],p[1])+1.85*h,p[1]+cos(p[2])*.5];ipS(a,b,.1,4,.03,0xe8cf96)}on=p;par(p[0],p[1],r,()=>hayCiz(q,i,0,0,0,0,g?P.f*.7+i:Z+i,w,0));d+=1.12});
 G.as.slice(0,14).forEach((a,i)=>{const p=izAl(.55+Math.floor(i/2)*1.3),q=yan(p,i&1?.62:-.62);par(q[0],q[1],p[2],()=>ASKT[a.t].m?atli(0,0,0,0,g?P.f+i:Z,g?.6:.05,{...askO(a),e:'miz',kol:-.7},ASKT[a.t].dv?'deve':0x3a221a):insan(0,0,0,0,{...askO(a),f:P.f*1.3+i,w:g?1:0,e:askE(a),kol:-.7}))})}
/* ---------- şehre giriş: kervan kapıdan süzülür, develer çöker ---------- */
let KG=null;const GYUR=3.4,GSON=1.45,GCOK=.45,GSURE=()=>(KG.ilk?2.7:0)+GYUR+GCOK+(KG.n?KG.coz+KG.n*KG.ara+.1:.2)+GSON,/* yük indirme anı */girT=()=>KG.t-(KG.ilk?2.7:0)-GYUR-GCOK-KG.coz;
/* develerin sırtındaki yükler: hangi deve, kaçıncı denk, hangi mal */
function girMal(){const mm=Object.entries(G.mal).flatMap(([m,v])=>Array(Math.max(0,v.n-hamN(m))).fill(m)),l=[];let b=0;G.hay.slice(0,8).forEach((q,i)=>{if(devMi(q))mm.slice(b,b+8).filter((_,j)=>j%2===0).slice(0,4).forEach((m,j,a)=>{if(l.length<10)l.push({i,j:a.length-1-j,ix:j,m})});b+=HAYV[q.t].k});return l}
const yigY=n=>{const[x,z]=parkY(0);return[x-1.75-(n%3)*.62,.02+Math.floor(n/6)*.45,z-1.25-(Math.floor(n/3)%2)*.66]};
/* şehirdeyken mal devenin sırtında değil, yanında yerde durur */
const girMat=i=>{const o=girHay(i);return nd(I,o.x,-o.cok*1.02,o.z,0,o.r)};
/* elde taşınan yük (ilk deve): f<.25 tut, .45 göğse çek, .75 dön eğil, .92 bırak */
function girMal1(n,q,f){const c=ykYer(girMat(0),q.ix),b=ykOn([P.x,P.z],P.ry,.5,.84),y=yigY(n),u=ys(.2,.42,f),v=ys(.68,.92,f);const p=el3(el3([c[0],c[1]-.35,c[2]],b,u),y,v);p[1]+=sin(PI*u)*(q.ix>1?.3:q.ix?.1:.95);return p}
function yigCiz(){const g=KG,l=g?g.ml:girMal(),T=g?girT():0;l.forEach((q,n)=>{const[x,y,z]=yigY(n),r=.3+n*1.7;if(!g)return tane(nd(I,x,y,z,0,r),q.m,.72);const f=T/g.ara-q.j-q.i*.12;if(f<=0)return;if(f>=.92)return tane(nd(I,x,y,z,0,r),q.m,.72);if(!q.i){const p=girMal1(n,q,f);return tane(nd(I,p[0],p[1],p[2],0,lp(P.ry,r,ys(.7,.92,f))),q.m,.72)}
  const u=ys(.05,.92,f),[a,b]=parkY(q.i);tane(nd(I,lp(a-.5,x,u),lp(1.15,y,u)+u*(1-u)*4.4,lp(b,z,u),(1-u)*4,r),q.m,.72)});if(!g)return;
 /* öbür develerin yükünü hamallar atar */for(const i of new Set(l.map(q=>q.i)))if(i&&girT()>-1){const[a,b]=parkY(i),k=l.filter(q=>q.i===i).length,f=T/g.ara-i*.12,v=f>0&&f<k?f%1:0,e=ys(1.5,.4,Math.max(0,f-k));koylu(a-1.25,0,b,PI/2-1.1*ys(0,.4,v)*(1-ys(.7,1,v)),i*3+1,{e:0,kol:lp(-1.3,-2.5,ys(0,.35,v))*(1-ys(.75,1,v)*.3),kol2:lp(-1.3,-2.5,ys(0,.35,v)),dir:-.3,dir2:-.3,eg:.2*sin(PI*v)})}
 const n=l.filter(q=>!q.i).length;if(n&&T<0&&g.t>.1){const c=1+T/g.coz;if(c<=0)ipYuk(girMat(0),n,1);else ipYuk(girMat(0),n,1-ys(.55,1,c),girUc(c))}}
/* çözülen ipin ucu */
const girUc=c=>ykOn([P.x,P.z],P.ry,.5-.14*sin(PI*kl(c/.5)),lp(1.05,.7,ys(.1,.35,c)));
function girBas(s,ilk){HMLL=[];const ml=girMal(),tam=ml.length&&kgTam('g');KG={t:0,ilk,b:0,ml,yk:0,ara:tam?.66:.38,coz:tam?.6:.22,n:ml.reduce((a,q)=>Math.max(a,q.j+1),0)};kilit++;P.x=0;P.z=36;P.ry=PI;KAM.zip=1;hud();$('ust').style.opacity=0;ses('cansiz');const k=KG;setTimeout(()=>{if(KG===k&&!k.b)girBit()},GSURE()*1000+3000)}
function girBit(){if(!KG||KG.b)return;if(KG.cik)return cikDur();KG.b=1;KG=null;kilit--;[P.x,P.z]=GBIT;P.w=0;P.ry=PI;P.az=0;$('ust').style.opacity='';hud()}
/* develer her şehirde kapının sağındaki açık yere çöker, duvara ve eve girmez */
/* çöken deveye ve mal yığınına kimse basmaz */
function parkCarp(o,r){if(mod!=='sehir'||GR||KG||IC)return;const f=(x,z,R)=>{const a=o.x-x,b=o.z-z,d=Math.hypot(a,b),m=R+r;if(d<m&&d>.01){o.x=x+a/d*m;o.z=z+b/d*m}};for(let i=0;i<Math.min(8,G.hay.length);i++){const[x,z]=parkY(i);if(Math.hypot(o.x-x,o.z-z)<4)for(const k of[-.7,.7])f(x,z+k,.75)}if(Object.keys(G.mal).length){const[x,z]=parkY(0);f(x-2.4,z-1.5,.75)}}
let PRK=null;function parkBul(){const bos=(x,z,r)=>(!PS||planAc(x,z)>r)&&!KUT.some(q=>abs(q[0]-x)<q[2]+r&&abs(q[1]-z)<q[3]+r)&&!CRP.some(c=>Math.hypot(c[0]-x,c[1]-z)<c[2]+r),dv=(x,z)=>bos(x,z,.9)&&bos(x,z+1.2,.8)&&bos(x,z-1.2,.8),l=[];let e=1e9,b=[8.5,25];
 for(let x=6;x<=9;x+=.5)for(let z=21;z<=27;z+=.5){const ka=[...SOHY,...KYER.map(o=>[o.x,o.z])].reduce((t,q)=>t+3*Math.max(0,3.4-Math.min(Math.hypot(q[0]-x,q[1]-z),Math.hypot(q[0]-x+2.3,q[1]-z+1.4))),0),p=abs(x-7)+abs(z-24.5)*.8+ka;if(p<e&&dv(x,z)&&bos(x-1.5,z,.4)&&bos(x-2.3,z-1.5,.7)&&bos(x-4.5,z-4,.4)){e=p;b=[x,z]}}l.push(b);
 for(let i=1;i<8;i++){let e=1e9,y=null;for(let x=5;x<=20;x+=.5)for(let z=9;z<=28;z+=.5){const p=Math.hypot(x-b[0],(z-b[1])*1.1);if(p>=e||x<b[0]+2.6&&z>b[1]-6.5&&z<b[1]+2.5||l.some(q=>abs(q[0]-x)<2.7&&abs(q[1]-z)<4)||!dv(x,z))continue;e=p;y=[x,z]}if(y)l.push(y);else break}
 PRK={s:G.sehir,l}}
const parkY=i=>{if(PRK?.s!==G.sehir)parkBul();return PRK.l[i]||[8.5+(i%4)*2.9,25-Math.floor(i/4)*3.6]},GDUR=()=>{const[x,z]=parkY(0);return[x-1.5,z+.05]},GBIT=[1.2,26];
/* kapıdan yerine yumuşak bir kıvrımla yürünür */
const girYol=(z0,px,pz,s)=>{const f=u=>{const v=1-u,a=v*v*v,b=3*v*v*u,c=3*v*u*u,d=u*u*u;return[(c+d)*px,a*z0+b*(z0-6)+c*(pz+6)+d*pz]},u=1-(1-kl(s))**1.35,p=f(u),q=f(Math.min(1,u+.02)),o=f(Math.max(0,u-.02));return[...p,Math.atan2(q[0]-o[0],q[1]-o[1]-1e-4)]};
/* i. hayvanın yolu: kapı, avlu, yerine çök */
function girHay(i){const t=KG.t-(KG.ilk?2.7:0)-i*.12,[px,pz]=parkY(i),s=t/GYUR,[x,z,r]=girYol(37.4+i*2.4,px,pz,s),a=t>GYUR-.3?ys(GYUR-.3,GYUR+.2,t):0,h=r<0?r+2*PI:r;return{x,z,r:lp(h,PI+.3*sin(i),a),w:s>0&&s<.97?.62:.05,cok:ys(GYUR,GYUR+GCOK,t)}}
function girAdim(dt){if(KG.cik)return cikAdim(dt);const k=KG;k.t+=dt;const t=k.t-(k.ilk?2.7:0),s=t/GYUR,[x,z,r]=girYol(35.6,...GDUR(),s),h=r<0?r+2*PI:r;P.x=x;P.z=z;P.ry=lp(h,PI/2,ys(GYUR-.3,GYUR+.2,t));P.w=s>0&&s<.97?.62:0;const e=kl((k.t-GSURE()+GSON)/GSON);if(e>0){const v=ys(0,1,e),D=k.sn||GDUR();P.x=lp(D[0],GBIT[0],v);P.z=lp(D[1],GBIT[1],v);P.ry=lp(lp(k.sr??PI/2,PI*1.55,ys(0,.35,e)),PI,ys(.75,1,e));P.w=e<.95?.4:0}{const h=Math.hypot(P.x-(k.px??P.x),P.z-(k.pz??P.z));k.px=P.x;k.pz=P.z;P.f+=Math.min(h,.5)*(P.w>.45?1.99:6.2)}if(P.w&&Math.random()<.25)tz(x+rr(0,1.5),.1,z+rr(0,3),1,.7);
 if(!k.ck&&t>GYUR+GCOK*.7){k.ck=1;tz(...(([x,z])=>[x,.1,z])(parkY(0)),9,1.1);ses('cansiz')}
 if(k.n){const T=girT(),l=k.ml.filter(q=>!q.i);if(T>-k.coz*.7&&!k.i0){k.i0=1;ses('tik')}while(k.yk<k.n&&T>(k.yk+.2)*k.ara)k.yk++;const d=Math.floor(T/k.ara-.92);if(d>=(k.ds??0)&&d<k.n){k.ds=d+1;ses('vur');const n=k.ml.findIndex(q=>!q.i&&q.j===d);if(n>=0){const y=yigY(n);tz(y[0],.1,y[2],4,.6)}}
  /* yığına bir adım, geri deveye */const w=T/k.ara,i=Math.floor(w),f=w-i,q=l.find(q=>q.j===i);if(w>0&&i<k.n&&q){const y=yigY(k.ml.indexOf(q)),D=GDUR(),a=ys(.38,.68,f)*(i===k.n-1?1:1-ys(.92,1.02,f)*.0),g=i?1-ys(0,.2,f):0,o=k.sn||D,S=[y[0]+.42,y[2]+.5],X=lp(D[0],o[0],g),Y=lp(D[1],o[1],g);P.x=lp(X,S[0],a);P.z=lp(Y,S[1],a);let h=Math.atan2(y[0]-S[0],y[2]-S[1]);if(h<0)h+=2*PI;P.ry=lp(lp(PI/2,k.sr??PI/2,g),h,a);P.w=a>.02&&a<.98||g>.05?.4:0;if(f>.9){k.sn=[P.x,P.z];k.sr=P.ry}}}
 if(k.t>GSURE())girBit()}
/* oyuncu dengi sırttan alır, yere bırakır */
function girPoz(){const k=KG,t=k.t-(k.ilk?2.7:0);if(k.t>GSURE()-GSON)return{};if(t<GYUR+.1)return{e:0,kol2:-1,dir2:-.5};if(!k.n)return{};const T=girT(),B={e:0,basy:0,kol:undefined,kol2:undefined};if(T<0){const c=kl(1+T/k.coz),p=girUc(c);return{...B,hd:ykSol(p,P.ry,.07),hd2:ykSol(p,P.ry,-.07),eg:.1-.35*sin(PI*kl(c/.6))}}
 const i=Math.floor(T/k.ara),f=T/k.ara-i,n=k.ml.findIndex(q=>!q.i&&q.j===i);if(n<0)return{};const p=girMal1(n,k.ml[n],f),g=ys(0,.18,f)*(1-ys(.9,1,f)),yr=ykOn([P.x,P.z],P.ry,.2,.6),el=s=>el3(ykSol(yr,P.ry,s*.3),(o=>[o[0],o[1]+.2,o[2]])(ykSol(p,P.ry,s*.24)),g);return{...B,hd:el(1),hd2:el(-1),bas:.12,eg:.25*ys(0,.15,f)*(1-ys(.25,.42,f))+.6*ys(.66,.86,f)*(1-ys(.93,1,f))}}
function girKam(v){if(KG.cik)return cikKam();const t0=KG.ilk?2.7:0,t=KG.t-t0;if(t<0){const u=ys(0,1,KG.t/2.7);return[[lp(-15,3,u),lp(13,6,u),lp(4,17,u)],[lp(3,0,u),lp(7,3.5,u),lp(-24,-2,u)],50]}
 const d=innerHeight>innerWidth?1.25:1,g=ys(GYUR*.35,GYUR+.2,t),e=ys(GSURE()-t0-GSON,GSURE()-t0-.05,t),an=lp(lp(-2.75,-2.98,g),0,e),R=lp(lp(8.5,5.1*d,g),7.1,e),y=lp(lp(1.7,2.3,g),3.1,e);const D=GDUR(),V=t>GYUR&&e<=0?0:e>0?ys(0,.5,e):1,X=lp(D[0],P.x,V),W=lp(D[1],P.z,V);return[[X+sin(an)*R,y,W+cos(an)*R],[X+lp(lp(.4,.55,g),0,e),lp(lp(1.4,.95,g),1.7,e),W+lp(lp(0,-.35,g),-3,e)],t<.12?60:7]}
