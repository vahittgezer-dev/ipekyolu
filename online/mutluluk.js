/* Mutluluk: üstte küçük kalp (yalnız kendi köyünde) ve mutsuz köyden giden aile.
   K.mz={t: 35'in altına indiği an, i: gitmeyi düşünen (KYA sırası), u: haberin verildiği an}. 2 gün mutsuz: haber. 1 gün daha: gider.
   Saat oyuncu köyü gördükten sonra işler, haber verilmeden kimse gitmez. İlk üç aile, kâtip, yoldaki, yaralı ve nöbetteki gitmez. */
const MZE=35,MZ1=1728e5,MZ2=864e5;
const mzA=()=>{const m=G?.kyn?.mz;return m?.i!=null&&G.kyn.al.find(a=>a.i===m.i)||null},
 mzK=()=>Math.max(1,Math.ceil((G.kyn.mz.u+MZ2-kynAn())/36e5)),
 mzDert=()=>{const d=kkMut(kynP()).l.filter(q=>KSFDR[q[0]]&&q[2]<q[3]*.7).sort((a,b)=>(a[2]-a[3])-(b[2]-b[3]))[0];return d||null},
 mzUy=a=>!a.y0&&!a.nb&&!a.dn&&!(a.yar>G.gun)&&!KYA[a.i].kv&&!(G.grv?.l?.includes('kom')&&!G.grv.b?.kom&&G.grv.d?.kom?.i===a.i);
function mzGit(a){const p=KYA[a.i],P8=kynP(),K=G.kyn,e=(P8.ev||[]).find(e=>Math.hypot(evOn(e)[0]-a.x,evOn(e)[1]-a.z)<2);if(e)P8.ev.splice(P8.ev.indexOf(e),1);P8.nuf=Math.max(1,P8.nuf-p.n);K.al.splice(K.al.indexOf(a),1);const ad=p.ad,n=p.n;if(a.i>=HKB)K.yn[a.i-HKB]=null;K.mz={t:kynAn()};KHSN='';durK='';ses('kotu');
 const t=`${ad} köyden gitti, ${n} kişi eksildi`;haber(t,'#ff9aa8');if(kynBu()){nokKur();etkKur()}hud();kaydet()}
function mzTik(){if(!G?.kyn||SHD||MNU||GR||S||kilit||window.KYT||G.i10&&G.i10<9)return;const K=G.kyn,p=kynP(),an=kynAn(),m=K.mz;if(!p||!K.et||an-K.et>6e4)return;
 if(p.huz>=MZE){if(m){const a=mzA();delete K.mz;if(a){ses('altin');pop(`${KYA[a.i].ad} gitmekten vazgeçti`,'#9df0ab','hbr')}kaydet()}return}
 if(!m){K.mz={t:an};return kaydet()}
 if(m.i!=null){const a=mzA();if(!a){K.mz={t:an};return kaydet()}if(an-m.u>MZ2&&mzUy(a)&&K.al.length>3)mzGit(a);return}
 if(an-m.t<MZ1||K.al.length<4)return;const L=K.al.slice(3).filter(mzUy);if(!L.length)return;const a=L.at(-1);m.i=a.i;m.u=an;const t=`${KYA[a.i].ad} eşyasını topluyor. Köyde mutsuz`;ses('kotu');haber(t,'#ff9aa8');hud();kaydet()}
setInterval(mzTik,3000);
/* ---------- üstteki kalp ---------- */
function mzKalp(){const v0=G&&innerWidth<421&&G.altin>=1e4;document.body.classList.toggle('hdz',!!v0&&!!$('mutk')&&!$('mutk').hidden);const v=G?.kyn&&!SHD&&!MNU&&!GR&&!KKR&&mod==='yer'&&kynBu()&&!YR.kus&&!(G.i10&&G.i10<9);let e=$('mutk');if(!v){if(e)e.hidden=true;return}
 if(!e){e=document.createElement('button');e.id='mutk';e.type='button';e.dataset.a='mutk';$('altin').parentNode.after(e)}e.hidden=false;const h=Math.round(kynP().huz),a=mzA(),k=h+(a?'g':'');if(e.k9===k)return;e.k9=k;e.className='hap '+(h<45?'k':h>=65?'i':'')+(a?' gd':'');e.setAttribute('aria-label',`Köyün mutluluğu ${h}`);e.innerHTML=ik('kalp',18)+`<span>${h}</span>`}
setInterval(mzKalp,500);
EY.mutk=()=>{if(kilit||!kynBu()||YR.kus)return;kkAc();EY.kksy('mut')};
/* mutluluk sayfası: ne işe yaradığı, en büyük eksik, giden varsa kalan süre */
{const _s=kkSay8;kkSay8=function(p,y){const r=_s(p,y);if(y!=='mut'||p!==kynP())return r;const h=lp(.6,1.2,kl(p.huz/100)),z=Math.round((h-1)*100),a=mzA(),d=mzDert(),ii=z>0?`Köylü şu an %${z} hızlı çalışıyor.`:z<0?`Köylü şu an %${-z} yavaş çalışıyor.`:'Köylü normal hızda çalışıyor.';
 r[1]=(a?`<p class="mzg"><b>${KYA[a.i].ad} ${mzK()} saat sonra gidiyor.</b> Mutluluğu ${MZE} yaparsan kalır.</p>`:p.huz<MZE?`<p class="mzg">Köy böyle kalırsa bir aile gider. Mutluluğu ${MZE} üstüne çıkar.</p>`:'')+r[1].replace('Mutlu halk çok çalışır.',ii+(d?` En büyük eksik: <b>${d[1]}</b>.`:''));return r}}
/* gitmeyi düşünenle konuşunca önce derdini söyler */
{const _k=kynKonus;kynKonus=async function(a){if(mzA()===a){const d=mzDert(),c=await kart(KYA[a.i].ad,`${d?KSFDR[d[0]]+' ':''}“Eşyamı topluyorum. Düzelirse kalırım.”`,[['Düzelteceğim','','nar'],['Başka bir şey konuşalım','','alt']]);if(c!==1)return}return _k(a)}}
/* ana ekranda da haber */
{const _g=gyHab;gyHab=function(){const L=_g(),a=gyKv()&&!SHD&&mzA();if(a)L.unshift(['aile','#ff8ea2',`${KYA[a.i].ad} eşyasını topluyor`,`${mzK()} saat içinde köyü mutlu et`,'koy']);return L}}
document.head.append(Object.assign(document.createElement('style'),{textContent:'#ust>.hap:first-child{flex:none}.hdz #hd8 span{display:none}.hdz #hd8{padding-right:9px}#mutk{border:0;pointer-events:auto;cursor:pointer;min-height:38px;padding:7px 10px;gap:5px;flex:none}#mutk[hidden]{display:none}#mutk svg{color:#ff8ea2}#mutk.i svg{color:#7fd89b}#mutk.k{background:#a3152a}#mutk.k svg{color:#fff}#mutk.gd{animation:mzn 1.2s infinite alternate}@keyframes mzn{to{box-shadow:0 0 0 5px #ff5a6e99}}@media(prefers-reduced-motion:reduce){#mutk.gd{animation:none}}.hap #altin,.hap>i{flex:none}#kkp #kks .mzg,#kkp #kks .mzg b{color:#fff!important;font-size:15px}#kkp #kks .mzg{background:#a3152a;border-radius:12px;padding:9px 12px;margin:0 0 8px}'}));
