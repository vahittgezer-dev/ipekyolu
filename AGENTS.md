# İpek Yolu: kod üzerinde çalışacak yapay zekâ için devir notu

Kullanıcıyla Türkçe, kısa ve günlük dille konuş. Bu dosyayı okumadan değişiklik yapma.

## Oyun
Tarayıcıda 3B kervan, ticaret ve şehir kurma oyunu. Oyuncu ucuza alır, pahalıya satar, atölyede eliyle üretir, sonunda kendi şehrini kurar. Oyunun adı yalnız "İpek Yolu". Telefon (dik ve yatay) ve bilgisayarda oynanır.

## Teknik
- Düz JavaScript ve WebGL2. Derleme, paket, framework yok. Ekleme.
- Bütün `.js` dosyaları `index.html` içindeki sırayla yüklenir ve **aynı global alanı paylaşır**. Yeni bir `const`/`let`/`function` adı eklemeden önce bütün dosyalarda ara: aynı ad iki kere tanımlanırsa oyun hiç açılmaz.
- Bazı fonksiyonlar sonraki dosyalarda sarılır (`const _f=f; f=...`). Bir fonksiyonu değiştirmeden önce başka nerede sarıldığına bak. Dosya sırasını değiştirme.
- Satırlar bilerek uzun ve sıkışık. Yeniden biçimlendirme, bölme, ad değiştirme, "temizleme" yapma.
- Çalıştırma: bu klasörde `python -m http.server 8000`, sonra `http://localhost:8000`.

## Nerede ne var
- `oyun.js`: ana döngü, `kart()` (alttaki seçenek kartı), esnaf, pazarlık, han
- `veri.js`: mallar, şehirler, temel sayılar. `pazar.js`: pazarlık cevapları. `kilim.js`: kilim serip satma
- `hedef.js`: üstteki hedefler. `rehber.js`: ilk yolculuk rehberi
- `ilkmetin.js`: ilk kez yapılan işte çıkan anlatım. `sormetin.js`: "?" düğmesinin metinleri
- `*metin.js`: konuşma ve olay yazıları (yazı düzeltmek için en güvenli yer)
- `sehir.js`, `sehirkur.js`, `ulke.js`, `kale.js`: oyuncunun şehri ve kuşatma
- `demir*.js`, `cam*.js`, `tas*.js`, `cay*.js`, `zanaat.js`: atölyeler
- `canta.css` ve `index.html`: görünüm

## Dokunma
- Kayıt sistemi: `localStorage` anahtarları (`KEY0`, `KEY`, `ipek-*`) ve `G` içindeki alan adları. Değişirse oyuncuların kaydı bozulur.
- `doku.js`, `takim.js`, `kisiler.js`, `model.js`, `hareket.js`, `sv_*`: model, doku ve ses verisi. Açma bile, çok büyükler.
- Para dengesi, pazarlık hesapları, atölye mekaniği. Atölyelerde bilerek hiçbir yerde anlatılmayan davranışlar var: hata sanıp düzeltme, oyundaki metinlere de yazma.
- `MODELLISANS.txt`.

## Kullanıcının kuralları
- İstenen neyse yalnız onu yap. Ek özellik, yan iş ekleme. Fikrin varsa önce söyle.
- Oyundaki yazılar kısa, herkesin anlayacağı Türkçe olsun; argo ya da memur dili olmasın. Düğme ile görevde aynı iş için aynı kelime kullanılsın ("Erzak al" gibi).
- Pencereler 390x664 ve 760x360 ekranda kaydırmadan sığsın.
- Karakterler tombul "chibi" tarzında. İnce çubuk gibi kol çizme.
- Telefonda yürüme çubuğu sağda, düğmeler solda kalır.

## Her değişiklikten sonra
1. Oyunu tarayıcıda aç, konsolda hata olmadığına bak.
2. Değiştirdiğin yere oyunda gerçekten git ve gör. Menüdeki "Şehrini dene" ve "Atölyeleri dene" asıl kayda dokunmadan hızlı deneme açar.
3. Dik telefon, yatay telefon ve bilgisayar boyutunda bak.
4. Her iş için ayrı, küçük bir commit at ve ne değiştirdiğini Türkçe yaz. `git push --force` kullanma.

## Bilinmesi gereken
Bu depo oyunun hazırlanmış kopyası, asıl kaynak başka yerde duruyor. Buradaki değişiklikler sonra kaynağa elle taşınacak; bu yüzden küçük, ayrı ve açıklamalı commit çok önemli.
