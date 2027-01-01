/* Etkinlik haritasında gerçek oyuncular (3101A). etkinlik.js'in üstüne kurulur, S.eh.on doluysa çalışır.
   Her telefon yalnız kendi ordusunun sahibidir ve durumunu yayınlar. Alanlar (hepsi "şu an böyle" değeri, kaybolan ileti zarar vermez):
   s sürüm · hm harita no · js katıldığı an · c nabız · m ad · x z r v yer, yön, hız · a ordu [[tür,kişi,ox,oz]] · u her askerin canı 0-9 · f can ‰ · tp toplam can
   gm üstündeki · ev kamptaki · o düştü · h kavgalı olduklarım · d {düşman:benim ona verdiğim ‰} · p {oyuncu:ona verdiğim toplam ‰} · k [kaçıncı düşüş,kim,ne kadar] · w sürdüğüm düşmanlar [[id,x,z]] · q reis çağrısı
   n (yalnız haritayı tutan) düşman listesi [[id,tür,x,z,güç]].
   Haritayı tutan: en eski js. Düşman canı = 1 - herkesin d toplamı, kimsenin onayı gerekmez. Oyuncuya vuruşu vuran hesaplar, vurulan kendi canından düşer. */
const OSR=3101,OTAZ=20e3,oSy=(v,a,b,d=0)=>typeof v==='number'&&isFinite(v)?Math.min(b,Math.max(a,v)):d,oAd=v=>String(v??'').replace(/[<>&"'`\u0000-\u001f\u200b-\u200f\u202a-\u202e]/g,'').trim().slice(0,14)||'Oyuncu',oId=v=>typeof v==='string'&&/^[a-z0-9]{2,9}$/i.test(v),
 oDz=v=>Array.isArray(v)?v:[],oNs=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{},
 oL=()=>NET.esler().filter(q=>q.p.s===OSR&&Date.now()-q.at<OTAZ),oHr=n=>oL().filter(q=>q.p.hm===n),oSay=n=>NET.sayi?NET.sayi(n):oHr(n).length;
/* ---------- giriş ---------- */
function oAc(n){const o=S.eh,b=o.ben;o.on={js:Date.now(),t0:Date.now(),d:{},p:{},k:[0,'',0],q:0,tut:0,es:new Map,son:Date.now(),c:0,rq:new Map,yk:new Map};b.pr=NET.ben;for(const e of o.E)if(e!==b&&e.T)ehBirakT(e);o.E=[b];o.yn=[];oYaz()}
const oOrdu=T=>T.u.map(u=>[u.t,u.k,Math.round(u.ox*10),Math.round(u.oz*10)]);
function oYaz(){const o=S?.eh,n=o?.on;if(!n)return;const B=S.T[0],b=o.ben,g={};n.c=(n.c+1)%1e6;for(const[id,t]of b.dm)if(t>S.t){const e=o.E.find(e=>e.id===id);if(e?.pr)g[e.pr]=1}
 NET.yaz({s:OSR,hm:o.n,js:n.js,c:n.c,m:ehTak(),x:+B.x.toFixed(1),z:+B.z.toFixed(1),r:+B.ry.toFixed(2),v:+(B.hz||0).toFixed(1),a:oOrdu(B),u:B.u.map(u=>u.olu?0:Math.max(1,Math.ceil(u.can/u.mx*9))).join(''),f:B.olu?0:Math.max(1,Math.round(meyCan(B)/B.tp9*1000)),tp:Math.round(B.tp9),gm:b.gm,ev:o.ev,o:B.olu?1:0,h:Object.keys(g).slice(0,8),d:n.d,p:n.p,k:n.k,q:n.q,g:B.kor>S.t?1:0,
  w:S.T.filter(T=>T.e9?.npc&&!T.olu&&!T.e9.sr).slice(0,9).map(T=>[T.e9.id,Math.round(T.x*10)/10,Math.round(T.z*10)/10]),n:n.tut?o.E.filter(e=>e.npc&&!e.gt9).map(e=>e.rs?[e.id,e.tip,Math.round(e.ev[0]),Math.round(e.ev[1]),e.pw||0,e.ai||0]:[e.id,e.tip,Math.round(e.ev[0]),Math.round(e.ev[1])]):null})}
function oCik(){const a={};for(const k of['hm','c','x','z','r','v','a','u','f','tp','gm','ev','o','h','d','p','k','q','g','w','n'])a[k]=null;NET.yaz(a)}
/* ---------- düşman listesi ---------- */
const oYeni=()=>Math.random().toString(36).slice(2,5)+(S.eh.no=(S.eh.no||0)+1).toString(36);
function oNpcEk(id,tip,x,z,pw,ai){const e=ehNpc(tip,[x,z]);e.id=id;e.pw=pw;e.ai=ai;if(tip===4)e.ad=EHRA[ai%EHRA.length];return e}
function oReisGel(e){S.eh.rs=e;ses('davul');pop(`${e.ad} haritaya geldi! Kırmızı ışığı takip et, hep birlikte devirin.`,'#ff9aa8','ehrs')}
/* oyuncu çoğaldıkça düşman da çoğalır, 30 kişide 100 */const oNps=()=>Math.min(100,66+Math.ceil(1.15*(1+S.eh.on.es.size)));
function oTut(){const o=S.eh,n=o.on;/* haritayı tutan: düşman doğurur, reisi getirir */
 while(o.E.filter(e=>e.npc&&!e.rs&&!e.olu).length+o.yn.length<oNps()){const[x,z]=ehBosYer(o.E.some(e=>e.npc)?40:26);oNpcEk(oYeni(),ehTipSec(),x,z,0,0)}
 for(const q of o.yn.filter(q=>q[0]<=S.t)){const[x,z]=ehBosYer();oNpcEk(oYeni(),q[1],x,z,0,0)}o.yn=o.yn.filter(q=>q[0]>S.t);
 let cg=0;for(const q of n.es.values()){const v=oSy(q.p.q,0,1e6);if(n.rq.has(q.id)&&v>n.rq.get(q.id))cg=1;n.rq.set(q.id,v)}if(n.q>(n.rq0||0)){cg=1;n.rq0=n.q}
 if(!o.rs){const m=ehDk(),i=ehRsL().findIndex(t=>m>=t&&m<t+10),k=grGun()+':'+i;if(i>=0&&o.rk!==k){o.rk=k;cg=1}if(cg){let y;for(let i=0;i<30;i++){y=ehBosYer(50);if(Math.hypot(...y)<200)break}const e=oNpcEk(oYeni(),4,Math.round(y[0]),Math.round(y[1]),1+n.es.size,ri(0,EHRA.length-1));e.bit=S.t+900;oReisGel(e)}}
 else if(o.rs.bit&&S.t>o.rs.bit&&!o.rs.olu){pop(`${o.rs.ad} çekip gitti`,'#ffb09a');const e=o.rs;ehBirakT(e);o.E=o.E.filter(q=>q!==e);o.rs=null}
 for(const e of o.E)if(e.npc&&e.olu&&!e.gt9&&S.t-e.olu>5)e.gt9=1}
function oListe(l){const o=S.eh,V=new Set;for(const q of oDz(l).slice(0,120)){if(!Array.isArray(q)||!oId(q[0])||V.has(q[0]))continue;const id=q[0],tip=Math.round(oSy(q[1],0,4));V.add(id);let e=o.E.find(e=>e.id===id);if(!e){e=oNpcEk(id,tip,oSy(q[2],-EHR,EHR),oSy(q[3],-EHR,EHR),oSy(q[4],0,30),Math.round(oSy(q[5],0,20)));if(tip===4)oReisGel(e)}}
 for(const e of o.E)if(e.npc&&!V.has(e.id)&&!e.olu){if(e.T)ehBirakT(e);e.gt9=1;e.olu=-9;if(o.rs===e){o.rs=null;pop(`${e.ad} çekip gitti`,'#ffb09a')}}}
/* ---------- başka oyuncular ---------- */
function oEs(q){const o=S.eh,n=o.on,p=q.p;let e=n.es.get(q.id)?.e;if(!e){const dl=new Set(o.E.map(e=>e.yan));let y=2;while(dl.has(y)&&y<EHMX+2)y++;e={id:ehNo()+1e4,yan:y,uzk:1,pr:q.id,ad:oAd(p.m),x:oSy(p.x,-EHR,EHR),z:oSy(p.z,-EHR,EHR),ry:0,can:1,sv:1,gm:0,dm:new Map,kr:0,rk:EHRK[y%EHRK.length],gor:{}};o.E.push(e);n.es.set(q.id,{id:q.id,e,p,at:0});/* ilk görüşte eski sayılar olay sayılmaz */e.pp=oSy(oNs(p.p)[NET.ben],0,1e9);e.kn=oSy(oDz(p.k)[0],0,1e9);pop(`${e.ad} haritaya geldi`,'#9adcff')}
 const k=n.es.get(q.id);k.p=p;if(k.at===q.at)return;k.at=q.at;e.ad=oAd(p.m);e.hx=oSy(p.x,-EHR,EHR);e.hz9=oSy(p.z,-EHR,EHR);e.hr=oSy(p.r,-9,9);e.hv=oSy(p.v,0,14);e.ha=S.t;e.gm=Math.round(oSy(p.gm,0,1e6));e.ev9=Math.round(oSy(p.ev,0,1e7));e.can=oSy(p.f,0,1000)/1000;e.kor=!!p.g;/* ordusunu kampta değiştirdiyse yeniden kurulur */{const a=JSON.stringify(p.a);if(e.a9&&e.a9!==a&&e.T&&!e.olu)ehBirakT(e);e.a9=a}
 if(Math.hypot(e.hx-e.x,e.hz9-e.z)>22||!e.T){e.x=e.hx;e.z=e.hz9;if(e.T){e.T.x=e.x;e.T.z=e.z;meyYerles(e.T)}}
 const ol=!!p.o;if(ol&&!e.olu){e.olu=S.t||.01;e.dgt=1e9}else if(!ol&&e.olu){if(e.T)ehBirakT(e);e.olu=0}
 if(oDz(p.h).includes(NET.ben)||oNs(n.p)[q.id]&&(o.ben.dm.get(e.id)||0)>S.t){e.dm.set(o.ben.id,S.t+4)}
 /* bana verdiği zarar */const v=oSy(oNs(p.p)[NET.ben],0,1e9),B=S.T[0];if(v>e.pp){const g=(v-e.pp)/1000;e.pp=v;if(!B.olu&&B.kor<=S.t&&!ehKampta(o.ben)){e.dm.set(o.ben.id,S.t+18);o.ben.dm.set(e.id,S.t+18);B.sn=S.t;oHasar(B,g*B.tp9,e)}}else if(v<e.pp)e.pp=v;
 /* düştü ve deviren benim */const y=oDz(p.k),kn=oSy(y[0],0,1e9);if(kn>e.kn){e.kn=kn;if(y[1]===NET.ben){o.oy++;pop(`${e.ad} yere serildi`,'#9df0ab');ehGan(Math.round(oSy(y[2],0,1e5)),`${e.ad} düşürdü`,e)}}else if(kn<e.kn)e.kn=kn}
/* bir takıma dışarıdan gelen zarar: askerlere dağıtılır */
function oHasar(T,g,k){for(let i=0;i<60&&g>.5&&!T.olu;i++){const L=T.u.filter(u=>!u.olu);if(!L.length)break;const h=sec(L),v=Math.min(g,Math.max(6,T.tp9*.02));meyAl(T,h,v,{x:k?.x??T.x+rr(-3,3),z:k?.z??T.z+rr(-3,3)},1,k?.T||(k?{e9:k}:null));g-=v}}
/* başka oyuncunun ordusunu yayınladığı gibi kur */
{const _c=ehCanli;ehCanli=function(e){const o=S?.eh;if(!o?.on||!e.uzk){const T=_c(e);if(o?.on&&e.npc){if(e.rs&&e.pw){const k=(1+e.pw)/3;for(const u of T.u)if(u.t==='sen'){u.mx*=k;u.can=u.mx}T.tp9=meyTop(T)}oCanEs(e,1)}return T}
  const sv=e.sv,p=o.on.es.get(e.pr)?.p||{};e.sv=0;const T=_c(e);e.sv=sv;const A=oDz(p.a).slice(0,40).filter(q=>Array.isArray(q)&&Object.hasOwn(MEYT,q[0]));if(A.length&&A[0][0]==='sen'){const s=T.u[0],L=A.map(q=>({...s,t:q[0],k:Math.round(oSy(q[1],1,5,1)),ox:oSy(q[2],-300,300)/10,oz:oSy(q[3],-300,300)/10,sr:q[3]>20?0:q[3]<-20?2:1,no:ri(1,900),f:rr(0,6),w:0,cd:rr(0,1),h:null,vy9:null,yc:0,sw:undefined,w1:0,olu:0}));let g=0;for(const u of L){u.mx=MEYT[u.t].can*u.k;g+=u.mx}const k=oSy(p.tp,100,1e6,4000)/g;for(const u of L){u.mx*=k;u.can=u.mx}T.u=L;meyYerles(T);T.tp9=meyTop(T)}T.kn9=1;oUz(e,1);return T}}
function oUz(e,z){const T=e.T,s=String(S.eh.on.es.get(e.pr)?.p.u||'');if(!T||!z&&T.us9===s)return;T.us9=s;T.u.forEach((u,i)=>{const v=s.charCodeAt(i)-48;if(!(v>=0&&v<=9))return;if(!v){if(!u.olu){u.olu=z?-99:S.t;u.can=0;if(!z&&meyYak(u.x,u.z,30))meyOldu(T,u,{x:T.x,z:T.z})}}else{if(u.olu){u.olu=0;u.kd=0}u.can=u.mx*v/9}})}
/* ---------- düşmanın ortak canı ---------- */
function oTop(e){const n=S.eh.on;e.pay9??=new Map;const g=e.pay9;g.set('',Math.max(g.get('')||0,oSy(n.d[e.id],0,1e4)));for(const q of n.es.values()){const v=oSy(oNs(q.p.d)[e.id],0,1000);if(v>(g.get(q.id)||0))g.set(q.id,v)}let t=0;for(const v of g.values())t+=v;return t}
function oCanEs(e,z){const T=e.T,n=S.eh.on;if(e.olu)return;const t=oTop(e);e.can=kl(1-t/1000);
 if(t>=999){e.pay=new Map;for(const[k,v]of e.pay9){const p=k?n.es.get(k)?.e:S.eh.ben;if(p&&v)e.pay.set(p.id,v);else if(v)e.pay.set(k||'?',v)}if(T&&!T.olu){for(const u of T.u)if(!u.olu){u.can=0;u.olu=S.t;if(meyYak(u.x,u.z,30))meyOldu(T,u,{x:T.x+1,z:T.z})}T.olu=S.t;T.hedef=null;for(const q of S.T)if(q.hedef===T)q.hedef=null;meyKirildi(T)}if(!e.olu)ehOl(e,null);return}
 if(!T||T.olu)return;const want=e.can*T.tp9,var9=meyCan(T);if(var9>want+T.tp9*(z?.001:.012)){let g=var9-want;for(let i=0;i<80&&g>.5;i++){const L=T.u.filter(u=>u.can>0&&!u.olu);if(!L.length)break;const h=sec(L),v=Math.min(g,h.can*.999,Math.max(4,T.tp9*.03));if(h.can-v<h.mx*.04&&L.length>1&&!z){meyAl(T,h,h.can,{x:T.x,z:T.z},1,null);g-=v;continue}h.can-=v;g-=v}if(z)for(const u of T.u)if(!u.olu&&u.can<u.mx*.03&&u.t!=='sen'){u.olu=-99;u.can=0}}}
/* ---------- vuruşlar ---------- */
{const _v=meyVur;meyVur=function(A,u,T,h,g,ok){const o=S?.eh,n=o?.on;if(!n)return _v(A,u,T,h,g,ok);const a=A?.e9,t=T?.e9,b=o.ben;if(!a||!t||!meyDus(A,T))return;/* yalnız gösteri: bu vuruşu kendi telefonu hesaplıyor */if(a!==b&&t!==b||a.uzk){if(meyYak(h.x,h.z,26)&&Math.random()<.5)meySac(h.x,meyY(h.x,h.z)+1.2,h.z,0xffc878,2,2,.1);T.sal.set(A,S.t);T.sn=A.sv=S.t;h.kt=S.t;h.kg=.4;h.ky=Math.atan2(h.x-u.x,h.z-u.z);return}
  if(a!==b)return _v(A,u,T,h,g,ok);if(t.uzk){if(t.kor||ehKampta(t)||ehKampta(b))return;const c=h.can,v0=A.vr;h.can=1e9;_v(A,u,T,h,g,ok);h.can=c;const v=A.vr-v0;if(v>0)n.p[t.pr]=Math.round(((n.p[t.pr]||0)+v/T.tp9*1000)*10)/10;return}
  const v0=A.vr;_v(A,u,T,h,g,ok);const v=A.vr-v0;if(v>0)oVurdu(t,v/T.tp9)}}
function oVurdu(e,k){const n=S.eh.on;n.d[e.id]=Math.min(1000,Math.round(((n.d[e.id]||0)+k*1000)*10)/10)}
{const _o=ehOldu;ehOldu=function(T,A){const n=S.eh.on,e=T.e9;if(!n)return _o(T,A);if(!e||e.olu)return;if(e.uzk)return;/* ben son vuruşu yaptıysam kalan can da benim */if(e.npc){const t=oTop(e);if(t<1000)oVurdu(e,(1000-t)/1000);oCanEs(e);return}ehOl(e,A?.e9);n.k=[n.k[0]+1,A?.e9?.pr||'',S.eh.kay||0];oYaz()}}
{const _d=ehDog;ehDog=function(){_d();if(S?.eh?.on)oYaz()}}
/* ---------- uzaktan sürülen takım: yayınlanan yere yumuşakça gider ---------- */
function oSur(T,x,z,ry,v,dt){const e=T.e9,X=T.x,Z=T.z,k=1-Math.exp(-dt*6);T.x+=(x-T.x)*k;T.z+=(z-T.z)*k;const h=Math.hypot(T.x-X,T.z-Z)/Math.max(dt,.001);T.hz=lp(T.hz||0,v??Math.min(8,h),Math.min(1,dt*6));if(h>.4){T.yx=(T.x-X)/h/dt;T.yz=(T.z-Z)/h/dt}T.w=T.hz/5;const a=ry??(T.hz>1?Math.atan2(T.yx||0,T.yz||1):T.hedef?Math.atan2(T.hedef.x-T.x,T.hedef.z-T.z):T.ry);let f=a-T.ry;f=Math.atan2(sin(f),cos(f));T.ry+=f*Math.min(1,dt*7);
 T.ds=(T.ds||0)-dt;if(T.ds<0||T.hedef&&!meyVar(T.hedef)){T.ds=.5;let m=16,r=null;for(const q of S.T)if(q!==T&&meyVar(q)&&meyDus(q,T)){const d=Math.hypot(q.x-T.x,q.z-T.z);if(d<m){m=d;r=q}}T.hedef=r}}
{const _t=meyTakim;meyTakim=function(T,dt){const e=T.e9,n=S.eh?.on;if(!n||!e||T.ben||T.olu)return _t(T,dt);if(e.uzk){const g=Math.min(Math.min(1.5,Math.max(.6,(NET.ara?.()||0)*1.3)),S.t-(e.ha||0)),r=e.hr??T.ry;return oSur(T,(e.hx??T.x)+sin(r)*(e.hv||0)*g,(e.hz9??T.z)+cos(r)*(e.hv||0)*g,r,e.hv,dt)}if(e.sr){return oSur(T,e.wx,e.wz,null,null,dt)}return _t(T,dt)}}
/* ---------- saniyede altı kez: al, uygula, yayınla ---------- */
function oTik(){const o=S?.eh,n=o?.on;if(!n)return;const s=Date.now();/* telefon uyuduysa sıranın sonuna geç: elindeki liste eskimiştir */if(s-n.son>4e3){n.js=s;n.t0=s;n.tut=0}n.son=s;
 const L=oHr(o.n);for(const q of L.slice(0,40))oEs(q);const V=new Set(L.map(q=>q.id));for(const[id,q]of n.es)if(!V.has(id)){n.es.delete(id);if(q.e.T)ehBirakT(q.e);o.E=o.E.filter(e=>e!==q.e);pop(`${q.e.ad} haritadan çıktı`,'#d8d0c0')}
 /* haritayı kim tutuyor */let r=null;for(const q of n.es.values()){const js=oSy(q.p.js,0,1e15);if(s-q.at<4e3&&(js<n.js||js===n.js&&q.id<NET.ben)&&(!r||js<r.js))r={js,q}}
 if(r){n.tut=0;n.rq0=n.q;for(const q of n.es.values())n.rq.set(q.id,oSy(q.p.q,0,1e6));if(Array.isArray(r.q.p.n)){oListe(r.q.p.n);n.ls=1}}else if(n.tut||s-n.t0>(n.es.size?6e3:2500)){n.tut=1;oTut()}
 /* düşmanı kim sürüyor: yakınındakilerden en eski katılan */const D=new Map;for(const q of n.es.values())if(s-q.at<3e3){const js=oSy(q.p.js,0,1e15);for(const w of oDz(q.p.w).slice(0,12))if(Array.isArray(w)&&oId(w[0])){const k=D.get(w[0]);if(!k||js<k.js)D.set(w[0],{js,x:oSy(w[1],-EHR,EHR),z:oSy(w[2],-EHR,EHR)})}}
 for(const e of o.E)if(e.npc&&!e.olu){const w=D.get(e.id);if(w){e.wx=w.x;e.wz=w.z;if(!e.T){e.x=w.x;e.z=w.z}}e.sr=w&&w.js<n.js?1:0;oCanEs(e)}
 for(const e of o.E)if(e.uzk)oUz(e);
 for(const id in n.d)if(!o.E.some(e=>e.id===id))delete n.d[id];for(const id in n.p)if(!n.es.has(id))delete n.p[id];
 o.E=o.E.filter(e=>!(e.npc&&e.gt9&&!e.T));if(o.rs?.olu)o.rs=null;
 oYaz()}
setInterval(()=>{try{oTik()}catch(e){if(!window.OHATA){window.OHATA=e.stack;console.error(e)}}},160);
document.addEventListener('visibilitychange',()=>{const n=S?.eh?.on;if(!document.hidden&&n&&Date.now()-n.son>4e3){n.js=n.t0=Date.now();n.tut=0}});
{const _c=meyCik;meyCik=async function(){const y=S?.eh?.on;if(y)oCik();return _c.apply(this,arguments)}}
