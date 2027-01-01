/* Oyunu dışarıya açınca gerekenler: görüş yazma, kayıt yedeği, tam ekran, ana ekrana ekleme.
   Görüş sunucuya gitmez: yazı, oyunun o anki haliyle birlikte WhatsApp'a ya da panoya verilir, ne eklendiği oyuncuya görünür */
const GRSN='';/* kullanıcının WhatsApp numarası: 905xxxxxxxxx. Boşsa oyuncu kişiyi kendi seçer */const SRUM='3101D',DOKN=matchMedia('(pointer:coarse)').matches,IOS=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1,TEK=matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches||!!navigator.standalone;
let YDP=null,GRD='';addEventListener('beforeinstallprompt',e=>{e.preventDefault();YDP=e});try{navigator.storage?.persist?.().catch?.(()=>{})}catch(e){}
/* oyunun o anki hali, tek satır */
function halim(){const u=navigator.userAgent,c=/iPhone/.test(u)?'iPhone':IOS?'iPad':/Android/.test(u)?'Android'+(u.match(/Android ([\d]+)/)?.[1]?' '+u.match(/Android ([\d]+)/)[1]:''):'Bilgisayar',k=GRD?SRM[GRD]?.[0]:MNU?'Ana menü':'';
 return`${KAD?KAD+', ':''}${G.gun}. gün, ${s8(Math.round(G.altin))} altın, ${mnYer()}${k?', '+k:''}. ${c}, ${innerWidth}×${innerHeight}, saniyede ${Math.round(1000/Math.max(ort,1))} kare, sürüm ${SRUM}${HTL.length?'. Hata: '+HTL.join(' | '):''}`}
const grsYazi=()=>`İpek Yolu görüşüm: ${SOR.e.querySelector('textarea').value.trim()}\n\n(${halim()})`;
/* k: hangi sahnedeyken basıldı */
function grsAc(){GRD=MNU?'':srKon();if(!SOR)srAc('');SOR.e.firstChild.classList.add('grs');srCiz(`<h2>Görüşünü yaz</h2><textarea rows="4" maxlength="900" placeholder="Ne hoşuna gitti, nerede takıldın?"></textarea><p>Mesaja şu da eklenir: ${halim().replace(/[<>&]/g,' ')}</p><small id="grsu" role="status"></small>`,`<button class="alt" data-q="x">Vazgeç</button><button class="alt" data-q="grk">Kopyala</button><button class="nar" data-q="grw">WhatsApp</button>`);SOR.e.querySelector('textarea').focus()}
const grsBos=()=>{if(SOR.e.querySelector('textarea').value.trim())return 0;$('grsu').textContent='Önce bir iki söz yaz.';SOR.e.querySelector('textarea').focus();return 1};
async function yazKop(t){try{await navigator.clipboard.writeText(t);return 1}catch(e){const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();let k=0;try{k=document.execCommand('copy')}catch(e){}a.remove();return k}}
const dosyaAd=()=>`ipekyolu-${KAD?KAD.replace(/[ .]+/g,'_')+'-':''}${G.gun}-gun.json`;
const YAY={grs:grsAc,
 grw(){if(grsBos())return;open('https://wa.me/'+GRSN+'?text='+encodeURIComponent(grsYazi()),'_blank','noopener');$('grsu').textContent='WhatsApp açılmadıysa Kopyala’ya bas.'},
 async grk(){if(grsBos())return;const k=await yazKop(grsYazi());if(SOR&&$('grsu'))$('grsu').textContent=k?'Kopyalandı, istediğin yere yapıştır.':'Kopyalanamadı.'},
 /* telefonda paylaş penceresi (Dosyalar'a kaydet, kendine yolla), bilgisayarda indirme */
 async ydk(){if(!GR&&!MNU)kaydet();let s=null;try{s=localStorage.getItem(KEY)}catch(e){}if(!s)return pop('Daha kayıt yok');const f=new File([s],dosyaAd(),{type:'application/json'});if(DOKN&&navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){if(e.name==='AbortError')return}}
  const a=document.createElement('a'),u=URL.createObjectURL(f);a.href=u;a.download=f.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),9000);pop('Kayıt indirildi','#9df0ab')},
 yyk(){const i=document.createElement('input');i.type='file';i.accept='.json,application/json,text/plain';i.onchange=()=>i.files[0]&&yedekOku(i.files[0]);i.click()},
 yev(){window.KYT=1;try{localStorage.setItem(KEY,YAY.s)}catch(e){}location.reload()},
 tam(){const d=document;if(d.fullscreenElement)d.exitFullscreen();else d.documentElement.requestFullscreen?.().catch(()=>{})},
 yty(){yatay()},
 async ekl(){const y=YDP;YDP=null;await y?.prompt()}};
