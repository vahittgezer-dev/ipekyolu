/* Yolda başına gelenler ve şehirde seni bulanlar. Metinler olaymetin.js içinde.
 G.ol: y son yol olayından beri yolda geçen gün, h bir sonraki için eşik, g:{id:gün} en son ne zaman çıktı, b: küçük hatıralar, z: ileride kapını çalacaklar, s/sg: şehirde bekleyen */
const olT=()=>G.ol??={y:0,h:1.1,g:{},b:{},z:[],sb:null,sg:-9};
let OLK=null;/* haritada kartın yanında duran */
const olK=(l,s)=>{const t=olT();return l.filter(q=>!q.zin&&!(q.tek&&t.g[q.id])&&!(t.g[q.id]&&G.gun-t.g[q.id]<(q.kv?16:45))&&(!q.kos||q.kos(s))&&(!q.bl||q.bl===yBolge(G.x,G.z))&&(!q.hv||q.hv===HV().t)&&(q.gc==null||q.gc===(G.saat<6||G.saat>=19.5?1:0)))};
function olSec(l,s){const u=olK(l,s);const W=q=>(q.w||1)*(q.bl||q.hv?2.2:1)*(t.g[q.id]?.35:1),t=olT();let r=Math.random()*u.reduce((a,q)=>a+W(q),0);for(const q of u)if((r-=W(q))<=0)return q;return u[0]||null}
/* metindeki adlar: bir olay boyunca aynı kişi */
function olAd(){const a=G.as.length?sec(G.as).ad:'Yanındaki seyis',h=G.hay.length?sec(G.hay).ad:'Deve',hh=G.hay.slice().sort((a,b)=>a.can-b.can)[0];const s=Object.keys(SEH).sort((a,b)=>Math.hypot(SEH[a].x-G.x,SEH[a].z-G.z)-Math.hypot(SEH[b].x-G.x,SEH[b].z-G.z))[0];return t=>(typeof t==='function'?t():t).replaceAll('%as',a).replaceAll('%hh',hh?.ad||h).replaceAll('%hy',h).replaceAll('%s',SEH[s].ad)}
/* ödeyemeyeceğin seçenek kapalı durur */
const olUc=e=>{e=e.e?{...e.e}:e;return ucret(e)||(e.er<0&&G.erzak<-e.er)||(e.asE&&G.as.length>=asMax())};
/* etkiler; geri dönen söz sonuca eklenir */
function olEtki(e){let ek2='';const t=olT();const{saat:_s,...k}=e;etkiYap(k);
 if(_s){if(mod==='harita'){G.saat=Math.max(0,G.saat+_s);if(G.saat>=24){G.saat-=24;gunGec(H.kamp)}}else etkiYap({saat:_s})}
 G.erzak=Math.max(0,G.erzak);if(e.yo)for(const h of G.hay)h.yor=kl(h.yor+e.yo,0,96);if(e.asc)for(const a of G.as)a.can=Math.max(12,a.can-e.asc);
 if(e.hyc){const h=G.hay.slice().sort((a,b)=>a.can-b.can)[0];if(h)h.can=kl(h.can+e.hyc,10,100)}if(e.xp)xpKat(e.xp);if(e.b)t.b[e.b]=G.gun;if(e.zn)t.z.push({id:e.zn[0],g:G.gun+e.zn[1]});
 if(e.vr){const m=sec(['kumas','cay','baharat','bakir','tuz','pamuk','deri','keten','cam'].filter(m=>MAL[m]));if(yukN()<yukM()){malEkle(m,1,MAL[m].f*.6);ek2=` Heybeye bir yük ${kc(MAL[m].ad)} girdi.`}else{const p=Math.round(MAL[m].f*.8);kazan(p);ek2=` Hayvanlarda yer yoktu, ilk geçene ${p} altına sattın.`}}
 if(e.ky){const l=Object.keys(G.mal).sort((a,b)=>MAL[a].f-MAL[b].f),m=l[0];if(m){if(--G.mal[m].n<=0)delete G.mal[m];ek2=` Giden: bir yük ${kc(MAL[m].ad)}.`}}
 if(e.asE)G.as.push(asker(e.asE,1));if(e.hz)(G.bf??={}).hiz=Math.max(G.bf.hiz||0,G.gun+1);if(e.pk){const n=t.b.bakti?24:58;delete t.b.bakti;kazan(n);paraUc();ek2=n>40?'Avucuna 58 altın saydı. Altınlar soğuktu, sanki gece kazanılmıştı.':'24 altın saydı. “Bakma payı kesildi,” dedi.'}
 if(e.ty){let l=null;for(let i=0;i<14&&!l;i++)l=tuyo(G.sehir||'');ek2=l?`${l} Bunu deftere geçirdin.`:'Uzun uzun anlattı, işe yarar tek cümle yoktu. Ama güzel dinledin.'}
 return ek2}
