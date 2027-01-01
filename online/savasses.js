/* Savaş sesleri ve hücum gösterisi (3012M). destek.js'ten sonra. Kayıtlar sv_savas.js içinde, savaşa girince iner */
let SVSP={},SVK=null;
Object.assign(SSF,{dortnal:4200,ordu:3600,kavga:2600});
/* tek ses: v şiddet, r hız, t gecikme, y yer {v,p,f} (svsYer) */
function svs(k,v=.5,r=1,t=0,y){if(window.SVLG)SVLG.push([S?.t,k,v*(y?y.v:1),r,t,y?y.p:0,y?y.f:2e4]);const b=SS.b.svk;if(!b||!sesli||!ak||ak.state!=='running')return 0;if(SVK===null){/* çözücü başa sessizlik ekleyebilir: işaret atışını bul */const d=b.getChannelData(0);let i=0;while(i<b.sampleRate*.2&&Math.abs(d[i])<.35)i++;SVK=i<b.sampleRate*.2?i/b.sampleRate-.05:0}
 const p=SVSP[k];if(!p)return 0;const s=ak.createBufferSource(),g=ak.createGain();s.buffer=b;s.playbackRate.value=r;g.gain.value=v*(y?y.v:1);let e=s.connect(g);if(y){if(y.f<9000){const f=ak.createBiquadFilter();f.type='lowpass';f.frequency.value=y.f;e=e.connect(f)}if(ak.createStereoPanner){const q=ak.createStereoPanner();q.pan.value=y.p;e=e.connect(q)}}e.connect(SS.g);s.start(ak.currentTime+Math.max(0,t),p[0]+SVK,p[1]);return 1}
/* yerine göre: uzaktaki kısık ve boğuk, sağdaki sağdan */
function svsYer(x,z){const a=x-P.x,b=z-P.z,d=Math.hypot(a,b),c=cos(P.az),s=sin(P.az);return{d,v:1/(1+Math.pow(d/10,1.7)),p:kl((a*c-b*s)/(d+5)*.75,-.7,.7),f:Math.max(900,15000*Math.exp(-d/13))}}
/* aynı türden sesler üst üste yığılmasın: önce yakındaki duyulur */
const SVA={};function svAra(k,ms){const n=performance.now();if(!window.SVLG){if(n-(SVA[k]||-1e4)<ms)return 0;SVA[k]=n;return 1}if((S.t-(SVA[k]??-99))*1000<ms&&S.t>=SVA[k])return 0;SVA[k]=S.t;return 1}
const svCes=(k,n)=>{let i=ri(1,n);if(i===SVA['_'+k])i=i%n+1;SVA['_'+k]=i;return k+i},svUy=()=>mod==='meydan'&&S?.tk||typeof KVS!=='undefined'&&!!KVS;
const svSlh=u=>u.t==='sen'?u.sw||'kilic':u.t==='miz'?'miz':u.w1?u.t==='atli'?'miz':'balta':'kilic';
/* silahın değdiği an: iki kılıç hareketinden ilki geç, ikincisi erken iner (karelerden ölçüldü) */
function svGec(u,cd){const w=svSlh(u),s=u.t==='sen'?.72:.66;return Math.min(w==='kargi'?.34:u.t==='okcu'?.12:s*((Math.floor(u.vt*7)&1)?.29:.41),(cd||1)*.55)}
function svKur(T,u,D,h,g,M,b8){const d=svGec(u,u.cd),y=svsYer(u.x,u.z),ben=T.ben&&u.t==='sen';(S.svq??=[]).push({z:S.t+d,T,u,D,h,g,M,b8});
 if(y.d<20&&(ben||svAra('sav',420))){const a=u.t==='sen'||svSlh(u)==='balta'||u.k>1;svs(svCes(a?'w':'s',3),(ben?.8:.38),rr(.92,1.08),Math.max(0,d-(a?.14:.1)),y)}}
