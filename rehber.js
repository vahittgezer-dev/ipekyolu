/* Giriş rehberi: ekranda tek satır, yerde tek ok. Bir iş bitince yeni düğme açılır.
 G.rh = kaçıncı iş (RHL), 99 = bitti, yok = rehberden önceki eski kayıt. G.rhd = {ilk alış fiyatı, sayaçlar} */
const RHS=99,rhVar=()=>G?.rh!=null&&G.rh<RHS,rhD=()=>G.rhd??={},rhKy=()=>YER.find(y=>y.id==='ky_kapi')?.id||YER.find(y=>y.ky)?.id;
/* t kısa yazı, y ok, ok bitti mi, gir başlarken, son bitince (kart açabilir) */
const RHL=[
 {t:'Ağayla konuş',y:()=>'turnuva',ok:()=>G.fr.ba>0},
 {t:'Deve al',y:()=>'ahir',ok:()=>G.hay.length>0},
 {t:'Asker al',y:()=>'kisla',ok:()=>G.as.length>0},
 {t:'Kumaş al',y:()=>'araba',ok:()=>yukN()>0||G.gor.length>1,son(){const m=Object.keys(G.mal)[0];if(m){rhD().m=m;rhD().a=G.mal[m].f}}},
 {t:'Yola çık',y:()=>'kapi',ok:()=>mod==='harita'||G.sehir!=='halep'},
 {t:()=>mod==='harita'?`${SEH[ILKH].ad}’ya git`:'Yola çık',y:()=>'kapi',ok:()=>mod==='sehir'&&G.sehir!=='halep',hr:ILKH},
 {t:'Kilimini ser',y:rhKy,ok:()=>G.ist.klm>0||!yukN()&&mod==='sehir',gir(){rhD().sat=null},son:()=>rhKar(0)},
 {t:'Yeni kaftan al',y:()=>'terzi',ok:()=>G.gy.kaftan>0||G.fr.tz===2||rhD().tz>0||G.altin<KFT[1][3],gir(){G.fr.tz=G.gy.kaftan?2:1}},
 {t:'Evli düğmeye dokun',d:'ddrm',ok:()=>rhD().dr>0},
 {t:'Dönüş için mal seç',y:()=>rhT()>40?'K':null,ok:()=>G.alYer===G.sehir&&yukN()>0||mod==='harita'&&yukN()>0,gir(){G.alYer=null},son(){const y=m=>G.mal[m].yr?.[G.alYer]?.n||0,m=Object.keys(G.mal).sort((a,b)=>y(b)-y(a)||G.mal[b].n-G.mal[a].n)[0];if(m){rhD().m=m;rhD().a=G.mal[m].f}}},
 {t:'Handan erzak al',y:()=>'han',ok:()=>{const q=rhD();if(q.e==null)return 0;if(G.erzak>=q.e+8||G.altin<18)return 1;q.e=Math.min(q.e,G.erzak);return mod==='harita'},gir(){rhD().e=G.erzak}},
 {t:()=>mod==='harita'?`${SEH.halep.ad}’a dön`:'Yola çık',y:()=>'kapi',ok:()=>mod==='sehir'&&G.sehir!==rhD().s,gir(){rhD().s=G.sehir||ILKH},hr:'halep'},
 /* ikinci satış esnafa: kilimle farkı görülsün. Mala bakan esnaf yoksa ya da konuşma kapandıysa kilim */
 {t:()=>rhEs()?'Esnafa sat':'Kilimini ser',y:()=>rhEs()?.id||rhKy(),ok:()=>rhD().es>0||G.ist.klm>rhD().kl||!yukN()&&mod==='sehir',gir(){rhD().kl=G.ist.klm;rhD().sat=null;rhD().es=0},son:()=>rhKar(1)},
 {t:()=>G.altin<HAYV.deve.f?`Altın biriktir ${s8(Math.floor(G.altin))}/${HAYV.deve.f}`:'İkinci deveyi al',y:()=>G.altin<HAYV.deve.f?null:'ahir',ok:()=>G.hay.length>1}];
