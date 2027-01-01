/* Vurgun anı (3101G): düşman komutanı patlayınca içinden sandık fırlar, ekranın önüne iner, açılır, altınlar sayılır, şans şeridi döner, ganimet katlanır, keseye akar.
   Kampa koyunca altınlar sandığa dolar, kapak kapanır. Hepsi S.vr içinde tek sırayla oynar, oyunu durdurmaz. Zamanlar saniye.
   Katlama yalnız düşman takımlarında: VRO [kat, yüzde]. Üç kere x1 çıkarsa sıradaki en az x2 (G.etk.sb) */
const VRO=[[1,50],[2,30],[3,13],[5,5.5],[10,1.5]],VRC={1:['#8d9aa3','Ganimet senin'],2:['#3f9fff','Güzel vurgun!'],3:['#2fc46a','Büyük vurgun!'],5:['#ffb01c','Koca vurgun!'],10:['#ff2f48','Efsane vurgun!']},VRG=92;
const vgnKat=()=>{const g=etkG(),m=cmSec((g.sb||0)>=3?VRO.slice(1):VRO);g.sb=m>1?0:(g.sb||0)+1;return m},vgnCal=(k,v,r)=>{if(SS?.b?.kucuk&&ak?.state==='running')ssCal(k,v,r)},vgnTit=n=>{try{navigator.vibrate?.(n)}catch(e){}};
/* ekranın önündeki uzay: x sağ, y yukarı, d ileri */
const vgnB=()=>{const E=KAM.E,n=a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l)},x=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],F=n([0,1,2].map(i=>KAM.T[i]-E[i])),R=n(x(F,[0,1,0])),U=x(R,F);return{E,F,R,U,h:KAM.yz,w:KAM.yz*innerWidth/innerHeight,p:(a,b,d)=>[0,1,2].map(i=>E[i]+R[i]*a+U[i]*b+F[i]*d)}},
 vgnM=(B,a,b,d)=>[...B.R,...B.U,...B.F.map(v=>-v),...B.p(a,b,d)];
const VRD=3;/* sandık kameradan bu kadar ileride durur */
/* ekrandaki ganimet kutusunun yeri */
const vgnKese=B=>{const e=$('ehg')?.getBoundingClientRect();return e?.width?[((e.left+e.width*.25)/innerWidth*2-1)*B.w*VRD,(1-(e.top+e.height/2)/innerHeight*2)*B.h*VRD]:[0,B.h*VRD*.9]};
function vgnEkle(q){(S.vq??=[]).push(q)}
/* henüz keseye akmamış ganimet: üst çubuk bunu saymaz */
const vgnBek=()=>{let n=0;for(const q of[...(S.vq||[]),...(S.vr?[S.vr]:[])])if(!q.kmp)n+=q.n*q.m*(1-(q.ak||0));return n};
function vgnPara(V,B,n,g,o={}){const L=V.c??=[],mx=KLT<2?46:96,x0=o.x??V.x,y0=o.y??V.y+V.s*.8;for(let i=0;i<n&&L.length<mx;i++){const a=rr(0,6.28),v=rr(.25,1)*g,one=!o.git&&Math.random()<.16;L.push({x:x0+rr(-.5,.5)*V.s,y:y0,d:VRD-.05,vx:cos(a)*v*.85,vy:rr(.9,1.75)*g,vd:one?-rr(.5,1.05):sin(a)*.2,r:rr(0,6),w:rr(7,15),s:rr(.75,1.25),t:0,k:Math.random()<.12?1:0,...o.git?{git:o.git(),bk:i*.028}:{}})}}
function vgnDom(V){$('vrg')?.remove();const e=document.createElement('div');e.id='vrg';if(V.kmp)e.className='kmp';e.innerHTML=`<i class="fl"></i><div class="sy"><b data-t="0">0</b></div><div class="kt"></div><div class="sr"><u></u><div></div></div><div class="ad"></div><div class="sb"></div>`;document.body.append(e);V.e=e;V.b=e.querySelector('b')}
const vgnSay=(V,n)=>{const t=gnS(n);if(V.b.dataset.t===t)return;V.b.dataset.t=V.b.textContent=t;V.b.style.scale=V.vb=1.13},
 vgnTik=(V,v,r)=>{const n=performance.now();if(n-(V.tk||0)<52)return;V.tk=n;vgnCal('altin',v,r)},
 /* bir kere olan işler */vgnBir=(V,k,t,f)=>{if(V.t>=t&&!V[k]){V[k]=1;f()}};
