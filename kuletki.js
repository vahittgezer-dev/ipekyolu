/* El işinin oyundaki etkileri: kullan.js'teki tabloyu sahneye bağlar. En son yüklenenlerden */
/* bir eseri kervana ayır: yerdeki eskisi heybeye döner; şehre ayrılanlar taş ya da gülle olur */
async function kulKoy(id){const o=MAL[id],K=KUL[o?.kl];if(!K||!G.mal[id])return;const q=o.q,z=zKay(id);if(--G.mal[id].n<=0)delete G.mal[id];
 if(K.dep){if(o.kl==='tasgulle'){G.gul=(G.gul||0)+1;pop('Gülle ayrıldı, kaleni koruyacak','#9df0ab')}else{const n=Math.max(2,Math.round({campencere:8,taszemin:6,tassutun:14}[o.kl]*(.4+q/125)));ham().tas+=n;pop(`Yapıya ${n} taşlık katkı`,'#9df0ab')}ses('gum');hud();kaydet();return}
 const s=(G.kes??={}),e=s[K.y];if(e?.id&&zKay(e.id))malEkle(e.id,1,0);s[K.y]={id,kl:o.kl,ad:o.ad,q,c:o.c,sk:z?.sk,a:o.a,des:o.des,cz:o.cz};for(const k in RSM)if(k.startsWith('ben'))delete RSM[k];ses('zafer');pop(K.ne,'#9df0ab');hud();kaydet()}
