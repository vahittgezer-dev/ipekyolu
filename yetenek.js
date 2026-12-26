/* Yetenekler: puan görünür dursun, basınca hissedilsin, oyunda işe yaradığı anda görünsün.
   Her dalın ilk puanı oyunda yeni bir düğme açar (günde bir kere). G.yt = {dil,yol,lid: son gün, k:{dil,yol,guc,lid: toplam kazandırdığı}} */
const YTH={tic:{k:'dil',ad:'Tatlı dil',c:'#ffb52e',h:0xffb52e,ne:t=>`Günde bir kere yanlış lafını toparlar, fiyatı da %${Math.round(3+t*.6)} çeker`,kz:v=>`Dilin bugüne dek ${s8(Math.round(v))} altın kazandırdı`},
 guc:{k:'guc',ad:'Nara',c:'#ff6a4a',h:0xff6a4a,ne:t=>`Kavgada bir kere: askerlerin canlanır, ${y1(4+t*.3)} saniye hızlı vurur`,kz:v=>`Omzun düşmana ${s8(Math.round(v))} fazla hasar verdirdi`},
 lid:{k:'lid',ad:'Türkü',c:'#ff7ba8',h:0xff7ba8,ne:t=>`Kampta günde bir kere: herkes %${20+t*4} iyileşir, hayvanlar dinlenir`,kz:v=>`Türkülerin ${s8(Math.round(v))} can iyileştirdi`},
 yol:{k:'yol',ad:'Koştur',c:'#5fd08a',h:0x5fd08a,ne:t=>`Yolda günde bir kere: kervan ${y1(4+t*.4)} saniye uçar gibi gider`,kz:v=>`Ayağın sana ${y1(v)} gün kazandırdı`}};
