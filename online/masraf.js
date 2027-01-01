/* Kervanın masrafı (3014Z). Satış kâr değildir: yolda yenen azık, çay kahve, yemek, ahır ve tezgâh parası düşülür.
   Azık köyden çıkarken gider (değeri r.yi olur), şehirdeki harcama keseden gerçekten ödenir ve df'e {y:1,g:1,s,L:[[ikon,ad,altın]],t,l} yazılır.
   emir.js (emHes, emSehir, kynEvGel, edSefer), koyum.js kynVardi ve kervanci.js kcRapor çağırır */
const MSF=2,/* bir erzağın değeri, iki ekmek eder */MSPAY=.2,/* bir şehirde satışın en çok bu kadarı harcanır */
 MSIK={ekmek:'<path d="M3 14c0-5 4-8 9-8s9 3 9 8c0 3-2 4-4 4H7c-2 0-4-1-4-4zM8 9l2 4M12 8l2 4M16 9l1.500 3"/>',yem:'<path d="M7 7c-3 4-4 13 1 13h8c5 0 4-9 1-13M7 7h10M8 4l1 3M16 4l-1 3M12 11v5M10 13l2 1.500 2-1.500"/>',cay:'<path d="M8 4h8c0 4-2 5-2 8s2 3 2 6H8c0-3 2-3 2-6S8 8 8 4zM5 21h14"/>',kahve:'<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10h2a2 2 0 0 1 0 5h-2M8 3v3M12 3v3"/>',yemek:'<path d="M3 11h18a9 8 0 0 1-6 8H9a9 8 0 0 1-6-8zM8 4v4M12 3v5M16 4v4"/>',ahir:'<path d="M4 20V10l8-6 8 6v10M8 20v-7h8v7M8 16.500h8"/>',tez:'<path d="M3 9l2-5h14l2 5M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0M5 12v8M19 12v8M5 15h14"/>',cok:'<circle cx="12" cy="12" r="8"/><path d="M12 8v5M12 16v.5"/>',mal:'<path d="M4 9l8-5 8 5v9l-8 4-8-4zM4 9l8 4 8-4M12 13v9"/>',esk:'<path d="M5 19l12-12M17 7l2-4-4 2M7 15l3 3M19 19L7 7M7 7L5 3l4 2M17 15l-3 3"/>'},
 msIk=k=>`<i class="ms9 ${k}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${MSIK[k]||MSIK.cok}</svg></i>`;
const MSY=[['mercimek çorbası',3],['bulgur pilavı',3],['nohutlu pilav',4],['etli kuru fasulye',4],['tandır kebabı',6]],
 MSC=[['Köprü parası',4],['Kopan ipin yenisi',3],['Yırtılan çuvalın yaması',2],['Kuyu başında su parası',3],['Yolda bir garibe verdi',2],['Delinen çarığın yenisi',5],['Hayvanın nalı',6]],
 MSCB=[['Kendine tespih',7],['Kendine tütün',5],['Kendine yeni kuşak',9]],
 MSL=['“Boğazdan kısarsan yol uzar.”','“Bir çay içtim, ikincisini hancı zorla verdi. Parasını da zorla aldı.”','“Aç adam pazarlık edemez, denedim.”','“Hesabı tuttum. Eksik varsa hancının yazısı kötüdür.”','“Yemek güzeldi, seni de andık.”','“Kahveyi içmesem malı satamazdım, gözüm açıldı.”','“Hayvanlar benden iyi yedi, ses etmedim.”'];
/* şehirde ne harcar: g satıştan eline geçen, ks kesedeki. Sıra önem sırasıdır, para yetmezse sondakiler olmaz */
function msHes(k,g,ks){const n=1+(k.as?.length||0),h2=k.hay?.length||0,p=kcP(k.bs),y=sec(MSY),c=ri(2,4),L=[];if(g>=20)L.push(['tez','Çarşıda tezgâh parası',Math.max(1,Math.round(g*.03))]);
 L.push(['yemek',n>1?`${n} kişiye ${y[0]}`:buyuk(y[0]),n*y[1]]);if(h2)L.push(['ahir',`${h2} hayvana ahır ve su`,h2*2]);L.push(['cay',`${n*c} bardak çay`,n*c]);if(Math.random()<.6)L.push(['kahve','Bir acı kahve',3]);
 if(Math.random()<.4)L.push(['cok',...sec(p&&p.r[6]<42&&Math.random()<.6?MSCB:MSC)]);/* ne harcayacağı satışa bakar: kesesine para koymak masrafı büyütmez. Hiç satış yoksa kesedekinden yer */let b=Math.floor(Math.min(ks,g>0?g:ks)*MSPAY);const R=[];for(const q of L)if(q[2]<=b){R.push(q);b-=q[2]}return R}
