/* Eşyanın faydası ve bütün artılar, eksiler: sayılar oyunun kullandığı formüllerden okunur, elle yazılmaz. En son yüklenenlerden */
Object.assign(IK,{denge:'<path d="M12 4v16M8 20h8M4 7h16M4 7l-2.500 6a3 3 0 0 0 5 0zM20 7l-2.500 6a3 3 0 0 0 5 0z"/>'});
/* bir eşya ne yapar: [yazı, değer, birim, çokluğu iyi mi] */
/* küçük artılar: basamağa göre yüzde. Başlık saygı, at hız, örtü dinçlik verir */
const KUCUK={bas:{ad:'Şöhretin çabuk büyür',v:[0,3,6,10,15]},at:{ad:'Kervan hızı',v:[0,1,2,4,6]},ortu:{ad:'Hayvanlar az yorulur',v:[0,4,8,12,18]}},kucuk=k=>KUCUK[k].v[LVG[k]?.[G?.gy?.[k]??0]||0]||0;
{const _s=san;san=(t,v,...r)=>_s(t,v>0&&(t==='nam'||t==='soz')?v*(1+kucuk('bas')/100):v,...r)}
{const _h=hizH;hizH=()=>_h()*(1+kucuk('at')/100)}
{const _g=gunGec;gunGec=function(d){const k=kucuk('ortu')/100,y=!d&&k?G.hay.map(h=>[h,h.yor]):[];const r=_g.apply(this,arguments);for(const[h,o]of y)if(h.yor>o)h.yor=o+(h.yor-o)*(1-k);return r}}
const giyLv=(k,i)=>LVG[k]?.[i]||0;
function giyEt(k,i){i=+i;const lv=giyLv(k,i);
 if(k==='kilic'){const h=i===KNDI&&G.gy.el?kpHuy(G.gy.el):null,v=Math.round((30+lv*18)*(h?.72+h.kes/220:1));return[['Vuruşun',v,''],...(lv?[['Askerlerin gücü',lv*5,'%']]:[]),...(lv>1?[['Kaçan eşkıya',lv*5,'%']]:[])]}
 if(k==='kaftan'){const v=[0,5,15,30,50][lv];return v?[['Kapı vergisinde indirim',v,'%']]:[]}const q=KUCUK[k];return q&&q.v[lv]?[[q.ad,q.v[lv],'%']]:[]}
