/* Haberler (3101T): üstten gelen bildirimlerin hepsi burada durur, kaçıran sonra bakar. G.hb9=[{t,z,o}] en yenisi başta, o: okundu.
   Yeri: defterin Haberler bölümü. Okunmamış sayısı üstteki saatin yanında yazar, varken saate basınca doğrudan haberler açılır */
const hbL=()=>{if(!G.hb9){G.hb9=(G.hbr||[]).map(([g,t])=>({t,g,o:1}))}return G.hb9},hbYeni=()=>G?.ist?hbL().filter(q=>!q.o).length:0,
 hbEkle=t=>{if(!G?.ist||typeof t!=='string')return;const L=hbL(),z=kynAn();if(L.some(q=>q.t===t&&q.z&&z-q.z<6e5))return;L.unshift({t,z});L.length=Math.min(L.length,40);hbRoz()},
 hbSaat=z=>{const d=new Date(z+108e5),s=String(d.getUTCHours()).padStart(2,'0')+':'+String(d.getUTCMinutes()).padStart(2,'0'),n=satG(kynAn())-satG(z);return(n<=0?'Bugün ':n===1?'Dün ':d.getUTCDate()+' '+AYAD[d.getUTCMonth()].slice(0,3)+' ')+s},
 hbYz=t=>String(t).replace(/[<>&]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;'}[c]));
function hbRoz(){const e=$('zaman');if(!e||!e.dataset.a)return;const n=hbYeni();let b=e.querySelector('.hbz');if(!n){b?.remove();e.dataset.a='dug:defter';return}if(!b){b=document.createElement('b');b.className='hbz';e.append(b)}b.textContent=n>9?'9+':n;b.setAttribute('aria-label',n+' yeni haber')}
{const _h=hud;hud=function(...a){const r=_h(...a);hbRoz();return r}}
{const _p=pop;pop=function(t,c,k,o){if(k==='hbr')hbEkle(o?.bas?o.bas+': '+t:t);return _p(t,c,k,o)}}
{const _h=haber;haber=function(t,c){if(rhVar())hbEkle(t);return _h(t,c)}}
/* süren turnuvalar: haberi kaçsa da burada durur */
const hbTv=()=>{const T=G.tv;if(!T||G.gun>T.son)return'';const L=T.l.filter(q=>!q.bit),k=T.son-G.gun;return L.length?`<h3>Şu an süren turnuvalar</h3>${L.map(q=>`<div class="kt sr2"><div><strong>${SEH[q.s].ad}: ${TVZ[q.z].ad}</strong><small>Ödül: ${kc(tvOad(q.od))}. ${k?`Son gün ${tarih(T.son)}`:'Bugün son gün'}. Şehrin meydanında, 08:00’den akşama kadar.</small></div></div>`).join('')}`:''};
PSAY.haber=()=>{const L=hbL(),s=`${hbTv()}<h3>Gelen haberler</h3>${L.map(q=>`<div class="hb hb9${q.o?'':' yn'}"><em>${q.z?hbSaat(q.z):tarihK(q.g)}</em><span>${hbYz(q.t)}</span></div>`).join('')||'<p class="mut">Henüz haber yok. Gelen bildirimler burada birikir.</p>'}`;if(hbYeni())setTimeout(()=>{for(const q of L)q.o=1;hbRoz();kaydet()},0);return s};
/* okunmamış haber varken saate basınca haberler açılır */
{const _d=EY.dug;EY.dug=function(k,...a){if(k==='defter'&&$('panel').hidden&&hbYeni())SONS.defter='haber';return _d.call(this,k,...a)}}
/* ---------- pazarlık: istediği teklifinden yüksekse (satarken verdiği istediğinden azsa) sayı kırmızı ---------- */
function pzRenk(){const z=PZ,e=z&&$('kart').querySelector('.tkb em');if(!e)return;const a=Math.round(z.acg),t=z.sab>0&&$('tks')?+$('tks').value:a;e.classList.toggle('krm',z.al?a>t:a<t)}
{const _c=cubYaz;cubYaz=function(id){const r=_c(id);if(id==='tks')pzRenk();else if(id==='kls'){const s=$('kart').querySelector('.cub-o span'),b=s?.querySelector('b');if(b)s.classList.toggle('krm',+b.textContent<+$('kls').value)}return r}}