/* emirli kervan: şehirden çıkarken ya da mal almadan önce, şehir başına bir kere */
function msHar(k){if(k.m9===k.t1||!(k.ks>0))return;k.m9=k.t1;const s=k.yer,D=k.df??=[];let i=D.length-1,g=0;for(;i>=0&&!D[i].y;i--)if(D[i].t>0)g+=D[i].t;const L=msHes(k,g,k.ks);if(!L.length)return;const t=L.reduce((a,q)=>a+q[2],0);k.ks-=t;G.ist.kar-=t;D.push({y:1,g:1,s,L,t,k:k.ks,l:Math.random()<.7?sec(MSL):''})}
/* yolda yenen: insan payı ekmek, hayvan payı yem diye yazılır */
function msYi(h2,hy,as){const a=((as?.length||0)+1)*3,e=Math.min(h2.er,Math.max(1,Math.round(h2.er*a/(a+(hy?.length||0))))),y=h2.er-e,L=[];if(h2.er>0){L.push(['ekmek',`${e*2} ekmek`,e*MSF]);if(y)L.push(['yem',`${y} torba saman`,y*MSF])}
 for(const[m,n]of h2.ye){const t=Math.round(n*MAL[m].f);if(t>0)L.push([m==='arpa'?'yem':'yemek',`${yu(Math.max(.1,Math.round(n*10)/10),m)} ${kc(MAL[m].ad)}`,t])}return{L,t:L.reduce((q,x)=>q+x[2],0)}}
/* yola çıkmadan tahmin: [az, çok] */
function msTah(E,sat){const n=1+(E.as?.length||0),h2=E.hay?.length||0,s=new Set(E.a.filter(q=>q.t==='git'&&q.s!=='ev').map(q=>q.s)).size,f=(a,m)=>Math.min(s*(n*m[0]+h2*2+n*m[1]+m[2])+a*.03,(a>0?a:E.k0*s)*MSPAY);return[f(sat[0],[3,2,0]),f(sat[1],[5,4,7])]}
/* sağdaki hesap: büyük sayı, renkli çubuk, masraf kartları */
function msHp(r){const D=r.df||[],st=D.reduce((a,q)=>a+(q.t>0&&!q.y?q.t:0),0),an=D.reduce((a,q)=>a-(q.t<0&&!q.y?q.t:0),0),ml=Math.max(0,(r.ml||0)+an),H=D.filter(q=>q.g).flatMap(q=>q.L),hr=H.reduce((a,q)=>a+q[2],0),yi=r.yi?.t||0,ek=r.ek||0,cl=st-an-ek-hr-(r.ks+(r.er||0)),M=[];
 const tp={};for(const q of H){const a=q[0]==='yemek'?'Şehirde yemek':q[0]==='ahir'?'Hayvanlara ahır':q[0]==='cay'?'Çay':q[0]==='kahve'?'Kahve':q[0]==='tez'?'Tezgâh parası':q[1];(tp[a]??=[q[0],q[1],0,0]);tp[a][2]+=q[2];tp[a][3]++}
 const k=(i,a,b,t)=>`<li>${msIk(i)}<span><b>${a}</b>${b?`<small>${b}</small>`:''}</span><em>−${edA(t)}</em></li>`;
 if(ml>=1)M.push(k('mal','Malın sana maliyeti','',ml));for(const q of r.yi?.L||[])M.push(k(q[0],'Yolda yenen '+q[1],q[0]==='ekmek'?'tanesi 1 altından':'',q[2]));
 for(const a in tp){const q=tp[a],b=buyuk(q[1]);M.push(k(q[0],a,q[3]>1?`${q[3]} şehirde`:b!==a&&q[0]!=='tez'?b:'',q[2]))}if(ek>=1)M.push(k('cok','Hesapta eksik çıkan','',ek));if(cl>=2)M.push(k('esk','Eşkıyanın aldığı para','',cl));
 const ms=yi+hr+Math.max(0,ek)+(cl>=2?cl:0),tm=Math.max(1,st,ml+ms),p=x=>`${Math.max(0,x/tm*100).toFixed(1)}%`,mz=r.kar<0;
 return[`<div class="mfb"><div class="s"><small>Satış</small><b>${edA(st)}</b></div><i>−</i><div class="m"><small>${cl>=2?'Masraf ve soygun':'Masraf'}</small><b>${edA(ml+ms)}</b></div><i>=</i><div class="${mz?'z':'k'}"><small>${mz?'Zarar':'Eline kalan'}</small><b>${edA(r.kar)}</b></div></div>
 <div class="mfc">${ml>=1?`<u class="a" style="width:${p(ml)}"></u>`:''}<u class="b" style="width:${p(ms)}"></u>${mz?'':`<u class="c" style="width:${p(r.kar)}"></u>`}</div>`,`<h3>Para nereye gitti?</h3><ul class="mfl">${M.join('')||'<li><span><b>Hiç masraf olmadı</b></span></li>'}</ul>
 ${st>=1&&ml<1?'<p>Satılan mal köyünde yapıldı, ona para vermedin.</p>':''}${an>=1?`<p>${edA(an)} altınlık mal da alıp getirdi, o masraf sayılmaz.</p>`:''}`]}
/* soldaki hikâyede şehrin harcama kartı */
const msKt=q=>`<div class="edi msk"><div><h4><span>${kynE(SEH[q.s].ad,1)} harcadığı</span><em class="ko">−${edA(q.t)}</em></h4><div class="mfe">${q.L.map(x=>`<span>${msIk(x[0])}${buyuk(x[1])}<b>${x[2]}</b></span>`).join('')}</div>${q.l?`<q>${q.l.replace(/[“”]/g,'')}</q>`:''}</div></div><div class="edk">Kesede <b>${edA(q.k)}</b> altın</div>`;
/* emirsiz kervan ve kısa yol denemesi: tek cümle */
const msYz=L=>L.map(q=>`${q[1][0].toLocaleLowerCase('tr')+q[1].slice(1)} ${q[2]}`).join(', ');
