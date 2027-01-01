/* Lafın beden dili: kim konuşuyorsa söylediğine göre el kol oynatır, lafı bitince güler, omuz silker, dizine vurur.
   Dinleyenler ve oyuncu da karşılık verir. Tek yerden: insan2'ye girmeden önce duruş değişir. Seçim lafın kendisinden gelir (mhzDuy) */
const mhzS=t=>{let a=7;for(let i=0;i<t.length;i++)a=(a*31+t.charCodeAt(i))%9973;return a},
 mhzE=(o,k,v,u,d=0)=>{o[k]=lp(o[k]??d,v,u)},
 mhzK=(o,u,a,b,c,d,p=.72,q=.72)=>{mhzE(o,'kol',a,u,-.3);mhzE(o,'dir',b,u,-.4);mhzE(o,'kol2',c,u,-.3);mhzE(o,'dir2',d,u,-.4);mhzE(o,'ac',p,u,.72);mhzE(o,'ac2',q,u,.72)},
 mhzT=(o,u,a,b,p=.72)=>{mhzE(o,'kol2',a,u,-.3);mhzE(o,'dir2',b,u,-.4);mhzE(o,'ac2',p,u,.72)};
/* her hareket: T geçen süre, u ağırlık, o duruş, n kişinin sayısı */
const MHZH={
 gul(T,u,o){const s=sin(T*17);mhzK(o,u,-.62+s*.05,-1.55,-.62-s*.05,-1.55,.3,.3);mhzE(o,'bas',-.34+s*.05,u);mhzE(o,'basy',sin(T*2)*.12,u);mhzE(o,'eg',-.3+s*.05,u);o.yk9=abs(sin(T*8.5))*.09*u;o.gul9=u},
 kikir(T,u,o){const s=sin(T*21);mhzT(o,u,-1.75,-1.95,-.1);mhzE(o,'bas',.2+s*.04,u);mhzE(o,'eg',.16+s*.03,u);o.yk9=abs(sin(T*10))*.025*u;o.gul9=u*.6},
 diz(T,u,o){const v=Math.max(0,sin(T*9));mhzE(o,'eg',.62,u);mhzK(o,u,-1.5+v*.9,-.45,-.55,-.5,.2,1);mhzE(o,'bas',-.32+sin(T*18)*.05,u);o.yk9=abs(sin(T*9))*.04*u;o.gul9=u;if(v>.98&&!o.uz9)o.vur9=1},
 omuz(T,u,o){const v=.8+.2*sin(T*5);mhzK(o,u,-.75*v,-1.45,-.75*v,-1.45,2.2,2.2);mhzE(o,'basy',.34,u);mhzE(o,'bas',-.08,u);mhzE(o,'eg',-.08,u);o.yk9=.035*u*v},
 el(T,u,o,n){const s=sin(T*5.5)*.22;mhzT(o,u,-1.5+s,-.1,n&1?.3:1.9);mhzE(o,'basy',n&1?-.38:.38,u);mhzE(o,'don',.1,u)},
 acik(T,u,o){const s=sin(T*4.6);mhzK(o,u,-1.05+s*.25,-.65,-1.05-s*.2,-.65,1.7,1.7);mhzE(o,'bas',-.06+s*.06,u)},
 parmak(T,u,o){const s=sin(T*12);mhzT(o,u,-1.75+s*.25,-.3,1.5);mhzE(o,'eg',.14,u);mhzE(o,'bas',.06+s*.04,u)},
 hayir(T,u,o){mhzT(o,u,-1.75,-.7,1.2+sin(T*11)*.8);mhzE(o,'basy',sin(T*8)*.36,u);mhzE(o,'eg',-.08,u)},
 evet(T,u,o){mhzE(o,'bas',.1+sin(T*7)*.2,u);mhzK(o,u,-.8,-1.5,-.8,-1.5,.4,.4)},
 para(T,u,o){const s=sin(T*14)*.12;mhzK(o,u,-1.05,-.85,-1.25+s,-.95-s,.3,.1);mhzE(o,'bas',.22,u);mhzE(o,'eg',.1,u)},
 kalp(T,u,o){mhzT(o,u,-.95,-1.95,-.5);mhzE(o,'eg',.2+.1*sin(T*2.4),u);mhzE(o,'bas',.16,u)},
 fisil(T,u,o,n){mhzT(o,u,-1.7,-1.5,.75);mhzE(o,'eg',.5,u);mhzE(o,'basy',sin(T*3.1)>.35?(n&1?.7:-.7):0,u);mhzE(o,'bas',.02,u)},
 bobur(T,u,o){mhzK(o,u,.35,-1.75,.35,-1.75,2.3,2.3);mhzE(o,'eg',-.2,u);mhzE(o,'bas',-.2+sin(T*3)*.03,u);mhzE(o,'don',sin(T*2.2)*.14,u)},
 sasir(T,u,o){mhzK(o,u,-2.05,-1.7,-2.05,-1.7,.5,.5);mhzE(o,'bas',-.14,u);mhzE(o,'eg',-.16,u);o.yk9=T<.34?sin(T/.34*PI)*.16*u:0;mhzE(o,'basy',sin(T*13)*.06,u)},
 of(T,u,o){mhzT(o,u,-2.05,-1.75,-.2);mhzE(o,'bas',.4,u);mhzE(o,'basy',sin(T*3)*.2,u);mhzE(o,'eg',.12,u)},
 dusun(T,u,o){mhzK(o,u,-.75,-1.45,-1.35+sin(T*4)*.06,-1.95,-.3,-.1);mhzE(o,'bas',-.14,u);mhzE(o,'basy',.36+sin(T*1.4)*.12,u)},
 kiz(T,u,o){const s=sin(T*15);mhzT(o,u,-2.35+s*.35,-.45,2.1);mhzE(o,'kol',.3,u,-.3);mhzE(o,'dir',-1.7,u,-.4);mhzE(o,'ac',2.2,u,.72);mhzE(o,'eg',.2,u);mhzE(o,'basy',s*.07,u);o.yk9=abs(sin(T*7))*.03*u},
 say(T,u,o){const k=Math.floor(T*2.6)%2;mhzK(o,u,-1.2,-.75,-1.35-(k?.22:0),-.85,.25,.05);mhzE(o,'bas',.24,u)},
 karin(T,u,o){const a=T*6;mhzT(o,u,-.55+sin(a)*.16,-1.5+cos(a)*.14,.05+sin(a)*.3);mhzE(o,'bas',.12,u);mhzE(o,'eg',-.1,u)},
 yorgun(T,u,o){mhzK(o,u,-.12,-.1,-2.0+sin(T*4)*.12,-1.7,.4,.1);mhzE(o,'eg',.34,u);mhzE(o,'bas',.26+sin(T*2.5)*.06,u)},
 esne(T,u,o){const v=ys(0,.6,T);mhzK(o,u,-2.7*v,-.35,-2.5*v,-.5,1.9,1.9);mhzE(o,'bas',-.36,u);mhzE(o,'eg',-.18,u);o.gul9=u*.8},
 selam(T,u,o){mhzT(o,u,-2.45,-.3,1.9+sin(T*11)*.6);mhzE(o,'bas',-.06,u)},
 buyur(T,u,o){mhzT(o,u,-1.0,-.35,1.9);mhzE(o,'eg',.3,u);mhzE(o,'bas',.14,u);mhzE(o,'basy',-.4,u)},
 goz(T,u,o){mhzE(o,'bas',.12+abs(sin(T*6))*.1,u);mhzE(o,'basy',.24,u);mhzT(o,u,-1.5,-1.3+sin(T*9)*.12,.7)},
 koku(T,u,o){mhzT(o,u,-1.9+sin(T*15)*.3,-.8,1.5);mhzE(o,'basy',.55,u);mhzE(o,'eg',-.18,u)}};