/* dükkân rafında tek satır */
const giyEtK=(k,i)=>{const q=giyEt(k,i)[0];return q?`<br><span class="ek9">▲ ${q[0]} ${q[2]}${q[1]}</span>`:''};
const giyYz=k=>k==='sirt'?kulNe('taslevha')+'.':k==='bel'?(G.gy.cl?.sk?.kp==='sise'?kulNe('camsise')+'.':'Süs. Gece ışık verir.'):k==='kaftan'?'Kapı vergisine etkisi yok, sadece giyim.':'Sade, artısı yok. İyisi artı verir.';
function giyEtH(k,i){const l=giyEt(k,i);if(!l.length)return`<p>${giyYz(k)}</p>`;const s=G.gy[k],o=Object.fromEntries(giyEt(k,s).map(q=>[q[0],q[1]])),y=+i===s,ek=y?[]:giyEt(k,s).filter(q=>!l.some(p=>p[0]===q[0])).map(q=>[q[0],0,q[2]]);
 return`<div class="et9">${[...l,...ek].map(([a,v,b])=>{const f=v-(o[a]||0);return`<span>${a}<b>${b==='%'?'%':''}${v}</b>${!y&&f?`<em class="${f>0?'i':'k'}">${f>0?'▲':'▼'} ${abs(f)}</em>`:''}</span>`}).join('')}</div>`}
{const _y=CIC.giysi;CIC.giysi=function(){const r=_y(),d=r[2];r[2]=q=>{const h=d(q);if(q.startsWith('kes-'))return h;const[k,i]=q.split('-');return h.replace('</p>','</p>'+giyEtH(k,i))};return r}}
{const _g=giyDet;giyDet=k=>_g(k)+(k==='kilic'?'':giyEtH(k,G.gy[k]))}
/* ---------- hepsi bir arada ---------- */
function etkiler(){const A=[],E=[],p=G.p,yz=v=>'%'+Math.round(v),a=(t,s,ne)=>A.push([t,s,ne]),e=(t,s,ne)=>E.push([t,s,ne]);
 /* pazarlık */if(p.tic){a('Pazarlık payın','+'+yz(p.tic*2),'Tecrüben')}
 /* savaş */const L=kl8();if(p.guc)a('Askerlerin gücü','+'+yz(p.guc*10),'Tecrüben');if(L){a('Askerlerin vuruşu','+'+yz(L*5),'Kılıç');if(L>1)a('Kaçan eşkıya',yz(L*5),'Kılıç')}if(p.guc)a('Canın','+'+p.guc*14,'Tecrüben');const ku=kes('dokumakusak');if(ku)a('Canın','+'+Math.round(14*ku),'Kuşak');
 /* yol */const at=kl(G.hay.reduce((q,x)=>q+(HAYV[x.t].hz||0),0),-.2,.34),yo=hlYor()*.3,as=Math.min(20,G.as.length*.8);
 if(p.yol)a('Hızın','+'+yz(p.yol*5),'Tecrüben');if(at>=.005)a('Hızın','+'+yz(at*100),'Hayvanların');const k1=kucuk('at'),k2=kucuk('bas'),k3=kucuk('ortu');if(k1)a('Hızın','+'+yz(k1),'Bindiğin at');if(k2)a('Şöhret kazancı','+'+yz(k2),'Başlık');if(k3)a('Yol yorgunluğu','−'+yz(k3),'Deve örtüsü');if(at<=-.005)e('Hızın','−'+yz(-at*100),'Hayvanların');if(G.bf?.hiz>olG())a('Hızın','+%14','İçilen çay');
 if(yukN()>yukM())e('Hızın','−%45','Fazla yük');if(G.erzak<=0)e('Hızın','−%25','Erzak yok');if(yo>=1)e('Hızın','−'+yz(yo),'Yorgun hayvanlar');if(as>=1.5)e('Hızın','−'+yz(as),G.as.length+' asker');
 /* gider */if(p.yol>=3)a('Erzak gideri','−%20','Tecrüben');const su=kes('camsurahi');if(su)a('Erzak gideri','−'+yz(15*su),'Sürahi');if(p.lid)a('Asker yeri','+'+p.lid*2,'Tecrüben');if(p.lid>=3)a('Asker maaşı','−%25','Tecrüben');const hb=Math.round(4*kes('dokumaheybe'));if(hb)a('Yük yeri','+'+hb,'Heybe');
 const kf=[0,5,15,30,50][gyL('kaftan')];if(kf)a('Kapı vergisi','−'+yz(kf),'Kaftan');if(G.sehir&&(G.sn?.[G.sehir]?.soz||0)>45)a('Kapı vergisi','−%15','Bu şehirdeki sözün');const ko=kpOran(G.sehir,yukN());if(ko>=.005)e('Kapı vergisi',yz(ko*100),yukN()+' yük');
 /* şöhret, kamp */const lv=kes('taslevha'),hk=kes('tasheykel'),sr=kes('dokumasarik'),kd=kes('camkandil');if(lv)a('Şöhret kazancı','+'+yz(15*lv),'Sırtındaki taş');if(hk)a('Nam kazancı','+'+yz(25*hk),'Heykel');if(sr)a('Yol yorgunluğu','−'+yz(35*sr),'Sarık');if(kd)a('Kampta dinlenme','+'+Math.round(25*kd),'Kandil');
 return[A,E]}
function etkiKis(){const[A,E]=etkiler(),l=(h,L,c,bos)=>`<div class="et8 ${c}"><h4>${h}</h4>${L.length?`<div>${L.map(([t,s,n])=>`<span><i>${t}<small>${n}</small></i><b>${s}</b></span>`).join('')}</div>`:`<p>${bos}</p>`}</div>`;
 return`<div class="et7">${l('Artıların',A,'i','Henüz yok. İyi kılıç ve kaftan al.')}${l('Eksilerin',E,'k','Yok, her şey yolunda.')}</div>`}
/* geniş ekranda altta hep durur, dar ekranda "Etkiler" düğmesiyle açılır */
{const _k=pKisi;pKisi=function(){const h=_k(),b=`<button data-a="kr:etki" class="yv us etd" role="tab" aria-selected="${KRS==='etki'}">${ik('denge',24)}<span>Etkiler</span></button>`;return h.replace(/<\/div>(\s*<div class="kr-sag">)/,b+'</div>$1')+`<section class="kr-etk">${etkiKis()}</section>`}}
{const _u=ustDet;ustDet=k=>k==='etki'?etkiKis():_u(k)}
/* emniyet: bir sahne kamerayı bozarsa ekran beyaz kalmasın, son sağlam yere dön */
{const _k=kamera,ok=a=>a.every(Number.isFinite);let E=null,T=null;kamera=function(dt){_k(dt);if(ok(KAM.E)&&ok(KAM.T)){E=KAM.E.slice();T=KAM.T.slice()}else if(E){console.error('kamera bozuldu');KAM.E=E.slice();KAM.T=T.slice();KAM.zip=1}}}
