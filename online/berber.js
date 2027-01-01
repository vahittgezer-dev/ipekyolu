/* Berber: saç, sakal, bıyık, boya (uret/sac.mjs → sacveri.js). G.sc={s,k,b: harf ya da '', r: renk sırası, ac: başı açık gezer}
   Yüz, saç, sakal tek örgüye birleştirilir, baş yine tek seferde çizilir. Herkesin sakalı bıyığı da bu yenilerden */
{const co=s=>{const q=atob(s),u=new Uint8Array(q.length);for(let i=0;i<u.length;i++)u[i]=q.charCodeAt(i);return u};for(const k in SCV){const q=SCV[k];SCV[k]={nv:q[0],ni:q[1],v:co(q[2]),i:new Uint16Array(co(q[3]).buffer)}}}
/* ad: yeni baş, tab: altındaki yüz, L: eklenecek parçalar, cw ch: çenenin eni boyu, sk: şapka altında kalacak saç kabarmaz */
function scBir(ad,tab,L,cw=1,ch=1,sk=0){const A=MO.i.par[tab],P=[{nv:A.nv,ni:A.ni,v:new Uint8Array(A.v.buffer,A.v.byteOffset,A.nv*19),i:A.i},...L.map(k=>SCV[k])],nv=P.reduce((a,q)=>a+q.nv,0),ni=P.reduce((a,q)=>a+q.ni,0),v=new Uint8Array(nv*19),ix=new Uint16Array(ni),W=new DataView(v.buffer);let n=0,m=0;
 P.forEach((q,j)=>{v.set(q.v,n*19);for(let i=0;i<q.ni;i++)ix[m+i]=q.i[i]+n;if(j)for(let i=0;i<q.nv;i++){const o=(n+i)*19;let x=W.getInt16(o,1)/8192,y=W.getInt16(o+2,1)/8192,z=W.getInt16(o+4,1)/8192;const u=kl((1.2-y)/.36,0,1.3);x*=1+(cw-1)*u;if(y<1.2)y-=(ch-1)*(1.2-y);
   if(sk&&y>1.05&&L[j-1][0]==='s'){const a=x/.45,b=(y-1.25)/.39,c=(z+.04)/.42,d=Math.hypot(a,b,c);if(d>1){const e=lp(1,1/d,ys(1.05,1.3,y));x*=e;y=1.25+(y-1.25)*e;z=(z+.04)*e-.04}}W.setInt16(o,Math.round(x*8192),1);W.setInt16(o+2,Math.round(y*8192),1);W.setInt16(o+4,Math.round(z*8192),1)}n+=q.nv;m+=q.ni});
 MO.i.par[ad]={nv,ni,v:W,i:ix};HFF.add(ad)}
yzKur('byz','bK',[1,1,0,1.08,0,1,1,1,1,1,1,0],['sac','percem'],YZG[0]);
/* ötekiler: eski yamalı sakalın yerine yenisi */
{const T=['kbbb','bb','','kaba','kdbb','ka','','ba','kebb','kf','bc','kbbc','','kc'],ay=s=>s.match(/../g)||[],at=['sakal','biyik'];YZE.forEach((q,i)=>{const L=ay(T[i]);if(!L.length)return;const ad='e'+String.fromCharCode(97+i);yzKur(ad,q[0],q[1],[...q[2],...at],YZG[q[3]]);scBir(ad,ad,L,q[1][7],q[1][8])});
 for(const[ad,s]of[['bB','kbbb'],['bR','kdbb'],['bM','bb']]){yzKur(ad,ad,[1,1,0,1,0,1,1,1,1,1,1,0],at,YZG[0]);scBir(ad,ad,ay(s))}}
const SCT={s:['Saç',10,[['','Kazıtılmış'],['a','Kısa'],['b','Yana taralı'],['c','Dalgalı'],['d','Omza kadar'],['e','Topuz']]],k:['Sakal',10,[['','Sakalsız'],['a','Kısa sakal'],['b','Dolgun'],['c','Sivri'],['d','Uzun'],['e','Çatal'],['f','Keçi sakalı'],['g','Örgülü']]],b:['Bıyık',5,[['','Bıyıksız'],['a','İnce'],['b','Pala'],['c','Sarkık']]],r:['Boya',25,[[0,'Koyu kahve',0x2e2018],[1,'Kara',0x14100e],[2,'Kestane',0x5e2f16],[3,'Kumral',0x94622e],[4,'Kızıl',0x96350f],[5,'Kır',0x7f7b76],[6,'Ak',0xe2ddd2]]]},
 SCD={s:'a',k:'a',b:'b',r:0,ac:0},scG=()=>PRV.sc||G.sc||SCD;
