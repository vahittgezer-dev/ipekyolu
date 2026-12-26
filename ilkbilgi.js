/* İlk kez yapılan her işte bir kere çıkan anlatım. Yazılar: ilkmetin.js. Pencere sor.js'in penceresi: açıkken oyun durur.
   G.bl={anahtar:1} görülenler, G.blk=1 bu oyunda kapalı ("Oynamayı biliyorum"), localStorage 'ipek-bilgi'='0' bu cihazda kapalı */
let BLU=(()=>{try{return localStorage.getItem('ipek-bilgi')!=='0'}catch(e){return true}})(),BLI='',BLK='',BLA='',BLN=0;
const blAcik=()=>BLU&&!G?.blk,blIste=k=>{if(G&&!G.bl?.[k])BLI=k};
/* sahneden daha ince ayrım: hangi kart, hangi karşılaşma */
function blKon(){const k=srKon();if(!k)return'';if(k==='kart'&&(BLA==='durum'||BLA==='drmben'))return BLA;if(IC&&IC.yd&&k===IC.t2)return'yoldas';if(mod==='harita'){if(k==='kart')return BLA||k;if(k==='harita'&&H.kamp)return'kamp'}
 if(mod==='yer'&&k==='kart')return BLA||k;if(mod==='sehir'&&KN&&srGor($('kart'))){const y=KN,i=String(y.id||'');if(y.duk||/^dk/.test(i))return'dukkan';if(i.startsWith('tc'))return'tacir';if(y.ol||i==='olay')return'olay';if(i==='firinci'||i==='kusur')return i}return k}
function blAc(k){(G.bl??={})[k]=1;BLI='';srAc(srKon()||'');if(!SOR)return;SRE.classList.remove('yn');SOR.bl=k;const[b,s,...l]=BLM[k],L=l.length?l:(SRM[k]||[]).slice(1);SOR.e.classList.add('blg1');
 srCiz(`<h2>${b}</h2><p class="bls">${pcY(s)}</p><ul>${L.map(srSat).join('')}</ul>`,'<button class="alt" data-q="blk">Bunları kapat</button><button class="nar" data-q="x">Anladım</button>');kaydet()}
YAY.blk=()=>{blAyar(0);srKapa();pop('Kapandı. Ayarlar’dan yine açarsın')};
function blAyar(v){BLU=!!v;try{localStorage.setItem('ipek-bilgi',v?'1':'0')}catch(e){}if(v&&G){G.blk=0;G.bl={}}kaydet()}
EY.blg=()=>{blAyar(blAcik()?0:1);ses('altin');panelCiz()};
/* iki bakışta da aynı yerdeyse açılır: geçip gidilen sahnelerde çıkmaz */
function blBak(){if(!G||SOR||MNU||!blAcik()){BLK='';return}const s=srKon(),k=BLI&&s&&s!=='kart'?BLI:blKon();if(!k||!BLM[k]||G.bl?.[k]){BLK='';return}if(k!==BLK){BLK=k;BLN=0;return}if(++BLN<(k==='carsi'||k==='harita'||k==='sehrim'?3:1))return;BLK='';blAc(k)}
setInterval(()=>{try{blBak()}catch(e){console.error(e)}},300);
const blSar=(ad,f)=>async(...a)=>{const o=BLA;BLA=ad;try{return await f(...a)}finally{BLA=o}};
{const _k=karsilas;karsilas=g=>blSar({eskiya:'eskiya',tuccar:'kervanla',tacir:'tacir'}[g.t]||'kart',_k)(g)}
olYol=blSar('yololay',olYol);drmBen=blSar('drmben',drmBen);kaleKapi=blSar('kapim',kaleKapi);huzTas=blSar('huzur',huzTas);
{const _d=drm8;drm8=(...a)=>mod==='yer'?_d(...a):blSar('durum',_d)(...a)}
{const _l=lafla;lafla=y=>{blIste('lafla');return _l(y)}}
{const _d=EY.dur;EY.dur=(...a)=>{const r=_d(...a);if(mod==='harita'&&!G.sehir)blIste('durdun');return r}}
{const _a=acGec;acGec=()=>{_a();G.blk=1}}
