/* Atölye mini oyunlarının ortak gövdesi, kılıç denemesi (karpuz), kuşanma ve demirci akışı. Kılıcın adımları demiroyun.js'te.
 kzOyna({t,sira,bit(z),…}): adımlar KZF'de, sonucu bit verir; bit yoksa demir sonucu {q,sq,mq,top,sk,kn,des,kaza,cit}. */
let KZ=null;
/* öbür atölyelerin adımları: {B başla, A(dt), bas, git, kal, tus, son(), ciz(dt), kam(yu)}. kumas.js doldurur */const KZF={};
const KZA={},KZS={},
 kzSu=[3.3,1.65],kzTas=[-1.6,.62,1.25],KZKS=[-.82,1.42,1.75];
const kzNot=q=>q>=85?'Harika!':q>=65?'Güzel!':q>=45?'Olur':'Acemice';
/* ---------- giriş çıkış ---------- */
function kzOyna(o){kilit++;hud();return new Promise(r=>{
 KZ={t:'kilic',c:0xb9c3ca,hy:'d',sira:['dov','suv','men','bil','den'],...o,r,k:-1,ph:'',pt:0,T:.2,p:1,des:o.su?1:0,sn:{},ku:{},rt:dvRt(o.t==='tas'||o.t==='cam'||o.t==='cay'?o.t:o.t==='kumas'?'dokuma':'demir'),el:0,x:0,y:0,s:1,bil:null,P:null,ms:[]};
 const e=document.createElement('div');e.id='kz';e.innerHTML=`<div class="kz-u">${KZ.sira.map(k=>`<i>${KZA[k]}</i>`).join('')}</div><p id="kzs"></p><div id="kzr"></div><b id="kzn"></b><u id="kzh"></u>`;$('oyun').append(e);$('oyun').classList.add('kzv');
 e.addEventListener('pointerdown',v=>{v.preventDefault();try{e.setPointerCapture(v.pointerId)}catch(_){}kzBas(v.clientX,v.clientY)});e.addEventListener('pointermove',v=>kzGit(v.clientX,v.clientY));for(const q of['pointerup','pointercancel'])e.addEventListener(q,()=>kzKal());
 kzGec()})}
