/* Üretim sahnesi: elinden ne çıkarsa çıksın önce karanlıkta tek başına durur, döner, bir iki hareket yapar, parlar, sonra puanı açılır.
 es8Sahne({z,M,q,ad,nad,par,satir,soz,dug}) ; z: demir dokuma tas cam cay, M: çizim bilgisi. Yalnız IC (iç mekân) açıkken çağrılır */
let ES8=null;const E8T={bam:4.5,say:5.1},E8S={kir:0},es8Yil=(q,nad)=>nad?5:q>=90?5:q>=75?4:q>=50?3:q>=30?2:1,es8Soz=(q,nad)=>nad?'Nadir iş!':q>=90?'Usta işi!':q>=75?'Çok güzel!':q>=50?'İdare eder':'Kusurlu';
const es8T=()=>{const t=(performance.now()-ES8.t0)/1e3;return ES8.atla?Math.max(t,E8T.bam+.9):t};
/* bıçağı dik ve ortalanmış çizer */
function es8Bic(m,M,rz,l){const L=DTUR[M.z].L;m=nd(nd(m,0,0,0,0,0,rz),-L*.42,0,0,PI/2);dmAgiz(m,{t:M.z,c:M.c,des:M.des,sk:M.sk,N:32,can:1,l:l||M.l});dmKabza(m,M.kb)}
function es8Kur(){CRP=[];BZ=I;k2('kutu',0,-.12,0,30,.12,30,0x1a1020,5);k2('kutu',0,-.2,-4.7,40,16,.1,0x2c1238,12);
 k2('sil',0,0,0,1.5,.1,1.5,0x2a1826,5);k2('sil',0,.1,0,1.3,.12,1.3,0x3a1826,5);k2('sil',0,.2,0,1.34,.03,1.34,0x9a7428,7);k2('sil',0,.22,0,1.18,.02,1.18,0x4a1020,12)}
function es8Ciz(){const o=ES8,t=es8T(),Z=KAM.Z,M=o.M,iyi=o.nad||o.q>=50,ac=ys(0,.5,t),bm=t-E8T.bam,g=bm>0?1:0,yu=innerWidth<innerHeight;
 pl(1.5,3,2.6,.9*ac+.5*g);pl(-1.8,2.3,2,.5*ac+.4*g);if(g)pl(0,1.6,1.2,Math.max(.35,2-bm*2.4));
 /* arkada dönen ışık kolları */
 if(g){const k=ys(0,.5,bm)*(1+.03*sin(Z*3)),c=o.nad?0x2a1648:o.q>=75?0x2e1a10:o.q>=50?0x141f2a:0x1a141a;for(let i=0;i<(iyi?14:7);i++){const n=nd(I,0,1.6,-4.3,0,0,i*PI*2/(iyi?14:7)+Z*.16),L=7*k;ek('kon',nd(n,0,-L,0),1.5*k,L,.03,koyu(c,i&1?1:.72),6)}}
 /* eser: yüksel, dön, iki hareket, sonra ağır ağır dön */
 const yk=ys(.1,1.5,t),h1=kl((t-3)/.65),h2=kl((t-3.7)/.65),s1=sin(h1*PI),s2=sin(h2*PI),dn=PI*4*(kl((t-.1)/2.8)-1),bi=g?1+.28*Math.max(0,1-bm*3.4):1,sal=Math.max(0,bm-1)*1.15;
 /* arkasındaki yumuşak ışık: eser koyu zeminde parlasın */
 if(iyi&&g){const p=(g?1:.55)*(1+.05*sin(Z*2.2));for(let i=0;i<3;i++)pt(rr(-.25,.25),rr(1.5,2.1),-.9,0,0,0,.35,(1.5+i*.5)*p,o.nad?0x140c22:0x1a1006,1,0,0,1)}pl(0,2,1.7,.9+(g?.8:0));
 let m;if(o.hz&&t<1)hzHam(o,t,yk);else if(o.z==='demir'){const L=DTUR[M.z].L,rz=PI/2*.92+s1*1.25-s2*1.25+(g?-.5*ys(0,.4,bm):0),S=(M.z==='kilic'?1.4:2.1)*bi*(yu?1:.92);m=nd(nd(nd(I,0,lp(.9,1.86,yk)+(g?sin(Z*1.6)*.025:0),0,0,dn+sal,0,S),0,0,0,0,0,rz),-L*.42,0,0,PI/2);dmAgiz(m,{t:M.z,c:M.c,des:M.des,sk:M.sk,N:44,can:1});dmKabza(m,M.kb);
  const u=t>3&&t<3.65?1:t>3.7&&t<4.35?2:0;if(u&&o.s!==u){o.s=u;ses('celik')}if(u)for(let i=0;i<3;i++){const a=rz,r=rr(.4,.9)*L*S;pt(cos(a)*r,1.62+sin(a)*r,.05,rr(-.2,.2),rr(-.2,.2),.1,.35,.05,0xfff0c0,1,0,0,1)}}
 else{const S=(o.z==='dokuma'?1.8:2.1)*bi*(yu?1:.95),zp=(s1+s2)*.34,dd=(h1+h2)*PI*2;m=nd(I,0,lp(.6,1.2,yk)+zp+(g?sin(Z*1.6)*.02:0),0,.12,dn+sal+dd,(s1-s2)*.3,S);tvEser(m,o.z,M);const u=t>3&&t<3.65?1:t>3.7&&t<4.35?2:0;if(u&&o.s!==u){o.s=u;ses('tik')}if(u&&Math.random()<.8)pt(rr(-.5,.5),1.4+zp,rr(-.2,.4),rr(-.4,.4),rr(.2,.9),.2,.6,.05,0xfff0c0,1,.5,0,1)}
 if(g&&!o.bm){o.bm=1;ses('davul');ses(o.nad||o.q>=50?'zafer':'kotu');KAM.sar=.12;const n=o.nad||o.q>=75?70:iyi?36:10;for(let i=0;i<n;i++){const a=rr(0,PI*2),v=rr(.8,3.4);pt(0,1.55,.1,cos(a)*v,sin(a)*v,rr(-.3,1),rr(.6,1.5),rr(.03,.08),[0xffe9a0,0xffc53a,0xffffff][i%3],1,1.2,0,1)}}
 /* ağızda ve kenarda gezen parıltı */
 if(g&&iyi&&Math.random()<(o.q>=75||o.nad?.35:.14))pt(rr(-.7,.7),rr(1.1,2.1),rr(.1,.4),0,rr(.05,.3),0,rr(.4,.9),rr(.03,.09),o.nad?0xe0c0ff:0xfff3c8,1,0,0,1);
 es8Yaz(t)}
