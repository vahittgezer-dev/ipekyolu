/* Karakter ekranı (3012x). Kendi sahnesinde durur: şehir, köy, harita çizilmez (KAM.sah), kaide ve kemer her karede çizilir, kurulmaz.
   KRS: 'zirh' şehir zırhları (tek zırh olarak giyilir), 'g_<yer>' başlık, kaftan, kılıç, pelerin... G.zr.mg: miğfer yaya gezerken çıkık, savaşta takılı, 'gucler' savaş, 'yolun' 'adin' 'etki' başlığa dokununca. KK9.pz: denenen, henüz alınmamış zırh.
   Eski yetenek dalları ekrandan kalktı: puan kendiliğinden, en geride kalan dala gider (ytOto) */
KRS='zirh';
const KK9={pz:null,pp:'',as:0,t:-9,d:0,E:null,r:[.72,.46,.16],es:null},KY9=300,
 KP9={bas:'Başlık',kaftan:'Kaftan',kilic:'Silah',pel:'Pelerin',sirt:'Sırt',bel:'Kemer',at:'Binek'},
 KD9={h:'Halep’te',b:'Bağdat’ta',t:'Tebriz’de',i:'İsfahan’da',m:'Semerkant’ta',k:'Kaşgar’da'},
 /* bakılan yer: alt, üst, yarım en, dönüş */KB9={bas:[.72,2.75,.72,0],gov:[.1,1.45,.85,0],kol:[.1,1.45,.95,-.5],bac:[-.12,1.05,.75,.3],kaftan:[-.2,2.6,.9,0],kilic:[-.2,2.6,1.15,-.3],pel:[-.2,2.6,1.05,2.6],sirt:[-.1,2.6,.95,2.7],bel:[.3,1.45,.7,.5],at:[-.35,3.55,2,-.85],zirh:[-.3,2.75,1,0],gucler:[-.3,2.7,1,0]};
