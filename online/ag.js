/* Ağ katmanı (3101A). Oyunun geri kalanı yalnız NET'i bilir:
   NET.ac() bağlanmaya başlar · NET.hal 'yok'|'bekle'|'var'|'olmaz' · NET.ben kendi kısa adım · NET.yaz({alan:değer|null}) kendi durumum · NET.esler() [{id,p,at}] öbürleri.
   Yol 1: Claude sayfasının canlı odası (claude.use('room')). Yalnız giriş yapmış ve sayfaya davet edilmiş kişiler bağlanır, herkese açık bağlantıyla gelen bağlanamaz. Yalnız "presence" kullanılır, onu herkes yazabilir.
   Yol 2: oyun başka bir adreste durursa Supabase Realtime, yalnız Broadcast ve Presence. Tablo, politika, sunucu kodu yok; hiçbir şey saklanmaz.
     'ipek-3101-lobi' kanalı: presence {hm,js}, kim hangi haritada. 'ipek-3101-h1..h3' kanalları: broadcast 'd' {i:kim, t:1 tam|0 yalnız değişenler, o:{alanlar}}, 'g' {i} gitti.
     Ücretsiz sınır saniyede 100 mesaj ve alan her kişi de sayılır: n kişi f kez yollarsa n*n*f. Hız bu yüzden kişi sayısına göre ayarlanır (hizi) ve harita 12 kişiliktir (NET.enc).
     Anahtar "publishable": herkese açık olması sorun değil, asıl gizli olan "secret" anahtar buraya asla yazılmaz.
   Yol 3 (yedek, adrese ?yol=p2p eklenince): telefondan telefona (PeerJS). İlk gelen buluşma noktası olur, öbürlerinin durumunu dağıtır; o çıkarsa yenisi seçilir.
   Gelen her şey başkasının verisidir: sayı ve metinler cevrim.js'de süzülür, asla HTML'e yazılmaz. */
