/* Yerleşim (3101U): şehre sonradan konan herkes (berber, tacir, haritacı, hırdavatçı, depo, mezat, turnuva, okçu) aynı kurala uyar.
   Kural: tezgâhın ve kapının önü boş kalır, iki kişi dip dibe durmaz. Yeni biri eklenirken yeri elle yazılmaz, ynBul ile aranır ya da bulucusu ynYasak'a sorar. */
const YNON={K:[4,8.5],B:[4,8.5],Z:[4,8.5],M:[4,8.5],terzi:[2.6,6],han:[2.6,6],ahir:[3.4,6],kisla:[3.4,6],divan:[3.2,7]};/* yarım genişlik, öne uzunluk */
/* noktanın bir tezgâhın ya da kapının önüne düşüp düşmediği; pay: kendi yarım genişliği */
/* şehir kapısından çeşmeye inen yolun ortası: kimse oraya dikilmez (turnuva alanı hariç) */
const ynOrta=(x,z,pay=1)=>z>Math.min(6,CSM[1]+4)&&abs(x)<1.4+pay;
function ynYasak(x,z,pay=1){for(const y of YER){const o=YNON[y.id]||(y.duk||y.zn?[2,4.5]:0);if(!o)continue;const dx=x-y.nx,dz=z-y.nz,s=sin(y.ry),c=cos(y.ry),v=dx*s+dz*c,u=dx*c-dz*s;if(abs(u)<o[0]+pay&&v>-2&&v<o[1]+pay)return true}return false}
const ynGecici=y=>y.tc||y.ol||/^(berber|tel|kbs|kusur|okcu|haritaci|ham8|depo8|mezat|turnuva)$/.test(y.id);
function ynUygun(x,z,id,ar,sabit,ek){if(PS){if(planAc(x,z)<1.7)return false}else if(abs(x)>25||z<-15||z>31)return false;
 if(ynYasak(x,z)||ynOrta(x,z)||Math.hypot(x-CSM[0],z-CSM[1])<5.6)return false;
 for(const y of YER){if(y.id===id||sabit&&ynGecici(y))continue;const ky=y.ky||!(y.r>0);if(Math.hypot(y.nx-x,y.nz-z)<(ky?3:ar))return false}
 if(PS){for(const k in PS.olay||{})if(Math.hypot(PS.olay[k][0]-x,PS.olay[k][1]-z)<ar)return false;if(PS.kus&&Math.hypot(PS.kus[0]-x,PS.kus[1]-z)<ar)return false;for(const o of[PS.gp,PS.iz,PS.gc,PS.sk,PS.soh,PS.fn])for(const q of Object.values(o||{}))if(Math.hypot(q[0]-x,q[1]-z)<2.6)return false;
  for(const q of[PLT?.kbs,PLT?.fry])if(q&&Math.hypot(q[0]-x,q[1]-z)<ar)return false;if(ek&&ek.some(([a,b])=>planAc(x+a,z+b)<.9||ynYasak(x+a,z+b,.6)))return false}
 return true}
/* eski yeri uygunsa orada kalır, değilse en yakın uygun yer; yolun ortası yerine kenarını sever */
function ynBul(x0,z0,id,sabit,ek){for(const ar of[6,5,4.4]){if(ynUygun(x0,z0,id,ar,sabit,ek))return[x0,z0];let b=null,m=1e9;for(let x=x0-26;x<=x0+26;x+=.8)for(let z=z0-34;z<=Math.min(30,z0+14);z+=.8){let p=Math.hypot(x-x0,z-z0);if(p>=m)continue;if(PS)p+=Math.max(0,-plSdf(x,z)-3)*.7;if(p>=m||!ynUygun(x,z,id,ar,sabit,ek))continue;m=p;b=[x,z]}if(b)return b}return null}
const ynBak=(x,z)=>{const c=PS?plYon9(x,z):[0,z+6];return Math.hypot(c[0]-x,c[1]-z)<.3||c[0]===P.x&&c[1]===P.z?Math.atan2(-x,8):Math.atan2(c[0]-x,c[1]-z)};
{const _s=sehirYer;sehirYer=function(s){_s(s);if(GR||KG&&!G.sehir)return;if(PS&&typeof gmEvler==='function')gmEvler();
 const b=YER.find(y=>y.id==='berber');if(b){const q=ynBul(b.nx,b.nz,'berber',1);if(q){if(q[0]!==b.nx||q[1]!==b.nz){b.nx=q[0];b.nz=q[1];b.ry=ynBak(...q)}if(PS)PS.yer={...PS.yer,berber:[b.nx,b.nz,b.ry]}}}
 for(const y of YER){if(!y.tc&&y.id!=='bulan')continue;const q=ynBul(y.nx,y.nz,y.id,0,y.tc?[[3,-2.4],[2,-1.2]]:0);if(q&&(q[0]!==y.nx||q[1]!==y.nz)){y.nx=q[0];y.nz=q[1];y.ry=ynBak(...q)}}}}
/* depo ilk konduğu yerde kalır, şehre her girişte yer değiştirmez; turnuva ya da biri üstüne gelirse o gün yana kayar */
const ynDepo=()=>{const q=G.dp?.s===G.sehir&&G.dp.yr;return q&&yAcik(q[0],q[1])&&yAcik(q[0],q[1]+2.4)&&!YER.some(y=>y.r>0&&y.id!=='depo8'&&Math.hypot(y.nx-q[0],y.nz-q[1])<3.6)&&!KUT.some(k=>k.tv&&abs(q[0]-k[0])<k[2]+3&&abs(q[1]-k[1])<k[3]+3)?q:null};
/* depo sonra konacaksa yerini boş tut */
const ynDepoYan=(x,z)=>G.dp?.s===G.sehir&&G.dp.yr&&Math.hypot(G.dp.yr[0]-x,G.dp.yr[1]+.6-z)<5.4;