/* bir olayı oynat */
for(const q of KRVO)q.kv=1;
async function olOyna(q,kim){if(q.kur)q={...q,...q.kur()};const t=olT(),ad=olAd();t.g[q.id]=G.gun;ses('tik');const c=await kart(ad(q.ad),ad(q.m),[...q.se.map((o,i)=>[ad(o[0]),fx(o),i?'alt':'nar',!!olUc(o[2])]),...(kim?[['Sonra konuşuruz','','alt']]:[])]);
 if(c<0||c>=q.se.length){delete t.g[q.id];return false}
 const o=q.se[c];let e=o[2],l=o[3],iyi=o[4];if(e.e){if(Math.random()<e.p)e=e.e;else{e=o[5]||{};l=o[6];iyi=0}}
 const ek2=olEtki(e);ses(iyi?'altin':'kotu');if(kim)jest(iyi?'gul':'dus');await kart(ad(q.ad),(ad(l)+ek2).trim(),[[iyi?'Güzel':'Neyse']],fxSon(e));xpKat(iyi?18:8);hud();kaydet();return true}
/* ---------- yolda ---------- */
function olAdim(dt){if(GR||rhVar()||kilit||mod!=='harita'||!G.ist.sefer||KM)return;const t=olT();t.y+=dt/GUNS;if(t.y<t.h||(H.git&&H.yol&&H.yol.length-H.i<3))return;
 if(G.grup.some(g=>(g.t==='eskiya'||g.t==='ordu')&&Math.hypot(g.x-G.x,g.z-G.z)<9)||H.gec>0||H.hedef?.g)return;
 const kamp=H.kamp&&!H.git,q=olSec(YOLO.filter(q=>!!q.kamp===!!kamp));if(!q){t.h=t.y+.4;return}t.y=0;t.h=rr(1.15,2.3);olYol(q)}
