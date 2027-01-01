/* Köyler ve şehirlerin hâli: sözler */
const KOYT={
 koy1:['Köyde herkesin adı aynı. Seslenince bütün köy dönüyor, bu yüzden hiç yabancılık çekmiyorsun.','Muhtar seni karşıladı, sonra kendini tanıttı, sonra muhtar olmadığını söyledi.'],
 koy2:['Kapılar dışarıdan kilitli. “İçeride kalmak isteyen kendini tutsun diye,” dediler.','Eve girmek için çıkıyorsun, çıkmak için giriyorsun. Buğday bile ters savruluyor.'],
 golge:['Öğlen vakti kimsenin gölgesi yok. Sormak ayıpmış, sormadın.','Bir adam gölgesini harmanda unutmuş. Yarın alacakmış.'],
 borc:['Köyün bütün evleri birbirine borçlu. Hesap yuvarlak, kimse bozmak istemiyor.','“Hoş geldin,” dediler. “Bizde herkes borçludur, sen de otur, sana da bir şey buluruz.”'],
 islak:['Balık kapıya kadar geliyor, kapıyı çalıyor. Açmazsan küsüyor.','Çocuklar yüzmeyi yürümekten önce öğreniyor. Bazıları yürümeye hiç gerek görmemiş.'],
 yarim:['Değirmenin yarısı var. Öbür yarısını rüzgâr almış, geri getireceğine söz vermiş.','Un iki kere öğütülüyor, çünkü her seferinde yarısı öğütülüyor.'],
 keci:['Köyde bir keçi mahkemesi var. Hâkim keçi. Kararları kesin, gerekçesi ot.','İki komşu davalıydı. Keçi ikisinin de evrakını yedi, barıştılar.'],
 ucbacak:['Bütün iskemleler üç bacaklı. “Dördüncüsü hep fikir ayrılığı çıkarıyordu,” dedi marangoz.','Arpa tarlasında bir korkuluk var. Kuşlar onunla oturup konuşuyor.'],
 derin:['Kuyuya taş attın, ses gelmedi. “Akşama gelir,” dediler.','Kuyunun dibinde başka bir köy varmış. Onlar da kendi kuyularına bakıp aynısını söylüyormuş.'],
 sirt:['Evlerin hepsi yola sırtını dönmüş. “Yol da bize sırtını dönmüştü,” dediler. “Önce o başladı.”','Zeytinler sabırla bekliyor. Köylüler zeytinleri sabırla bekliyor.'],
 uyku:['Değirmen uyuyor. Uyandırmıyorlar, uykusunda daha ince öğütüyormuş.','Parmak uçlarında yürüyen bir köy. Tek ses, un.'],
 sontarla:['“Bundan sonra tarla yok,” dediler. İleride bir tarla gördün. “O sayılmaz,” dediler.','Sınır taşı her yıl bir adım yürüyormuş. Kimse taşı suçlamıyor, manzara güzel.'],
 odunc:['Meydandaki ağaç ödünç. Kimden aldıklarını unutmuşlar, her sabah özür diliyorlar.','Pirinç tarlasında herkes aynı türküyü söylüyor, ama farklı yerinden.'],
 coven:['Koyunlar taranmış, çobanlar taranmamış. Öncelik meselesi.','Yün burada o kadar yumuşak ki rüzgâr bile ayakkabısını çıkarıyor.']};
