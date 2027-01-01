/* Köyün çocukları (3015D, kullanıcının kararı): her ailede en çok 2 çocuk. Gerçek saatle büyür, büyüyünce yolunu KENDİ seçer: köyde işe girer, asker olur, kervancı olur ya da kendi yoluna gider.
   G.kyn.ck={no,s:son doğum anı,l:[{no,i:ailesi (KYA sırası),ad,kad,d:doğum,b:büyüyeceği an}],kv:kervancı olan sayısı,gn:[{ad,t:para yollayacağı an,p}]}. Aile kaydında a.ckb=1: çocukları yazıldı.
   Çocuk p.nuf'a girmez, boşta sayılmaz, yetişkinin yarısı kadar ekmek yer (ckYe); köyde kalıp işe girince p.nuf bir artar. Köy artık yalnız ailelerle ve büyüyen çocuklarla kalabalıklaşır (koymantik.js). */
const CKGN=864e5,CKBY=3*CKGN,/* büyüme */CKDG=CKGN,/* iki doğum arası, ebe varsa yarısı */CKKV=5,
 ckG=()=>G.kyn.ck??={no:1,s:kynAn(),l:[],kv:0,gn:[]},ckA=i=>ckG().l.filter(c=>c.i===i),
 ckYas=c=>kl((kynAn()-c.d)/(c.b-c.d)),ckKal=c=>isYz((c.b-kynAn())/6e4),
 ckYeni=(i,d,b)=>{const C=ckG(),v=new Set(C.l.map(c=>c.ad)),kad=Math.random()<.5?1:0,L=(kad?HKAK:HKAE).filter(a=>!v.has(a)),c={no:C.no++,i,ad:sec(L.length?L:kad?HKAK:HKAE),kad,d,b};C.l.push(c);return c},
 /* çocukların yediği, dakikada */ckYe=p=>G?.kyn&&!SHD&&p===kynP()?(G.kyn.ck?.l.length||0)*.015:0,
 ckBosYer=p=>Object.keys(KKI).filter(t=>(kkIs(p)[t]||0)<kkEnc(p,t));
