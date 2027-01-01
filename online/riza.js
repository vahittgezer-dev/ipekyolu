/* Çömlekçi Rıza ile şehirde tanışma: ilk satıştan sonra yanına yürür, derdini anlatır, köye davet edilir.
   K.rz 1 olunca söz verilmiştir: istediği alınırsa köye gelir */
let RZA=null,RZT=0;const rzOlur=()=>{const K=G?.kyn;return K&&!SHD&&mod==='sehir'&&G.sehir===K.s&&K.sir===1&&K.bk==null&&K.sat>0&&!K.rz&&kynAn()>(K.rzt||0)&&!IC&&!GR&&!KG};
function rzAdim(dt){if(RZA?.git){const r=RZA;r.v=.9;r.x+=sin(r.ry)*3.4*dt;r.z+=cos(r.ry)*3.4*dt;r.f+=dt*9;const o={x:r.x,z:r.z};carp2(o,.5);plSinir(o,.5);r.x=o.x;r.z=o.z;if(KAM.Z>r.git||mod!=='sehir')RZA=null;return}
 if(!rzOlur()){if(!RZA?.kn){RZA=null;RZT=0}return}if(kilit||KL||!$('panel').hidden)return;
 if(!RZA){RZT+=dt;if(RZT<1.6)return;const q=frNokta(7,12)||frNokta(4,8)||[P.x+2.4,P.z-2.4];RZA={x:q[0],z:q[1],ry:0,f:0,v:1,t:0};hud();return}
 const r=RZA,dx=P.x-r.x,dz=P.z-r.z,d=Math.hypot(dx,dz);r.t+=dt;r.ry=Math.atan2(dx,dz);if(d<2.2||r.t>9){rzKonus();return}r.v=1;r.x+=dx/d*4*dt;r.z+=dz/d*4*dt;r.f+=dt*10;const o={x:r.x,z:r.z};carp2(o,.5);plSinir(o,.5);r.x=o.x;r.z=o.z}
async function rzKonus(){const r=RZA,K=G.kyn,A=KYA[1],ist=kynMAd(...kynIst(1)[0]);r.kn=1;kilit++;if(Math.hypot(r.x-P.x,r.z-P.z)>3.2){const q=frNokta(1.9,2.6);if(q)[r.x,r.z]=q}r.v=0;r.ry=Math.atan2(P.x-r.x,P.z-r.z);P.ry=r.ry+PI;P.w=0;KN={id:'riza',ad:A.ad,nx:r.x,nz:r.z,ry:r.ry,r:3};konusT=KAM.Z+3;kilit--;
 await kart(A.ad,`“O halılar ${kynP().ad} işi mi? Ben Rıza, çömlekçiyim. Dört kişiyiz, bir çadırdayız. Çadır delik, yıldızları içeriden sayıyoruz.”`,[['Niye bir köye yerleşmiyorsun?']]);konusT=KAM.Z+3;
 const c=await kart(A.ad,`“Kim alır ki bizi? Çadırı kapatmaya ${ist} lazım. Bana bir de toprak lazım, çömleğin yarısı o.”`,[['Köyüme gel, toprak bol','','nar'],['Şimdi olmaz','','alt']]);konusT=KAM.Z+3;
 if(!c){K.rz=1;K.bk=1;const tm=kynTam(1);await kart(A.ad,tm?'“Kumaş sende varmış bile! Tamam, köyüne geliyorum. Çadırı toplayayım, kuyunun başında buluşuruz.”':`“Tamam. ${ist[0].toUpperCase()+ist.slice(1)} alırsan köyüne geleyim. Sen al, ben çadırı toplarım, kuyunun başında buluşuruz.”`,[['Anlaştık']]);ses('zafer');r.git=KAM.Z+5}
 else{K.rzt=kynAn()+6e5;await kart(A.ad,'“Olsun. Ben buralardayım, çadır da delik, kaçamayız.”',[['Görüşürüz']]);r.git=KAM.Z+5}
 r.kn=0;r.ry+=PI;KN=null;hud();kaydet()}
{const _s=sehirAdim;sehirAdim=function(dt){_s(dt);rzAdim(dt)}}
{const _c=sehirCiz;sehirCiz=function(...a){const o=_c(...a);if(RZA&&!GR&&!KG){const r=RZA,A=KYA[1],kn=r.kn&&KAM.Z<konusT,Z=KAM.Z,y=rel(r.x,r.z);koylu(r.x,0,r.z,r.ry,3,{k:A.k,b:'t',kad:false,f:r.f,w:r.v*.9,konus:kn,...(r.kn?{kol:kn?-.9+sin(Z*2.4)*.35:-.4,dir:-1,kol2:-.4,dir2:-1}:{})});ANK=y;const m=nd(I,r.x-sin(r.ry)*.42,1.02,r.z-cos(r.ry)*.42,.12,r.ry);ek('kap',nd(m,0,-.4,0),.62,.86,.46,0x9a7a4a,12);ek('kase',nd(m,0,.42,0),.42,.3,.42,0xb0613a,15);ANK=null}return o}}