function scPar(q,sk){const ad='sc'+(q.s||'-')+(q.k||'-')+(q.b||'-')+(sk?1:0);if(!MO.i.par[ad])scBir(ad,'byz',['s','k','b'].filter(t=>q[t]).map(t=>t+q[t]),1,1,sk);return ad}
/* oyuncunun başı. Başlık denerken ya da miğfer giyiliyken saç başlığın altına siner */
function scOyn(){const q=scG(),ac=q.ac&&PRV.bas==null,mg=typeof zrOyn==='function'&&zrOyn().zrh?.z?.bas;return{yz:scPar(q,!ac||mg),sak:SCT.r[2][q.r||0][2],ten:q.t??1,snk:1,...(ac?{b:'x',blv:0}:{})}}
const scRes=(t,v)=>resCek('sc_'+t+v,()=>{PRV={kaftan:0,bas:null,kilic:0,sirt:0,bel:0,sc:{s:t==='s'?v:'a',k:t==='k'?v:'',b:t==='b'?v:'',r:2,ac:1}};oyuncu(0,0,0,t==='s'?.55:.3,{kol:-.1,dir:-.3})},...(t==='s'?[[.3,2.1,3.3],[0,1.62,0]]:[[.2,1.5,2.6],[0,1.3,0]]),0x4c6a70);
/* ---------- dükkân ---------- */
const BRSZ=['“Otur bakalım. Kulağın yerinde kalacak, söz,” dedi, makası iki kere havada şıklattı.','“Bu sakalda en az üç şehrin tozu var,” dedi.','“Benden çıkanı anası tanımaz, kızlar tanır.”','“Geçen bir vezirin sakalını kestim. Şimdi iki veziri var, biri o biri sakalı.”'],BRSN=['“Tamamdır. Aynaya bak, bana dua et,” dedi.','“İşte adam oldun,” dedi, önlüğü silkeledi.','“Yere düşenle bir yastık doldururum,” dedi.'];
let BRSC=null;
const brF=()=>{const e=G.sc||SCD;return['s','k','b','r'].reduce((a,t)=>a+(BRSC[t]!==e[t]?SCT[t][1]:0),0)},brYaz=()=>{const f=brF(),d=$('kart').querySelector('[data-a="kart:0"]'),b=!G.sc||G.sc.yn;if(!d)return;d.disabled=!f||!b&&G.altin<f;d.innerHTML=!f?'Bir şey seç':b?'Başla<small>ilk tıraş benden</small>':G.altin<f?`${f} altın<small>${f-G.altin} altın daha lazım</small>`:`Başla: ${f} altın`};
const brIz=t=>`<div class="brg">${SCT[t][2].map(([v,ad,c])=>`<button data-a="brs:${t}:${v}" aria-pressed="${BRSC[t]===v}">${t==='r'?`<i style="background:${renkH(c)}"></i>`:`<img src="${scRes(t,v)}" alt="">`}<span>${ad}</span></button>`).join('')}</div>`;
EY.brs=(t,v='')=>{if(!BRSC)return;if(t==='r')v=+v;BRSC[t]=v;PRV={kaftan:G.gy.kaftan,sc:BRSC};ses('tik');for(const b of $('kart').querySelectorAll('.brg button'))b.setAttribute('aria-pressed',b.dataset.a===`brs:${t}:${v}`);brYaz()};
async function berber(){await icGir('berber','Berber');IC.cat='s';let soz=sec(BRSZ);BRSC={...SCD,...G.sc,ac:1};const kp=()=>PRV={kaftan:G.gy.kaftan,sc:BRSC};kp();for(;;){const t=IC.cat,o=Object.keys(SCT).filter(q=>q!==t),P=kart('',soz,[['Başla','','nar'],...o.map(q=>[SCT[q][0],'','alt']),['Kalk','','alt']],[[brIz(t)]],'ikl');brYaz();const c=await P;
  if(c>0&&c<=o.length){IC.cat=o[c-1];soz='';continue}if(c!==0)break;
  const f=brF(),b=!G.sc||G.sc.yn,e=G.sc||SCD;if(!b)kazan(-f);IC.eski={...e,ac:1};icPh('kes');kilit++;hud();await bekle(2300);kilit--;G.sc={...BRSC,ac:G.sc?.ac??0};delete G.sc.yn;ses('zafer');kaydet();icPh('dur');soz=sec(BRSN);
  if(b){const a=await kart('',soz+' “Bu saçı şapkanın altına saklama.”',[['Başım açık gezeyim','','nar'],['Şapkam kalsın','','alt']]);G.sc.ac=a?0:1;kaydet();soz=''}}
 BRSC=null;await icCik()}
