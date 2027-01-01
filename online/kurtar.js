/* Telefon görüntüyü keserse (iPhone'da bellek dolunca ya da uygulama arkaya gidince olur) oyun donuk kalmasın:
   kaydeder, bir perde çıkarır, kendi yeniden açılır. Kendi açılamazsa oyuncu düğmeye basar. Üst üste hata veren kare de aynı perdeye düşer. */
let KRTV=0;
function kurtar(n){if(KRTV)return;KRTV=1;elle=true;try{if(G&&!GR&&!window.KYT)kaydet()}catch(e){}
 try{localStorage.setItem('ipek-kopma',JSON.stringify([n,mod,MNU?'menü':S?.kur?'diziliş':S?'savaş':'',Date.now()]))}catch(e){}
 const d=document.createElement('div');d.id='krtp';d.setAttribute('role','alert');d.innerHTML=`<div><h2>${n==='gl'?'Görüntü koptu':'Oyun takıldı'}</h2><p>Kaydın duruyor, kaldığın yerden devam edersin.</p><button type="button">Devam et</button><small>Açılmazsa oyunu kapatıp yeniden aç.</small></div>`;d.querySelector('button').onclick=()=>location.reload();document.body.append(d);
 /* kendiliğinden: iki dakikada en çok iki kere, sürekli yeniden açılıp durmasın */if(n!=='gl')return;let L=[];try{L=JSON.parse(sessionStorage.getItem('ipek-krt')||'[]').filter(t=>Date.now()-t<12e4)}catch(e){}if(L.length>1)return;L.push(Date.now());try{sessionStorage.setItem('ipek-krt',JSON.stringify(L))}catch(e){return}
 const ac=()=>setTimeout(()=>{if(!document.hidden)location.reload()},900);if(document.hidden)document.addEventListener('visibilitychange',()=>{if(!document.hidden)ac()});else ac()}
/* arka arkaya hata veren kareler */
{let n=0;const _d=dongu;dongu=function(t){try{_d(t);n=0}catch(e){if(++n<4)setTimeout(()=>{throw e});if(n>45)kurtar(gl.isContextLost()?'gl':'hata')}}}
/* geçen seferki kopma, Görüşünü yaz mesajına girsin */
try{const q=JSON.parse(localStorage.getItem('ipek-kopma')||'null');if(q&&Date.now()-q[3]<1728e5&&window.HTL)HTL.push(`${q[0]==='gl'?'görüntü koptu':'takıldı'}: ${q[1]} ${q[2]}`)}catch(e){}
document.head.append(Object.assign(document.createElement('style'),{textContent:'#krtp{position:fixed;inset:0;z-index:999;display:grid;place-items:center;background:#08343be8;padding:20px}#krtp>div{background:#fbf0d8;color:#3a1c0c;border:4px solid #7a3b1c;border-radius:20px;padding:22px 20px;max-width:340px;text-align:center;font:500 17px/1.4 Vazirmatn,sans-serif}#krtp h2{font:400 30px/1.1 Lalezar,sans-serif;margin:0 0 8px}#krtp p{margin:0 0 16px}#krtp button{width:100%;min-height:54px;border:0;border-radius:14px;background:#b5122c;color:#fff;font:400 24px/1 Lalezar,sans-serif}#krtp small{display:block;margin-top:12px}'}));

