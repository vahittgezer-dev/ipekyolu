/* Ticaretin hafızası: gördüğün fiyat, fiyatı oynatan haber, sefer hesabı.
 - G.def[s][m]={a,s,ga,gs}: a sana satılan, s senden alınan fiyat, ga/gs görüldüğü gün
 - G.dh.o içindeki f'li olaylar pazar haberidir (f mal→çarpan), öbürleri krallık olayları
 - G.sf: açık sefer hesabı {s,g,sat:{mal:[yük,gelir,kâr]},ver,yol}; G.sfl: kapanmış son hesaplar */
const gun9=g=>{const d=G.gun-g;return d<=0?'bugün':d===1?'dün':d+' gün önce'},de9=s=>SEH[s].ad+'’'+(EKD[s]||'da'),
 mb9=m=>MAL[m]?.z?MAL[m].h:m,cz9=n=>(n<0?'−':'+')+s8(abs(Math.round(n)));
/* bir malın gördüğün en iyi yeri: k 's' en pahalı alan, 'a' en ucuz satan */
function gor9(m,k,s0){let b=null;for(const s in G.def){const v=G.def[s][m];if(s===s0||!SEH[s]||!v?.[k])continue;if(!b||(k==='s'?v[k]>b.f:v[k]<b.f))b={s,f:v[k],g:v['g'+k]??v.g??1}}return b}
const yt9=m=>{const b=gor9(m,'s',G.sehir);return b?de9(b.s)+' '+b.f+' gördün, '+gun9(b.g)+'.':''},
 yh9=m=>{const b=gor9(m,'s',G.sehir);return b?'<small class="yh9">'+ok9+de9(b.s)+' <b>'+b.f+'</b> gördün, '+gun9(b.g)+'</small>':''},
 ok9='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';
/* heybendekiler o şehirde ne eder: gördüğün fiyat varsa sayı, yoksa oraya uğradıysan istek, o da yoksa soru */
function yk9(s){let kar=0,bil=0;const l=Object.keys(G.mal).map(m=>{const x=G.mal[m],v=MAL[m].z?0:G.def[s]?.[m]?.s;if(v){kar+=(v*taz9(m)*(1-Math.min(x.n,10)*.012)-x.f)*x.n;bil++}return{m,n:x.n,f:v,k:v?v>=x.f*1.1?'i':v<x.f?'k':'':'',h:!G.gor.includes(s)?'?':SEH[s].u[mb9(m)]?'u':SEH[s].i[mb9(m)]?'i':'n'}});return{l,kar,bil}}
const ky9=s=>{const q=yk9(s);return q.bil?'<u class="'+(q.kar<0?'k':'')+'">Yükün '+cz9(q.kar)+'</u>':''};
function es9(s){const q=yk9(s);if(!q.l.length)return szHal9(s);const H={i:['▲','çok ister','i'],u:['▼','kendi üretir','k'],n:['•','alır',''],'?':['?','bilmiyorsun','']};q.l.sort((a,b)=>(b.f||0)*b.n-(a.f||0)*a.n);const g=q.l.slice(0,5);
 return szHal9(s)+'<div class="es9"><h5>Yükün orada</h5><div>'+g.map(o=>{const h=H[o.h]||H.n;return'<span class="'+(o.f?o.k:h[2])+'">'+y8Rs(o.m)+'<b>'+(o.f||h[0])+'</b><small>'+(o.f?gun9(G.def[s][o.m].gs??G.def[s][o.m].g):h[1])+'</small></span>'}).join('')+'</div>'+(q.bil?'<p>'+(q.bil<q.l.length?'Bildiğin fiyatlarla':'Hepsi satılırsa')+' <b class="'+(q.kar<0?'k':'i')+'">'+cz9(q.kar)+' altın</b></p>':'')+'</div>'}
/* ---------- fiyat haberleri ---------- */
const svg9=d=>'<path d="'+d+'"/>';
Object.assign(DHO,{gecik:{ad:'Mal gelmedi',f:{},n:6,i:0,c:'#a8641a',v:svg9('M12 7v5l3 2M12 3.500a8.500 8.500 0 1 0 .01 0z')},yigin:{ad:'Mal yığıldı',f:{},n:6,i:1,c:'#3f7f4a',v:svg9('M4 19h16M6 19v-5h5v5M13 19v-5h5v5M9.500 14V9h5v5')},
 usta:{ad:'Tezgâhlar durdu',f:{},n:6,i:0,c:'#7a4a8a',v:svg9('M5 19L14 10M12 6l6 6 2-2-6-6zM4 5l3 3')},elci:{ad:'Elçi bekleniyor',f:{},n:7,i:1,c:'#1f6f9a',v:svg9('M6 21V4h11l-3 3.500 3 3.500H6')},insaat:{ad:'Han yapılıyor',f:{},n:8,i:1,c:'#8a6a2a',v:svg9('M4 20V10l8-6 8 6v10M9 20v-6h6v6')}});
