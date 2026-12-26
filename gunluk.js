/* Oyun günlüğü: oynanırken gün gün altın, paranın nereden gelip nereye gittiği, atölye adımları ve kayıplar not edilir.
   Yalnız bu cihazda durur (KEY+'-gl'), oyuncu Ayarlar > Oyun günlüğü ile kendi kopyalar. Kayda (G) hiç dokunmaz */
let GLG=null,GLK='',GLS=null,GLE='',GLT=0,GLA=null,GLY=0;
const glYeni=()=>({g:{},p:{},a:{},y:{},s:{},r:0,k:[0,0,999],o:[]}),
 glAl=()=>{if(GLK===KEY&&GLG)return GLG;GLK=KEY;GLS=null;GLA=null;try{const q=JSON.parse(localStorage.getItem(KEY+'-gl'));GLG=q?.g&&q.p&&q.a&&q.y&&q.s&&q.k&&q.o?q:glYeni()}catch(e){GLG=glYeni()}return GLG},
 glYaz=()=>{if(GLG&&GLK===KEY&&!window.KYT)try{localStorage.setItem(KEY+'-gl',JSON.stringify(GLG))}catch(e){}},
 glEt=()=>{if(KZ)return'Atölye';let k='';try{k=srKon()}catch(e){}if(!k)return'';if(k==='kart'){const h=$('kart').querySelector('h2,h3')?.textContent.trim();return h?h.replace(/[\d.,]+/g,'#').slice(0,32):'Kart'}return SRM[k]?.[0]||k};
function glBak(){const s=performance.now(),dt=Math.min(1.5,(s-GLT)/1e3);GLT=s;if(!G||!P||MNU||GR||document.hidden){GLS=null;return}
 const d=glAl(),gn=Math.floor(G.gun),al=Math.round(G.altin),e=glEt();
 /* gün geri gittiyse yeni oyuna başlanmış: eskisi tek satıra iner */
 const son=Math.max(0,...Object.keys(d.g).map(Number));if(gn<son-1){const o=[...d.o,`${son}. gün, ${d.g[son]} altın, ${Math.round(d.r/60)} dk`].slice(-3);Object.assign(d,glYeni(),{o});GLS=null}
 d.r+=dt;d.g[gn]=al;if(e){GLE=e;GLY=s}const et=e||(s-GLY<4e3?GLE:mod==='sehir'?'Şehirde gezerken':'Yolda');d.s[et]=(d.s[et]||0)+dt;
 if(GLS!=null&&al!==GLS){const q=d.p[et]??=[0,0];if(al>GLS)q[0]+=al-GLS;else q[1]+=GLS-al}GLS=al;
 if(ort>0){const f=Math.min(120,1e3/Math.max(ort,1));d.k[0]+=f*dt;d.k[1]+=dt;if(d.r>20)d.k[2]=Math.min(d.k[2],f)}
 /* atölye adımı: kaç kez, kaç saniye, en uzunu, kaçı kötü bitti */
 const z=KZ;if(GLA&&(GLA.z!==z||GLA.ph!==z.ph)){const n=GLA.z.sn?.[GLA.ph],q=d.a[GLA.ph]??=[0,0,0,0];q[0]++;q[1]+=GLA.t;q[2]=Math.max(q[2],GLA.t);if(n!=null&&n<45)q[3]++;if(GLA.z.yandi&&!GLA.y){const k=GLA.z.yandi.ad;d.y[k]=(d.y[k]||0)+1}GLA=null}
 if(z?.ph&&!z.yaris){GLA??={z,ph:z.ph,t:0};if(!z.dm)GLA.t+=dt}
}
setInterval(()=>{try{glBak()}catch(e){}},400);setInterval(glYaz,8e3);addEventListener('pagehide',glYaz);document.addEventListener('visibilitychange',()=>document.hidden&&glYaz());
function glMetin(){const d=glAl(),b=v=>Math.round(v),g=Object.keys(d.g).map(Number).sort((x,y)=>x-y),ad=Math.max(1,Math.ceil(g.length/40)),sn=v=>v>=90?b(v/60)+' dk':b(v)+' sn',
 sr=(o,f,n)=>Object.entries(o).sort((x,y)=>f(y[1])-f(x[1])).filter(x=>f(x[1])>0).slice(0,n),L=['İPEK YOLU GÜNLÜĞÜ',halim(),`Oynanan: ${sn(d.r)}. Kare: ortalama ${d.k[1]?b(d.k[0]/d.k[1]):0}, en düşük ${d.k[2]>=999?'yok':b(d.k[2])}`];
 L.push('Gün:altın '+g.filter((x,i)=>i%ad===0||i===g.length-1).map(x=>x+':'+d.g[x]).join(' '));
 L.push('Gelen: '+(sr(d.p,v=>v[0],10).map(([k,v])=>k+' '+v[0]).join(', ')||'yok'));L.push('Giden: '+(sr(d.p,v=>v[1],10).map(([k,v])=>k+' '+v[1]).join(', ')||'yok'));
 L.push('Yanan malzeme: '+(sr(d.y,v=>v,12).map(([k,v])=>k+' '+v).join(', ')||'yok'));
 L.push('Atölye adımı (kez/ortalama/en uzun/kötü): '+(sr(d.a,v=>v[1],30).map(([k,v])=>`${SRM['kz_'+k]?.[0]||k} ${v[0]}/${b(v[1]/v[0])}/${b(v[2])}/${v[3]}`).join(', ')||'yok'));
 L.push('Zaman: '+(sr(d.s,v=>v,12).map(([k,v])=>k+' '+sn(v)).join(', ')||'yok'));if(d.o.length)L.push('Önceki oyunlar: '+d.o.join(' | '));return L.join('\n')}
YAY.glg=()=>{glYaz();srAc('');if(!SOR)return;SOR.e.firstChild.classList.add('grs');srCiz('<h2>Oyun günlüğü</h2><p>Nasıl oynadığının özeti. Sen göndermezsen hiçbir yere gitmez.</p><textarea rows="7" readonly aria-label="Oyun günlüğü"></textarea><small id="grsu" role="status"></small>','<button class="alt" data-q="x">Kapat</button><button class="alt" data-q="glw">WhatsApp</button><button class="nar" data-q="glk">Kopyala</button>');SOR.e.querySelector('textarea').value=glMetin()};
YAY.glk=async()=>{const k=await yazKop(glMetin());if(SOR&&$('grsu'))$('grsu').textContent=k?'Kopyalandı, istediğin yere yapıştır.':'Kopyalanamadı.'};
YAY.glw=()=>{open('https://wa.me/?text='+encodeURIComponent(glMetin()),'_blank','noopener');$('grsu').textContent='WhatsApp açılmadıysa Kopyala’ya bas.'};
EY.glg=()=>YAY.glg();