/* büyüyen çocuk ne olur. Köyde iş varsa çoğu işe girer. Asker görünümü yalnız erkek olduğu için kızlar asker olmaz */
function ckYol(c){const p=kynP(),C=ckG(),is=ckBosYer(p).length>0,as=!c.kad&&(asVar('talim8')||asVar('kisla8'))&&G.ord&&G.ord.l.length+asTaL().reduce((a,q)=>a+q.n,0)<asLim(),L=[['is',is?50:kkBos(p)<3?6:0],['asker',as?25:0],['kervan',C.kv<CKKV?15:0],['git',12]];let r=Math.random()*L.reduce((a,q)=>a+q[1],0);for(const[k,w]of L){if((r-=w)<0)return k}return'git'}
function ckIsBul(p){/* inşaat yokken yapı ustası yerine odun, taş gibi iş seçilir (3101V).*//* ekmek azsa önce ekmek işi, sonra hiç çalışanı olmayan iş, sonra en çok yeri olan */let L=ckBosYer(p);if(!L.length)return null;if(L.length>1&&!khSaha(p).length)L=L.filter(t=>t!=='yapi');/* yeri dolan oduna, taşa adam yollanmaz */{const q=L.filter(t=>!((t==='odun'||t==='tas')&&ham()[t]>=390));if(q.length)L=q}const s9=srBos(p);if(s9&&!kkIs(p)[s9]&&L.includes(s9))return s9;const b=srAcik(p)&&srBos(p);if(b&&L.includes(b))return b;const o=kkIs(p);return L.sort((a,b)=>(o[a]?1:0)-(o[b]?1:0)||(kkEnc(p,b)-o[b])-(kkEnc(p,a)-o[a]))[0]}
function ckBuyu(c){const p=kynP(),C=ckG(),A=KYA[c.i].ad;C.l=C.l.filter(q=>q!==c);const k=ckYol(c);
 if(k==='is'){p.nuf++;const t=ckIsBul(p);if(t)kkOto(p,t,1);return`${c.ad} büyüdü, ${t?`artık çalışıyor: ${KKI[t].toLocaleLowerCase('tr')}`:'iş bekliyor'}`}
 if(k==='asker'){const o=asG(),n=o.l.length,t=['yaya','miz','okcu'][Math.random()*3|0];asKat(t,1);const q=o.l[n];if(q&&!o.l.some(x=>x!==q&&x.ad===c.ad))q.ad=c.ad;return`${q?.ad||c.ad} büyüdü, asker oldu. ${A} gurur duyuyor`}
 if(k==='kervan'){C.kv++;return`${c.ad} büyüdü, kervancı oldu. Kervanın artık daha hızlı`}
 C.gn.push({ad:c.ad,t:kynAn()+rr(1,3)*CKGN,p:ri(6,15)*10});return`${c.ad} büyüdü, kendi yoluna gitti. ${A} arkasından su döktü`}
{const _h=kkHes;kkHes=function(p){const r=_h(p);r.ye+=ckYe(p);return r}}
function ckTik(){if(!G?.kyn||SHD||MNU||GR||S||kilit||window.KYT||KYNB||G.i10&&G.i10<9)return;const K=G.kyn,p=kynP(),an=kynAn(),C=ckG(),H=[];if(!p||!K.al.length)return;const n0=C.l.length;let yz=0;
 C.l=C.l.filter(c=>K.al.some(a=>a.i===c.i));/* saat geri alınmışsa */if(C.s>an)C.s=an;for(const c of C.l)if(c.d>an){const u=c.b-c.d;c.d=an;c.b=an+u}
 /* yeni yerleşen aile çocuklarıyla gelir; kimi yakında büyür, kimi daha küçük */
 for(const a of K.al)if(!a.ckb){a.ckb=1;yz=1;const n=Math.min(2,Math.max(0,KYA[a.i].n-2));for(let j=0;j<n;j++){const u=rr(.05,.8);ckYeni(a.i,an-u*CKBY,an+(1-u)*CKBY+j*CKGN*.5)}}
 /* büyüyenler */for(const c of C.l.filter(c=>c.b<=an).slice(0,12)){H.push(ckBuyu(c));yz=1}
 /* doğum: günde bir (ebe varsa iki), köy mutlu ve ekmek varken, çocuğu ikiden az bir ailede. Uzun aradan sonra en çok 3 */
 const ar=CKDG*(kynOz('bb')?.5:1);let k=Math.min(3,Math.floor((an-C.s)/ar));if(k>0){C.s=an-C.s>3*ar?an:C.s+k*ar;while(k-->0&&p.huz>=45&&p.erzak>3){const L=K.al.filter(a=>ckA(a.i).length<2);if(!L.length)break;const a=sec(L),c=ckYeni(a.i,an,an+CKBY);H.push(`${KYA[a.i].ad} evinde bebek doğdu, adı ${c.ad}`)}yz=1}
 for(const g of C.gn.filter(g=>g.t<=an)){C.gn=C.gn.filter(q=>q!==g);kazan(g.p);G.ist.kar=(G.ist.kar||0)+g.p;H.push(`${g.ad} uzaktan köyüne ${g.p} altın yolladı`);yz=1}
 if(H.length){if(H.length<3)for(const t of H)haber(t,'#9df0ab');else{for(const t of H){G.hbr.unshift([G.gun,t])}G.hbr.length=Math.min(G.hbr.length,16);if(!rhVar())pop(`${H.slice(0,3).join('. ')}${H.length>3?`. ${H.length-3} haber daha var`:''}.`,'#9df0ab','hbr',{bas:'Köyün çocukları'})}ses('altin')}
 if(yz||n0!==C.l.length){KHSN='';hud();kaydet()}}
setInterval(ckTik,3000);
/* ---------- köyde görünen çocuklar: en çok 5, yaşına göre boyu uzar ---------- */
{const _k=khKur;khKur=function(){const es=new Map(KHA.filter(g=>g.ck).map(g=>[g.id,g]));_k();const K=G.kyn;[...ckG().l].sort((a,b)=>a.b-b.b).slice(0,5).forEach((c,j)=>{const a=K.al.find(a=>a.i===c.i);if(!a)return;const ex=a.x+cos(a.r)*(1.2+j%2*.5),ez=a.z-sin(a.r)*(1.2+j%2*.5),g=es.get('c'+c.no)||{id:'c'+c.no,x:ex,z:ez,r:h(c.no)*6,f:j,w:0,hl:'dur',bt:KAM.Z+1+j,no:60+j};Object.assign(g,{ck:c,cc:1,is:null,ev:[ex,ez,a.r],gr:c.no*3+7,o:{k:[0x4f7a45,0xb5852e,0x2f5d8c,0x9a3a4a,0x6b4a8a][c.no%5],kad:!!c.kad,s:.6+.36*ckYas(c)}});KHA.push(g)})}}
{const _h=ksfHalk;ksfHalk=function(g){return g.ck?{ad:g.ck.ad,cc:1}:_h(g)}}
const ckSay=c=>ksfS('Ailesi',`${KYA[c.i].ad} evinin çocuğu.`)+ksfS('Büyümesi',`${ckKal(c)} sonra büyür. O zaman yolunu kendi seçer.`),
 ckEv=(a)=>{const L=ckA(a.i);return ksfS('Çocukları',L.length?L.map(c=>`<b>${c.ad}</b> ${ckKal(c)} sonra büyür`).join('. ')+'.':'Şu an küçük çocuğu yok.')};