const KOYY=['Dumanın kokusu yerinde duruyor. Kapıları olmayan evlerin önünde insanlar kapı bekler gibi oturmuş.','Kimse “ne oldu” diye sormanı istemiyor. Bir kadın bir tencereyi, içinde yemek varmış gibi karıştırıyor.','Yağmacılar ambarı almış, süpürgeyi bırakmış. Şimdi her yer çok temiz.'];
const KOYL_=['“Şehir bizim ekmeği yer, bizim şiveye güler. Ekmek de şiveli ama, fark etmiyor.”','“Kağnıyı öküz çeker, öküzü sabır çeker, sabrı ben çekerim.”','“Hangi şehre satacağımızı kavga ederek seçiyoruz. Kavga demokratik.”','“Bulut geçti bugün. Selam verdi, durmadı. O da şehre gidiyor herhalde.”','“Toprağa sordum, bu yıl nasıl? Ayağımı yuttu. Çamur demek iyi demek.”','“Oğlan şehre gitti, ‘burada herkes koşuyor’ diye yazmış. Kovalayan yokmuş üstelik.”'];
const KAGN=['Kağnının sahibi öküzlerle konuşuyordu. Seni görünce sustu, öküzler anlatmaya devam etti.','“Tekerleği yağlamıyorum,” dedi. “Gıcırdamazsa uyuyoruz. Hem ben hem öküz.”','Kağnı o kadar yavaş ki gölgesi önden gitmiş. Şehirde yer tutuyormuş.'];
const KNTR=['Kantarcı çuvalları tarttı, sonra kendini tarttı, farkı deftere yazdı.','Kantarcı çuvala kulağını dayadı. “Taze,” dedi. “Hâlâ tarlayı anlatıyor.”','Ambarın kedisi çuvalları tek tek kokladı. Kedi onaylayınca kantarcı da onayladı.'];
/* ekmek fiyatına göre fırıncı: bol, idare, kıt, aç */
const FRNC={bol:['“Ekmek ucuz, moral pahalı. Ambar o kadar dolu ki fareler seçiyor.”','“Un bol. Dün canım sıkıldı, ekmekten kale yaptım. Kuşatıldı, yendi.”','“Bu bollukta herkes evleniyor. Pastayı kim yapacak? Ben. Kim uyumuyor? Ben.”'],
 idare:['“İdare ediyoruz. İdare de bizi ediyor.”','“Un geliyor, un gidiyor. Ben arada duran adamım.”','“Sabah kuyruğu üç kişi. İkisi sohbete geliyor.”'],
 kit:['“Hamuru uzatıyorum. Hamur da bana bakıp ‘daha ne kadar’ diyor.”','“Kağnılar başka şehre sapıyor. Orada ne var? Para var. Ben olsam ben de saparım, ama fırın yürümüyor.”','“Ekmek küçüldü diyorlar. Küçülmedi, uzaktan bakıyorsunuz.”'],
 ac:['“Fırın sıcak, içi boş. İnsan gibi.”','“Kuyruğun sonunu görmüyorum. Kuyruk da başını görmüyor. Birbirimize güveniyoruz.”','“Bugün kokusunu sattım. Yarın onu da bulamam.”']};
const SEHH={zengin:['Yeni bir ayakkabı aldım. Eskisi küstü, onu da giyiyorum, sırayla.','Çarşıda herkes “buyur” diyor. Bir şey istemeye korkuyorsun, veriyorlar.','Komşu kapısını boyattı. Şimdi bütün sokak boyuyor. Zenginlik bulaşıcı.'],
 yoksul:['Komşu dükkânını kapattı, anahtarı da sattı.','Bu sokakta eskiden gürültüden uyuyamazdık. Şimdi sessizlikten uyuyamıyoruz.','Göçen göçene. Ben kalıyorum, birisi “eskiden” demeli.'],
 ac:['Ekmek için sıraya girdim, sıra beni eve kadar getirdi.','Çocuğa masal anlatıyorum, içinde pilav geçen yeri iki kere istiyor.','Köylerden kağnı gelmiyor. Yola bakıyoruz, yol da bize.'],
 kalabalik:['Ev bulamadık, bir merdivende oturuyoruz. Manzarası iyi, inen çıkan var.','Su sırasında doğdum, hâlâ öndeyim diye seviniyorum.','Bu şehir gömleğine sığmıyor. Düğme benim kafama geldi.'],
 insaat:['Suru yıkıyorlar. Dedem o suru yapmıştı, babam boyamıştı. Ben de seyrediyorum, aile işi.','Bütün gün çekiç. Rüyamda bile bir şey inşa ediyorlar, sabah yerinde yok.','Yeni mahallede komşu kim olacak diye kavga ettik. Daha duvar yok.']};
const DUVR={y:['“Bu duvar seksen yıl ayakta durdu. Yıkarken teşekkür ediyorum, taşlar rahat düşüyor.”','“Suru yıkmak kolay. Zor olan, yıkarken kimseye rüyasında bir şey hatırlatmamak.”','“Taşların arasından bir mektup çıktı. ‘Yıkmayın’ yazıyor. Kim yazdıysa bizi tanıyormuş.”'],
 i:['“Ev dediğin üç duvarla başlar, dördüncüyü komşu yapar.”','“Çatıyı sona bırakıyorum. İnsan gökyüzüne bakmadan ev almasın.”','“Kapıyı önce taktık. Şimdi herkes kapıyı çalıyor, arkasında ev yok.”'],
 b:['“Taş bitti, kereste bitti, laf bitmiyor. Laftan duvar olmuyor, denedim.”']};
const MHAD={carsi:['Yeni Çarşı','Pahalı Sokak','Sonradan Açılan Çarşı'],kisla:['Mızraklar Mahallesi','Erken Kalkanlar','Uygun Adım Mahallesi'],cadir:['Gelenler Mahallesi','Bavulunu Açanlar','Şimdilik Mahallesi'],zanaat:['Ustalar Sokağı','Çekiç Sesi Mahallesi','El Emeği Mahallesi']};
const MHNE={carsi:'Kervan trafiği artınca buraya çarşı kuruldu.',kisla:'Savaş korkusu yüzünden buraya askerler yerleşti.',cadir:'Aç kalan şehirlerden gelenler buraya çadır açtı.',zanaat:'Şehir zenginleşince buraya yeni bir usta taşındı.'};
