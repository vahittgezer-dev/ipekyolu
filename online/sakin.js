/* Oyuncuyu rahat bırak (3101H): yolda ve köyde art arda kimse önünü kesmez. Bir yol günü 24 saniye sürer.
   G.sk9={e: son eşkıya, k: son konuşma} yol günüyle. Haritada kendin dokunduğun kişi her zaman konuşur */
const skAn=()=>G.tk+(G.yz||0),skAz=()=>G.ist.sefer<10,skG=()=>G.sk9??={e:-99,k:-99},
 /* eşkıya: ilk üç seferde hiç, sonra iki karşılaşma arasında en az 4 (alışınca 2) yol günü */
 skEsk=g=>g.t==='eskiya'&&H.hedef?.g!==g&&(G.ist.sefer<4||skAn()-skG().e<(skAz()?4:2)),
 skSus=()=>skAn()-skG().k<(skAz()?3:1.5),skOlay=()=>skAz()?rr(3,5):rr(2,3.5),
 /* köyde ustalar: iki ziyaret arası gerçek dakika */skUsta=()=>(G.gun<8?8:4)*6e4;
{const _k=karsilas;karsilas=async function(g){const hs=H.hedef?.g===g;if(g.t==='eskiya')skG().e=skG().k=skAn();
 else if(['tuccar','kagni','devriye','ordu','tacir','goc','yolcu'].includes(g.t)){if(!hs&&skSus()){g.sus=olG()+2;H.gec=1;return}const r=await _k(g);if(H.gec>1)skG().k=skAn();return r}
 return _k(g)}}
{const _o=olYol;olYol=async function(q){skG().k=skAn();return _o(q)}}