function kzGec(){const z=KZ;z.k++;if(z.k>=z.sira.length)return kzBit();const p=z.sira[z.k];z.onc=z.ph;z.ph=p;z.pt=0;z.son=0;z.ok=0;z.ip=0;z.m0=z.ms;z.el=0;z.bo_=0;document.querySelectorAll('.kz-u i').forEach((q,i)=>{q.style.background='';delete q.dataset.p;q.classList.toggle('a',i===z.k);q.classList.toggle('b',i<z.k)});kzYaz(KZS[p]);kzEl(p);$('kzr').innerHTML='';KZF[p].B()}
function kzBit(){const z=KZ,o=z.sn;let bt=z.yandi?{kir:1,yandi:z.yandi,q:4,M:z.M,ra:z.ra,sk:{},kn:[]}:z.bit?.(z);if(!bt){const q=o.dov??1,sq=o.suv==null?q:o.men==null?o.suv:o.suv*.6+o.men*.4,sk=dvSk(z);if(sk.yz&&!sk.yz.some(Boolean))sk.yz=null;if(z.rt>=3&&dvPuan(o)>=70)sk.dm=1;bt={q,sq,mq:o.bil??q,top:dvPuan(o),sk,kn:dvKun(z),des:z.des,kaza:z.kaza,cit:sk.ct.length,kir:z.kir,ra:z.ra}}/* bitti ama kullanılmaz: o da çöpe */if(z.yanar===1&&!bt.kir&&(bt.top??bt.q)<15){bt.kir=1;bt.yandi={k:'cop',ph:'',ad:'İşe yaramaz çıktı',s:'“Bundan olsa olsa kapı takozu olur. Baştan.”'}}KZ=null;$('kz')?.remove();$('oyun').classList.remove('kzv');KAM.zip=1;kilit--;hud();z.r(bt)}
const kzYaz=t=>{const e=$('kzs');if(e&&e.textContent!==t)e.textContent=t},kzEl=c=>{const e=$('kzh');if(e)e.className=c||''};
let KZNT=0;function kzBuy(t,c=''){const e=$('kzn');if(!e)return;e.textContent=t;e.className='';void e.offsetWidth;e.className='ac '+c}
/* adım biter: puan sözü, sonra ara vermeden öbür tezgâh */
function kzSon(q,sn=.9){const z=KZ;if(z.son)return;if(!(q>=0))q=q<0?q:20;z.sn[z.ph]=kl(q,4,100);z.son=sn;kzEl('');if(!['den','cek','giy','kec','srt','kul','kmr','icm'].includes(z.ph)){kzBuy(kzNot(q),q>=65?'i':q>=45?'':'k');ses(q>=65?'altin':'tik')}}
/* ---------- el ---------- */
function kzBas(x,y){const z=KZ;if(!z||z.dur)return;if(z.bo_>3.5)kzEl('');z.bo_=0;z.el=1;z.x=z.x0=x;z.y=z.y0=y;z.sv=0;if(z.son)return;KZF[z.ph].bas?.(x,y)}
function kzGit(x,y){const z=KZ;if(!z||!z.el||z.dur)return;const dx=x-z.x,dy=y-z.y,W=Math.min(innerWidth,700),H=innerHeight;z.x=x;z.y=y;if(z.son)return;KZF[z.ph].git?.(x,y,dx,dy)}
function kzKal(){const z=KZ;if(!z||!z.el)return;if(!z.son)KZF[z.ph].kal?.();z.el=0}
/* klavye: boşluk ve oklar */
addEventListener('keydown',e=>{const z=KZ;if(!z||z.son||z.dur)return;const c=e.code;if(!['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyW','KeyS','KeyA','KeyD'].includes(c))return;e.preventDefault();e.stopImmediatePropagation();z.ts??={};if(e.repeat)return;z.ts[c]=1;KZF[z.ph].tus?.(c)},true);
addEventListener('keyup',e=>{if(KZ?.ts)KZ.ts[e.code]=0},true);
/* ---------- deneme: karpuz ---------- */
const kzKar=t=>{const f=.62,a=[.75,1.3,1.75];if(t<f)return[...a,0];const u=(t-f)/.62;return[lp(a[0],KZKS[0],u),a[1]+u*(KZKS[1]-a[1])+1.9*u*(1-u),lp(a[2],KZKS[2],u),u]};
function kzSavur(a){const z=KZ;if(z.sv2!=null||z.pt<.4)return;const u=kzKar(z.kt)[3];if(u<.45||u>1.5){z.bos=0;ses('uf');return}z.sv2=0;z.sa=a;ses('uf');kzEl('')}
function kzKes(){const z=KZ,p=kzKar(z.kt),q=z.dq;z.ks={p,t:0};KAM.sar=.16;ses(q<45?'gum':'vur');ses(q>=70?'celik':'vur');const n=q>=70?60:q>=45?36:14;for(let i=0;i<n;i++)pt(p[0],p[1],p[2],rr(-2.6,2.6),rr(-.5,2.6),rr(-1.4,2.4),rr(.4,.9),rr(.03,.08),i%5?0xe8304a:0x2a1410,1,7);kzBuy(q>=70?'Tertemiz kesti!':q>=45?'Zor kesti':'Saplandı kaldı!',q>=70?'i':q>=45?'':'k');kzYaz('');if(q>=70)ses('zafer')}
/* ---------- akış ---------- */
async function kzKaza(){const z=KZ,k=yeni('dkaza',DKZ);z.dur=1;ses('gum');$('kz').hidden=true;const c=await kart('Aman!',k.s,[['Kalsın, bakalım ne olacak','','nar'],['Maşayla çıkar','','alt']]);if(KZ!==z)return;$('kz').hidden=false;if(!c)z.kaza=k;z.dur=0;kzGec()}
function kzAdim(dt){const z=KZ;if(z.dur)return;z.pt+=dt;if(z.son){z.son-=dt;if(z.son<=0){z.son=0;if(z.yandi){z.k=99;return kzGec()}if(KZF[z.ph].son?.())return;kzGec()}return}
 KZF[z.ph].A(dt);if(KZ===z)kzIlr()}