/* yükteki malı alan, bugün konuşmayı kapatmamış esnaf; en çok yükü olan mal önce */
function rhEs(){if(mod!=='sehir')return null;const s=G.sehir;for(const m of Object.keys(G.mal).sort((a,b)=>G.mal[b].n-G.mal[a].n)){if(MAL[m].z||G.kus[s+m]||yrN(G.mal[m],s)>=G.mal[m].n)continue;const y=YER.find(y=>y.k&&y.k===MAL[m].e&&TUC[s]?.[y.k]);if(y)return y}return null}
/* esnafa satınca: aldın/sattın kartı için, bir de kilim o malı aşağı yukarı kaça satardı */
function rhEsSat(m,n,f,a){if(!rhVar()||RHL[G.rh]?.y==null||rhD().es!==0)return;const q=rhD();q.es=n;q.m=m;q.sat={n,a:a*n,k:(f-a)*n,kf:Math.round(fair2(G.sehir,m)*1.4)}}
/* kazancı tek bakışta gösteren kart */
async function rhKar(i){const q=rhD(),z=q.sat;if(!z?.n)return;const k=Math.round(z.k),al=z.a/z.n,s=Math.round(al+z.k/z.n),iy=k>0;ses(iy?'zafer':'kotu');
 await kart(i?iy?'Bu malı sen seçtin!':'Bu mal burada para etmedi':'İlk kârın',iy?'':'Bir dahaki sefere “Çok istiyor” kısmına bak.',[['Devam','','nar']],[[kutucuk(q.m)+`<div class="ilk"><div><span class="mut">Aldın</span><b>${Math.round(al)}</b></div><i>➜</i><div><span class="mut">Sattın</span><b>${s}</b></div></div>`],[`<div class="rhk ${iy?'':'k'}">${iy?'+':''}${s8(k)} altın</div>`],...(z.kf?[[`<div class="rhf"><div class="sc"><span>Esnaf</span><b>${s}</b><small>Hepsi bir seferde, bedava</small></div><div><span>Kilim</span><b>≈ ${z.kf}</b><small>Tek tek, yer parası var</small></div></div>`]]:[])])}
let RHT=0,RHB=0,RHG=0,RHA='',RHN=null;const rhT=()=>performance.now()/1e3-RHT;
const rhBos=()=>rhVar()&&!kilit&&!kartC&&!GR&&!KG&&!KL&&!IC&&!TVS&&!ACS&&$('panel').hidden;
/* gece olduysa önce uyku */
const rhGece=()=>mod==='sehir'&&geceMi()&&G.rh>3&&G.altin>=8;
async function rhAdim(){if(!rhVar()||RHB)return;if(!rhBos()){rhCiz();return}let q=RHL[G.rh];if(!q)return rhBit();
 if(q.ok()){RHB=1;try{const i=G.rh;await q.son?.();G.rh=i+1;RHT=performance.now()/1e3;RHG=0;if(ISR)ISR=null;RHL[G.rh]?.gir?.();if(i>1&&!ACQ)ses('altin');rhAc(i+1);kaydet();DUGB='';hud();if(G.rh>=RHL.length)rhBit()}finally{RHB=0}return}
 /* ok hep doğru yeri gösterir */
 if(mod==='sehir'&&!ACQ){const id=rhGece()?'han':q.y?.(),y=id&&YER.find(y=>y.id===id);if(y&&ISR?.id!==id&&Math.hypot(y.nx-P.x,y.nz-P.z)>(y.r>0?y.r:4.5))ISR={s:G.sehir,id,ad:y.ad,x:y.nx,z:y.nz,k:simK(y)}}
 if(mod==='harita'&&q.hr&&!H.hedef&&!H.git&&!H.kamp&&KAM.Z-(rhAdim.h||-9)>3){rhAdim.h=KAM.Z;const s=SEH[q.hr];hedefSec({s:q.hr,ad:s.ad,x:s.x,z:s.z+3.4})}
 /* takıldıysa kamera yolu göstersin */
 if(mod==='sehir'&&isY()&&rhT()>30&&P.w<.1&&performance.now()/1e3-RHG>25){RHG=performance.now()/1e3;const[a,b]=yolNok(...isPos(isY()));RHN={a:Math.atan2(P.x-a,P.z-b),t:0}}
 rhCiz()}
