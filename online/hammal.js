/* Ham mallar ve aletler: demirden kabzaya, kumdan kazmaya hepsi alınıp satılır (e:'H', hırdavatçı tezgâhı). Üretim önce heybedekini kullanır */
Object.assign(MAL,{demir:{ad:'Kara demir',f:11,c:0x565c62,e:'H'},sucel:{ad:'Su çeliği',f:48,c:0x6f8296,e:'H'},kum:{ad:'Cam kumu',f:6,c:0xe2cfa0,e:'H'},kumtas:{ad:'Taş',f:6,c:0xcfa56a,e:'H'},mermer:{ad:'Mermer',f:17,c:0xe9e4da,e:'H'},kereste:{ad:'Odun',f:5,c:0x8a5a34,e:'H'},
 kabza:{ad:'Ceviz kabza',f:4,c:0x6b4428,e:'H'},kkemik:{ad:'Kemik kabza',f:10,c:0xeadfc4,e:'H'},kgumus:{ad:'Gümüş telli kabza',f:25,c:0x3a2a4a,e:'H'},kazma:{ad:'Kazma',f:95,c:0x8f9cab,e:'H'},kurek:{ad:'Kürek',f:34,c:0x8a7a6a,e:'H'},cekic:{ad:'Çekiç',f:72,c:0x6a7076,e:'H'}});
const HMALET={kazma:'kz',cekic:'ck'},HM8={tas:'kumtas',odun:'kereste'};
for(const m in MAL)if(MAL[m].e==='H')ANAM.push(m);
/* alet elinde sayılır: ya kendininki ya da heybedeki */
const al8S=k=>Math.max(al8()[k],G.mal[k==='kz'?'kazma':'cekic']?.n?1:0),kz7S=()=>Math.max(gzS().kz,G.mal.kurek?.n?1:0);
/* taş ve odun hem deve yükünde (G.ts) hem mal olarak durabilir */
const hamDus=(m,n)=>{const a=Math.min(n,G.ts?.[m]||0);if(a)G.ts[m]-=a;n-=a;const x=G.mal[HM8[m]];if(n>0&&x&&(x.n-=n)<=0)delete G.mal[HM8[m]]};
/* heybende varsa ondan düşer ve maliyetini döner, yoksa ustadan alınır */
const hmV=(m,n=1)=>(G.mal[m]?.n||0)>=n,hmF=(m,n=1)=>Math.ceil(MAL[m].f*1.25*n),hmAl=(m,n=1)=>{const x=G.mal[m];if(hmV(m,n)){const f=Math.round(x.f*n);if((x.n-=n)<=0)delete G.mal[m];return f}const f=hmF(m,n);kazan(-f);return f},hmY=(m,n=1)=>hmV(m,n)?`heybenden ${n} yük`:hmF(m,n)+' altın';
function hzCiz(m,z,h){const c=h.c;
 if(z==='demir'){for(const[x,y]of[[-.16,0],[.16,0],[0,.17]]){const n=nd(m,0,y,x);ek('kutu',n,1,.16,.27,koyu(c,y?1:.85),7);if(h.su)for(let i=0;i<6;i++)ek('kutu',nd(n,-.42+i*.165,.158,0,0,.45),.035,.012,.24,0xd6e2ea,7)}}
 else if(z==='dokuma'){ek('sil',m,.78,.07,.78,0x8a5a34,5);for(let i=0;i<6;i++)ek('sil',nd(m,0,.07+i*.09,0),i&1?.6:.64,.09,i&1?.6:.64,i&1?koyu(c,.9):c,h.t==='n'?7:12);ek('sil',nd(m,0,.61,0),.78,.07,.78,0x8a5a34,5);ek('sil',nd(m,0,.68,0),.14,.14,.14,0x6a4224,5)}
 else if(z==='tas'){ek('kutu',nd(m,0,0,0,0,.3,.05),.82,.46,.62,c,11);ek('kutu',nd(m,-.08,.42,0,0,.9,-.08),.5,.26,.46,koyu(c,.93),11);ek('kutu',nd(m,.46,0,.24,0,.5),.24,.2,.24,koyu(c,.85),11)}
 else if(z==='cam'){ek('siv',nd(m,0,-.06,0),1.05,.46,1.05,0xe2cfa0,14);ek('siv',nd(m,.3,-.04,.22),.55,.26,.55,0xd8c290,14);if(!h.kum)for(let i=0;i<7;i++){const a=i*2.4,r=i?.15+.03*i:0;ek('siv',nd(m,cos(a)*r,.24-r*.45,sin(a)*r,cos(a)*.4,a,sin(a)*.4),.2,i?.32:.5,.2,c,16)}}
 else{ek('sil',m,.72,.44,.72,0xb08a5a,12);ek('sil',nd(m,0,.42,0),.78,.09,.78,0x9a7446,12);for(let i=0;i<22;i++){const a=i*2.4,r=.075*Math.sqrt(i);ek('siv',nd(m,cos(a)*r,.6-r*.35,sin(a)*r,1.2,a,cos(a)*.6),.12,.2,.05,koyu(c,.8+(i%4)*.1),12)}}}

