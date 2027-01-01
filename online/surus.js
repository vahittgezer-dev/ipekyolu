/* Sürüş ve kamera (3101H): klavyede yön tuşları kameraya değil atın gittiği yöne göre çalışır. Sağa basılı tutunca döner, bırakınca o yönde gider; kamera arkasına geçer.
   Fareyle bakınca ileri tuşu bakılan yöne götürür. Geri (S) kamerayı çevirmez, geri çekilirken önün görünür */
const SRSK={r:0,k:'0,0',s:0,t:0};
function srRef(az,hd,kx,ky,t){const k=kx+','+ky,dt=kl(t-SRSK.t,0,.05);SRSK.t=t;if(LOOK.id!==null&&KAM.Z-(LOOK.son??-9)<.3)SRSK.r=az;else if(k!==SRSK.k)SRSK.r=ky>0||SRSK.s?az:hd-PI;else if(ky>0)SRSK.r=az;SRSK.k=k;if(kx||ky)SRSK.s=ky>0;else if(SRSK.s&&Math.abs(Math.atan2(sin(hd+PI-az),cos(hd+PI-az)))<.5)SRSK.s=0;if(kx&&ky<=0)SRSK.r-=kx*(ky?1.05:.7)*dt;return SRSK.r}
const srTus=()=>[(TUS.d?1:0)-(TUS.a?1:0),(TUS.s?1:0)-(TUS.w?1:0)],srGer=(g,y)=>Math.atan2(sin(g),cos(g));
{const _y=meyYon;meyYon=function(){const[kx,ky]=srTus(),T=S.T[0],hd=T.hz>.6&&T.yx!=null?Math.atan2(T.yx,T.yz):T.ry,r=srRef(P.az,hd,kx,ky,S.t);if(!kx&&!ky)return _y();const a=Math.atan2(kx,ky)+r;return[sin(a),cos(a)]}}
/* kamera takımın arkasına yumuşakça geçer */
meyBak=function(b,dt){const[kx,ky]=srTus(),kl9=kx||ky;if(LOOK.id!==null||KAM.Z-(LOOK.son??-9)<(kl9?1.1:2.5)||b.olu||S.bit)return;dt=Math.min(dt,.05);if(b.hz>.6){if(ky>0)return;const g=srGer(Math.atan2(b.yx,b.yz)+PI-P.az);if(kl9)P.az+=kl(g*1.9,-1.9,1.9)*dt;else if(Math.abs(g)<2.3)P.az+=kl(g*1.1,-1.2,1.2)*(1-Math.abs(g)/2.6)*dt;return}if(ky>0)return;const e=srGer(b.ry+PI-P.az);if(Math.abs(e)>.08)P.az+=kl(e*1.5,-1.7,1.7)*dt};
/* savaşta bakış: P.el .26 olağan, aşağısı ufka doğru, yukarısı tepeden */
const srKam=(b,y,D)=>{const u=kl((.3-P.el)/.6,0,1),e=P.el>.3?.56+(P.el-.3)*1.1:lp(.56,.1,u),a=P.az,i=lp(4.6,11,u),E=[b.x+sin(a)*D*cos(e),y+D*sin(e)+1,b.z+cos(a)*D*cos(e)];E[1]=Math.max(E[1],meyY(E[0],E[2])+1.5);return[E,[b.x-sin(a)*i,y+lp(.6,4.2,u),b.z-cos(a)*i]]};
{const _a=adim;adim=function(dt){_a(dt);if(mod!=='meydan'&&P?.el<.04)P.el=.04}}