/* üstteki adım kutusu iş ilerledikçe dolar: dolunca öbür kısma geçilir. KZF[..].ilr(z) 0..1 */
function kzIlr(){const z=KZ,f=KZF[z.ph].ilr,e=document.querySelector('.kz-u i.a');if(!e)return;const v=!f||z.dm?0:z.son?1:kl(f(z)),p=Math.round(v*50)*2;if(e.dataset.p!=p){e.dataset.p=p;e.style.background=p?`linear-gradient(90deg,#5fd08a ${p}%,#ffd35a ${p}%)`:''}}
/* ---------- çizim ---------- */
function kzKarp(m,s){ek('kure',m,.44*s,.42*s,.44*s,0x2f7a3a,12);for(let i=0;i<5;i++)ek('kure',nd(m,0,0,0,0,i*PI/5),.446*s,.425*s,.1*s,0x8fc45a,12);ek('sil',nd(m,0,.2*s,0),.03*s,.07*s,.03*s,0x5a4a24,5)}
/* yarım: m'nin +y yanı kabuk, kesik yüz aşağı bakar */
function kzYarim(m,s){ek('kubbe',nd(m,0,0,0),.44*s,.22*s,.44*s,0x2f7a3a,12);ek('sil',nd(m,0,-.012*s,0),.41*s,.02*s,.41*s,0xf2f0d0,12);ek('sil',nd(m,0,-.024*s,0),.37*s,.02*s,.37*s,0xe8304a,12);for(let i=0;i<8;i++){const a=i*PI/4;ek('kure',nd(m,cos(a)*.11*s,-.036*s,sin(a)*.11*s),.025*s,.012*s,.035*s,0x241010,12)}}
function kzUsta(x,z,ry,e){const U=DUS3[G.sehir]||DUS3.halep,Z=KAM.Z;return koylu(x,0,z,ry,U.kad?4:1,{s:1.12,kad:!!U.kad,...U.g,kol:-.5,dir:-1.1,kol2:-.55,dir2:-1.25,basy:sin(Z*.5)*.15,bas:.2,...e})}
function kzCiz(dt){dt=Math.min(dt,.05);const z=KZ;kzAdim(dt);if(KZ===z){KZF[z.ph].ciz(dt);if(z.yandi)yanCiz(dt)}}
/* karpuzu oyuncu kendisi keser: kılıç sağ elinde, savurduğun yönün gerisinden başlar, öne uzanıp karpuzun içinden geçer.
 w savurma yönü (odada), f 0 geride .5 tam önde 1 öbür yanda */