function vgnVur(V,g){KAM.sar=Math.max(KAM.sar,.1+g*.1);V.sk=1;vgnTit(g>2?[50,30,90]:30);if(g>1){const f=V.e.querySelector('.fl');f.animate?.([{opacity:Math.min(.85,.25+g*.15)},{opacity:0}],{duration:380+g*70,easing:'ease-out'})}}
function vgnAdim(dt){if(!S?.eh){return}let V=S.vr;if(!V){const q=S.vq?.[0];if(!q)return;q.bk-=dt;if(q.bk>0)return;S.vq.shift();V=S.vr=q;V.t=0;V.c=[];V.ak=0;vgnDom(V);vgnBoya(V.kmp?'lig4':'gun')}
 /* arkada bekleyen varsa çabuk geçer */V.t+=dt*(S.vq?.some(q=>!q.kmp)?1.7:1);const B=vgnB(),yu=innerHeight>innerWidth,w=Math.min((yu?.29:.19)*2*B.h,.5*2*B.w)*VRD,t=V.t;V.s=w/2;V.x=0;V.y=B.h*VRD*.33;V.sk=Math.max(0,(V.sk||0)-dt*3.4);if(V.vb>1){V.vb=Math.max(1,V.vb-dt*1.6);V.b.style.scale=V.vb}
 if(V.kmp)vgnKamp(V,B,dt);else vgnAc(V,B,dt);
 /* paralar */for(const q of V.c){q.t+=dt;q.r+=q.w*dt;if(q.git){if(q.t<q.bk)continue;const u=kl((q.t-q.bk)/.62);if(q.x0==null){q.x0=q.x;q.y0=q.y}q.x=lp(q.x0,q.git[0],u*u)+sin(u*PI)*q.vx*.5;q.y=lp(q.y0,q.git[1],u*u)+sin(u*PI)*.18*q.s;if(u>=1){q.bit=1;V.gl=(V.gl||0)+1;vgnTik(V,.34,.95+Math.min(.75,V.gl*.014));if(!V.kmp){const g=$('ehg');if(g&&performance.now()-(V.gz||0)>110){V.gz=performance.now();g.animate?.([{scale:1.16},{scale:1}],{duration:150})}}}}else{q.vy-=3.5*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.d+=q.vd*dt;if(q.y<-B.h*q.d-.15||q.d<.5)q.bit=1}}V.c=V.c.filter(q=>!q.bit)}
