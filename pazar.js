/* Pazarlık = laf ve cevap. Adam fiyatına bir sebep söyler (CLA), önüne üç cevap gelir. Sebebini çürüten cevap fiyatı indirir,
   az ilgili cevap biraz indirir, ilgisiz cevap sabrını yer. Huy (HYSV) hangi cevabı sevdiğini, hangisine kırıldığını belirler.
   Cevap türleri: F fiyat bilgisi, K malı ele almak, T toptan (satarken taşımayı üstlenmek), R rest çekmek, G gönül almak.
   Zar yalnız blöfte var. Kilim: müşteri itiraz eder (KIT), iki cevap hakkın var, huy KHUY. */
const HMLE=3,HYA={geveze:'Lafı ve övgüyü sever. Rakam onu sıkar.',sessiz:'Malı eline alana saygı duyar. Övgüden hoşlanmaz.',gurur:'Övülünce yumuşar. Kusur arayana kırılır.',kumar:'Rest çekeni sever. Övgüye kanmaz.',hesap:'Rakama saygılıdır. Blöfü hep yakalar.',acele:'Toptan alana bayılır. Mala uzun bakılınca sıkılır.',merak:'Malı kurcalayanı sever. Kalkıp gidene küser.'},
/* huy: [sevdiği, kırıldığı] */
HYSV={geveze:'GF',sessiz:'KG',gurur:'GK',kumar:'RG',hesap:'F',acele:'TK',merak:'KR'},
/* sebep: d çürüten cevap, y biraz tutan cevap, n derdi neydi */
CLA={al:{
 yol:{d:'F',y:'T',n:'başka yerin fiyatıydı',l:['Yolu uzun bunun. Başka şehirde de bu para.','Bu fiyata başka şehirde yüzüne bakmazlar.','Çarşının değil, memleketin en ucuzu benim.','Başka yerde ucuzunu bulursan bana da haber ver.']},
 kalite:{d:'K',y:'F',n:'malın sağlamlığıydı',l:['Kusuru yok. Olsa görürdüm, bakmadım ama görürdüm.','Elden geçirdim, sapasağlam. Hangi elden, sorma.','Bundan iyisini yapan usta daha doğmadı.','Malıma gözüm kapalı kefilim. Açınca da bakmadım.'],h:['Kusuru yok. Huyu var, o ayrı.','Sapasağlam. Ağzını açtırma, nefesi ağırdır.']},
 masraf:{d:'T',y:'F',n:'masraftı',l:['Kira, çırak, kandil yağı. Hepsi bir yüke biniyor.','Bir yük için teraziyi kuruyorum, terazi de yoruluyor.','Tek tek satmakla raf boşalmıyor ki.','Az alana pahalı. Çözmesi, bağlaması aynı iş.']},
 alici:{d:'R',y:'F',n:'seni aceleye getirmekti',l:['Sabah biri fazlasını verdi. Akşama dönecek.','Kapıda üç kişi bekliyor. Şu an görünmüyorlar.','Bunu ayırtan var. Adını hatırlamıyorum.','Sen almazsan yanındaki alır. Yanında kimse yok ama gelir.']},
 duygu:{d:'G',y:'T',n:'gönlüydü',l:['Bunun başında kaç gece uyumadım, soran yok.','Emek bu, emek. Fiyatı belim söylüyor.','Herkes fiyatını soruyor, kimse güzelmiş demiyor.','Babam da bu tezgâhta dururdu. O da ucuza vermezdi.'],h:['Bunu elimle büyüttüm, soran yok.','Adını ben koydum. Fiyatını da ben koyarım.']}},
sat:{
 yol:{d:'F',y:'K',n:'başka yerin fiyatıydı',l:['Bundan çarşı dolu. Kim fazlasını verir?','Fiyatı düştü bunun, haberin yok galiba.','Başka şehirde de bu kadar eder, boşuna arama.','Bu mala daha çok veren varsa tanıştır.']},
 kalite:{d:'K',y:'G',n:'malın sağlamlığıydı',l:['Bu mal bana biraz yorgun göründü.','Kaç gün deve sırtında kaldı bu? Ezilmiştir.','Dışı güzel. İçini kimse söylemiyor.','Böyle parlak duranın altında bir şey çıkar.'],h:['Yaşı geçmiş bunun.','Topallıyor mu o, bana mı öyle geldi?']},
 masraf:{d:'T',y:'G',n:'masraftı',l:['Hamal parası var bunun, onu da düştüm.','Depoya kim taşıyacak? Ben değil.','Malı almak kolay, yerine koymak masraf.','Sırtım tutuk. Hamal da sırtına göre para istiyor.']},
 alici:{d:'R',y:'F',n:'seni aceleye getirmekti',l:['Yan dükkân aynısını ucuza bırakıyor.','Almasam da olur. Rafım zaten dolu.','İstersen başkasına sor. Ben buradayım.','Dün biri yarı fiyatına verdi, üstüne çay ısmarladı.'],h:['Almasam da olur. Ahır zaten dolu.','İstersen başkasına sor. Ben buradayım.']},
 duygu:{d:'G',y:'F',n:'gönlüydü',l:['Kırk yıldır bu işteyim. Fiyatı ben bilirim.','Fazla verirsem çarşı arkamdan güler.','Benim bir dediğim bugüne dek iki olmadı.','Bana fiyat öğreten çok oldu. Hepsi iflas etti.']}}},