function kzSavAdam(dt){const z=KZ,Z=KAM.Z,h=z.sv2,PX=-1.98,PZ=1.6,sa=z.sa??-.5,w=[0,-sin(sa),cos(sa)],sap=z.ks&&z.dq<45,n=nrm,C=[PX+.16,1.02,PZ+.22],dn=[.42,.86,.12+sin(Z*2.2)*.03],
  yon=f=>{const a=f*PI*1.12-.19;return n([sin(a)*.93,sin(a)*.34-cos(a)*w[1],-cos(a)*w[2]-sin(a)*.05])};let d,H,ne;
 if(h==null){d=n(dn);H=[C[0]+.2,C[1]-.1+sin(Z*2.2)*.012,C[2]+.06];ne=[1,0,0]}
 else{const g=ys(0,.07,h),f=kl((h-.07)/.15)*(sap?.5:1),e=f*f*(3-2*f),b=sap?ys(1.5,1.9,h):ys(.55,.95,h),D=yon(e),v=[0,1,2].map(i=>lp(lp(dn[i],D[i],g),!sap&&z.dq>=70?[.1,1,.12][i]:dn[i],b));d=n(v);ne=yon(e+.12).map((q,i)=>q-D[i]);const p=[C[0]+D[0]*.36,C[1]+D[1]*.3,C[2]+D[2]*.3];H=[0,1,2].map(i=>lp(p[i],!sap&&z.dq>=70?[C[0]+.24,1.42+sin(Z*8)*.03,C[2]+.24][i]:[C[0]+.2,C[1]-.1,C[2]+.06][i],b));
  if(h<.34)for(let i=0;i<26;i++){const q=e-i*.02;if(q<0)break;const a=yon(q),a2=yon(q+.02),t=n(a2.map((v,k)=>v-a[k])),o=n(crs(t,a)),al=(1-i/26)*kl((.34-h)/.12),bo=.34*al,dy=1.0-bo/2;ek('kutu',Float32Array.from([...t,...a,...o,C[0]+a[0]*(.36+dy),C[1]+a[1]*(.3+dy),C[2]+a[2]*(.3+dy)]),.1,bo,.006,0xfff6e4,6)}}
 const k=ne[0]*d[0]+ne[1]*d[1]+ne[2]*d[2],zk=n(ne.map((v,i)=>v-d[i]*k)),x=crs(d,zk),s=.92,M=nd(I,0,0,0);for(let i=0;i<3;i++){M[i]=x[i]*s;M[3+i]=d[i]*s;M[6+i]=zk[i]*s;M[9+i]=H[i]+d[i]*.1}
 kilicC(M,KNDI);z.P=[PX,PZ];oyuncu(PX,0,PZ,PI/2-.1,{ben:1,w:0,f:0,klv:0,srt:0,basy:h==null?.1:0,eg:h==null?.05:h<.6?.2:.02,...(z.ks&&z.dq>=70&&h>1?{e:0}:{}),hd2:H,hd:h==null||sap?[PX+.36,.92,PZ-.2]:undefined,kol:-.6,dir:-.9})}
