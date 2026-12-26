/* Yaşayan krallıklar: şehrin beyi, uzak şehirlerin hâli, kuşatma, haritada görünmesi.
   G.dh = {b:{s:{ad,h,g}}, o:[{t,s,g,b,k2}], k:kuşatma, y:sonraki olay günü, q:[ara sahneler], d:[k1,k2,gün] dostluk, al:{s:gün} yeni alınan}
   kuşatma k = {s,a,d,g,y, su, sb, b, et:{}}   y 1 ordu yolda, 2 kapı kapalı. su surun, sb ordunun sabrı (100'den iner) */
const dhG=()=>{const d=G.dh??={b:{},o:[],k:null,y:0,q:[],d:null,al:{}};d.b??={};return d};
const kapali=s=>{const k=G?.dh?.k;return!!k&&k.y===2&&k.s===s};
/* ---------- beyler: h huy, g görünüş ---------- */
const DHH={inat:['İnatçı',22,0],cesur:['Cesur',8,14],urkek:['Ürkek',-18,-6],comert:['Cömert',6,0],cimri:['Cimri',-6,4]};
const DHB={halep:['Vali Muhsin','inat',{b:'s',bk:0xf4f0e4,k:0x2f6f9a,sak:0xd8d4cc,uzs:.06}],bagdat:['Hurma Beyi Zahide','comert',{kad:1,b:'s',bk:0xd9a53c,k:0x8a2f3a}],marti:['Kaptan Şaban Bey','cesur',{b:'t',bk:0x24506e,k:0xf0ece0,sak:0x5a3820}],peribaca:['Kovuk Beyi Mıstık','urkek',{b:'t',bk:0xb06a3a,k:0x9a6a4a,sak:0x2e2018}],
 tebriz:['Çinili Bedri Bey','comert',{b:'s',bk:0x2f8fa8,k:0xd9952b,sak:0x8a8078}],karyagdi:['Kürklü Hayriye Bey','inat',{kad:1,b:'t',bk:0xf0f0f4,k:0x6a4a3a}],kirkdirek:['Oduncu Bey Selami','cesur',{b:'t',bk:0x3f6a48,k:0x7a4a24,sak:0x7a3a1a,uzs:.05}],aydustu:['Uykusuz Lütfi Bey','cimri',{b:'s',bk:0x2a3050,k:0xc8c0e0,sak:0x3a3440}],
 isfahan:['Fısıltı Beyi Cemile','cimri',{kad:1,b:'s',bk:0x4a2560,k:0xd9a53c}],filkuyu:['Filci Rasim Bey','cesur',{b:'s',bk:0xe0507a,k:0xe88a3a,sak:0x1c1410}],kumsaati:['Saatçi Bey Nuri','inat',{b:'t',bk:0xd9a24a,k:0x5a7a80,sak:0xc8c0b0}],yediyel:['Rüzgârlı Safiye Bey','urkek',{kad:1,b:'s',bk:0xbfe0e4,k:0x3f7f8a}],
 semerkant:['Sıra Beyi Galip','comert',{b:'s',bk:0x2c8a62,k:0xf0ece0,sak:0x5a3820}],kasgar:['Çaydan Bey Osman','cimri',{b:'t',bk:0xb8143a,k:0x2c6a50,sak:0x2e2018}],binfener:['Fenerci Leyla Bey','comert',{kad:1,b:'s',bk:0xe03a2a,k:0xf0b83c}],suustu:['Sandalcı Bey Yunus','urkek',{b:'t',bk:0x2f7fb0,k:0xe8dcc0,sak:0x8a8078}]};
const DHY=['Alaybozan Kadri Bey','Demirbilek Sevda Bey','Topal Şükrü Bey','Gümüşlü Nermin Bey','Üç Kılıç Hamdi Bey','Tatar Emine Bey','Sessiz İhsan Bey','Al Kaftanlı Zerrin Bey','Kel Doğan Bey','Ay Yüzlü Bedia Bey','Kaynana Recep Bey','Sarı Saçlı Firuze Bey'];
const bey=s=>{const y=dhG().b[s];if(y)return{ad:DHY[y.i],h:y.h,g:{kad:y.i%2,b:y.i%3?'s':'t',bk:[0xb8143a,0xf0ece0,0x2c6a50,0xd9a53c][y.i%4],k:koyu(KR[G.ulke[s]].c,.9),sak:[0x2e2018,0x8a8078,0x5a3820][y.i%3]},r:'y'+y.i+G.ulke[s]};const q=DHB[s]||['Bey','inat',{b:'s'}];return{ad:q[0],h:q[1],g:q[2],r:'b'+s}};
function yeniBey(s){const d=dhG(),k=Object.values(d.b).map(q=>q.i),l=DHY.map((_,i)=>i).filter(i=>!k.includes(i));d.b[s]={i:sec(l.length?l:[0]),h:sec(Object.keys(DHH))}}
/* ---------- armalar ---------- */
const ARM={tuz:'<path d="M12 5l4.500 4.500L12 18.500 7.500 9.500z"/><path d="M7.500 9.500h9" stroke="#0004" stroke-width="1"/>',can:'<path d="M12 5.200c-3 0-4.300 2.300-4.300 5.300 0 2.700-.9 3.700-1.900 4.700h12.400c-1-1-1.900-2-1.900-4.700 0-3-1.300-5.300-4.300-5.300z"/><circle cx="12" cy="17" r="1.500"/>',
 sus:'<path d="M15.800 15.600A6 6 0 1 1 13 5.400a5 5 0 1 0 2.800 10.200z"/><circle cx="15.500" cy="8.500" r="1.200"/>',dokuz:[7.6,12,16.4].flatMap(x=>[7,11,15].map(y=>`<circle cx="${x}" cy="${y}" r="1.500"/>`)).join(''),ben:'<path d="M12 5.500l1.900 4 4.300.6-3.100 3 .8 4.300L12 15.300l-3.900 2.100.8-4.300-3.100-3 4.300-.6z"/>'};
