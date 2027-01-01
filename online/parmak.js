/* Parmak takibi: tarayıcı bazen parmağın kalktığını haber vermez (bildirim, uygulama değiştirme, sayfa geçişi). Kalmış parmak
   yönü çevirmeyi ve haritada yakınlaştırmayı kilitliyordu. Ekranda hiç parmak yokken ya da ilk parmak değerken defter temizlenir. */
function prTemiz(){if(JOY.id!==null&&JOY.id!==undefined){JOY.x=JOY.y=0;joyKoy(0,0);const s=$('joy').style;s.left=s.right=s.top=s.bottom=''}JOY.id=null;LOOK.id=null;PIN.clear();if(typeof KKP!=='undefined')KKP.clear()}
addEventListener('pointerdown',e=>{if(e.isPrimary&&e.pointerId!==990&&PIN.size)prTemiz()},true);
for(const t of['touchend','touchcancel'])addEventListener(t,e=>{if(!e.touches.length)setTimeout(()=>{if(PIN.size)prTemiz()},0)},{passive:true,capture:true});
addEventListener('blur',prTemiz);document.addEventListener('visibilitychange',()=>{if(document.hidden)prTemiz()});
/* köyde ve şehirde iki parmak: kamera yaklaşır, uzaklaşır */
{let a0=0;cv.addEventListener('pointermove',e=>{if(mod!=='yer'&&mod!=='sehir'||kilit||PIN.size!==2||JOY.id!==null||!PIN.has(e.pointerId)||!$('panel').hidden||typeof KKR!=='undefined'&&KKR){a0=0;return}LOOK.id=null;const[p,q]=[...PIN.values()],a=Math.hypot(p[2]-q[2],p[3]-q[3]);if(a0>10)P.uz=kl((P.uz||1)*a0/a,.6,1.45);a0=a})}
