/* Oyunun saati gerçek saattir (3014L), Türkiye saatiyle, herkeste aynı. Oyunun kendi takvimi yok.
   G.saat okunur, yazılamaz. G.gun gerçek gün dönünce artar. G.tk yarım saat sayar.
   Kısa sahneler (giriş filmi, ilk savaş) kendi ışığıyla oynar. */
const SAT={ov:null,dk:-1,z:0},satG=t=>Math.floor((t+108e5)/864e5),satS=()=>((kynAn()+108e5)%864e5)/36e5;
function satKur(){const d=Object.getOwnPropertyDescriptor(G,'saat');if(d&&d.get)return;Object.defineProperty(G,'saat',{enumerable:true,configurable:true,get:()=>typeof GR!=='undefined'&&GR&&SAT.ov!=null?SAT.ov:S?.il?10.5:satS(),set(v){SAT.ov=v}});
 const an=kynAn();/* eski kayıt: günü bugüne eşlenir */if(G.gn0==null){G.gn0=satG(an)-G.gun;G.yz??=0;delete G.uyd}
 if(G.tk==null){G.tk=G.gun;G.yz=0;G.tkt=an}}
function satTik(){if(!G?.ist||SHD||GR||window.KYT)return;satKur();if(MNU||kilit||mod==='savas'||mod==='meydan'||S)return;const an=kynAn(),g=satG(an)-G.gn0;
 if(g>G.gun){const n=Math.min(7,g-G.gun);for(let i=n;i--;){G.gun=g-i;gunDon()}kaydet();hud()}else if(g<G.gun)G.gn0=satG(an)-G.gun;
 G.tkt??=an;if(an<G.tkt)G.tkt=an;let n=Math.floor((an-G.tkt)/TKM);if(n>0){const k=Math.min(24,n),D0=Object.entries(G.dk||{}).map(([s,d])=>[s,d.kasa]);G.tkt+=(n-k)*TKM;for(let i=0;i<k;i++){G.tk++;G.tkt+=TKM;pzTik()}if(k>5){const a=D0.reduce((t,[s,v])=>t+Math.max(0,(G.dk?.[s]?.kasa??v)-v),0);if(a>=1)haber(`Sen yokken dükkânların ${Math.round(a)} altın kazandı`,'#9df0ab')}if(mod!=='harita'){masrafOde();gunGec(true)};kaydet();hud()}
 /* kervanbaşılar gerçek saatle yürür */{let s=Math.min(24*TKM,Math.max(0,an-(G.kbt??an)))/TKM*GUNS;if(s>.2||G.kbt==null){G.kbt=an;for(let i=0;s>0&&i<200;i++){kbAdim(Math.min(s,GUNS/4));s-=GUNS/4}}}
 const dk=Math.floor(an/6e4);if(dk!==SAT.dk){SAT.dk=dk;if($('panel').hidden)hud()}}
setInterval(satTik,1000);
{const _a=adim;adim=function(dt){if(G)satKur();return _a(dt)}}
/* üstte saat ve dakika */
{const _h=hud;hud=function(...a){if(G)satKur();const r=_h(...a),z=$('zaman');if(G&&z&&mod!=='savas'){const s=G.saat,h=Math.floor(s),t=String(h).padStart(2,'0')+':';z.innerHTML=z.innerHTML.replace(/<span class="yl9">[^<]*<\/span>/,'').replace(t+'00',t+String(Math.floor((s-h)*60)).padStart(2,'0'))}return r}}
