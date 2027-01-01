/* Bilgisayar: klavye ve fare. Dokunmatikte hiçbir şey değişmez; hangisi kullanılırsa oyun ona geçer. */
let PC=0,PCT=0;
const pcKur=v=>{v=v?1:0;if(PC===v)return;PC=v;$('oyun').classList.toggle('pc',!!v);if(v)tusYaz();if(G&&P)hud()};
const PCL=[['Pusulaya dokun, gece pazarını','M’ye bas, haritadan gece pazarını'],['Üstteki pusulaya dokun,','M’ye bas,'],['Gideceğin şehre dokun, sonra Git’e bas','Gideceğin şehre tıkla, sonra E ile yola çık'],['Yol hazır, Git’e bas','Yol hazır, E ile yola çık'],['Gitmek istediğin yere dokun','Gitmek istediğin yere tıkla'],['Pusulaya dokununca burası yine açılır.','M burayı yine açar.'],['Öbür parmağınla üfle','Boşlukla üfle'],['Parmağınla ov','Fareyle ov'],['Parmağınla karıştır','Fareyle karıştır'],['Parmağını kenara daya','Fareyi kenarda basılı tut'],['Parmağını camın kenarına daya','Fareyi camın kenarında basılı tut'],['Sol alttaki Hızlan’a bas','1’e bas, hızlan'],['Hücum’a bas, askerlerin','Boşluk’a bas, askerlerin'],['Sol alttaki Ok yağmuru’na bas','Sol alttaki Ok yağmuru’nun tuşuna bas'],['Kayıt bu telefonda durur','Kayıt bu tarayıcıda durur']];
const pcY=t=>{if(PC&&typeof t==='string')for(const[a,b]of PCL)if(t.includes(a))t=t.replace(a,b);return t};
{const k=kart;kart=(b,s,...r)=>k(b,pcY(s),...r);const p=pop;pop=(t,...r)=>p(pcY(t),...r);const i=ipucu;ipucu=()=>pcY(i());const h=haritaAdim;haritaAdim=dt=>{const x=(TUS.d?1:0)-(TUS.a?1:0),z=(TUS.s?1:0)-(TUS.w?1:0);if((x||z)&&!kilit&&$('panel').hidden){H.takip=false;H.px+=x*H.D*dt*.9;H.pz+=z*H.D*dt*.9}h(dt)}}
/* şu an basılabilecek düğmeler: [tuş, düğme] */
const grn=e=>e&&!e.hidden&&e.offsetParent!==null;
const ESCY=/^(ayrıl|vazgeç|kapat|geri|sonra|geç$|çık|hayır|kalsın|uzaklaş|bitti|dön|yok|başka|istemem|boş ver|eyvallah|hoşça|sağ ol|gerek yok|devam et$|çarşıya karış|şehirde kal|kalk$|seyredeyim)/i;
/* bulunduğun yerden çıkaran düğmeler (köye dön, yola dön, dışarı çık, geri çekil): E'ye hiç gelmez, kendi tuşu G'dir. Yoksa konuşacağın kişiden bir adım uzaklaşınca E seni köye yolluyordu (3101O) */
const tusCk=b=>/^(kydon|hicik|yoladon|cekil|kvkp)$/.test(b.dataset.a)||b.dataset.a==='eylem'&&/^(kapi|hicik)$/.test(yakin?.id||'');
/* az önce yanında olduğun kişi: E'ye bir adım geç basılsa da onunla konuşulur */
let TUSN=null;{const _h=hud;let o=null;hud=function(...a){if(yakin!==o){if(o&&!yakin)TUSN={y:o,t:performance.now()};else TUSN=null;o=yakin}return _h(...a)}}
function tusGec(){const q=TUSN;if(!q||yakin||kilit||!P||(mod!=='sehir'&&mod!=='yer')||!YER.includes(q.y)||/^(kapi|hicik)$/.test(q.y.id||'')||performance.now()-q.t>900||Math.hypot(q.y.nx-P.x,q.y.nz-P.z)>(q.y.r||4)+2)return 0;TUSN=null;yakin=q.y;EY.eylem();return 1}
function tusL(){const L=[],kp=$('panel');if(!kp.hidden){[...kp.querySelectorAll('[role=tab]')].forEach((b,i)=>i<9&&L.push([''+(i+1),b]));const nr=kp.querySelector('button.nar');if(nr)L.push(['E',nr]);L.push(['Esc',kp.querySelector('.kapat')]);return L}
 /* meydan: güçler 1-4, hücum Boşluk, ok çeşidi Q, etkinlik haritası M */
 if(mod==='meydan'&&!kilit&&!GR&&!grn($('kart'))&&S?.tk&&!S.kur&&$('mcx')){const m=$('mey');[...m.querySelectorAll('.mgu button')].forEach((b,i)=>grn(b)&&i<9&&L.push([''+(i+1),b]));
  for(const[k,b]of[['Boşluk',$('mhc')],['Q',m.querySelector('.mse [data-a=mok]')],['M',$('ehm')],['Esc',$('ehb')?.querySelector('button')||$('mcx')]])if(grn(b))L.push([k,b]);if(L.length)return L}
 let l=[];const kv=grn($('kart'));if(kv)l=[...$('kart').querySelectorAll('button:not(.hy):not(.hkp)')];else if(GR){for(const k of['gdg'])if(grn($(k)))l.push($(k));if(grn($('secim')))l.push(...$('secim').querySelectorAll('button'));if(grn($('gec')))L.push(['Esc',$('gec')])}else l=[...($('hgt')?.querySelectorAll('button[data-a=git],button[data-a=hdk]')||[]),...$('sag').querySelectorAll('button'),...$('yan').querySelectorAll('[data-a=hiz]')];
 l=l.filter(grn);const bs=l.filter(b=>/^(tut|bas)$/.test(b.dataset.a));for(const b of bs)L.push(['Boşluk',b]);l=l.filter(b=>!bs.includes(b));if(!kv&&!GR){const ck=l.filter(b=>!b.disabled&&tusCk(b));if(ck[0])L.push(['G',ck[0]]);l=l.filter(b=>!ck.includes(b))}
 const ac=l.filter(b=>!b.disabled&&b.dataset.a!=='hiz'),e=ac.find(b=>b.classList.contains('nar'))||ac.find(b=>b.dataset.a==='pz:kabul')||(ac.length===1&&!bs.length?ac[0]:null);if(e)L.push(['E',e]);const q=ac.slice().reverse().find(b=>b!==e&&(b.dataset.a==='pz:cik'||b.dataset.a==='hdk'||ESCY.test(b.textContent.trim().toLocaleLowerCase('tr'))))||kv&&$('kart').querySelector('.hkp');if(q)L.push(['Esc',q]);else if(kv&&e&&ac.length===1)L.unshift(['Esc',e]);
 let n=0;for(const b of l)if(b!==e&&b!==q&&++n<10&&!b.disabled)L.push([''+n,b]);
 if(!kv&&!GR&&!kilit){if(mod==='sehir'&&grn($('pus')))L.push(['M',$('pus')]);if(!$('dug').hidden)for(const[k,i]of[['Q','dcan'],['C','dkis'],['F','zaman']])if($(i))L.push([k,$(i)])}return L}