async function olYol(q){H.gec=4;OLK={q,x:G.x+sin(P.ry+.7)*1.5,z:G.z+cos(P.ry+.7)*1.5,s:KAM.Z};try{await olOyna(q)}finally{OLK=null;H.gec=3}}
{const _h=haritaAdim;haritaAdim=function(dt){_h(dt);if(!kilit&&mod==='harita'&&$('panel').hidden&&(H.git&&H.yol||H.kamp))olAdim(dt*H.hiz)}}
/* kartın yanında, yolda görünenler */
{const _c=haritaCiz;haritaCiz=function(){_c();if(!OLK)return;const{q,x,z,s}=OLK,Z=KAM.Z,g=q.g,r=Math.atan2(G.x-x,G.z-z),b=ys(0,.35,Z-s),el={kol:-.7+sin(Z*2.3)*.3,dir:-1.1+sin(Z*3)*.4,konus:sin(Z*1.7)>0,w:0};
 if(g==='kum'){for(let i=0;i<5;i++)pt(G.x+rr(-5,5),yk(G.x,G.z)+rr(.1,1.6),G.z+rr(-4,4),3.2,.15,.4,.9,.5,0xd9b88a,.35,0,.3);return}
 if(g==='yagmur'){const y=yk(G.x,G.z)+3.1;for(let i=0;i<4;i++)ek('kure',nd(I,G.x-.9+i*.6,y+(i&1)*.2,G.z),1.2,.6,.9,0x8d9aa8);for(let i=0;i<3;i++)pt(G.x+rr(-1,1),y-.2,G.z+rr(-.5,.5),0,-3.4,0,.8,.06,0x9fc4dc,.8);return}
 const E=BM;BM=nd(I,x,yk(x,z),z,0,r,0,.34*b+.001);
 if(g==='adam')koylu(0,0,0,0,q.id.length,{s:1.1,...el});else if(g==='kadin')koylu(0,0,0,0,3,{kad:1,ku:0xb8143a,...el});else if(g==='ip'){for(const s of[-1,1])ek('sil',nd(BM,s*1.7,0,.3),.12,1.5,.12,0x6b4527,5);ek('sil',nd(BM,-1.7,1.15,.3,0,0,-1.57),.06,1.5,.06,0xf0e4c8,12);ek('sil',nd(BM,1.7,1.15,.3,0,0,2.6),.06,.9,.06,0xf0e4c8,12);koylu(.5,0,-.3,0,1,{s:.68,...el})}else if(g==='cocuk')koylu(0,0,0,0,1,{s:.68,...el});else if(g==='ben')oyuncu(0,0,0,0,{f:Z,w:.04});
 else if(g==='aile'){koylu(0,0,0,0,3,{kad:1,ku:0x7a5030,...el});koylu(1.4,0,-.5,0,2,{e:'cuval',eg:.28,kol:-2.5,dir:-1.5});koylu(-1.1,0,.2,.2,5,{s:.6})}
 else if(g==='alay'){for(let i=0;i<4;i++)koylu(i*1.4-2.1,abs(sin(Z*5+i))*.15,-(i&1)*.9,0,i+2,{kad:i===3,kol:-1.5+sin(Z*9+i)*.5,dir:-.7})}
 else if(g==='kuyu'){for(let i=0;i<9;i++){const a=i/9*PI*2;ek('kutu',nd(BM,cos(a)*1.3,0,sin(a)*1.3,-a),.9,1.1,.5,0xb8a68c,1)}ek('sil',nd(BM,0,.5,0),1.1,.1,1.1,0x1a1512)}
 else if(g==='tabela'){ek('sil',nd(BM,0,0,0),.14,3.4,.14,0x6b4527,5);ek('kutu',nd(BM,.8,2.7,.05,.06),1.8,.55,.1,0xb07a48,5);ek('kutu',nd(BM,-.8,2,.05,-.09),1.8,.55,.1,0xa06a3a,5)}
 BM=E}}
/* ---------- şehirde seni bulan ---------- */
function olSehir(s){const t=olT();if(GR||G.ist.sefer<2||rhVar())return;if(t.sb&&(t.sb.s!==s||G.gun-t.sb.g>2)){if(t.sb.z)t.z.push({id:t.sb.id,g:G.gun+1});t.sb=null}
 if(t.sb)return;const i=t.z.findIndex(z=>z.g<=G.gun);let id=null,z=0;if(i>=0){id=t.z[i].id;t.z.splice(i,1);z=1}else if(G.gun-t.sg>=2&&Math.random()<.45){const q=olSec(BULAN,s);id=q?.id}
 if(!id||!BULAN.some(q=>q.id===id))return;t.sg=G.gun;t.sb={id,s,g:G.gun,z}}