function es8Yaz(t){const o=ES8,e=$('es8');if(!e)return;const k=kl((t-E8T.say)/1.7),v=Math.round(o.q*(1-Math.pow(1-k,2.4)));e.classList.toggle('bam',t>E8T.bam);if(t<E8T.say)return;e.classList.add('say');if(v!==o.v){o.v=v;e.querySelector('.e-q b').textContent=v;if(!o.atla&&v%4===0)ses('tik')}
 const y=es8Yil(v,o.nad&&k>=1);if(y!==o.y&&v>0){o.y=y;[...e.querySelectorAll('.e-y i')].forEach((q,i)=>q.classList.toggle('a',i<y))}if(k>=1&&!o.dam){o.dam=1;e.classList.add('dam');ses(o.q>=50||o.nad?'altin':'tik');o.bit?.()}}
async function es8Sahne(o){if(!IC||ES8)return;kilit++;hud();$('kart').hidden=true;const e=document.createElement('div');e.id='es8';e.innerHTML=`<h3><span>${o.ad}</span> üretildi!</h3><div class="e-f"></div><div class="e-a"><div class="e-q">%<b>0</b></div><div class="e-y">${'<i>★</i>'.repeat(5)}</div><em class="${o.nad?'n':o.q>=75?'i':o.q>=50?'':'k'}">${es8Soz(o.q,o.nad)}</em></div>`;
 ES8={...o,t0:performance.now(),v:-1,y:0,atla:!canliS};$('oyun').append(e);$('oyun').classList.add('es8v');e.onclick=()=>{if(ES8)ES8.atla=1};
 try{await new Promise(r=>{ES8.bit=r;setTimeout(()=>{if(ES8)ES8.atla=1;r()},9500)});ES8.atla=1;ES8.bm??=1;ES8.dam=1;es8Yaz(99);ES8.t0=performance.now()-(E8T.bam+1)*1e3;e.classList.add('bam','say','dam');
  const st=[];if(o.kl)st.push([kpUst({...o.kl,z:o.z,M:o.M,q:o.q})]);if(o.nad)st.push([`<div class="e-p"><span>“${o.nad}”</span></div>`]);if(o.hz?.fark!=null)(o.par=(o.par||[]).slice()).push([o.hz.ad,o.hz.fark,1]);if(o.kn?.length)st.push([`<div class="e-p">${o.kn.map(k=>`<span class="${k[1]?'ar':'ek'}">${k[0]}</span>`).join('')}</div>`]);if(o.par?.length)st.push([`<div class="e-p">${o.par.map(([a,q,h])=>h?`<span class="${q<0?'ek':'ar'}">${a} <b>${q>0?'+':''}${q}</b></span>`:`<span>${a} <b>%${Math.round(q)}</b></span>`).join('')}</div>`]);if(o.mal)st.push([`<div class="e-p f"><span>Burada <b>${Math.round(fair(G.sehir,o.mal))}</b></span><span>En iyi yerde <b>${Math.round(Math.max(...Object.keys(SEH).map(s=>fair(s,o.mal))))}</b></span>${o.kl?`<span>${kpAlan(o.z,o.kl.k)}</span>`:o.al?`<span>${o.al} alır</span>`:''}</div>`]);if(o.kl&&kulNe(o.z+o.kl.k)&&o.mal)st.push([`<div class="e-p f"><span class="ne">${kulNe(o.z+o.kl.k)}</span></div>`]);if(o.satir)st.push([`<div class="e-p f"><span>${o.satir}</span></div>`]);
  return await kart('',o.soz||'',o.kus?[[o.kus===1?'Beline tak':o.kus],['Heybeye koy','satarsın','alt']]:[[o.dug||'Heybeye koy']],st,'e8k'+(o.kus?' ikl':''))}finally{e.remove();$('oyun').classList.remove('es8v');ES8=null;KAM.zip=1;kilit--;hud()}}
{const _d=dunyaKur;dunyaKur=function(k){return _d(ES8?'eser::':k)}}
{const _c=icCiz;icCiz=function(dt){return ES8?es8Ciz():_c(dt)}}
{const _k=kamera;kamera=function(dt){_k(dt);if(!ES8)return;const t=es8T(),v=KAM,yu=innerWidth<innerHeight,b=t-E8T.bam,u=ys(0,3,t),d=lp(5.2,yu?4.6:3.7,u)-(b>0?.35*Math.max(0,1-b*2.5):0);v.E=[sin(v.Z*.35)*.12,1.75,d];v.T=[0,yu?.98-($('kart').hidden?0:.2):.8,0];if(innerHeight<520&&!yu&&!$('kart').hidden){v.E[0]+=1.1;v.T[0]+=1.1;v.E[2]+=1;v.T[1]+=.12}v.gun=.3;if(v.sar)v.E[1]+=sin(v.Z*70)*v.sar*.3;v.zip=1}}
