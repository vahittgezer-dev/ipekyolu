/* Savaşın bedeli (3014D, kullanıcının kuralı): deneme maçı hariç HER savaşta silah eskir, ok eksilir, asker ve at toplam canından kaybeder, canı bitince ölür.
   Meydan, görev, lig: slSav, asSav, okSav, ahSav. Köy baskını: soBaskin + bdBaskin. Yol kavgası (elle ya da kervan sen yokken): bdYol.
   Yeni bir savaş yeri eklenirse bu dördü de bağlanmalı */
/* stoktan n ok düş, düşeni döndür */
function bdOk(n){const g=slOkG();let k=n=Math.max(0,Math.round(n));for(const t of OKSR){const a=Math.min(k,Math.floor(g[t]||0));if(a>0){g[t]-=a;k-=a}}return n-k}
/* atların canı: [[at, pay]] */
function bdAt(L){const ol=L.filter(([q,v])=>q&&ahVur9(q,v)).map(q=>q[0].ad);return ol.length?[`Atlardan ${akYaz(ol)} öldü`]:[]}
function bdBaskin(D,r){const n=bdOk(r.oa||0),L=ahG().l;return[...(n?[`${n} ok gitti`]:[]),...bdAt((r.hp||[]).map(([no,v])=>[L.find(q=>q.no===D.hy?.[no]),v]))]}
/* yol kavgası. L giden askerler, V Map(no: kaybettiği can payı), ok atılan ok (yoksa tahmin) */
function bdYol(L,V,ok){if(!G.kyn||!G.ord||MEYHZ||SHD)return'';L=L.filter(a=>a.no!=null);if(!L.length)return'';
 const T=L.map(a=>a.t),W=new Set(soTk(T).filter(Boolean)),l=[],h=ust('guc',3)?.65:1,ort=[...V.values()].reduce((a,v)=>a+v,0)/L.length,ol=[],zy=[];
 for(const a of L){const r=G.ord.l.find(q=>q.no===a.no);if(!r)continue;if(asVur9(r,(V.get(a.no)||0)*h))ol.push(a.ad);else if(asZyf(r))zy.push(a.ad)}if(ol.length)l.push(`${asAdl(ol)} öldü`);if(zy.length)l.push(`Canı azalan: ${asAdl(zy)}`);
 if(W.size){const d=soSavas(soSrt(45,ort)*Math.min(1,L.length/(W.size*5)),W,0),k=soKr(d.kr);if(k.length)l.push(`Kırılan: ${akYaz(k)}`)}
 const n=bdOk(ok??T.filter(t=>t==='okcu').length*ri(8,14));if(n)l.push(`${n} ok gitti`);
 const at=ahSec();l.push(...bdAt(L.filter(a=>a.t==='atli').map((a,i)=>[at[i],V.get(a.no)||0])));return l.join('. ')}
/* yolda kendin savaşırken: atılan ok sayılır, ok biterse okçu bıçağa geçer */
{const _a=savasAdim;savasAdim=function(dt){_a(dt);const s=S;if(!s||s.tk||s.bd||!s.g||s.g.izle||s.g.giris||!s.e||!G.kyn||!G.ord)return;s.bdS??=slOkTop();for(const o of s.e){if(!o.b||!o.ok||!o.a||o.a.yd||o.a.no==null)continue;if(o.ot===s.t)s.bdN=(s.bdN||0)+1;if((s.bdN||0)>=s.bdS){o.ok=0;o.g*=.6;if(!s.bdB){s.bdB=1;pop('Ok bitti, okçular bıçakla dövüşüyor','#ffce7a')}}}}}
function bdCan(s,z){if(!s||s.bd||s.tk||!s.e||s.g?.izle||s.g?.giris)return;s.bd=1;const E=s.e.filter(o=>o.b&&o.a&&!o.a.yd&&o.a.kyl==null),t=bdYol(E.map(o=>o.a),new Map(E.filter(o=>o.a.no!=null).map(o=>[o.a.no,(o.olu?1:1-kl(o.can/o.mx,0,1))*(z?ASKZ:1)])),s.bdN||0);/* ayakta kaldı ama toplam canı bitti: o da düşer */if(G.ord&&G.kyn)for(const o of E)if(!o.olu&&o.a.no!=null&&!G.ord.l.some(q=>q.no===o.a.no)){o.olu=s.t;o.dy=o.ry}if(t)haber(t,'#ffce7a')}
{const _s=svSon;svSon=function(z){bdCan(S,z);return _s(z)}}
/* geri çekilince de aynı */
{const _c=cekil;cekil=function(){const s=S;if(s&&!s.bit&&!kilit&&!s.tk&&!s.bd&&s.e&&!s.g?.izle&&!s.g?.giris){bdCan(s);const ol=[];for(const o of s.e){const a=o.a;if(!o.b||!o.olu||!a||a.yd||a.kyl!=null||!asYol(a))continue;G.as=G.as.filter(q=>q!==a);if(s.g.o?.nob)s.g.o.nob=s.g.o.nob.filter(q=>q.as!==a);o.a=null;ol.push(a.ad)}if(ol.length)haber(`Şehit: ${akYaz(ol)}`,'#ff9aa8')}return _c.apply(this,arguments)}}
/* bal: bir askere günde bir kere, çeyrek savaşlık can */
const asBalO=a=>!a.yl&&asHp(a)<ASHC-.05&&a.bl!==grGun();
function asBalS(a){kynDus('bal',.25);a.hp=Math.min(ASHC,asHp(a)+.25);a.bl=grGun();ses('su');kaydet()}