EY.bacik=()=>{G.sc={...SCD,...G.sc,ac:G.sc?.ac?0:1};ses('tik');kaydet();panelCiz()};
{const _g=giyDet;giyDet=k=>_g(k)+(k==='bas'&&!G.zr?.g.bas?`<button data-a="bacik" class="alt">${G.sc?.ac?'Başlığını tak':'Başı açık gez'}</button>`:'')}
function berberKur(ad,gece){CRP=[];BZ=I;const T=koyu(SV,.8);odaKabuk(-3.6,3.6,-2.2,4.6,3.6,T);
 /* çini kuşak, ayna, raf */k2('kutu',0,0,-2.12,7.2,1.05,.1,0x1f6a74,3);k2('kutu',0,1.05,-2.1,7.2,.09,.16,0xe0b050,7);
 ek('kem',nd(I,-1.55,1.3,-2.12),1.35,1.75,.12,0xd8a23a,7);ek('kem',nd(I,-1.55,1.38,-2.07),1.12,1.52,.1,gece?0x4a6a8a:0xa8d4dc,16);
 for(const y of[1.6,2.3]){k2('kutu',1.75,y,-2,2.1,.08,.42,0x7a5030,5);for(let i=0;i<6;i++)ek(i%3===1?'kase':'sise',nd(I,.95+i*.33,y+.08,-2),.22,i%3===1?.16:.4,.22,[0x2f8a94,0xe8d6ae,0xb0613a,0x7a2f8a,0xd8a23a,0x3a8a4a][(i+(y>2?2:0))%6],i%3===1?0:16)}
 for(let i=0;i<3;i++)k2('kutu',-3.1,.5+i*.17,-1.4,.75,.16,.5,[0xf4ecd8,0xd8e4e4,0xf0dcc0][i],12);k2('kutu',-3.1,0,-1.4,.9,.5,.65,0x7a5030,5);
 /* usturaların asıldığı kayış */k2('kutu',3.2,1.1,-1.95,.14,1.1,.05,0x5a2c18,12);
 ek('kutu',nd(I,0,.01,.5,0,.05),3.4,.03,3,0x7a1f3a,3);
 /* koltuk */k2('sil',0,0,0,.95,.1,.95,0x5a3a22,5);k2('sil',0,.1,0,.2,.25,.2,0xd8a23a,7);k2('kutu',0,.33,0,.95,.14,.9,0x8c1c30,12);k2('kutu',0,.45,-.46,.92,.85,.13,0x8c1c30,12);k2('kap',-.5,.72,-.05,.13,.12,.8,0x6b4527,5);k2('kap',.5,.72,-.05,.13,.12,.8,0x6b4527,5)}