const arma=(k,b=26)=>KR[k]?`<svg class="arm" viewBox="0 0 24 24" width="${b}" height="${b}" aria-hidden="true"><path d="M3 2.500h18v9c0 5.500-4 8.500-9 10.500-5-2-9-5-9-10.500z" fill="${renkH(KR[k].c)}" stroke="#fff6dc" stroke-width="1.500"/><g fill="#fff6dc">${ARM[k]||ARM.ben}</g></svg>`:'';
/* ---------- uzakta olanlar: f fiyat, iyi mi, c harita rengi ---------- */
const DHO={dugun:{ad:'Düğün',f:{ipek:1.35,meyve:1.3},n:5,i:1,c:'#e0507a',h:'beyin evinde düğün var, yedi davul birden çalıyor',v:'<path d="M9 14a4.500 4.500 0 1 1 3-7.900A4.500 4.500 0 1 1 15 14"/><path d="M12 6.100a4.500 4.500 0 0 1 0 6.800"/>'},
 bolluk:{ad:'Bolluk',f:{meyve:.68,cay:.85},n:6,i:1,c:'#4f9a3a',h:'ambar taştı, fazlası kapının önüne yığıldı',v:'<path d="M12 20V7M12 11c-3 0-4-2-4-4 3 0 4 2 4 4zM12 11c3 0 4-2 4-4-3 0-4 2-4 4zM12 16c-3 0-4-2-4-4 3 0 4 2 4 4zM12 16c3 0 4-2 4-4-3 0-4 2-4 4z"/>'},
 yangin:{ad:'Yangın',f:{kumas:1.4,hali:1.35},n:5,i:0,c:'#e0641a',h:'kumaşçılar sokağı yandı',v:'<path d="M12 3c1 4 5 5.500 5 10.500a5 5 0 0 1-10 0c0-2 1-3 2-4 .3 1.500 1 2 1.500 2C11 8.500 10.500 6 12 3z"/>'},
 salgin:{ad:'Salgın',f:{sabun:1.55,baharat:1.3},n:6,i:0,c:'#8a9a20',h:'bir öksürük kapı kapı dolaşıyor',v:'<path d="M12 4c3 4 5 6.500 5 9.500a5 5 0 0 1-10 0C7 10.500 9 8 12 4z"/><path d="M12 10.500v5M9.500 13h5"/>'},
 isyan:{ad:'İsyan',f:{bakir:1.3,meyve:1.25},n:4,i:0,c:'#b8143a',h:'halk beyin kapısına dayandı',v:'<path d="M8 20v-6l-1-3 2-1V7h1.700v3-4.500h1.800V10 6h1.700v4.500V8H16v6l-1 2v4z"/>'}};
const DHI={kus:'<path d="M5 5l9 9M19 5l-9 9M6.500 15.500l3 3M17.500 15.500l-3 3M5 20l2.500-2.500M19 20l-2.500-2.500"/>',kil:'<path d="M7 11V8a5 5 0 0 1 10 0v3M5.500 11h13v9h-13z"/>',ordu:'<path d="M6 21V3M6 4h11l-3 3.500L17 11H6"/>',ac:'<path d="M5 12h14c0 4-3 7-7 7s-7-3-7-7zM9 4l6 5M15 4L9 9"/>'};
const dhSv=(v,b=16)=>`<svg viewBox="0 0 24 24" width="${b}" height="${b}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${v}</svg>`;
const dhOl=s=>(G?.dh?.o||[]).find(q=>q.s===s&&q.b>G.gun);
/* çarşı fiyatına etkisi: gunF içinden sorulur */
const dhF=(s,m)=>{const q=dhOl(s);return q&&(q.f||DHO[q.t].f)[m]||1};
const dhSv2=(a,b)=>G.savas&&[G.savas.a,G.savas.b].includes(a)&&[G.savas.a,G.savas.b].includes(b);
const dhDus=k=>G.savas?G.savas.a===k?G.savas.b:G.savas.b===k?G.savas.a:null:null;
/* ---------- gün: uzakta bir şey olur ---------- */
const dhSeh=k=>Object.keys(SEH).filter(s=>G.ulke[s]===k),dhBen=()=>Object.keys(KR).filter(k=>k!=='ben'&&dhSeh(k).length);
const dhIlk=()=>G.ist.sefer<4||typeof rhVar==='function'&&rhVar()||!!GR;
function dhOlay(t,s,k2){const d=dhG(),o=DHO[t];d.o.push({t,s,g:G.gun,b:G.gun+o.n,k2});const S=se(s);if(t==='yangin')S.r=Math.max(6,S.r-6);if(t==='salgin')S.n*=.98;if(t==='bolluk'){S.y+=yer(S)*5;S.r=Math.min(96,S.r+4)}if(t==='dugun')S.r=Math.min(96,S.r+4);
 haber(`${k2?`${SEH[s].ad}: ${KR[G.ulke[s]].ad} ile ${KR[k2].ad} akraba oluyor`:`${SEH[s].ad}: ${o.h}`}. ${fy9(o.f,o.n)}`,o.i?'#9df0ab':'#ffce7a');etkKur()}
function dhGun(){const d=dhG();if(d.d&&d.d[2]<G.gun)d.d=null;
 for(const q of d.o)if(q.b<=G.gun&&q.t==='isyan'&&!q.bt){q.bt=1;const s=q.s,e=d.al[s]?.k;if(G.sehir!==s&&e&&KR[e]&&e!==G.ulke[s]&&dhSeh(G.ulke[s]).length>2&&!dhSav(s)){dhAl(s,e,'isyan')}else{yeniBey(s);se(s).r=Math.min(96,se(s).r+8);haber(`${SEH[s].ad}: isyan bitti, yeni bey ${bey(s).ad}`)}}
 d.o=d.o.filter(q=>q.b>G.gun);if(dhIlk())return;if(!d.y)d.y=G.gun+1;if(G.gun<d.y||d.o.filter(q=>!q.f).length>=3)return;d.y=G.gun+ri(2,4);
 const bos=Object.keys(SEH).filter(s=>s!==G.sehir&&!dhOl(s)&&d.k?.s!==s);if(!bos.length)return;const r=Math.random();
 /* isyan: ezilen ya da yeni el değiştiren şehirde. cömert beyin şehri ayaklanmaz */
 const is=bos.filter(s=>bey(s).h!=='comert'&&(se(s).r<34||d.al[s]&&G.gun-d.al[s].g>6&&G.gun-d.al[s].g<45));if(is.length&&r<.24&&G.gun-(d.is||0)>12){d.is=G.gun;return dhOlay('isyan',sec(is))}
 if(r<.5){const s=sec(bos),k=G.ulke[s],l=dhBen().filter(x=>x!==k);let k2=null;if(l.length&&!d.d&&Math.random()<.5){k2=dhDus(k)&&Math.random()<.4?dhDus(k):sec(l);d.d=[k,k2,G.gun+25]}dhOlay('dugun',s,k2);if(k2&&dhSv2(k,k2))dhBaris(`${KR[k].ad} ile ${KR[k2].ad} düğünde barıştı`);return}
 dhOlay(sec(['yangin','salgin','bolluk','bolluk']),sec(bos))}
