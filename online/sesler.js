/* Sesler: kayıtlı müzik, ortam, küçük sesler ve konuşma mırıltısı. Veri sv_*.js dosyalarında, gerekince iner.
   Sahne ne istediğini ssDurum'da söyler, seviyeler oraya yavaşça kayar. */
const SSP={"altin":[0.12,0.4731],"para":[0.6531,0.3192],"kumas":[1.0323,0.5858],"kumas2":[1.6781,0.3554],"cuval":[2.0934,0.4088],"kapi":[2.5622,0.8891],"ors":[3.5113,1.1014],"kl1":[4.6727,0.6014],"kl2":[5.334,0.6014],"kl3":[5.9954,0.2061],"deve1":[6.2615,1.5014],"deve2":[7.8228,1.3014],"baykus":[9.1842,0.8395],"davul":[10.0837,0.9],"ha":[11.0437,0.2748],"he":[11.3785,0.286],"hi":[11.7244,0.2863],"ho":[12.0708,0.3],"hu":[12.4512,0.3],"hl":[12.8316,0.3],"hm":[13.1921,0.2611],"hn":[13.5132,0.3],"hr":[13.8936,0.3],"hv":[14.274,0.3],"hy":[14.642,0.2998],"hz":[15.0018,0.294],"hs":[15.3558,0.3],"hş":[15.7253,0.3]},
SSH={kalabalik:20,circir:11,ates:14,yuruyus:9.92,ruzgar:6},/* ortam seslerinin tizi kısılır: telefon hoparlöründe kulağı yoran orası */SSF={circir:3000,ruzgar:1100,yuruyus:3500,ates:5000,kalabalik:5200},SSM=['sari','gesi','dere','cecen'],
SSA={muz:1,kon:1},SS={b:{},yuk:{},ham:{},o:{},g:null,m:null,bek:null,pos:{},d:null,al:0,kb:0,krt:0,ic:null,kl:null,vr:null};
for(const k of['muz','kon'])try{SSA[k]=localStorage.getItem('ipek-'+k)==='0'?0:1}catch(e){}
function ssVeri(ad,b){SS.ham[ad]=b;ssCoz(ad)}
const ssIste=d=>{if(SS.yuk[d])return;SS.yuk[d]=1;const s=document.createElement('script');s.src=`sv_${d}.js?v=${d==='savas'?2:1}`;s.onerror=()=>{s.remove();setTimeout(()=>SS.yuk[d]=0,20000)};document.head.append(s)};
/* sıkışık veriyi açar. Müzik uzun: bellekte yalnız çalan durur */
function ssCoz(ad){if(!ak||!SS.ham[ad]||SS.b[ad]||SS.cz?.[ad])return;(SS.cz??={})[ad]=1;const s=atob(SS.ham[ad]),u=new Uint8Array(s.length);for(let i=0;i<u.length;i++)u[i]=s.charCodeAt(i);
 ak.decodeAudioData(u.buffer,b=>{SS.cz[ad]=0;SS.b[ad]=b;if(ad==='kucuk'){/* çözücü başa sessizlik ekleyebilir: baştaki işaret atışından kaymayı bul */const d=b.getChannelData(0);let i=0;while(i<b.sampleRate*.2&&Math.abs(d[i])<.35)i++;SS.kay=i<b.sampleRate*.2?i/b.sampleRate-.05:0}},()=>{SS.cz[ad]=0})}
