/* Sokaktaki insanlar: durup konuşulur, iki ayrı gün sohbetten sonra köye çağrılabilir. Bilerek zor gelirler:
   günde tek çağrı, yolda ya da düşünen bir sokaklı varken yenisi çağrılmaz, çoğunun eli zayıftır, kırkta biri çok iyi çıkar.
   G.hk.sk[şehir]=[{w:yürüyenin sırası,p:aday}], aday p.sk=1, p.sn konuşulan gün sayısı, G.hk.sg son çağrı günü */
const SKSL=['“Buyur, bir şey mi soracaktın? Ekmek almaya çıktım ama ekmek bekler.”','“Beni birine benzettin galiba. Olsun, {a} ben.”','“Yol soracaksan ben de bilmiyorum. Ama konuşuruz. Adım {a}.”','“Bana mı baktın? Arkamda kimse yok, demek bana baktın. {a} ben.”'],
 SKSY=['“Yine karşılaştık! Ya şehir küçük ya ikimiz de boş geziyoruz.”','“Geçen günkü lafın aklıma geldi, yolda kendi kendime güldüm.”','“Hoş geldin. Bugün de ekmek almaya çıktım, dünkü yarım kaldı.”'],
 SKHY=['“Benim evim burada, komşum burada. Öyle hemen kalkıp gelinmez.”','“Köy güzeldir ama düzenim burada. Bir gün belki.”','“Evdekilere sordum bile, ‘otur oturduğun yerde’ dediler.”','“Sen iyi birisin. Ama köyü bilmem, yolu bilmem. Şimdilik kalayım.”'];
function skYeni(s,w){const p=hkYeni(s),kad=w.i%5===3?1:0,en=hkEn();let L=HKMS.filter(m=>!m.kv&&(m.kad==null||m.kad===kad));const L2=L.filter(m=>!en.has(m.is));if(L2.length)L=L2;const m=sec(L);
 for(const k of['kad','b','hz','kv','bb','ur'])delete p[k];const ads=new Set([...Object.values(G.hk.s).flatMap(q=>q.l),...Object.values(G.hk.sk).flat().map(q=>q.p),...(G.kyn.yn||[])].map(q=>q?.ad));do p.ad=sec(kad?HKLK:HKLE)+' '+sec(kad?HKAK:HKAE);while(ads.has(p.ad));
 const cv=Math.random()<1/40,r=Array.from({length:7},()=>ri(28,54)),q=[0,1,2,3,4,5,6].sort(()=>Math.random()-.5);r[q[0]]=cv?ri(90,97):ri(54,72);if(cv)r[q[1]]=ri(76,88);r[q[2]]=ri(16,32);
 Object.assign(p,{is:m.is,oz:m.oz,laf:m.laf,r,pt:r.map(v=>Math.min(98,v+ri(3,12))),k:KOY[w.i%5][0],gr:w.i,cz:0,sk:1,sn:0,g:G.gun+9},kad?{kad:1}:{b:['s','s','t','k','b','c','y','s','k'][Math.floor(h(w.i*3+7)*9)]},m.hz?{hz:m.hz}:{},m.bb?{bb:1}:{},m.ur?{ur:[m.ur[0],Math.max(2,Math.round(m.ur[1]*(1.35-r[1]/140))),m.ur[2]]}:{});return p}
const skL=s=>{const H8=hkG();H8.sk??={};return H8.sk[s]??=[]},skSans=p=>kl(.04+p.h*.006+(kynP().huz-50)*.001,.03,.4),
 skYol=()=>{const K=G.kyn;return(K.gl||[]).some(a=>KYA[a.i].sk)||(K.ds||[]).some(d=>d.p.sk)||K.bk!=null&&KYA[K.bk].sk};
function skSil(p){const L=skL(G.sehir),i=L.findIndex(q=>q.p===p);if(i>=0)L.splice(i,1)}
async function skCagir(p){const v=skSans(p),z=Math.random();G.hk.sg=G.gun;
 if(kynP().erzak<4){await kart(p.ad,'“Köyde ekmek bitmiş diyorlar. Çocukları aç yere götüremem.”',[['Haklısın']]);return 0}
 if(z<v){skSil(p);const n=G.hk.sns;hkAl(p);G.hk.sns=n;ses('zafer');await kart(p.ad,sec(HKYN),[['Kapım açık']]);pop(`${p.ad} köyüne geliyor`,'#ffd35a');xpKat(30);kaydet();return 1}
 if(z<v+.12){skSil(p);(G.kyn.ds??=[]).push({p,ok:Math.random()<.35?1:0,t:kynAn()+rr(15,80)*6e4});await kart(p.ad,sec(HKDS),[['Beklerim']]);kaydet();return 1}
 await kart(p.ad,sec(SKHY),[['Anlıyorum']]);kaydet();return 0}