/* ---------- savaş ---------- */
const dhSav=s=>G.dh?.k?.s===s;
function dhAl(s,w,nd){const e=G.ulke[s],d=dhG();G.ulke[s]=w;d.al[s]={g:G.gun,k:e};yeniBey(s);if(d.al[s].k===w)delete d.al[s];const S=se(s);if(nd!=='isyan'){S.n*=.93;S.r=Math.max(6,S.r-14);S.y*=.55;S.as=Math.round(S.as*.55);S.sav=G.gun}ulYukle();etkKur();dhKes(nd==='isyan'?`${SEH[s].ad} ayaklandı, ${KR[w].ad} sancağına döndü`:`${SEH[s].ad} düştü`,s,{e,w,t:'dus'});haber(`${SEH[s].ad} artık ${KR[w].ad} şehri`,'#ffd35a')}
function dhBaris(t){const d=dhG(),k=d.k;if(k){d.k=null;G.grup=G.grup.filter(g=>g.id!==k.gr)}if(t)haber(t,'#9df0ab');borcBit(null);G.savas=null;G.baris=G.gun;ulYukle();etkKur()}
/* kuşatılacak şehir: saldırana en yakın düşman şehri; son şehir, oyuncunun yarışı ve gömü işi olan yer seçilmez */
function dhHedef(a,b){const l=dhSeh(b),n=dhSeh(a);if(l.length<3)return null;const u=s=>Math.min(...n.map(x=>Math.hypot(SEH[x].x-SEH[s].x,SEH[x].z-SEH[s].z)));return l.filter(s=>s!==G.sehir&&s!==G.alYer&&!(typeof tvBu==='function'&&tvBu(s))&&!(typeof mztBu==='function'&&mztBu(s))&&!dhOl(s)).sort((x,y)=>u(x)+(x===KR[b].bk?70:0)-u(y)-(y===KR[b].bk?70:0))[0]||null}
const DHSB=['Sebep: bir köprü.','Sebep: bir şiir.','Sebebi iki taraf da soruyor.','Sebep: gönderilmeyen bir davetiye.','Sebep: ödünç alınıp dönmeyen bir davul.'];
savasGun=function(){const S2=G.savas,d=dhG();if(dhIlk()&&!S2)return;
 if(!S2){if(G.gun>6&&G.gun-G.baris>6&&Math.random()<.16){const k=dhBen().filter(x=>dhSeh(x).length),a=sec(k),l=k.filter(x=>x!==a&&!(d.d&&d.d.includes(x)&&d.d.includes(a)));if(l.length){const b=sec(l);G.savas={a,b,c:0,g:G.gun};haber(`${KR[a].ad}, ${KR[b].ad} ile savaşta. ${sec(DHSB)}`,'#ff9aa8');dhKes('Savaş çıktı',dhHedef(a,b)||KR[b].bk,{a,b,t:'savas'})}}return}
 const K=d.k;S2.c+=(G.kr[S2.a].g-G.kr[S2.b].g)*.08+rr(-9,9);
 if(!K&&G.gun-S2.g>=1&&(S2.ks||0)<2&&Math.random()<.55){const a=Math.random()<kl(.5+S2.c/90,.2,.8)?S2.a:S2.b,b=a===S2.a?S2.b:S2.a,s=dhHedef(a,b);if(s){const y0=dhSeh(a).sort((x,y)=>Math.hypot(SEH[x].x-SEH[s].x,SEH[x].z-SEH[s].z)-Math.hypot(SEH[y].x-SEH[s].x,SEH[y].z-SEH[s].z))[0];S2.ks=(S2.ks||0)+1;grupEkle('ordu');const g=G.grup.at(-1);Object.assign(g,{x:SEH[y0].x,z:SEH[y0].z+4.2,k:a,hs:s,n:ri(26,44),d:b});d.k={s,a,d:b,g:G.gun,y:1,y0,su:100,sb:100,gr:g.id,et:{}};haber(`${KR[a].ad} ordusu ${yon(s)} yürüyor. Kapı kapanmadan yetiş ya da uzak dur`,'#ff9aa8');etkKur()}}
 else if(K){if(K.y===1){if(G.gun-K.g>=2)dhKap()}else if(G.gun>K.g){const p=G.kr[K.a].g-G.kr[K.d].g,h8=DHH[bey(K.s).h];K.su-=17+p*.2-h8[1]*.22+(isAc(K.s)?7:0)+rr(-5,5);K.sb-=17-p*.2+h8[2]*.3+rr(-5,5);for(const q of G.gorev)if(!q.bit&&q.h===K.s)q.son++;if(G.tv?.l?.some(q=>q.s===K.s&&!q.bit))G.tv.son++;if(K.su<=0||K.sb<=0)dhBit(K.su<=K.sb)}}
 /* akın kolları: yoldaki yerlerine uğrar */
 if((G.gun-S2.g)%3===1&&G.grup.filter(g=>g.t==='ordu').length<2){const[k,e]=Math.random()<.5?[S2.a,S2.b]:[S2.b,S2.a],s=sec(dhSeh(k)),h2=sec(dhSeh(e));if(s&&h2){grupEkle('ordu');const g=G.grup.at(-1);Object.assign(g,{x:SEH[s].x,z:SEH[s].z+4.2,k,hs:h2,n:ri(18,40),d:e});const kh=G.yr.filter(y=>y.k===e&&y.sur&&y.sur.hp>0&&!izn(k).dokun),kp=kh.length&&Math.random()<.45?sec(kh):null;let p=yolBul(g.x,g.z,SEH[h2].x,SEH[h2].z+4,yolBed);if(kp){const a=yolBul(g.x,g.z,kp.x,kp.z,yolBed),b=yolBul(kp.x,kp.z,SEH[h2].x,SEH[h2].z+4,yolBed);if(a&&b){p=[...a,...b.slice(1)];g.ro=p;g.ri=1;g.vs=h2}}if(p)for(const y of G.yr)if(p.some(q=>Math.hypot(q[0]-y.x,q[1]-y.z)<3)&&y.k===e&&acikYer(y)&&y.uyr!==S2.g){y.uyr=S2.g;haber(`${KR[k].ad} ordusu ${y.ad} üstüne yürüyor!`,'#ff6a7a')}}}
 if(d.k)return;if(G.savas===S2&&(abs(S2.c)>38||G.gun-S2.g>22)){if(abs(S2.c)<=38)return dhBaris(`${KR[S2.a].ad} ve ${KR[S2.b].ad} yoruldu, barıştı`);const w=S2.c>0?S2.a:S2.b,l=w===S2.a?S2.b:S2.a;G.kr[w].g=Math.min(95,G.kr[w].g+5);G.kr[l].g=Math.max(35,G.kr[l].g-6);
   for(const p of G.yr)if(p.k===w&&acikYer(p)){const c=ri(45,110);p.kasa+=c;haber(`Zaferden dönen askerler ${p.ad} kasasına ${c} altın bıraktı`,'#9df0ab')}else if(p.k===l&&acikYer(p)){p.goc=ri(3,8);haber(`${p.ad}: yıkılan köyden ${p.goc} kişi geldi, kapında bekliyor`)}
   haber(`${KR[w].ad} savaşı kazandı`,'#ffd35a');dhKes(`${KR[w].ad} kazandı`,KR[w].bk&&G.ulke[KR[w].bk]===w?KR[w].bk:dhSeh(w)[0],{w,t:'zafer'});borcBit(w);G.savas=null;G.baris=G.gun;ulYukle();etkKur()}};