function vgnBoya(t){if(S.vrT===t)return;S.vrT=t;sdBoya(t)}
/* ganimet sandığı */
function vgnAc(V,B,dt){const t=V.t,e=V.e,A=1.55,Y=V.sr?2.75:99,SP=2.7,D=Y+.2+SP,K=V.sr?D+.45:A+1.3;V.rk=V.rk||0xffd27a;
 vgnBir(V,'in',.6,()=>{V.bas=t;ses('gum');vgnTit(25);KAM.sar=Math.max(KAM.sar,.14)});
 for(const[i,z]of[[0,.82],[1,1.08],[2,1.3]])vgnBir(V,'tr'+i,z,()=>{V.tt=t;V.tg=i+1;vgnCal('davul',.3+i*.12,1+i*.14);vgnTit(12+i*8)});
 vgnBir(V,'ac',A,()=>{V.pt=t;vgnPara(V,B,26,1.15);vgnCal('para',.55,1);vgnVur(V,1);e.classList.add('a1')});
 if(t>A&&t<K+.9){const u=kl((t-A)/.95),n=V.n*(1-Math.pow(1-u,1.7));if(t<Math.min(Y,K)){vgnSay(V,n);if(u<1){vgnTik(V,.36,.85+u*.55);if(Math.random()<dt*22)vgnPara(V,B,1,1)}}}
 if(V.sr){vgnBir(V,'sg',Y-.15,()=>{e.classList.add('a2');const L=V.sr,d=e.querySelector('.sr>div');d.innerHTML=L.map(m=>`<span style="--c:${VRC[m][0]}">x${m}</span>`).join('');V.sd=d;V.sw=e.querySelector('.sr').clientWidth/2});
  if(t>Y&&V.sd){const u=kl((t-Y-.1)/SP),son=(L=>L.length-5)(V.sr),yer=(son+.5+V.sp)*VRG*(1-Math.pow(1-u,3.1));V.sd.style.transform=`translateX(${V.sw-yer}px)`;const i=Math.floor(yer/VRG);if(i!==V.si&&u<1){V.si=i;const n=performance.now();if(n-(V.s9||0)>45){V.s9=n;vgnCal('para',.2+u*.25,1.75-u*.55);e.querySelector('.sr u').animate?.([{rotate:'-16deg'},{rotate:'0deg'}],{duration:110});if(u>.55)vgnTit(8)}}
   /* son anda sandık titrer, ışık sızar */V.ger=u>.45&&u<1?(u-.45)/.55:0}
  vgnBir(V,'du',D,()=>{const i=V.sr.length-5;V.ger=0;e.classList.add('a3');V.sd.children[i].classList.add('s');vgnCal('davul',.5,V.m>1?1.15:.9);if(V.m>1)V.rk=parseInt(VRC[V.m][0].slice(1),16)})}
 vgnBir(V,'kz',K,()=>{const g=V.sr?{1:0,2:1,3:2,5:3,10:4}[V.m]:1;V.g=g;V.kt=t;e.style.setProperty('--c',VRC[V.m][0]);e.classList.add('a4','g'+g);e.querySelector('.ad').textContent=V.sr?VRC[V.m][1]:'Ganimet senin';
  e.querySelector('.sb').innerHTML=`${V.ad}${V.sr&&V.m===1?`<span>${[0,1,2].map(i=>`<i class="${i<V.sb?'d':''}"></i>`).join('')} ${V.sb>=3?'Şansın doldu, sıradaki en az x2':'Üçü dolunca en az x2'}</span>`:''}`;if(g){vgnVur(V,g);V.pt=t;vgnPara(V,B,20+g*18,1.15+g*.13);ses('zafer');if(g>1)vgnCal('davul',.7,.8);if(g>2)setTimeout(()=>ses('gum'),170)}else vgnCal('altin',.5,.9)});
 if(t>K&&V.sr&&V.m>1){const u=kl((t-K)/(.35+V.g*.22));vgnSay(V,lp(V.n,V.n*V.m,1-Math.pow(1-u,2)));if(u<1)vgnTik(V,.4,1.1+u*.7);if(V.g>1&&t<K+.5+V.g*.35&&Math.random()<dt*(16+V.g*16))vgnPara(V,B,2,1.2+V.g*.1)}
 /* içinden eşya da çıkıyorsa: sandık bir daha titrer, ışık yükselir */const H=K+(V.sr?[1.35,1.9,2.3,2.8,3.6][V.g||0]:1.4),I9=V.es?H+1.25:H;
 if(V.es){vgnBir(V,'es1',H-.1,()=>{V.rk=parseInt(EDR[V.es.d][1].slice(1),16);V.ez=t;e.classList.add('a5');e.querySelector('.ad').textContent='Dipte bir şey daha var!';vgnCal('davul',.6,.85);vgnTit([20,60,20])});if(V.ez&&t<I9)V.ger=.5+.5*kl((t-V.ez)/1.1);vgnBir(V,'es2',I9,()=>{V.ger=0;V.pt=t;vgnVur(V,V.es.d+1);esHazir(V.es)})}
 vgnBir(V,'top',I9+.15,()=>{e.classList.add('git');V.at=t;const k=vgnKese(B);vgnPara(V,B,KLT<2?20:34,.5,{git:()=>k})});if(V.at!=null){V.ak=kl((t-V.at-.35)/1.1);V.cl=ys(.5,1.15,t-V.at)}
 if(V.at!=null&&t>V.at+1.9){e.remove();S.vr=null}}
