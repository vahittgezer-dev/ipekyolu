/* Mal huyları: neyi taşıdığın yolu, nöbeti ve satış gününü değiştirir.
 kir kırılgan, bay bayatlar, par az yer tutar ama haydut çeker, agr yavaşlatır, yil bekledikçe değerlenir.
 x.dg malın ortalama alındığı gün, x.sm samana sarılı yük */
const HU9={};for(const[h,l]of[['kir','cam porselen cini comlek gulsuyu'],['bay','meyve hurma'],['par','inci lazurit yesim gumus kehribar mercan firuze'],['agr','bakir celik tuz'],['yil','cay tutsu'],['blk','balik'],['kok','misk']])for(const m of l.split(' '))HU9[m]=h;
const HM9={kir:['Kırılgan','k',m=>m+' kırılgan. Dağ yolu sarsar, saman korur.','Düz yoldan götür ya da samana sar.'],bay:['Bayatlar','k',m=>m+' üç günden sonra bayatlar. Yakına sat.','Üç gün taze kalır, sonra her gün değeri düşer.'],par:['Göz alır','p',m=>m+' yarım yük yer tutar ama haydutlar uzaktan görür.','İki yükü bir yer tutar. Haydutlar uzaktan görür.'],agr:['Ağır','k',m=>m+' ağır. Hayvanlar yavaşlar.','Hayvanlar yavaş yürür.'],blk:['Çabuk kokar','k',m=>m+' iki günde kokar, gerçek günle. Tuzlarsan iki hafta dayanır.','İki gerçek gün dayanır. Tuzlarsan iki hafta.'],kok:['Kokusu yayılır','p',m=>m+' avuç içi kadar yer tutar ama kokusunu eşkıya uzaktan alır.','Dört yükü bir yer tutar. Kokusu eşkıyayı çeker.'],yil:['Bekledikçe değerlenir','i',m=>m+' bekledikçe değerlenir. Acele etme.','Her gün biraz değerlenir, yirmi güne kadar.']};
Object.assign(IK,{blk9:'<path d="M3 12c4-6 10-6 14 0-4 6-10 6-14 0zM17 12l4-4v8z"/>',kok9:'<path d="M7 21c-3-4 3-6 0-10s3-5 0-8M13 21c-3-4 3-6 0-10s3-5 0-8M19 21c-3-4 3-6 0-10"/>',kir9:'<path d="M6 3h12l-2 8a4 4 0 0 1-8 0zM12 15v5M8 21h8M11 3l2 4-2 3"/>',bay9:'<path d="M12 7v5l3 2"/><circle cx="12" cy="12" r="8.500"/>',par9:'<path d="M12 3l2.300 6.700L21 12l-6.700 2.300L12 21l-2.300-6.700L3 12l6.700-2.300z"/>',agr9:'<path d="M5 20h14l-2-11H7zM9 9a3 3 0 1 1 6 0"/>',yil9:'<path d="M4 17l5-5 4 3 7-8M15 7h5v5"/>'});
function yer9(m){return HU9[m]==='par'?.5:HU9[m]==='kok'?.25:1}
/* malın o günkü tazeliği: satış değerine çarpan */
function taz9(m){const x=G.mal[m],h=HU9[m];if(x&&h==='blk')return kl(1.12-mvSaat(x)/48*.75,.3,1);if(!x||h!=='bay'&&h!=='yil')return 1;const d=G.gun-(x.dg??G.gun);return h==='bay'?kl(1-(d-3)*.08,.45,1):1+Math.min(20,Math.max(0,d))*.012}
/* listedeki küçük etiket; satarken bayatlama/değerlenme yüzdesi de */
function hr9(m,al){const h=HU9[m];if(!h)return'';const t=al?1:taz9(m),y=Math.round((t-1)*100),q=HM9[h];return'<i class="hr9 '+(y?y<0?'k':'i':q[1])+'">'+ik(h+'9',14)+(y?(y<0?'Bayat −':'Değer +')+'%'+abs(y):q[0])+'</i>'}
function hp9(m){const h=HU9[m];if(!h)return'';const x=G.mal[m],sm=h==='kir'?Math.min(x.n,x.sm||0):0;return'<p>'+hr9(m)+' '+(m==='porselen'?'Düz yoldan götür ya da keçeye sar.':HM9[h][3])+(sm?' '+(sm>=x.n?'Hepsi':sm+' yükü')+(m==='porselen'?' keçeye':' samana')+' sarılı.':'')+'</p>'}
/* alırken: her huy ilk seferinde bir kere anlatılır, kırılgan için saman sorulur */
async function sar9(m,n){const h=HU9[m];if(!h||rhVar())return;const ad=MAL[m].ad;if(h!=='kir'){if(!(G.hu9??={})[h]){G.hu9[h]=1;haber(HM9[h][2](ad),'#ffe29a')}return}
 const x=G.mal[m],f=Math.max(1,Math.round(n*MAL[m].f*.05));(G.hu9??={}).kir=1;if(m==='porselen')return mvKece(n);const c=await kart(ad+' kırılgan','Dağ yolunda develer sallanır. '+n+' yükü samana saralım mı?',[['Samana sar',cips(cip('−'+f,'k','altin'),cip('Kolay kırılmaz','i')),'nar',G.altin<f],['Böyle yükle',cip('Yolda kırılabilir','k'),'alt']]);if(c)return;kazan(-f);gid9('yol',f);x.sm=Math.min(x.n,(x.sm||0)+n);ses('vur');kaydet()}
