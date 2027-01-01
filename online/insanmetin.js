/* Handa tanışılan insanlar: her oyuncuda başka çıkar. Ad, lakap, memleket, iş, dert ve huy ayrı ayrı seçilir */
const HKAE=['Halil','Osman','Yusuf','Mehmet','İsmail','Kadir','Veli','Salih','Hamza','Recep','Musa','Cemal','Ali','Hasan','Süleyman','Nuri','Rasim','Tevfik','Abbas','İlyas','Şaban','Yunus','Kenan','Rıfat','Bayram','Emin'],
 HKAK=['Ayşe','Fatma','Hatice','Emine','Zeliha','Gülsüm','Şerife','Nazlı','Meryem','Elif','Saliha','Cemile','Naciye','Hanife','Sultan','Döndü','Perihan','Leyla','Kezban','Safiye','Bahriye','Nigâr','Huriye','Asuman'],
 HKLE=['Uzun','Sessiz','Kara','Deli','Tatlı','Çilli','Uykucu','Aceleci','Güleç','İnce','Koca','Dertli','Şanslı','Unutkan','Sakar','Telaşlı','Meraklı','Tok','Yanık','Kavgacı'],
 HKLK=['Sarı','Güleç','Uzun','Dilli','Kınalı','Aceleci','Tatlı','Sessiz','Deli','Meraklı','Kara','Unutkan','İnce','Çilli','Dertli','Şen','Sakar','Telaşlı'],
 HKMM=['Halepli','Bağdatlı','Tebrizli','İsfahanlı','Semerkantlı','Kaşgarlı','Musullu','Antepli','Erzurumlu','Konyalı','Vanlı','Mardinli','Buharalı','Hemedanlı'];
/* ağırlığı: işler. kad 1 yalnız kadın, 0 yalnız erkek, yoksa ikisi de olur. oz: hangi özellik işine yarar */
const HKMS=[
 {is:'halıcı',ur:['hali',17,5],oz:'Halı dokur',laf:['“Bu halıyı üç ayda dokudum. Kedi üç dakikada yerleşti.”','“Ters taraftan bakınca da güzel. Ben hep ters taraftan bakıyorum.”']},
 {is:'mumcu',ur:['mum',6,14],oz:'Mum döker',laf:['“Mum dibine ışık vermez derler. Ben de paramı oraya saklıyorum.”','“Bir mum döktüm, iki gün yandı. Ben o kadar dayanamam.”']},
 {is:'nalbant',yr:'gur',hz:.85,oz:'Kervanların daha çabuk gider',laf:['“Atla konuşurum, eşekle tartışırım, deveyle küsüz.”','“Katıra nal çaktım, teşekkür etmedi. Alıştım.”']},
 {is:'bostancı',yr:'gur',ur:['erz',9,20],oz:'Erzak yetiştirir',laf:['“Kabaklarla konuşuyorum. Biri cevap verdi, onu ayrı diktim.”','“Karpuz büyüyor, ben küçülüyorum. Yakında aynı boydayız.”']},
 {is:'dokumacı',ur:['sal',28,6],oz:'Şal dokur',laf:['“Bu şalın yarısını gece dokudum. Hangi yarısı, belli oluyor.”','“İpliği sakladım, kimse bulamasın diye. Ben de bulamadım.”']},
 {is:'kâtip',kv:1,oz:'Aynı anda iki kervan yollayabilirsin',laf:['“Hesabı üç kere yaptım, üçü de başka çıktı. En güzelini seçtim.”','“Annene mektup yazdım. Cevap geldi, benim anneme benziyor.”']},
 {is:'camcı',ur:['cam',14,8],oz:'Cam üfler',laf:['“Bardak yaptım, su koydum, bardağı göremedim. O kadar temizmiş.”','“Cam sabırlıdır. Bir kere sinirlenir, o da son kere.”']},
 {is:'taşçı',yr:'gur',kad:0,ur:['tas',7,30],oz:'Yapılar için taş yontar',laf:['“Taş dediğin inatçı olur. Ben de inatçıyım, iyi anlaşıyoruz.”','“Taşa üç kere vurdum, dördüncüde o bana vurdu.”']},
 {is:'baharatçı',ur:['safran',50,4],oz:'Safran yetiştirir',laf:['“Safranı tane tane sayarım. Dün biri hapşırdı, üç günlük emek uçtu.”','“Çay demli olmalı, laf kısa. Bende ikisi de ters.”']},
 {is:'ebe',kad:1,bb:1,oz:'Köyde bebek sesi eksik olmaz',laf:['“Dün gece ikiz oldu. Baba birincide güldü, ikincide bayıldı.”','“Bebek kime benziyor dediler. Bana, dedim. Herkes sustu.”']},
 {is:'gülsuyucu',ur:['gulsuyu',26,6],oz:'Gül suyu yapar',laf:['“Bir sepet gülden bir şişe su çıkıyor. Gerisi dikenmiş meğer.”','“Üstüme gül suyu döküldü. Üç gündür arılarla geziyorum.”']},
 {is:'çömlekçi',ur:['comlek',4,16],oz:'Çömlek yapar',laf:['“Çömlek düşünce ağlamam. Eskiden ağlardım, çömlek yetişmiyordu.”','“Bu testinin kulpu yok. Herkes nereden tutacağını soruyor. Alttan.”']},
 {is:'arıcı',yr:'gur',ur:['erz',8,22],oz:'Bal ve erzak getirir',laf:['“Arılar beni tanır. Bir tanesi tanımıyormuş, burnumdan soktu.”','“İyi bal ağır akar. Ben beklerken ekmeği yemişim.”']},
 {is:'pehlivan',yr:'gur',gz:1,kad:0,ur:['odun',5,40],oz:'Omzunda odun taşır',laf:['“Güreşte sırtım yere gelmez. Gece yatarken geliyor, o sayılmaz.”','“Kapıdan yan giriyorum. Kapı alıştı, ben alışamadım.”']},
 {is:'oduncu',yr:'gur',gz:1,kad:0,ur:['odun',6,36],oz:'Köye odun getirir',laf:['“Ağaca vurmadan önce selam veririm. Cevap verirse başka ağaca giderim.”','“Baltayı bilemek yarım gün, kesmek beş dakika. Öbür yarım gün oturuyorum.”']},
 {is:'sabuncu',ur:['sabun',5,16],oz:'Sabun kaynatır',laf:['“Elim hep temiz. Yüzümü sorma, ona vakit kalmıyor.”','“Sabunu düşürdüm, yakalayana kadar komşu köye vardık.”']}];
