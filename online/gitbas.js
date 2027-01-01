/* Haritada yola çıkış: dokunulan yerin üstünde balon açılır, içinde Git. Aynı yere ikinci dokunuş da yola çıkarır.
   Şehirde kapıdan yürüyüp geçince düğmesiz çıkılır. */
const gtAyni=(a,b)=>a&&b&&(a.g||b.g?a.g===b.g:Math.hypot(a.x-b.x,a.z-b.z)<(a.s||a.y||a.ky||a.yr!=null?.6:2.4));
{const _h=hedefSec;hedefSec=function(o,...r){if(!gtAyni(H.hedef,o))H.bil=0;return _h(o,...r)}}
/* oyuncunun kendi dokunuşu */
function hedefTik(o){if(H.hedef&&!H.git&&H.yol&&gtAyni(H.hedef,o))return EY.git();hedefSec(o)}
const HGT=(()=>{const e=document.createElement('div');e.id='hgt';e.hidden=true;$('etk').after(e);return e})();
const gtVar=()=>!H.kamp&&mod==='harita'&&!kilit&&H.hedef&&H.yol&&!H.git&&$('panel').hidden&&!GR&&!KG;
function gtCiz(){if(!gtVar()){HGT.hidden=true;return}const o=H.hedef,s=o.s&&SEH[o.s]&&G.ulke[o.s]?o.s:0,h=`<button class="ad"${s?' data-a="hbil" aria-label="Şehrin durumu"':' disabled'}>${s?arma(G.ulke[s],26):''}<span><b>${o.ad}</b><small>${o.uz}${G.p.yol?`<u>%${G.p.yol*5} hızlısın</u>`:''}${s?ky9(s):''}${yl9()}${hlYol()}${mvYol()}</small>${s?mvUP(s):''}</span></button>${B('git','Git','class="nar"')}<button data-a="hdk" class="kp" aria-label="Vazgeç">✕</button><i></i>`;
 if(HGT.v!==h){HGT.v=h;HGT.innerHTML=h;HGT.classList.remove('yn');void HGT.offsetWidth;HGT.classList.add('yn')}HGT.hidden=false;gtYer()}
/* balon hedefin üstünde durur; hedef ekran dışındaysa kenarda bekler, düğmelerin üstüne binmez */
function gtYer(){if(HGT.hidden)return;if(!gtVar()){HGT.hidden=true;return}const o=H.hedef,q=o.g||o,p=izdus(q.x,yk(q.x,q.z)+(o.s?6.6:3.6),q.z),w=HGT.offsetWidth,h=HGT.offsetHeight,dar=EKW-136<w,sl=dar?8:70,sg=dar?8:66;
 let X=p[0],Y=p[1];if(!p[2]){X=EKW-X;Y=EKH}const sag=$('sag').children.length?$('sag').offsetTop-14:EKH-16;
 const x=kl(X,sl+w/2,Math.max(sl+w/2,H.bil&&EKH<520?$('sag').offsetLeft-10-w/2:EKW-sg-w/2)),y=kl(Y,(dar?250:112)+h,Math.max(130+h,H.bil?sag:EKH-16)),uz=abs(x-X)>w/2-16||abs(y-Y)>3;HGT.classList.toggle('uz',uz);HGT.style.setProperty('--u',(X-x)+'px');HGT.style.transform=`translate(${(x-w/2).toFixed(1)}px,${(y-h).toFixed(1)}px)`}
{const _h=hud;hud=function(...a){const r=_h(...a);if(G&&P)gtCiz();return r}}
{const _e=etkYer;etkYer=function(){_e();if(VPs)gtYer()}}
EY.hbil=()=>{H.bil=H.bil?0:1;ses('tik');hud()};
/* ---------- kapıdan yürüyerek çıkış ---------- */
const KPZ=37.2;let YURC=0;
{const _c=cikBas;cikBas=async function(){if(YURC&&(G.kg8?.c||0)>0)return;return _c()}}
async function kapiGec(){YURC=1;P.w=0;try{await sehirCik()}finally{YURC=0;/* vazgeçtiyse kapının içine, yüzü çarşıya */if(mod==='sehir'&&!KG){P.z=31.5;P.x=0;P.ry=PI;P.w=0;KAM.zip=1;hud()}}}
{const _s=sehirAdim;sehirAdim=function(dt){_s(dt);if(mod==='sehir'&&P.z>KPZ&&!YURC&&!kilit&&!KG&&!KL&&!GR&&!ACS&&!TVS&&!BKS&&!IC&&$('panel').hidden)kapiGec()}}