const LF9={gecik:m=>['beklenen kervan gelmedi, '+m+' kalmadı',m+' kervanı yolu şaşırmış, dükkânlar boş bekliyor'],yigin:m=>['üç kervan aynı gün geldi, '+m+' kapı önlerine yığıldı','herkes aynı fikirdeymiş, '+m+' getirmeyen kalmadı'],usta:m=>['ustalar tezgâhı bıraktı, '+m+' çıkmıyor','ustalarla çıraklar yer değiştirmiş, '+m+' çıkmıyor'],elci:()=>['uzaktan elçi geliyor, beyin evi süsleniyor','elçi bekleniyor, bütün bohçalar açıldı'],insaat:()=>['yeni han yapılıyor, ustalar malzeme arıyor','bir han yükseliyor, malzeme yetmiyor']};
/* "ipek ve halı pahalandı, 6 gün sürer" */
function fy9(f,n){const a=Object.keys(f).filter(m=>f[m]>1),b=Object.keys(f).filter(m=>f[m]<1),y=l=>l.map(m=>kc(MAL[m].ad)).join(' ve '),t=[...(a.length?[y(a)+' pahalandı']:[]),...(b.length?[y(b)+' ucuzladı']:[])].join(', ');return t?t[0].toLocaleUpperCase('tr')+t.slice(1)+', '+n+' gün kadar sürer':''}
function pzr9(){const d=G.dh;if(!d||G.ist.sefer<2||rhVar()||GR)return;if(!d.py)d.py=G.gun+1;if(G.gun<d.py||d.o.filter(q=>q.f).length>=2)return;d.py=G.gun+ri(2,4);
 const l=Object.keys(SEH).filter(s=>s!==G.sehir&&G.dal[s+'kumas']!=null&&!dhOl(s)&&!dhSav(s)&&Math.hypot(SEH[s].x-G.x,SEH[s].z-G.z)<120);if(!l.length)return;const gl=l.filter(s=>G.gor.includes(s)),s=sec(gl.length&&Math.random()<.7?gl:l),q=SEH[s],t=sec(['gecik','gecik','yigin','yigin','usta','elci','insaat']);
 const is=ANAM.filter(m=>q.i[m]),ur=ANAM.filter(m=>q.u[m]),yb=is.filter(m=>G.mal[m]),f={};if(t==='gecik'&&is.length)f[sec(yb.length&&Math.random()<.35?yb:is)]=1.45;else if(t==='yigin'&&is.length)f[sec(is)]=.62;else if(t==='usta'&&ur.length)f[sec(ur)]=1.5;else if(t==='elci')for(const m of['ipek','inci','hali','kagit','baharat'].filter(m=>!q.u[m]).sort(()=>Math.random()-.5).slice(0,2))f[m]=1.35;else if(t==='insaat')for(const m of['bakir','cam','hali'].filter(m=>!q.u[m]).slice(0,2))f[m]=1.4;
 if(!Object.keys(f).length)return;const o=DHO[t],n=o.n+ri(-1,1);d.o.push({t,s,g:G.gun,b:G.gun+n+ri(-1,1),f});haber(q.ad+': '+yeni('lf'+t,LF9[t](kc(MAL[Object.keys(f)[0]].ad)))+'. '+fy9(f,n),'#ffe29a');etkKur()}
{const _g=gunDon;gunDon=function(d){_g(d);pzr9()}}
/* habere yetişmek ya da geç kalmak */
{const _d=dhOlay;dhOlay=function(t,s,k){_d(t,s,k);bil9(s)};
 const _v=varinca;varinca=function(s,...a){const r=_v(s,...a),q=dhOl(s),e=G.hb9?.[s];if(q&&(q.f||Object.keys(DHO[q.t].f).length)&&q.vr!==1){q.vr=1;const f=q.f||DHO[q.t].f;setTimeout(()=>{if(G.sehir===s&&mod==='sehir')haber(DHO[q.t].ad+' sürüyor, yetiştin. '+fy9(f,Math.max(1,q.b-G.gun)),'#9df0ab')},canliS?4600:0)}else if(!q&&e&&e.b<=G.gun&&G.gun-e.b<5&&G.gor.includes(s)){delete G.hb9[s];setTimeout(()=>{if(G.sehir===s&&mod==='sehir')haber('Geç kaldın: '+kc(DHO[e.t]?.ad||'haber')+', '+(G.gun-e.b<1?'bugün':gun9(e.b))+' bitti. Fiyatlar eskiye döndü','#ffce7a')},canliS?4600:0)}return r}}