function alCiz(m,t){const n=nd(m,-.42,.1,0,0,.35,-1.2);ek('sil',n,.075,1.15,.075,0x7a5030,5);if(t==='kazma'){for(const q of[-1,1])ek('kon',nd(n,0,1.05,0,0,0,q*1.75),.15,.46,.11,0x9aa6b0,7);ek('kutu',nd(n,0,.97,0),.15,.15,.14,0x6a7076,7)}else if(t==='kurek'){ek('kutu',nd(n,0,1.05,0),.34,.42,.05,0x9aa6b0,7);ek('kure',nd(n,0,1.46,0),.34,.26,.05,0x9aa6b0,7);ek('kutu',nd(n,0,-.04,0),.24,.07,.08,0x5a3a20,5)}else{ek('kutu',nd(n,-.24,1,0),.5,.24,.24,0x7a848c,7);ek('kutu',nd(n,.2,1.02,0),.1,.2,.2,0xb0bac2,7)}}
const kb8Ciz=(m,k)=>{ek('kap',m,.9,.16,.6,0x7a1f3a,12);dmKabza(nd(m,-.05,.34,0,.5,.3,0,1.7),k)};
Object.assign(MODL,{demir(m){hzCiz(m,'demir',{c:0x7c858c})},sucel(m){hzCiz(m,'demir',{c:0x8fa6bc,su:1})},kum(m,c){hzCiz(m,'cam',{c,kum:1})},kumtas(m,c){hzCiz(m,'tas',{c})},mermer(m,c){hzCiz(m,'tas',{c})},
 kereste(m,c){for(const[x,y]of[[-.28,0],[0,0],[.28,0],[-.14,.24],[.14,.24]]){const n=nd(m,-.5,y+.14,x,0,0,-1.57);ek('sil',n,.27,1,.27,c,5);ek('sil',nd(n,0,1,0),.2,.012,.2,0xd9b07a,5)}},
 kabza(m){kb8Ciz(m,0)},kkemik(m){kb8Ciz(m,1)},kgumus(m){kb8Ciz(m,2)},kazma(m){alCiz(m,'kazma')},kurek(m){alCiz(m,'kurek')},cekic(m){alCiz(m,'cekic')}});
for(const[k,l]of Object.entries({demir:['(Çubuğu tezgâha bırakıyor. Tezgâh şikâyet ediyor.)'],sucel:['(Çeliği ışığa tutuyor. İçindeki dalga kıpırdıyor.)'],kum:['(Avucundan kum akıtıyor. “Bu bir gün şişe olacak,” diyor.)'],kumtas:['(Taşı getiriyor. Taş hiç acele etmiyor.)'],mermer:['(Mermeri okşuyor. Mermer soğuk davranıyor.)'],kereste:['(Odunu sırtından indiriyor, budağını gösterip özür diliyor.)'],kabza:['(Kabzayı avucuna veriyor. “Elin alışsın.”)'],kkemik:['(Kemik kabzayı siliyor, kime ait olduğunu söylemiyor.)'],kgumus:['(Gümüş teller parlıyor. Fiyat da.)'],kazma:['(Kazmayı omzuna atıyor. Arkadaki eğiliyor.)'],kurek:['(Küreğe tıklatıyor. İyi ses.)'],cekic:['(Çekici havada çevirip tutuyor. İkincide tutamıyor.)']}))GET[k]=l;
