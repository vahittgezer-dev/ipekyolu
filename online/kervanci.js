/* Kervanın başına köylü. k.bs = KYA sırası. Köylü yoldayken a.y0 (gidiş anı) doludur: işi durur, köyde görünmez.
   Pazarlık satışı, yol bilgisi süreyi, cesaret eşkıyayı, sadakat hesabı etkiler. Kimse geçmezse eski orta hâlli kervancı götürür.
   Kısa yol denemesi: a.dn={t1,m,n,f}, dönünce a.rp={m,n,al,i}, yanına gidince anlatır. p.dnd bir kere denendi */
const kcP=i=>i!=null&&i>=HKB&&KYA[i]?.b7?KYA[i]:null,kcAd=k=>kcP(k?.bs)?.ad||'Kervanbaşı',
 kcHz=i=>{const p=kcP(i);return p?lp(1.12,.8,p.r[3]/100):1},kcSt=i=>{const p=kcP(i);return p?lp(.66,.92,p.r[2]/100):.78},kcCs=p=>kl((p.r[4]-25)/75,.05,.92);
const KCL=[2,3,4],kcOrt=p=>KCL.reduce((a,i)=>{const q=hkAr(p,i);return a+(q?(q[0]+q[1])/2:44)},0);
/* öğren ve ustalaş; huyu yeni belli olduysa haber */
function kcOgr(p,i,d){const b=p.b7[i];hkOgr(p,i,d);if(KCL.includes(i))p.r[i]=Math.min(p.pt[i],p.r[i]+d*6);if(b<.5&&p.b7[i]>=.5){const r=p.r[i];if(r>=74)haber(`${p.ad} meğer ${HKOV[i][0]}`);else if(r<=38)haber(`${p.ad} ${HKOV[i][1]}`)}}
const kcSatir=p=>`<div class="kcr"><b>${p.ad}</b><small>${p.is}</small>${hkTab(p,KCL)}</div>`;
/* kim geçsin: KYA sırası, -1 hiç kimse, null vazgeç */
async function kcSec(){const L=G.kyn.al.filter(a=>kcP(a.i)&&!a.y0).sort((a,b)=>kcOrt(KYA[b.i])-kcOrt(KYA[a.i]));if(!L.length)return-1;const n=innerHeight<520?2:3,sf=Math.ceil(L.length/n);let s=0;
 for(;;){const D=[['Köylü gitmesin','Kervanı devecin götürür, orta hâlli satar','alt'],...(sf>1?[[`Diğerleri ${s+1}/${sf}`,'','alt']]:[]),['Vazgeç','','alt']],q=L.slice(s*n,s*n+n),c=await kart('Kervanın başına kim geçsin?','',D,q.map(a=>[kcSatir(KYA[a.i]),'Seç']),'kcs');if(c>=100)return q[c-100].i;if(c===0)return-1;if(c===D.length-1)return null;s=(s+1)%sf}}
const kcYer=()=>{if(kynBu()&&!YR.yap&&!YR.sur&&!YR.kus){KHSN='';nokKur();etkKur()}};
function kcCik(i){const a=G.kyn.al.find(a=>a.i===i);if(a){a.y0=kynAn();KHSN=''}}
/* yolda eşkıya: başındaki yürekliyse kendi halleder */
function kcEs(k){const p=kcP(k.bs);if(!p)return 0;const w=Math.random()<kcCs(p)*(sgN(k)?1:.45);kcOgr(p,4,.2);if(!w){haber(`Eşkıya yolu kesti, ${p.ad} tek başına baş edemiyor`,'#ffce7a');return 0}const n=ri(8,22);kazan(n);xpKat(8);haber(`${p.ad} eşkıyayı kaçırdı, ${n} altınlarını da aldı`,'#9df0ab');return 1}
/* malı o sattı: pazarlığı belli olur, sadakati zayıfsa hesap eksik çıkabilir */
function kcSatti(k,t){const p=kcP(k.bs);if(!p||!t)return t;kcOgr(p,2,.18);if(p.r[6]<42&&Math.random()<.35){const e=Math.max(1,Math.round(t*rr(.05,.12)));hkOgr(p,6,.2);haber(`Hesapta ${e} altın eksik, ${p.ad} “yolda düşmüştür” diyor`,'#ff9aa8');return t-e}return t}
/* ---------- kısa yolda deneme ---------- */
const kcMal=()=>Object.keys(SEH[G.kyn.s].i).filter(m=>MAL[m]&&!MAL[m].z&&Math.floor(kynN(m))>=1).sort((a,b)=>SEH[G.kyn.s].i[b]-SEH[G.kyn.s].i[a])[0];
function kcDug(a){const p=KYA[a.i],o=G.kyn.al.find(q=>q.dn);if(p.dnd)return null;return['Kısa yolda dene',o?`Şimdi ${KYA[o.i].ad} yolda`:kcMal()?'Kervancılığı belli olur':`${kynE(SEH[G.kyn.s].ad,1)} satılacak mal yok`,'alt',!!o||!kcMal()]}
async function kcDene(a){const p=KYA[a.i],K=G.kyn,m=kcMal();if(!m)return 0;const n=Math.min(3,Math.floor(kynN(m))),dk=kynGer('ev',K.s)*2*kcHz(a.i);
 const c=await kart(p.ad,`“${kynMAd(m,n)}, öyle mi? ${kynE(SEH[K.s].ad)} gider, satar, gelirim. Eşek yolu biliyor, ben de eşeği.”`,[['Yolun açık olsun',`Yaklaşık ${kynSr(kynGer('ev',K.s)*2)} sürer`,'nar'],['Vazgeç','','alt']]);if(c)return 0;
 const f=K.dep[m]?.f??G.mal[m]?.f??0;let k=kynTasi(K.dep,{},m,n);if(k<n)k+=kynTasi(G.mal,{},m,n-k);const g=kynAl(a);if(g)pop('+'+g,'#9df0ab');a.dn={t1:kynAn()+dk*6e4,m,n:k,f};p.dnd=1;kcCik(a.i);kcYer();ses('davul');hud();kaydet();return 1}
