/* Köyde yön: kapılı yapılar yola bakar, kapıdan yola patika iner, kurarken kapının yeri okla görünür. kyYuz ve kyYakYol koygor.js'te */
const kyKapili=q=>q.ev||q.m!=null||!!q.t&&!KYKPS.has(q.t)&&!['sus','agac','ufak'].includes(KKY[q.t]?.[5]),
 KYKPS=new Set(['kazik','bahce','ates','fener','kuyu','cesme','golge','kule','ari','agil','tezgah','heykel','havuz','tak','gunes']);
const kyKap=q=>{const R=(q.t?PAR[q.t]?.r:3)||3,k=R*.8;return[q.x+sin(q.r)*k,q.z+cos(q.r)*k]};
/* kapıdan yola: yol önünde kalıyorsa oraya kadar, değilse kısa bir eşik */
function kyPatiYap(q){const[a,b]=kyKap(q),m=Math.hypot(q.x-1,q.z-5),y=kyYakYol(q.x,q.z),s=sin(q.r),c=cos(q.r);let h2=y&&[y.x,y.z];if(m<(y?y.u:19)+5&&m<19)h2=[1+(a-1)/m*4,5+(b-5)/m*4];if(h2){const X=h2[0]-a,Z=h2[1]-b,d=Math.hypot(X,Z);if(d<17&&(X*s+Z*c)>d*.55){const e=Math.min(2,d*.5);return[[a,b],[a+s*e,b+c*e],h2]}}return[[a,b],[a+s*2.4,b+c*2.4]]}
const kyYapilar=p=>[...(p.ev||[]),...p.parca.filter(q=>kyKapili(q)&&!q.yan)],kyPatika=p=>[...kyYapilar(p).map(kyPatiYap),[[KYDP[0]-2.6,KYDP[1]],[5,3]]];
function kyOk(Y,R){const L=kyPatiYap(Y),Z=KAM.Z,[a,b]=[Y.x+sin(Y.r)*(R+.9),Y.z+cos(Y.r)*(R+.9)];kkSer(L,1,0xffe07a,.1);for(let i=0;i<2;i++){const u=((Z*.8+i*.5)%1)*1.5,x=a+sin(Y.r)*u,z=b+cos(Y.r)*u;for(const e of[-1,1])ek('kutu',nd(I,x-cos(Y.r)*e*.42,yk(x,z)+.34,z+sin(Y.r)*e*.42,0,Y.r+e*.8),1.25,.14,.34,0xffc52e,6)}}
/* çapraz duran eski yapılar bir kere yola çevrilir, yeni yapı gelince patikası çizilir */
let KYYS='';
setInterval(()=>{if(!G?.kyn||SHD||GR||MNU||window.KYT||!kynBu()||BG[0]!==3||!KYYL.length||YR.kus)return;const p=YR.pl;let d=0;
 if(!p.dz12){p.dz12=1;for(const q of kyYapilar(p)){const r=kyYuz(q.x,q.z);if(Math.abs(r-(q.r||0))<.02)continue;const e=(p.ev||[]).includes(q),A=e&&G.kyn.al.find(a=>{const c=evOn(q);return Math.hypot(a.x-c[0],a.z-c[1])<2});q.r=r;d=1;if(A)kyOnu(A,q)}}
 const s=kyYapilar(p).map(q=>[q.x,q.z,q.r]).join()+KYYL.length;if(s!==KYYS||d){KYYS=s;kyZemin(p);durK='';if(d){KHSN='';KHN=null;nokKur();etkKur();kaydet()}}},1000);
