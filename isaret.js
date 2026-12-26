/* Düğmelerin üstündeki işaretler: seçince ne olacağı ok, ikon ve yüzdeyle yazar. Etkiler olay verisinden okunur, elle yazılmaz. */
const CPI={altin:'<circle cx="8" cy="8" r="6.500" fill="#f0b429" stroke="#8a5a0a" stroke-width="1.500"/><path d="M8 4.500v7M6 6.500h4" stroke="#8a5a0a" stroke-width="1.400"/>',
 ogun:'<path d="M2 8.500C2 5 5 3.500 8 3.500s6 1.500 6 5c0 2.500-1.500 4-6 4s-6-1.500-6-4z" fill="#d99a4a" stroke="#7a4a1a" stroke-width="1.400"/><path d="M5.500 6l1 3M9 5.500l1 3" stroke="#7a4a1a" stroke-width="1.200"/>',
 saat:'<circle cx="8" cy="8" r="6.300" fill="#fff" stroke="#3a5a78" stroke-width="1.600"/><path d="M8 4.500V8l2.500 1.500" fill="none" stroke="#3a5a78" stroke-width="1.600"/>',
 yuk:'<path d="M2 5l6-3 6 3v6.500L8 14.500 2 11.500z" fill="#c98a4a" stroke="#6a3f18" stroke-width="1.300"/><path d="M2 5l6 3 6-3M8 8v6.500" fill="none" stroke="#6a3f18" stroke-width="1.300"/>',
 hayvan:'<path d="M2 13V8c0-2 1.500-3 3-3 .8-2 3-2 3.800 0 1 0 1.200.4 1.200 1L12 3l2 1-1.500 5V13M5.500 13v-3h4v3" fill="#d2a25e" stroke="#6a4318" stroke-width="1.200"/>',
 asker:'<path d="M8 1.800l5 2v4c0 3.400-2.200 5.400-5 6.500-2.800-1.100-5-3.100-5-6.500v-4z" fill="#8fa6b8" stroke="#33485a" stroke-width="1.400"/>'};
const cpi=k=>CPI[k]?`<svg viewBox="0 0 16 16" aria-hidden="true">${CPI[k]}</svg>`:'';
/* c: i iyi, k kötü, n nötr, s şans */
const cip=(t,c='n',k)=>`<i class="cp ${c}">${cpi(k)}${k==='ogun'&&G?.hay?String(t).replace(/^([−+]?)([\d.]+)$/,(_,i,n)=>i+gn8(+n)+' erzak'):t}</i>`,cips=(...a)=>a.filter(Boolean).join('');
const OKY=v=>v>0?'▲':'▼',cipV=(v,ad,k,ters)=>v?cip(`${v>0?'+':'−'}${abs(v)}${ad?' '+ad:''}`,(v>0)!==!!ters?'i':'k',k):'',cipO=(v,ad,ters)=>v?cip(`${abs(v)>=5?OKY(v)+OKY(v):OKY(v)} ${ad}`,(v>0)!==!!ters?'i':'k'):'';
const cipSaat=h=>h>=20?cip('1 gün','k','saat'):h?cip(Math.round(h)+' saat','k','saat'):'';
/* yüzdeli seçenek: tutarsa, tutmazsa */
const cipSans=(p,a,b)=>{const y=Math.round(p*100);return`<span class="cpy">${cip('%'+y,'s i')}${a||cip('bir şey olmaz')}</span><span class="cpy">${cip('%'+(100-y),'s k')}${b||cip('bir şey olmaz')}</span>`};
function fxT(e,yl){const l=[];const a=(e.kz||0)-(yl?0:e.al||0)+(e.para||0);
 l.push(cipV(a,'','altin'),e.pk?cip('+24 ile 58','i','altin'):'',cipV(e.kasa,'kasaya','altin'),cipV(e.kp,'kervana','altin'),cipV(e.er,'','ogun'),
  e.v?cip(`+${e.v[1]} ${kc(MAL[e.v[0]].ad)}`,'i','yuk'):'',e.vr?cip('+1 yük','i','yuk'):'',e.m&&!yl?cip(`−${e.m[1]} ${kc(MAL[e.m[0]].ad)}`,'k','yuk'):'',e.ky?cip('−1 yük','k','yuk'):'',cipV(-(e.mal||0)-(e.yuk||0),'yük','yuk'),
  e.asE?cip('+1 asker','i','asker'):'',cipSaat(e.saat||0),e.gec?cip('1 gün gecikir','k','saat'):'',
  cipO(e.nam,'Nam'),cipO(e.soz,'Söz'),cipO(e.golge,'Gölge',1),cipO((e.un||0)*3,'Dükkânın ünü'),cipO((e.h||0)*2,'Adamın gönlü'),
  e.yor?cip('▲ Dinlenir','i','hayvan'):'',e.yo?cip(e.yo>0?'▼ Yorulur':'▲ Dinlenir',e.yo>0?'k':'i','hayvan'):'',cipO(e.hyc,'Hayvan sağlığı'),e.can?cip('▲ İyileşir','i','asker'):'',e.asc?cip('▼ Yaralanır','k','asker'):'',e.hz?cip('▲ Hız','i'):'',e.ty?cip('Fiyat haberi','i'):'');
 const r=l.filter(Boolean);if(e.xp&&r.length<2)r.push(cip('▲ Tecrübe','i'));return r.join('')}
