/* Köyden çıkan kervan (3101I): önde kervanbaşı, ipiyle hayvanlar, iki yanda askerler. Önce sana el sallar, sonra yola düşer ve köyden çıkana kadar yürür */
let KVCK=null;
function kvcBas(k){if(!k||!kynBu()||YR.kus)return;/* köyün kapısından çıkan yolu izler */const yl=(kynP().kd?.yol?.[0]?.n||[]).filter(q=>q[1]>=7&&q[1]<=130),L=yl.length>2?yl.map(q=>[q[0],q[1]]):[[1.5,8],...khYol(1.5,8,4,115)],U=[0];for(let i=1;i<L.length;i++)U.push(U[i-1]+Math.hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]));KVCK={k,z:KAM.Z,L,U,hay:k.hay.slice(0,6),as:k.as.slice(0,12),yk:[...Object.keys(k.mal||{})].map(m=>MAL[m]?.c).filter(c=>c!=null)}}
function kvcYer(q,s){const{L,U}=q;let i=1;while(i<L.length-1&&U[i]<s)i++;const a=L[i-1],b=L[i],d=U[i]-U[i-1]||1,t=(s-U[i-1])/d;return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]}
function kvcCiz(){const q=KVCK,Z=KAM.Z,t=Z-q.z,D=2.2,v=2.3,s0=Math.max(0,t-D)*v,w=t>D?.85:0,bas=q.k.bs>=0?KYA[q.k.bs]:null;
 if(s0>q.U.at(-1)||t>70){KVCK=null;return}
 const nok=(s,y=0)=>{const a=kvcYer(q,s-.7),b=kvcYer(q,s+.7),p=kvcYer(q,s),r=Math.atan2(b[0]-a[0],b[1]-a[1]);return[p[0]+cos(r)*y,p[1]-sin(r)*y,r]},uz=p=>Math.hypot(p[0]-P.x,p[1]-P.z)>95;
 const b=nok(s0);if(!uz(b)){const el=t<D,r=el?Math.atan2(P.x-b[0],P.z-b[1]):b[2];koylu(b[0],yk(b[0],b[1]),b[1],r,bas?.gr??(bas?q.k.bs+2:4),{k:bas?.k??0x2f6d5c,b:bas?bas.b||(bas.kad?undefined:'s'):'s',kad:!!bas?.kad,f:s0*2.9,w,...(el?{kol:-2.6+sin(Z*8)*.35,dir:-.3}:{kol2:-.5,dir2:-.6})})}
 let on=b;q.hay.forEach((h2,i)=>{const p=nok(s0-2.6-i*3.3);if(!uz(p)){const y=yk(p[0],p[1]),f=s0*1.9+i,yu=q.yk.length?[0,1,2,3].map(j=>q.yk[(i+j)%q.yk.length]):[];if(devMi(h2)){yu.can=1;yu.o=ORT[G.gy.ortu][1];yu.r=hayTuy(h2,i);deve(p[0],y,p[1],p[2],f,w,yu,HAYV[h2.t].b||1,0)}else hayDig(h2,i,p[0],y,p[1],p[2],f,w,hayTuy(h2,i),0,yu);
  ipS([on[0]-sin(on[2])*.2,yk(on[0],on[1])+1,on[1]-cos(on[2])*.2],[p[0]+sin(p[2])*1.35,y+1.75,p[1]+cos(p[2])*1.35],.14,5,.03,0xe8cf96)}on=p});
 q.as.forEach((a,i)=>{const m=ASKT[a.t].m,p=nok(s0-1.9-(i>>1)*2.7,(i&1?1:-1)*(m?2.5:2.05));if(uz(p))return;const y=yk(p[0],p[1]),f=s0*2.9+i*1.3;if(m)atli(p[0],y,p[1],p[2],f*.7,w*.7,{...askO(a),e:'miz',kol:-.7},ASKT[a.t].dv?'deve':0x3a221a);else insan(p[0],y,p[1],p[2],{...askO(a),e:askE(a),ten:a.ad.length%4,f,w,kol:-.7})})}
{const _c=yerCiz;yerCiz=function(){if(KYNG){KYNG=null;kvcBas(G.kyn?.kv.at(-1))}_c();if(KVCK){if(!kynBu()||YR.kus)KVCK=null;else kvcCiz()}}}
/* emri tekrarlayan kervan köyden yeniden çıkarken de görünsün */
{const _y=emYolaKoy;emYolaKoy=function(k,ilk){const r=_y(k,ilk);if(r&&!ilk&&!EMS&&kynAn()-k.t0<5e3&&mod==='yer'&&kynBu())kvcBas(k);return r}}