/* kampa koyma: kesedeki altınlar sandığa dolar, kapak kapanır */
function vgnKamp(V,B,dt){const t=V.t,e=V.e;V.rk=0x6fffa0;V.pt=0;V.acik=t<2.15?1:1-ys(2.15,2.3,t);
 vgnBir(V,'in',.05,()=>{V.bas=t;vgnSay(V,V.n0);e.classList.add('a1');e.querySelector('.ad').textContent='Kampta güvende';e.querySelector('.sb').textContent=V.ad});
 vgnBir(V,'ak9',.35,()=>{const k=vgnKese(B);vgnPara(V,B,KLT<2?20:36,.5,{x:k[0],y:k[1],git:()=>[rr(-.4,.4)*V.s,V.y+V.s*.75]})});
 if(t>.9&&t<2.2)vgnSay(V,lp(V.n0,V.n0+V.n,kl((t-.9)/1.1)));
 vgnBir(V,'kap',2.28,()=>{vgnSay(V,V.n0+V.n);V.bas=t;e.classList.add('a4','g1');vgnVur(V,1);ses('gum');vgnCal('para',.5,.8)});
 vgnBir(V,'top',3.9,()=>{e.classList.add('git');V.at=t});if(V.at!=null){V.cl=ys(0,.4,t-V.at);if(t>V.at+.5){e.remove();S.vr=null}}}
function vgnCiz(){const V=S.vr;if(!V?.s||S.sev||S.kur)return;const B=vgnB(),t=V.t,Z=KAM.Z,f=V.kmp?1:kl(t/.6),cl=V.cl||0;if(cl<1){let p=B.p(V.x,V.y,VRD),s=V.s*(1-cl);
  if(f<1&&V.w0){const q=f*f*(3-2*f);p=p.map((v,i)=>lp(V.w0[i],v,q)+(i===1?sin(f*PI)*2.2:0));s*=lp(3.2,1,q)*Math.min(1,f*5)}
  const b=t-(V.bas??-9),ez=b<.55?Math.exp(-b*8)*cos(b*28)*.2:0,tr=V.tt!=null&&t-V.tt<.17&&!V.pt?sin((t-V.tt)*90)*.05*V.tg:(V.ger||0)*sin(t*80)*.045,pq=V.pt?t-V.pt:9,bs=pq<.5?Math.exp(-pq*8)*.16*cos(pq*25):0,ac=V.kmp?V.acik*1.15:V.pt||V.ac?(V.pt===undefined?0:1.12*(V.kt||V.ez||t-V.pt>.22?1:ys(0,.22,t-V.pt))):V.tt!=null?.035*V.tg:0;
  const M=nd([...B.R,...B.U,...B.F.map(v=>-v),...p],tr*V.s,Math.abs(tr)*V.s*.5,0,.46,-.3+(1-f)*9+sin(Z*1.1)*.09,tr*.8,s);for(let i=0;i<3;i++){M[i]*=1+ez+bs;M[3+i]*=1-ez-bs*1.5;M[6+i]*=1+ez+bs}
  const c=V.rk||0xffd27a,is=ac>.2?1:.15+(V.tg||0)*.2;BM=I;sdSan(M,SDT[V.kmp?'lig4':'gun'],V.kmp?'lig4':'gun',ac,0,is,c);pl(...B.p(V.x,V.y+V.s*1.6,VRD-.9),.9);
  /* ışık huzmeleri */if(f>=1&&(ac>.2||V.tg)&&!cl){const g=V.g||0,n=V.kt?9+g*3:7,y=V.y+V.s*.85,sz=V.pt?1:.35+(V.tg||0)*.15;for(let i=0;i<n;i++){const a=(i/(n-1)-.5)*(V.kt&&g>1?5.6:2.1)+sin(Z*.6+i)*.07,L=V.s*(3.1+g*.6+(V.ger||0)*1.2)*sz*(.75+.25*sin(Z*3+i*1.9));meyIz(B.p(V.x+sin(a)*L,y+cos(a)*L,VRD+.25),B.p(V.x+sin(a)*V.s*.1,y-V.s*.1,VRD+.25),V.s*(.34+g*.05),c,.5+g*.08+(V.ger||0)*.2)}}
  /* açılışta halka */for(const k of[V.ac?V.pt:null])if(k&&t-k<.5)meyIsik(...B.p(V.x,V.y+V.s,VRD-.3),V.s*(1+(t-k)*5),c,.55*(1-(t-k)/.5))}
 /* paralar */for(const q of V.c){if(q.git&&q.t<q.bk)continue;const m=nd(vgnM(B,q.x,q.y,q.d),0,0,0,q.r,q.r*.4,0,V.s*.2*q.s);if(q.k)ek('kure',m,1,.9,1,[0xff3a50,0x38b0ff,0x3adf80][Math.floor(q.w)%3],16);else{ek('sil',m,1.15,.2,1.15,0xffbf24,7);ek('sil',nd(m,0,-.02,0),.82,.25,.82,0xffe27a,6)}}}
{const _a=meyGucAdim;meyGucAdim=function(dt){_a(dt);vgnAdim(dt)};const _d=meyDokCiz;meyDokCiz=function(){_d();vgnCiz()}}
/* haritadan çıkınca ekranda kalmasın */
{const _a=adim;adim=function(dt){_a(dt);if(!S?.eh&&$('vrg'))$('vrg').remove()}}
/* kazanç: miktar hemen yazılır, gösterisi komutan patlayınca başlar */
ehGan=function(n,ne,e,pay=1){const o=S.eh,b=o.ben;if(n<=0)return;const rs=e?.rs,g=etkG();if(rs){if(g.rs>=4){pop('Bugünkü dört reis payını aldın, yarın yine gelir','#ffe2a0');return}g.rs=(g.rs||0)+1}
 const npc=!!e?.npc&&!MEYHZ&&!!G?.kyn,m=npc?vgnKat():1;b.gm+=n*m;o.gt=KAM.Z;const T=e?.T,u=T?.u?.[0],x=T?u.x:e?.x??S.T[0].x,z=T?u.z:e?.z??S.T[0].z;let es=null;
 if(npc&&(rs?pay>.03:Math.random()<EDS[e.tip]*Math.min(1,pay*1.2)))try{es=esVer(e.tip)}catch(x){console.error(x)}if(es)o.es9=(o.es9||0)+1;
 const bk=u?.oy==='hzn'&&u.olu>0?Math.max(.1,OLP+.05-(S.t-u.olu)):.25;let sr=null,sp=0;if(npc){const N=34;sr=Array.from({length:N},()=>cmSec(VRO));sr[N-5]=m;sp=rr(-.38,.38)}
 vgnEkle({n,m,sr,sp,sb:g.sb||0,es,ad:ne||(npc?`${e.ad} devrildi`:'Ganimet'),bk,w0:[x,meyY(x,z)+2.6,z]});o.fis={x,z,t:S.t+bk,n,rs};if(npc)kaydet()};