function bil9(s){const q=dhOl(s);if(q)(G.hb9??={})[s]={t:q.t,b:q.b}}
{const _p=pzr9;pzr9=function(){const n=G.dh?.o.length;_p();const o=G.dh?.o;if(o&&o.length>n)bil9(o.at(-1).s)}}
/* ---------- sefer hesabı ---------- */
const sf9=()=>G.sf??={s:G.sehir||null,g:G.gun,sat:{},ver:0,yol:0};
function sat9(m,n,f,x){const q=sf9().sat[m]??=[0,0,0];q[0]+=n;q[1]+=n*f;q[2]+=n*(f-x)}
function gid9(k,a){if(a>0&&G?.ist){const q=sf9();q[k]=(q[k]||0)+a}}
let SFT=0;const SFO=(()=>{const e=document.createElement('button');e.id='sfo';e.hidden=true;e.setAttribute('aria-label','Hesabı kapat');e.onclick=()=>{SFO.hidden=true};$('etk').after(e);return e})();
function sfKap(s){const q=G.sf;if(!q||!Object.keys(q.sat).length){if(q&&!q.s)q.s=s;return}const l=Object.entries(q.sat).sort((a,b)=>b[1][2]-a[1][2]),gel=l.reduce((a,e)=>a+e[1][1],0),kar=l.reduce((a,e)=>a+e[1][2],0),net=kar-q.ver-q.yol-(q.kir||0),b=l[0];
 (G.sfl??=[]).unshift({s0:q.s,s,g:G.gun,net:Math.round(net),m:b[0]});G.sfl.length=Math.min(G.sfl.length,6);G.sf={s,g:G.gun,sat:{},ver:0,yol:0};if(rhVar()||GR)return;
 const r=(a,v,c='')=>Math.round(v)?'<li class="'+c+'"><span>'+a+'</span><b>'+cz9(v)+'</b></li>':'';SFO.innerHTML='<h4>Sefer hesabı</h4><ul>'+r('Satış',gel)+r('Malın parası',kar-gel)+r('Vergi, yer parası',-q.ver)+r('Erzak, adam, hayvan',-q.yol)+r('Kırılan mal',-(q.kir||0))+'</ul><div class="nt '+(net<0?'k':'')+'"><span>'+(net<0?'Zarar':'Cebine kalan')+'</span><b>'+cz9(net)+'</b></div>'+(b[1][2]>0?'<div class="en">'+y8Rs(b[0])+'<span>En çok <b>'+kc(MAL[b[0]].ad)+'</b> kazandırdı, '+cz9(b[1][2])+'</span></div>':'');
 SFO.hidden=false;SFO.classList.remove('yn');void SFO.offsetWidth;SFO.classList.add('yn');SFT=KAM.Z+11}
{const _h=haritaAc;haritaAc=function(...a){const s=G.sehir,r=_h(...a);if(s)sfKap(s);return r};
 const _u=hud;hud=function(...a){const r=_u(...a);if(!SFO.hidden&&(mod!=='harita'||kilit||!$('panel').hidden||KAM.Z>SFT||H.hedef))SFO.hidden=true;return r};
 const _a=haritaAdim;haritaAdim=function(dt){_a(dt);if(!SFO.hidden&&KAM.Z>SFT)SFO.hidden=true}}
/* ---------- Defter: Fiyatlar ---------- */
PSAY.fiyat=()=>{const o=(G.dh?.o||[]).filter(q=>q.b>G.gun),gs=(b,k)=>b?'<span class="'+k+'"><b>'+b.f+'</b><small>'+SEH[b.s].ad+'<br>'+gun9(b.g)+'</small></span>':'<span class="yok">?</span>',ml=ANAM.map(m=>[m,gor9(m,'a'),gor9(m,'s')]).filter(q=>q[1]||q[2]).sort((a,b)=>(b[1]&&b[2]?b[2].f-b[1].f:-999)-(a[1]&&a[2]?a[2].f-a[1].f:-999));
 return(o.length?'<h3>Haberler</h3>'+o.map(q=>'<div class="hf9">'+dhYap(dhSv(DHO[q.t].v,18),DHO[q.t].c)+'<div><b>'+SEH[q.s].ad+'</b><small>'+DHO[q.t].ad+': '+dhFiy(q.f||DHO[q.t].f)+'</small></div><em>'+Math.max(1,q.b-G.gun)+' gün</em></div>').join(''):'')
 +'<h3>Gördüğün fiyatlar</h3>'+(ml.length?'<div class="gf9"><i></i><h5>En ucuz satan</h5><h5>En pahalı alan</h5>'+ml.map(([m,a,s])=>'<div>'+kutucuk(m)+'<small>'+MAL[m].ad+'</small></div>'+gs(a,'a')+gs(s,'s')).join('')+'</div>':'<p class="mut">Tüccarlarla konuştukça gördüğün fiyatlar buraya yazılır.</p>')
 +(G.sfl?.length?'<h3>Son seferler</h3>'+G.sfl.map(q=>'<div class="hf9">'+y8Rs(q.m)+'<div><b>'+(q.s0&&q.s0!==q.s&&SEH[q.s0]?SEH[q.s0].ad+' → ':'')+SEH[q.s].ad+'</b><small>'+tarih(q.g)+'</small></div><em class="'+(q.net<0?'k':'i')+'">'+cz9(q.net)+'</em></div>').join(''):'')};
