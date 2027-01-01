/* Rakipler ve sözleşmeler.
 Rakip: yedi tüccar şehir şehir mal taşır. t.y9={m,n,s0} yükü; varınca satar (G.dal düşer), ucuz malı toplar (G.dal çıkar).
   G.rk9[s]={k,sm,am,g} o şehre son gelen ve ne yaptığı.
 Sözleşme: G.sz9=[{s,k,ad,m,n,f,av,g,kal,top,uy}] f yük başı fiyat, g teslim günü, kal kalan teslim. G.szT9[s+k]={g,m} teklif */
const rkAl9=(k,s)=>{const L=Object.keys(SEH[s].u).filter(m=>MAL[m]&&!MAL[m].z&&G.dal[s+m]!=null),b=L.filter(m=>TCR[k].mal.includes(m));return sec(b.length?b:L)};
function rkVar9(g){const k=g.tc,s=g.sh,t=G.tc?.[k];if(!t||!SEH[s]||G.dal[s+'kumas']==null)return;const e={k,g:G.gun},y=t.y9;
 if(y&&G.dal[s+y.m]!=null&&!SEH[s].u[y.m]){e.sm=y.m;G.dal[s+y.m]=Math.max(.58,G.dal[s+y.m]*.72);const b=G.bs9?.[s+y.m];if(b!=null&&G.gun-b<5&&t.tan){hatir(k,-4,0);haber(TCR[k].ad+' '+yon(s)+' vardı, '+kc(MAL[y.m].ad)+' işini sen bitirmişsin. Biraz kırıldı','#ffce7a')}t.y9=null}
 if(!t.y9){const m=rkAl9(k,s);if(m){e.am=m;t.y9={m,n:ri(4,8),s0:s};G.dal[s+m]=Math.min(1.45,G.dal[s+m]*1.22);if(G.stk[s]?.[m]>3)G.stk[s][m]=Math.ceil(G.stk[s][m]*.6)}}
 (G.rk9??={})[s]=e;if(G.sehir===s&&mod==='sehir'&&!GR&&!rhVar())haber(TCR[k].ad+' de geldi. '+rkSoz9(e),'#ffe29a')}
