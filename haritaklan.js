/* Klan yerleri, köy yerleri ve köprüler: büyük haritadaki görünüşleri, yazıları, dokununca çıkan kart */
/* köy yerleri: klan yerinin çevresinde dört, büyük şehrin çevresinde beş */
const KOYA=[];{const dolu=[...YERL,...KAY].map(q=>[q.x,q.z,3.6]),bul=(X,Z,n,r0,s)=>{let k=0;for(let i=0;i<40&&k<n;i++){const a=i*2.4+X,r=r0+(i%5)*.9,x=X+cos(a)*r,z=Z+sin(a)*r;if(!gecer(x,z)||yk0(x,z)<.2||yk0(x,z)>2.2||HY.dY[Math.round(z+129.5)*420+Math.round(x+209.5)]<2.8||dolu.some(o=>Math.hypot(o[0]-x,o[1]-z)<o[2]))continue;dolu.push([x,z,4.6]);KOYA.push({x,z,s});k++}};function yk0(x,z){return hr(x,z)}
for(const k of HY.K)bul(k.x,k.z,4,8,k.id);for(const s in HY.S)bul(...HY.S[s],5,11,s)}
function klYerCiz(k){const y=hr(k.x,k.z),B=BZ,m=nd(I,k.x,y,k.z),yuk=(x,z)=>hr(k.x+x,k.z+z)-y;
 /* taş halka ve açık kapısı */
 ek('sil',nd(m,0,-.55,0),6.3,.68,6.3,0xe6cfa0,1);ek('sil',nd(m,0,-.5,0),5.3,.67,5.3,k.t==='vaha'||k.t==='gecit'||k.t==='maden'?0xd9b27c:0xa9bf62,1);
 for(let i=0;i<16;i++){const a=i/16*2*PI;if(Math.abs(Math.atan2(sin(a),cos(a)))<.3)continue;const x=sin(a)*3.05,z=cos(a)*3.05;ek('kutu',nd(m,x,-.2,z,0,a),.72,.62+h(i+k.n)*.18,.42,i&1?0xf1e6cc:0xdccaa4,1)}
 for(const s of[-1,1])ek('kon',nd(m,s*1.15,-.2,2.95),.62,1.25,.62,0xf1e6cc,8);
 /* orta direk: sancak bekler */
 ek('sil',nd(m,0,0,0),1.5,.3,1.5,0xf1e6cc,8);ek('sil',nd(m,0,.2,0),.15,3.9,.15,0x7a5030,5);ek('kure',nd(m,0,4.1,0),.34,.34,.34,ALT,7);
 const p=(x,z)=>nd(m,x,yuk(x,z),z);BZ=m;
 if(k.t==='gecit'){for(const s of[-1,1]){k2('sil',s*1.7,0,-1.5,1,2.5,1,0xcbb08a,8);k2('siv',s*1.7,2.5,-1.5,1.2,.9,1.2,0xb8562a,4)}k2('kutu',0,1.3,-1.5,3,.55,.6,0xcbb08a,1);for(let i=0;i<4;i++)k2('kutu',-1.05+i*.7,1.85,-1.5,.34,.3,.6,0xf1e6cc,1)}
 else if(k.t==='vaha'){k2('sil',-1.2,.14,-.9,2.1,.06,1.7,0x3fb4c8,10);for(const[x,z]of[[-2.1,-1.5],[-.5,-1.9],[1.5,-1.4],[-2.2,.3]])htAgac(k.x+x,k.z+z,'palm',x*7+z,.95)}
 else if(k.t==='su'){k2('sil',-1.3,.1,-1.1,1.1,.75,1.1,0xf1e6cc,8);k2('sil',-1.3,.8,-1.1,.85,.08,.85,0x3fb4c8,10);for(const s of[-1,1])k2('sil',-1.3+s*.48,.5,-1.1,.09,1.3,.09,0x7a5030,5);k2('siv',-1.3,1.75,-1.1,1.6,.7,1.6,0xb8562a,4);htAgac(k.x+1.5,k.z-1.4,'top',3,1);htAgac(k.x+2,k.z+.5,'top',8,.8)}
 else if(k.t==='otlak'){for(let i=0;i<5;i++)k2('sil',-2+i*.9,.1,-1.9,.1,.75,.1,0x7a5030,5);for(const y2 of[.4,.7])k2('kutu',-.2,y2,-1.9,3.8,.07,.06,0x8a6038,5);for(const[x,z,r,c]of[[-1.3,-.9,.6,0x7a4a2a],[1.4,-.8,-1.2,0xe8dcc8]]){const q=nd(m,x,.15,z,0,r);ek('kap',nd(q,0,.35,-.4,1.57),.34,.85,.36,c,14);for(const a of[-1,1])for(const b of[-1,1])ek('sil',nd(q,a*.1,0,b*.27),.08,.42,.08,c);ek('kap',nd(q,0,.5,.32,.6),.2,.55,.22,c,14);ek('kap',nd(q,0,.88,.62,1.9),.17,.36,.18,c,14)}}
 else{for(const[x,z,r]of[[-1.5,-1.2,1.1],[-.7,-1.9,.8],[-2,-.3,.7]])ek('dag1',nd(m,x,0,z,0,x),r*1.5,r*1.7,r*1.4,0x8a7a72,118);ek('kem',nd(m,-1.35,.05,-.5),.7,.8,.3,0x24160f);for(let i=0;i<4;i++)ek('kure',nd(m,1.1+h(i)*.8,.2,-1.3+h(i+4)*.8,i),.34,.3,.34,[0x2f4fc0,0xb8693a,0x9aa6b0,0xe0b040][i],7)}
 BZ=B}