const KCSZ={2:[['“Adam çok dertliydi, biraz ucuza verdim. Sonra atına binip gitti. At da benimkinden iyiydi.”'],['“Ne çok ne az. O biraz indi, ben biraz çıktım, ortada tokalaştık.”'],['“Üç kişiyi başıma topladım, birbirlerine fiyat yükselttiler. Ben yalnız başımı salladım.”']],
 3:[['“Aynı köprüden üç kere geçtim. Üçüncüde köprüdeki amca çay verdi.”'],['“Bir yerde yanlış saptım, çobana sordum. O da bilmiyormuş, beraber bulduk.”'],['“Değirmenin arkasından bir yol var, yarım saat kısalttım. Eşek bile şaşırdı.”']],
 4:[['“Çalıdan bir ses geldi, ağaca çıktım. Tavşanmış. İnmem biraz sürdü.”'],['“Yolda iki kişi peşime takıldı. Türkü söyledim, vazgeçtiler. Sesimden mi, bilmem.”'],['“İki kişi önümü kesti. ‘Siz de mi şehre?’ dedim, yük taşıttım.”']]};
async function kcRapor(a){const p=KYA[a.i],q=a.rp,i=KCL.slice().sort((x,y)=>abs(p.r[y]-52)-abs(p.r[x]-52))[0],v=p.r[i]<46?0:p.r[i]<70?1:2;delete a.rp;const mL=msHes({bs:a.i,hay:[1]},q.al,q.al),mT=mL.reduce((t,x)=>t+x[2],0);kazan(q.al-mT);kynSay();G.ist.kar+=Math.round(q.al-mT-q.f*q.n);ses('altin');paraUc();
 const o=KCL.reduce((s,j)=>s+p.r[j],0)/3;await kart(`${p.ad} döndü`,KCSZ[i][v][0]+(mT?` ${q.al} altına sattı, yolda ${mT} altın harcadı: ${msYz(mL)}.`:''),[[`${q.al-mT} altın`,'','nar']],[[hkTab(p,KCL),''],[`<div><small>${kynMAd(q.m,q.n)} sattı</small><b>${o>=62?'Kervanı ona bırakabilirsin':o>=48?'Yakın yollarda iş görür':'Kervancılık pek ona göre değil'}</b></div>`,'']],'hkk');xpKat(10);kcYer();hud();kaydet()}
{const _k=kynKonus;kynKonus=async function(a){return a.rp?kcRapor(a):_k(a)}}
function kcTik(){if(!G?.kyn||SHD||MNU||GR||window.KYT)return;const K=G.kyn,an=kynAn();let d=0;for(const a of K.al){
 if(a.dn&&an>=a.dn.t1){const p=KYA[a.i],q=a.dn;delete a.dn;a.rp={m:q.m,n:q.n,f:q.f,al:Math.max(1,Math.round(q.n*fair(K.s,q.m)*kcSt(a.i)))};for(const i of KCL)kcOgr(p,i,.3);haber(`${p.ad} şehirden döndü, yanına git, anlatsın`,'#9df0ab');ses('cansiz')}
 /* döndü: dururken geçen süre işine sayılmaz */if(a.y0&&!a.dn&&!a.nb&&!K.kv.some(k=>k.bs===a.i)){a.t0+=Math.max(0,an-a.y0);delete a.y0;d=1}}
 if(d){kcYer();if(!kilit)hud();kaydet()}}
setInterval(()=>kcTik(),1000);
/* köyde görünmez, yanına gidilmez */
{const _k=khKur;khKur=function(){_k();KHA=KHA.filter(g=>g.ai==null||!G.kyn.al.find(a=>a.i===g.ai)?.y0)}}
{const _n=nokKur;nokKur=function(){_n();if(!kynBu())return;const L=G.kyn.al;YER=YER.filter(q=>!/^ky\d/.test(q.id)||!L[+q.id.slice(2)]?.y0);for(const q of YER)if(/^ky\d/.test(q.id)&&L[+q.id.slice(2)]?.rp)q.dg=`${KYA[L[+q.id.slice(2)].i].ad} döndü, dinle`}}