/* sırası gelen darbeler: hasar, kıvılcım, sarsıntı ve ses hep birlikte */
function svKuy(){const L=S?.svq;if(!L?.length)return;if(S.bit||S.sev){S.svq=[];return}S.svq=L.filter(q=>{if(!q.fx&&S.t>=q.z-.09){q.fx=1;if(!q.u.olu&&meyYak(q.u.x,q.u.z,24))meyFx('sav',q.u.x,q.u.z,q.T.ben?0xffeec4:0xd4dcde,(q.M.m?1.7:1.25)*q.b8,.22,{ry:q.u.ry,y:(q.M.m?1.9:1.15)*q.b8,eg:rr(-1,1)*q.b8})}if(S.t<q.z)return 1;if(q.u.olu||q.T.olu)return 0;let h=q.h;if(h.olu)h=q.D.u.find(o=>!o.olu&&Math.hypot(o.x-q.u.x,o.z-q.u.z)<q.M.y+1);if(!h)return 0;const c0=h.can;meyVur(q.T,q.u,q.D,h,q.g);svVurus(q,h,c0);return 0})}
{const _a=meyAdim;meyAdim=function(dt){_a(dt);if(S?.tk)svKuy()}}
function svVurus(q,h,c0){const u=q.u,y=svsYer(h.x,h.z);if(y.d>26)return;const ben=q.T.ben&&u.t==='sen'||q.D.ben&&h.t==='sen',w=svSlh(u),r=rr(.94,1.06),on=cos(Math.atan2(u.x-h.x,u.z-h.z)-h.ry)>.25,kal=h.t==='yaya'&&!h.w1&&on;
 const cel=!kal&&(w==='kilic'||w==='balta')&&on&&Math.random()<(h.t==='sen'?.7:.45);if(y.d<20&&(kal||cel))kivil(h.x,meyY(h.x,h.z)+1.3,h.z,ben?5:3);
 if(!ben&&!svAra('vur',y.d<9?rr(170,300):rr(320,520)))return;const v=ben?1:.55*(u.k>1?1.15:1);
 if(kal)svs(svCes('t',3),v,r*(u.t==='sen'?.86:1),0,y);else if(w==='miz'||w==='kargi')svs(svCes('m',2),v,r*(w==='kargi'?.85:1),0,y);else if(w==='balta')svs(svCes('b',3),v*.85,r,0,y);else if(u.t==='sen'&&cel)svs(svCes('g',3),v*.8,r,0,y);else if(cel)svs(svCes('k',7),v,r,0,y);
 if(!kal&&!cel||u.t==='sen')svs(svCes('e',3),v*(u.t==='sen'?.8:.9),r*(u.t==='sen'||u.k>1?.82:1),.004,y);
 if(h.can<c0&&!h.olu){if(q.D.ben&&h.t==='sen'){if(svAra('ben',2600))svs(svCes('p',4),.7,.95,.05,y)}else if(Math.random()<.2&&svAra('aci',1300))svs(svCes('p',4),.6,rr(.88,1.12),.05,y)}}
/* yay: gerilir, bırakılır, ok saplanır */
function svOkAt(u,guc){const y=svsYer(u.x,u.z);if(y.d>24||!(u.t==='sen'||svAra('yay',guc?110:380)))return;svs(svCes('y',3),guc?.9:u.t==='sen'?.8:.5,guc?.86:rr(.94,1.08),0,y)}
function svOkVur(h,n){const y=svsYer(h.x,h.z);if(y.d>24||!svAra('okv',n===2?700:330))return;if(n===1)svs(svCes('t',3),.5,rr(1.12,1.25),0,y);svs(svCes('o',3),n===2?.3:.5,n===2?rr(.75,.85):rr(.94,1.08),0,y)}
{const _v=meyVur;meyVur=function(A,u,T,h,g,ok){const c0=h?.can;_v(A,u,T,h,g,ok);if(ok&&h&&h.can<c0&&S.t)svOkVur(h,0)}}
/* düşen asker: son ses, sonra yere çarpma. At da kişner */
{const _o=meyOldu;meyOldu=function(T,h,u){_o(T,h,u);const y=svsYer(h.x,h.z);if(y.d>28)return;if(svAra('olum',650))svs(svCes('d',4),h.t==='sen'?.95:.75,h.k>1?.84:rr(.9,1.1),.03,y);svs(svCes('e',3),.5,.72,h.k>1?1.1:.62,y);if(MEYT[h.t].m&&svAra('at',1500))svs('a'+ri(1,2),.7,rr(.86,.95),.1,y)}}
{const o=ses,son={},M={celik:[140,()=>svs(svCes('g',3),.7,rr(.94,1.06))],vur:[140,()=>Math.random()<.5?svs(svCes('k',7),.7,rr(.94,1.06)):svs(svCes('e',3),.8,rr(.9,1.05))],ok:[110,()=>svs(svCes('y',3),.7,rr(.94,1.08))],gum:[220,()=>svs('b2',.8,.7)&&svs('e2',.9,.6)],nara:[900,()=>svs('n1',1,rr(.97,1.03))],nal:[400,()=>1],at:[1800,()=>svs('a'+ri(1,2),.75,rr(.94,1.06))]};
 ses=function(t,a){const q=svUy()&&M[t];if(!q||!SS.b.svk||!sesli)return o(t,a);const n=performance.now();if(n-(son[t]||-1e4)<q[0])return;son[t]=n;if(!q[1]())o(t,a)}}
