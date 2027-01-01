/* Düğme renkleri (3101N, kullanıcıyla konuşuldu, bütün oyunda tek yerden): data-rk
   g yeşil: devam, onay, satın alma, ana iş · r kırmızı: çıkış, silme, kayıp · x kırmızı çarpı: kapat · s altın: savaş · b bej: zararsız geri dönüş
   Ana düğme `nar` sınıfı ile yazılır, yazısına göre rengi burada seçilir. Yeni bir silme, çıkış ya da savaş düğmesi listeye uymuyorsa listeye ekle ya da düğmeye data-rk0="r" yaz */
const RKR=/^(Evet, sil|Sil|Son adımı sil|Listeden sil|İşine son ver|Çöpe at|Köyden gönder|Kaldır|Yollar(ımız)? ayrılsın|İşi bırak, hesaplaşalım|Bırak alsınlar|Kanunu kaldır|Baştan başla|Yeniden başla|Aramayı bırak|Serbest bırak)$/,
 RKS=/^((öde, |tamam, )?savaşa (gir|dön)|savaş|(öde, hep )?beraber savaşın|askersiz savaş|lig maçı bul|saldır)$/,
 RKB=/^(Vazgeç|Vazgeçtim|Geri|Geri dön|Sonra|Kapat|Kalsın|Şimdi değil|Hayır)$/,
 /* bu soruda ilk düğme kalmak, ötekiler çıkmak ya da kaybetmek demek */RKC=/(çıkalım mı|bırakıyor musun)\?$/,
 RKA='.nar,.yes,.gg,.emt2,#emr>footer button,#erp footer button,#yuk button,.dzb,.k9a',RKY='.kyt8,.grg,.k9k,.gk,.yv,[role=tab],.emw,[aria-pressed]',
 rkYz=b=>{for(const n of b.childNodes)if(n.nodeName!=='SMALL'&&n.nodeName!=='svg'&&n.textContent.trim())return n.textContent.trim();return''};
function rkSec(b){if(b.dataset.rk0)return b.dataset.rk0;if(b.matches(RKY))return'';const t=rkYz(b),ar=b.getAttribute('aria-label')||'';
 if(/^[×✕✖]$/.test(t)||/^(Kapat|Haritayı kapat|Savaştan çık)$/.test(ar)&&t.length<2)return'x';
 const K=b.closest('#kart');if(K&&b.matches('.d')){const h=K.querySelector('h2')?.textContent.trim()||'';if(RKC.test(h))return b===K.querySelector('.d')?'g':'r';if(/köyden ayrılır\./.test(K.querySelector('.soz')?.textContent||'')&&t==='Gönder')return'r'}
 if(RKR.test(t))return'r';if(b.dataset.a==='msny'||b.dataset.a==='mbas'||RKS.test(t.toLocaleLowerCase('tr')))return's';if(/^(Satın al|Al$|Öde)/.test(t))return'g';if(!b.matches(RKA))return'';return RKB.test(t)?'b':'g'}
function rkKoy(b){const v=rkSec(b);if((b.dataset.rk||'')!==v){if(v)b.dataset.rk=v;else delete b.dataset.rk}}
new MutationObserver(L=>{const Y=new Set;for(const m of L){const b=m.target.closest?.('button');if(b)Y.add(b);for(const n of m.addedNodes)if(n.nodeType===1){if(n.nodeName==='BUTTON')Y.add(n);else for(const q of n.querySelectorAll('button'))Y.add(q)}}for(const b of Y)rkKoy(b)}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['class','aria-label']});
document.querySelectorAll('button').forEach(rkKoy);
{const Q=k=>`button[data-rk=${k}]:not(:disabled):not(#_):not(#_)`,d=(k,a,b,c,y)=>`${Q(k)}{background:linear-gradient(${a},${b});color:${y};box-shadow:inset 0 1px 0 #ffffff59,0 3px 0 ${c}}${Q(k)} small{color:inherit}${Q(k)}:active{box-shadow:0 1px 0 ${c}}`;
document.head.append(Object.assign(document.createElement('style'),{textContent:d('g','#368a47','#1f6a33','#134420','#fff')+d('r','#d92b4c','#a3122f','#650a1c','#fff')+d('s','#f6c650','#d9951f','#85530c','#3a1c0c')+d('b','#fbeecb','#e6cd94','#b08a4c','#4a2812')+
`${Q('x')}{background:linear-gradient(#d92b4c,#a3122f);color:#fff;border-color:#ffe9c0}${Q('x')} svg{color:#fff}
#mey .mse #mhc:not(.ac):not([data-hz]){background:linear-gradient(#a8741c,#74480c);color:#fff3d0}
#kkp .kcz .on,#kks .gr .on,#kkp .gn .on,#kart .brg button[aria-pressed=true]{border-color:#e6a423;box-shadow:0 0 0 3px #f0b62e}#kkp .kcz .on b,#kks .sek .on{background:#f0b62e;color:#3a1c0c}
button[aria-pressed=true]:not(#_):not(#_),button[aria-selected=true]:not(#_):not(#_){outline:3px solid #f0b62e;outline-offset:-3px}`}))}