/* dertler: istenen mal %i, sayı ve ek kendiliğinden gelir. yan: yandan duyulan kısa söz */
const HKDR={
 kumas:[['Çadır yandı, açıkta kaldık','“Çadırımız yandı. Bir kapısı kaldı, akşamları onu kapatıp oturuyoruz.”'],['Çocukların üstü başı döküldü','“Çocuk büyüdü, gömlek aynı gömlek. Artık atkı diye takıyor.”']],
 sabun:[['Üç haftadır yoldayız, kimse yanımıza oturmuyor','“Üç haftadır yoldayız. Dün eşek bile yüzünü çevirdi.”'],['Çamaşır yıkayacağım, sabun yok','“Küçük oğlan çamura düştü. Hangisi oğlan, hangisi çamur, seçemedik.”']],
 cam:[['Lambanın camı kırıldı','“Lambanın camı kırıldı. Geceleri birbirimizi sesimizden tanıyoruz.”']],
 bakir:[['Tencere delindi, çorba akıyor','“Tek tenceremiz delindi. Çorbayı içmek için yarışıyoruz.”'],['Kazanı borca verdik','“Kazanı borca karşılık verdik. Şimdi borç yok, yemek de yok.”']],
 baharat:[['Annem hasta, ilacı baharat','“Annem hasta. Baharatlı çorba iyi gelir dediler. Çorba var, baharat yok.”'],['Düğün var, yemeğe baharat yok','“Kızın düğünü yakın, yemeğe katacak baharatım yok. Dünürler boğazına düşkün, beni yerler.”']],
 cay:[['Çay bitti, babam kimseyle konuşmuyor','“Çay bitince babam sustu. İlk gün sevindik, şimdi özledik.”']],
 kagit:[['Kardeşime mektup yazamadım','“Kardeşimden iki yıldır haber yok. Mektubu ezberledim, yazacak kâğıt yok.”']],
 meyve:[['Çocuklara kuruyemiş sözü verdim','“Çocuklara bayramda kuruyemiş alırım dedim, alamadım. Her gün cebime bakıyorlar.”']],
 hali:[['Yer nemli, ninem ağrıdan uyuyamıyor','“Ninem kuru yerde yatıyor. Sabahları onu iki kişi zor kaldırıyoruz.”']],
 altin:[['Hancıya borcum var, çıkamıyorum','“Hancıya borcum var, gidemiyorum. Bekledikçe acıkıyorum, borç da büyüyor.”'],['Yolda kesemi çaldılar','“Yolda kesemi çaldılar. Eve dönecek param da yok, dönecek yüzüm de.”']]};