function kopCiz(k){const m=nd(I,k.x,.42,k.z,0,k.r),L=k.L+1.6,B=BZ;BZ=m;const T=0xe2c69a,n=9;
 for(let i=0;i<n;i++){const u=(i+.5)/n*2-1,y=.42*(1-u*u);k2('kutu',0,y-.5,u*L/2,2.7,.56,L/n+.06,i&1?T:0xd8b988,1);for(const s of[-1,1])k2('kutu',s*1.32,y,u*L/2,.26,.5,L/n+.04,0xf3e6c8,1)}
 for(const s of[-1,1]){for(const u of[-.26,.26])ek('kem',nd(m,s*1.37,-1.05,u*L,0,PI/2),L*.34,1.15,.08,0x3f7f92);for(const u of[-1,1]){k2('kutu',s*1.32,-.3,u*L/2,.5,1.2,.5,0xf3e6c8,1);k2('siv',s*1.32,.9,u*L/2,.6,.42,.6,0xb8562a,4)}}BZ=B}
{const _h=haritaKur;haritaKur=function(){_h();for(const k of HY.K)klYerCiz(k);for(const k of HY.kop)kopCiz(k);
 for(const q of KOYA){if(G.yr.some(p=>Math.hypot(p.x-q.x,p.z-q.z)<4))continue;const y=hr(q.x,q.z);for(let i=0;i<9;i++){const a=i*.698,x=q.x+cos(a)*1.45,z=q.z+sin(a)*1.45;kayaH(x,z,.13,i,0xf1e6cc)}ek('sil',nd(I,q.x,y-.1,q.z),.08,1.1,.08,0x7a5030,5);ek('kutu',nd(I,q.x,y+.62,q.z+.05,0,.2),.62,.36,.07,0xc9995c,5)}}}
/* sancaklar rüzgârda; yalnız yakındakiler */
{const _c=haritaCiz;haritaCiz=function(){_c();const Z=KAM.Z;for(const k of HY.K){if(Math.hypot(k.x-H.px,k.z-H.pz)>H.D*1.3+20)continue;const y=hr(k.x,k.z);for(let i=0;i<4;i++)ek('kutu',nd(I,k.x+.32+i*.42,y+2.75+sin(Z*3+i*.9+k.n)*.07*i,k.z+sin(Z*3+i*.9+k.n)*.09*i,0,cos(Z*3+i*.9+k.n)*.3),.45,1-i*.12,.05,i&1?0xfaf3e2:0xf0e4ca,12)}}}
const klnKart=k=>kart(k.ad,`${KLOZ[k.t][0]}. ${KLOZ[k.t][1]}. Klan şehri kurulacak yerlerden biri, klanlar gelince açılacak.`,[['Tamam']]);
{const _e=etkKur;etkKur=function(){_e();if(mod!=='harita')return;for(const k of HY.K){const b=document.createElement('button');b.className='et yer klny';b.innerHTML=`${k.ad}<small>${KLOZ[k.t][0]}</small>`;b.onclick=()=>{if(!kilit&&!kartC){ses('tik');klnKart(k)}};$('etk').append(b);ETK.push({x:()=>k.x,z:()=>k.z+3,y:()=>hr(k.x,k.z)-.2,b})}}}