/* dosya başkasından gelebilir: yapısına ve içinde kod olup olmadığına bakılır */
const yedekTamam=s=>{try{const g=JSON.parse(s);return s.length<4e6&&g?.v===4&&g.p&&g.gy&&Array.isArray(g.hay)&&Number.isFinite(g.altin)&&Number.isFinite(g.gun)&&!/<\s*(script|img|svg|iframe|object|embed|link|style|a)\b|\bon\w+\s*=|javascript:/i.test(s)?g:null}catch(e){return null}};
async function yedekOku(f){let s='';try{s=await f.text()}catch(e){}const g=yedekTamam(s);srAc('');if(!SOR)return;if(!g)return srCiz('<h2>Bu dosya olmadı</h2><p>Bu bir İpek Yolu kaydı değil ya da bozulmuş.</p>','<button class="nar" data-q="x">Tamam</button>');YAY.s=s;srCiz(`<h2>Bu kayda geç</h2><p>${Math.round(g.gun)}. gün, ${s8(Math.round(g.altin))} altın. Şu anki kervanın yerine bu gelir.</p>`,'<button class="alt" data-q="x">Vazgeç</button><button class="nar" data-q="yev">Yükle</button>')}
/* yatay oyun: Android'de ekranı kendi çevirir, izin vermeyen telefonda (iPhone) çevirmesini söyler */
const yatik=()=>innerWidth>innerHeight;
async function yatay(){const y=yatik()?'portrait':'landscape',d=document,o=screen.orientation;ses('tik');
 try{if(!o?.lock)throw 0;if(!d.fullscreenElement&&!TEK)await d.documentElement.requestFullscreen();await o.lock(y);return}catch(e){}
 $('ytk')?.remove();const e=d.createElement('div');e.id='ytk';e.className=y==='portrait'?'dk':'';e.setAttribute('role','status');e.innerHTML=`<i></i><b>Telefonunu ${y==='portrait'?'dik tut':'yan çevir'}</b><small>Dönmüyorsa telefonun döndürme kilidini aç</small>`;
 const bit=()=>{removeEventListener('resize',don);e.remove()},don=()=>{if(yatik()===(y==='landscape'))bit()};addEventListener('resize',don);e.onclick=bit;$('oyun').append(e);setTimeout(bit,9000)}
/* Ayarlar'ın altı: hem ana menüde (data-m) hem oyun içinde (data-a) */
const yayAyar=d=>{const b=(a,t)=>`<button class="alt" ${d}="${a}">${t}</button>`,g=[b('glg','Oyun günlüğü'),b('ydk','Kaydı yedekle'),b('yyk','Yedeği yükle')],e=[DOKN?b('yty',yatik()?'Dik oyna':'Yatay oyna'):'',!TEK&&document.fullscreenEnabled?b('tam','Tam ekran'):'',YDP?b('ekl','Ana ekrana ekle'):''].filter(Boolean);
 return`<div class="iki ik2">${g.join('')}</div>${e.length?`<div class="iki ik2">${e.join('')}</div>`:''}${IOS&&!TEK?'<p class="mut">Tam ekran için tarayıcıda Paylaş’a, sonra Ana Ekrana Ekle’ye bas.</p>':''}`};
for(const k of['grs','ydk','yyk','tam','ekl','yty'])EY[k]=()=>YAY[k]();
/* yükleme ekranı ilk sahne gelince kalkar */
{const z=setInterval(()=>{const y=$('yuk');if(!y)return clearInterval(z);if(MNU||ACS||kartC||G&&P&&say>8){clearInterval(z);y.querySelector('i')&&(y.querySelector('i').style.width='100%');y.classList.add('son');setTimeout(()=>y.remove(),450)}},80)}
/* bir akış yarıda patlarsa kilit açık kalır, oyun donmuş görünür. O zaman oyuncu son kayda döner */
addEventListener('unhandledrejection',e=>{const r=e.reason;if(!(r instanceof TypeError||r instanceof ReferenceError||r instanceof RangeError)||!kilit||MNU)return;setTimeout(()=>{if(!kilit||MNU||SOR)return;srAc('');if(!SOR)return;srCiz('<h2>Bir şey takıldı</h2><p>Oyun bir yerde şaştı. Devam et dersen son kayda döner, kervanın durur.</p>','<button class="alt" data-q="grs">Görüşünü yaz</button><button class="nar" data-q="ynl">Devam et</button>')},2500)});
YAY.ynl=()=>{window.KYT=1;location.reload()};