const ytG=()=>{const q=G.yt??={};q.k??={};return q},ytKat=(k,v)=>{if(v>0){const q=ytG().k;q[k]=(q[k]||0)+v}},ytVar=u=>G.p[u]>0&&ytG()[YTH[u].k]!==G.gun;
/* ---------- karakter ekranı ---------- */
ustDet=function(k){const U=UST[k],Y=YTH[k],t=G.p[k],pn=G.p.puan>0&&t<10,es=U.e.find(q=>q[0]>t),kz=ytG().k[Y.k]||0;
 return`<div class="y8" style="--c:${Y.c}"><div class="kr-bas"><h3>${U.ad} <em>${t}/10</em></h3>${pn?B('nit:'+k,'1 puan ver',`class="nar y8p" aria-label="${U.ad} yeteneğini ${t+1} yap"`):''}</div>
 <div class="iz10 y8z" role="img" aria-label="${t}/10">${Array.from({length:10},(_,i)=>`<i class="${i<t?'d':i===t&&pn?'n':''} ${[2,6,9].includes(i)?'e':''}"></i>`).join('')}</div>
 <div class="y8h ${t?'ac':''}">${ik(U.ik,24)}<div><strong>${Y.ad}</strong><small>${Y.ne(Math.max(1,t))}</small></div>${t?'':'<em>1 puanla açılır</em>'}</div>
 ${[...U.o,...(k==='tic'&&kgV()?[['Mala bakınca yanılma',t=>'%'+Math.round(kgYan(t)*100)]]:[])].map(([a,f])=>`<div class="ol"><span>${a}</span><b>${f(t)}</b>${pn&&f(t)!==f(t+1)?`<em>${f(t+1)}</em>`:''}</div>`).join('')}
 <div class="es3">${U.e.map(([n,a,x])=>`<div class="es ${t>=n?'ac':''} ${es&&es[0]===n?'sr':''}"><b>${n}</b><div><strong>${a}</strong><small>${x}</small></div></div>`).join('')}</div>${kz>=(k==='yol'?.1:1)?`<p class="y8k">${Y.kz(kz)}</p>`:''}</div>`};
{const _k=pKisi;pKisi=function(){const n=G.p.puan,g=xpG();return _k()+`<div class="y8n ${n?'var':''}">${n?`<b>${n}</b> puanın var`:`Yeni puana ${Math.max(1,g-G.p.xp)} tecrübe`}</div>`}}
{const _d=EY.dug;EY.dug=function(g){if(g==='kisi'&&G.p.puan&&!UST[KRS]){KRS=USEC}svKapa();return _d.apply(this,arguments)}}
/* puan verme: sikke uçar, karakter sevinir, sayılar yerinde değişir */
let YTA=null;
function ytUc(a,b,c,son){const r=$('oyun').getBoundingClientRect(),e=document.createElement('i');e.className='y8c';e.style.cssText=`left:${a.left+a.width/2-r.left}px;top:${a.top+a.height/2-r.top}px;--c:${c}`;$('panel').append(e);const x=b.left+b.width/2-a.left-a.width/2,y=b.top+b.height/2-a.top-a.height/2;const q=e.animate([{transform:'translate(-50%,-50%) scale(.5)'},{transform:`translate(calc(-50% + ${x*.5}px),calc(-50% + ${y*.5-60}px)) scale(1.5)`,offset:.5},{transform:`translate(calc(-50% + ${x}px),calc(-50% + ${y}px)) scale(.8)`}],{duration:330,easing:'ease-in'});q.onfinish=()=>e.remove();setTimeout(son,320)}
EY.nit=k=>{if(!G.p.puan||G.p[k]>=10||YTA?.b)return;const pn=$('panel'),a=pn.querySelector('.y8n')?.getBoundingClientRect(),h=pn.querySelector(`[data-a="kr:${k}"]`)?.getBoundingClientRect(),Y=YTH[k];
 const ver=()=>{YTA=null;if(!G.p.puan)return;G.p.puan--;const t=++G.p[k],e=UST[k].e.find(q=>q[0]===t),ilk=t===1;YTA={k,t:KAM.Z,g:e||ilk?2:1.3};ses(e||ilk?'zafer':'altin');KAM.sar=.12;
  if(pBak())for(let i=0;i<(e||ilk?46:26);i++){const q=i*2.4,r=.5+Math.random()*.35;pt(P.x+cos(q)*r,yk2(P)+Math.random()*.4,P.z+sin(q)*r,cos(q)*.5,rr(1.4,3.4),sin(q)*.5,rr(.6,1.2),rr(.1,.2),Y.h,1,.4,-.1,1)}
  panelCiz();hud();kaydet();const b=pn.querySelector(`[data-a="kr:${k}"]`);b?.classList.add('y8v');for(const o of pn.querySelectorAll('.y8 .ol'))o.classList.add('y8d');pn.querySelectorAll('.y8z i')[t-1]?.classList.add('y8y');
  if(ilk)ytAc(Y.ad,Y.ne(1),k);else if(e)ytAc(e[1],e[2],k)};
 if(a&&h){YTA={b:1};ses('tik');ytUc(a,h,Y.c,ver)}else ver()};