function kzDenCiz(dt){const Z=KAM.Z,z=KZ;z.P=[-1.95,1.75];kzSavAdam(dt);const s2=1.05;let ben;if(0){const v=z.sv2,h=v==null?null:v;/* gözünden: kılıç elinde, savurduğun yöne iner */ben=null;const R=nd(I,-1.12,1.4,1.75,0,-PI/2),yo=-(z.sa??-.4),ns=sin(yo+PI/2)>=0?1:-1,na=yo+ns*PI/2,sp=z.ks&&z.dq<45?.5:1,u=h==null?0:Math.min(sp,Math.pow(kl(h/.2),1.4)),don=h==null?1:sp<1?ys(1.4,1.8,h):ys(.35,.8,h),th=na+ns*1.15*(1-2*u),tr=1.62+sin(Z*2.2)*.03,D2=Math.atan2(sin(tr-th),cos(tr-th)),ta=th+D2*don,kx=lp(-cos(na)*.62,innerWidth<innerHeight?.3:.5,don),ky=lp(-sin(na)*.62,-.4+sin(Z*2.2)*.012,don),km=nd(nd(R,kx,ky,.1*don,0,0,ta-PI/2),0,0,0,0,PI/2,0,.92);kilicC(km,KNDI);ek('kure',nd(km,0,-.03,0),.13,.13,.13,0xe8b48c,12);ek('sil',nd(km,0,-.36,0,0,0,0),.13,.26,.13,KFT[G.gy.kaftan]?.[1]||0x9a2030,12);
  if(h!=null&&h<.24)for(let i=0;i<10;i++){const a=th+ns*(.12*i),al=1-i/10;ek('kutu',nd(nd(R,-cos(na)*.62+cos(a)*.88,-sin(na)*.62+sin(a)*.88,0,0,0,a),0,0,0),.3*al,.1,.01,0xffffff,6)}}
  if(!z.ks){const p=kzKar(z.kt),q=nd(I,p[0],p[1],p[2],p[3]*3,.4,p[3]*2);kzKarp(q,s2);const k=ys(.3,.62,z.kt);kzUsta(1.12,1.8,-PI/2,z.kt<.62?{hd:[.78,1.28-.2*(1-k),2.0],hd2:[.78,1.28-.2*(1-k),1.6],eg:.12*(1-k),bas:.05}:{hd:[.66,1.5,2.05],hd2:[.66,1.5,1.55],bas:-.1})}
  else{const k=z.ks,t=k.t+=dt,p=k.p,q=z.dq,yo=z.sa;kzUsta(1.12,1.8,-PI/2,q>=70?{an:'sevin'}:q>=45?{bas:.1}:{kol:-2.4,dir:-1.6,kol2:-2.4,dir2:-1.6,bas:.3});
   if(q>=45){const g=q>=70?1:.5;for(const w of[1,-1]){const n=nd(nd(I,p[0],0,p[2],0,-PI/2),w*sin(yo)*t*.9*g+w*.03,Math.max(.2,p[1]+w*cos(yo)*(t*1.1*g+.05)+.5*t-3.6*t*t),-.5*t,0,0,-yo+(w>0?0:PI)+w*t*2.6*g);kzYarim(n,s2)}}
   else{const n=nd(I,p[0]-ys(0,.35,t)*.1,Math.max(.22,p[1]-.06+(t<1.3?sin(t*22)*.05:-(t-1.3)*(t-1.3)*4)),p[2],.2,.4,sin(t*18)*.12);kzKarp(n,s2)}
   if(t<.2)for(let i=0;i<9;i++){const u=(i/8-.5)*1.7,al=1-t/.2;ek('kutu',nd(nd(nd(I,p[0]-.3,p[1],p[2],0,-PI/2),0,0,0,0,0,-yo),u,(.5-u*u*.6)*.18,0),.22,.05*al*(1-abs(u)*.8),.02,0xffffff,6)}}}
/* adam tezgâhtan tezgâha yürüyerek geçer */
function kzAdam(ben,dt){const z=KZ;if(!ben){z.P=[-1.95,1.75];return}const{x,z:zz,ry,y=0,...r}=ben;z.P??=[x,zz];const d=Math.hypot(x-z.P[0],zz-z.P[1]),yr=d>.25&&z.pt<.75;z.P[0]=lp(z.P[0],x,yr?Math.min(1,dt*7):1);z.P[1]=lp(z.P[1],zz,yr?Math.min(1,dt*7):1);if(yr){z.pf=(z.pf||0)+dt*13;oyuncu(z.P[0],0,z.P[1],Math.atan2(x-z.P[0],zz-z.P[1]),{ben:1,w:.6,f:z.pf})}else oyuncu(z.P[0],y,z.P[1],ry,{ben:1,w:0,f:0,basy:0,...r});}
{const _c=icCiz;icCiz=function(dt){return KZ&&!ES8&&!HZS?kzCiz(dt):_c(dt)}}
{const _k=kamera;let E0=null;kamera=function(dt){_k(dt);if(!KZ||!IC||ES8||HZS){E0=null;return}const v=KAM,yu=innerWidth<innerHeight*1.1,z=KZ,s=sin(v.Z*.4)*.03;
 const[E,T]=KZF[z.ph].kam(yu);
 const q=E0?Math.min(1,dt*5.5):1;E0??=[...E,...T];for(let i=0;i<3;i++){E0[i]=lp(E0[i],E[i],q);E0[i+3]=lp(E0[i+3],T[i],q)}v.E=[E0[0]+s,E0[1],E0[2]];v.T=[E0[3],E0[4],E0[5]];if(v.sar){v.E[0]+=sin(v.Z*61)*v.sar*.25;v.E[1]+=sin(v.Z*73)*v.sar*.3}v.zip=1}}
