/* Güçlerin resimleri: gucres.jpg, dörde dört. Sırası GCSR; 12 savaş düğmesi, 13-15 görev resimleri (gorev.js grIm).
   Resimler oyunun kendi modellerinden bir kere çekildi, telefonda ayrıca çizilmez */
const GCSR=['hiz','nara','ger','pyd','kal','yag','dik','drt','sar','kmt','toz','dav'],gcIm=k=>{const i=GCSR.indexOf(k);return i<0?ik('g9'+k,26):`<span class="gcr" style="background-position:${i%4*33.333}% ${(i>>2)*33.333}%"></span>`};
{const r=new Image();r.src='gucres.jpg'}