const kr9=()=>!!G?.gy&&!$('panel').hidden&&sek==='karakter'&&!IC&&!GR,g9=()=>KK9.pz||zrG().g,c9=()=>KK9.pz&&!zrInd(KK9.pz)?zrG().g:g9(),in9=()=>{const z=KK9.pz;if(!z||zrInd(z))return;Promise.all(ZRP.filter(p=>z[p]).map(p=>zrYukle(z[p]))).then(()=>{if(KK9.pz!==z||!kr9())return;if(zrInd(z)){KK9.t=KAM.Z;ses('tik')}else pop('Bağlantı zayıf, zırh gelmedi. Biraz sonra yine dokun.');panelCiz()})},s9=()=>KRS.startsWith('g_')?KRS.slice(2):'';
pBak=kr9;krYon=()=>{};sigdir=()=>{};
/* giyili ya da denenen takımın baş rengi */
const b9=(g=g9())=>zrSh(g),pl9=()=>KK9.pp||(KK9.pz&&!zrG().pl?ZRT[b9()]?.ar:'')||plE();
{const _z=zrOyn;zrOyn=function(){if(KAM.kutu||!kr9())return _z();const z=c9(),s=b9(z);if(!s)return zrG().pl||KK9.pp||s9()==='pel'||KRS==='gucler'?{zrh:{c:0x8a6a3a,z:{},yl:1,sade:0,ar:pl9()}}:{};zrInd(z);return{zrh:{c:ZRT[s].k,z:zrG().mg&&!KK9.pz?{...z,bas:0}:z,yl:1,sade:0,ar:KK9.pp||zrG().pl||ZRT[s].ar}}}}
{const _r=resCek;resCek=function(...a){const s=KAM.sis,h=KAM.sah;KAM.sis=0;KAM.sah=0;try{return _r(...a)}finally{KAM.sis=s;KAM.sah=h}}}
/* ---------- sahne ---------- */
function sah9(dt){const Z=KAM.Z,s=b9(c9()),h=s?ZRT[s].c:0xb8782a,hd=[h>>16&255,h>>8&255,h&255].map(v=>v/255),mx=Math.max(...hd);for(let i=0;i<3;i++)KK9.r[i]=lp(KK9.r[i],hd[i]/mx*.85+.1,Math.min(1,dt*3));
 const R=(k,a=0)=>KK9.r.reduce((n,v)=>n<<8|Math.round(kl(v*k+a)*255),0),M=nd(I,0,KY9,0),e=(a,x,y,z,w,b,d,c,m,ry=0)=>ek(a,nd(M,x,y,z,0,ry),w,b,d,c,m);
 KAM.sisr=KK9.r.map(v=>v*.045+.012);KAM.sis=1;
 /* zemin ve kaide */e('kutu',0,-1,-6.5,60,24,.2,R(.05,.02),0);e('sil',0,-.62,0,30,.1,30,R(.05,.02),0);
 e('sil',0,-.52,0,4.1,.18,4.1,R(.09,.04),0);e('sil',0,-.37,0,4.16,.04,4.16,0x9a6a24,7);e('sil',0,-.33,0,3.3,.17,3.3,R(.11,.05),0);e('sil',0,-.19,0,3.36,.04,3.36,0x9a6a24,7);e('sil',0,-.15,0,2.6,.14,2.6,R(.13,.06),0);e('sil',0,-.035,0,2.66,.03,2.66,0xb98434,7);e('sil',0,-.03,0,2.34,.032,2.34,R(.16,.04),0);
 for(let i=0;i<24;i++){const a=i/24*2*PI;e('kure',sin(a)*1.86,-.25,cos(a)*1.86,.09,.09,.09,0xb98434,7)}
 /* arkada kemer, içinde takımın renginde kumaş, iki yanda sütun */
 const w=-3.3;e('kem',0,-.6,w-.12,4.3,6.3,.2,R(.07,.03),0);e('kem',0,-.6,w,3.5,5.6,.14,0x8a5e20,7);e('kem',0,-.6,w+.05,3.3,5.45,.14,R(.13,.01),12);
 for(let i=0;i<13;i++){const x=(i-6)*.235;e('sil',x,-.6,w+.13,.13,4.5-Math.abs(i-6)**2*.052,.05,R(i&1?.2:.13,.012),12)}
 for(const q of[-1,1]){e('sil',q*2.25,-.6,w+.35,.46,5.2,.46,R(.08,.05),0);for(const y of[-.5,.9,4.3])e('sil',q*2.25,y,w+.35,.56,.12,.56,0x9a6a24,7);
  for(let k=1;k<4;k++)e('kem',q*(2.3+k*2.3),-.6,w+k*.9,2.1,4.9,.2,R(.06,.025),0,-q*k*.32);
  /* mangal */const x=q*(KK9.as||KRS==='gucler'?2.75:1.55),z=KK9.as||KRS==='gucler'?-2.5:-1.75;e('sil',x,-.55,z,.42,.07,.42,0xa87428,7);e('sil',x,-.5,z,.1,1.35,.1,0x9a6a24,7);e('kase',x,.82,z,.52,.24,.52,0x9a6a24,7);e('kure',x,1.02,z,.4,.14,.4,0xff7a20,6);if(Math.random()<dt*26)alev(x,KY9+1.06,z,.55);pl(x,KY9+1.4,z+.25,.9)}
 /* ışıklar: önden sıcak, arkadan iki yandan parlak kenar */pl(1.3,KY9+2.6,2.7,1.5);pl(-1.6,KY9+1.5,2.2,.75);pl(-1.2,KY9+2.9,-1.3,1.1);pl(1.2,KY9+2.9,-1.3,1.1);
 /* havada altın tozu, yerde takımın renginde sis */
 if(Math.random()<dt*9)pt(rr(-1.9,1.9),KY9+rr(-.3,1.2),rr(-2.2,1),rr(-.05,.05),rr(.12,.3),0,rr(3,5),rr(.025,.05),0xffdf9a,.8,0,0,1);
 if(Math.random()<dt*7){const a=rr(0,6.28),r=rr(1.4,2.5);pt(cos(a)*r,KY9-.35,sin(a)*r-.4,-sin(a)*.18,.03,cos(a)*.18,rr(2.6,4),rr(.8,1.3),R(.7,.05),.13,0,.12,1)}
 /* adamımız: savaş sekmesinde seçili gücü oynar (gucoyn.js) */if(KRS==='gucler'&&G.kyn&&goCiz(M,dt))return;const u=KAM.Z-KK9.t,v=u<1?ys(0,.75,u):0,n=s9(),kil=n==='kilic',k9=kil?1:0,b=BM;BM=M;KK9.d=lp(KK9.d,(KB9[s9()||KRS]||KB9.zirh)[3],Math.min(1,dt*5));
 const sv=u<1.1?ys(.15,.45,u)*(1-ys(.8,1.1,u)):0;if(kil)KB9.kilic[3]=slSen()==='yay'?-1.15:-.3;if(n==='at'){const d=bnRk()==='deve';KB9.at[1]=d?4.75:3.55;KB9.at[2]=d?2.25:2}oyuncu(0,0,0,KK9.d+(v?v*2*PI:0),{ben:1,uzk:0,w:0,f:0,...(kil||sv>0?{e:'kil'}:{}),kol:lp(-.12-k9*.2,-2.7,sv)+sin(Z*1.3)*.025,dir:lp(-.3-k9*.3,-.2,sv),kol2:-.12+sin(Z*1.3+1)*.02,dir2:-.32,ac:.46+k9*.75,ac2:.46,basy:sin(Z*.5)*.14,pw:0,...(kil&&slSen()!=='kilic'&&n!=='at'?slDur():{})},n==='at'?1:0);
 /* askerlerin: aynı zırhla iki yanda, birer adım geride */if(KK9.as&&G.kyn!==undefined){const g=c9(),s2=b9(g),z={};for(const p of ZRP)if(g[p])z[p]=g[p];const T=s2?{zr:{z,k:ZRT[s2].k,a:'_'+ZRP.map(p=>z[p]||'-').join('')}}:null;for(const[x,zz,t,yy]of[[-1.1,-.95,'yaya',-.23],[1.1,-.95,'kalkanli',-.23],[-1.95,-1.7,'okcu',-.55],[1.95,-1.7,'yaya',-.55]]){const o=ASKT[t]?t:'yaya';insan(x,yy,zz,-x*.12,{...askO(o),e:askE(o),uzk:3,tam:1,s:.98,kol:-.7,...(o==='kalkanli'?{kal:1}:{}),...zrAs(T)})}}
 BM=b;
 if(u<.6&&KK9.pt!==KK9.t){KK9.pt=KK9.t;for(let i=0;i<46;i++){const a=i*2.4,r=.4+Math.random()*.6;pt(cos(a)*r,KY9+rr(0,1.8),sin(a)*r,cos(a)*rr(.4,1.3),rr(.6,2),sin(a)*rr(.4,1.3),rr(.5,1.1),rr(.04,.09),i%3?0xffdc8a:R(1,.1),1,1.1,0,1)}}}
