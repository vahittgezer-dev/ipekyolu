/* Kervanın hâli: erzak ve yorgunluk görünür olsun.
 Soldaki iki yuvarlak (#hl0), dokununca kart; sıkıntı varken kervanın üstünde balon (#hlb); yol balonunda erzak yeter mi */
Object.assign(IK,{ac0:'<path d="M4 11h16a8 8 0 0 1-16 0zM9 21h6M9 3.500q-1.500 2 0 4M14 3.500q-1.500 2 0 4"/>',yor0:'<path d="M4 6h7l-7 8h7M14 12h6l-6 7h6"/>'});
const hlGun=()=>(G.erzak+(typeof yyE==='function'?yyE():0))/Math.max(.01,yem()),hlYor=()=>G.hay.reduce((a,h)=>a+h.yor,0)/(G.hay.length||1),
 hlAc=()=>{const g=hlGun();return g<1?2:g<2.5?1:0},hlBit=()=>{const y=hlYor();return y>75?2:y>50?1:0},
 HLY=['Dinç','Yorgun','Bitkin'],HLG=()=>{const g=hlGun();return G.erzak<=0?'Bitti':g<1?'Az kaldı':yolSr(g,1)};
/* yolun erzağı yeter mi */
function hlYol(){if(!H.yol)return'';const g=yolUz(H.yol)/hizH()/ytAgr()/GUNS;return g>hlGun()?'<u class="k">Erzak yetmez</u>':''}
/* handa satılan yolluk kaç gün yeter */
/* erzak adetle alınır, adetle yazılır; kervan kalabalıksa günde daha çoğu yenir (yem()) */
const gn8=n=>String(Math.max(1,Math.round(abs(n)))),
 /* handa tanesi 1,8 altın */
 erzF=n=>Math.ceil(n*1.8),gunS=g=>yolSr(g,2)+' yola',yemS=()=>{const y=yem();return y<1?'1’den az':y<10?String(Math.round(y*10)/10).replace('.',','):Math.round(y)},yl8=()=>{const n=Math.max(10,Math.ceil(yem()*.5)*10);return{n,f:erzF(n)}},
 yl8Al=async()=>{for(;;){const ye=yyL().length,hk='h'+(G.sehir||'yol'),st=mkDur(hk,MKHN),r=await mkSor({bas:'Erzak al',soz:`Sende ${Math.floor(G.erzak)} erzak var. Bu, ${gunS(hlGun())} yeter. ${st<1?`Hancının erzağı bitti, ${mkDol(hk,MKHN)} sonra ${MKHN/2} erzak olur.`:`Hancıda ${st} erzak var.`}`,ad:'erzak',mx:Math.min(st,mkYet(1.8)),yok:st<1?'Erzak bitti':'',dug:n=>`${n} erzak al, ${erzF(n)} altın`,alt:n=>gunS(n/Math.max(.01,yem()))+' yeter',ek:ye?[['Yükünden ye',MAL[yyL()[0]].ad]]:[]});if(r?.e===0){await yyKart();continue}if(!r)return;const n=r.n,f=erzF(n);kazan(-f);gid9('yol',f);G.erzak+=n;mkDus9(hk,n);ses('altin');pop(`+${n} erzak`,'#9df0ab');hud();kaydet()}},
 han8=()=>`${hanF()} altın. ${G.as.length+1} kişi, ${G.hay.length} hayvan`;
/* ---------- soldaki iki gösterge ---------- */
let HL0K='';
{const _d=dugCiz;dugCiz=function(){_d();const d=$('dug');let e=$('hl0');const v=!d.hidden&&!!G?.hay&&(mod==='harita'?!rhVar()||hlAc()+hlBit()>0:mod==='sehir'&&!rhVar());if(!v){e?.remove();HL0K='';return}
 if(!e){e=document.createElement('div');e.id='hl0';HL0K=''}if(e.parentNode!==d||d.lastChild!==e)d.append(e);
 const hr=mod==='harita',ub=0,uv=ub>hlBit()||ub===2,a=hlAc(),b=uv?ub:hlBit(),bad=uv?UYY[ub]:HLY[b],va=Math.round(kl(hlGun()/6)*100),vb=uv?ub===2?8:38:Math.round(100-hlYor()),h=('<button data-a="hl0" class="h'+a+'" style="--v:'+va+'%" aria-label="Erzak: '+HLG()+'">'+ik('ac0',24)+'<b>'+HLG()+'</b></button>')+('<button data-a="hl0" class="h'+b+'" style="--v:'+vb+'%" aria-label="Dinçlik: '+bad+'">'+ik(uv?'uyk9':'yor0',24)+'<b>'+bad+'</b></button>');if(h!==HL0K){HL0K=h;e.innerHTML=h}}}