/* ---------- bellek (3014R) ---------- */
/* Sahne değişince eski sahnenin parçaları silinir. 30 günlük köy yüz MB'ı geçiyor, savaş onun üstüne binmesin */
function sahBosalt(){const b=q=>{gl.bindBuffer(gl.ARRAY_BUFFER,q.buf);gl.bufferData(gl.ARRAY_BUFFER,0,gl.STATIC_DRAW)};for(const l of[st,s1,s2,s3])for(const k in l){const q=l[k];for(const c of['c0','c1'])if(q[c]&&(!q.n||!q[c].n)){q[c].n=0;b(q[c])}if(q.n){if(q.a.length>q.n*60+800)q.a=q.a.slice(0,q.n*20+400);continue}if(q.a.length>800){q.a=new Float32Array(400);q.o=null;b(q)}}if(AYB.length>8e5)AYB=new Float32Array(20*2048)}
{const _d=dunyaKur;dunyaKur=function(k){const y=k!==durK;_d(k);if(y){sahBosalt();if(mod!=='meydan'&&!S?.T){ordBosalt();if(HFE){const[o,q]=HFE;HFE=null;KLSV=null;oz=o;if(KLT!==q)kalKur(q)}}}}}
/* ---------- savaş girişinin izi: takılırsa nerede takıldığı kalır, sonraki sefer hafif görüntüyle açılır ---------- */
let HFE=null,/* köyün görüntü ayarı, savaştan çıkınca geri gelir */IZ9=null,HFS=null,KRF9=performance.now();
try{HFS=JSON.parse(localStorage.getItem('ipek-iz2')||'null');localStorage.removeItem('ipek-iz2');if(HFS)localStorage.setItem('ipek-hafif2',Date.now())}catch(e){}
const hafifMi=()=>{try{return Date.now()-(+localStorage.getItem('ipek-hafif2')||0)<6048e5}catch(e){return false}};
const iz9=a=>{if(!IZ9)return;IZ9.a=a;IZ9.s=Math.round(performance.now()-IZ9.t);try{localStorage.setItem('ipek-iz2',JSON.stringify(IZ9))}catch(e){}},
 iz9Sil=()=>{IZ9=null;try{localStorage.removeItem('ipek-iz2')}catch(e){}};
{const _a=meyAc;meyAc=function(){IZ9={t:performance.now(),k:KLT,o:+oz.toFixed(2),n:0,b:0,w:innerWidth,g:G?.gun};iz9('giriş');if(hafifMi()&&matchMedia('(pointer:coarse)').matches){HFE??=[oz,KLT];oz=.72;if(KLT>0)kalKur(0);IZ9.h=1}_a.apply(this,arguments);iz9('ekran')}}
{const _b=EY.mbas;EY.mbas=function(){iz9('savaşa gir');if(IZ9)IZ9.n=0;return _b.apply(this,arguments)}}
/* bekçi: kare gelmiyorsa ya da ekran kartı cevap vermiyorsa yakalar */
let KRP=0,KRK9=0;const krFb=gl.createFramebuffer(),krTx=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,krTx);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,null);gl.bindFramebuffer(gl.FRAMEBUFFER,krFb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,krTx,0);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
function krDene(){if(gl.isContextLost())return 0;const c=gl.getParameter(gl.COLOR_CLEAR_VALUE),b=gl.getParameter(gl.FRAMEBUFFER_BINDING),v=40+(++KRP*37)%180,u=new Uint8Array(4);gl.bindFramebuffer(gl.FRAMEBUFFER,krFb);gl.clearColor(v/255,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,u);gl.bindFramebuffer(gl.FRAMEBUFFER,b);gl.clearColor(...c);return Math.abs(u[0]-v)<3}
{let z=0;const _d=dongu;dongu=function(t){const a=performance.now();_d(t);const n=performance.now();KRF9=n;if(IZ9&&mod==='meydan'){IZ9.b=Math.max(IZ9.b,Math.round(n-a));if(IZ9.a!=='savaşa gir'&&IZ9.a!=='savaş'){if(++IZ9.n===1)iz9('ilk kare');else if(IZ9.n===30)iz9('diziliş')}else if(IZ9.n++===0)iz9('savaş');if(S?.t>6&&!S.kur)iz9Sil()}else if(IZ9&&!kilit)iz9Sil();
 if(mod==='meydan'&&n-z>2500){z=n;if(krDene())KRK9=0;else if(++KRK9>1){iz9((IZ9?.a||'savaş')+', kart sustu');kurtar('gl')}}}}
{let s=performance.now(),y=0;setInterval(()=>{const n=performance.now(),d=n-s;s=n;if(document.hidden||d>2500||mod!=='meydan'||KRTV){KRF9=Math.max(KRF9,n-1000);y=0;return}if(n-KRF9>6000&&++y>1){iz9((IZ9?.a||'savaş')+', kare yok');kurtar('kare')}},1000)}
/* oyuncu dizilirken çıkarsa takıldı sayılmaz */
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(IZ9&&performance.now()-KRF9<1500&&!KRTV)try{localStorage.removeItem('ipek-iz2')}catch(e){}}else{KRF9=performance.now();if(IZ9)iz9(IZ9.a)}});
/* geçen sefer takıldıysa söyle: ekran görüntüsünde nerede takıldığı okunsun */
if(HFS){const z=`${HFS.a}, ${Math.round(HFS.s/100)/10} sn, en uzun kare ${HFS.b} ms, görüntü ${HFS.k}/${HFS.o}${HFS.h?', hafif':''}, gün ${HFS.g}`;if(window.HTL)HTL.push('savaş takıldı: '+z);const d=document.createElement('div');d.id='krtp';d.className='iz';d.innerHTML=`<div><h2>Savaş takılmış</h2><p>Geçen sefer savaşa girerken oyun takılmış. Bundan sonra savaş daha hafif görüntüyle açılacak.</p><p class="kd">${z}</p><button type="button">Tamam</button><small>Bu ekranın görüntüsünü bize atarsan çabuk düzeltiriz.</small></div>`;d.querySelector('button').onclick=()=>d.remove();document.body.append(d)}
document.head.append(Object.assign(document.createElement('style'),{textContent:'#krtp .kd{padding:10px;border-radius:10px;background:#3a1c0c;color:#ffe9b8;font-weight:700}'}));