/* karakter, üstteki başlıkla alttaki kutunun arasında kalan boşluğa sığar */
function kam9(dt){const v=KAM,W=innerWidth,H=innerHeight,q=KK9.as&&!['gucler'].includes(KRS)&&!hal9()?KB9.zirh:KB9[s9()||KRS]||KB9.zirh,al=$('panel').querySelector('.k9a'),r=al?.getBoundingClientRect(),yan=W>H*1.05,y0=yan?20:$('panel').querySelector('.k9n')?.getBoundingClientRect().bottom||110,y1=yan||!r?H-10:r.top-4,x1=yan&&r?r.left:W;v.yz=.36;let tv=v.yz,th=tv*W/H;if(th>.95){th=.95;tv=th*H/W}
 const fy=Math.max(.16,(y1-y0)/H),fx=Math.max(.3,(x1-(yan?90:0))/W),D=Math.max((q[1]-q[0])/(2*tv*fy),(KK9.as?yan?2.4:2.05:q[2])/(th*(KK9.as&&!yan?1:fx)),2.4),my=(q[0]+q[1])/2,cy=1-(y0+y1)/H,cx=yan?(x1+90)/W-1:0,sl=sin(v.Z*.35)*.04,h=.18+(q[1]>2.2?.1:0),
 E=[sl*D,KY9+my+h,D],T=[-cx*th*D,KY9+my-cy*tv*D,0],k=v.zip?1:Math.min(1,dt*5.5);v.zip=0;for(let i=0;i<3;i++){v.E[i]=lp(v.E[i],E[i],k);v.T[i]=lp(v.T[i],T[i],k)}
 Object.assign(v,{ici:1,sah:1,gun:0,yer:[0,0],yy:KY9,gz:0,gs:5,alcak:1,dof:0,Dd:0,sar:Math.max(0,v.sar-dt)})}
{const _a=adim;adim=function(dt){if(!kr9()){if(KK9.es){Object.assign(KAM,KK9.es);KK9.es=null;BG[0]=KK9.bg;KAM.sah=0;KAM.zip=1;PR.length=0;KK9.pz=null;KK9.pp=''}return _a(dt)}
 if(!KK9.es){KK9.bg=BG[0];BG[0]=0;KK9.es={sis:KAM.sis,sisr:KAM.sisr,Dd:KAM.Dd,gun:KAM.gun,gs:KAM.gs,gz:KAM.gz,yy:KAM.yy,yz:KAM.yz,yer:KAM.yer,alcak:KAM.alcak};KAM.zip=1;PR.length=0;KRD=0;KK9.d=0}
 RAK=0;KAM.dt=dt;KAM.Z+=dt;PLt=[];for(const k in dy)dy[k].n=0;hed=dy;BM=I;parca(dt);kam9(dt);sah9(dt);hed=dy;BM=I}}