async function kulAl(y){const e=G.kes?.[y];if(!e)return;delete G.kes[y];if(zKay(e.id))malEkle(e.id,1,0);for(const k in RSM)if(k.startsWith('ben'))delete RSM[k];ses('tik');hud();kaydet()}
/* takılı eserler listeden düşmesin */{const _z=zSak;zSak=id=>_z(id)||Object.values(G.kes||{}).some(e=>e.id===id)}
/* yolda yorgunluk ve can */
{const _g=gunGec;gunGec=function(d){const y=G.hay.map(h=>[h,h.yor]),c=G.p.can;_g(d);if(d){/* kampta ışık: daha iyi dinlenilir */const l=kes('camkandil');if(l){for(const h of G.hay)h.yor=Math.max(0,h.yor-25*l);for(const a of G.as)a.can=Math.min(amax(a),a.can+12*l);iyi(Math.round(15*l))}return}const k=kes('dokumasarik');if(k)for(const[h,o]of y)if(h.yor>o)h.yor=o+(h.yor-o)*(1-.35*k);const s=kes('camsise');if(s&&G.p.can>c)G.p.can=Math.min(pmax(),G.p.can+Math.round(10*s))}}
/* şöhret */
{const _s=san;san=function(t,v){if(v>0&&(t==='nam'||t==='soz'))v*=1+.15*kes('taslevha')+(t==='nam'?.25*kes('tasheykel'):0);return _s(t,v)}}
/* ---------- kendi dövdüğün kılıcın huyu savaşta ---------- */
const klH=()=>G.gy.kilic===KNDI&&G.gy.el?kpHuy(G.gy.el):null;
{const _v=kl8V;kl8V=()=>{const h=klH();return Math.round(_v()*(h?.72+h.kes/220:1))}}
const kl8B=()=>{const h=klH();return h?kl(11.5-h.hiz*.06,5,11.5):8};
/* narin kılıç her hücumda biraz yıpranır, sonunda kırılır */
function klYip(){const h=klH(),e=G.gy.el;if(!h||Math.random()>kl((62-h.sag)/110,0,.5))return;e.q-=5;if(e.q>22){(e.sk.ct??=[]).length<5&&e.sk.ct.push([.25+Math.random()*.6,Math.random()<.5?0:1]);pop('Kılıcın çentiklendi','#ffce7a');ses('kir')}else{G.gy.el=null;G.gy.has=G.gy.has.filter(k=>k!=='kilic'+KNDI);G.gy.kilic=G.gy.has.some(k=>k==='kilic1')?1:0;ses('kir');ses('kotu');pop('Kılıcın kırıldı!','#ff9aa8')}for(const k in RSM)if(k.startsWith('g_kilic'+KNDI)||k.startsWith('ben'))delete RSM[k]}
{const _g=giyDet;giyDet=k=>_g(k)+(k==='kilic'&&klH()?kpHuyC(G.gy.el)+`<p>${klH().sag<45?'Narin, savaşta çentiklenir.':klH().hiz<45?'Ağır, iki hücum arası uzun sürer.':''}</p>`:'')}
/* ---------- heybede: neye yarar, kullan ---------- */
{const _m=CIC.mallar;CIC.mallar=function(){const r=_m(),d=r[2];r[2]=m=>{const o=MAL[m],K=KUL[o?.kl];if(!K||m==='tas'||o.kl==='dokumakaftan'||o.kl==='camsise'||o.kl==='taslevha')return d(m);return`<b>${o.ad}</b><p>${K.ne}. ${kpAlan2(o.kl)}</p>${B('kul:'+m,K.dg,'class="nar"')}`};return r}}
const kpAlan2=kl2=>{const z=Object.keys(KLP).find(z=>kl2.startsWith(z)&&KLP[z].some(q=>z+q.k===kl2));return z?kpAlan(z,kl2.slice(z.length)).replace(/<\/?b>/g,'')+'.':''};
{const _y=CIC.giysi;CIC.giysi=function(){const r=_y(),l=Object.entries(G.kes||{});if(!l.length)return r;const d=r[2],E=l.map(([y,e])=>['kes-'+y,e]);r[1]=r[1].replace(/(<span class="hc bos"><\/span>)*$/,'');const n=r[0].length;r[0].push(...E.map(q=>q[0]));r[1]+=E.map(([k,e])=>hcr(k,img(RSM[e.id])||kpRes(...kulR(e)),{ad:e.ad})).join('')+bosH(dolu(n+E.length));r[2]=q=>{if(!q.startsWith('kes-'))return d(q);const e=G.kes[q.slice(4)];return e?`<b>${e.ad}</b><p>${kulNe(e.kl)}.</p>${B('kulal:'+q.slice(4),'Heybeye koy')}`:''};return r}}
const kulR=e=>{const z=Object.keys(KLP).find(z=>KLP[z].some(q=>z+q.k===e.kl));return[z,e.kl.slice(z.length)]};
EY.kul=async m=>{if(kilit)return;await kulKoy(m);panelCiz()};EY.kulal=async y=>{await kulAl(y);panelCiz()};
/* tezgâhında kendi kilimin serili */
{const _k=klCiz;klCiz=function(){_k();const e=G.kes?.yer;if(!e||!KL)return;const o=KL.o,m=nd(I,o.x,.075,o.z,0,o.r);kdPano(nd(m,0,0,.0,-PI/2),{c:e.c,a:e.a||[0xa8322c,0xe6ad3a],mt:e.des||0,hl:e.cz||'',sk:e.sk||{}},2.4,1.35)}}
/* çarşıda ve sergide: kumaş kendi kalıbında durur */
{const _t=mali;mali=function(m,a,...r){const o=MAL[a];if(o?.z==='kumas'&&o.kl&&o.sk)return kdKalip(nd(m,0,.6,0,-.2,0,0,.95),{c:o.c,a:o.a||[0xf4ead2,0xe6ad3a],mt:o.des||0,hl:o.cz||'',sk:o.sk},0);return _t(m,a,...r)}}
/* heybedeki resim: kendi elinden çıkan hâli, eğrisi eksiği belli */
function kulRes(m){const o=MAL[m];if(!o.sk||o.z==='harman'&&!o.sk.tg&&o.sk.tp==null)return'';try{return kpRes(...kulR(o),{c:o.c,cz:o.cz,des:o.des,a:o.a,sk:o.sk,z:o.z})}catch(e){return''}}
