/* Kervan askeri ile savaş askeri birdir (3012M). asker.js'ten sonra.
   G.ord.l asıl defterdir. Kervandaki, kaledeki asker (G.as ve benzerleri) aynı kişinin yoldaki hâlidir, a.no ile bağlıdır.
   r.yl: 1 kervanda 2 kalede 3 yoldaşla, r.tk: evde yol takımında, r.gd: takımdan çıkanın saklanan hâli (seviye, kılıç, huy) */
const asListe=()=>{const K=G.kyn,d=[];for(const k of K.kv||[])for(const a of(K.ic===k.id?G.as:k.as)||[])d.push([a,1]);for(const q of G.sk?.k?.nob||[])if(q.as)d.push([q.as,2]);for(const p of G.yr||[])for(const a of p.gar||[])d.push([a,2]);if(G.yd)for(const k in G.yd)for(const a of G.yd[k]?.j?.as||[])d.push([a,3]);return{ev:(K.ic!=null?K.ev?.as:G.as)||[],dis:d}},
 asYolda=()=>!G.kyn||G.kyn.ic!=null,
 asGd=r=>{const g=r.gd||asker(r.t==='miz'?'yaya':r.t,1+Math.min(4,Math.floor(r.n/3)));g.ad=r.ad;g.no=r.no;return g};
function asEs(){if(!G?.kyn||SHD||MEYHZ||window.KYT)return;const o=asG(),{ev,dis}=asListe(),gr=new Set(),bul=g=>g.no!=null&&o.l.find(r=>r.no===g.no),
  al=g=>{let r=bul(g);if(!r){let ad=g.ad;const v=new Set(o.l.map(a=>a.ad));for(let i=0;v.has(ad)&&i<ASLK.length;i++)ad=ASLK[i]+' '+g.ad;g.ad=ad;r={no:o.no++,ad,t:g.t,n:(g.sv-1)*2,ys:0,kl:1};g.no=r.no;o.l.push(r)}r.n=Math.max(r.n,(g.sv-1)*2);r.kp=0;delete r.gd;gr.add(r);/* savaşa hep tam canla girilir */g.can=amax(g);return r};
 for(const[g,y]of dis){const r=al(g);r.yl=y;r.tk=0}
 let E=[];for(const g of ev){if(g.no!=null&&!bul(g))continue;/* savaşta öldü */const r=al(g);r.yl=0;r.tk=1;E.push(g)}
 /* yolda ölen ya da ayrılan defterden düşer; bir anlık boşluğa aldanmamak için iki kez bakılır */
 o.l=o.l.filter(r=>gr.has(r)||!(r.yl||r.tk)||(r.kp=(r.kp||0)+1)<2);
 /* evdeki yol takımı: sağlamlardan, sen yanındayken haritada seninle gelirler */const uy=r=>r&&!r.yl&&!r.kal,mx=asMax();
 E=E.filter(g=>{const r=bul(g);if(uy(r))return 1;r.gd=g;r.tk=0});while(E.length>mx){const g=E.pop(),r=bul(g);r.gd=g;r.tk=0}
 for(const r of o.l.slice().sort((a,b)=>asHp(b)-asHp(a)||b.n-a.n)){if(E.length>=mx)break;if(uy(r)&&!r.tk&&!r.kp){E.push(asGd(r));r.tk=1}}
 if(E.length!==ev.length||E.some((g,i)=>g!==ev[i])){if(G.kyn.ic!=null)G.kyn.ev.as=E;else G.as=E}}
setInterval(()=>{if(!kilit&&!GR&&!S&&!MNU&&(mod==='yer'||mod==='harita'||mod==='sehir'))asEs()},1500);
/* yolda düşen: can hesabı bdCan'da yapılır, defterden silinmişse ölmüştür. Defteri olmayan eski asker şansa bakar */
function asYol(a){if(G.ord&&a.no!=null)return G.ord.l.some(q=>q.no===a.no)?0:1;return Math.random()<(ust('guc',3)?.22:.45)}
/* kervanla kim gitsin? Dönen: asker listesi, vazgeçince null */
async function asYolSec(){asEs();const o=asG(),H=o.l.filter(r=>!r.yl&&!r.kal).sort((a,b)=>asHp(b)-asHp(a)||b.n-a.n),mx=asMax(),cev=L=>L.map(r=>G.as.find(g=>g.no===r.no)||asGd(r));if(!H.length)return[];
 const T=Object.keys(ASY).filter(t=>H.some(r=>r.t===t)),n={};let k=Math.min(mx,Math.ceil(H.length/2));for(const t of T)n[t]=0;for(const r of H)if(k-->0)n[r.t]++;
 for(;;){const s=T.reduce((a,t)=>a+n[t],0),kal=H.length-s,c=await kart('Kervanla kim gitsin?',`Gidenler dönene kadar savaşamaz. Kervan en çok ${mx} asker alır, köyde ${kal} asker kalıyor.`,[[s?`${s} asker gitsin`:'Askersiz gitsin','','nar'],['Vazgeç','','alt']],T.map(t=>{const v=H.filter(r=>r.t===t).length;return[`<img class="mr" src="${slRes(t,0)}" alt=""><div><b>${SLT[t]}: ${n[t]} gidiyor</b><small>köyde ${v} hazır</small></div>`,n[t]<v&&s<mx?'Bir ekle':n[t]?'Sıfırla':'Yer yok',!n[t]&&s>=mx]}),'ahk9');
  if(c===0)return cev(T.flatMap(t=>H.filter(r=>r.t===t).slice(0,n[t])));if(c<100)return null;const t=T[c-100],v=H.filter(r=>r.t===t).length;if(n[t]<v&&s<mx)n[t]++;else n[t]=0;ses('tik')}}