/* cevabı duyunca: [tuttu, tutmadı] */
HTP={geveze:[['Vay, sen de konuşmayı biliyormuşsun!','Bak bunu komşuya da anlatacağım.'],['Ne alakası var şimdi?','Ben başka şey anlatıyordum!']],sessiz:[['(Başını salladı.)','…Doğru.'],['(Kaşı kalktı.)','Hayır.']],gurur:[['Hah. İşten anlıyormuşsun.','Buna diyeceğim yok.'],['Bunu duymamış olayım.','Beni dinlemiyorsun.']],kumar:[['Bu eli sen aldın.','Güzel oynadın.'],['Kötü el.','Ben başka kâğıda bakıyordum.']],hesap:[['Yazdım. Haklısın.','Hesap tuttu.'],['Bu hesaba girmez.','Bunu hangi sütuna yazayım?']],acele:[['Tamam tamam, haklısın.','İyi dedin, kısa dedin.'],['Vakit yiyorsun!','Konu bu değil. Çabuk!']],merak:[['Bunu hiç düşünmemiştim!','İşte bu ilginç.'],['Hmm. Sıkıcı.','Bunu niye söyledin?']]},
HBT=['Diyeceğimi dedim. Fiyatını söyle.','Lafım bu kadar. Sıra sende.','Benden bu kadar. Şimdi rakam konuşsun.'];
Object.assign(TKI,{cay:'cay8',F:'fyt8',K:'goz',T:'cok8',R:'kapi',G:'ov8'});
Object.assign(IK,{fyt8:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6M9 16h3"/>',cay8:'<path d="M7 5h8l-1 6 1 3a4 4 0 0 1-8 0l1-3z"/><path d="M5 20.500h12M17.500 8q3 0 2.500 3t-3.500 2.500"/>',ov8:'<path d="M12 3.500l2.500 5.300 5.800.7-4.300 4 1.200 5.800L12 16.400l-5.200 2.900L8 13.500l-4.300-4 5.800-.7z"/>',cok8:'<path d="M3 13h8v7H3zM13 13h8v7h-8zM8 4h8v7H8z"/>',son8:'<path d="M7 3h10M7 21h10M8 3c0 5 8 6 8 9s-8 4-8 9M16 3c0 5-8 6-8 9s8 4 8 9"/>',kim8:'<path d="M4 5h16v10h-8l-4.500 4v-4H4z"/><path d="M10 8.500q.3-1.500 2-1.500t2 1.500q0 1-2 2M12 12.700v.1"/>',hik8:'<path d="M12 6Q8 3.500 3.500 5v13.500Q8 17 12 19.500 16 17 20.500 18.500V5Q16 3.500 12 6zM12 6v13.500"/>',el8:'<path d="M4 12v7h3l4 2h5q2 0 3-2l2-5q.5-2-1.500-2H15V6q0-2-1.500-2T12 6v5L9 13z"/>'});
const hyBil=z=>z.hb||z.tn?.bil,hyL=z=>CLA[z.al?'al':'sat'];
const hyNok=(n,t)=>`<em class="hym" aria-label="${n} cevap hakkın kaldı"><span>${Array.from({length:t},(_,i)=>`<i class="${i<n?'':'y'}"></i>`).join('')}</span><small>cevap</small></em>`;
function hyBant(z){const b=hyBil(z),y=b&&!z.hbg;if(b)z.hbg=1;return`<div class="huy ${b?'bil':''} ${y&&z.hbk?'yeni':''}">${b?`<b>${z.hy.ad}</b><span>${HYA[z.t]}</span>`:`<b>?</b><span>${z.T?.ov||'Huyunu bilmiyorsun. Cevap verince belli eder.'}</span>`}${hyNok(z.hm,HMLE)}</div>`}
/* sıradaki sebep ve üç cevap: çürüten, biraz tutan, tutmayan. Sıra karışık */
function hyCl(z){const L=hyL(z),v=Object.keys(L).filter(k=>!z.cls.includes(k)&&(k!=='masraf'||z.m&&(!z.al||z.mx>=5))&&(k!=='yol'||z.m));if(!v.length){z.cv=null;return}
 const id=sec(v),c=L[id],dg=['F','K','T','R','G'].filter(k=>k!==c.d&&k!==c.y&&(k!=='T'||z.m&&(!z.al||z.mx>=5)));z.cls.push(id);
 const o=[c.d,c.y,sec(dg)].filter(k=>k!=='T'||z.m&&(!z.al||z.mx>=5));while(o.length<3)o.push(dg.find(k=>!o.includes(k)));z.cv={id,l:yeni('cl'+(z.al?'a':'s')+(z.hay&&c.h?'h':'')+id,z.hay&&c.h||c.l),o:o.sort(()=>Math.random()-.5)}}
const hyTop=z=>Math.max(5,z.n);
/* cevabın yazısı: [söylediğin, ne olacağı, kapalıysa neden] */
function hyCev(z,k){const a=z.al;
 if(k==='F'){const o=ornek(z);if(o)return[`“${SEH[o[0]].ad}’${EKD[o[0]]} ${o[1]} altın.”`,a?'Orada gördüğün fiyatı söylersin':'Orada verilen fiyatı söylersin'];return[a?'“Başka yerde ucuzu var.”':'“Başka yerde fazla veriyorlar.”','Blöf. Yakalarsa sabrı çok azalır']}
 if(k==='K'){if(z.hay)return a?['“Dişine bakayım.”','Kusuru varsa fiyatı iner']:['“Gel, dişine bak.”','Hayvanına güveniyorsan'];if(a){const g=kgV()&&kgGor(G.sehir,z.m);return['“Ver, elime alayım.”',g?`Baktın: kalitesi %${g[0]} ile %${g[1]} arası`:'Kusuru varsa fiyatı iner']}return['“Al eline, kendin bak.”',kgV()?`Malının kalitesi %${malK(z.m)}`:'Malına güveniyorsan']}
 if(k==='T'){if(a){const n=hyTop(z);return[`“${yu(n,z.m)} birden alırım.”`,`Tutarsa ${yu(n,z.m)} altına inemezsin`,z.acg*n*.8>G.altin?`${yu(n,z.m)} için paran yetmez`:'']}return['“Taşıması benden.”','Tutarsa 3 altın hamal parası verirsin',G.altin<3?'Hamala paran yok':'']}
 if(k==='R')return[a?'“Öyleyse ona sat.”':'“Öyleyse ondan al.”','Kalkar gibi yaparsın. Tutmazsa sabrı çok azalır'];
 return[a?'“Eline sağlık, belli oluyor.”':'“Senin gözün yanılmaz.”','Gönlünü alırsın']}
function hyDug(z){if(z.sohbet)return['',''];const yn=[];
 if(z.yd&&ytDil(z))yn.push(['dil','Tatlı dil',cip('lafını toparla','i')]);
 if(z.sab>0){if(z.T&&!z.kul.laf)yn.push(['laf','Laf at',cip('▲ hatır','i')]);if(z.sab<z.top&&!z.kul.cay)yn.push(['cay','Çay ısmarla',cip('▲ sabır','i')+cip('−2','k','altin')]);
  if(z.al&&z.m&&Object.keys(G.mal).some(m=>m!==z.m&&G.mal[m].n>(z.tks?.m===m?z.tks.n:0)))yn.push(['takas',z.tks?'Bir yük daha kat':'Takas kat',cip('malla öde')])}
 yn.push(['cik','Vazgeç','']);const cv=z.cv&&z.sab>0&&z.hm>0?z.cv.o.filter(k=>k!==z.cv.x):[];
 return[cv.length?`<div class="cvs">${cv.map(k=>{const[a,b,d]=hyCev(z,k);return B('pz:cvp:'+k,ik(TKI[k],22)+`<span><b>${a}</b><small>${d||b}</small></span>`,'class="cvb"'+(d?' disabled':''))}).join('')}</div>`:'',`<div class="tak yn8" style="grid-template-columns:repeat(${yn.length},minmax(0,1fr))">${yn.map(([k,t,c])=>B('pz:'+k,ik(k==='cik'?'kapat':TKI[k],18)+`<span>${t}</span>`+(c?`<span class="cps">${c}</span>`:''),k==='cik'?'class="cik"':'')).join('')}</div>`]}
/* hatır: adamın sana bakışı. Üç eşik, üç iş */
const HTR=[[1,'Isınırsa bir dahaki sefere','ucuz açar','fazla açar'],[2,'Severse sana söyler:','nerede pahalıya gider','nerede ucuz bulunur'],[2.7,'Dost olursa','iyi malı sana ayırır','iyi malı sana ayırır']];
function hyHat(z){const n=HTR.findIndex(h=>z.key<h[0]),h=HTR[n],y=(G.pzo||0)<2&&z.cv;return`<div class="key"><b>${KEYF[kl(Math.round(z.key)+3,0,6)]}</b><div class="ib">${z.T?HTR.map(h=>`<u class="${z.key>=h[0]?'v':''}" style="left:${(h[0]+3)/6*100}%"></u>`).join(''):''}<i style="left:${kl((z.key+3)/6)*100}%"></i></div><small>sabrı</small><div class="sab" aria-label="Sabrı">${Array.from({length:z.top},(_,i)=>`<i class="${i<z.sab?'':'y'}"></i>`).join('')}</div></div>${y?`<p class="odl og">Sebebini çürüten cevabı seç, fiyat ${z.al?'iner':'çıkar'}. İlgisiz cevap sabrını yer.</p>`:z.T?`<p class="odl">${h?`${h[1]} <b>${h[z.al?2:3]}</b>`:'<b>Dostun oldu.</b> İyi malı sana ayırır'}</p>`:''}`}
function hyNed(z){const a=z.nd8;return a?`<small class="nd ${a[1]}">${a[0]}</small>`:''}
const hyFark=(z,f0)=>{const f=Math.round(z.acg),d=Math.abs(f-f0);return d?` ${f<f0?'▼':'▲'} ${d} altın`:''};
/* reddedilen teklifin izi çubukta kalır */
function hyIz(z){const e=$('tks');if(!e||z.red==null)return;const k=(z.red-e.min)/Math.max(1,e.max-e.min);if(k<0||k>1)return;e.parentNode.insertAdjacentHTML('beforeend',`<i class="ctr" style="left:calc(${k*100}% + ${(.5-k)*30}px)"></i>`)}
const HYT={F:['Rakama diyecek lafı kalmadı'],K:['Kusuru gösterdin','Malını beğendi'],T:['Masrafı düştü'],R:['Gözü korktu, geri çağırdı'],G:['Gönlü oldu']};
/* cevabın sonucu. p: 1 çürüttü, .5 biraz tuttu, 0 tutmadı */
function hySon(z,k,p,x={}){if(PZ!==z||!z.cv)return;const H=HYSV[z.t],sev=H[0]===k&&!x.b,kiz=H[1]===k,C=hyL(z)[z.cv.id],f0=Math.round(z.acg),bl=x.b;let i=p===1?.055:p?.025:0,dk=p===1?.5:p?.15:-.6,ds=p?0:bl||k==='R'?2:1,t;
 z.yd=p?null:{s:z.sab,k:z.key,cv:z.cv,x:k};
 if(p){t=p===1?bl?'Blöfü yuttu':HYT[k][z.al?0:1]||HYT[k][0]:x.t||'Biraz işe yaradı';if(sev){i+=.025;dk+=.5;t+=', çok da sevdi'}else if(kiz){i*=.6;dk=-.6;t+=' ama kırıldı'}}
 else{t=x.t||(bl?'Blöfü yakaladı':`Derdi ${C.n}`);if(sev&&!x.t){ds--;dk=0;t+='. Yine de kızmadı'}else{if(kiz)dk=-1;t+=ds?', sabrı azaldı':''}}
 if(!z.al&&k==='T'&&p){kazan(-3);paraGit(3)}if(z.al&&k==='T'&&p){z.n=Math.min(z.mx,hyTop(z));z.nmin=z.n}
 z.hm--;z.hbk=!hyBil(z);z.hb=1;if(z.tn){z.tn.bil=1;if(bl&&!p)z.tn.bl=1}if(bl&&!p)san('soz',-1.2);z.key=kl(z.key+dk,-3,3);z.sab=Math.max(0,z.sab-ds);z.ind+=i;
 if(i>0){z.acg=lp(z.acg,pzL(z),kl(i*5,.12,.5));if(z.al)z.tek=Math.min(z.tek,z.acg)}
 const f1=Math.round(z.acg);z.nd8=[t+hyFark(z,f0),p?kiz?'n':'i':'k'];z.soz=(x.l?x.l+' ':'')+sec(HTP[z.t][p?0:1]);
 if(z.sab<=0){z.cv=null;z.soz+=' '+z.hy.so[0]}else{if(z.hm>0)hyCl(z);else z.cv=null;z.soz+=' '+(z.cv?z.cv.l:sec(HBT))}
 if(z.hm<=0)G.pzo=(G.pzo||0)+1;jest(p?kiz?'dus':'gul':'kiz');ses(p?'altin':'kotu');pzCiz(1);
 jestSah(k==='R'&&p?'kalk':'laf','gel',{f0,f1,iy:z.al?f1<f0:f1>f0}).then(v=>v&&jsAc(z))}
/* malı ele al: bak, çevir, sonra sonuç */
function hyBak(z){const hv=!!z.hay,c=z.cv,L=hyL(z)[c.id],uy=L.d==='K'?1:.5;z.yd=null;let bt=0;const son=()=>{if(PZ!==z||bt)return;bt=1;clearTimeout(z.bz);if(SH?.ph==='incele')SH.t=Math.max(SH.t,2.7);z.cv=c;
  if(hv){if(!z.al)return hySon(z,'K',L.d==='K'?1:L.y==='K'?.5:0);const s=z.hay.sr;return s==='kotu'?hySon(z,'K',uy,{l:sec(DIS.kotu)[0],t:'Kusurunu buldun'}):hySon(z,'K',0,{l:sec(s==='iyi'?DIS.iyi:DIS.bos),t:s==='iyi'?'Kusuru yok, iki yük fazla taşır':'Kusur çıkmadı'})}
  if(!z.al){const q=kgV()?malK(z.m):65;let p=L.d==='K'?1:L.y==='K'?.5:0;if(q<45)return hySon(z,'K',0,{t:`Kalitesi %${q}, kusuru gördü`});if(q<58&&p===1)return hySon(z,'K',.5,{t:`Kalitesi %${q}, idare eder dedi`});return hySon(z,'K',p)}
  const s=G.sehir,E=MAL[z.m].e,[a,b]=kgBak(s,z.m),o=(a+b)/2,kv=kgV(),d=kv?` (%${a}–%${b})`:'';if(kv)(G.kgi??={})[s+z.m]=kgP(s,z.m);
  if(o<62)return hySon(z,'K',uy,{l:sec(BAKN[E].kotu),t:'Kusurunu buldun'+d});if(o>=76){if(!kv)z.q=1.12;return hySon(z,'K',0,{l:sec(BAKN[E].iyi),t:'Kusur yok, mal çok iyi'+d})}hySon(z,'K',0,{l:sec(BAKN[E].orta),t:'Kusur çıkmadı'+d})};
 z.cv=null;shPh('incele');if(hv)mhPh('incele');PZE.bakgec=son;$('kart').innerHTML=`<p class="soz">${hv?'Dudağını kaldırdın, dişlerine baktın.':z.al?sec(BAKS[MAL[z.m].e]):'Malını iki elinle kaldırdın, her yanını gösterdin.'}</p>${B('pz:bakgec','Geç','class="alt" style="width:100%"')}`;daktilo();z.bz=setTimeout(son,canliS?(hv?2600:2200):0)}
PZE.cvp=k=>{const z=PZ;if(!z||z.jsk||!z.cv||z.hm<=0||z.sab<=0||!z.cv.o.includes(k)||z.cv.x===k||hyCev(z,k)[2])return;if(k==='K')return hyBak(z);const L=hyL(z)[z.cv.id];let p=L.d===k?1:L.y===k?.5:0,b=0;if(k==='F'&&!ornek(z)){b=1;if(p&&(z.t==='hesap'||z.tn?.bl||Math.random()<.5))p=0}hySon(z,k,p,{b})};
{const _p=pazarlik;pazarlik=function(o){const r=_p(o),z=PZ;if(z){z.hm=HMLE;z.cls=[];const k=z.tn?.ke||0;if(z.T&&k>=.55){const e=z.acg;z.acg=z.al?Math.max(z.lim*(1-k*.014),e*(1-k*.03)):Math.min(z.lim*(1+k*.014),e*(1+k*.03));z.ac0=z.acg;z.tek=z.al?z.acg*.78:z.acg*1.3;const d=Math.abs(Math.round(e)-Math.round(z.acg));if(d)z.nd8=[`Seni seviyor: ${d} altın ${z.al?'ucuz':'fazla'} açtı`,'i'];if(z.m)gordum(G.sehir,z.m,z.al?'a':'s',z.acg)}
  if(z.al&&z.m&&z.T&&z.tn.dst&&z.tn.dst<G.gun){z.tn.dst=0;(G.kgd={})[kgP(G.sehir,z.m)]=18;if(!kgV())z.q=1.12;z.nd8=['Dostun: malın iyisini sana ayırmış','i']}
  hyCl(z);if(z.cv)z.soz=(o.ger||o.tab?z.soz+' ':'')+z.cv.l}return r};
 const _d=PZE.dil;PZE.dil=()=>{const z=PZ;if(!z||z.jsk||!z.yd||!ytDil(z))return;const y=z.yd,f0=Math.round(z.acg);z.yd=null;z.sab=y.s;z.key=y.k;z.hm++;if(z.cv)z.cls.pop();z.cv=y.cv;z.cv.x=y.x;z.nd8=0;_d();z.nd8=['Lafını toparladın, yeniden cevap ver'+hyFark(z,f0),'i'];pzCiz()};
 PZE.cay=()=>{const z=PZ;if(!z||z.kul.cay)return;if(G.altin<2)return pop('Çay parası yok');kazan(-2);paraGit(2);z.kul.cay=1;z.sab=Math.min(z.top,z.sab+1);z.key=kl(z.key+.2,-3,3);z.nd8=['Çay içti, sabrı yerine geldi','i'];jest('gul');ses('altin');pzCiz()};
 const _c=PZE.cevap;PZE.cevap=i=>{const z=PZ;if(!z?.sohbet)return;const f0=Math.round(z.acg),k0=z.key,s0=z.sab;z.nd8=0;_c(i);if(PZ!==z)return;const d=z.key-k0;z.nd8=[(d>.05?'Cevabını sevdi':s0>z.sab?'Cevabına kızdı, sabrı azaldı':'Umursamadı')+hyFark(z,f0),d>.05?'i':s0>z.sab?'k':'n'];if(z.sab>0&&z.cv)z.soz+=' '+z.cv.l;pzCiz(1)};
 const _t=PZE.takas;PZE.takas=()=>{if(PZ)PZ.nd8=0;_t()};
 const _a=PZE.adet;PZE.adet=d=>{_a(d);const z=PZ;if(z?.nmin&&z.n<z.nmin){z.n=z.nmin;pop(`Toptan aldın, ${yu(z.nmin,z.m)} altı olmaz`);pzCiz()}};
 /* teklif: ilk teklifte anlaşan esnafın gözünde büyür */
 const _k=PZE.teklif;PZE.teklif=()=>{const z=PZ;if(!z||z.jsk)return;const o=z.tek,s0=z.sab,f0=Math.round(z.acg),a0=z.ac0,ilk=!z.tkn;z.tkn=1;z.nd8=0;const L=pzL(z),b=z.n>=5?1.025:1,ok=(z.al?o>=L/b:o<=L*b)&&!(z.al&&o*z.n-pzT(z)>G.altin),iy=ilk&&ok&&Math.abs(o-a0)/a0>.06;if(iy)z.key=Math.min(3,z.key+.5);_k();if(iy){pop('İlk teklifte anlaştınız, hatırın arttı','#9df0ab');xpKat(6)}if(ok||PZ!==z||z.sab===s0)return;z.red=o;const u=s0-z.sab>1;z.nd8=[(z.sab<=0?'Sabrı bitti':u?'Çok uzak bir fiyat, sabrı azaldı':'Yaklaştın, o da yaklaştı')+hyFark(z,f0),u||z.sab<=0?'k':'i'];if(z.sab<=0)z.cv=null;else if(z.cv)z.soz+=' '+z.cv.l;pzCiz(1)};
 const _b=pzBit;pzBit=function(f){const z=PZ;if(f&&z?.T&&z.tn&&z.m){if(z.key>=2.7)z.tn.dst=G.gun;if(z.key>=2&&!(G.gun-z.tn.tu<4)){z.tn.tu=G.gun;hyTuyo(z)}}return _b(f)}}
/* sevdiği adama söyler: aldığın mal nerede pahalı, sattığın mal nerede ucuz */
function hyTuyo(z){const s=G.sehir,l=Object.keys(SEH).filter(q=>q!==s&&!SEH[q].k&&(z.al?SEH[q].i?.[z.m]:SEH[q].u?.[z.m]));if(!l.length)return;const y=l.filter(q=>!G.def[q]?.[z.m]),q=sec(y.length?y:l),f=Math.round(fair(q,z.m));gordum(q,z.m,z.al?'s':'a',f);setTimeout(()=>haber(`${z.T.ad}: “${MAL[z.m].ad} ${SEH[q].ad}’${EKD[q]} ${f} altına ${z.al?'gider':'bulunur'}.”`,'#9df0ab'),2600)}
pzIs=()=>'';
/* ---------- kilim ---------- */
/* müşterinin itirazı: hangi cevabı bekliyor */
const KIT={hik:['“Bunun nesi özel?”','“Aynısı her yerde var.”','“Bu kadar para etmez ki.”'],el:['“Sağlam mı bari?”','“Dışı güzel de içi nasıl?”','“Eve gidince pişman olmayayım.”'],son:['“Bir dolaşıp geleyim.”','“Yarın da buradasın, değil mi?”','“Düşüneyim, akşama uğrarım.”'],ik:['“Seni burada ilk görüyorum.”','“Yabancıdan mal almam ben.”','“Yüzünü tanıyamadım.”']};
function khIt(c){const l=Object.keys(KIT).filter(k=>!c.kl8?.[k]&&(k!=='ik'||G.erzak>0)),k=sec(l);c.it=k;return c.itl=yeni('kit'+k,KIT[k])}
/* her huy: ad, ne yapar, hamle puanları. hik hikâye, el malı eline ver, son "son parça", ik ikram */
const KHUY={zengin:['Zengin','Paraya bakmaz, tek olsun ister.',{hik:1,el:0,son:2,ik:-1}],dar:['Kesesi dar','İyi niyete dayanamaz. Sıkıştırırsan gider.',{hik:1,el:0,son:-1,ik:2}],acele:['Aceleci','Lafı uzatma, kapıyı göster yeter.',{hik:-1,el:0,son:2,ik:-1}],titiz:['Titiz','Lafa değil dikişe bakar.',{hik:-1,el:2,son:-1,ik:0}],gosteris:['Gösterişçi','Başkasında olmayanı alır.',{hik:1,el:-1,son:2,ik:0}],merakli:['Meraklı','Her malın bir hikâyesi olsun ister.',{hik:2,el:0,son:1,ik:0}],esnaf:['Esnaf','Bu numaraların hepsini kendi de yapıyor.',{hik:-1,el:1,son:-1,ik:0}],saray:['Saray adamı','Kötü mal götüremez, elini sürüp görmeli.',{hik:0,el:2,son:1,ik:-1}],eski:['Eski toprak','Hatır için alır, acele ettirirsen küser.',{hik:1,el:0,son:-1,ik:2}],yolcu:['Yol adamı','Hikâyeyi sofrada, malı hikâyede sever.',{hik:2,el:0,son:0,ik:1}],kuytu:['Kuytu adam','Soru sorma, çabuk bitir.',{hik:-1,el:-1,son:2,ik:0}],dervis:['Derviş','Paylaşanla alışveriş eder.',{hik:1,el:0,son:-1,ik:2}]};
['zengin','dar','acele','titiz','gosteris','merakli','esnaf','saray','eski','yolcu'].forEach((h,i)=>MST[i].ht=h);['kuytu','dervis','merakli'].forEach((h,i)=>MTU[i].ht=h);
const khH=c=>c.ht||(c.d>0?'merakli':c.d<0?'acele':'titiz'),khBil=c=>!!G.mst?.[khH(c)];
const KHM={hik:['hik8','“Hikâyesi var.”','Neden özel, anlat'],el:['el8','“Al, eline bak.”','Malına güven'],son:['son8','“Bu son parça.”','Acele ettir'],ik:['cay8','“Buyur, bir lokma.”','Yakınlık kur']};
const KHS={kim:['“Kime alıyorsun?” dedin. Soruya cevap vermedi ama kendini anlattı.','“Evde mi kullanacaksın?” dedin. Bütün ömrünü dinledin, kısaltılmış hâlini.','Sordun. Bir an durdu, sonra içini döktü. Kilime döktü, biraz topladın.'],
 el:{i:['Parmağını dikişin üstünde gezdirdi. Parmağı ikna oldu, yüzü arkadan geldi.','Tuttu, çekti, kokladı. Geri vermek istemedi.'],n:['Aldı, baktı, geri verdi. Elini de yıkadı galiba.','“Güzel,” dedi. Hava için de öyle demişti.'],k:['Eline alınca büyüsü bozuldu. Uzaktan daha iyiydiniz ikiniz de.','Bir kusur buldu. Senin bildiğin kusuru.']},
 son:{i:['“Son mu?” Kolunu malın üstüne koydu, etrafa baktı.','Daha cümlen bitmeden kesesi çıkmıştı.'],n:['“Son mu? Olur,” dedi. Olmadı.','Omuz silkti. Son şeylerle arası böyleymiş.'],k:['“Geçen hafta da sonuncuydu,” dedi.','“Beni sıkıştırma,” dedi, kendini geri çekti.']},
 ik:{i:['Lokmayı ikiye böldü, yarısını sana verdi. Artık yabancı değilsiniz.','Yedi, dua etti, malı kucağına aldı.'],n:['Yedi, teşekkür etti. Fiyatı unutmadı.','“Tokum,” dedi ama yedi.'],k:['“Ben buraya yemeğe mi geldim?” dedi.','İkrama baktı, sana baktı. “Malın iyi olsa bunu vermezdin.”']},
 hik:{n:['Hikâyeyi dinledi. Bittiğini sen söyleyince anladı.','“Eee?” dedi. Eeesi yoktu.']}};
const khEl=c=>!c.oz&&kgV()?malK(c.m):null;
function khPuan(c,k){const s=(c.it===k?1.3:-.3)+KHUY[khH(c)][2][k]*.7;let p=s>=2?2:s>=1?1:s>-.5?0:-1;const q=k==='el'?khEl(c):null;if(q!=null)p=q<45?-1:q>=80?Math.max(1,p):p;return p}
/* hamle: [fiyat çarpanı, söz, neden, renk] */
function khOyna(c,k){const h=KHUY[khH(c)],yb=!khBil(c);if(k==='kim'){(G.mst??={})[khH(c)]=1;jest('gul');ses('altin');c.yn=1;return[1,yeni('khk',KHS.kim),`Huyunu çözdün: ${h[0]}`,'i']}
 const p=khPuan(c,k),z=p>0?'i':p<0?'k':'n',s=k==='hik'&&p?yeni(p>0?'kh':'kk',p>0?KLL.hik:KLL.hikk):yeni('kh'+k+z,KHS[k][z]),q=k==='el'?khEl(c):null;let v=p>1?1+rr(.1,.14):p>0?1+rr(.05,.08):p<0?.91:1;if(p>0){v+=G.p.tic*.005;if(c.iyk)v=1+(v-1)*.55;c.iyk=1}
 if(p){if(yb)c.yn=1;(G.mst??={})[khH(c)]=1}jest(p>0?'gul':p<0?'kiz':'dus');ses(p>0?'altin':p<0?'kotu':'tik');
 return[v,s,q!=null&&q<45?`Kalitesi %${q}, kusuru gördü`:p>0?`${c.it===k?'Aradığı cevap buydu':'Huyuna gitti'}, daha çok verir`:p<0?`${KHUY[khH(c)][2][k]<0?'Huyuna ters geldi':'Derdi bu değildi'}, daha az verir`:c.it===k?'Doğru cevap ama huyuna ters':'Derdi bu değildi',z]}
const khCep=c=>{const o=c.M/(MAL[c.m]?.f||c.M);return o>=1.5?3:o>=1.12?2:1};
function khBant(c){const b=khBil(c),h=KHUY[khH(c)],y=c.yn;c.yn=0;return`<div class="huy ${b?'bil':''} ${y?'yeni':''}">${b?`<b>${h[0]}</b><span>${h[1]}</span><i class="cep" aria-label="Kesesi ${['','dar','orta','dolu'][khCep(c)]}">${AKP.repeat(khCep(c))}</i>`:`<b>?</b><span>${c.ip}</span>`}${hyNok(c.hm,2)}</div>`}
function khDug(c){if(c.oz||!c.hm)return'';const q=khEl(c),d=[];for(const k in KHM){if(c.kl8?.[k])continue;d.push(B('kl:h.'+k,ik(KHM[k][0],20)+`<span><b>${KHM[k][1]}</b><small>${KHM[k][2]}${k==='ik'?' (1 erzak)':k==='el'&&q!=null?` (%${q})`:''}</small></span>`,'class="cvb"'+(k==='ik'&&G.erzak<1?' disabled':'')))}
 if(!khBil(c))d.push(B('kl:h.kim',ik('kim8',20)+'<span><b>“Kime alıyorsun?”</b><small>Bir hak gider, huyunu öğrenirsin</small></span>','class="cvb gn"'));return`<div class="cvs iki8">${d.join('')}</div>`}
