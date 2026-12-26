/* Yeni kıyafetle sokağa çıkınca çarşı döner bakar. Seviye yükseldikçe kalabalık ve laf büyür. */
let BKS=null;
const BKSL=[null,
 ['Bu, sabah yerde oturan adam değil mi?','Kaftan yeni, adam aynı. Yine de iyi olmuş.','Birine benzettim. Zengin birine.','Bizim oğlana da böyle bir şey alalım. Yarısı kadar.','Yürüyüşü değişmiş. Kaftan yürütüyor onu.'],
 ['Selam verelim, belki tanıyordur bizi.','Ben bunu tanırım. Bugünden itibaren.','Dikişine bak, tek tek saydım. Yarısında yoruldum.','Eteği yere değmiyor. Yer yetişemiyor demek.'],
 ['Kenara çekilin, kaftan geçiyor!','Kürkün altında adam da varmış.','Ben kışı bekliyorum, onun omzunda.','Selam verdim, kürkü aldı selamı.'],
 ['Güneş çarşıya indi, yer açın!','Gözüm kamaştı. Kör olursam sebebi bellidir.','Padişah mı bu? Değilse padişaha söyleyelim, üzülmesin.','Gölgesi bile işlemeli!']];
const bksKam=()=>{const b=BKS,u=ys(0,2.8,b.t),a=P.ry+lp(.55,-.2,u),D=lp(6.2,4.7,u);return[[P.x+sin(a)*D,lp(1.4,1.7,u),P.z+cos(a)*D],[P.x,lp(1.3,1.3,u),P.z],b.t<.12?60:8]};
/* kapının önünde, kameraya da kalabalığa da yer olan en açık nokta ve yön */
function bksYer(y){const bos=(x,z)=>(!PS||planAc(x,z)>.7)&&!CRP.some(c=>Math.hypot(c[0]-x,c[1]-z)<c[2]+.5)&&!KUT.some(q=>abs(q[0]-x)<q[2]+.5&&abs(q[1]-z)<q[3]+.5),kis=[...SOHY,...YER.filter(q=>!q.yok).map(q=>[q.nx,q.nz])],gor=(x,z,a,D)=>{for(let u=1;u<=D;u+=.55){const X=x+sin(a)*u,W=z+cos(a)*u;if(!bos(X,W)||kis.some(q=>Math.hypot(q[0]-X,q[1]-W)<1.5))return 0}return 1};let m=-1,b=null;
 for(const d of[2.8,3.8,5,6.5,8])for(const yn of[0,-2.5,2.5,-5,5]){const x=y.nx+sin(y.ry)*d+cos(y.ry)*yn,z=y.nz+cos(y.ry)*d-sin(y.ry)*yn;if(!bos(x,z))continue;for(let i=0;i<12;i++){const a=y.ry+i*PI/6;if(!gor(x,z,a+.55,6.4)||!gor(x,z,a+.2,5.8)||!gor(x,z,a-.2,5))continue;let v=2-d*.12-abs(yn)*.08;for(let k=-3;k<4;k++)if(bos(x+sin(a+PI+k*.35)*2.6,z+cos(a+PI+k*.35)*2.6))v+=.5;if(v>m){m=v;b=[x,z,a]}}}
 if(b)[P.x,P.z,P.ry]=b;else BKS=0}
/* eski: terziye girerkenki kıyafet */
async function giyTepki(eski){const k=['kaftan','bas','kilic'].filter(k=>G.gy[k]!==eski[k]&&(LVG[k][G.gy[k]]||0)>=(LVG[k][eski[k]]||0)&&(LVG[k][G.gy[k]]||0)>0);if(!k.length||mod!=='sehir'||geceMi())return;
 const lv=Math.max(...k.map(q=>LVG[q][G.gy[q]])),y=YER.find(q=>q.id==='terzi');kilit++;KN=null;if(y)bksYer(y);if(BKS===0){/* çok dar sokak: sahne yok, yalnız laf */BKS=null;kilit--;pop(yeni('bks'+lv,BKSL[lv]),'#ffe29a','hbr');san('nam',lv);hud();return}P.w=0;P.az=P.ry;
 const n=3+lv*2,l=HALK.slice().sort((a,b)=>Math.hypot(a.x-P.x,a.z-P.z)-Math.hypot(b.x-P.x,b.z-P.z)),dur=[];
 for(let i=0,j=0;i<40&&dur.length<n&&j<l.length;i++){const s=i&1?1:-1,a=P.ry+PI+s*(.3+(i>>1)%5*.34),d=2.2+Math.floor(i/10)*1.2+h(i)*.4,x=P.x+sin(a)*d,z=P.z+cos(a)*d;if(PS&&planAc(x,z)<.5||CRP.some(c=>Math.hypot(c[0]-x,c[1]-z)<c[2]+.4)||KUT.some(q=>abs(q[0]-x)<q[2]+.4&&abs(q[1]-z)<q[3]+.4)||dur.some(w=>Math.hypot(w.x-x,w.z-z)<1.1))continue;const w=l[j++];w.x=x;w.z=z;w.tx=x;w.tz=z;w.v=0;w.b=9;w.ry=Math.atan2(P.x-x,P.z-z);dur.push(w)}
 BKS={t:0,k:dur};KAM.zip=1;hud();$('oyun').classList.add('bks');ses('zafer');const s=yeni('bks'+lv,BKSL[lv]);let g=0;
 await new Promise(r=>{const son=()=>{clearInterval(z);r()},z=setInterval(()=>{if(!BKS)return son();if(!g&&BKS.t>.7){g=1;const w=dur[0];if(w)balon(w.x,3.2,w.z,s,3.2,'','bks');for(const q of dur.slice(0,lv+1))q.sev=KAM.Z+(lv>1?3:1.6)}if(BKS.t>3.4)son()},60);BKS.r=son;setTimeout(son,8000)});
 BKS=null;kilit--;$('oyun').classList.remove('bks');for(const w of dur)w.b=rr(.2,1.4);KAM.zip=0;san('nam',lv);hud();kaydet()}