function ssAc(){if(!sesli)return 0;try{if(!ak){if(!navigator.userActivation?.hasBeenActive)return 0;ak=new AudioContext()}if(ak.state==='suspended'&&!document.hidden)ak.resume();if(SS.ak!==ak){SS.ak=ak;SS.g=ak.createGain();SS.gm=ak.createGain();SS.gk=ak.createGain();SS.g.gain.value=SS.gm.gain.value=SS.gk.gain.value=1.5;const c=ak.createDynamicsCompressor();c.threshold.value=-12;c.ratio.value=4;SS.gm.connect(c);SS.gk.connect(c);SS.g.connect(c).connect(ak.destination);SS.o={};SS.m=null;for(const k in SS.ham)ssCoz(k)}ssIste('kucuk');return 1}catch(e){return 0}}
for(const t of['pointerdown','keydown','touchend'])addEventListener(t,ssAc,{passive:true,capture:true});
/* küçük ses: v şiddet, r hız, t gecikme */
function ssCal(k,v=.5,r=1,t=0,cik){const b=SS.b.kucuk,p=SSP[k];if(!b||!p||!sesli)return null;const s=ak.createBufferSource(),g=ak.createGain();s.buffer=b;s.playbackRate.value=r;g.gain.value=v;s.connect(g).connect(cik||SS.g);s.start(ak.currentTime+t,p[0]+SS.kay,p[1]);return[s,g]}
/* ortam: dikişsiz halka, sesi sahneye göre kayar */
function ssOrt(ad,v,s=.7){let o=SS.o[ad];if(!o){if(v<.005)return;if(!SS.b[ad]){ssIste('ortam');ssCoz(ad);return}const q=ak.createBufferSource(),f=ak.createBiquadFilter(),g=ak.createGain();q.buffer=SS.b[ad];q.loop=true;q.loopStart=.1;q.loopEnd=.1+SSH[ad];f.type='lowpass';f.frequency.value=SSF[ad]||6000;g.gain.value=0;q.connect(f).connect(g).connect(SS.g);q.start(0,.1+Math.random()*3);o=SS.o[ad]={q,f,g,v:0}}
 if(Math.abs(o.v-v)>.004||!v&&o.v){o.v=v;o.g.gain.setTargetAtTime(v,ak.currentTime,s)}if(!v){if((o.sus=(o.sus||0)+1)>40){o.q.stop();o.g.disconnect();delete SS.o[ad]}}else o.sus=0}
/* müzik: parça değişince eskisi söner, yenisi kaldığı yerden girer; bitince biraz sessizlik */
function ssMuz(ad,v,dt){let m=SS.m;if(m&&m.ad!==ad){if(SS.ist!==ad){SS.ist=ad;SS.istT=0}SS.istT+=dt;if(SS.istT<(ad==='cecen'||m.ad==='cecen'?.1:1.1)){return}
  const s=m.s,g=m.g,e=m.ad;g.gain.cancelScheduledValues(ak.currentTime);g.gain.setTargetAtTime(0,ak.currentTime,.5);SS.pos[e]=e==='cecen'?0:(m.p+ak.currentTime-m.t0)%m.d;s.onended=null;setTimeout(()=>{try{s.stop();g.disconnect()}catch(x){}if(SS.m?.ad!==e)delete SS.b[e]},2600);m=SS.m=null}
 SS.ist=ad;if(!ad)return;if(!m){if(v<.01)return;if(SS.bek?.ad===ad&&ak.currentTime<SS.bek.t)return;const b=SS.b[ad];if(!b){ssIste(ad);ssCoz(ad);return}
  const s=ak.createBufferSource(),g=ak.createGain(),p=Math.min(SS.pos[ad]||0,b.duration-8);s.buffer=b;g.gain.value=0;s.connect(g).connect(SS.gm);s.start(0,Math.max(0,p));m=SS.m={ad,s,g,v:0,t0:ak.currentTime,p:Math.max(0,p),d:b.duration};s.onended=()=>{if(SS.m!==m)return;SS.m=null;SS.pos[ad]=0;SS.bek={ad,t:ak.currentTime+(ad==='cecen'?0:rr(9,20))};g.disconnect()}}
 if(Math.abs(m.v-v)>.004){m.g.gain.setTargetAtTime(v,ak.currentTime,v<m.v?.35:.9);m.v=v}}
