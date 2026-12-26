/* El işinin faydası: her ürün kervanda bir işe yarar. G.kes[yer]={id,kl,ad,q}. kes('camkandil') 0-1 arası güç, takılı değilse 0.
 Aynı yerin eskisi heybeye döner. Kılıç ve kaftanın kendi yolu var (G.gy.el, G.gy.kk). Etkiler: KULB altındaki kancalar */
const KUL={
 dokumakaftan:{dg:'Giy',ne:'Üstünde güzel kaftan varken esnaf seni ciddiye alır'},
 dokumasarik:{y:'bas',dg:'Başına sar',ne:'Güneş geçmez, yolda daha az yorulursun'},
 dokumakusak:{y:'bel',dg:'Beline bağla',ne:'Savaşta canın biraz artar'},
 dokumaheybe:{y:'deve',dg:'Deveye as',ne:'Kervan daha çok yük taşır'},
 dokumakilim:{y:'yer',dg:'Tezgâhına ser',ne:'Kilimine müşteri daha sık gelir'},
 cambardak:{y:'bardak',dg:'Kervana ayır',ne:'Kervana demlediğin çay daha uzun etki eder'},
 camsurahi:{y:'su',dg:'Suya ayır',ne:'Kervan daha az erzak harcar'},
 camsise:{dg:'Kemerine as',ne:'Merhem taşırsın, yolda canın daha çabuk toparlar'},
 camkandil:{y:'isik',dg:'Kampta yak',ne:'Kamp daha dinlendirir'},
 campencere:{dep:1,dg:'Şehrine ayır',ne:'Şehrindeki yapıda taş yerine geçer'},
 taslevha:{dg:'Sırtına as',ne:'Gören tanır, şöhretin daha çabuk büyür'},
 tasgulle:{dep:1,dg:'Kalene ayır',ne:'Kaleye saldıran olursa sur daha geç yıkılır'},
 taszemin:{dep:1,dg:'Şehrine ayır',ne:'Şehrindeki yapıda taş yerine geçer'},
 tassutun:{dep:1,dg:'Şehrine ayır',ne:'Şehrindeki yapıda bol taş yerine geçer'},
 tasheykel:{y:'heykel',dg:'Kervanın başına koy',ne:'Gören saygı duyar, şöhretin daha çabuk büyür'}};
const kes=k=>{if(!G)return 0;if(k==='camsise'){const c=G.gy?.cl;return c?.sk?.kp==='sise'&&G.gy.bel?.35+.65*kl(c.q/100):0}if(k==='taslevha'){const t=G.gy?.tl;return t&&G.gy.sirt?.35+.65*kl((t.q||0)/100):0}const y=KUL[k]?.y,e=y&&G.kes?.[y];return e&&e.kl===k?.35+.65*kl(e.q/100):0},
 kulNe=k=>KUL[k]?.ne||'';