/* kapıdan girince ilk açık yerde bekler */
function olNok(){for(const[x,z]of[[3.4,19.5],[-3.4,19.5],[2.6,16.5],[-2.6,16.5],[3,22.5],[-3,22.5],[2,13]]){if(PS&&planAc(x,z)<.9)continue;if(YER.some(y=>y.r!==-1&&!y.yok&&Math.hypot(y.nx-x,y.nz-z)<3.4))continue;return[x,z]}return[2.4,18]}
{const _g=gunYer;gunYer=function(s){const l=_g(s),b=G.ol?.sb;if(b&&b.s===s){const q=BULAN.find(q=>q.id===b.id);if(q){const[x,z]=olNok();l.push({id:'bulan',ad:olAd()(q.ad),nx:x,nz:z,ry:0,dg:'Buyur?',f:olBul,r:3,ol:1,sb:q})}}return l}}
{const _v=varinca;varinca=function(s){olSehir(s);const r=_v(s);if(mod==='sehir'&&!geceMi()&&G.ol?.sb?.s===s){yerTaz();setTimeout(()=>{if(mod==='sehir'&&G.sehir===s&&G.ol?.sb)pop('Biri kapıda seni bekliyor','#ffe29a')},canliS?7500:0)}return r}}
async function olBul(y){if(!await olOyna(y.sb,1))return;const t=olT();t.sb=null;yerTaz();kaydet()}
{const _c=gunCiz;gunCiz=function(q,sk){if(!q.sb)return _c(q,sk);const Z=KAM.Z,u=KN===q,c=q.sb.g,d=Math.hypot(P.x-q.nx,P.z-q.nz),r=Math.atan2(P.x-q.nx,P.z-q.nz),el=!u&&d>5&&d<30?{kol:-2.6+sin(Z*7)*.35,dir:-.3}:{kol:-.7+sin(Z*2.1)*.3,dir:-1.1+sin(Z*2.8)*.35},n=q.sb.id.length+q.sb.id.charCodeAt(0);q.rr=q.rr==null?r:q.rr+Math.atan2(sin(r-q.rr),cos(r-q.rr))*.1;
 koylu(q.nx,0,q.nz,q.rr,n,{s:c==='cocuk'?.68:1,kad:c==='kadin',ten:n%4,ku:[0xd9a53c,0xb8143a,0x2f5d8c][n%3],konus:sk||u&&sin(Z*1.7)>0,kol2:-.3,dir2:-1,...el});
 if(!u){const y=(c==='cocuk'?2.35:3.15)+sin(Z*2.4)*.08,m=nd(I,q.nx,y,q.nz,0,Math.atan2(KAM.E[0]-q.nx,KAM.E[2]-q.nz));ek('kap',nd(m,0,.22,0),.17,.42,.17,0xffc52e,6);ek('kure',nd(m,0,0,0),.17,.17,.17,0xffc52e,6)}}}
/* ---------- karşılaşmalar: her kervan kart açmaz ----------
 Selam verip geçen, haberini bağırır. Derdi olan durur. Haritada kervana kendin dokunursan hep konuşur. */
{const _k=karsilas;karsilas=async function(g){const hs=H.hedef?.g===g,T=['tuccar','kagni','devriye','ordu','tacir'];if(!T.includes(g.t))return _k(g);
 const t=olT(),an=G.gun+G.saat/24,ara=an-(t.kv??-9);g.sus=G.gun+(g.t==='tuccar'?4:2);
 if(g.t==='tuccar'){if(!hs&&(ara<.55||Math.random()<.45)){H.gec=1;return kvGec(g)}
  if(hs){H.git=false;H.hedef=H.yol=null}const q=olSec(KRVO);if(!q){H.gec=1;return kvGec(g)}t.kv=an;t.y=Math.min(t.y,t.h-.35);await olOyna(q);g.hx=g.x+8;H.gec=4;return}
 /* köy kağnısı, devriye, ordu ve rakipler: aynısını bir iki gün içinde yeniden sorma */
 const n=(t.ks??={}),a=g.t+(g.tc||g.v||'');if(!hs&&g.t==='devriye'){const e=G.grup.find(x=>x.t==='eskiya'&&Math.hypot(x.x-g.x,x.z-g.z)<22);if(!e){H.gec=1;return pop(yeni('ksD',KSEL.devriye),'#ffe29a')}}
 else if(!hs&&n[a]&&an-n[a]<(g.t==='kagni'?6:g.t==='tacir'?2.5:4)){H.gec=1;return pop(yeni('ks'+g.t,KSEL[g.t]).replace('%t',TCR[g.tc]?.ad||''),'#ffe29a')}
 n[a]=an;return _k(g)}}
function kvGec(){if(Math.random()<.6){const s=sec(Object.keys(SEH)),m=sec([...Object.keys(SEH[s].i),...Object.keys(SEH[s].u)]),f=Math.round(fair(s,m)/5)*5||5;gordum(s,m,SEH[s].u[m]?'a':'s',f);pop(yeni('ksH',KSEL.haber)(SEH[s].ad,kc(MAL[m].ad),f),'#ffe29a')}else pop(yeni('ksS',KSEL.selam),'#ffe29a')}
/* ilk yolculuğun tek olayı, metni ilk.js içinde */
{const _h=haritaAdim;haritaAdim=function(dt){_h(dt);if(!kilit&&mod==='harita'&&G.fr?.ge&&!G.ist.sefer&&!G.fr.ip&&H.git&&H.yol&&H.i>H.yol.length*.17){G.fr.ip=1;olYol(ILKO)}}}