EY.hl0=async()=>{if(kilit)return;ses('tik');const g=hlGun(),y=hlYor(),a=hlAc(),b=hlBit(),yv=Math.round(y*.3),f=yukN()>yukM(),hr=mod==='harita',kmp=hr&&!H.kamp&&y>15,
 st=(i,ad,s,v,c,t)=>['<div class="hl-s h'+c+'"><i>'+ik(i,26)+'</i><div><b>'+ad+'<em>'+s+'</em></b><span class="hl-b"><u style="width:'+Math.round(v*100)+'%"></u></span><small>'+t+'</small></div></div>'];
 const c=await kart(tekYol()?'Hâlin':'Kervanın hâli','',[...(kmp?[['Kamp kur',tekYol()?'Bir gece dinlenirsin':'Bir gece dinlenirler','nar']]:[]),...(yyL().length?[['Yükünden ye',MAL[yyL()[0]].ad,'']]:[]),['Giderlere bak','','alt'],['Tamam','',kmp?'alt':'nar']],[
  st('ac0','Erzak',HLG(),kl(g/6),a,G.erzak<=0?acYaz()+'.':`${Math.floor(G.erzak)} erzak var, yolda yeniyor.${yyE()>=1?` Yükünde ${Math.floor(yyE())} erzaklık yiyecek de var.`:''} Kervan kalabalıklaştıkça çabuk biter. `+(a?hr?'Yakın bir şehirde handan al.':'Handan erzak al.':tekYol()?'Biterse dörtte bir yavaşlarsın.':'Biterse dörtte bir yavaşlarsınız, hayvanların ve askerlerin canı azalır.')),
  st('yor0',tekYol()?'Atın':'Hayvanlar',HLY[b],1-y/100,b,(yv>2?'Yorgunluk yolu %'+yv+' yavaşlatıyor. ':tekYol()?'Yol gittikçe yorulur. ':'Yürüdükçe yorulurlar. ')+(f?'Fazla yük daha çok yoruyor.':hr?tekYol()?'Kamp kurunca dinlenir.':'Kamp kurunca dinlenirler.':'Handa uyursan dinlenirler.'))],'hl0k'+(hr?'':' hl3k'));
 if(kmp&&c===0&&!H.kamp)return EY.kamp();{const y9=yyL().length?1:0;if(y9&&c===(kmp?1:0))return yyKart()}if(c===(kmp?1:0)+(yyL().length?1:0)){SONS.canta='kervan';EY.dug('canta')}};
/* ---------- kervanın üstündeki balon ---------- */
const HLB=(()=>{const e=document.createElement('div');e.id='hlb';e.hidden=true;$('etk').after(e);return e})();let HLS='';
function hlYer(){const v=G&&mod==='harita'&&!kilit&&!H.kamp&&$('panel').hidden&&!GR&&(hlAc()===2?'ac0':hlBit()?'yor0':'');if(!v||!VPs){HLB.hidden=true;HLS='';return}const p=izdus(G.x,yk(G.x,G.z)+2.6,G.z);if(!p[2]){HLB.hidden=true;return}const s=v+(v==='ac0'?2:hlBit())+(G.erzak<=0)+tekYol();if(HLS!==s){HLS=s;HLB.className='h'+(v==='ac0'?2:hlBit());HLB.innerHTML=ik(v,20)+'<span>'+(v==='ac0'?G.erzak<=0?tekYol()?'Açım, %25 yavaşım':'Açız, %25 yavaşız':'Erzak bitiyor':tekYol()?hlBit()>1?'Atın bitkin':'Atın yoruldu':hlBit()>1?'Yürüyemiyoruz':'Yorulduk')+'</span>'}HLB.hidden=false;HLB.style.transform='translate('+p[0].toFixed(1)+'px,'+p[1].toFixed(1)+'px) translate(-50%,-100%)'}
{const _e=etkYer;etkYer=function(){_e();if(VPs)hlYer()}}
{const _h=hud;hud=function(...a){const r=_h(...a);if(G&&P)hlYer();return r}}
/* yorgun kervan ter döker */
{const _c=haritaCiz;haritaCiz=function(){_c();const b=G&&H.git&&!kilit?hlBit():0;if(b&&Math.random()<(KAM.dt||0)*3*b)pt(G.x+rr(-.5,.5),yk(G.x,G.z)+1.1,G.z+rr(-.7,.5),rr(-.5,.5),.7,rr(-.3,.3),.7,.13,0x7fd4f0,.9,0,-1.4)}}
/* eşik geçilince bir kere söyle */
{const _g=gunGec;gunGec=function(d){const a=hlAc(),b=hlBit();_g(d);if(rhVar()||GR||mod!=='harita')return;const a2=hlAc(),b2=hlBit();if(a2>a&&G.erzak>0)pop(a2===1?'Erzak '+yolSr(hlGun(),2)+' yola daha yeter':'Erzak bitmek üzere, yakın şehre uğra','#ffce7a','hbr');if(b2>b)pop(b2===1?'Hayvanlar yoruldu, yavaşladılar. Kamp kurabilirsin':'Hayvanlar bitkin, kamp kurmazsan hastalanırlar',b2>1?'#ff9aa8':'#ffce7a','hbr')}}