/* ordu vardı. Oyuncu içerideyse kapı onu bekler: çıkınca kapanır */
function dhKap(){const d=dhG(),K=d.k;if(!K||K.y!==1)return;if(G.sehir===K.s||mod==='sehir'&&G.sehir===K.s){if(K.uy!==G.gun){K.uy=G.gun;haber(`${KR[K.a].ad} ordusu surun önünde. Sen çıkınca kapı arkandan kapanacak`,'#ff9aa8')}return}
 K.y=2;K.g=G.gun;G.grup=G.grup.filter(g=>g.id!==K.gr);haber(`${SEH[K.s].ad} kuşatıldı, kapılar kapandı`,'#ff6a7a');etkKur();dhKes(`${SEH[K.s].ad} kuşatıldı`,K.s,{a:K.a,b:K.d,t:'kus'});if(H.hedef?.s===K.s&&H.git){H.git=false;hud()}}
function dhBit(dus){const d=dhG(),K=d.k,s=K.s;d.k=null;if(G.savas)G.savas.c+=(G.savas.a===K.a?1:-1)*(dus?24:-18);const S=G.sn[s];
 if(dus){G.kr[K.a].g=Math.min(95,G.kr[K.a].g+4);G.kr[K.d].g=Math.max(35,G.kr[K.d].g-5);dhAl(s,K.a);if(K.et.sat)S.nam=kl(S.nam+4,0,100)}
 else{G.kr[K.a].g=Math.max(35,G.kr[K.a].g-4);haber(`${SEH[s].ad} dayandı, ordu çekildi`,'#9df0ab');dhKes(`${SEH[s].ad} dayandı`,s,{w:K.d,t:'dayan'});if(K.et.sok){S.nam=kl(S.nam+10,0,100);S.soz=kl(S.soz+8,0,100);d.tsk=s}}
 etkKur()}
/* ---------- bağlar: gün, çıkış, varış, kervanlar ---------- */
{const _u=ulkeGun;ulkeGun=function(){_u();dhGun()};
 const _h=haritaAc;haritaAc=function(...a){const r=_h(...a),K=G.dh?.k;if(K&&K.y===1&&G.gun-K.g>=2)dhKap();return r};
 const _v=sehreVar;sehreVar=async function(s,...a){if(kapali(s))return dhVar(s);dhPer(s);const r=await _v(s,...a),d=dhG();if(d.tsk===s){d.tsk=null;const n=ri(90,150);await kart(bey(s).ad,'“Kuşatmada ekmek getiren sendin. Ambar açıldı, kesen de açılsın.”',[[`${n} altını al`,cips(cip('+'+n,'i','altin'))]]);kazan(n);paraUc();ses('zafer');kaydet()}return r};
 const _t=typeof tvKur==='function'?tvKur:null;if(_t)tvKur=function(...a){const r=_t(...a);if(G.tv)for(const q of G.tv.l)if(!q.bit&&dhSav(q.s)){const l=Object.keys(SEH).filter(s=>s!==G.sehir&&DUS2[s]&&!dhSav(s)&&!G.tv.l.some(x=>x.s===s));if(l.length)q.s=sec(l)}return r};
 const _k=kbVar;kbVar=function(k){const s=k.yon?k.a:k.b;if(kapali(s)){const y=kbYolu(k);k.u=y.L-.02;if(k.kp!==s){k.kp=s;haber(`${kbT(k).ad} ${SEH[s].ad} önünde kapının açılmasını bekliyor`,'#ffce7a')}return}k.kp=null;return _k(k)};
 const _a=kbAdim;kbAdim=function(dt){for(const k of kbL())if(k.bek>0&&kapali(kbSeh(k)))k.bek+=dt/GUNS;return _a(dt)};
 const _d=dkGun;dkGun=function(){const s=G.dh?.k?.y===2&&G.dk?.[G.dh.k.s]?G.dh.k.s:null,x=s&&G.dk[s];if(s)delete G.dk[s];try{return _d()}finally{if(s)G.dk[s]=x}}}
/* perde açılırken: arma ve krallığın adı */
function dhPer(s){const k=G.ulke[s];if(!KR[k])return;$('pka')?.remove();$('perde').insertAdjacentHTML('beforeend',`<div id="pka">${arma(k,54)}<b>${KR[k].ad}</b></div>`);setTimeout(()=>$('pka')?.remove(),1900)}
/* kapalı kapının önü */
async function dhVar(s){const K=G.dh.k,ad=SEH[s].ad;H.git=false;H.hedef=H.yol=null;H.gec=6;ses('davul');DHYAK=s;const e0=[H.px,H.pz,H.D,H.takip],dk=innerHeight>innerWidth;H.takip=false;H.px=SEH[s].x;H.D=dk?62:44;H.pz=SEH[s].z+(dk?24:13);try{for(;;){const c=await kart(`${ad} kuşatma altında`,'',[
  ['Orduya erzak sat',cips(cip('−10','k','ogun'),cip('+70 ile 95','i','altin'),cip('Ordu dayanır','n')),'nar',G.erzak<11||!!K.et.sat],
  ['Surdan içeri ekmek ver',G.erzak<11||K.et.sok?cip('−10','k','ogun'):cipSans(kl(.5+G.p.yol*.02,0,.7),cips(cip('▲▲ Nam','i'),cip('Şehir dayanır','i')),cip('Ekmeğe el konur','k')),'alt',G.erzak<11||!!K.et.sok],
  ['Geri dön','','alt']],[[dhIki(K)]],'dhv');if(c===2)break;G.erzak-=10;
  if(c===0){K.et.sat=1;const a=ri(70,95);kazan(a);paraUc();xpKat(20);K.sb=Math.min(100,K.sb+14);ses('para')}
  else{K.et.sok=1;if(Math.random()<kl(.55+G.p.yol*.03,0,.85)){K.su=Math.min(100,K.su+18);san('soz',5);san('nam',3);xpKat(45);ses('zafer');pop('Sepet yukarı çekildi. Surda biri ağladı','#9df0ab')}else{ses('kotu');pop('Nöbetçi sepeti gördü, içine de baktı','#ff9aa8')}}hud()}}finally{DHYAK=null;[H.px,H.pz,H.D,H.takip]=e0}kaydet();hud()}