/* yakındaki kalabalık: her kişi uzaklığı kadar sayılır */
const ssHalk=()=>{let n=0;for(const w of HALK){const d=Math.hypot(w.x-P.x,w.z-P.z);if(d<24)n+=1-d/24}return n};
const SSCUE={seher:['sari',.34],gece:['gesi',.34],carsi:['dere',.3,.36],kuyu:['',0],veda:['sari',.4],ad:['sari',.5],panayir:['cecen',.26,.6]};
/* sahnenin istediği sesler. m müzik, v şiddeti, k kalabalık, y yürüyüş, r rüzgâr, c cırcır, a ateş */
function ssDurum(){const n=geceMi(),d={m:'',v:0,k:0,y:0,r:0,c:0,a:0,b:0},cq=MZ.cue&&SSCUE[MZ.cue];
 if(typeof MNU!=='undefined'&&MNU){d.m='sari';d.v=.5}
 else if(cq){[d.m,d.v]=cq;d.k=cq[2]||0}
 else if(GR)d.v=0;
 else if(mod==='savas'){d.m='cecen';d.v=.5;d.k=.18;d.y=.1}
 else if(TVS){d.m='cecen';d.v=.24;d.k=.4}
 else if(IC){d.m=n?'gesi':'dere';d.v=.3;d.k=(IC.t2.startsWith('han')?.18:.05)*(n&&IC.t2!=='han'?0:1);d.b=IC.t2.startsWith('han')?0:1;if(IC.t2==='demir'||IC.t2==='camci'||IC.t2==='cayci')d.a=.16;else if(IC.t2==='han')d.a=.08}
 else if(mod==='harita'){const g=H.git&&!kilit;if(H.kamp){d.m='gesi';d.v=.6;d.a=.2;d.c=.06}else{d.m=n?'gesi':'sari';d.v=g?.6:.52;d.y=g?.06+.01*Math.min(8,G.hay.length):0;d.r=.06;d.c=n?.045:0}}
 else if(mod==='sehir'){d.m=n?'gesi':'dere';d.v=n?.52:.44;d.k=Math.min(.34,.03+ssHalk()*.036)*(n?.6:1);d.c=n?.045:0;if(KL)d.k=Math.min(.34,d.k+.05);if(KG)d.y=.1}
 else if(mod==='yer'){d.m=n?'gesi':'sari';d.v=.52;d.k=YR?.ys||YR?.pl?.sur?(n?.03:.1):0;d.r=.05;d.c=n?.045:0}
 /* pazarlıkta herkes geri çekilir, söz öne çıkar */
 if(PZ||KL?.c&&(KL.c.ph==='dur'||KL.c.ph==='al')){d.v*=.5;d.k*=.5}else if(kilit&&!$('kart').hidden){d.v*=.75;d.k*=.75}
 return d}
let ssT=0;function ssAdim(){const n=performance.now(),dt=Math.min(1,(n-ssT)/1000);ssT=n;if(document.hidden||!ak)return;if(!sesli){if(ak.state==='running')ak.suspend();return}if(!G||!ssAc()||ak.state!=='running')return;
 const d=ssDurum();SS.d=d;if(ak.currentTime<SS.kb){d.v*=.7;d.k*=.7}
 ssMuz(SSA.muz?d.m:'',d.v,dt);ssOrt('kalabalik',d.k);if(SS.o.kalabalik)SS.o.kalabalik.f.frequency.setTargetAtTime(d.b?650:5200,ak.currentTime,.3);ssOrt('yuruyus',d.y,.35);ssOrt('ruzgar',d.r);ssOrt('circir',d.c);ssOrt('ates',d.a);
 if(SS.krt&&$('kart').hidden)ssSus();
 if(IC!==SS.ic){if(IC&&!SS.ic||!IC&&SS.ic)ssCal('kapi',.4);SS.ic=IC}
 if(KL!==SS.kl){if(KL)ssCal('kumas',.5);SS.kl=KL}
 if(VRS!==SS.vr){if(VRS?.ad?.some?.(a=>a.m))ssCal(VRS.ad.some(a=>['kumas','ipek','hali','yun'].includes(a.m))?'kumas2':'cuval',.45,1,1);SS.vr=VRS}}