/* huyunu ele veren sözler: [az, orta, çok]. Sırası HKO ile aynı */
const HKHL=[
 [['“Dün bir çuval kaldırdım. Boş çıktı, yine de belim tutuldu.”','“Kapıyı itemedim. Çekilecekmiş ama ona da gücüm yetmedi.”'],['“Bir çuvalı tek başıma taşırım. İkincide oturur düşünürüm.”','“Odun kırarım. Akşama ben de kırılırım, o ayrı.”'],['“Araba çamura saplanmıştı. İttim, çıktı. Eşek de üstündeymiş, sonra fark ettim.”','“Geçen gün eşeği sırtımda getirdim. Yorulmuştu hayvan.”']],
 [['“Bir tabure yaptım, dört ayağı var. Dördü de başka boyda.”','“Düğme dikeyim dedim, gömleği masaya dikmişim.”'],['“Elimden iş gelir. Biraz geç gelir ama gelir.”','“Kırılan testiyi yapıştırdım. Su tutuyor, sızdırdığını saymazsak.”'],['“Kırık bir kutuyu onardım, sahibi yenisi sandı. Ben de söylemedim.”','“Kaşığa kuş oydum. Kedi iki gündür kaşığın başında bekliyor.”']],
 [['“Adam yirmi dedi, yirmi beş verdim. Yüzü düşmesin diye.”','“Eşek almaya gittim, eşeksiz döndüm. Parayı da orada bıraktım.”'],['“Pazarlık ederim, sonunda ikimiz de biraz küseriz.”','“İndirim istedim, vermedi. Çay söyledi. Çayı ben ödedim.”'],['“Bir keçiyle pazara gittim, akşama iki keçi ve bir şapkayla döndüm.”','“Adam bana mal satmaya geldi, benden mal alıp gitti.”']],
 [['“Buraya gelmek istemiyordum aslında. Öbür tarafa gidiyordum.”','“Kestirmeden gidelim dedim. Üç gün sonra aynı ağaçla karşılaştık.”'],['“Yolu bilirim. Bilmediğim yerde de belli etmem.”','“İki kere kayboldum, ikisinde de güzel yerlere çıktım.”'],['“Gözümü bağla, rüzgârdan nerede olduğumu söylerim.”','“Kervan sisin içinde kaldı. Ben önden yürüdüm, develer bana inandı.”']],
 [['“Gece bir ses duydum, dama çıktım. Kendi horlamammış.”','“Eşkıya görünce ölü taklidi yaptım. Onlar gitti, ben iki saat daha yattım.”'],['“Korkarım ama belli etmem. Dizlerim belli ediyor.”','“Kurtla göz göze geldik. İkimiz de işimiz varmış gibi yaptık.”'],['“Eşkıya yolumu kesti. ‘Geç kaldınız,’ dedim, ‘dün gelecektiniz.’ Utandılar.”','“Karanlıkta bir şey hırladı, ben de hırladım. O kaçtı.”']],
 [['“Ekmek pişsin diye bekleyemem, hamurunu yerim.”','“Balığa gittim, iki dakika bekledim. Gelmediler.”'],['“Beklerim, ama beklediğimi herkese söylerim.”','“Bir işi bitiririm. Arada üç iş daha başlarım, o ayrı.”'],['“Bir ağaç diktim, on yıl bekledim. Şimdi gölgesinde ikincisini bekliyorum.”','“Düğümü açmam üç gün sürdü. İpi kesmek aklıma gelmedi, gelse de kesmezdim.”']],
 [['“Senin malın, benim malım, ne fark eder? Hepimiz kardeşiz.”','“Eski ustam beni çok arar. Ben de onu görünce yolumu değiştiririm.”'],['“Söz verdim mi tutarım. Yalnız az söz veririm.”','“Borcumu öderim. Hatırlatırlarsa daha çabuk öderim.”'],['“Bir kese buldum, sahibini dört şehir aradım. Meğer yan masadaymış.”','“Eski köyüm dağıldı. Kapıyı en son ben kapattım, anahtarı hâlâ bende.”']]];
