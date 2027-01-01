/* Bıçak (3012X): SLB.hancer. Hızlı, kısa; arkadan iki kat, arada fırlar (S.bc). Suikast görevi GRVS.sui (S.gr.k==='sui') ve iki yeni hikâye */
{const Y8=YVR(8),a=[],k=[];for(let i=0;i<=12;i++){const u=i/12,w=.088*(1-Math.pow(u,2.6))+.004,z=.1*u*u;a.push([0,.12+u*.52,z,.022*(1-u*.7)+.003,w]);k.push([0,.12+u*.52,z+w*.8,.008,w*.34+.002])}
 orxKoy('bicv',[[a,NML,0x9fb0bb,7],[k,NML,0xf4f8fa,7],
  [[[0,.07,0,.03,.09],[0,.075,0,.045,.135],[0,.115,0,.045,.135],[0,.12,0,.03,.09]],Y8,0xe0a83a,7],
  [[[0,-.2,0,.03,.034],[0,-.19,0,.04,.046],[0,-.08,.004,.034,.038],[0,.02,0,.036,.042],[0,.08,0,.032,.036]],Y8,0x5a2a1c,5],
  [[[0,-.26,0,.004,.004],[0,-.255,0,.036,.04],[0,-.21,0,.05,.056],[0,-.185,0,.034,.038]],Y8,0xe0a83a,7]])}
{const _e=elde;elde=function(hi,g,o,uz){if(o.e!=='bic9')return _e(hi,g,o,uz);const m=nd(nd(hi[0],0,0,.03,1.5,0,o.bz||0),0,0,0,0,o.by||0);KLJM=m;ek('bicv',m,1.25,1.15,1.25,0xffffff,59);if(o.kal)_e(hi,g,{...o,e:0},uz)}}
{const _p=slPoz;slPoz=function(T,u,Z,o){return u.sw==='hancer'?{...o,e:'bic9',...(o.sag?{mb:1.1}:{})}:_p(T,u,Z,o)}}
const bcArka=(A,T)=>Math.cos(Math.atan2(A.x-T.x,A.z-T.z)-T.ry)<-.4;
{const _v=meyVur;meyVur=function(A,u,T,h,g,ok){if(S.gr?.k==='sui')return suVur(A,T,h,u);return _v(A,u,T,h,u?.sw==='hancer'&&bcArka(A,T)?g*2/1.35:g,ok)}}
/* ---------- fırlatma ---------- */
function bcAdim(dt){const s=S;s.bc??=[];s.bc=s.bc.filter(q=>{q.t+=dt/q.s;if(q.t<1)return 1;if(!q.h.olu){meyVur(q.A,q.u,q.T,q.h,q.g);if(meyYak(q.h.x,q.h.z,26))ses('celik')}return 0});if(s.gr?.k==='sui')return;
 for(const T of s.T){const u=T.u[0];if(!meyVar(T)||u.olu||u.t!=='sen'||u.sw!=='hancer')continue;u.bc9=(u.bc9??rr(2,4))-dt;if(u.bc9>0)continue;let m=18,h=null,H=null;for(const q of s.T)if(meyDus(q,T)&&meyVar(q)&&q.kor<=s.t)for(const o of q.u)if(!o.olu){const d=Math.hypot(o.x-u.x,o.z-u.z)-(o.t==='sen'?4:0);if(d>6&&d<m){m=d;h=o;H=q}}
  if(!h){u.bc9=.5;continue}u.bc9=rr(5,8);u.vt=s.t;const d=Math.hypot(h.x-u.x,h.z-u.z);s.bc.push({A:T,u,T:H,h,x:u.x,z:u.z,y:meyY(u.x,u.z)+3,t:0,s:Math.max(.2,d/26),g:MEYT.sen.g*1.1});if(meyYak(u.x,u.z,24))ses('ok')}}
{const _a=meyAdim;meyAdim=function(dt){const s=S;_a(dt);if(S!==s||s.kur||s.bit||s.son9||s.il)return;if(kilit)return;bcAdim(dt);if(s.gr?.k==='sui')suAdim(dt)}}
{const _c=meyCiz;meyCiz=function(){_c();for(const q of S?.bc||[]){const x=lp(q.x,q.h.x,q.t),z=lp(q.z,q.h.z,q.t),y=lp(q.y,meyY(q.h.x,q.h.z)+1.6,q.t)+sin(q.t*PI)*.9;ek('bicv',nd(nd(I,x,y,z,0,Math.atan2(q.h.x-q.x,q.h.z-q.z)),0,0,0,q.t*q.s*26),2.1,2.1,2.1,0xffffff,59)}if(S?.gr?.k==='sui'&&!S.kur&&!S.son9&&!S.sn)suCiz()}}
/* ---------- suikast: reis ateşin başında, üç nöbetçi dolaşır. Görüş alanına girersen işaret dolar ---------- */
const SUG=13,SUA=.82,SUD=1.7;/* görüş uzaklığı, yarı açı, nöbetçi hızı */
{const _k=grKur;grKur=function(k){if(k==='sui')/* az takımlı savaşta da üç nöbetçi olsun */for(let i=S.T.filter(T=>!T.yan).length;i<4;i++){const t={yan:0,no:i,ad:MEYAD[1][i],x:0,z:-MEYB,ry:0,hz:0,w:0,sal:new Map,crp:new Map,ds:0,kor:0,vr:0,al:0,dus:0,gu:meyBot()};meyBotGuc(t,{or:'denge'});meyDiz(t,{or:'denge',bir:{},yer:{}});S.T.push(t)}
 _k(k);if(k!=='sui')return;const s=S,D=s.T.filter(T=>!T.yan),R=D[0],z0=-MEYB+16;s.gr={k,t:0,fk:0,R,z0};for(const T of s.T)if(T.yan&&!T.ben){T.u=[];T.olu=-99}
 const B=s.T[0];B.u=B.u.slice(0,1);B.u[0].sw='hancer';{const W=SLB.hancer,M=MEYT.sen;B.u[0].M9={...M,y:M.y*W.y,cd:M.cd*W.cd}}
 D.forEach((T,i)=>{T.u=T.u.slice(0,1);T.ps=null;if(!i){T.x=0;T.z=z0;T.ry=0;T.ad='Reis '+T.ad}else{const x=[0,-13,13,0][i],z=[0,z0+13,z0+13,z0+25][i];T.su=i<3?[[x,z],[x,z-22]]:[[-12,z],[12,z]];T.si=1;T.sb=0;T.x=T.su[0][0];T.z=T.su[0][1];T.ad='Nöbetçi'}meyYerles(T)})}}
{const _d=meyDusun;meyDusun=function(T){if(S.gr?.k!=='sui')return _d(T);T.hedef=null;T.hd=null;T.kac=0}}
function suBit(y,t){pop(t,y?'#9df0ab':'#ff9aa8');grBit(y)}
function suVur(A,T,h,u){const s=S,g=s.gr;if(!A?.ben||s.bit||h.olu)return;if(Math.cos(Math.atan2(A.x-T.x,A.z-T.z)-T.ry)>-.1)return;s.pu9=1;meyRak(h,h.can,'g');meyAl(T,h,h.can+1,u,1,A);ses('celik');KAM.sar=.12;if(T===g.R)suBit(1,'Reis bir şey anlamadan yıkıldı!');else pop('Nöbetçi sessizce düştü','#9df0ab')}
function suAdim(dt){const s=S,g=s.gr,B=s.T[0];s.oto=0;let en=0;for(const T of s.T){if(T.yan||T.olu)continue;
  if(T.su){const[x,z]=T.su[T.si],a=x-T.x,b=z-T.z,l=Math.hypot(a,b);if(T.sb>0){T.sb-=dt;if(T.sb<=0)T.si^=1}else if(l<.4)T.sb=1.6;else{T.x+=a/l*SUD*dt;T.z+=b/l*SUD*dt}const[x2,z2]=T.su[T.sb>0&&T.sb<.9?T.si^1:T.si];T.shr=l<.4&&T.sb>.9?T.shr:Math.atan2(x2-T.x,z2-T.z)}
  else{/* reis arada arkasına döner */T.sr=(T.sr??5)-dt;if(T.sr<0){T.sr=rr(5,7);T.syn=(T.syn||0)+1}T.shr=(T.syn||0)%2?0:PI;T.x=0;T.z=g.z0}
  const e=Math.atan2(sin((T.shr??T.ry)-(T.sy??=T.shr??T.ry)),cos((T.shr??T.ry)-T.sy));T.sy+=kl(e,-dt*2.2,dt*2.2);T.ry=T.sy;const u=T.u[0];u.x=T.x;u.z=T.z;u.ry=T.ry;u.w=T.su&&!(T.sb>0)?.3:0;
  const dx=B.x-T.x,dz=B.z-T.z,d=Math.hypot(dx,dz),c=Math.atan2(sin(Math.atan2(dx,dz)-T.ry),cos(Math.atan2(dx,dz)-T.ry)),G9=meyOrman(B.x,B.z)?SUG*.45:SUG,gr=d<G9&&Math.abs(c)<SUA;T.sgr=gr;if(gr)en=Math.max(en,45+130*(1-d/G9))}
 g.fk=kl(g.fk+(en?en:-22)*dt,0,100);if(en&&!g.ug){g.ug=1;ses('tik');pop('Seni görüyor, çekil!','#ffce7a')}if(!en)g.ug=0;if(g.fk>=100)suBit(0,'Nöbetçi seni gördü, reis kaçtı')}