/* laf -> hareket. İlk tutan kazanır */
const MHZR=[[/hah|he he|güld|komik|şaka|kahkaha/,'gul'],[/merhaba|selam|hoş gel|günaydın|uğurlar|görüşürüz|yolun açık/,'selam'],[/sağ ol|teşekkür|eyvallah|allah|nasip|hayırl|başım üst|dost|özled|yemin/,'kalp'],
 [/kimse bilm|sır |sırr|gizli|aramızda|kimseye|duymas|yavaş konuş|sessiz/,'fisil'],[/kok|çürü|küf|leş/,'koku'],[/uyku|uyu(ya|du|r|m)|rüya|gece bekç|esne/,'esne'],[/yorul|yorgun|sırtım|belim|bacak|dizim|ihtiyar|yaşl|nefes/,'yorgun'],
 [/hırsız|yalan|rezil|kavga|dolandır|utan|defol|yeter|bıktım/,'kiz'],[/\baç\b|acık|ekmek|çorba|yemek|pilav|yedi|kebap|sofra|helva|karn/,'karin'],[/altın|para|fiyat|borç|kese|ucuz|pahalı|kâr|zarar|vergi/,'para'],
 [/\bbir\b.*\biki\b|\b(iki|üç|dört|beş|altı|yedi|sekiz|dokuz|on|yirmi|kırk|yüz)\b/,'say'],[/bilmem|bilmiyor|kim bilir|ne yapal|belki|olabilir|idare|fark etmez|neyse|olsun/,'omuz'],[/^hayır|olmaz|yok |değil|sakın|asla|istemem|yapma/,'hayir'],
 [/^(evet|tamam|olur|iyi|doğru|peki|tabii)/,'evet'],[/şurada|orada|burada|kapı|yol|taraf|ileri|arka|karşı|şehir|köy|dağ|çöl/,'el'],[/en iyi|usta|benim|bende|ben |gurur|ünlü|ömr/,'bobur'],[/gel|buyur|otur|geç |seç|bak/,'buyur'],
 [/karım|kaynan|eşek|keçi|deve|koyun|tavuk|horoz|kedi/,'acik'],[/düşün|acaba|sanki|galiba|merak|nasıl|niye|neden|ne /,'dusun']],
 mhzDuy=(t,yedek)=>{const s=t.toLocaleLowerCase('tr');if(/\?!|!\?|vay|eyvah|aman|ne!|gerçekten mi/.test(s))return'sasir';for(const[r,e]of MHZR)if(r.test(s))return e;return yedek||(/\?/.test(t)?['dusun','acik','goz']:['acik','el','parmak','goz','bobur','acik'])[mhzS(t)%(/\?/.test(t)?3:6)]};