/* ---------- resimler: zirhres.jpg hazır, zırh dosyası inmeden de görünür ---------- */
const zr9=(s,p)=>`<i class="z9" style="background-position:${['bas','gov','kol','bac','tam'].indexOf(p)*25}% ${Object.keys(ZRT).indexOf(s)*20}%"></i>`;
/* ---------- giyme ---------- */
const kay9=()=>{const z=KK9.pz;if(z&&!ZRP.some(p=>z[p]&&!zrVar(z[p],p)))KK9.pz=null;kaydet();panelCiz();hud()},tk9=s=>{KK9.t=KAM.Z;ses(s||'celik')};
Object.assign(EY,{kr(k){if(k!==KRS)KRD=0;KRS=k;ses('tik');panelCiz()},
 d9(){KK9.pz=null;KK9.pp='';KK9.t=KAM.Z;ses('tik');kay9()},
 /* takım: eldeki parçaların hepsi giyilir, hiç yoksa üstünde denenir */
 t9(s){const Z=zrG(),e=zrEl(s),n=Object.keys(e).length;if(!n||n<4&&!KK9.pz&&ZRP.every(p=>Z.g[p]===e[p])){KK9.pz=zrDort(s);KK9.t=KAM.Z;ses('tik');in9();return panelCiz()}KK9.pz=null;Z.g=e;delete Z.mg;tk9(n>3?'zafer':'');kay9()},
 s9(){zrG().g={};ses('tik');kay9()},a9(){KK9.as=KK9.as?0:1;ses(KK9.as?'davul':'tik');panelCiz()},
 b9(i){const z=zrG();G.gy.bas=+i;KK9.pz=null;if(z.g.bas)z.mg=1;KK9.t=KAM.Z;ses('tik');kay9()},
 ab9(i){const q=ahG().l.find(q=>q.no===+i);if(q){ahBin(q);KK9.t=KAM.Z-.7;kay9()}},
 m9(){delete zrG().mg;tk9();kay9()},
 p9(a){const z=zrG();KK9.t=KAM.Z;ses('tik');if(!plVar(a)){KK9.pp=KK9.pp===a?'':a;return panelCiz()}KK9.pp='';if(a===(ZRT[zrSh(z.g)]?.ar||'ben'))delete z.pl;else z.pl=a;kay9()}});
{const _g=EY.giy;EY.giy=(k,i)=>{if(kr9())KK9.t=KAM.Z;_g(k,i)}}
/* ---------- yazılar ---------- */
const plR9=a=>`<i class="z9 pr" style="--c:#${(a==='ben'?0xf0b428:PLR[a]?.[3]?.k??ZRT[plS(a)].k).toString(16).padStart(6,'0')}"></i>`;
const kt9=(im,ad,al,yok,a,ek='')=>`<button data-a="${a}" class="k9k${yok?' y':''}" aria-pressed="${al}">${im}<b>${ad}</b>${ek}</button>`,
 say9=s=>ZRP.filter(p=>zrVar(s,p)).length;