function suCiz(){const s=S,g=s.gr,Z=KAM.Z;for(const T of s.T){if(T.yan||T.olu)continue;const c=T.sgr?0xff2a1a:0xff7a1e,G9=SUG;for(const[k,R]of[[2.6,1.7],[5.6,3.2],[9.2,4.9]])meySisD(T.x+sin(T.ry)*k,T.z+cos(T.ry)*k,R,c,T.sgr?.85:.7);for(const q of[-1,1])for(let k=1;k<=6;k++){const a=T.ry+q*SUA,r=k/6*G9,x=T.x+sin(a)*r,z=T.z+cos(a)*r;ek('kure',nd(I,x,meyY(x,z)+.1,z),.42,.12,.42,c,6)}for(let k=-3;k<=3;k++){const a=T.ry+k/4*SUA,x=T.x+sin(a)*G9,z=T.z+cos(a)*G9;ek('kure',nd(I,x,meyY(x,z)+.1,z),.42,.12,.42,c,6)}
  if(T===g.R){const y=meyY(T.x,T.z)+6.4+sin(Z*2.6)*.18;ek('siv',nd(I,T.x,y+.8,T.z,PI),.7,1,.7,0xb8143a,6)}else if(T.sgr)ek('kap',nd(I,T.x,meyY(T.x,T.z)+6,T.z),.3,1,.3,0xff5a3c,6)}
 const x=3.4,z=g.z0,y=meyY(x,z);for(let j=0;j<5;j++)ek('kap',nd(I,x,y+.12,z,1.2,j*1.26),.16,.9,.16,0x4a2d1a,5);alev(x,y+.4,z,1.2)}
{const _g=grCub;grCub=function(){_g();const g=S?.gr,e=$('grc');if(g?.k!=='sui'||!e||S.bit||S.kur)return;const f=Math.round(g.fk),h2=`<b>${f>0?'Seni fark ediyorlar!':'Turuncu alana girme, reise arkadan yaklaş'}</b><i><u class="su9" style="width:${f}%"></u></i>`;if(e.h!==h2){e.h=h2;e.innerHTML=h2}}}
{const _b=EY.mbas;EY.mbas=(...a)=>{const r=_b(...a);if(S?.gr?.k==='sui'&&!S.kur)$('mey').classList.add('su9k');return r}}
/* ---------- iki hikâye ---------- */
for(const q of[
{id:'kozaci',ad:'Bastonuna sarılan adam',g:'adam',tek:1,w:1.6,m:'Topallayan bir adam. Ama bir sağ ayağı topallıyor, bir sol. Bastonuna çok sıkı sarılmış. İçinden kıtır kıtır ses geliyor.',
 se:[['“Bastonun ne yiyor?” diye sor','25 altın',{al:25,v:['ipek',1],soz:1},'“Dut yaprağı,” dedi, sonra ağzını kapattı. İçi ipek böceği dolu! Susman için sana bir yük ipek bıraktı.',1],
  ['Kapıdan beraber geçin','',{p:.6,e:{kz:55,xp:25}},'Muhafız bastona baktı. Sen “dedemdir” dedin. Adam senden genç, ama muhafız uzatmadı. 55 altın verdi.',1,{al:20,soz:-2},'Muhafız “deden senden genç” dedi. İkinize de ceza yazdı: 20 altın.'],
  ['Muhafıza haber ver','',{kz:20,soz:3},'Bastonu açtılar, böcekler çoktan koza yapmış. Muhafız sana 20 altın verdi. Adam giderken iki ayağı da sapasağlamdı.',1]]},
{id:'marko',ad:'Çok konuşan genç',g:'adam',tek:1,w:1.6,m:'“Ben Venedik’ten geldim!” dedi genç adam. “Yolda evden büyük bir kuş gördüm. Fili kaptı, götürdü. Yaz bunu, yaz!” Elinde koca bir defter var.',
 se:[['Sen de bir tane uydur','',{p:.65,e:{kz:35,nam:2}},'“Bizim köyde deve yumurtluyor,” dedin. Gözleri parladı, hepsini yazdı, hikâye parası diye 35 altın verdi.',1,{nam:-1},'“Deve yumurtlamaz,” dedi. “Ben uzağı gördüm, beni kandıramazsın.” Fili kapan kuşa ise hâlâ inanıyor.'],
  ['Gördüklerini sor','',{ty:1,xp:20},'Kuşu geçince işe yarar şeyler de anlattı.',1],
  ['“Kuş o kadar da büyük değildi” de','',{soz:3},'Durdu, düşündü. “Bir ev kadar,” dedi. “Küçük bir ev.” Defterinde bir satırı çizdi. İlk defa çizmiş.',1]]}]){BULAN.push(q);YOLO.push(q)}