function tusYaz(){if(!PC)return;const y=new Map(tusL().map(([k,b])=>[b,k]));for(const b of document.querySelectorAll('#oyun [data-t],#kart [data-t],#panel [data-t],#gdg,#secim [data-t],#gec'))if(!y.has(b)&&b.dataset.t)delete b.dataset.t;for(const[b,k]of y)if(b&&b.dataset.t!==k)b.dataset.t=k;
 const t=$('tusk'),g=G?.ist&&G.ist.sefer<2&&!kilit&&!GR&&!KG&&$('panel').hidden&&(mod==='sehir'||mod==='yer'||mod==='harita');t.hidden=!g;if(g){const m=mod==='harita'?'<b>WASD</b> haritayı kaydır<br><b>Tekerlek</b> yakınlaş<br><b>Boşluk</b> kervana dön':'<b>WASD</b> yürü<br><b>Fareyle sürükle</b> etrafa bak<br><b>E</b> etkileşim<br><b>G</b> çık, geri dön';if(t.dataset.m!==mod){t.dataset.m=mod;t.innerHTML=m}}}
{const t=document.createElement('div');t.id='tusk';t.hidden=true;$('oyun').insertBefore(t,$('pop'));let w=0;new MutationObserver(m=>{if(!PC||w||m.every(q=>q.target.nodeType===3||q.target.parentNode?.classList?.contains('soz')||q.target.id==='balk'||q.target.id==='pusy'))return;w=1;requestAnimationFrame(()=>{w=0;tusYaz()})}).observe($('oyun').parentNode,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden','disabled']})}
/* kart yeni açıldıysa E'ye yanlışlıkla iki kere basılmış olabilir */
{const k=kart;kart=(...a)=>{PCT=performance.now();return k(...a)}}
/* fare gibi basar: dokunma sanılırsa düğme iki kere çalışır */
const tusBas=b=>{if(!b||b.disabled)return;if(b.dataset.a==='tut'){TUT=1;TUTP=-1;return}b.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true,pointerId:990,pointerType:'mouse',isPrimary:true}));b.dispatchEvent(new PointerEvent('pointerup',{bubbles:true,pointerId:990,pointerType:'mouse',isPrimary:true}));b.click()};
const TKC={KeyW:'w',KeyA:'a',KeyS:'s',KeyD:'d',ArrowUp:'w',ArrowDown:'s',ArrowLeft:'a',ArrowRight:'d'};
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const yazi=e.target.matches?.('input:not([type=range]),textarea'),c=e.code,k=c==='Space'?'Boşluk':c==='Escape'?'Esc':c==='KeyE'||c==='Enter'||c==='NumpadEnter'?'E':c==='KeyQ'?'Q':c==='KeyC'?'C':c==='KeyF'?'F':c==='KeyM'?'M':c==='KeyG'?'G':/^(Digit|Numpad)[1-9]$/.test(c)?c.slice(-1):'',y=TKC[c];if(!k&&!y)return;
 if(yazi){if(c==='Enter'&&!e.repeat){const q=tusL().find(q=>q[0]==='E');if(q){e.preventDefault();tusBas(q[1])}}return}
 pcKur(1);if(document.activeElement?.matches?.('button:focus-visible')&&(c==='Enter'||c==='Space')&&!/^(tut|bas)$/.test(document.activeElement.dataset.a))return;
 if(!(y&&e.target.matches?.('input')))e.preventDefault();
 if($('perde').classList.contains('ac'))return;
 if(y){TUS[y]=1;const p=$('panel');if(!p.hidden){if(y==='w'||y==='s')p.querySelector('.icrk')?.scrollBy({top:y==='s'?90:-90});else if(!e.repeat){const l=[...p.querySelectorAll('[role=tab]')],i=l.findIndex(b=>b.getAttribute('aria-selected')==='true')+(y==='d'?1:-1);l[i]?.click()}return}
  if(grn($('kart'))){const r=$('kart').querySelector('input[type=range]');if(r&&(y==='a'||y==='d')){if(e.target===r&&c.startsWith('Arrow'))return;r.value=+r.value+(y==='d'?1:-1)*(+r.step||1)*(e.shiftKey?10:1);r.dispatchEvent(new Event('input',{bubbles:true}))}else if(y==='w'||y==='s')$('kart').scrollBy({top:y==='s'?70:-70})}return}
 if(e.repeat)return;
 /* büyük pencereler (görevler, ordu, silahlık, ok): Esc bir geri gider, ilk sayfadaysa kapatır (3101V) */
 if(k==='Esc'&&$('grv')&&$('panel').hidden&&!grn($('kart'))&&!GR){const b=$('grv').querySelector('header button,[data-a="asx:geri"],[data-a="asx:kapat"],[data-a=grkap]');if(grn(b)){b.click();return}}
 if(!/^[MQCF]$/.test(k)){if(BKS){if(BKS.t>.5)BKS.r();return}if(KG&&!GR){if(KG.t>.4)girBit();return}}
 if(OY?.sec&&OY.ph==='sec'&&/[123]/.test(k)){const s=[0,1,2].map(i=>[izdus((i-1)*.46,.86,1.32)[0],i]).sort((a,b)=>a[0]-b[0]);OY.sec(s[k-1][1]);return}
 if(k==='Esc'&&!$('panel').hidden)return EY.panel();if(!$('panel').hidden&&/^[QCF]$/.test(k))return EY.dug({Q:'canta',C:'kisi',F:'defter'}[k]);
 if(k==='E'&&!$('kart').hidden&&performance.now()-PCT<350)return;
 const L=tusL(),q=L.find(q=>q[0]===k)||(k==='Boşluk'&&GR&&L.find(q=>q[0]==='E'));if(q)tusBas(q[1]);else if(k==='E'&&$('panel').hidden&&!grn($('kart'))&&!GR&&tusGec());else if(k==='Boşluk'&&mod==='harita'&&!kilit)EY.ortala()});
addEventListener('keyup',e=>{const y=TKC[e.code];if(y)TUS[y]=0;if(e.code==='Space'&&!e.target.matches?.('input'))TUT=0});
document.addEventListener('pointerdown',e=>{if(e.pointerId!==990)pcKur(e.pointerType==='mouse')},true);
document.addEventListener('click',e=>{if(PC&&e.detail>0)e.target.closest?.('button')?.blur()});
cv.addEventListener('contextmenu',e=>e.preventDefault());
pcKur(matchMedia('(hover:hover) and (pointer:fine)').matches);