function rhBit(){G.rh=RHS;G.fr.tz=2;kaydet();DUGB='';hud();etkKur()}
/* yeni açılan düğme parlasın */
const RHY={3:['dkis','Karakterin açıldı'],4:['dcan','Çantan açıldı'],8:['ddrm','Şehir durumu açıldı'],9:['ddef','Defterin açıldı']};
function rhAc(i){const y=RHY[i];if(!y)return;RHA=y[0];setTimeout(()=>pop(y[1],'#ffd35a'),500);setTimeout(()=>{if(RHA===y[0]){RHA='';rhPar()}},9000);rhPar();if(i===8||i===3)etkKur()}
function rhPar(){for(const b of $('dug').children)b.classList.toggle('yn8',b.id===RHA||rhVar()&&RHL[G.rh]?.d===b.id)}
function rhCiz(){let e=$('rhb');const g=rhVar()&&!kilit&&!GR&&!KG&&!KL&&!IC&&!ACS&&!TVS&&$('panel').hidden&&(mod==='sehir'||mod==='harita')&&(!ACQ||ACK);$('oyun').classList.toggle('rhv',!!rhVar());if(!e){if(!g)return;e=document.createElement('div');e.id='rhb';$('oyun').append(e)}e.hidden=!g;if(!g)return;const q=RHL[G.rh];if(!q)return;if(q.d)e.dataset.a='drm8';else delete e.dataset.a;const gc=rhGece(),t=gc?'Handa uyu':typeof q.t==='function'?q.t():q.t,h=`<span>${t}</span><u style="width:${Math.round((G.rh+.4)/RHL.length*100)}%"></u>`;if(e.innerHTML!==h){e.innerHTML=h;e.classList.remove('yn');void e.offsetWidth;e.classList.add('yn')}}
/* düğmeler sırayla */
{const _d=dugCiz;dugCiz=function(){_d();if(rhVar()&&!$('dug').hidden){const r=G.rh;for(const[id,n]of[['dkis',3],['dcan',4],['ddrm',8],['ddef',9]])if(r<n)$(id)?.remove()}rhPar()}}
{const _d=EY.dug;EY.dug=function(a){if(rhVar()&&G.rh<{kisi:3,canta:4,defter:9}[a])return;return _d.apply(this,arguments)}}
/* şehir durumu: rehberde öbür şehrin ne istediği de görünür, eşleşmeyi oyuncu bulur */
{const _d=drm8;drm8=async function(){const r=rhVar()&&RHL[G.rh]?.d;await _d();if(r)rhD().dr=1}}
EY.drm8=()=>drm8();
/* etrafta yalnız işe yarayanlar */
const RHK=new Set(['ahir','kisla','terzi','han','kapi','araba','turnuva']),rhGiz=y=>rhVar()&&G.rh<8&&!RHK.has(y.id)&&!NOK[y.id]&&!y.ky;
{const _e=etkKur;etkKur=function(){_e();if(!rhVar()||mod!=='sehir')return;for(const o of ETK)if(o.yy&&rhGiz(o.yy))o.b.remove();ETK=ETK.filter(o=>!(o.yy&&rhGiz(o.yy)))}}
{const _i=ipucu;ipucu=function(){return rhVar()?'':_i()}}
{const _g=hdCiz;hdCiz=function(){_g();if(rhVar()&&$('hd8'))$('hd8').hidden=true}}
{const _t=ilkTerzi;ilkTerzi=async function(){const r=await _t();if(rhVar())rhD().tz=1;return r}}
{const _h=hud;hud=function(){_h();rhCiz()}}
/* dedikodu rehber sürerken yazılır ama ekrana çıkmaz */
{const _h=haber;haber=function(t,c){if(rhVar()){G.hbr.unshift([G.gun,t]);G.hbr.length=Math.min(G.hbr.length,16);return}return _h(t,c)}}
let RHZ=0;const rhTik=()=>{if(KAM.Z-RHZ>.35||KAM.Z<RHZ){RHZ=KAM.Z;rhAdim()}};
{const _s=sehirAdim;sehirAdim=function(dt){_s(dt);rhTik();const n=RHN;if(n){n.t+=dt;if(n.t>1.4||kilit||P.w>.3)RHN=null;else{const e=Math.atan2(sin(n.a-P.az),cos(n.a-P.az));P.az+=e*Math.min(1,dt*3.2)}}}}
{const _h=haritaAdim;haritaAdim=function(dt){_h(dt);rhTik()}}
/* eski liste yerine tek satır */
acCiz=function(){const e=$('acl');if(e)e.remove()};
if(G&&G.fr?.ba===1&&G.rh==null)G.rh=1;
if(G)hud();