const dhIki=K=>`<div class="dhi"><div>${arma(K.d,34)}<b>Sur</b><span class="dhb" style="--v:${kl(K.su/100)*100}%;--k:${renkH(KR[K.d].c)}"></span></div><div>${arma(K.a,34)}<b>Ordu</b><span class="dhb" style="--v:${kl(K.sb/100)*100}%;--k:${renkH(KR[K.a].c)}"></span></div></div>`;
let DHYAK=null;
/* ---------- portreler: kare dışında çekilir ---------- */
const DHR=new Set();function dhPor(r,g){const k='kr_'+r;if(RSM[k])return`<img src="${RSM[k]}" alt="">`;if(!DHR.has(k)){DHR.add(k);setTimeout(()=>{resCek(k,()=>koylu(0,0,0,.18,2,{ten:2,lv:2,blv:g.b==='s'?1:0,...g,yat:0,otur:0,perde:0,uyku:0,kol:-.1,dir:-.3}),[.25,1.72,3.05],[0,1.42,0],koyu(g.k||0x8a6a4a,.6));DHR.delete(k);hud();if(!$('panel').hidden&&sek==='krallik')panelCiz()},40)}return'<i class="bosr"></i>'}
/* ---------- şehre dokununca: kimin, beyi kim, kime bağlı, hâli ne ---------- */
const dhYap=(ic,c,x='')=>`<i class="dhc ${x}" style="--k:${c}">${ic}</i>`;
function dhFiy(f){return Object.entries(f).map(([m,v])=>`${kc(MAL[m].ad)} <u class="${v>1?'y':'d'}">${v>1?'▲':'▼'}</u>`).join(' ')}
function dhHal(s){const l=[],K=G.dh?.k,o=dhOl(s),k=G.ulke[s],e=dhDus(k);
 if(K?.s===s)l.push(dhYap(dhSv(K.y===2?DHI.kil:DHI.ordu)+(K.y===2?'Kapı kapalı':'Ordu geliyor'),'#b8143a','uy'));
 if(o)l.push(dhYap(dhSv(DHO[o.t].v)+`${DHO[o.t].ad}: ${dhFiy(o.f||DHO[o.t].f)}`,DHO[o.t].c));
 if(e&&K?.s!==s)l.push(dhYap(dhSv(DHI.kus)+`${KR[e].ad} ile savaşta`,'#7a2230'));
 if(isAc(s))l.push(dhYap(dhSv(DHI.ac)+(hal(s)==='ac'?'Şehir aç':'Ekmek az'),'#8a5a1a'));return l.join('')}
function dhKart(h2){if(!h2.s||!SEH[h2.s])return`<div class="hap" style="border-radius:14px;display:block;text-align:right;max-width:250px">${h2.ad}<br><small>${h2.uz}</small></div>`;const s=h2.s,k=G.ulke[s],K=KR[k],b=bey(s),kq=G.dh?.k;
 if(H.git)return`<div class="shk az" style="--k:${renkH(K.c)}"><div class="u">${arma(k,30)}<div><b>${h2.ad}</b><small>${h2.uz}</small></div></div>${kq?.s===s?dhHal(s):''}</div>`;
 return`<div class="shk" style="--k:${renkH(K.c)}"><div class="u">${arma(k,42)}<div><b>${h2.ad}</b><small>${K.ad}${K.bk===s?', başkent':''}</small></div></div><div class="z"><span>${dhPor(b.r,b.g)}<b>${b.ad}</b><small>${DHH[b.h][0]}</small></span><em>${dhSv('<path d="M5 12h13M13 6l6 6-6 6"/>',20)}<small>bağlı</small></em><span>${typeof KRAL!=='undefined'&&KRAL[k]?dhPor('kral'+k,KRAL[k]):dhPor('ben',{b:'s',k:K.c})}<b>${k==='ben'?'Sen':K.reis.split(',')[0]}</b><small>${k==='ben'?'':'hükümdar'}</small></span></div>${kq?.s===s&&kq.y===2?dhIki(kq):''}<div class="d">${dhHal(s)}</div>${es9(s)}<small class="yl">${kisiY(se(s).n)} kişi, yol ${h2.uz}</small></div>`}