/* patlama anında yere saçılan altınlar yalnız gösteridir */
{const _a=meyGucAdim;meyGucAdim=function(dt){_a(dt);const f=S.eh?.fis;if(f&&S.t>=f.t){S.eh.fis=null;const L=S.cn?.length||0;gnFis(f.x,f.z,f.n,f.rs,null);for(const q of S.cn.slice(L))q.v=0}}}
gnKamp=function(n,f){if(MEYHZ||!G)return;const g=etkG(),n0=g.gn||0;g.gn=n0+n;kaydet();vgnEkle({kmp:1,n,m:1,n0,bk:0,ad:`${gnS(n)} ganimet hesabına girdi${f>0?`, ${f} tanesi lig payın`:''}`})};
document.head.append(Object.assign(document.createElement('style'),{textContent:`
#vrg{position:fixed;inset:0;z-index:60;pointer-events:none;--c:#ffc83a;text-align:center;color:#fff;animation:vgi .3s both}@keyframes vgi{from{opacity:0}}#vrg::before{content:'';position:absolute;inset:0;background:radial-gradient(62vmin 34vmin at 50% 52%,#1a0a02a0,#1a0a0200)}#vrg.git{opacity:0;transition:opacity .5s .25s}
#vrg .fl{position:absolute;inset:0;background:#fff6d8;opacity:0}#vrg>div{position:absolute;left:0;right:0}
#vrg .sy{top:36vh;opacity:0}#vrg.a1 .sy{opacity:1;animation:vgb .45s cubic-bezier(.2,2.1,.4,1)}@keyframes vgb{from{scale:.2;translate:0 -9vh}}
#vrg b{position:relative;display:inline-block;font:400 min(13vh,21vw)/1 Lalezar,sans-serif;padding:.14em .12em 0;color:#4a1804;-webkit-text-stroke:min(2.2vh,3.4vw) #4a1804;text-shadow:0 .08em 0 #240a02;paint-order:stroke;stroke-linejoin:round}@keyframes vgs{to{background-position:-90% 0,0 0}}
#vrg b::after{content:attr(data-t);position:absolute;inset:0;padding:inherit;-webkit-text-stroke:0 #0000;text-shadow:none;background:linear-gradient(100deg,#fff0 40%,#fff 50%,#fff0 60%) 130% 0/260% 100% no-repeat,linear-gradient(#fffce0 26%,#ffd83f 50%,#ff9a10 70%,#ffe27a 92%);-webkit-background-clip:text;background-clip:text;color:#0000;animation:vgs 1.9s linear infinite}#vrg.g3 b,#vrg.g4 b{font-size:min(18vh,27vw)}#vrg.g2 b{font-size:min(15vh,24vw)}
#vrg.a4:not(.g0) .sy{animation:vgk .6s cubic-bezier(.2,1.9,.4,1)}@keyframes vgk{0%{scale:1}22%{scale:.72}50%{scale:1.5;rotate:-4deg}}
#vrg .sr{top:52vh;height:74px;width:min(94vw,560px);margin:auto;overflow:hidden;border-radius:18px;background:#2a1006;box-shadow:0 0 0 4px #ffd35a,0 0 0 8px #6a2c0c,0 8px 26px #000a;opacity:0;scale:.6}#vrg.a2 .sr{opacity:1;scale:1;transition:.3s cubic-bezier(.2,1.8,.4,1)}#vrg.a4 .sr{opacity:0;scale:1.15;transition:.25s}
#vrg .sr::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#1a0802,#0000 26%,#0000 74%,#1a0802)}#vrg .sr>div{display:flex;width:max-content;will-change:transform}#vrg .sr span{flex:none;box-sizing:border-box;width:${VRG-6}px;height:62px;margin:6px 3px;border-radius:12px;display:grid;place-items:center;padding-top:6px;font:400 36px/1 Lalezar,sans-serif;background:var(--c);box-shadow:inset 0 -6px 0 #0004,inset 0 3px 0 #fff6;text-shadow:0 2px 0 #0006}
#vrg .sr u{position:absolute;z-index:2;left:50%;top:-3px;margin-left:-14px;border:14px solid #0000;border-top:24px solid #fff;border-bottom:0;filter:drop-shadow(0 2px 2px #000);transform-origin:50% 0}#vrg.a3 .sr span:not(.s){opacity:.28;transition:.15s}#vrg .sr .s{position:relative;z-index:1;animation:vgz .42s cubic-bezier(.2,2.2,.4,1);outline:4px solid #fff}@keyframes vgz{from{scale:.7}50%{scale:1.15}}
#vrg .ad{top:calc(36vh + min(17vh,26vw));font:400 min(6.4vh,9.5vw)/1.1 Lalezar,sans-serif;color:#fff;text-shadow:0 3px 0 #3a1404,0 0 18px var(--c),0 0 40px var(--c);opacity:0}#vrg.g2 .ad,#vrg.g3 .ad,#vrg.g4 .ad{top:calc(36vh + min(21vh,32vw))}#vrg.a4 .ad,#vrg.a5 .ad{opacity:1;animation:vgb .5s .12s cubic-bezier(.2,2,.4,1) backwards}#vrg.a5 .ad{animation-name:vgb5}@keyframes vgb5{from{scale:.4}}
#vrg .sb{top:calc(36vh + min(30vh,44vw));font:600 16px/1.4 Vazirmatn,sans-serif;text-shadow:0 1px 3px #000,0 0 8px #000;opacity:0}#vrg.a4 .sb{opacity:1;transition:.3s .2s}#vrg .sb span{display:block;margin-top:3px;color:#ffe08a}#vrg .sb i{display:inline-block;width:12px;height:12px;border-radius:50%;margin-right:4px;background:#0008;box-shadow:0 0 0 2px #ffd35a;vertical-align:-1px}#vrg .sb i.d{background:#ffd35a}
#vrg.g3 .sy,#vrg.g4 .sy{filter:drop-shadow(0 0 22px var(--c))}@media(prefers-reduced-motion:reduce){#vrg b{animation:none}}`}));