/* metin cümlelere bölünür; süre konuşma süresine yayılır; sona bir karşılık (son) konur */
const mhzHuzun=t=>/öl(dü|en|üm)|yetim|kaybett|gömd|ağla|cenaze|hasta|yandı|yıkıldı/i.test(t),
 mhzPlan=(t,sn)=>{const c=(t.match(/[^.!?…]+[.!?…]*/g)||[t]).map(x=>x.trim()).filter(x=>x.length>2).slice(0,5),L=c.reduce((a,x)=>a+x.length,0)||1,o=[];let z=0,e0='';for(const x of c){const d=Math.max(.75,sn*x.length/L);let e=mhzDuy(x);if(e===e0)e=mhzDuy('',['acik','el','goz','parmak'][mhzS(x)%4]);o.push([z,z+d,e]);z+=d;e0=e}
  const s=mhzS(t),hz=mhzHuzun(t);return{p:o,sn:z,son:hz?'of':['gul','omuz','diz','kikir','bobur','goz','kikir','gul'][s%8],kar:hz?'of':['gul','of','kikir','gul','hayir','kikir'][s%6],ks:2+s%5*.14,s}};
/* planın o anki hareketi: [ad, T, u] */
const mhzAn=(p,t,son=1)=>{for(const[a,b,e]of p.p)if(t<b)return[e,t-a,Math.min(1,(t-a)/.22,(b-t)/.18+.25)];const k=t-p.sn;return son&&k<p.ks?[p.son,k,Math.min(1,k/.2,(p.ks-k)/.3)]:null};
let MHZK=null,MHZB=null,MHZO=null,MHZG={},MHZN=0,MHZX=[];
/* kart açılınca lafı oku */
{const _k=kart;kart=function(b,s,d,...r){const P2=_k(b,s,d,...r);P2.then(i=>{if(i<(d?.length||0)&&i>=0){const t=String(d[i][0]).replace(/<[^>]*>/g,'');if(t.length>3)MHZB={e:mhzDuy(t),z:KAM.Z,s:mhzS(t)}}});return P2}}
{const _d=daktilo;daktilo=function(){const e=$('kart').querySelector('.soz'),t=e?e.textContent:'';_d();const q=[...t.matchAll(/“([^”]*)”?/g)].map(m=>m[1]).join(' ')||t;MHZK=t?{t:q,z:KAM.Z,p:mhzPlan(q,Math.max(1.4,Math.min(4.2,q.length*.045))),x:null,b:1e9,n:-1}:null}}
/* bu karede kim konuşuyor: kameraya ya da konuşulan kişiye en yakın ağzı oynayan */
const mhzUyg=(o,a,n)=>{if(!a||a[2]<=0)return o;const q={...o};if(o.e&&o.e!=='fen'&&o.e!=='yok'){const k={};MHZH[a[0]](a[1],a[2],k,n);if(k.bas!=null)q.bas=(o.bas||0)*(1-a[2])+k.bas;if(k.basy!=null)q.basy=(o.basy||0)*(1-a[2])+k.basy;q.eg=(o.eg||0)+(k.eg||0)*.5;q.yk9=k.yk9;q.gul9=k.gul9;return q}MHZH[a[0]](a[1],a[2],q,n);return q};
function mhzBul(x,z,o,Z){
 if(o.an||o.hd||o.hd2||o.yat||o.binek||(o.w||0)>.12)return null;const acik=MHZK&&!$('kart').hidden,n=Math.round(x*7+z*13)&15;
 if(o.ben){if(MHZB&&Z-MHZB.z<1.5&&!(acik&&Z-MHZK.z>.9)){const t=Z-MHZB.z;return[MHZB.e,t,Math.min(1,t/.15,(1.5-t)/.25),MHZB.s]}if(acik&&MHZK.x){const p=MHZK.p,t=Z-MHZK.z-p.sn-.25;if(t>0&&t<1.9&&p.son!=='omuz')return[p.kar,t,Math.min(1,t/.2,(1.9-t)/.3),p.s]}return null}
 if(acik){const p=MHZK.p,t=Z-MHZK.z;if(MHZN!==MHZK.n){MHZK.x=MHZK.y;MHZK.b=1e9;MHZK.y=null;MHZK.n=MHZN}
  if(o.konus||MHZK.x&&Math.hypot(x-MHZK.x[0],z-MHZK.x[1])<.25){const d=KN?.nx!=null&&!IC?Math.hypot(x-KN.nx,z-KN.nz):Math.hypot(x-KAM.E[0],z-KAM.E[2]);if(d<MHZK.b){MHZK.b=d;MHZK.y=[x,z]}}
  if(MHZK.x&&Math.hypot(x-MHZK.x[0],z-MHZK.x[1])<.25){const a=mhzAn(p,t);return a&&[...a,p.s+n]}
  /* yandakiler de lafa güler */if(MHZK.x){const k=t-p.sn-.35-n*.03,d=Math.hypot(x-MHZK.x[0],z-MHZK.x[1]);if(k>0&&k<1.7&&d<6&&(n%3||d<3)){const e=mhzHuzun(MHZK.t)?'of':['gul','kikir','of','omuz','diz'][(n+p.s)%5];return[e,k,Math.min(1,k/.2,(1.7-k)/.3),n]}}}
 if(mod==='harita')return null;
 for(const b of BAL){if(b.kim==='kul'||b.x==null)continue;const d=Math.hypot(x-b.x,z-b.z);if(d>5)continue;const p=b.mz??=mhzPlan(b.b.textContent||'',Math.max(1,(b.son-b.bas)*.62)),t=Z-b.bas;if(d<.85){const a=mhzAn(p,t);if(a)return[...a,p.s]}else{const k=t-p.sn-.2;if(k>0&&k<1.5&&n%2)return[['kikir','gul','of','omuz'][(n+p.s)%4],k,Math.min(1,k/.2,(1.5-k)/.3),n]}}
 return null}
{const _c=insan2;insan2=function(x,y,z,ry,o){const Z=KAM.Z;if(Z!==MHZG.z){MHZG.z=Z;MHZN++}let a=BG[0]===1||BM!==I&&!IC?null:o.mz9||mhzBul(x,z,o,Z);if(!a)return _c(x,y,z,ry,o);if(o.uz9)delete o.uz9;const q=mhzUyg(o,a,a[3]||0);if(KN&&!KN.koy9&&!o.ben){q.eg=Math.min(q.eg||0,Math.max(.08,o.eg||0));if(q.bas>.2&&!(o.bas>.2))q.bas=.2}if(q.vur9&&Z-(MHZG.v||0)>.3){MHZG.v=Z;if(MHZK&&!$('kart').hidden)ses('tik')}
 const m=_c(x,y+(q.yk9||0),z,ry,q);return m}}
/* köyde konuşurken kamera karşımızdakinin yüzüne döner (şehirdeki gibi) */
{const _k=kart;kart=function(...a){const g=!KN&&typeof KHA!=='undefined'&&mod==='yer'&&kynBu()&&!KKR&&yakin?.id&&KHA.find(g=>g.yr===yakin.id&&!g.ic);let k=null;if(g){const r=Math.atan2(P.x-g.x,P.z-g.z);g.r=r;g.w=0;k=KN={id:g.yr,ad:yakin.ad,nx:g.x,nz:g.z,ry:r,r:3,koy9:1}}const p=_k(...a);if(k)p.then(()=>{if(KN===k)KN=null});return p}}
window.SONJS=1;/* en son dosya: oyun bunu görmeden başlamaz (oyun.js basla) */