const yk2=q=>mod==='yer'?yk(q.x,q.z):0;
function ytAc(ad,s,k){const p=$('panel');p.querySelector('.y8a')?.remove();const e=document.createElement('div');e.className='y8a';e.style.setProperty('--c',YTH[k].c);e.innerHTML=`${ik(UST[k].ik,38)}<b>${ad}</b><small>${s}</small>`;p.append(e);setTimeout(()=>e.remove(),2300)}
{const _p=pPoz;pPoz=()=>{const a=YTA;if(!a||a.b||!pBak()||KAM.Z-a.t>a.g)return _p();const t=KAM.Z-a.t,u=ys(0,.18,t)*(1-ys(a.g-.3,a.g,t)),z=Math.abs(sin(t*9))*u;return{guc:{kol:-1.2*u,dir:-2.1*u,kol2:-1.2*u,dir2:-2.1*u,ac:1.2,ac2:1.2,basy:0},tic:{konus:1,kol:-1.1*u-z*.4,dir:-.7,kol2:-1.1*u-z*.4,dir2:-.7,ac:1.1,ac2:1.1},lid:{kol:-2.6*u,dir:-.3,kol2:-2.6*u,dir2:-.3,ac:.5+z*.3,ac2:.5+z*.3,bas:-.15*u},yol:{f:KAM.Z*13,w:1}}[a.k]}}
/* ---------- seviye atlama: dokununca puan ekranı ---------- */
const Y8B=(()=>{const e=document.createElement('button');e.id='svb';e.hidden=true;e.dataset.a='svb';$('oyun').append(e);return e})();let Y8T=0;
function svKapa(){Y8T=0;Y8B.hidden=true}
function svAtla(){Y8T=9;svyCiz()}
function svyCiz(){const g=Y8T>0&&G?.p.puan>0&&!kilit&&!GR&&!KG&&!KL&&!OY&&mod!=='savas'&&$('panel').hidden&&!!$('dkis');if(g&&Y8B.hidden){Y8B.innerHTML=`<b>${G.p.sv}</b><span>Seviye ${G.p.sv}<small>${G.p.puan} yetenek puanın var</small></span><em>Dağıt</em>`;ses('zafer')}Y8B.hidden=!g}
setInterval(()=>{if(Y8T>0){if(!Y8B.hidden)Y8T-=.5;svyCiz()}},500);
EY.svb=()=>{svKapa();EY.dug('kisi')};
{const _h=hud;hud=function(...a){const r=_h(...a);if(Y8T>0)svyCiz();return r}}
/* ---------- Dil: pazarlık ---------- */
Object.assign(TKI,{dil:'dil'});
const TDL=['Söyledin. Cümlen bitince adam fiyatı kendi düşürdü.','Lafın balı bol geldi. Terazinin bile dili çözüldü.','“Bunu bana kimse böyle söylemedi,” dedi. Sen de ilk defa söylüyordun.','Sesini alçalttın. Fiyat da alçaldı, ayıp olmasın diye.'],TDS=['Söyledin. Adam kesesini senden önce açtı.','Lafın balı bol geldi. Malın da biraz tatlandı.','“Bunu bana kimse böyle anlatmadı,” dedi. Parmakları keseye gitti.','Sesini alçalttın. Adam duymak için hem eğildi hem fiyatı kaldırdı.'];
const ytDil=z=>G.p.tic>0&&(z.kul.dil||ytG().dil!==G.gun);
PZE.dil=()=>{const z=PZ;if(!z||z.kul.dil||!ytDil(z))return;z.kul.dil=1;ytG().dil=G.gun;const f0=Math.round(z.acg),i=.03+G.p.tic*.006;z.di=i;etki(.35,i,sec(z.al?TDL:TDS),'gul');z.dk8=[f0,Math.abs(f0-Math.round(z.acg))];jsFiyat({f0,f1:Math.round(z.acg),iy:1});const f=$('jsf');if(f)setTimeout(()=>f.remove(),1700)};
{const _i=pzIs;pzIs=k=>k==='dil'?cip((PZ.al?'▼▼':'▲▲')+' fiyat','i'):_i(k)}
{const _c=pzCiz;pzCiz=function(...a){_c(...a);const t=G.p.tic,b=$('kart').querySelector('.ak-b');if(t&&b&&PZ)b.insertAdjacentHTML('beforeend',`<small class="y8e">${ik('dil',14)}%${t*2} ${PZ.al?'ucuza':'pahalıya'}</small>`)}}
/* Dil olmasa varılamayacak fiyatı geçtiyse aradaki fark onun kazancı */
{const _b=pzBit;pzBit=function(f){const z=PZ;if(f&&z&&G.p.tic){const t=G.p.tic,n=z.n,b=z.ind-(z.di||0)+z.key*.014,s=z.al?(z.lim+z.f*t*.02)*(1-b)-f:f-(z.lim-z.f*t*.02)*(1+b),k=Math.round(Math.max(s,z.dk8&&(z.al?f<z.dk8[0]:f>z.dk8[0])?Math.min(z.dk8[1],Math.abs(z.dk8[0]-f)):0)*n);if(k>0){ytKat('dil',k);if(k>1)setTimeout(()=>pop(`Dilin sayesinde +${k} altın`,YTH.tic.c),1300)}}return _b(f)}}
/* ---------- Omuz: kavga ---------- */
EY.nara=()=>{if(!S||S.bit||kilit||S.nr||!G.p.guc)return;const t=G.p.guc;S.nr=1;S.nt=4+t*.3;ses('davul');ses('zafer');KAM.sar=.35;pop('Haydi aslanlarım!',YTH.guc.c);for(const o of S.e)if(o.b&&!o.olu){o.can=Math.min(o.mx,o.can+o.mx*(.1+t*.02));for(let i=0;i<9;i++)pt(o.x+rr(-.6,.6),.2+rr(0,.6),o.z+rr(-.6,.6),0,rr(1.4,3),0,rr(.6,1.1),.2,YTH.guc.h,1,.2,-.1,1)}hud()};
{const _s=savasAdim;savasAdim=function(dt){_s(dt);if(!S||!(S.nt>0))return;S.nt-=dt;for(const o of S.e)if(o.b&&!o.olu){o.cd-=dt*.7;if(Math.random()<dt*5)pt(o.x+rr(-.4,.4),.3,o.z+rr(-.4,.4),0,rr(1,2),0,.6,.14,YTH.guc.h,1,0,-.1,1)}}}
{const _v=hasar;hasar=function(o,h2,...r){if(!o.b&&G.p.guc&&!S.g.izle)ytKat('guc',h2*(1-1/(1+G.p.guc*.1)));return _v(o,h2,...r)}}
{const _k=savasKur;savasKur=function(g){_k(g);if(!g.izle&&!g.giris&&G.p.guc&&G.as.length)setTimeout(()=>pop(`Omuz: askerlerin %${G.p.guc*10} güçlü`,YTH.guc.c),900)}}
/* ---------- Ayak: yol ---------- */
let KOS=0;const kosDug=()=>ytVar('yol')?B('kos','Koştur','class="nar"'):'';
{const _h=hizH;hizH=()=>_h()*(KOS>0&&H.git?1.8:1)}
EY.kos=()=>{if(!H.git||!ytVar('yol'))return;ytG().yol=G.gun;KOS=4+G.p.yol*.4;ses('at');ses('davul');pop('Dehh!',YTH.yol.c);hud();kaydet()};
{const _a=haritaAdim;haritaAdim=function(dt){const g=H.git&&!kilit&&$('panel').hidden,x=G.x,z=G.z;_a(dt);if(mod!=='harita'||!g)return;const d=dt*H.hiz,y=G.p.yol;if(y&&(x!==G.x||z!==G.z))ytKat('yol',d/GUNS*y*.05);if(KOS>0){KOS-=d;if(!H.git)KOS=0;for(let i=0;i<2;i++)pt(G.x+rr(-.4,.4),yk(G.x,G.z)+.12,G.z+rr(-.4,.4),(x-G.x)*6+rr(-.3,.3),rr(.3,.9),(z-G.z)*6+rr(-.3,.3),.8,.7,0xf2dcb4,.7,0,.6);if(KOS<=0)hud()}}}
/* ---------- Yürek: kamp ---------- */
const TRK=['Türkü bitti, ateş bir süre daha dinledi.','Nakaratı deve de biliyordu.','Sesin güzel değildi ama uzundu, bu da yetti.'];
const turkuDug=()=>ytVar('lid')?B('turku','Türkü söyle','class="nar"'):'';
EY.turku=()=>{if(!H.kamp||!ytVar('lid'))return;const t=G.p.lid;ytG().lid=G.gun;let n=0;for(const a of G.as){const c=a.can;a.can=Math.min(amax(a),a.can+amax(a)*(.2+t*.04));n+=a.can-c}for(const q of G.hay)q.yor=Math.max(0,q.yor-(8+t*2));ytKat('lid',n);ses('saz');pop(sec(TRK),YTH.lid.c);for(let i=0;i<34;i++)pt(G.x+rr(-1,1),yk(G.x,G.z)+.4,G.z+rr(-1,1),rr(-.4,.4),rr(.8,1.9),rr(-.4,.4),rr(.9,1.8),.2,i&1?YTH.lid.h:0xffd98a,1,-.1,0,1);hud();kaydet()};
