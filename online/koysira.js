/* Köy ekranında sıradaki iş: ne kurulacağını söyler, basılacak düğmeyi parlatır, iş bitince sonrakine geçer.
   Sıra: tarla, fırın, boştakine iş, bostan, tezgâh, otlak. Para yetmezse ne kadar eksik olduğunu yazar */
const SRLK=[['tarla','Tarla aç','Ekmeğin başı buğday'],['firin','Fırın kur','Buğday ekmek olsun, aileler ekmeğe gelir'],['bahce','Bostan kur','Köy yeşersin, halk sevinsin'],['tezgah','Erzak tezgâhı kur','Yoldan geçen kervan uğrasın'],['otlak','Otlak aç','Hayvanların yeri olsun']],
 srFi=t=>t==='tarla'?8:t==='otlak'?6:pfi(t)+kkMz(PAR[t].od,PAR[t].ts).ek,
 /* yenen ekmek çıkandan çoksa köy acıkır */srAcik=p=>{const r=kkHes(p);return r.ekm<r.ye*1.05},
 srBos=p=>kkBos(p)>0&&(srAcik(p)?['tarla',...(kkHes(p).fir<kkHes(p).bug?['firin']:[]),...(kyVeri(p).ot.some(t=>Object.keys(t.hy||{}).length)?['otlak']:[]),'odun','tas']:['odun','tas','tarla','otlak','firin']).concat(Object.keys(KKIY)).find(t=>(kkIs(p)[t]||0)<kkEnc(p,t));
function srSira(){if(!G?.kyn||SHD||!kynBu())return null;const p=kynP(),K=kyVeri(p);if(!p||G.kyn.al.length<2)return null;
 if(K.tarla.length&&srAcik(p)){const b=srBos(p);if(['tarla','firin','otlak'].includes(b))return{t:'halk',is:b,ad:'Ekmek yetmiyor',n:`${KKI[b]} işine adam ver`};const ek=Math.ceil(srFi('tarla')-G.altin);if(p.parca.some(q=>q.t==='firin'))return{t:'tarla',ad:'Bir tarla daha aç',n:ek>0?`${ek} altın daha lazım. Mal sat, sonra gel`:'Ekmek köye yetmiyor',yok:ek>0}}
 const q=SRLK.find(([t])=>t==='tarla'?!K.tarla.length:t==='otlak'?!K.ot.length:!p.parca.some(q=>q.t===t)),bs=srBos(p);
 if(q){const ek=Math.ceil(srFi(q[0])-G.altin);if(q[0]==='tarla'||!bs)return{t:q[0],ad:q[1],n:ek>0?`${ek} altın daha lazım. Mal sat, sonra gel`:q[2],yok:ek>0}}
 return bs?{t:'halk',is:bs,ad:'Boştakine iş ver',n:`${kkBos(p)} kişi iş bekliyor`}:null}
const srGr=t=>KKG.map(g=>g[0]).find(g=>kkGrup(kynP(),g).includes(t));
{const _c=kkCiz;kkCiz=function(){_c();const R=KKR,e=$('kkp');if(!R||!e)return;const s=srSira();if(!s)return;const Y=R.yr,bn=PAR[s.t]&&!['tarla','otlak'].includes(s.t),pr=q=>e.querySelector(q)?.classList.add('sr9');
 if(Y){if(!Y.tas&&(Y.k===s.t||Y.t===s.t))pr('[data-a="kktam"]');return}
 if(R.sy==='bina'&&bn)return R.gr===srGr(s.t)?pr(`[data-a="kkbn:${s.t}"]`):pr(`[data-a="kkgr:${srGr(s.t)}"]`);
 if(R.sy==='halk'&&s.t==='halk')return pr(`[data-a="kkis:${s.is}:1"]`);
 if(R.sy){if(R.srg&&(R.sy==='halk'||R.sy==='bina'))pr('#kks .bs button');return}if(R.sc||R.yd)return;
 if(R.tl){if(R.tl===s.t&&(s.t==='tarla'||s.t==='otlak'))e.insertAdjacentHTML('beforeend','<div class="srel"><i></i><u></u></div>');else if(R.srg)pr('[data-a="kkgeri"]');return}
 e.querySelector('#kka')?.insertAdjacentHTML('afterbegin',`<div class="sra"><b>${s.ad}</b><span class="${s.yok?'k':''}">${s.n}</span></div>`);pr(s.yok?'#kkx':`[data-a="kktl:${bn?'bina':s.t}"]`)}}
/* bina listesi sıradaki yapının olduğu yerden açılır */
{const _t=EY.kktl;EY.kktl=t=>{if(KKR){const s=srSira();KKR.srg=!!s&&!s.yok&&t===(['tarla','otlak','halk'].includes(s.t)?s.t:'bina')}if(t==='bina'&&KKR){const s=srSira();if(s&&!s.yok&&PAR[s.t]&&!['tarla','otlak'].includes(s.t))KKR.gr=srGr(s.t)}_t(t)}}
/* köyde yürürken: yol gösteren cümle köy ekranına yollar, düğmesi parlar */
const srKoy=()=>{const K=G?.kyn;if(!K?.sat||!kynBu()||K.kv.some(k=>k.es||k.yer))return null;const s=srSira();return s&&!s.yok?s:null};
{const _k=kynAk;kynAk=function(){const a=_k();if(mod!=='yer'||!G?.kyn||SHD||G.kyn.al.length>6)return a;const A=G.kyn.bk;if(A!=null&&/istediği tamam/.test(a?.t||''))return a;const s=srKoy();return s?{t:`Ev düğmesine dokun: ${kc(s.ad)}`,ev:1}:a}}