/* ---------- yolda ---------- */
/* balonda: kırılgan yükün varsa yolun hâli */
function yl9(){if(!H.yol||!kirL9().length)return'';if(H.yol!==yl9.y){yl9.y=H.yol;let t=0;for(let i=1;i<H.yol.length;i++){const d=Math.hypot(H.yol[i][0]-H.yol[i-1][0],H.yol[i][1]-H.yol[i-1][1]);t+=d*ser9(...H.yol[i])}yl9.o=t*.0016}return yl9.o>.14?'<u class="k">Yol sarp, mal kırılır</u>':yl9.o>.06?'<u class="k">Yol biraz sarsar</u>':'<u>Yol düz</u>'}
const kirL9=()=>Object.keys(G.mal).filter(m=>HU9[m]==='kir'&&G.mal[m].n>0),
 /* yolun sertliği: iki yanında dağ olan yol sarsar, ova sarsmaz */
 ser9=(x,z)=>{let s=0;for(let q=0;q<8;q++)s+=Math.max(0,yk(x+sin(q*.785)*6,z+cos(q*.785)*6)-1);return .25+Math.min(1.4,s/8)*4+(yukN()>yukM()?.5:0)};
const smK=m=>m==='porselen'?.02:.12;
function kiril9(m){const x=G.mal[m];if(!x)return;x.sm=Math.min(x.sm||0,x.n);const a=x.n-x.sm;if(x.sm&&Math.random()<x.sm*smK(m)/(x.sm*smK(m)+a))x.sm--;x.n--;gid9('kir',x.f);if(x.n<=0)delete G.mal[m];ses('kotu');KAM.sar=.18;pop('Şangır! 1 yük '+kc(MAL[m].ad)+' kırıldı','#ff9aa8');hud()}
{const _a=haritaAdim;haritaAdim=function(dt){const x=G.x,z=G.z,g=H.git&&mod==='harita';_a(dt);if(!g||mod!=='harita'||kilit||rhVar())return;const l=kirL9();if(!l.length)return;const d=Math.hypot(G.x-x,G.z-z);if(!d||d>6)return;const s=d*ser9(G.x,G.z)*.0016;for(const m of l){const q=G.mal[m],sm=Math.min(q.sm||0,q.n);if(Math.random()<s*(q.n-sm+sm*smK(m))){kiril9(m);break}}}}
/* parlak mal: haydut daha uzaktan görür */
const parD9=()=>Object.keys(G.mal).reduce((a,m)=>a+(HU9[m]==='par'?G.mal[m].n*MAL[m].f:HU9[m]==='kok'?G.mal[m].n*MAL[m].f*1.8:0),0);
function parK9(){return Math.min(14,parD9()/60)}
/* ağır mal: yük içindeki payına göre yavaşlatır */
const agr9=()=>{const t=yukM();return t?Math.min(1,Object.keys(G.mal).reduce((a,m)=>a+(HU9[m]==='agr'?G.mal[m].n:0),0)/t):0};
{const _h=hizH;hizH=()=>_h()*(1-.22*agr9())}