/* harita etiketi: nokta yerine arma, üstünde hâl */
function dhEt(s){const o=dhOl(s),K=G.dh?.k,i=K?.s===s?dhYap(dhSv(K.y===2?DHI.kil:DHI.ordu,18),'#b8143a','uy'):o?dhYap(dhSv(DHO[o.t].v,18),DHO[o.t].c):'';return`${i?`<span class="dhu">${i}</span>`:''}${arma(G.ulke[s],22)}`}
/* ---------- krallığın adı toprağının ortasında ---------- */
let DHM=null,DHMK='';function dhOrta(){const a=JSON.stringify(G.ulke);if(DHMK===a&&DHM)return DHM;DHMK=a;DHM={};const m={};for(let x=-190;x<=190;x+=6)for(let z=-104;z<=108;z+=6){const k=sahip(x,z);if(!k)continue;let d=1e9;for(const s in SEH){const q=SEH[s],u=Math.hypot((q.x-x)*.5,(q.z+6-z)*1.15);if(u<d)d=u}const l=dhSeh(k),ox=l.reduce((t,s)=>t+SEH[s].x,0)/(l.length||1),oz=l.reduce((t,s)=>t+SEH[s].z,0)/(l.length||1),v=Math.min(d,24)-Math.hypot(ox-x,oz-z)*.07;if(m[k]==null||v>m[k]){m[k]=v;DHM[k]=[x,z]}}return DHM}
{const _e=etkKur;etkKur=function(...a){_e(...a);if(mod!=='harita'||!G)return;const o=dhOrta();for(const k in o){const b=document.createElement('button');b.className='et krl';b.innerHTML=`${arma(k,30)}<span>${KR[k].ad}</span>`;b.style.setProperty('--k',renkH(KR[k].c));b.onclick=()=>{if(kilit||DHK)return;sek='krallik';if($('panel').hidden)EY.panel();else panelCiz()};$('etk').append(b);ETK.push({x:()=>o[k][0],z:()=>o[k][1],y:()=>yk(o[k][0],o[k][1])+1,krl:1,b})}}}
/* ---------- defterde krallıklar ---------- */
SEKM.cevre[1].unshift(['krallik','Krallıklar']);
PSAY.krallik=()=>{const e=G.dh?.d;return Object.keys(KR).map(k=>{const l=dhSeh(k),d=dhDus(k),f=e&&e.includes(k)?e.find(x=>x!==k&&KR[x]):null;return`<div class="krs" style="--k:${renkH(KR[k].c)}">${KRAL[k]?dhPor('kral'+k,KRAL[k]):dhPor('ben',{b:'s',k:KR[k].c})}<div><div class="kb">${arma(k,26)}<b>${KR[k].ad}</b><small>${k==='ben'?'Senin':KR[k].reis}</small></div><span class="dhb" style="--v:${k==='ben'?50:kl(G.kr[k]?.g/100)*100}%"></span><div class="ks9">${l.map(s=>`<button data-a="dhs:${s}" class="${dhSav(s)?'uy':''}">${SEH[s].ad}</button>`).join('')||'<small>Şehri kalmadı</small>'}</div>${d?dhYap(dhSv(DHI.kus)+`${KR[d].ad} ile savaşta`,'#7a2230'):f?dhYap(dhSv(DHO.dugun.v)+`${KR[f].ad} ile akraba`,'#2c7a4a'):''}</div></div>`}).join('')};
Object.assign(EY,{dhs(s){if(mod!=='harita'){pop(`${SEH[s].ad}: ${KR[G.ulke[s]].ad}, bey ${bey(s).ad}`);return}EY.panel();H.takip=false;H.px=SEH[s].x;H.pz=SEH[s].z;H.D=Math.min(H.D,70);hedefSec({s,ad:SEH[s].ad,x:SEH[s].x,z:SEH[s].z+3.4})}});
/* ---------- ara sahne: harita şehre uçar, 3-4 saniye. Dokununca geçer ---------- */
let DHK=null;function dhKes(t,s,o){const d=dhG();if(!s||!SEH[s])return;(d.q??=[]).push({t,s,g:G.gun,...o});if(d.q.length>2)d.q.shift()}
function dhKesAc(){const d=G.dh;if(!d?.q?.length||DHK||kilit||kartC||mod!=='harita'||IC||KG||!$('panel').hidden||typeof OLK!=='undefined'&&OLK||(H.gec||0)>2.2||dhIlk()&&!G.savas)return;const q=d.q.shift();if(G.gun-q.g>1)return;DHK={...q,z:0,D0:H.D,tk:H.takip,px:H.px,pz:H.pz};H.takip=false;$('oyun').classList.add('dhks');ses(q.t==='dayan'||q.t==='zafer'?'zafer':'davul');
 const k=q.w||q.a,e=document.createElement('button');e.id='dhk';e.setAttribute('aria-label','Geç');e.innerHTML=`<div>${q.a&&q.b?`${arma(q.a,64)}<i>${dhSv(DHI.kus,40)}</i>${arma(q.b,64)}`:arma(k,72)}</div><b>${q.t2||DHKB(q)}</b>${q.a&&q.b?`<small>${KR[q.a].ad} ile ${KR[q.b].ad}</small>`:q.t==='dus'||DHK.w?`<small>${KR[k].ad}</small>`:''}`;e.onclick=()=>{if(DHK)DHK.z=Math.max(DHK.z,99)};$('oyun').append(e)}
const DHKB=q=>({savas:'Savaş çıktı',kus:`${SEH[q.s].ad} kuşatıldı`,dus:`${SEH[q.s].ad} el değiştirdi`,dayan:`${SEH[q.s].ad} dayandı`,zafer:`${KR[q.w]?.ad} kazandı`}[q.t]||'');
function dhKesAdim(dt){const c=DHK,q=SEH[c.s],S1=3.9;c.z+=dt;const g=ys(0,.9,c.z)*(1-ys(S1,S1+.7,c.z)),dk=innerHeight>innerWidth?64:44;H.px=lp(c.px,q.x,g);H.pz=lp(c.pz,q.z+1,g);H.D=lp(c.D0,dk,g);if(c.z>S1)$('dhk')?.classList.add('gt');if(c.z>=S1+.7){H.D=c.D0;H.takip=c.tk;H.px=c.px;H.pz=c.pz;DHK=null;$('dhk')?.remove();$('oyun').classList.remove('dhks');hud()}}
{const _a=haritaAdim;haritaAdim=function(dt){if(DHK)return dhKesAdim(dt);dhKesAc();if(DHK)return;return _a(dt)};
 const _h=hedefSec;hedefSec=function(o){if(DHK)return;return _h(o)}}
/* ---------- haritada çizim ---------- */
/* şehrin önündeki küçük kalabalık; f(i) = [dx, dz, yön, duruş, meşale] */
function dhHlk(q,n,s,f){if(KAM.Dd>80)return;const Z=KAM.Z;for(let i=0;i<n;i++){const[dx,dz,ry,o,ms]=f(i),x=q.x+dx,z=q.z+dz,y=yk(x,z);BM=nd(I,x,y,z,0,0,0,s*1.25);koylu(0,0,0,ry,i,o);BM=I;if(ms&&i%2===0){const y2=y+2.75*s*1.25,x2=x+.35;ek('sil',nd(I,x2,y2-.9,z),.13,1,.13,0x5a3a22);for(let k=0;k<2;k++)ek('siv',nd(I,x2,y2,z,sin(Z*8+i+k)*.2),.45-k*.18,.95+.3*sin(Z*11+i),.45-k*.18,k?0xffc040:0xff5a1a,6)}}}
const dhSan=(x,y,z,c,b,u=1)=>{const Z=KAM.Z;ek('sil',nd(I,x,y,z),.09*b,4.6*b,.09*b,0x4b2a1c);ek('kure',nd(I,x,y+4.65*b,z),.24*b,.24*b,.24*b,ALT,7);for(let i=0;i<5;i++)ek('kutu',nd(I,x+(.22+i*.38)*b,y+(3.3*u+.1+sin(Z*4-i+x)*.05*i)*b,z),.4*b,(1.15-i*.07)*b,.05*b,c,12)};
function dhMan(x,y,z,r,t,tx,ty,tz_){const ac=t<.35?lp(-1.15,.55,t/.35):t<1.6?.55:-1.15,m=nd(I,x,y,z,0,r,0,.62);for(const e of[-1,1]){ek('kutu',nd(m,e*.9,.3,0),.3,.32,3.6,0x6b4527,5);ek('kutu',nd(m,e*.9,.4,.2,-.25),.28,2,.28,0x6b4527,5);ek('sil',nd(m,e*1.1,.45,1.2,0,0,1.57),.8,.2,.8,0x4a2d1a,5)}const k=nd(m,0,2,.5,ac);ek('kutu',nd(k,0,-.6,0),.28,3.4,.28,0x8a5a34,5);ek('kase',nd(k,0,2.7,0),.8,.5,.8,0x4a2d1a,5);if(t>=2.4)ek('kure',nd(k,0,3.1,0),.7,.7,.7,0x8a8078,11);
 if(t>.3&&t<1.4){const u=(t-.3)/1.1;ek('kure',nd(I,lp(x,tx,u),lp(y+2.4,ty,u)+11*u*(1-u),lp(z,tz_,u),KAM.Z*5),.62,.62,.62,0x6a625c,11);if(u>.93)for(let i=0;i<4;i++)pt(tx+rr(-.6,.6),ty,tz_+rr(-.6,.6),rr(-.8,.8),rr(.4,1.4),rr(-.8,.8),1.1,.4,0xcdb998,.7,0,.6)}}
