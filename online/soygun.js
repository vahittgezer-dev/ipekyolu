/* Yolda soygun (3013D). Askersiz kervanın önü sık kesilir, yetişmezsen yükün bir kısmı ve kesedeki para gider.
   Asker varsa çoğu zaman kendileri kovar, kovamazlarsa az şey gider. koyum.js kynTik ve kynEsk, emir.js emHes çağırır */
const sgN=k=>k.as?.length||0,
 /* bir ayakta yol kesilme ihtimali: K tehlikeli yolun uzunluğu, n asker */
 sgRis=(K,n)=>{const r=(K?Math.min(.65,.24+K/500):.14)+(kyEt()?.sy||0);return n?r:Math.min(.6,r+.24)},
 sgTut=n=>n?Math.min(.8,.3+.08*n):0,
 SGLF={bos:['“Ceplerimizi ters çevirdiler, içinden bir düğme çıktı. Onu da aldılar.”','“Alacak bir şey bulamadılar. Bize acıyıp ekmek verdiler.”'],az:['“Askerler dayandı ama iki çuval ellerinden kaçtı.”','“Bir ucundan onlar çekti, bir ucundan biz. Çuval yırtıldı.”'],cok:['“Yanımızda asker yoktu. Ben de saymaya çalıştım, yarısında vazgeçtim.”','“Kibardılar. Malı alırken teşekkür ettiler.”','“Ağır olanları bize bıraktılar, akıllı adamlar.”'],hep:['“Deveyle beni bıraktılar. Deve de onlarla gitmek istedi.”','“Her şeyi aldılar. İpi bile çözüp katladılar.”']};
/* çatışmada her asker can kaybeder, toplamından düşer (bedel.js bdYol). z: ne kadar sert, 0-1. Sefer defterine de geçer */
function sgYar(k,z){const L=(k.as||[]).filter(a=>a.no!=null);if(!L.length)return'';const v=new Map(L.map(a=>[a.no,kl(z*rr(.3,1.5),0,1)])),t=bdYol(L,v);k.as=k.as.filter(a=>a.no==null||G.ord?.l.some(q=>q.no===a.no));return t?` ${t}.`:''}
/* askerler kendi başına kovdu mu */
function sgKov(k){const n=sgN(k);if(!n||Math.random()>=sgTut(n))return 0;const y=sgYar(k,.2);(k.em&&(k.df??=[])||[]).push({y:1,e:1,b:'Askerler eşkıyayı kovdu',l:y});haber(`Kervanın önünü kestiler, ${n>1?'askerlerin':'askerin'} kovdu`,'#9df0ab');return 1}
/* malı alıp giderler: hep tam yük gider */
function sgAl(k){const n=sgN(k),y9=n?sgYar(k,.7):'',hep=!n&&Math.random()<.12,r=n?rr(.2,.45):hep?1:rr(.35,.65),g=[],L=Object.entries(k.mal).filter(([,x])=>x.n>=1).sort((a,b)=>b[1].n*MAL[b[0]].f-a[1].n*MAL[a[0]].f);let mal=0;
 L.forEach(([m,x],i)=>{const a=Math.min(Math.floor(x.n),i?Math.round(x.n*r):Math.max(1,Math.round(x.n*r)));if(!a)return;g.push(`${yu(a,m)} ${kc(MAL[m].ad)}`);mal+=a*(x.f||0);x.n-=a;if(x.n<=0)delete k.mal[m]});
 const pr=Math.round((k.ks||0)*r);if(pr>0){k.ks-=pr;g.push(`${pr} altın`)}if(k.em)k.em.ml=(k.em.ml||0)+mal;
 const y=g.length>3?`${g.slice(0,3).join(', ')} ve başka mallar`:g.join(', ');if(k.em)(k.df??=[]).push({y:1,e:1,b:g.length?`Eşkıya ${y} aldı`:'Eşkıya yolu kesti, eli boş döndü',l:sec(SGLF[!g.length?'bos':n?'az':hep?'hep':'cok'])+y9,z:g.length?1:0});
 haber(g.length?`Eşkıya kervanını soydu: ${y} gitti`:'Eşkıya kervanda alacak bir şey bulamadı',g.length?'#ff9aa8':'#ffce7a');if(g.length)ses('kotu');kaydet();return g.length}