/* laf her anlatılana uyar: dinle, katıl, takıl */
const HKCV=[['Ee, sonra?','dinle'],['Benim de başıma geldi','katil'],['Hadi canım sen de!','takil']];
const HKTP={dinle:{i:['“Sonrası uzun. Ama sen dinliyorsun, anlatırım.”','“Kimse sonrasını sormaz. Sen sordun ya, otur, uzun bu.”'],k:['“Sonrası yok. Bu kadardı.” Çayına baktı.','“Sen de çok soruyorsun,” dedi ama gülümsedi.']},
 katil:{i:['“Oh be, bir tek ben değilmişim!” Omzuna vurdu.','“Bak, halden anlayan biri çıktı.” Sana doğru yanaştı.'],k:['“Sen de mi? İkimize de geçmiş olsun.”','“Öyle herkes söyler,” dedi, omuz silkti.']},
 takil:{i:['Bir güldü ki yan masa da güldü. Onlar neye güldüğünü bilmiyor.','“Yarısı doğru! Hangi yarısı, onu sen bul.”'],k:['“Yalan mı söylüyorum yani?” Biraz alındı.','“İnanmazsan eşeğe sor. O da oradaydı.”']}};
const HKSL=['“Gel otur, boş. {a} derler bana. {m}yım.”','“Buyur, sandalye sallanıyor ama iyidir. Adım {a}.”','“Sen buralı değilsin. Ben de değilim. {a}, {m}.”','“Otur otur, yalnız çay içilmiyor. {a} ben.”'],
 HKSY=['“Yine sen! Gel, yerini kediye kaptırmadım.”','“Hoş geldin. Çay soğuk ama muhabbet sıcak.”','“Gel, sana anlatacaklarım birikti.”'],
 HKYN=['“Geleyim. Eşyayı toplarım, iki çuval bir çocuk. Kuyunun başında buluşuruz.”','“Tamam! Eşeğe söyleyeyim, son sözü o söylüyor. Yakında oradayız.”','“Madem öyle, geliyoruz. Bizi görünce şaşırma, kalabalığız.”'],
 HKDS=['“Bir düşüneyim. Evdekilere de sorayım, eşeğe de.”','“Aklıma yattı ama hemen söz vermeyeyim. Haber ederim.”','“Bir gece uyuyayım üstüne. Belki rüyamda köyünü görürüm.”'],
 HKHY=['“Daha dün tanıştık. Köy değiştirmek gömlek değiştirmek değil.”','“Yok, şimdi olmaz. Ama sorman hoşuma gitti.”','“Şimdilik yerim iyi. Ama aklımda dursun.”'],
 HKGL=['“Demek köy burası! Anlattığından küçük, ama kuyusu güzel.”','“Geldik! Yolda üç kere kaybolduk, ikisinde bilerek.”','“Selam! Eşyaların yarısı yolda, yarısı eşekte. Eşek de yolda.”'],
 HKTS=['“Bunu benim için mi getirdin?” Bir süre konuşamadı. Sonra çok konuştu.','“Allah razı olsun.” Gözünü sildi, soğandan dedi. Soğan yoktu.','“Bunu unutmam. Unutkanım ama bunu unutmam.”'],
 HKGD=['“Kısmet buraya kadarmış. Kapıyı açık bırakıyorum, sinek girsin.”','“Peki. Eşek zaten alışamamıştı.”'];
/* handa oyalananların kendi aralarında laflaması */
const HKLF=['Çorbam soğudu, laf bitmedi','Eşek ondan akıllı, ama eşek susuyor','Yarın çıkarız dedik, üçüncü gün bu','Ocağa bir odun daha atın','Üç keçi verdim, bir horoz aldım','Sazcı hep aynı türküyü çalıyor','Hesabı sen öde, ben dua edeyim','Rüyamda çorba gördüm, tuzsuzdu'];