/* kartın altındaki küçük yazı */
const zrf9=s=>{const f=zrFy(s);return`<small>${!f?'Senin':say9(s)?'Kalanı '+f:f+' altın'}</small>`};
function tkm9(){const s=b9();if(!s)return'<p>Üstünde zırh yok. Aşağıdan bir şehre dokun, zırhı üstünde gör.</p>';const t=ZRT[s],e=say9(s),f=zrFy(s),tam=ZRP.every(p=>g9()[p]===s);
 return`<div class="k9t"><b>${t.ad} zırhı</b>${f?`<em>${f} altın</em>`:''}</div>${f?`<p class="k9f">${KK9.pz?zrInd(KK9.pz)?'Şimdilik deniyorsun. ':'Zırh getiriliyor... ':''}${e?'Kalanı ':''}${KD9[s]}, terzide.</p>`:''}<p class="ok">${t.tk.split(': ')[1].replace(/^./,q=>q.toLocaleUpperCase('tr'))}${tam?'':' (Zırh tamamsa.)'}</p><p>${ZRO}</p>`}
function det9(n){const g=g9();
 if(n==='bas'){const z=zrG(),s=g.bas,tk=s&&(KK9.pz||!z.mg),bk=GIY.bas[1].map((_,i)=>i).filter(i=>G.gy.has.includes('bas'+i)||G.gy.bas===i);
  return[(s?kt9(zr9(s,'bas'),'Miğfer',!!tk,0,'m9'):'')+bk.map(i=>kt9(img(giyRes('bas',i)),GIY.bas[1][i][0],!tk&&G.gy.bas===i,0,'b9:'+i)).join(''),
   tk?`<div class="k9t"><b>${ZRT[s].p.bas[0]}</b></div><p>${ZRT[s].p.bas[2]}</p><p>İstersen gezerken başlığını tak, miğferin savaşta yine başında olur.</p>`:`<div class="k9t"><b>${GIY.bas[1][G.gy.bas][0]}</b></div>${s?'<p>Gezerken bunu takıyorsun. Savaşta miğferin yine başında.</p>':'<p>Başlık savaşta korumaz.</p>'}<button data-a="bacik" class="alt">${G.sc?.ac?'Başlığını tak':'Başı açık gez'}</button>`]}
 if(n==='pel'){const p=pl9(),v=plVar(p),L=['ben',...Object.keys(PLR).filter(a=>PLR[a][3]&&plVar(a)),...Object.keys(ZRT).sort((a,b)=>!!say9(b)-!!say9(a)).map(s=>ZRT[s].ar)];return[L.map(a=>kt9(plR9(a),a==='ben'?'Devem':PLR[a][3]?.ad||ZRT[plS(a)].ad,p===a,!plVar(a),'p9:'+a)).join(''),`<div class="k9t"><b>${PLR[p][0]}</b></div><p class="ok">${PLR[p][1]}</p>${v?'<p>Her zırhla takılır, zırhın yoksa da olur.</p>':`<p class="k9f">Şimdilik deniyorsun. ${ZRT[plS(p)].ad} zırhını alınca bu da senin olur.</p>`}`]}
 if(n==='at'){const A=ahG(),b=ahBen(),l=A.l.filter(q=>q===b||!ahKt(q)&&!ahYv(q)&&!q.gb).sort((p,q)=>(q===b)-(p===b)||(q.sk!=null)-(p.sk!=null)||ahOrt(q)-ahOrt(p));return[l.map(q=>kt9(img(ahRs(q)),q.ad,q===b,0,'ab9:'+q.no)).join(''),`<div class="k9t"><b>${b.ad}</b></div><p>${HAYV[b.t].ad}${b.yr?', '+ahHl(b):''}. Savaşta ona sen binersin.</p>${ahOzY(b)}`]}
 if(n==='kilic'){const w=slSen(),K=GIY.kilic[1],l=K.map((_,i)=>i).filter(i=>G.gy.has.includes('kilic'+i)||G.gy.kilic===i);return[l.map(i=>kt9(img(giyRes('kilic',i)),K[i][0],w==='kilic'&&G.gy.kilic===i,0,'slk:'+i)).join('')+['hancer','balta','kargi','yay'].map(k=>kt9(img(slRes('sen',k)),SLB[k].ad,w===k,!slG().sn[k],'sls:'+k)).join(''),`<div class="k9t"><b>${w==='kilic'?K[G.gy.kilic][0]:SLB[w].ad}</b><em>%${slSq(w)}</em></div><p>${SLB[w].n}</p><p>Yüzde ne kadar yüksekse o kadar sert vurursun. ${w==='kilic'?'Kılıcı demircide, baltayı, kargıyı ve yayı köydeki silahlıkta yaparsın.':''} ${w==='kilic'?soAnaY():`Sağlamlığı %${soYz(slG().sn[w])}.`} Kırılana kadar tam güçle vurur.</p>`]}
 const L=GIY[n][1],l=L.map((_,i)=>i).filter(i=>G.gy.has.includes(n+i)||G.gy[n]===i),i=G.gy[n];return[l.map(q=>kt9(img(giyRes(n,q)),L[q][0],i===q,0,`giy:${n}:${q}`)).join(''),`<div class="k9t"><b>${L[i][0]}</b></div><p>${LVAD[LVG[n][i]]}.${l.length<2?` Başkası yok. ${n==='kaftan'?'Şehirde terziye uğra.':'Yenisini şehirde bulursun.'}`:''}</p>`]}