function dhKus(K){const q=SEH[K.s],Z=KAM.Z,c=KR[K.a].c,yakn=KAM.Dd<105,b=kl(KAM.Dd/55,.9,2.6);for(let i=0;i<13;i++){const a=.55+i/12*(2*PI-1.1)+PI/2-PI,r=8.4+h(i)*1.6,x=q.x+sin(a+PI)*r*1.12,z=q.z+1.2-cos(a+PI)*r*.86,y=yk(x,z);if(!gecer(x,z)&&y<-.05)continue;ek('siv',nd(I,x,y,z,0,h(i+3)*3),2.2,1.75,2.2,i%3?c:0xf0e6cc,12);if(i%3===0){ek('sil',nd(I,x,y+1.2,z),.05,.8,.05,0x4b2a1c);ek('kutu',nd(I,x+.24,y+1.75+sin(Z*4+i)*.03,z),.46,.28,.03,c,12)}if(i%4===1&&Math.random()<.05)duman(x+.8,y+.2,z,.16,0x8a8078);if(yakn&&i%2){const n=nd(I,x-(x-q.x)*.18,yk(x,z),z-(z-q.z)*.18);BM=nd(I,x-(x-q.x)*.2,yk(x-(x-q.x)*.2,z-(z-q.z)*.2),z-(z-q.z)*.2,0,Math.atan2(q.x-x,q.z-z),0,.42);for(let j=0;j<2;j++)insan((j-.5)*1.5,0,0,0,{...ASK,k:c,e:'miz',kol:-.7+(j?0:sin(Z*5+i)*.4),kal:1});BM=I}}
 [[-5.6,8.4,0],[5.8,8.2,1.7],[-9.6,2,2.6]].forEach(([dx,dz,f],i)=>{const x=q.x+dx,z=q.z+dz;dhMan(x,yk(x,z),z,Math.atan2(q.x-x,q.z-z),(Z+f)%4.2,q.x+(i-1)*2.4,yk(q.x,q.z)+2.2,q.z+1.4)});
 for(let i=0;i<3;i++)if(Math.random()<.2)pt(q.x+(i-1)*3.4+rr(-.4,.4),yk(q.x,q.z)+2.6,q.z+4,rr(-.1,.3),rr(.8,1.5),0,2.6,.8*b,i%2?0x4a443e:0x6a605a,.45,0,.5);if(Math.random()<.4)pt(q.x+rr(-2.6,2.6),yk(q.x,q.z)+2.4,q.z+rr(-.6,.8),0,rr(.8,1.6),0,.6,.3*b*.7,0xff8a2a,1,0,0,1);dhSan(q.x+7.2,yk(q.x+7.2,q.z+6),q.z+6,c,.9*b)}
