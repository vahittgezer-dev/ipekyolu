/* Savaş kamerası (3101H). Yön tuşlarının gidilen yöne göre çalışması 3101M'de kullanıcının isteğiyle kalktı: yön yine kameraya göre (meydansv.js meyYon, meyBak; oyun.js yuru) */
/* savaşta bakış: P.el .26 olağan, aşağısı ufka doğru, yukarısı tepeden */
const srKam=(b,y,D)=>{const u=kl((.3-P.el)/.6,0,1),e=P.el>.3?.56+(P.el-.3)*1.1:lp(.56,.1,u),a=P.az,i=lp(4.6,11,u),E=[b.x+sin(a)*D*cos(e),y+D*sin(e)+1,b.z+cos(a)*D*cos(e)];E[1]=Math.max(E[1],meyY(E[0],E[2])+1.5);return[E,[b.x-sin(a)*i,y+lp(.6,4.2,u),b.z-cos(a)*i]]};
{const _a=adim;adim=function(dt){_a(dt);if(mod!=='meydan'&&P?.el<.04)P.el=.04}}
