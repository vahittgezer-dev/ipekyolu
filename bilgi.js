/* Üstten geçen gün bilgisi (yemek yendi, maaş ödendi) ve şehirde de görünen yemek, dinçlik göstergesi */
Object.assign(IK,{uyk9:'<path d="M20 14.500A8.500 8.500 0 1 1 10.500 4a6.800 6.800 0 0 0 9.500 10.500z"/>'});
const BLG=(()=>{const e=document.createElement('div');e.id='blg';e.hidden=true;e.setAttribute('role','status');$('ipucu').after(e);return e})();let BLQ=[],BLT=0;
const bilgi=l=>{BLQ=BLQ.slice(-1);BLQ.push(l)};
setInterval(()=>{const z=performance.now(),el=!!G&&!kilit&&$('panel').hidden&&(mod==='sehir'||mod==='harita')&&!$('oyun').matches('.mna,.acf');if(!BLG.hidden){if(z>BLT||!el){BLG.hidden=true;$('oyun').classList.remove('blv')}return}if(!BLQ.length||!el)return;BLG.innerHTML=BLQ.shift().map(q=>`<span class="${q[2]||''}">${ik(q[0],19)}${q[1]}</span>`).join('');BLG.hidden=false;$('oyun').classList.add('blv');BLT=z+5800},250);
/* ne zamandır uyumadın: yolda gece kendiliğinden konaklanır, yalnız şehirde sayılır */
const uyZ=()=>G.gun*24+G.saat,uySaat=()=>{if(!(G.uyd<=uyZ()))G.uyd=G.gun*24+Math.min(8,G.saat);return uyZ()-G.uyd},uyBit=()=>G.bf?.uyku===G.gun||uySaat()>21?2:uySaat()>12.5?1:0,UYY=['Dinç','Uykun var','Uykusuz'];
{const _g=gunGec;gunGec=function(d){const e=G.erzak,u=ulufe(),b=bakim(),a=G.altin;const r=_g.apply(this,arguments);if(d||mod==='harita')G.uyd=G.gun*24+(d?8:6);if(rhVar())return r;const l=[];if(G.erzak<=0)l.push(['ac0','Erzak bitti, aç kaldınız','k']);else if(e>G.erzak){const g=hlGun();l.push(['ac0',`${Math.max(1,Math.round(e-G.erzak))} erzak yendi, ${Math.floor(G.erzak)} kaldı`,g<2.5?'k':''])}
 const t=Math.min(a,u+b);if(t>0)l.push(['guc',(u&&b?'Maaş ve bakım':u?'Maaşlar':'Hayvan bakımı')+' ödendi, −'+t+' altın',a<u+b?'k':'']);if(l.length)bilgi(l);return r}}