function dhCiz(){const Z=KAM.Z,D=KAM.Dd,b=kl(D/52,.8,3.4),d=G.dh,K=d?.k;
 for(const s in SEH){const q=SEH[s],dx=q.x-H.px,dz=q.z-H.pz;if(Math.hypot(dx,dz)>D*1.5+20)continue;const y=yk(q.x,q.z),c=DHK?.s===s&&(DHK.e&&DHK.t==='dus')?DHK:null,x=q.x-3.2,z=q.z-2.2;let r=KR[G.ulke[s]].c,u=1;if(c){const t=c.z;u=t<1.9?1-ys(1.1,1.9,t)*.95:ys(2,2.8,t)*.95+.05;r=t<1.95?KR[c.e].c:KR[c.w].c}if(c)dhSan(q.x+5.4,yk(q.x+5.4,q.z+5),q.z+5,r,b*1.9,u);else dhSan(x,y+1.4,z,r,b*.92,u);
  const o=dhOl(s);if(!o)continue;const g=b*.75,X=q.x+rr(-3,3),W=q.z+rr(-1.5,2);
  if(o.t==='dugun'){/* iki direk arası flama, kapıda al çadır, havai fişek */
   const R=[0xe0507a,0xffd35a,0x3fb0c8,0x6ac04a],zz=q.z+10.4,xx=[-6,-2,2,6].map(e=>q.x+e);for(const x2 of xx){ek('sil',nd(I,x2,yk(x2,zz),zz),.14,3.4,.14,0x6b4527);ek('kure',nd(I,x2,yk(x2,zz)+3.5,zz),.34,.34,.34,ALT,7)}
   for(let i=0;i<3;i++)for(let k=0;k<7;k++){const u=(k+.5)/7,x2=lp(xx[i],xx[i+1],u),y2=lp(yk(xx[i],zz),yk(xx[i+1],zz),u)+3.3-3.2*u*(1-u);ek('siv',nd(I,x2,y2,zz,PI,0,sin(Z*4+k+i)*.18),.46,.75,.1,R[(k+i)%4],12)}
   for(const e of[-1,1]){const x2=q.x+e*7.6,z2=q.z+4;ek('siv',nd(I,x2,yk(x2,z2)+1,z2),2.9,1.7,2.9,0xe0507a,12);ek('sil',nd(I,x2,yk(x2,z2),z2),2.3,1.1,2.3,0xfff0dc,12)}
   const n=Math.floor(Z/.7);if(o.fs!==n){Object.defineProperty(o,'fs',{value:n,writable:true,enumerable:false,configurable:true});const px=q.x+rr(-6,6),py=y+rr(7,10),pz=q.z+4,c2=sec([0xe8104a,0xf09000,0x0a80e0,0x30b010]);for(let i=0;i<22;i++){const a=i*.2856,v=(i&1?3.4:2.1)*b;pt(px,py,pz,cos(a)*v,sin(a)*v,rr(-.4,.4),1.5,.85*b,c2,1,1,0,0)}}dhHlk(q,7,.62,i=>{const a=i/7*2*PI+Z*.7;return[sin(a)*2.6,8.4+cos(a)*1.3,a+PI/2+PI/2,{f:Z*7+i,w:.7,kol:-1.9,kol2:-1.9,dir:-.5,dir2:-.5}]})}
  else if(o.t==='yangin'){[[-6.2,4,1.6],[5.6,3.4,2],[7.6,5.4,1.3]].forEach(([dx,dz,s],i)=>{const x2=q.x+dx,z2=q.z+dz,y2=yk(x2,z2);ek('kutu',nd(I,x2,y2,z2,0,i),1.7,.9,1.4,0x2a211c,5);for(let k=0;k<4;k++){const f=.75+.35*sin(Z*(9+k*2)+k*2+i);ek('siv',nd(I,x2+(k-1.5)*.42,y2+.6,z2+(k&1?.3:-.2),sin(Z*7+k)*.14,0,sin(Z*6+k*2)*.16),.75*s*.7,1.9*s*f*.8,.75*s*.7,k&1?0xffb52a:0xff5a1a,6)}
   if(Math.random()<.16)pt(x2,y2+2.6,z2,rr(.5,1.1),rr(1.4,2.2),0,2.8,.75*s*b,0x5a524c,.5,0,.7)});dhHlk(q,4,.62,i=>{const u=(Z*.32+i*.25)%1,g=u<.5?u*2:2-u*2;return[lp(-3.5,4.2,g),8.6+i*.5,u<.5?PI/2:-PI/2,{f:Z*10+i,w:1,kol:-1.2,dir:-.9,kol2:-1.2,dir2:-.9}]})}
  else if(o.t==='salgin'){if(Math.random()<.16)pt(q.x+rr(-7,7),y+1,q.z+rr(5,10),rr(-.2,.2),.25,0,3.2,1.3*b,0xa0b428,.5,0,.5);for(const e of[-1,1])dhSan(q.x+e*5.5,yk(q.x+e*5.5,q.z+8),q.z+8,0xd9c020,.75);dhHlk(q,3,.62,i=>[(i-1)*2.2,9,(i-1)*-.4,{eg:.35+sin(Z*5+i*2)*.12*(sin(Z*.9+i*2)>0),kol:-1.7,dir:-1.9}])}
  else if(o.t==='bolluk'){[[-6,8],[6,8.4],[-3.6,10],[4,10.2]].forEach(([dx,dz],i)=>{for(let k=0;k<6;k++){const u=k<3?0:k<5?1:2,x2=q.x+dx+(k<3?k-1:k<5?k-3.5:0)*1.05;ek('kure',nd(I,x2,yk(x2,q.z+dz)+.1+u*.75,q.z+dz),1.15,.95,1.15,[0xe8a828,0xd9582b,0x6a9a34,0xc98a4a][i],12)}});dhHlk(q,4,.62,i=>{const u=(Z*.14+i*.25)%1;return[lp(0,5,u<.5?u*2:2-u*2),9.4+i*.3,u<.5?PI/2:-PI/2,{f:Z*7+i,w:.7,kol:-2.6,kol2:-2.6}]})}
  else{dhHlk(q,9,.66,i=>[(i-4)*1.25,8.2+(i%2)*1.5,PI,{kol:-2.5+sin(Z*6+i*1.7)*.4,dir:-.2,f:Z*5+i,w:.25},1]);if(Math.random()<.14)pt(q.x+rr(-4,4),y+3,q.z+8.5,.4,1.3,0,2.2,.7*b,0x6a5a52,.4,0,.6)}}
 if(K?.y===2)dhKus(K);
 if(K?.y===1){const p=dhYolu(K),c=KR[K.a].c;let t=(Z*2.4)%3.4,n=0,[a,e]=p[0]||[0,0];for(let i=1;i<p.length&&n<90;i++){const[x1,z1]=p[i],u=Math.hypot(x1-a,z1-e),r=Math.atan2(x1-a,z1-e);while(t<u){const x=lp(a,x1,t/u),z=lp(e,z1,t/u);ek('siv',nd(I,x,yk(x,z)+.5,z,PI/2,r),.9*b,1.5*b,.3,c,6);t+=3.4;n++}t-=u;a=x1;e=z1}}}
const DHP={};const dhYolu=K=>DHP[K.y0+K.s]??=yolBul(SEH[K.y0].x,SEH[K.y0].z+4,SEH[K.s].x,SEH[K.s].z+4,yolBed)||[];
{const _c=ulkeHaritaCiz;ulkeHaritaCiz=function(){_c();dhCiz()}}
/* şehrin içinden de belli olsun */
function dhSehCiz(){const o=G.sehir&&dhOl(G.sehir);if(!o||GR||!P)return;const X=P.x+rr(-12,12),W=P.z+rr(-14,8),y=rel(P.x,P.z)||0;
 if(o.t==='dugun'){if(Math.random()<.35)pt(X,7+rr(0,2),W,rr(-.4,.4),-rr(.6,1.2),rr(-.4,.4),5,.13,sec([0xff5a8a,0xffd35a,0x5fd0e0,0x9df06a,0xffffff]),1,0,0,1)}
 else if(o.t==='yangin'){if(Math.random()<.25)pt(P.x+rr(-9,9),6+rr(0,2),P.z-16,rr(.2,.6),rr(.3,.7),0,5,1.7,0x5a524c,.4,0,.5);if(Math.random()<.2)pt(X,rr(1,5),W,rr(.2,.6),rr(.1,.5),0,3,.07,0xff8a3a,1,0,0,1)}
 else if(o.t==='salgin'){if(Math.random()<.08)pt(X,.6,W,rr(-.2,.2),.12,0,6,1.5,0xb8c070,.16,0,.3)}
 else if(o.t==='bolluk'){if(Math.random()<.1)pt(X,5,W,.3,-.4,.1,6,.1,0xf0c850,1,0,0,1)}
 else if(Math.random()<.16)pt(X,rr(1.5,3),W,.2,rr(.4,.9),0,2.4,.1,0xff6a2a,1,0,0,1)}
{const _s=sehirCiz;sehirCiz=function(...a){const r=_s(...a);dhSehCiz();return r}}
