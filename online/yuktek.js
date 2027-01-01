/* Kendi başına yük (3101V): kervanın dışındayken oyuncu en çok YTK yük taşır. Az yük hızı pek kesmez, 8 yükte süre kervanınkine yaklaşır.
   Böylece sürekli oynayan az malla hızlı hızlı gidip gelir, çok mal yine kervanın işidir. */
const YTK=8,ytK=()=>!!G?.kyn&&!SHD&&!kynIc(),ytY=()=>yukN()+(G.ts?(G.ts.tas||0)+(G.ts.odun||0)+(G.ts.erz||0):0),
 /* 2 yük 1,3 kat, 4 yük 3,4 kat, 6 yük 9 kat, 8 yük 20 kat süre: yakın şehirde tam kervan kadar */ytAgr=()=>ytK()?1+19*Math.min(1,ytY()/YTK)**3:1,
 ytNot=()=>{const y=Math.ceil(ytY()),k=ytAgr();return y&&ytK()?k<1.35?`Üstünde ${y} yük var, seni pek yavaşlatmaz.`:`Üstünde ${y} yük var, yol ${k<10?String(Math.round(k*10)/10).replace('.',','):Math.round(k)} kat uzun sürüyor.`:''};
{const _h=hizH;hizH=()=>_h()/ytAgr()}