const FXG=['zn','b','iz','bbk','lk'];
function fx(o){const e=o[2]||{};if(e.zar)return cipSans(.55,cip('+45','i','altin'),cip('−40','k','altin'));
 if(!e.e)return fxT(e)||(FXG.some(k=>e[k])?cip('Sonra belli olur'):cip('Bedava, etkisi yok'));
 const a=e.e,b=o[5]||{},ort=a.al&&a.al===b.al;return(ort?cipV(-a.al,'','altin'):'')+cipSans(e.p,fxT(a,ort),fxT(b,ort))}
/* kanun etkisi */
const fxK=f=>cips(cipO(f.b*20,'Büyüme'),f.g?cip(`${OKY(f.g)} Gelir %${abs(Math.round(f.g*100))}`,f.g>0?'i':'k','altin'):'',cipO(f.h,'Huzur'));
/* tacirlerin derdi */
const fxH=e=>cips(cipV(e.a,'','altin'),cipO(e.h,'Hatır'),cipO((e.b||0)*2,'Sana borçlanır'),cipO(e.s,'Söz'),cipO(e.n,'Nam'),cipO(e.g,'Gölge',1))||cip('Etkisi yok');
/* elle yazılmış kısa ipuçlarını da işarete çevir */
function cpCev(t){if(!t||t.startsWith('<'))return t||'';let q;const s=t.trim();
 if(q=s.match(/^(\d+) altın$/))return cip('−'+q[1],'k','altin');if(q=s.match(/^(\d+) erzak$/))return cip('−'+q[1],'k','ogun');if(q=s.match(/^(\d+) yük (.+)$/))return cip(`−${q[1]} ${q[2]}`,'k','yuk');
 if(/^(birkaç saat|bir saat|yarım gün|bir gün gider|akşama kadar)$/i.test(s))return cip(s,'k','saat');return s}
const cpSar=t=>{const u=cpCev(t);return!u?'':u.startsWith('<')?`<span class="cps">${u}</span>`:`<small>${u}</small>`};
/* pazarlık düğmeleri: fiyatı hangi yöne iter */
function pzIs(k){const z=PZ,g=cip((z.al?'▼':'▲')+' fiyat','i'),kt=cip((z.al?'▲':'▼')+' fiyat','k'),yz=p=>`%${Math.round(kl(p)*100)}`;
 if(k==='laf')return cip('▲ keyfi','i');if(k==='incele')return g;if(k==='takas')return cip('daha az öde','i');
 if(k==='kalk')return cip(`${yz(TAK.kalk[z.t][0]+z.key*.07+(abs(z.acg-pzL(z))/pzL(z)<.25?.08:-.06))} ${z.al?'▼':'▲'}`,'s i');
 if(k==='rakip'&&!ornek(z))return cip(`${yz(1-({hesap:.8,kumar:.62,merak:.35,geveze:.35}[z.t]||.5))} ${z.al?'▼':'▲'}`,'s i');
 const e=TAK[k]?.[z.t];if(!e)return'';if(!z.tn?.bil)return cip('?');return e[1]>.015?g:e[0]<0||e[1]<0?kt:cip('boşuna')}
/* sonuç kartında: ne değişti */
const fxSon=e=>{const t=fxT(e);return t?[[`<span class="cps son">${t}</span>`]]:[]};