const rkSoz9=e=>[e.sm?MAL[e.sm].ad+' ucuzladı':'',e.am?(e.sm?kc(MAL[e.am].ad):MAL[e.am].ad)+' pahalandı':''].filter(Boolean).join(', ');
const rkYuk9=g=>{const y=G.tc[g.tc]?.y9;return y?' Develerinde '+kc(MAL[y.m].ad)+' var'+(g.vs&&g.ro?', '+yon(g.vs)+' gidiyor. Önce sen varırsan malın orada pahalı kalır.':'.'):''};
/* sen satınca o şehirde o malın sırası senindir */
{const _s=sat9;sat9=function(m,n,f,x){_s(m,n,f,x);if(G.sehir&&n>1)(G.bs9??={})[G.sehir+m]=G.gun}}
/* varınca: rakip senden önce uğradıysa söyle, sana dokunan malı öne al */
{const _v=varinca;varinca=function(s,...a){const r=_v(s,...a),e=G.rk9?.[s];if(e&&!e.soy&&G.gun-e.g<=3&&(e.sm||e.am)&&G.ist.sefer>2&&!rhVar()&&!GR){e.soy=1;setTimeout(()=>{if(G.sehir===s&&mod==='sehir')haber(yeni('rk9',[TCR[e.k].ad+' senden önce geldi.',TCR[e.k].ad+' '+gun9(e.g)+' buradaydı.'])+' '+rkSoz9(e),e.sm&&G.mal[e.sm]?'#ff9aa8':'#ffe29a')},canliS?9000:0)}szGel9(s);return r}}
/* ---------- sözleşme ---------- */
const szL9=()=>G.sz9??=[],szB9=(s,k)=>szL9().find(q=>q.s===s&&q.k===k),SZA9=4,szGun9=q=>q.g-G.gun,szSoz9=()=>1+Math.min(.12,(G.szn9||0)*.03);
/* tüccarın aklındaki iş: şehrin istediği, onun tezgâhından bir mal. On günde bir değişir */
function szTek9(s,k){if(G.ist.sefer<5||rhVar()||!SEH[s]||geceMi()||szB9(s,k)||szL9().length>=2||(G.sn?.[s]?.soz??0)<22)return null;const T=(G.szT9??={}),q=T[s+k];if(q&&G.gun-q.g<3)return q.m?q:null;const l=ESKM.concat(ANAM.filter(m=>!ESKM.includes(m))).filter(m=>MAL[m].e===k&&SEH[s].i[m]&&MAL[m].f<=45),m=l.length&&Math.random()<.5?sec(l):0;T[s+k]={g:G.gun,m};return m?T[s+k]:null}
const szDug9=(s,k,T)=>{const q=szB9(s,k);if(q&&szBek9(q)>0)return[['Sözleşme yükünü ver',szBek9(q)+' gün sonra yer açılır','alt',1]];if(q)return[['Sözleşme yükünü ver',(G.mal[q.m]?.n||0)>=q.n?cip('+'+szPar9(q),'i','altin'):yu(q.n,q.m)+' '+kc(MAL[q.m].ad)+' lazım','nar',(G.mal[q.m]?.n||0)<q.n]];const t=szTek9(s,k);return t?[['Sana bir işim var','üç teslimlik '+kc(MAL[t.m].ad)+' işi','nar']]:[]};
/* raf boşalmadan ikinci teslimi almaz */
function szBek9(q){return q.son==null?0:1-(G.gun-q.son)}
/* avans üç teslime bölünüp düşülür */
const szPar9=q=>Math.max(0,Math.round(q.n*q.f*(szGun9(q)<0?.8:1)-q.av/3));
async function szAc9(s,k,T){const q=szB9(s,k);if(q)return szBek9(q)>0?0:szVer9(q);const t=G.szT9?.[s+k];if(!t?.m)return;const m=t.m,ad=kc(MAL[m].ad),f0=MAL[m].f*carpan(s,m)*szSoz9()*1.02,S=[[ri(4,5),1],[ri(8,10),1.06]].filter(([n],i)=>!i||n<=yukM()*1.2).map(([n,c])=>{const f=Math.round(f0*c);return{n,f,av:Math.round(n*f*3*.18)}});
 const c=await kart(T.ad,yeni('sz9',['“Her seferinde pazarlık yormuyor mu? Üç kere '+ad+' getir, fiyatı bugünden konuşalım.”','“Raf boş kalınca müşteri bana bakıyor. Üç teslim '+ad+' getir, parasını sabitleyelim.”']),[...S.map((o,i)=>['Her seferinde '+yu(o.n,m)+', '+yuT(m)+' '+o.f,cips(cip('Peşin '+o.av,'i','altin'),cip(SZA9+' günde bir','n')),i?'alt':'nar']),['Söz vermeyeyim','','alt']],[[ '<div class="sz9">'+y8Rs(m)+'<p>Fiyat sabit, pazarlık yok. Geciken teslim ucuza gider, gelmeyen teslim adını lekeler.</p></div>']]);
 if(c>=S.length)return;const o=S[c];G.szT9[s+k].m=0;szL9().push({s,k,ad:T.ad,m,...o,g:G.gun+SZA9,kal:3,top:0});kazan(o.av);paraUc();ses('zafer');jest('el');haber('Söz verdin: '+tarih(G.gun+SZA9)+' gününe kadar '+de9(s)+' '+o.n+' yük '+ad,'#9df0ab');kaydet()}
