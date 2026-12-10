import type { GuideText } from "./guides";

export const guidesTr: Record<string, GuideText> = {
  "how-to-compress-pdf": {
    title: "PDF boyutu nasıl küçültülür? Kaliteyi bozmadan sıkıştırma rehberi",
    description: "PDF'leri neyin büyüttüğünü, hangi sıkıştırma seviyesini ne zaman seçmen gerektiğini ve e-posta ya da form sınırlarına nasıl uyacağını anlatıyoruz.",
    body: `Bir PDF'i e-postayla göndermeye çalışırken “ek çok büyük” uyarısı almak ya da bir başvuru formunun “en fazla 5 MB” sınırına takılmak çok sık yaşanır. İyi haber şu: çoğu PDF, okunabilirliğinden hiçbir şey kaybetmeden birkaç kat küçültülebilir. Bunun için önce dosyayı neyin büyüttüğünü anlamak gerekir.

## PDF'leri büyüten nedir?

Yalnızca metinden oluşan bir PDF genellikle çok küçüktür; 50 sayfalık bir rapor bile birkaç yüz kilobaytı geçmez. Dosyayı asıl büyüten şeyler şunlardır:

- **Yüksek çözünürlüklü görseller.** Telefonla çekilmiş ya da 600 DPI taranmış bir sayfa tek başına birkaç megabayt olabilir.
- **Taranmış belgeler.** Tarayıcıdan çıkan her sayfa aslında bir fotoğraftır. 20 sayfalık bir tarama kolayca 30-40 MB olur.
- **Gömülü yazı tipleri.** Özel yazı tipleri dosyaya tamamen gömüldüğünde her biri yüzlerce kilobayt ekleyebilir.
- **Gereksiz veriler.** Bazı programlar düzenleme geçmişini, küçük önizlemeleri ve kullanılmayan nesneleri dosyada bırakır.

## Hangi sıkıştırma seviyesini seçmeliyim?

[PDF Sıkıştır](/compress-pdf) aracında üç seviye var ve her biri farklı bir ihtiyaca göre tasarlandı.

### Hafif

Görüntülere dokunmaz; dosya yapısını düzenler, tekrar eden verileri birleştirir ve gereksiz nesneleri temizler. Kayıpsızdır. Dosyan resmi bir arşiv belgesiyse ya da baskı kalitesi önemliyse bu seviyeyi seç. Kazanç genellikle yüzde 5 ile 30 arasındadır.

### Önerilen

Görselleri ekranda ve normal baskıda fark edilmeyecek bir çözünürlüğe indirir. Çoğu belge için en doğru seçimdir. Taranmış ve fotoğraflı dosyalarda yüzde 50-80 küçülme sık görülür.

### Maksimum

En küçük dosyayı hedefler. Görsellerde yakından bakınca yumuşama fark edilebilir, ama metin okunaklı kalır. Boyut sınırı çok katı olan formlar için idealdir.

## Cihazda mı, bulutta mı?

PDFixx'te sıkıştırmayı iki yerde yaptırabilirsin. **Cihazda** sıkıştırma, dosyanı hiçbir yere göndermez; gizli belgeler için en güvenli yoldur. Ancak güçlü sıkıştırmada sayfalar görüntüye çevrildiği için metin artık seçilemez ve aranamaz.

**Bulutta** sıkıştırma, dosyayı şifreli bağlantıyla güvenli bir sunucuya gönderir ve işlemden sonra siler. Görselleri tek tek optimize ettiği için metin seçilebilir kalır. Belgede arama yapman ya da metni kopyalaman gerekecekse bulutu seç.

## Adım adım PDF sıkıştırma

1. [PDF Sıkıştır](/compress-pdf) aracını aç ve dosyanı seç.
2. Bir seviye seç. Emin değilsen “Önerilen” ile başla.
3. İşlemin nerede yapılacağını seç.
4. “Sıkıştır”a bas. Sonuç ekranında eski ve yeni boyutu, yüzde kaç küçüldüğünü görürsün.
5. Sonuç yeterince küçük değilse aynı dosyayı “Maksimum” ile yeniden dene.

## Sık karşılaşılan boyut sınırları

- Gmail ve çoğu e-posta servisi ekleri yaklaşık 20-25 MB ile sınırlar.
- Kamu kurumlarının ve üniversitelerin başvuru sistemleri çoğu zaman dosya başına 2 ile 10 MB arasında sınır koyar.
- Mesajlaşma uygulamaları büyük belgeleri kabul etse de küçük dosyalar karşı tarafta çok daha hızlı açılır.

## Dosya hâlâ büyükse ne yapmalı?

- **Gereksiz sayfaları çıkar.** [PDF Böl](/split-pdf) ile yalnızca gerekli sayfaları ayır.
- **Taramayı baştan doğru yap.** Belgeler için 200-300 DPI yeterlidir; 600 DPI gereksiz yere dört kat büyük dosya üretir.
- **Fotoğrafları önce küçült.** PDF'e fotoğraf ekleyeceksen önce [Fotoğraf Küçült](/compress-image) ile küçült, sonra PDF'e çevir.
- **Dosyayı ikiye böl.** Sınır dosya başınaysa belgeyi iki parça hâlinde göndermek de bir çözümdür.

## Özet

Çoğu durumda “Önerilen” seviye, kaliteyi korurken dosyayı gönderilebilir hâle getirir. Gizli belgeleri cihazında sıkıştır, metnin seçilebilir kalması gerekiyorsa bulutu kullan. Asıl büyük kazancı ise genellikle taramayı doğru çözünürlükte yapmak sağlar.`,
  },

  "how-to-merge-pdf": {
    title: "PDF dosyaları nasıl birleştirilir? Adım adım rehber",
    description: "Birden fazla PDF'i tek dosyada toplamanın en hızlı yolu, sıralama ipuçları ve birleştirmeden sonra yapman gerekenler.",
    body: `Bir iş başvurusu için özgeçmiş, diploma ve referans mektubunu tek dosyada göndermek; ay sonunda faturaları muhasebeye tek PDF olarak iletmek ya da ayrı ayrı taranmış sayfaları bir araya getirmek... Hepsinin ortak noktası, PDF birleştirmektir. Bu rehberde işi nasıl birkaç saniyede ve kalite kaybı olmadan yapacağını anlatıyoruz.

## Neden birleştirmeliyim?

Karşı tarafa beş ayrı ek göndermek hem senin hem alıcının işini zorlaştırır. Ekler farklı sırada açılır, biri gözden kaçar, e-posta karmaşıklaşır. Tek PDF ise:

- Doğru sırayla okunur,
- Tek tıklamayla indirilip arşivlenir,
- Başvuru sistemlerinin “tek dosya yükleyin” kuralına uyar.

## Adım adım PDF birleştirme

1. [PDF Birleştir](/merge-pdf) aracını aç.
2. Dosyaları seç ya da sayfaya sürükleyip bırak. İstediğin kadar dosya ekleyebilirsin; sonradan “PDF ekle” ile yenilerini de ekleyebilirsin.
3. Dosyaları tutup sürükleyerek sırala. Birleştirme yukarıdan aşağıya yapılır; en üstteki dosya belgenin başı olur.
4. Altta toplam sayfa sayısını ve boyutu kontrol et.
5. “PDF'leri birleştir”e bas ve sonucu indir.

## Dosyalarım bir yere yükleniyor mu?

Hayır. PDFixx'te birleştirme tamamen tarayıcının içinde çalışır. Dosyaların cihazından hiç çıkmaz; isterseniz internet bağlantınızı kesip deneyebilirsiniz, işlem yine tamamlanır. Bu yüzden kimlik, sözleşme ya da sağlık belgesi gibi kişisel dosyaları birleştirmek için de güvenle kullanabilirsin.

Birleştirme sırasında sayfalar yeniden işlenmez, olduğu gibi kopyalanır. Metinler seçilebilir kalır, bağlantılar çalışır, görsellerin çözünürlüğü değişmez.

## Sıralama için ipuçları

- **Dosya adlarını numaralandır.** “01-ozgecmis.pdf”, “02-diploma.pdf” gibi adlar sıralamayı kolaylaştırır.
- **Kapak sayfası ekle.** Uzun bir dosya gönderiyorsan en başa içindekileri anlatan bir sayfa koymak alıcının işini kolaylaştırır.
- **Yalnızca gereken sayfaları al.** Bir dosyanın sadece bir bölümüne ihtiyacın varsa önce [PDF Böl](/split-pdf) ile o sayfaları ayır.

## Şifreli PDF'leri birleştirmek

Banka ekstreleri gibi bazı dosyalar parola korumalıdır. Böyle bir dosya eklediğinde PDFixx parolayı bir kez sorar ve dosyayı yine tarayıcında açar. Birleştirilmiş dosya şifresiz olur; gerekiyorsa sonucu [PDF Şifrele](/protect-pdf) ile yeniden koruyabilirsin.

## Birleştirdikten sonra

Sonuç ekranındaki “Bu dosyayla devam et” seçeneğiyle dosyayı yeniden yüklemeden başka araçlara geçebilirsin:

- [Sayfa numarası ekle](/add-page-numbers): Birleştirilmiş dosyada numaralar baştan sona kesintisiz olur.
- [PDF sıkıştır](/compress-pdf): Taranmış sayfalar içeren dosyalar büyük çıkabilir.
- [PDF imzala](/sign-pdf): Başvuru dosyasının son sayfasını imzalayabilirsin.
- [Sayfaları düzenle](/organize-pdf): Sırada bir hata varsa tek tek sayfaları taşıyabilirsin.

## Sık sorulan sorular

### Kaç dosyayı birleştirebilirim?

Belirli bir sınır yok. Sınırı cihazının belleği belirler. Günümüz bilgisayar ve telefonlarında yüzlerce sayfalık, yüzlerce megabaytlık dosyalar sorunsuz birleşir.

### Farklı boyuttaki sayfalar ne olur?

Her sayfa kendi boyutunu korur. A4 ve Letter sayfalar aynı belgede yan yana durabilir; PDF okuyucular bunu sorunsuz gösterir.

### Telefonda da çalışır mı?

Evet. Site telefon tarayıcısında da tam çalışır. Sık kullanıyorsan iOS uygulamamızla aynı işi çevrimdışı da yapabilirsin.`,
  },

  "how-to-sign-pdf": {
    title: "PDF'e imza nasıl atılır? Yazıcısız imzalama ve hukuki geçerlilik",
    description: "Bir PDF'i yazdırmadan imzalamanın yolu ve çizilen imza ile güvenli elektronik imza arasındaki fark.",
    body: `Bir sözleşmeyi imzalamak için yazdırmak, imzalamak, taramak ve geri göndermek artık gerekli değil. Bir PDF'i birkaç saniyede, telefonundan ya da bilgisayarından imzalayabilirsin. Bu rehberde hem nasıl yapılacağını hem de hangi imzanın nerede geçerli olduğunu anlatıyoruz.

## Adım adım PDF imzalama

1. [PDF İmzala](/sign-pdf) aracını aç ve belgeyi seç.
2. “Yeni imza”ya dokun ve imzanı çiz. Telefonda parmağınla çizmek, bilgisayarda fareyle çizmekten çok daha doğal görünür.
3. İmzayı sayfada doğru yere sürükle. Köşesinden çekerek boyutunu ayarla.
4. Her sayfanın paraflanması gerekiyorsa “Tüm sayfalara uygula”yı aç.
5. “İmzala”ya bas ve imzalı PDF'i indir.

İmzan bu tarayıcıda saklanır; bir dahaki sefere yeniden çizmen gerekmez. İmzan da belgen de hiçbir sunucuya gönderilmez.

## Güzel görünen bir imza için ipuçları

- İmzayı kağıttakiyle aynı hızda, tek hamlede at. Yavaş çizilen imzalar titrek görünür.
- Çizim alanını geniş kullan; küçültmek her zaman büyütmekten daha iyi sonuç verir.
- İmzayı imza çizgisinin biraz üstüne, çizgiye hafifçe değecek şekilde yerleştir.
- Koyu mavi ya da siyah renk, basılı belgelerde en doğal görünümü verir.

## Çizilen imza hukuken geçerli mi?

Bu sorunun cevabı belgenin türüne ve bulunduğun ülkeye göre değişir. Elektronik imzalar genel olarak üç gruba ayrılır.

### Basit elektronik imza

Bir PDF'e çizilen ya da görüntü olarak eklenen imza bu gruptadır. Kira sözleşmeleri, okul izin formları, teklif onayları, iş yerinde dolaşan formlar gibi günlük işlerin büyük çoğunluğunda kabul edilir. Taraflar belgeyi bu şekilde imzalamayı kabul ettiğinde delil olarak da kullanılabilir.

### Güvenli (nitelikli) elektronik imza

Türkiye'de 5070 sayılı Elektronik İmza Kanunu'na göre **güvenli elektronik imza**, elle atılan imzayla aynı hukuki sonucu doğurur. Bu imza, yetkili bir elektronik sertifika hizmet sağlayıcısından alınan nitelikli sertifikayla atılır. Genellikle bir USB anahtar (e-imza) ya da GSM operatöründen alınan mobil imza ile kullanılır. Avrupa Birliği'nde eIDAS düzenlemesindeki “nitelikli elektronik imza” da aynı rolü üstlenir.

Kanun, resmi şekle veya özel merasime tabi işlemleri (örneğin tapu devri, noter işlemleri) bu eşitliğin dışında tutar. Bu işlemler için kurumun kendi prosedürü uygulanır.

### Hangisini kullanmalıyım?

- Karşı taraf yalnızca “imzalayıp geri gönder” diyorsa çizilen imza neredeyse her zaman yeterlidir.
- Kamu kurumlarına yapılan bazı başvurular, ihaleler ve resmi yazışmalar güvenli elektronik imza ister. Bunu genellikle başvuru sayfasında açıkça belirtirler.
- Emin değilsen karşı tarafa hangi imzayı kabul ettiklerini sormak en doğrusudur.

## İmzalı belgeyi korumak

İmzaladığın belgenin sonradan değiştirilmesini zorlaştırmak istiyorsan:

- Belgeyi [PDF Şifrele](/protect-pdf) ile parola korumalı hâle getirebilirsin.
- Kimlik fotokopisi gibi ekler gönderiyorsan [Filigran Ekle](/watermark-pdf) ile “Yalnızca X başvurusu içindir” yazabilirsin.
- Gönderdiğin dosyanın bir kopyasını kendinde sakla.

## Sık sorulan sorular

### Bir belgeye birden fazla kişi imza atabilir mi?

Evet. Sen imzalayıp gönderirsin, karşı taraf aynı araçla kendi imzasını ekler. Her imza belgeye ayrı ayrı yerleştirilir.

### İmzamı başka biri kullanabilir mi?

İmzan yalnızca bu tarayıcıda saklanır. Ortak bir bilgisayar kullanıyorsan işin bittikten sonra kayıtlı imzanı silmeni öneririz.`,
  },

  "how-to-convert-pdf-to-word": {
    title: "PDF Word'e nasıl çevrilir? Düzenlenebilir belge elde etme rehberi",
    description: "PDF'i düzenlenebilir Word belgesine çevirmenin yolu, taranmış belgelerde dikkat edilmesi gerekenler ve dönüşüm sonrası düzeltmeler.",
    body: `Elinde yalnızca PDF'i kalmış bir belgeyi güncellemen gerektiğinde ilk akla gelen, metni baştan yazmaktır. Buna gerek yok: PDF'i birkaç saniyede düzenlenebilir bir Word (DOCX) belgesine çevirebilirsin. Bu rehberde iyi bir sonuç almak için nelere dikkat etmen gerektiğini anlatıyoruz.

## İki tür PDF vardır

Dönüşümün kalitesi, PDF'in nasıl oluşturulduğuna bağlıdır.

- **Dijital PDF'ler**, Word, Excel ya da bir web sayfasından “PDF olarak kaydet” ile oluşturulur. İçinde gerçek metin vardır; metni fareyle seçebilirsin. Bu tür dosyalar Word'e çok başarılı biçimde dönüşür.
- **Taranmış PDF'ler** ise kağıdın fotoğrafıdır. İçinde metin değil, metnin görüntüsü vardır. Bu dosyaların Word'e çevrilmesi için önce metin tanıma (OCR) yapılması gerekir.

Hangisine sahip olduğunu anlamak için PDF'de bir kelimeyi seçmeyi dene. Seçebiliyorsan dijital, seçemiyorsan taranmış bir belgedir.

## Adım adım PDF'den Word'e

1. [PDF'den Word'e](/pdf-to-word) aracını aç ve dosyanı seç.
2. Belgenin dilini seç. Taranmış belgelerde bu ayar, ç, ğ, ı, ö, ş, ü gibi harflerin doğru tanınmasını sağlar.
3. “Dönüştür”e bas. Dosya güvenli bir sunucuda dönüştürülür ve işlemden sonra silinir.
4. DOCX dosyasını indir ve Word, Pages, LibreOffice ya da Google Dokümanlar'da aç.

## Neler korunur?

- Paragraflar, başlıklar ve yazı biçimleri (kalın, italik, boyut)
- Tablolar, Word tablosu olarak
- Görseller, ayrı nesneler olarak
- Madde işaretli ve numaralı listeler
- Sayfa düzeni ve kenar boşlukları

## Dönüşümden sonra kontrol etmen gerekenler

Hiçbir dönüştürücü her belgeyi birebir kopyalayamaz. Özellikle şu durumlarda küçük düzeltmeler gerekebilir:

- **Çok sütunlu sayfalar.** Dergi ya da gazete düzeninde metin kutuları bazen ayrı parçalara bölünür.
- **Üst ve alt bilgiler.** Bazen normal metin olarak gelir; Word'de üst bilgi alanına taşıyabilirsin.
- **Nadir yazı tipleri.** Bilgisayarında olmayan bir yazı tipi benzer bir yazı tipiyle değiştirilir.
- **Form alanları.** Doldurulabilir PDF formları düz metne dönüşür.

Düzeltme yaparken Word'de “Biçimlendirme işaretlerini göster” özelliğini açmak, gereksiz boşlukları ve satır sonlarını görmeni kolaylaştırır.

## Taranmış belgelerde daha iyi sonuç için

- Tarama net ve düz olmalı. Eğri ya da bulanık sayfalar hatalı tanınır.
- Belgeyi telefonla çekiyorsan [Belge Tara](/scan-to-pdf) aracı perspektifi düzeltir ve kontrastı artırır.
- Yalnızca aranabilir bir PDF istiyorsan ve düzenlemen gerekmiyorsa [OCR](/ocr-pdf) aracı daha uygun olabilir; belgenin görünümünü hiç değiştirmez.

## Belgeyi düzenledikten sonra

Değişikliklerini yaptıktan sonra belgeyi yeniden PDF olarak paylaşmak istersen [Word'den PDF](/word-to-pdf) aracını kullanabilir, ardından [imzalayabilir](/sign-pdf) ya da [sıkıştırabilirsin](/compress-pdf).

## Sık sorulan sorular

### Şifreli PDF'i Word'e çevirebilir miyim?

Parolasını biliyorsan evet; araç parolayı sorar. Parolasını bilmediğin dosyalar dönüştürülemez.

### Dönüştürme ücretli mi?

Hayır. Bulut araçlarını her gün belirli sayıda ücretsiz kullanabilirsin; hakkın ertesi gün yenilenir.`,
  },

  "how-to-scan-documents-with-phone": {
    title: "Telefonla belge nasıl taranır? Tarayıcı kalitesinde PDF için ipuçları",
    description: "Telefon kamerasıyla düz, okunaklı ve küçük boyutlu PDF taramalar yapmanın püf noktaları.",
    body: `Bir formu imzalayıp geri göndermek, faturaları arşivlemek ya da ders notlarını kaydetmek için tarayıcıya ihtiyacın yok. Telefonunun kamerası, doğru kullanıldığında masaüstü tarayıcılara yakın sonuç verir. Bu rehberde iyi bir taramanın püf noktalarını anlatıyoruz.

## Normal fotoğraf ile tarama arasındaki fark

Bir belgenin düz fotoğrafını çektiğinde çoğu zaman eğri kenarlar, gölgeler, arka planda masa ve soluk bir metin görürsün. Tarama aracı ise şunları yapar:

- Belgenin kenarlarını bulur ve arka planı keser,
- Perspektifi düzeltir, yani açılı çekilmiş sayfayı dümdüz yapar,
- Kontrastı artırarak metni belirginleştirir,
- Sonucu standart sayfa boyutunda bir PDF'e yerleştirir.

## Adım adım tarama

1. [Belge Tara](/scan-to-pdf) aracını telefonda aç ve kamerayla belgenin fotoğrafını çek. Bilgisayarda daha önce çekilmiş bir fotoğrafı da seçebilirsin.
2. Araç kenarları otomatik bulur. Köşelerden biri kaydıysa sürükleyerek düzelt.
3. Bir filtre seç: Metin belgeleri için **İyileştir** ya da **Siyah-beyaz**, renkli belgeler için **Orijinal**.
4. Diğer sayfaları da ekle ve sırasını kontrol et.
5. PDF'i oluştur ve indir.

Bütün işlem telefonunda yapılır; fotoğrafların hiçbir yere yüklenmez.

## İyi bir tarama için 7 ipucu

1. **Koyu ve düz bir zemin kullan.** Beyaz kağıdı koyu bir masaya koymak, kenarların kusursuz bulunmasını sağlar.
2. **Gün ışığı en iyi ışıktır.** Pencere kenarında, dolaylı ışıkta çek.
3. **Gölgene dikkat et.** Işık arkandaysa telefonun ve elinin gölgesi sayfaya düşer. Işığı yandan almaya çalış.
4. **Flaşı kapat.** Flaş parlak kağıtta yansıma yapar ve sayfanın ortasını beyazlatır.
5. **Telefonu sayfaya paralel tut.** Araç perspektifi düzeltse de dik açıdan çekilen sayfalar en net sonucu verir.
6. **Kıvrık sayfaları düzelt.** Kitap ve defter sayfalarında kenarları hafifçe bastırmak satırların eğilmesini önler.
7. **Odaklanmayı bekle.** Çekmeden önce ekrana dokunup metnin keskinleşmesini bekle.

## Hangi filtreyi seçmeliyim?

- **Orijinal:** Fotoğraf, renkli grafik ya da renkli damga içeren belgeler için.
- **İyileştir:** Çoğu belge için en iyi seçim. Arka planı beyazlatır, renkleri korur.
- **Gri:** Renk gerekmeyen ama gölgelerin korunması gereken belgeler için.
- **Siyah-beyaz:** Düz metin belgeleri için. En okunaklı ve en küçük dosyayı üretir.

## Taramadan sonra

- Metni aranabilir yapmak için PDF'i [OCR](/ocr-pdf) aracından geçir.
- Dosya büyükse [PDF Sıkıştır](/compress-pdf) ile küçült.
- Bir formu taradıysan [PDF İmzala](/sign-pdf) ile imzalayıp geri gönderebilirsin.
- Fiş ve faturaları ay sonunda [PDF Birleştir](/merge-pdf) ile tek dosyada topla.

## Sık sorulan sorular

### Kimlik kartımı taramak güvenli mi?

Tarama telefonunda yapıldığı için görüntü hiçbir sunucuya gitmez. Yine de kimlik fotokopisini birine gönderirken [filigran](/watermark-pdf) ekleyerek hangi amaçla verildiğini yazmanı öneririz.

### Birden çok sayfayı tek PDF yapabilir miyim?

Evet. Sayfaları arka arkaya ekleyip sırasını ayarlayabilir, hepsini tek PDF olarak kaydedebilirsin.`,
  },

  "how-to-convert-dwg-to-pdf": {
    title: "DWG PDF'e nasıl çevrilir? AutoCAD'siz vektörel PDF rehberi",
    description: "AutoCAD çizimlerini keskin, ölçekli ve katmanlı PDF'lere çevirmek için model alanı, düzenler, kağıt boyutu ve renk ayarlarını açıklıyoruz.",
    body: `Mimarlar, mühendisler ve teknik ressamlar için en sık yapılan işlerden biri, çizimi AutoCAD'i olmayan birine göndermektir. Müşteri, şantiye şefi, belediye ya da tedarikçi... Herkesin açabileceği format PDF'dir. Bu rehberde DWG ve DXF dosyalarını AutoCAD olmadan, kaliteli bir PDF'e nasıl çevireceğini anlatıyoruz.

## Vektörel PDF neden önemli?

Bir çizimi PDF'e çevirmenin iki yolu vardır. **Raster** dönüşümde çizim bir fotoğrafa çevrilir; yakınlaştırdıkça çizgiler pikselleşir, ince detaylar kaybolur. **Vektörel** dönüşümde ise her çizgi, yay ve yazı matematiksel olarak saklanır. Ne kadar yakınlaştırırsan yakınlaştır keskin kalır, dosya küçüktür ve metinler seçilebilir.

PDFixx'in [DWG'den PDF](/dwg-to-pdf) aracı vektörel PDF üretir. AutoCAD 2.5'ten 2025'e kadar kaydedilmiş DWG, DXF ve DWF dosyalarını destekler.

## Model alanı mı, düzen mi?

AutoCAD'de çizim iki farklı alanda bulunur:

- **Model alanı**, çizimin gerçek ölçekte yapıldığı sonsuz alandır. Burayı dönüştürmek, bütün çizimi tek sayfada gösterir.
- **Düzenler (layout)**, çizimin kağıda nasıl basılacağını belirleyen paftalardır. Antet, ölçek, görünüm pencereleri ve notlar burada yer alır.

Araçta üç seçenek var:

- **Kaydedilmiş düzen:** Dosya hangi sekmede kaydedildiyse onu dönüştürür.
- **Model alanı:** Paftalardan bağımsız olarak bütün çizimi alır.
- **Tüm düzenler:** Her paftayı ayrı bir PDF sayfası yapar. Çok paftalı projeler için en doğru seçimdir.

## Kağıt boyutu ve sığdırma

“Çizimden” seçeneği, düzende tanımlı kağıt boyutunu kullanır. Bu, paftaları hazırlarken ayarladığın ölçeğin korunması demektir. Model alanını dönüştürürken A3 ya da A1 gibi bir boyut seçip **Sayfaya sığdır**'ı açarsan çizim kağıda ortalanarak yerleşir.

## Renk modu

- **Renkli:** Çizimdeki katman renkleri olduğu gibi kalır. Ekranda incelemek için idealdir.
- **Gri tonlama:** Renkleri gri tonlarına çevirir. Siyah-beyaz yazıcılarda tonlar arasındaki farkı korur.
- **Siyah-beyaz:** Bütün çizgileri siyah yapar. Sarı ve açık yeşil gibi beyaz kağıtta zor görünen renkler için en iyi çözümdür ve teknik çizim baskısının standart görünümünü verir.

## Katmanları korumak

**Katmanları koru** açıkken AutoCAD katmanları PDF'e de katman olarak aktarılır. Acrobat Reader gibi okuyucularda “Katmanlar” panelinden mobilya, elektrik ya da ölçü katmanlarını açıp kapatabilirsin. Bu, aynı PDF'i farklı disiplinlerle paylaşırken çok kullanışlıdır.

## Dönüştürmeden önce kontrol listesi

1. **Dış referansları bağla.** Xref'ler ayrı dosyalarda durur ve dönüştürmeye dahil edilemez. AutoCAD'de “Bind” ile çizime gömebilirsin.
2. **Çizimi temizle.** AUDIT ve PURGE komutları bozuk ve kullanılmayan nesneleri temizler; dosya küçülür ve dönüşüm hızlanır.
3. **Paftaları kontrol et.** Her düzende görünüm pencerelerinin doğru ölçekte olduğundan emin ol.
4. **Yazı tiplerini düşün.** Özel SHX yazı tipleri dönüştürme sunucusunda bulunmayabilir ve benzer bir yazı tipiyle değiştirilir.

## Adım adım DWG'den PDF

1. [DWG'den PDF](/dwg-to-pdf) aracını aç ve dosyanı seç.
2. Neyi dönüştüreceğini seç: Kaydedilmiş düzen, Model alanı ya da Tüm düzenler.
3. Kağıt boyutunu, renk modunu ve katman seçeneğini ayarla.
4. “Dönüştür”e bas ve PDF'i indir.

Dosyan güvenli bir sunucuda işlenir ve işlemden sonra silinir.

## Diğer CAD dönüşümleri

- Bir DXF dosyan varsa [DXF'den PDF](/dxf-to-pdf) aracı aynı seçenekleri sunar.
- Çizimi web sitende ya da sunumda göstermek için [CAD'den Görsele](/dwg-to-image) ile PNG, JPG ya da SVG elde edebilirsin.
- Çok paftalı PDF'i göndermeden önce [sıkıştırabilir](/compress-pdf) ya da [sayfa numarası](/add-page-numbers) ekleyebilirsin.`,
  },

  "how-to-reduce-photo-size": {
    title: "Fotoğraf boyutu nasıl küçültülür? KB sınırlarına uyma rehberi",
    description: "Fotoğrafların neden bu kadar büyük olduğunu, sıkıştırma ile boyutlandırma arasındaki farkı ve form sınırlarına nasıl uyacağını anlatıyoruz.",
    body: `Bir başvuru formu “fotoğraf en fazla 200 KB olmalıdır” diyor, ama telefonundaki fotoğraf 4 MB. Ya da onlarca fotoğrafı e-postayla göndermeye çalışıyorsun ve ek sınırı doluyor. Bu rehberde fotoğrafları gözle görülür kalite kaybı olmadan nasıl küçülteceğini anlatıyoruz.

## Fotoğraflar neden bu kadar büyük?

Günümüz telefonları 12 ile 48 megapiksel arasında fotoğraf çeker. 12 megapikselli bir fotoğraf 4032 × 3024 pikseldir; yani 12 milyondan fazla nokta. Bu, fotoğrafı duvar posteri boyutunda basmaya yetecek bir çözünürlüktür. Oysa bir telefon ekranında ya da web sayfasında gösterilecek bir fotoğrafın bunun küçük bir kısmına ihtiyacı vardır.

Dosya boyutunu iki şey belirler:

- **Piksel sayısı (çözünürlük):** Fotoğrafın kaç noktadan oluştuğu.
- **Sıkıştırma kalitesi:** Her noktanın bilgisinin ne kadar verimli saklandığı.

## Sıkıştırma ve boyutlandırma arasındaki fark

**Sıkıştırma**, piksel sayısını değiştirmeden dosyayı küçültür. Gözün fark etmediği ayrıntıları daha verimli saklar. Fotoğraf aynı ölçülerde kalır.

**Boyutlandırma**, piksel sayısını azaltır. 4032 piksellik bir fotoğrafın uzun kenarını 1600 piksele indirmek, toplam piksel sayısını yaklaşık yüzde 84 azaltır. Telefon ve bilgisayar ekranlarında fark yine de görülmez.

En iyi sonuç, ikisini birlikte kullanınca elde edilir.

## Adım adım fotoğraf sıkıştırma

1. [Fotoğraf Küçült](/compress-image) aracını aç ve fotoğrafları seç. Onlarca fotoğrafı aynı anda işleyebilirsin.
2. Bir seviye seç:
   - **Yüksek kalite:** Fark neredeyse hiç görülmez.
   - **Dengeli:** Paylaşım için önerilen seviye.
   - **En küçük:** E-posta ve form yüklemeleri için.
3. Belirli bir sınırın varsa **Hedef boyut**'u seçip KB değerini yaz. Araç her fotoğrafı bu sınırın altına indirir.
4. “Sıkıştır”a bas ve sonuçları tek tek ya da ZIP olarak indir.

Bütün işlem tarayıcında yapılır; fotoğrafların hiçbir yere yüklenmez.

## Adım adım boyutlandırma

1. [Fotoğraf Boyutlandır](/resize-image) aracını aç.
2. Boyutlandırma şeklini seç: **Yüzde**, **Piksel** ya da **Uzun kenar**.
3. Değeri gir. En-boy oranı her zaman korunur.
4. “Boyutlandır”a bas.

## Hangi ölçüyü seçmeliyim?

- **Web sitesi ve blog:** Uzun kenar 1600-2000 piksel.
- **E-posta ve mesajlaşma:** Uzun kenar 1280-1600 piksel.
- **Profil fotoğrafı:** Çoğu site 400-800 piksel kare ister.
- **Resmi başvuru fotoğrafı:** Formun istediği ölçüyü kullan; çoğu zaman piksel ve KB sınırı birlikte verilir.
- **Baskı:** Küçültme. 10 × 15 cm baskı için yaklaşık 1800 × 1200 piksel gerekir.

## Formatlar hakkında kısa not

- **JPG**, fotoğraflar için en yaygın ve en verimli formattır.
- **PNG**, kayıpsızdır; ekran görüntüleri, logolar ve metin içeren görseller için uygundur ama fotoğraflarda çok büyük dosya üretir.
- **WebP**, aynı kalitede JPG'den genellikle daha küçük dosya üretir ve bütün modern tarayıcılarda açılır.

## Fotoğrafları PDF olarak göndermek

Birden çok fotoğrafı tek dosyada göndermen gerekiyorsa önce küçült, sonra [Fotoğraftan PDF](/jpg-to-pdf) ile tek bir PDF oluştur. Belge fotoğraflarıysa [Belge Tara](/scan-to-pdf) aracı kenarları kırpıp metni netleştirerek çok daha okunaklı bir sonuç verir.`,
  },

  "how-to-make-scanned-pdf-searchable": {
    title: "Taranmış PDF'de metin arama nasıl yapılır? OCR rehberi",
    description: "Taranmış belgeleri aranabilir ve kopyalanabilir PDF'lere çeviren OCR'ın nasıl çalıştığını ve en iyi sonuç için nelere dikkat etmen gerektiğini anlatıyoruz.",
    body: `Bir PDF'de Ctrl+F ile arama yapıyorsun ama hiçbir sonuç çıkmıyor. Metni seçmeye çalışıyorsun ama bütün sayfa bir resim gibi seçiliyor. Bu, belgenin taranmış olduğunu gösterir. Çözümün adı OCR'dır.

## OCR nedir?

OCR (Optical Character Recognition, optik karakter tanıma), bir görüntüdeki harfleri tanıyıp gerçek metne çeviren teknolojidir. Taranmış bir PDF'de sayfa yalnızca bir fotoğraftır. OCR bu fotoğraftaki her kelimeyi bulur ve sayfanın arkasına görünmez bir metin katmanı ekler.

Sonuç olarak belgenin görünümü hiç değişmez, ama artık:

- Ctrl+F ile kelime arayabilirsin,
- Metni seçip kopyalayabilirsin,
- Ekran okuyucular belgeyi sesli okuyabilir,
- Bilgisayarındaki arama özelliği belgeyi içeriğinden bulabilir.

## Adım adım OCR

1. [OCR](/ocr-pdf) aracını aç ve taranmış PDF'ini seç.
2. Belgenin dilini seç: Türkçe, İngilizce ya da ikisi birden.
3. “Metni tanı”ya bas. Dosya güvenli bir sunucuda işlenir ve işlemden sonra silinir.
4. Aranabilir PDF'i indir ve Ctrl+F ile bir kelime arayarak dene.

## Dil seçimi neden önemli?

OCR motoru, harfleri tanırken dilin kelime ve harf kalıplarından yararlanır. Türkçe seçildiğinde “ı” ile “i”, “ş” ile “s”, “ğ” ile “g” daha doğru ayırt edilir. Belgede iki dil varsa (örneğin Türkçe bir sözleşmenin İngilizce ekleri) **ikisi birden** seçeneğini kullan.

## Daha doğru sonuç için tarama ipuçları

- **Çözünürlük:** Metin belgeleri için 300 DPI idealdir. 150 DPI'ın altında küçük harfler hatalı tanınır; 600 DPI ise doğruluğu çok artırmadan dosyayı büyütür.
- **Düzlük:** Eğri taranmış sayfalarda satırlar karışabilir. Telefonla tarıyorsan [Belge Tara](/scan-to-pdf) aracı perspektifi düzeltir.
- **Kontrast:** Soluk fotokopiler ve renkli kağıtlar zorlanır. Taramada “Siyah-beyaz” ya da “İyileştir” filtresi kullanmak doğruluğu artırır.
- **Temizlik:** Kahve lekesi, el yazısı notlar ve damgalar çevresindeki metnin tanınmasını zorlaştırabilir.

## OCR'ın sınırları

- **El yazısı:** OCR basılı metin için tasarlanmıştır. Çok düzgün el yazısında kısmen çalışabilir ama güvenilir değildir.
- **Karmaşık düzenler:** Çok sütunlu sayfalarda ve tablolarda metnin okunma sırası bazen karışabilir.
- **Düşük kalite:** Bulanık ya da çok küçük yazılı taramalarda hatalar artar.

Önemli belgelerde (örneğin bir sözleşmeden alıntı yapacaksan) kopyaladığın metni bir kez gözle kontrol etmeni öneririz.

## OCR'dan sonra neler yapabilirsin?

- [PDF Asistanı](/ai-pdf-assistant) ile belgeyi özetleyebilir ve soru sorabilirsin. Metin katmanı olan belgelerde asistan çok daha uzun dosyaları okuyabilir.
- Metni düzenlemen gerekiyorsa [PDF'den Word'e](/pdf-to-word) ile düzenlenebilir bir belgeye çevirebilirsin.
- Tablolar varsa [PDF'den Excel'e](/pdf-to-excel) ile rakamları çalışma sayfasına aktarabilirsin.

## OCR mı, PDF'den Word'e mi?

Belgenin görünümünü korumak ve yalnızca aranabilir yapmak istiyorsan **OCR**'ı seç. Metni değiştirmek, yeniden biçimlendirmek ya da başka bir belgede kullanmak istiyorsan **PDF'den Word'e** daha uygundur.`,
  },

  "how-to-password-protect-pdf": {
    title: "PDF'e şifre nasıl konur? Belgelerini güvenle göndermenin yolu",
    description: "PDF şifrelemenin nasıl çalıştığını, güçlü parola seçmeyi ve parolayı karşı tarafa güvenle iletmeyi anlatıyoruz.",
    body: `Maaş bordrosu, sağlık raporu, kimlik fotokopisi, banka dökümü ya da müşteri sözleşmesi... E-postayla gönderdiğimiz birçok belge kişisel bilgi içerir. E-postalar yanlış kişiye gidebilir, ele geçirilmiş bir hesapta okunabilir ya da yıllarca bir sunucuda kalabilir. PDF'e parola koymak, bu risklere karşı basit ama etkili bir önlemdir.

## PDF şifreleme nasıl çalışır?

Bir PDF'i parolayla koruduğunda dosyanın içeriği şifrelenir. Parolayı bilmeyen biri dosyayı açtığında yalnızca anlamsız veriler görür. PDFixx, bankaların ve devlet kurumlarının da kullandığı **AES-256** standardını kullanır. Bu şifreleme bugün bilinen hiçbir yöntemle makul bir sürede kırılamaz.

Dikkat: Eski PDF programlarının bazıları hâlâ 40 veya 128 bitlik RC4 şifrelemesi kullanır. Bunlar günümüzde güvenli kabul edilmez.

## Adım adım PDF şifreleme

1. [PDF Şifrele](/protect-pdf) aracını aç ve dosyanı seç.
2. Bir parola yaz ve tekrar gir.
3. “Şifrele”ye bas ve korumalı dosyayı indir.

Şifreleme tarayıcında yapılır. Ne dosyan ne de parolan hiçbir sunucuya gönderilir.

## Güçlü bir parola nasıl seçilir?

AES-256'nın kendisi kırılamaz; asıl zayıf halka paroladır. Saldırganlar sık kullanılan parolaları ve kelime listelerini dakikada milyonlarca kez deneyebilir.

- **Uzun olsun.** En az 10-12 karakter. Uzunluk, karmaşıklıktan daha önemlidir.
- **Tahmin edilemez olsun.** Doğum tarihi, telefon numarası, TC kimlik numarasının son haneleri ya da isim kullanma.
- **Cümle kullan.** “Mavi-Kedi-Pazartesi-Uyur-42” gibi birbiriyle ilgisiz kelimeler hem hatırlaması kolay hem de çok güçlüdür.
- **Her belge için farklı olsun.** Aynı parolayı her yerde kullanırsan biri ele geçtiğinde hepsi açılır.

## Parolayı karşı tarafa nasıl iletmeli?

En sık yapılan hata, şifreli dosyayı ve parolayı aynı e-postada göndermektir. Böylece şifreleme hiçbir işe yaramaz. Bunun yerine:

- Dosyayı e-postayla, parolayı SMS ya da telefonla ilet.
- Düzenli olarak belge gönderdiğin biriyle önceden bir parola kuralı belirle.
- Parolayı bir mesajlaşma uygulamasıyla gönderdiysen, karşı taraf dosyayı açtıktan sonra mesajı sil.

## Parolayı unutursam ne olur?

Dosya açılamaz. Güçlü şifrelemenin doğası budur: Parolayı bilmeyen kimse, sen dahil, dosyayı açamaz. Bu yüzden:

- Şifrelediğin dosyanın şifresiz bir kopyasını güvenli bir yerde sakla.
- Parolayı bir parola yöneticisinde (iCloud Anahtar Zinciri, Bitwarden, 1Password gibi) kaydet.

## Şifreyi kaldırmak

Parolasını bildiğin bir dosyanın korumasını kaldırmak istersen [Şifre Kaldır](/unlock-pdf) aracını kullanabilirsin. Bu araç parola kırma yapmaz; yalnızca bildiğin parolayı bir kez girmeni ister ve şifresiz bir kopya oluşturur. Her ay parolayla gelen banka ekstrelerini arşivlemek için kullanışlıdır.

## Ek güvenlik önlemleri

- Kimlik fotokopisi gibi belgelere [filigran](/watermark-pdf) ekleyerek kime ve hangi amaçla verildiğini yaz.
- Belgede paylaşmak istemediğin sayfalar varsa göndermeden önce [PDF Böl](/split-pdf) ile çıkar.
- Gizli belgeler için dosyayı hiçbir yere yüklemeyen, tarayıcıda çalışan araçları tercih et.`,
  },

  "how-to-summarize-pdf-with-ai": {
    title: "Yapay zekâ ile PDF nasıl özetlenir? Doğru soruları sorma rehberi",
    description: "Uzun sözleşme, rapor ve makaleleri yapay zekâyla özetlerken iyi sonuç almanın yolları ve dikkat edilmesi gereken sınırlar.",
    body: `Kırk sayfalık bir sözleşme, yüz sayfalık bir rapor ya da yabancı dilde bir makale... Hepsini baştan sona okumak saatler alır. Yapay zekâ destekli bir PDF asistanı, bu belgelerin ne anlattığını birkaç dakikada öğrenmeni sağlar. Ama iyi bir sonuç almak için doğru soruları sormak ve aracın sınırlarını bilmek gerekir.

## PDF Asistanı neler yapabilir?

[PDF Asistanı](/ai-pdf-assistant), Anthropic'in Claude modelini kullanır ve şunları yapabilir:

- **Özetleme:** Belgenin ana fikrini birkaç paragrafta anlatır.
- **Önemli noktalar:** Tarihleri, tutarları, yükümlülükleri ve süreleri listeler.
- **Çeviri:** Belgeyi ya da belirli sayfalarını istediğin dile çevirir.
- **Basitçe anlatma:** Hukuki ya da teknik dili sade bir dille açıklar.
- **Soru cevaplama:** Belge hakkında sorduğun her soruyu yanıtlar ve bilginin geçtiği sayfaya bağlantı verir.

Metni olan sayfaların yanında tabloları, damgaları ve görselleri de sayfanın görüntüsünden okuyabilir.

## İyi soru nasıl sorulur?

Yapay zekâ, ne istediğini ne kadar net anlatırsan o kadar iyi cevap verir.

- Belirsiz: “Bu sözleşmeyi anlat.”
- Daha iyi: “Bu kira sözleşmesinde kiracı olarak yükümlülüklerim neler? Erken çıkarsam ne olur?”

Bazı örnek sorular:

- “Bu belgede benden istenen bir şey var mı? Son tarih ne?”
- “Ödeme koşullarını ve gecikme cezalarını madde madde listele.”
- “Bu raporun sonuç bölümünü üç cümleyle özetle.”
- “Bu sözleşmede alışılmışın dışında ya da dikkat etmem gereken bir madde var mı?”
- “5. ve 6. sayfaları Türkçeye çevir.”

## Cevapları nasıl doğrulamalı?

Yapay zekâ çok güçlü bir yardımcıdır, ama hata yapabilir. Özellikle rakamlarda, tarihlerde ve hukuki ayrıntılarda:

- Cevaptaki **sayfa bağlantılarına** dokunup bilginin geçtiği yeri kendin kontrol et.
- Önemli bir karar vermeden önce ilgili maddeyi belgenin kendisinde oku.
- Hukuki, tıbbi ya da finansal konularda asistanın cevabını bir uzman görüşünün yerine koyma.

## Taranmış belgelerde

Asistan, metin katmanı olmayan taranmış sayfaları da görüntüden okuyabilir. Ancak bu tür belgeler için dosyanın 7 MB'den küçük olması gerekir. Daha uzun taranmış belgeler için önce [OCR](/ocr-pdf) aracından geçirmeni öneririz; metin katmanı olan belgelerde asistan yüzlerce sayfayı okuyabilir.

## Gizlilik

Asistanın cevap verebilmesi için belgenin içeriği ve soruların şifreli bir bağlantıyla Claude'a gönderilir. PDFixx sunucusu belgeni saklamaz. Başlamadan önce bunu açıkça anlatan bir onay ekranı görürsün.

Yine de çok gizli belgelerde (örneğin ticari sırlar ya da başkalarına ait kişisel veriler içeren dosyalar) kurumunun yapay zekâ kullanım kurallarına uyduğundan emin ol.

## Cevabı saklamak

Asistanın cevabını kopyalayabilir ya da **PDF olarak kaydedebilirsin**. Kaydedilen PDF, belgenin adını, tarihi ve cevabın yapay zekâ tarafından üretildiğini belirten bir not içerir. Bu, bir toplantı öncesi hazırlık notu ya da ekibinle paylaşacağın bir özet için kullanışlıdır.

## Kullanım sınırı

Sitede her gün belirli sayıda ücretsiz soru hakkın var. Hak her gün yenilenir. Daha sık kullanıyorsan iOS uygulamamızdaki Pro üyelik daha yüksek bir günlük sınır sunar.`,
  },

  "how-to-split-pdf": {
    title: "PDF nasıl bölünür? Sayfa ayırma ve çıkarma rehberi",
    description: "Bir PDF'i aralıklara göre bölmenin, belirli sayfaları çıkarmanın ve her sayfayı ayrı dosya yapmanın yolları.",
    body: `Yüz sayfalık bir raporun yalnızca bir bölümünü göndermek, toplu taranmış belgeleri ayrı dosyalara bölmek ya da e-posta sınırına takılan büyük bir PDF'i parçalamak istediğinde ihtiyacın olan şey PDF bölmektir. Bu rehberde dört farklı bölme yöntemini ve hangisini ne zaman kullanacağını anlatıyoruz.

## Dört bölme yöntemi

[PDF Böl](/split-pdf) aracında dört mod var:

### 1. Aralığa göre

Sayfa aralıklarını virgülle ayırarak yazarsın: “1-3, 5, 8-10”. Her aralık ayrı bir dosya olur. Bu örnek üç dosya üretir: 1-3. sayfalar, 5. sayfa ve 8-10. sayfalar.

**“Aralıkları tek dosyada birleştir”** seçeneğini açarsan bütün aralıklar tek bir PDF'de toplanır. Bu, bir belgeden seçme sayfaları çıkarmanın en hızlı yoludur.

### 2. Her N sayfada bir

Belgeyi eşit parçalara böler. Örneğin 2 yazarsan her iki sayfa ayrı bir dosya olur. Her biri iki sayfadan oluşan formların toplu taranması gibi durumlar için idealdir.

### 3. Her sayfa ayrı

Her sayfa kendi PDF dosyası olur. Bir sunumun slaytlarını ya da bir katalogun ürün sayfalarını ayrı ayrı paylaşmak için kullanışlıdır.

### 4. Sayfa seç

Bütün sayfaları küçük resimler hâlinde görürsün ve istediklerine dokunarak seçersin. Seçilen sayfalar tek bir PDF'de toplanır. Hangi sayfaya ihtiyacın olduğunu numarasından değil içeriğinden biliyorsan en kolay yöntem budur.

## Adım adım PDF bölme

1. [PDF Böl](/split-pdf) aracını aç ve dosyanı seç.
2. Bölme yöntemini seç.
3. Aralıkları yaz ya da sayfaları seç. Kaç dosya oluşacağı hemen altında görünür.
4. “PDF'i böl”e bas.
5. Dosyaları tek tek ya da “Tümünü indir (ZIP)” ile tek arşiv olarak indir.

Bölme tarayıcında yapılır; dosyan hiçbir yere yüklenmez ve sayfaların kalitesi değişmez.

## Gerçek hayattan örnekler

- **İmza sayfası:** Kırk sayfalık bir sözleşmenin yalnızca son sayfasını imzalayıp geri göndermen istendiğinde, aralık moduyla “40” yazarak o sayfayı ayırabilirsin.
- **Toplu tarama:** Tarayıcıda arka arkaya taradığın on faturayı, her biri tek sayfaysa “Her sayfa ayrı” ile on dosyaya bölebilirsin.
- **E-posta sınırı:** 60 MB'lık bir dosyayı “Her N sayfada bir” ile üç parçaya bölüp ayrı e-postalarla gönderebilirsin. Ya da önce [sıkıştırmayı](/compress-pdf) dene.
- **Ders notları:** Bir dönemlik notlardan yalnızca sınav konularını “Sayfa seç” ile tek dosyada toplayabilirsin.

## Bölme, düzenleme ve birleştirme

PDF araçları birlikte kullanıldığında çok daha güçlüdür:

- Sayfaların sırasını değiştirmek ya da bazılarını silmek istiyorsan [Sayfaları Düzenle](/organize-pdf) daha uygun olabilir.
- Farklı belgelerden seçtiğin sayfaları bir araya getirmek için önce böl, sonra [PDF Birleştir](/merge-pdf) ile birleştir.
- Yan dönmüş sayfaları [PDF Döndür](/rotate-pdf) ile düzelt.

## Sık sorulan sorular

### Şifreli bir PDF'i bölebilir miyim?

Evet. Araç parolayı bir kez sorar ve dosyayı tarayıcında açar.

### Bölünen dosyalar orijinalden büyük olur mu?

Hayır. Her dosya yalnızca kendi sayfalarını ve bu sayfaların ihtiyaç duyduğu yazı tiplerini ve görselleri içerir.`,
  },

  "how-to-convert-word-to-pdf": {
    title: "Word belgesi PDF'e nasıl çevrilir? Biçim bozulmadan dönüştürme",
    description: "Word belgelerini her cihazda aynı görünen PDF'lere çevirmenin yolu ve yazı tipi, kenar boşluğu gibi sık karşılaşılan sorunların çözümü.",
    body: `Özgeçmişini Word'de özenle hazırladın, ama karşı taraf açtığında yazı tipleri değişmiş, sayfalar kaymış. Bunun nedeni, Word belgelerinin onları açan bilgisayardaki ayarlara ve yazı tiplerine göre farklı görünmesidir. PDF ise her cihazda, her programda birebir aynı görünür. Bu yüzden özgeçmiş, dilekçe, teklif ve ödev gibi belgeleri PDF olarak göndermek her zaman daha güvenlidir.

## Adım adım Word'den PDF

1. [Word'den PDF](/word-to-pdf) aracını aç.
2. Word belgeni seç. DOC, DOCX, ODT ve RTF dosyaları desteklenir.
3. “Dönüştür”e bas.
4. PDF'i indir.

Dönüştürme, Microsoft Office uyumlu bir motorla güvenli bir sunucuda yapılır ve dosyan işlemden sonra silinir. Yazı tipleri, tablolar, görseller, üst ve alt bilgiler, dipnotlar ve sayfa düzeni korunur.

## Dönüştürmeden önce kontrol listesi

- **Yazım denetimi yap.** PDF'de düzeltme yapmak Word'e göre çok daha zahmetlidir.
- **Takip edilen değişiklikleri kabul et.** Açık kalan değişiklikler ve yorumlar PDF'de görünebilir.
- **Boş sayfaları sil.** Belgenin sonundaki fazladan satır sonları boş bir sayfa oluşturabilir.
- **Bağlantıları kontrol et.** Word'deki köprüler PDF'de de tıklanabilir olur.
- **Dosya adını düzenle.** “Ad-Soyad-Ozgecmis.pdf” gibi bir ad, alıcının dosyanı bulmasını kolaylaştırır.

## Sık karşılaşılan sorunlar

### Yazı tipi farklı görünüyor

Belgede bilgisayarına sonradan yüklediğin özel bir yazı tipi kullandıysan dönüştürme sunucusunda bu yazı tipi bulunmayabilir ve benzer bir yazı tipiyle değiştirilir. Çözüm: Word'de **Dosya > Seçenekler > Kaydet > Yazı tiplerini dosyaya katıştır** seçeneğini açıp belgeyi yeniden kaydet. Ya da Calibri, Arial, Times New Roman gibi yaygın yazı tiplerini kullan.

### Sayfa sonları kayıyor

Bölümleri yeni sayfada başlatmak için Enter tuşuna art arda basmak yerine **Ekle > Sayfa Sonu** kullan. Böylece belge hangi programda açılırsa açılsın sayfa sonları sabit kalır.

### Tablolar sayfadan taşıyor

Geniş tablolar için sayfa yönünü yatay yap ya da tablo özelliklerinden “Pencereye otomatik sığdır”ı seç.

## PDF'e çevirdikten sonra

- **İmzala:** Dilekçe ya da teklif gibi belgeleri [PDF İmzala](/sign-pdf) ile yazdırmadan imzalayabilirsin.
- **Birleştir:** Özgeçmişini diploma ve sertifikalarla [tek dosyada birleştirebilirsin](/merge-pdf).
- **Sıkıştır:** Çok görsel içeren belgeler büyük çıkabilir; [PDF Sıkıştır](/compress-pdf) ile küçült.
- **Koru:** Kişisel bilgiler içeren belgeleri [parolayla koruyabilirsin](/protect-pdf).

## Diğer Office dosyaları

Aynı şekilde [Excel tablolarını](/excel-to-pdf) ve [PowerPoint sunumlarını](/powerpoint-to-pdf) da PDF'e çevirebilirsin. Tersini yapmak, yani bir PDF'i düzenlenebilir Word belgesine çevirmek istersen [PDF'den Word'e](/pdf-to-word) aracını kullan.

## Sık sorulan sorular

### Dosya boyutu sınırı var mı?

Bulut araçları 250 MB'ye kadar dosyaları işleyebilir. Çoğu Word belgesi bunun çok altındadır.

### Ücretli mi?

Hayır. Bulut araçlarını her gün belirli sayıda ücretsiz kullanabilirsin; hakkın ertesi gün yenilenir.`,
  },

  "are-online-pdf-tools-safe": {
    title: "Online PDF araçları güvenli mi? Dosyalarını korumak için bilmen gerekenler",
    description: "Tarayıcıda çalışan araçlarla sunucuya yükleyen araçlar arasındaki farkı, bir sitenin dosyalarını nasıl işlediğini anlamayı ve gizli belgeler için önerileri anlatıyoruz.",
    body: `Bir PDF'i birleştirmek ya da sıkıştırmak için arama yaptığında karşına onlarca ücretsiz site çıkar. Çoğu, dosyanı yüklemeni ister. Peki bu dosyalar nereye gidiyor, ne kadar süre saklanıyor ve kimler erişebiliyor? Bu rehberde online PDF araçlarını kullanırken dosyalarını nasıl koruyacağını anlatıyoruz.

## İki tür online araç vardır

### Sunucuda çalışan araçlar

Dosyanı sitenin sunucusuna yüklersin, işlem orada yapılır ve sonucu indirirsin. Bu sırada dosyan, en azından işlem süresince, başka birinin bilgisayarında durur. Güvenilir hizmetler dosyaları şifreli bağlantıyla alır ve kısa süre içinde siler; ama bunu kendin doğrulayamazsın.

### Tarayıcıda çalışan araçlar

Modern tarayıcılar, eskiden yalnızca masaüstü programların yapabildiği işleri yapabilecek kadar güçlüdür. Bu tür araçlarda site yalnızca programı tarayıcına gönderir; dosyan bilgisayarından ya da telefonundan hiç çıkmaz. Gizlilik açısından en güvenli yöntem budur.

## Bir aracın dosyanı yükleyip yüklemediğini nasıl anlarsın?

- **Çevrimdışı testi:** Sayfayı açtıktan sonra internet bağlantını kes ve aracı kullanmayı dene. İşlem tamamlanıyorsa dosyan yüklenmiyor demektir.
- **Yükleme çubuğu:** Büyük bir dosyayı seçtiğinde “yükleniyor %45” gibi bir ilerleme görüyorsan dosya bir sunucuya gidiyordur.
- **Gizlilik politikası:** Güvenilir siteler hangi araçların dosyayı sunucuya gönderdiğini, dosyaların ne kadar süre saklandığını ve kimlerle paylaşıldığını açıkça yazar.

## PDFixx'te dosyaların ne olur?

Araçlarımızın çoğu tamamen tarayıcında çalışır: birleştirme, bölme, sayfa düzenleme, döndürme, cihazda sıkıştırma, imza, filigran, sayfa numarası, şifreleme, şifre kaldırma, PDF'den görsele, fotoğraf sıkıştırma ve boyutlandırma ile belge tarama. Bu araçların sayfasında “Tarayıcında çalışır” etiketini görürsün.

Bazı işler ise tarayıcıda yapılamayacak kadar ağır ya da özel yazılım gerektirir: Word, Excel ve PowerPoint dönüştürmeleri, OCR, PDF onarma, bulut sıkıştırma ve CAD dönüştürmeleri. Bu araçlar dosyayı şifreli bağlantıyla güvenli bir dönüştürme sunucusuna gönderir ve dosya işlemden sonra silinir. Bu araçların sayfasında “Güvenli bulut” etiketi bulunur.

[PDF Asistanı](/ai-pdf-assistant) ise cevap verebilmek için belgenin içeriğini Anthropic'in Claude modeline gönderir. Bunu başlamadan önce açıkça soran bir onay ekranı gösteririz. Ayrıntılar için [gizlilik politikamıza](/privacy) bakabilirsin.

## Gizli belgeler için öneriler

1. **Mümkünse tarayıcıda çalışan araçları seç.** Kimlik, sağlık, finans ve hukuk belgelerinde bu özellikle önemlidir.
2. **Gereksiz sayfaları çıkar.** Bir belgenin yalnızca bir bölümünü dönüştürmen gerekiyorsa önce [PDF Böl](/split-pdf) ile o bölümü ayır, sadece onu gönder.
3. **Göndermeden önce şifrele.** E-postayla gönderdiğin belgeleri [PDF Şifrele](/protect-pdf) ile AES-256 parolayla koru.
4. **Kopyalara filigran ekle.** Kimlik fotokopisi gibi belgelere [filigran](/watermark-pdf) ile kime ve hangi amaçla verildiğini yaz.
5. **HTTPS'i kontrol et.** Adres çubuğunda kilit simgesi olmayan bir siteye asla dosya yükleme.
6. **Kurum kurallarına uy.** İş yerinin müşteri verileriyle ilgili kuralları varsa, hangi araçları kullanabileceğini sor.

## Tarayıcıda saklanan dosyalar

PDFixx, işlediğin dosyaları sonradan yeniden açabilmen için yalnızca bu tarayıcının yerel depolamasında saklar. Bu dosyalar hiçbir sunucuya gönderilmez ve başka bir cihazdan görülemez. Ortak bir bilgisayar kullanıyorsan işin bittikten sonra [Dosyalarım](/files) sayfasından silebilirsin.

## Özet

Online araçlar zaman kazandırır, ama dosyanın nereye gittiğini bilmek önemlidir. Gizli belgelerde tarayıcıda çalışan araçları tercih et, gerektiğinde dosyayı şifrele ve hangi araçların sunucu kullandığını açıkça söyleyen hizmetleri seç.`,
  },
};