async function skKonus(w){const s=G.sehir,L=skL(s);let q=L.find(q=>q.w===w.i);if(!q){q={w:w.i,p:skYeni(s,w)};L.push(q);while(L.length>8)L.splice(L.indexOf(L.reduce((a,b)=>b!==q&&(a===q||b.p.sn<a.p.sn)?b:a)),1)}
 const p=q.p;let soz=(p.tn?sec(SKSY):sec(SKSL)).replace('{a}',p.ad),son=null;if(!p.tn){p.tn=1;xpKat(4)}
 for(;;){const bg=p.sg===G.gun,ng=p.sn<1?'Önce biraz sohbet et':p.sn<2?'Bir gün daha konuşman lazım':hkDolu()>=12?'Köyde 12 aile var, yer yok':skYol()?'Önce yoldaki aile yerleşsin':G.hk.sg===G.gun?'Bugün birine sordun':'',v=skSans(p);
  const c=await kart(`${p.ad}, ${p.is}`,soz,[['Sohbet et',bg?'Bugün konuştunuz':'','nar',bg],['Köyüme gel',ng||(v<.15?'Hiç niyeti yok gibi':v<.27?'Kararsız duruyor':'Aklı yatıyor'),'nar',!!ng],['Nasıl biri?','','alt'],['Kolay gelsin','','alt']],son!=null&&son>=0?[[hkTab(p,[son]),'']]:[],'ikl hks');son=null;
  if(c===0){const e=p.b7.slice();soz=await hkSohbet(p);p.sn++;p.g=Math.max(p.g,G.gun+9);son=p.b7.findIndex((b,i)=>b!==e[i])}
  else if(c===1){if(await skCagir(p))break;soz=''}
  else if(c===2){await kart(`${p.ad}, ${p.is}`,'',[['Tamam']],[[hkTab(p),''],[`<div><small>${p.n} kişi, ${p.mem}</small><b>${p.oz}</b></div>`,'']],'hkk');soz=''}
  else break;kaydet()}
 w.b=1.5;kaydet()}
/* ---------- kiminle konuşulur: durduğunda yanındaki yürüyen durup sana bakar ---------- */
const SKYN={id:'sok',ad:'',nx:0,nz:0,ry:0,dg:'Konuş',r:3,f:()=>skKonus(SKYN.w),w:null};let SKH=null;
const skOlur=()=>!!G?.kyn&&!SHD&&mod==='sehir'&&!!SEH[G.sehir]&&!SEH[G.sehir].k&&G.kyn.al.length>=2&&!IC&&!GR&&!KG&&!KL&&!BKS&&!TEP&&!RZA&&!TVS&&!geceMi()&&!rhVar()&&!(typeof FNR!=='undefined'&&FNR&&!FNR.bit);
const skTan=w=>G.hk?.sk?.[G.sehir]?.find(q=>q.w===w.i)?.p;
{const _s=sehirAdim;sehirAdim=function(dt){const b=yakin===SKYN;if(b&&KN===SKYN){_s(dt);if(KN===SKYN){const w=SKYN.w;w.x=SKYN.nx;w.z=SKYN.nz;w.ry=SKYN.ry;w.v=0;w.b=1;if(yakin!==SKYN)yakin=SKYN}return}
 if(b)yakin=null;_s(dt);const o=skOlur();
 if(o&&SKH!==HALK){SKH=HALK;const L=skL(G.sehir).filter(q=>q.p.g>G.gun);G.hk.sk[G.sehir]=L;/* tanıdıkların kapıya yakın dolaşır */for(const q of L){const w=HALK.find(w=>w.i===q.w),n=w&&q.p.sn&&(frNokta(6,15)||frNokta(4,9));if(n){[w.x,w.z]=n;hedefle(w);w.b=4}}}
 let y=null;if(o&&!yakin&&!kilit&&$('panel').hidden){const d=w=>Math.hypot(w.x-P.x,w.z-P.z);if(b&&d(SKYN.w)<2.7&&HALK.includes(SKYN.w))y=SKYN.w;else if(P.w<.3){let m=2.3;for(const w of HALK)if(!w.duk&&(!w.o||w.o==='m')&&!(w.sev>KAM.Z)){const v=d(w);if(v<m){m=v;y=w}}}}
 if(y){y.b=Math.max(y.b||0,.6);y.v=0;y.ry=Math.atan2(P.x-y.x,P.z-y.z);const dg=skTan(y)?.sn?`${skTan(y).ad} ile konuş`:'Konuş',f=SKYN.w!==y||SKYN.dg!==dg;Object.assign(SKYN,{w:y,nx:y.x,nz:y.z,ry:y.ry,dg});yakin=SKYN;if(!b||f)hud()}else if(b&&!yakin)hud()}}
{const _c=sehirCiz;sehirCiz=function(...a){const r=_c(...a);if(!G?.kyn||SHD||GR||KG)return r;const Z=KAM.Z;
 if(KN===SKYN&&SKYN.w){const w=SKYN.w,p=skTan(w),s=Z<konusT;koylu(w.x,0,w.z,SKYN.ry,w.i,{f:0,w:0,konus:s,kol:s?-.8+sin(Z*2.3)*.3:-.4,dir:-1.05,kol2:-.45,dir2:s?-1.05+sin(Z*2.9)*.3:-1,...(p?.mz&&Z-p.mz[1]<1.6?{mz9:[p.mz[0],Z-p.mz[1],Math.min(1,(Z-p.mz[1])/.2,(1.6-Z+p.mz[1])/.3),w.i]}:{})})}
 else if(!KN&&skOlur())for(const q of G.hk?.sk?.[G.sehir]||[])if(q.p.sn&&q.p.sg!==G.gun){const w=HALK.find(w=>w.i===q.w);if(w&&Math.hypot(w.x-P.x,w.z-P.z)<38)ek('siv',nd(I,w.x,2.95+sin(Z*3)*.1,w.z,PI),.28,.42,.28,0xffc52e,6)}return r}}
