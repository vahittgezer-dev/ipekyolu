/* Üstten geçen gün bilgisi (yemek yendi, maaş ödendi) ve şehirde de görünen yemek, dinçlik göstergesi */
Object.assign(IK,{uyk9:'<path d="M20 14.500A8.500 8.500 0 1 1 10.500 4a6.800 6.800 0 0 0 9.500 10.500z"/>'});
const BLG=(()=>{const e=document.createElement('div');e.id='blg';e.hidden=true;e.setAttribute('role','status');$('ipucu').after(e);return e})();let BLQ=[],BLT=0;
const bilgi=l=>{BLQ=BLQ.slice(-1);BLQ.push(l)};
setInterval(()=>{const z=performance.now(),el=!!G&&!kilit&&$('panel').hidden&&(mod==='sehir'||mod==='harita')&&!$('oyun').matches('.mna,.acf');if(!BLG.hidden){if(z>BLT||!el){BLG.hidden=true;$('oyun').classList.remove('blv')}return}if(!BLQ.length||!el)return;BLG.innerHTML=BLQ.shift().map(q=>`<span class="${q[2]||''}">${ik(q[0],19)}${q[1]}</span>`).join('');BLG.hidden=false;$('oyun').classList.add('blv');BLT=z+5800},250);
{const _g=gunGec;gunGec=function(d){const e=G.erzak;const r=_g.apply(this,arguments);if(rhVar())return r;const l=[];if(G.erzak<=0)l.push(['ac0',tekYol()?'Erzak bitti, yavaşladın':'Erzak bitti, yavaşladınız','k']);else if(e>G.erzak){const g=hlGun();l.push(['ac0',`${Math.max(1,Math.round(e-G.erzak))} erzak yendi, ${Math.floor(G.erzak)} kaldı`,g<2.5?'k':''])}
 if(l.length)bilgi(l);return r}}

{const _m=masrafOde;masrafOde=function(){const u=ulufe(),b=bakim(),a=G.altin,t=_m();if(t>0)bilgi([['guc',(u&&b?'Maaş ve bakım':u?'Maaşlar':'Hayvan bakımı')+' ödendi, −'+t+' altın',a<u+b?'k':'']]);return t}}