const szEk9=n=>({4:'er',5:'er',8:'er',9:'ar',10:'ar'}[n]||'er');
async function szVer9(q){const x=G.mal[q.m],p=szPar9(q),g=szGun9(q)<0;if(!x||x.n<q.n)return;await vrMal(q.m);const tz=taz9(q.m);sat9(q.m,q.n,Math.round(q.f*(g?.8:1)),x.f);G.ist.kar+=Math.round((q.f*(g?.8:1)-x.f)*q.n);x.n-=q.n;if(x.n<=0)delete G.mal[q.m];kazan(p);paraUc();q.kal--;q.top++;q.son=G.gun;q.uy=0;ses('zafer');san('soz',g?1:4);xpKat(30);
 if(q.kal<=0){G.sz9=szL9().filter(o=>o!==q);G.szn9=(G.szn9||0)+1;san('soz',5);san('nam',3);await kart(q.ad,'“Üç dedin, üç getirdin. Sözün senetten sağlammış.”',[['Yine çalışırız']],[['<div class="sz9">'+y8Rs(q.m)+'<p>Sözleşme bitti. Bir dahaki sözleşmede sana <b>daha iyi fiyat</b> verirler.</p></div>']])}else{q.g=Math.max(q.g,G.gun)+SZA9;await kart(q.ad,g?'“Geç geldi ama geldi. Biraz kıstım, darılma.”':'“Dediğin gibi getirdin. Raf da sana teşekkür ediyor.”',[['Görüşürüz']],[['<div class="sz9">'+y8Rs(q.m)+'<p><b>'+q.kal+' teslim kaldı.</b> Sıradaki '+tarih(q.g)+'.</p></div>']])}void tz;kaydet();hud()}
/* gün geçince: üç gün kala haber, gününde uyarı, üç gün gecikince söz bozulur */
{const _g=gunDon;gunDon=function(d){_g(d);for(const q of szL9().slice()){const k=szGun9(q),i=yu(q.n,q.m)+' '+kc(MAL[q.m].ad);if(k===1&&!(q.uy>0)){q.uy=1;haber(q.ad+' '+de9(q.s)+' '+i+' bekliyor, yarın son gün','#ffe29a')}else if(k===-1){q.uy=2;haber(q.ad+': '+i+' gecikti. Yarına kadar bekler, parasını kısar','#ffce7a')}else if(k<-1){G.sz9=szL9().filter(o=>o!==q);const b=Math.min(G.altin,Math.round(q.av*q.kal/3));if(b)kazan(-b);if(G.sn?.[q.s])sanYaz(q.s,'soz',-14,0);san('soz',-6);const tn=TM(q.s,q.k);if(tn)tn.kus=G.gun;ses('kotu');haber('Sözünü tutmadın. '+q.ad+' küstü'+(b?', peşin verdiği '+b+' altını geri aldı':''),'#ff9aa8')}}}}
function szGel9(s){for(const q of szL9())if(q.s===s&&(G.mal[q.m]?.n||0)>=q.n)setTimeout(()=>{if(G.sehir===s&&mod==='sehir')pop(q.ad+' yükünü bekliyor','#9df0ab','hbr')},canliS?6500:0)}
const szKl9=q=>{const g=szGun9(q);return g<0?'gecikti':g===0?'son gün':g+' gün'};
const szHal9=s=>szL9().filter(q=>q.s===s).map(q=>'<div class="sz9 h">'+y8Rs(q.m)+'<p>'+q.ad+' <b>'+yu(q.n,q.m)+' '+kc(MAL[q.m].ad)+'</b> bekliyor, '+szKl9(q)+'</p></div>').join('');
const szPan9=()=>szL9().length?'<h3>Verdiğin sözler</h3>'+szL9().map(q=>'<div class="hf9">'+y8Rs(q.m)+'<div><b>'+yu(q.n,q.m)+' '+kc(MAL[q.m].ad)+', '+SEH[q.s].ad+'</b><small>'+q.ad+', sende '+(G.mal[q.m]?.n||0)+' var. '+q.kal+' teslim kaldı</small></div><em class="'+(szGun9(q)<4?'k':'')+'">'+szKl9(q)+'</em></div>').join(''):'';