/* ---------- dövdüğün kılıç belinde: dolapta kendi yeri var ---------- */
const KNDI=GIY.kilic[1].length;{const q=['',0xb9c3ca,0];Object.defineProperty(q,'0',{get:()=>G?.gy?.el?.ad||'Dövdüğün kılıç',enumerable:true});GIY.kilic[1].push(q);Object.defineProperty(LVG.kilic,KNDI,{get:()=>G?.gy?.el?.lv??1,enumerable:true,configurable:true});PROVA.kilic.push('Kendi elinle dövdün. Avucun yerini biliyor.');YOR.kilic[KNDI]=[]}
/* dükkândaki 600 altınlık kılıca denk olması için çok iyi dövülmüş olmalı */const kzLv=(q,nad,z)=>nad?3:q>=92&&z==='kilic'?2:q>=50?1:0;
{const _k=kilicC;kilicC=function(m,t=1){if(t!==KNDI)return _k(m,t);const o=KZ&&DTUR[KZ.t]?{z:KZ.t,c:KZ.c,des:KZ.su&&KZ.des>.4,kb:KZ.kb||0,sk:dvSk(KZ)}:G.gy.el||{z:'kilic',c:0xb9c3ca},s=o.z==='kilic'?.72:.86,n=nd(m,0,.13,0,0,0,PI/2,s);dmAgiz(n,{t:o.z,c:o.c,des:o.des,sk:o.sk,N:22});dmKabza(n,o.kb||0)};const _n=kinC;kinC=function(m,t){return _n(m,t===KNDI?1:t)}}
function kzKusan(M,ad,q,nad,lv){{const e=G.gy.el;if(e?.id&&zKay(e.id))malEkle(e.id,1,0)}G.gy.el={id:M.id,z:M.z,c:M.c,des:M.des?1:0,kb:M.kb||0,sk:M.sk,ad,q,lv:lv??kzLv(q,nad,M.z)};G.gy.kilic=KNDI;if(!G.gy.has.includes('kilic'+KNDI))G.gy.has.push('kilic'+KNDI);delete RSM['g_kilic'+KNDI]}
/* ---------- demirci akışı: seç, döv, bak, kuşan ---------- */
async function demirYap(U){
 /* ilk iş ustanın hurdasından: malın gitmez, usta yanında durur */
 if(!G.ogr?.dem?.bil){(G.ogr??={}).dem??={};const c=await kart(U.ad,'“İlk demirin benden, hurdadan. Bozarsan bozulsun, öğrenirsin.”',[['Kalıbı seç','bedava','nar'],['Vazgeç','','alt']],[],'ikl'),kp=c?null:await kpSec('demir',{bed:1,vaz:1});if(!kp)return'“Hurda bekler. Zaten tek işi o.”';return demirDov(U,TVHM.demir[0],{kp,su:false,kb:0,mal:0})}
 const F=['demir','celik','sucel'],VZ='“Çekici bırakmak da bir beceridir. Ayağına bırakmazsan.”',H=await hzSec('demir',TVHM.demir.map((h,i)=>({...h,no:G.altin<DMPAY(F[i],{k:'hancer'})+2&&'Altının yetmiyor',l:kpVar(F[i])?`Heybende ${kpM('demir',kpVar(F[i]))} var`:`Kilosu ${(MAL[F[i]].f*1.25e3/KLY[F[i]]).toFixed(1).replace('.',',')} altın`})),{vaz:1});if(!H)return VZ;
 const hm=F[H.i],su=!!H.su,kp=await kpSec('demir',{hm,vaz:1,pay:K=>DMPAY(hm,K)});if(!kp)return VZ;const mal=kp.mal;usBasla('demir');
 const KM8=['kabza','kkemik','kgumus'],kb=await kart('Kabza','',KBZ.map((q,i)=>[`${kutucuk(KM8[i])} ${q[0]}`,`${hmY(KM8[i])}${i?`, %${Math.round(q[3]*100-100)} pahalı satılır`:''}`,i?'alt':'nar',i>0&&!hmV(KM8[i])&&G.altin<hmF(KM8[i])]),[],'kbz8'),km=hmV(KM8[kb])||G.altin>=hmF(KM8[kb])?hmAl(KM8[kb]):0;
 return demirDov(U,H,{kp,su,kb,mal:mal+km,hm})}