const yr9s=n=>{const g=g9();if(n==='zirh')return b9()?zr9(b9(),'tam'):'';if(n==='bas')return g.bas&&(KK9.pz||!zrG().mg)?zr9(g.bas,'bas'):img(giyRes('bas',G.gy.bas));if(n==='pel')return plR9(pl9());if(n==='at')return img(ahRs(ahBen()));if(n==='kilic'&&slSen()!=='kilic')return img(slRes('sen',slSen()));return img(giyRes(n,G.gy[n]))};
/* savaşa götürülen dört güç en üstte büyük durur */
function gc9(){if(!G.kyn)return'<div class="k9t"><b>Savaş güçlerin</b></div><p>Köyünü kurunca meydan savaşları açılır. O zaman savaşa götüreceğin dört gücü burada seçersin.</p>';const g=meyG();return`<div class="k9g">${[0,1,2,3].map(i=>{const k=g.gs[i];return k?`<button data-a="ggs:${k}" class="${k===MEYGS?'s':''}">${gcIm(k)}<b>${MEYGU[k].ad}</b></button>`:'<span><b>Boş</b></span>'}).join('')}</div>${g.ps?`<p class="ok"><b>${MEYPA[g.ps].ad}:</b> ${MEYPA[g.ps].n}</p>`:''}${meyGucHtml()}`}
const hal9=()=>['yolun','adin','etki'].includes(KRS);
pKisi=function(){const p=G.p,b=basamak().b,n=s9();if(n&&!KP9[n]||!n&&!['zirh','gucler'].includes(KRS)&&!hal9())KRS='zirh';const sv=KRS==='gucler',hl=hal9(),L=['zirh','bas','kaftan','at'],Rr=['kilic','pel',...(srtV()?['sirt']:[]),...(belV()?['bel']:[])],
 yv=k=>{const m=yr9s(k);return`<button data-a="kr:${n===k||k==='zirh'?'zirh':'g_'+k}" class="k9y${m?'':' b'}" aria-pressed="${(n||'zirh')===k}" aria-label="${KP9[k]||'Zırh'}">${m}<span>${KP9[k]||'Zırh'}</span></button>`};let ic;
 if(sv)ic=`<div class="icrk">${gc9()}</div>`;else if(hl)ic=`<nav class="k9h">${[['yolun','Yolun'],['adin','Adın'],['etki','Etkiler']].map(([k,t])=>`<button data-a="kr:${k}" role="tab" aria-selected="${KRS===k}">${t}</button>`).join('')}</nav><div class="icrk kr-alt9">${KRS==='yolun'?yolDet():KRS==='adin'?adDet():etkiKis()}</div>`;
 else if(n){const[l,d]=det9(n);ic=`<div class="k9l">${l}</div><div class="k9d">${d}</div>`}else ic=`<div class="k9l tk">${Object.keys(ZRT).sort((a,b)=>say9(b)-say9(a)).map(s=>kt9(zr9(s,'tam'),ZRT[s].ad,b9()===s,!say9(s),'t9:'+s,zrf9(s))).join('')}</div><div class="k9d">${tkm9()}</div>`;
 return`<button data-a="kr:${hl?'zirh':'yolun'}" class="k9u" aria-label="Yolun, adın ve etkiler">${halka(p.xp/xpG(),p.sv)}<span><b>${KAD||b.ad}</b><small>${KAD?b.ad:b.alt}</small></span></button>
 <nav class="k9n"><button data-a="kr:zirh" role="tab" aria-selected="${!sv&&!hl}">Giyim</button><button data-a="kr:gucler" role="tab" aria-selected="${sv}">Savaş${G.kyn&&meyGelV()?'<i>+</i>':''}</button></nav>
 ${sv||hl?'':`<div class="k9s l${KK9.as?' as':''}">${L.map(yv).join('')}</div><div class="k9s r${KK9.as?' as':''}">${Rr.map(yv).join('')}</div><div class="k9b"><button data-a="a9" aria-pressed="${!!KK9.as}">${KK9.as?'Askerler çekilsin':'Askerlerini çağır'}</button>${KK9.pz||KK9.pp?'<button data-a="d9">Denemeyi bitir</button>':Object.keys(zrG().g).length&&!n?'<button data-a="s9">Zırhı çıkar</button>':''}</div>`}
 <section class="k9a${sv||hl?' uz':''}">${ic}</section>`};