const NET={hal:'yok',yol:'',ben:'',esler:()=>[],yaz(){}};
{let bas=0;NET.ac=()=>{if(bas)return;bas=1;NET.hal='bekle';(window.claude?.use?oda:window.NETAY?.sec||/[?&]yol=p2p/.test(location.search)?p2p:supa)().catch(()=>{NET.hal='olmaz'})};
 const oda=async()=>{NET.yol='oda';const r=await Promise.race([claude.use('room'),new Promise(q=>setTimeout(q,25e3,null))]);if(!r){NET.hal='olmaz';return}
  let L=[];const bit=()=>{NET.hal='olmaz';L=[]};r.onPeers(c=>{L=[];for(const q of c.peers){if(q.sameTab)NET.ben=q.peer;else if(q.kind==='viewer')L.push({id:q.peer,p:q.presence||{},at:q.updatedAt})}},bit);
  r.onConnection(v=>{if(NET.hal!=='olmaz')NET.hal=v?'var':'bekle'},bit);NET.esler=()=>L;NET.yaz=o=>{r.presence(o).catch(()=>{})}}
 const js9=(s,v)=>window[v]?Promise.resolve():new Promise((t,h)=>{const e=document.createElement('script');e.src=s;e.onload=t;e.onerror=h;document.head.append(e)});
 /* Supabase */
 const supa=async()=>{NET.yol='supa';NET.enc=12;await js9('supabase.min.js','supabase');const AY=window.NETAY||{},BEN='o'+Math.random().toString(36).slice(2,10).padEnd(8,'0'),ON='ipek-3101-',idO=/^o[a-z0-9]{8}$/,H=new Map,ben={};NET.ben=BEN;
  const C=supabase.createClient(AY.url||'https://qhqwmpawjlehlcsjuxbs.supabase.co',AY.key||'sb_publishable_Oda6ipRBiZ_EEDVi1FMymQ_VpdyYqz3',{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false},realtime:{params:{eventsPerSecond:20}}});
  let rz=1,lobi=null,lv=0,lk=0,K=null,kn=0,kv=0,son=0,tam=0,once={},LB=new Map;
  /* bütün haritaların toplam trafiği saniyede 70 mesajı geçmesin */const hizi=()=>{let t=0;for(const i of[1,2,3]){const n=Math.max(say(i),i===kn?H.size+1:0);t+=n*n}return Math.min(6,70/Math.max(1,t))},say=i=>{let n=0;for(const[k,v]of LB)if(k!==BEN&&v.hm===i)n++;return n};
  NET.sayi=say;NET.ara=()=>1/hizi();
  NET.esler=()=>{const s=Date.now();for(const[k,q]of H)if(s-q.at>12e3)H.delete(k);return[...H.values()]};
  const izle=()=>{if(lv)lobi.track({hm:ben.hm||0}).catch(()=>{})},
   lobiAc=()=>{const no=++lk,c=lobi=C.channel(ON+'lobi',{config:{presence:{key:BEN}}});c.on('presence',{event:'sync'},()=>{if(no!==lk)return;LB=new Map;const P=c.presenceState();for(const k in P)if(idO.test(k)){const h=P[k].at(-1)?.hm;LB.set(k,{hm:h===1||h===2||h===3?h:0})}});
    c.subscribe(s=>{if(no!==lk)return;if(s==='SUBSCRIBED'){lv=1;NET.hal='var';dene=0;izle()}else{lv=0;if(s==='CLOSED'||s==='CHANNEL_ERROR'||s==='TIMED_OUT'){NET.hal=++dene>5?'olmaz':'bekle';lk++;C.removeChannel(c).catch(()=>{});setTimeout(lobiAc,1500+Math.random()*1500)}}})};let dene=0;
  const al=m=>{m=m?.payload;const id=m?.i,o=m?.o;if(!idO.test(id)||id===BEN||!o||typeof o!=='object'||Array.isArray(o))return;const q=H.get(id);if(!q){/* yeni gelen beni tanısın: sıradaki iletim tam olsun */tam=0;if(!m.t||H.size>=40)return}const p=m.t?{}:{...q.p};for(const k of Object.keys(o).slice(0,40))if(o[k]===null)delete p[k];else p[k]=o[k];if(JSON.stringify(p).length>12e3)return;H.set(id,{id,p,at:Date.now()})},
   kapa=()=>{if(!K)return;const c=K;K=null;kn=kv=0;H.clear();Promise.resolve(c.state==='joined'?c.send({type:'broadcast',event:'g',payload:{i:BEN}}):0).catch(()=>{}).then(()=>C.removeChannel(c)).catch(()=>{})},
   harAc=n=>{kapa();kn=n;const c=K=C.channel(ON+'h'+n,{config:{broadcast:{self:false,ack:false}}});c.on('broadcast',{event:'d'},m=>{if(c===K)al(m)}).on('broadcast',{event:'g'},m=>{if(c===K)H.delete(m?.payload?.i)}).subscribe(s=>{if(c!==K)return;if(s==='SUBSCRIBED'){kv=1;tam=0}else{kv=0;if(s==='CLOSED'||s==='CHANNEL_ERROR'||s==='TIMED_OUT'){K=null;C.removeChannel(c).catch(()=>{});setTimeout(()=>{if(!K&&ben.hm===n)harAc(n)},1200+Math.random()*1200)}}})};
  NET.yaz=o=>{const h=ben.hm;for(const k in o)if(o[k]===null)delete ben[k];else ben[k]=o[k];if(ben.hm!==h){once={};izle();if(ben.hm)harAc(ben.hm);else kapa()}
   if(!kv||K?.state!=='joined')return;const s=Date.now(),ar=1000/hizi()*rz;if(s-son<ar-20)return;const t=s-tam>Math.max(4e3,ar*4)?1:0,y={},E={};let d=0;for(const k in ben){const j=E[k]=JSON.stringify(ben[k]);if(t||once[k]!==j){y[k]=ben[k];if(k!=='c')d++}}for(const k in once)if(!(k in E)){y[k]=null;d++}
   /* hiçbir şey değişmediyse saniyede bir "buradayım" yeter */if(!d&&s-son<1000)return;son=s;if(t)tam=s;once=E;rz=.85+Math.random()*.3;/* herkes aynı anda yollamasın */K.send({type:'broadcast',event:'d',payload:{i:BEN,t,o:y}}).catch(()=>{})};
  /* telefon uyanınca kopmuşsa beklemeden yeniden bağlan */const uyan=()=>{if(!document.hidden&&!C.realtime.isConnected())C.realtime.connect()};document.addEventListener('visibilitychange',uyan);addEventListener('online',uyan);addEventListener('pagehide',()=>{if(K?.state==='joined')K.send({type:'broadcast',event:'g',payload:{i:BEN}}).catch(()=>{})});lobiAc()};
 /* telefondan telefona */
 const pjYuk=()=>window.Peer?Promise.resolve():new Promise((t,h)=>{const s=document.createElement('script');s.src='peerjs.min.js';s.onload=t;s.onerror=h;document.head.append(s)});
 const p2p=async()=>{NET.yol='p2p';await pjYuk();const AY=window.NETAY||{},MRK=(AY.oda||'ipekyolu-etkinlik-3101')+'-m',BEN='o'+Math.random().toString(36).slice(2,10);NET.ben=BEN;const ben={},H=new Map();let son=0,gon=null,dene=0;
  NET.esler=()=>{const s=Date.now();for(const[k,q]of H)if(s-q.gor>12e3)H.delete(k);return[...H.values()]};
  const al=(id,p)=>{if(typeof id!=='string'||id===BEN||!p||typeof p!=='object')return;const q=H.get(id),j=JSON.stringify(p);if(j.length>9e3)return;if(!q&&H.size>60)return;H.set(id,{id,p,at:q?.j===j?q.at:Date.now(),gor:Date.now(),j})};
  NET.yaz=o=>{for(const k in o)if(o[k]===null)delete ben[k];else ben[k]=o[k];const s=Date.now();if(gon&&s-son>90){son=s;gon()}};
  const merkez=()=>{const P=new Peer(MRK,AY.sec),B=new Set;let ac=0;P.on('open',()=>{ac=1;dene=0;NET.hal='var';gon=()=>{const d={h:[[BEN,ben],...NET.esler().map(q=>[q.id,q.p])]};for(const c of B)if(c.open)c.send(d)}});
    P.on('connection',c=>{let id='';c.on('open',()=>B.add(c));c.on('data',d=>{if(d&&Array.isArray(d.b)){id=String(d.b[0]).slice(0,16);al(id,d.b[1])}});const g=()=>{B.delete(c);H.delete(id)};c.on('close',g);c.on('error',g)});
    P.on('error',e=>{if(ac&&e.type!=='unavailable-id')return;P.destroy();if(e.type==='unavailable-id')uye();else tekrar()});P.on('disconnected',()=>{if(ac&&!P.destroyed)setTimeout(()=>{try{P.reconnect()}catch{}},2e3)})},
   uye=()=>{const P=new Peer(AY.sec);let bitti=0,sg=0;const son9=()=>{if(bitti)return;bitti=1;clearInterval(z);gon=null;P.destroy();H.clear();tekrar()},z=setInterval(()=>{if(sg&&Date.now()-sg>9e3)son9()},2e3);setTimeout(()=>{if(!sg)son9()},15e3);
    P.on('open',()=>{const c=P.connect(MRK,{reliable:false,serialization:'json'});c.on('open',()=>{sg=Date.now();dene=0;NET.hal='var';gon=()=>c.open&&c.send({b:[BEN,ben]})});c.on('data',d=>{sg=Date.now();if(d&&Array.isArray(d.h)){const v=new Set;for(const q of d.h.slice(0,64))if(Array.isArray(q)){al(q[0],q[1]);v.add(q[0])}for(const k of H.keys())if(!v.has(k))H.delete(k)}});c.on('close',son9);c.on('error',son9)});P.on('error',son9)},
   tekrar=()=>{NET.hal=++dene>6?'olmaz':'bekle';setTimeout(merkez,400+Math.random()*1800+Math.min(dene,6)*700)};merkez()}}