/* kılıç tarifi: kalıp anahtarından tür, model, fiyat */
const kpD=kp=>{const t=kp.k==='hancer'?'hancer':'kilic';return{t,md:t==='hancer'?'':kp.k,D:{...DTUR[t],ad:kc(kp.K.ad),tb:kp.K.tb}}},DMPAY=(hm,K)=>Math.round(MAL[hm].f*(K.k==='hancer'?1.05:2.15));
async function demirDov(U,H,{kp,su,kb,mal,hm='demir'}){const{t,md,D}=kpD(kp),d=await kzOyna({t,md,su,c:H.u||(su?0x8f9cab:0xb9c3ca),kb,hy:H.t,ra:kp.ra,yanar:mal>0?1:2});G.saat+=D.saat;hud();
 if(d.kir){/* kabza daha takılmamıştı, heybeye döner */if(mal>0)malEkle(['kabza','kkemik','kgumus'][kb],1,MAL[['kabza','kkemik','kgumus'][kb]].f);if(await yanKart(U,'demir',d,kp,mal>0?kp.mal:0,['Kılıç kırıldı',kp.ra<.76?`“${buyuk(kpM('demir',kp.g))} demirden ${D.ad} olmaz. Ağzı kâğıt gibi kaldı. Bir dahakine biraz daha koy.”`:'“Soğuk demire vurdun, çatladı, çatlak da büyüdü. Kızarınca vur.”']))return demirYap(U);return'“Kırılan kılıç da öğretir. Bu epey şey öğretti.”'}
 const s=await demirBit(U,{t,D,d,sq:d.sq,mq:d.mq,kb,su,hz:H,cit:d.cit,mal,kp});if(kp.ra>1.2)await kpArt('demir',hm,Math.round((kp.ra-1.1)*kp.K.id/50)*50,0xb9c3ca,d.top);await kgAc();return s}
/* ---------- atölyeleri görevsiz dene: bedava, kayda ve heybeye dokunmaz. Yalnız oyuncu adı “son kervansaray” ise menüde görünür (menu.js atl) ---------- */
async function atDene(son){if(IC||kilit||mod!=='sehir')return;$('panel').hidden=true;hud();const A=[['demir','Kılıç'],['dokuma','Kumaş'],['tas','Taş'],['cam','Cam'],['cay','Çay']],sk=G.saat,zn=G.zan&&JSON.stringify(G.zan);
 try{for(;;){const c=await kart('Hangisini deneyelim?','',[...A.map((a,i)=>[a[1],'',i?'alt':'nar']),['Çık','','alt']],[],'ikl');if(c>=A.length)return son?.();const z=A[c][0],p=[P.x,P.z],K=tvKonu(z);await icGir(tvOda[z][0],A[c][1]);
  try{const H=await hzSec(z,TVHM[z]);K.kp=await kpSec(z,{bed:'hep'});const q=await tvIs(z,1,K,H);ZN=null;q[0]=hzU(q[0],H);await es8Sahne({hz:H,z,M:q[1],q:Math.round(kl(q[0]||3,3,99)),kn:q[1]?.kn,ad:K.kp.K.ad,kl:{k:K.kp.k,ra:K.kp.ra},dug:'Tamam'})}finally{ZN=null;await icCik();P.x=p[0];P.z=p[1];G.saat=sk;if(zn)G.zan=JSON.parse(zn);hud()}}}catch(e){console.error(e)}}
EY.atd=()=>atDene();
