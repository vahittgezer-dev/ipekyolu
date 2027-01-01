/* İlk 10 dakikanın sözleri (ilkon.js). Herkes tek kısa cümle söyler, oyun durmaz */
const ILS={
 bas:['Dayı','“Yeğenim yetiş! Kervanı soyuyorlar, adamlarım senin emrinde!”'],
 yak:['Kara Haydar','“Develer artık bizim. Sen eve dön, annen merak eder!”'],
 hiz:['Dayı','“Atını sür yeğenim, kaçmasınlar!”','Sol alttaki Hızlan’a bas'],
 huc:['Dayı','“Burun buruna geldik! Sal askerleri!”','Hücum’a bas, askerlerin saldırsın'],
 yag:['Dayı','“Okçular hazır, yağdır okları!”','Sol alttaki Ok yağmuru’na bas'],
 ok:['Dayı','“Oku boşa atma, parayla alıyoruz!”','Düz ok düğmesindeki sayı, kalan okun'],
 yari:['Dayı','“Dağılıyorlar! Bastır yeğenim, bastır!”'],
 top:['Dayı','“Güzel! Böyle devam!”','Güçler dolunca düğmesine yine basabilirsin'],
 kac:['Kara Haydar','“Bu iş burada bitmez! Köprüyü tutarım, geçin de görelim!”'],
 kop:['Sakız Hatun','“Sen köprüye koş, biz yanları tutarız!”']},
 ILY=['Sağ alttaki yuvarlakla yürü','W A S D ile yürü'],
 ILD=[['“Kolum kırıldı ama dilim sağlam, yengen çok üzülecek. Bundan sonra bu kervan senin yeğenim.”','Benim mi?'],
  ['“Bu pelerin de bu sancak da dedenden kaldı. Üstündeki deve altından. Gerçeği hiç bu kadar uslu durmadı.”','Pelerini giy'],
  ['“Askerler beni eve götürsün, biri senin yanında kalsın. İyileşince hepsini sana yollarım. Haydar’ı da sana bırakıyorum.”','Söz, dayı']],
 ILK={gel:'“Kara Haydar köprüyü tutmuş, geçenden para alıyor. Dün benden iki kere aldı. Üç takım toplandık, dördüncü sen ol. Dayın da askerlerini sana yolladı, dışarıda bekliyorlar.”',
  gel2:'“Köprü hâlâ Haydar’da. Askerlerin hazır, seni bekliyoruz.”',
  kaz:'“Haydar kaçarken çizmesinin tekini bıraktı. Köprü açıldı, çizmeyi de direğe astık.”',
  kay:'“Sen düştün ama biz bırakmadık. Sonunda Haydar yoruldu, gitti. Köprü açıldı, bir dahakine sen kovalarsın.”'},
 ILH=[
 {ad:'Köyü büyüt',n:'Tarla aç, fırın kur, üç aile olun',s:'“Köyü duydum. Ekmeğin kokusu buraya kadar geldi, yengen inanmadı ama ben kokladım.”'},
 {ad:'Uzağa kervan yolla',n:'Malını uzak bir şehirde sat, daha çok kazan',s:'“Uzaklara mal satmışsın! Ben o yolu üç kere gittim, dördünde kayboldum.”'},
 {ad:'Orduyu güçlendir',n:'Askerlerini daha iyi silahlarla donat',s:'“Askerleri görmüşler, pırıl pırılmış. Bende o kadar parlamazlardı, ben de parlamazdım.”'}];