setInterval(()=>{try{ssAdim()}catch(e){if(!SS.ht){SS.ht=1;console.warn('ses',e.message)}}},150);
/* konuşma: söz uzunsa uzun, kısaysa kısa mırıltı. Soruda yukarı, cümle sonunda aşağı biter */
function ssSus(){if(SS.k){const g=SS.k;SS.k=null;g.gain.setTargetAtTime(0,ak.currentTime,.03);setTimeout(()=>g.disconnect(),250)}SS.kb=0;SS.krt=0}
function ssPlan(t,oran=1){const s=t.toLocaleLowerCase('tr').replace(/[“”‘’"()]/g,''),L=[];let z=.05,i=0;const h=.082,ES={ı:'i',ö:'o',ü:'u',â:'a',î:'i',û:'u'};
 for(const c of s){const j=i++;if(c===' '){z+=h*.35;if(z>5.2)break;continue}if(c===','){z+=h*2;continue}if('.!?…:'.includes(c)){z+=.3;continue}const u=ES[c]||c,sl='aeiou'.includes(u);if(!sl&&!'lmnrvyszş'.includes(u))continue;
  let b=j;while(b<s.length&&!'.!?…'.includes(s[b]))b++;const e=(1+.06*sin(j*.8)+(Math.random()-.5)*.05)*(b-j<6?s[b]==='?'?1.14:.93:1)*oran;L.push([z,'h'+u,sl?1:.3,e]);z+=h*(sl?1.25:.45)}
 return{L,s:L.length?L[L.length-1][0]+.25:0}}
function ssKon(t,kim=''){if(!SSA.kon||!sesli||!t||!SS.b.kucuk||ak.state!=='running')return 0;ssSus();let k=0;for(const c of String(kim))k=(k*31+c.charCodeAt(0))%997;const p=ssPlan(t,.96+(k%9)*.01);if(!p.s)return 0;
 const g=SS.k=ak.createGain();g.gain.value=.38;g.connect(SS.gk);for(const[z,h,v,e]of p.L){const q=ssCal(h,0,e,z,g);if(!q)break;const n=ak.currentTime+z,x=SSP[h][1]/e,w=Math.min(.19,x-.01),a=q[1].gain;a.setValueAtTime(0,n);a.linearRampToValueAtTime(v,n+.022);a.setValueAtTime(v,n+w*.45);a.linearRampToValueAtTime(0,n+w)}
 SS.kb=ak.currentTime+p.s;return p.s}
/* kartta yalnız söylenen söz mırıldanır; anlatım sessizdir */
function ssKart(t){ssSus();const q=[...t.matchAll(/“([^”]*)”?/g)].map(m=>m[1]).join(' ')||(PZ?t:''),s=ssKon(q,KN?.id||'');if(s){SS.krt=1;konusT=KAM.Z+s}}
/* eski düdüklerin yerine kayıtlı sesler; dosya inmediyse eskisi çalar */
{const o=ses,son={};ses=function(t,a){if(!sesli)return;const b=SS.b.kucuk;if(!b||!ak||ak.state!=='running')return o(t,a);const sv=mod==='savas',r=rr(.94,1.07),E={altin:()=>ssCal('altin',.42,r),para:()=>ssCal('para',.5,r),davul:()=>ssCal('davul',.55),deve:()=>ssCal(Math.random()<.5?'deve1':'deve2',.42,r),baykus:()=>ssCal('baykus',.14),cirt:()=>ssCal('kumas2',.5,r),
  celik:()=>sv?ssCal(sec(['kl1','kl2','kl3']),.38,r):ssCal('ors',.42,r),vur:()=>sv?ssCal(sec(['kl1','kl2','cuval']),.34,r):ssCal('cuval',.45,r),nal:()=>SS.o.yuruyus?.v>.05||o(t,a)}[t];
  if(!E)return o(t,a);const n=performance.now();if(n-(son[t]||0)<(t==='celik'?110:120))return;son[t]=n;E()}}
/* filmdeki dosyasız müzik sustu, yerine aynı kayıtlar çalar */
{const o=mzAdim;mzAdim=function(){if(MZ.cue&&SSCUE[MZ.cue])return;o()}}
/* ayar düğmeleri */
function ssAyar(k){SSA[k]=SSA[k]?0:1;try{localStorage.setItem('ipek-'+k,SSA[k])}catch(e){}if(k==='kon'){ssSus();ssKon('Hoş geldin kervancı!')}ses('tik')}
EY.ssm=()=>{ssAyar('muz');panelCiz()};EY.ssk=()=>{ssAyar('kon');panelCiz()};YAY.ssm=()=>{ssAyar('muz');mnCiz('ayar')};YAY.ssk=()=>{ssAyar('kon');mnCiz('ayar')};