/* seçilen kutu kaydırınca yerini kaybetmesin */
{const _p=panelCiz;let son='';panelCiz=function(){const q=()=>$('panel').querySelector('.k9l'),x=q()?.scrollLeft||0;_p();const e=q();if(!e||sek!=='karakter')return;if(son===KRS)e.scrollLeft=x;else{const s=e.querySelector('[aria-pressed=true]');if(s)e.scrollLeft=s.offsetLeft-e.clientWidth/2+s.offsetWidth/2}son=KRS}}
{const _d=EY.dug;EY.dug=function(g){if(G?.p?.puan>0)ytOto();return _d.apply(this,arguments)}}
/* ---------- eski yetenek dalları: puan kendiliğinden dağılır ---------- */
const YT9={guc:'Askerlerin artık daha sert vuruyor',lid:'Yanına iki asker daha alabilirsin',yol:'Kervanın biraz daha hızlı',tic:'Pazarlıkta elin güçlendi'};
function ytOto(){let k='';while(G?.p?.puan>0){const L=Object.keys(YT9).filter(q=>G.p[q]<10).sort((a,b)=>G.p[a]-G.p[b]);if(!L.length){G.p.puan=0;break}k=L[0];G.p[k]++;G.p.puan--}return k}
svAtla=function(){const k=ytOto();ses('zafer');setTimeout(()=>pop(`Seviye ${G.p.sv}! ${k?YT9[k]+'.':''}`,'#ffd35a'),500)};
{const _h=hud;hud=function(...a){if(G?.p?.puan>0)ytOto();return _h(...a)}}
/* ---------- filigran: henüz alınmamış bir şey üstündeyken görüntünün üstünden geçer (karakter ekranı ve dükkânda deneme) ---------- */
const FLG=document.createElement('div');FLG.id='flg';FLG.hidden=true;FLG.setAttribute('aria-hidden','true');cv.after(FLG);
const flYer=()=>{if(!G)return'';if(kr9()){const z=KK9.pz;if(KK9.pp)return KD9[plS(KK9.pp)]+' satılır';if(!z||c9()!==z)return'';const p=ZRP.find(p=>z[p]&&!zrVar(z[p],p));return p?KD9[z[p]]+' satılır':''}
 if(typeof IC==='undefined'||!IC||IC.t2!=='terzi'||IC.ph!=='dene'||IC.yeni==null)return'';const k=IC.cat,y=IC.yeni;if(k==='zirh'){const[s,p]=y.split('-');return(p==='hepsi'?say9(s)<4:!zrVar(s,p))?KD9[s]+' satılır':''}return G.gy.has.includes(k+y)||G.gy[k]===y?'':'Çarşıda satılır'};
let FLS='';function flCiz(){const y=flYer();if(y===FLS)return;FLS=y;FLG.hidden=!y;if(y)FLG.innerHTML=`<svg width="100%" height="100%"><defs><pattern id="flp" width="210" height="150" patternUnits="userSpaceOnUse" patternTransform="translate(${innerWidth/2} ${innerHeight/2}) rotate(-24) translate(-105 -40)">${[[105,45],[0,120],[210,120]].map(([x,v])=>`<text x="${x}" y="${v}">Satın al</text><text class="k" x="${x}" y="${v+16}">${y}</text>`).join('')}</pattern></defs><rect width="100%" height="100%" fill="url(#flp)"/></svg>`}
{const _k=kare;kare=function(...a){flCiz();return _k(...a)}}