/* ordunun yürüyüşü, nal ve uzaktan kavga: yakındaki asker sayısına göre yükselir */
function svHal(){const d={a:0,y:0,k:0};if(mod==='meydan'&&S?.tk&&!S.kur&&!S.sh){const b=S.T[0];for(const T of S.T){if(T.olu)continue;const m=1-Math.hypot(T.x-b.x,T.z-b.z)/46;if(m<=0)continue;for(const u of T.u){if(u.olu)continue;const n=u.k>1?3:1;if(u.t==='sen'||u.t==='atli'){if(u.w>.35)d.a+=(T.ben&&u.t==='sen'?3:n)*m*u.w}else if(u.w>.25)d.y+=n*m*u.w;if(S.t-(u.vt??-9)<1.2&&u.t!=='okcu')d.k+=n*m}}}
 else if(mod==='yer'&&typeof biniyor==='function'&&biniyor()&&P.w>.2)d.a=3.4*P.w;return d}
{const _a=ssAdim;ssAdim=function(){_a();if(document.hidden||!ak||!sesli||ak.state!=='running'||!G)return;const sv=svUy(),at=mod==='yer'&&typeof biniyor==='function'&&biniyor();if(sv||at)ssIste('savas');svDvl();if(!sv&&!at&&!SS.o.dortnal&&!SS.o.ordu&&!SS.o.kavga)return;const d=svHal(),v=(n,k,m)=>n<.15?0:+(m*(1-Math.exp(-n/k))).toFixed(3);for(const[ad,q]of[['dortnal',v(d.a,6,.62)],['ordu',v(d.y,7,.5)],['kavga',v(d.k,14,.3)]])if(SS.b[ad]||SS.o[ad])ssOrt(ad,q,.22);else ssCoz(ad)}}
/* savaş davulu: iki katman aynı anda çalar, kavga kızıştıkça sakin olan yerini serte bırakır */
let SVSD=null,SVSI=0;
function svDvl(){const ac=mod==='meydan'&&S?.tk&&!(typeof MNU!=='undefined'&&MNU)&&!GR&&!MZ.cue&&SSA.muz&&!S.sev&&!S.bit;if(SVSD&&SVSD.ak!==ak)SVSD=null;if(!ac){if(SVSD){const q=SVSD;SVSD=null;for(const o of q.L){o.g.gain.setTargetAtTime(0,ak.currentTime,.45);o.s.stop(ak.currentTime+3)}}SVSI=0;return}
 if(!SS.b.dvl1||!SS.b.dvl2){ssCoz('dvl1');ssCoz('dvl2');return}if(!SVSD){const t=ak.currentTime+.08;SVSD={ak,L:['dvl1','dvl2'].map(k=>{const s=ak.createBufferSource(),g=ak.createGain();s.buffer=SS.b[k];s.loop=true;s.loopStart=.3;s.loopEnd=.3+SSH[k];g.gain.value=0;s.connect(g).connect(SS.gm);s.start(t,.35);return{s,g}})}}
 const h=S.kur?0:kl((svHal().k-4)/30+(S.t-(S.hcz??-99)<6?.5:0)+(S.T[0].u[0]?.can<S.T[0].u[0]?.mx*.3?.25:0));SVSI+=(h-SVSI)*(h>SVSI?.12:.03);const v=S.kur?.26:.34;SVSD.L[0].g.gain.setTargetAtTime(v*(1-.65*SVSI),ak.currentTime,.3);SVSD.L[1].g.gain.setTargetAtTime(v*1.15*SVSI,ak.currentTime,.3)}
{const _d=ssDurum;ssDurum=function(){const d=_d();if(mod==='meydan'&&S?.tk&&!(typeof MNU!=='undefined'&&MNU)&&!GR&&!MZ.cue){d.m='';d.v=0;d.r=.05}return d}}
/* ---------- hücum ve toplanma: ne dediğin meydanda görünür, duyulur ---------- */
function hcGor(T,k){S.hcg=(S.hcg||[]).filter(q=>q.T!==T);S.hcg.push({T,k,t:S.t});const h=k==='h';for(const u of T.u){if(u.olu||h&&(u.t==='sen'?0:slM(u).ok))continue;u.rn=[h?0xffa040:0x7fd0ff,S.t,.7];if(meyYak(u.x,u.z,30))meyToz(u.x,u.z,h?1.1:.6,h?7:3)}
 if(!T.ben)return;T.u[0].vt=S.t;meySars(h?.2:.08);const e=$('mey');if(e){$('hcy')?.remove();e.insertAdjacentHTML('beforeend',`<div id="hcy" class="${k}"><b>${h?'Hücum!':'Toplan!'}</b></div>`);const q=$('hcy');setTimeout(()=>q.remove(),1150)}
 if(h){ses('nara');svs('n2',.6,.94,.22);svs('a1',.4,rr(.94,1.04),.5);meyGur(.6,.8);meyGur(.45,1,.28);S.hcz=S.t}else{meyGur(.45,1.25);meyGur(.45,1.25,.17);svs('t1',.6,.8,.05);svs('t2',.6,.8,.22)}}
{const _h=meyHcm;meyHcm=function(T,en){const v=T.hcm,r=_h(T,en);if(r&&!v&&(T.ben||meyYak(T.x,T.z,34)))hcGor(T,'h');return r}}
EY.mhc=()=>{const T=S?.T?.[0];if(!T||S.bit||kilit||S.kur)return;if(T.hcm){T.hcm=0;return hcGor(T,'g')}if(!meyHcm(T))pop(meyYkn(T)?'Yakında düşman yok':'Hücum edecek askerin kalmadı','#ffe2a0')};
{const _c=meyCiz;meyCiz=function(){_c();if(!S||S.kur)return;S.hcg=(S.hcg||[]).filter(q=>S.t-q.t<1.5);
 for(const{T,k,t}of S.hcg){const u=(S.t-t)/1.4,y=x=>meyY(...x);if(u>1)continue;if(k==='h'){for(const g of[0,.16]){const v=kl((u-g)/.7);if(v>0&&v<1)meyDalga(T.x,T.z,2+16*Math.sqrt(v),g?0xffa030:0xf04a18,(1-v)*.95,.8,.3)}
   /* yerde ileri akan oklar */const H=T.hcH&&meyVar(T.hcH)?T.hcH:null,a=H?Math.atan2(H.x-T.x,H.z-T.z):T.ry,s=sin(a),c=cos(a);if(T.ben)for(let j=0;j<5;j++){const d=5+j*3+u*9,al=kl(u*6)*kl((1-u)*2.4)*kl((d-4)/3)*(.95-j*.13),w=2.1-j*.16,p=(f,l)=>{const X=T.x+s*f+c*l,Z=T.z+c*f-s*l;return[X,meyY(X,Z)+.35,Z]};for(const e of[-1,1])meyIz(p(d-1.5,e*w),p(d,0),.55,0xff4a10,al,.8)}}
  else{const v=kl(u/.75);if(v<1)meyDalga(T.x,T.z,3+14*(1-v)*(1-v),0x2f8fe0,kl(v*5)*.9,.75,.45);if(v<1&&T.ben)for(const q of T.u)if(!q.olu&&q.t!=='sen'){const f=kl(v*1.5),g=Math.max(0,f-.45),p=e=>{const X=lp(q.x,T.x,e*.8),Z=lp(q.z,T.z,e*.8);return[X,meyY(X,Z)+.7,Z]};meyIz(p(g),p(f),.3,0x7fd0ff,(1-v)*.9)}}}
 /* koşan askerin ardında iz */for(const T of S.T)if(T.hcm&&!T.olu&&meyYak(T.x,T.z,32))for(const u of T.u){if(u.olu||u.t==='sen'||u.w<.5||slM(u).ok)continue;const L=(MEYT[u.t].m?3.4:2.2)*u.w,b=u.k>1?1.4:1,x=u.x-sin(u.ry)*L,z=u.z-cos(u.ry)*L;for(const h9 of[.6,1.15])meyIz([x,meyY(x,z)+h9*b,z],[u.x,meyY(u.x,u.z)+h9*b,u.z],.26*b,T.yan?0xffc060:0xff7050,.5*u.w)}}}
/* bakış bir an askerin peşinden atılır */
{const _k=kamera;kamera=function(dt){const t=mod==='meydan'&&S?.hcz?(S.t-S.hcz)/1.1:9;if(!(t>=0&&t<1))return _k(dt);const u0=P.uz;P.uz=(u0||1)*(1-.16*sin(t*PI));try{return _k(dt)}finally{P.uz=u0}}}