const mks=(m,ac)=>{for(const q of[-1,1]){const n=nd(m,0,0,0,0,0,q*ac);ek('kon',nd(n,0,.02,0),.045,.3,.02,0xdfe8ec,7);ek('kure',nd(n,q*-.035,-.09,0),.075,.11,.03,0xd8a23a,7)}};
const brAd=(x,y,z,ry,o)=>koylu(x,y,z,ry,1,{k:0xe9e2d2,ku:0x1f7a84,k2:0x3a3230,b:'k',bk:0x1f7a84,sak:0x3a2418,yz:'bM',ten:2,...o});
function berberCiz(){const c=IC,Z=KAM.Z,t=c.t,ks=c.ph==='kes',e=ks?ys(0,.35,t)*(1-ys(1.9,2.25,t)):0;pl(.2,2.3,2.4,1.5);pl(-1.5,2.4,-.8,.6);
 if(ks&&t<1.15&&c.eski)PRV={kaftan:G.gy.kaftan,sc:c.eski};else if(BRSC)PRV={kaftan:G.gy.kaftan,sc:BRSC};
 const ry=.1+sin(Z*.4)*.22*(1-e)+(ks?ys(.2,2.1,t)*PI*2:0);oyuncu(0,.02,0,ry,{otur:1,basy:0,bas:ks?.05*sin(Z*3):0});
 /* beyaz önlük */const m=nd(I,0,.02,0,0,ry);ek('kubbe',nd(m,0,.36,.07),1.24,.6,1.22,0xf6f1e6,12);ek('sil',nd(m,0,.33,.07),1.25,.05,1.23,0x1f7a84,12);
 const kn=Z<konusT,B=brAd(lp(1.2,.98,e),0,lp(-.35,-.3,e),-1.05-.2*e,{konus:kn,kol:lp(-.85+(kn?sin(Z*2.4)*.2:0),-1.75+sin(Z*9)*.12*e,e),dir:lp(-1.3,-.75,e),kol2:lp(-.5,-1.45,e),dir2:-1+.2*sin(Z*7)*e,basy:-.15,bas:.06});
 const h9=B?.el?.[0];if(h9)mks(nd(h9,0,-.04,.05,1.3,0,.3),.12+(ks?.28*abs(sin(Z*13)):.1*abs(sin(Z*1.7))));
 if(ks&&t>.35&&t<1.9){if(!c.sm||Z-c.sm>.2){c.sm=Z;ses('tik')}const r=SCT.r[2][c.eski?.r||0][2];for(let i=0;i<2;i++)pt(rr(-.4,.4),rr(1.2,1.9),rr(-.1,.45),rr(-.4,.4),rr(.1,.6),rr(.1,.5),rr(.6,1),.07,r,1,2.6,0,1)}
 if(ks&&t>1.15&&!c.ses){c.ses=1;for(let i=0;i<22;i++)pt(rr(-.6,.6),rr(1.1,2),rr(.1,.6),rr(-.4,.4),rr(.2,1),rr(-.1,.5),rr(.5,1),.08,0xffe9a0,1,.6,0,1)}}
/* çarşıdaki yeri: kapıya yakın, gölgeliğin altında */
function berDis(x,z,ry,kn){const Z=KAM.Z,m=nd(I,x,0,z,0,ry),B=brAd(x,0,z,ry,{konus:kn&&Z<konusT,kol:-.9+sin(Z*2)*.08,dir:-1.2,kol2:-.4,dir2:-1.1});const h9=B?.el?.[0];if(h9)mks(nd(h9,0,-.04,.05,1.3,0,.3),.1+.2*abs(sin(Z*4)));
 const q=nd(m,-1.35,0,.1,0,.5);ek('sil',nd(q,0,0,0),.75,.09,.75,0x5a3a22,5);ek('sil',nd(q,0,.09,0),.16,.34,.16,0xd8a23a,7);ek('kutu',nd(q,0,.42,0),.75,.12,.7,0x8c1c30,12);ek('kutu',nd(q,0,.52,-.36),.72,.72,.11,0x8c1c30,12);
 const d=nd(m,-.75,0,-.75);ek('sil',d,.1,2.75,.1,0x6b4527,5);ek('kon',nd(d,0,2.35,0),2.9,.62,2.9,0x1f7a84,12);ek('sil',nd(d,0,2.33,0),2.92,.07,2.92,0xf4ecd8,12);ek('kure',nd(d,0,2.98,0),.16,.2,.16,0xd8a23a,7);
 const a=nd(m,.85,0,-.55,0,-.3);ek('kutu',a,.5,.85,.4,0x7a5030,5);ek('kem',nd(a,0,.86,0,-.1),.5,.68,.05,0xd8a23a,7);ek('kem',nd(a,0,.9,.035,-.1),.4,.56,.03,0xa8d4dc,16)}
