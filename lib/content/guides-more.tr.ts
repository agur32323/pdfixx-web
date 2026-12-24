import type { GuideText } from "./guides";

export const moreGuidesTr: Record<string, GuideText> = {
  "how-to-add-page-numbers-to-pdf": {
    title: "PDF'e sayfa numarası nasıl eklenir? Tez, rapor ve başvuru dosyaları için rehber",
    description: "Sayfa numarasının konumunu ve biçimini seçmek, kapak sayfasını atlamak ve ön sayfaları ayrı numaralandırmak için pratik yöntemler.",
    body: `Bir tezi teslim ederken, uzun bir raporu toplantıda paylaşırken ya da onlarca belgeden oluşan bir başvuru dosyası hazırlarken sayfa numarası olmazsa olmazdır. Numarasız bir belgede “12. sayfadaki tabloya bakalım” demek bile mümkün değildir. Bu rehberde bir PDF'e sayfa numarasını nasıl ekleyeceğini ve sık karşılaşılan kuralları nasıl karşılayacağını anlatıyoruz.

## Adım adım sayfa numarası ekleme

1. [Sayfa Numarası](/add-page-numbers) aracını aç ve PDF'ini seç.
2. Numaranın konumunu seç. Altı seçenek var: üstte ya da altta; solda, ortada ya da sağda.
3. Biçimi seç: yalnızca rakam (“3”), “Sayfa 3” ya da toplamla birlikte (“3 / 12”).
4. Numaralandırmanın hangi sayıdan başlayacağını ve yazı boyutunu ayarla.
5. Kapak sayfası numarasız kalacaksa “Kapak sayfasını atla”yı aç.
6. “Numara ekle”ye bas ve dosyayı indir.

İşlem tarayıcında yapılır; dosyan hiçbir yere yüklenmez.

## Hangi konum ve biçim ne zaman?

- **Alt orta ve yalnızca rakam:** Tez, ödev ve resmi raporlar için en yaygın seçimdir. Okulun bir yazım kılavuzu varsa önce ona bak.
- **Alt sağ:** Çift taraflı basılmayacak iş belgelerinde göz en kolay sağ alt köşeyi bulur.
- **“3 / 12” biçimi:** Sözleşme ve başvuru dosyalarında alıcının belgenin eksiksiz olduğunu anlamasını sağlar. Bir sayfa eksikse hemen fark edilir.
- **Üst köşeler:** Alt kenarda dipnot ya da alt bilgi olan belgelerde numaranın metinle çakışmasını önler.

## Kapak ve ön sayfalar

Çoğu tez kılavuzu kapak sayfasının numarasız olmasını, özet ve içindekiler gibi ön sayfaların ise Roma rakamıyla (i, ii, iii) numaralanmasını ister. Ana metin 1'den başlar.

PDFixx Roma rakamı eklemez, ama aynı sonucu iki adımda elde edebilirsin:

1. Ana metni ön sayfalardan ayır. Bunun için [PDF Böl](/split-pdf) aracında aralık modunu kullan.
2. Ana metne “1”den başlayan numaraları ekle.
3. Ön sayfaları Word'de Roma rakamlarıyla numaralandırıp PDF'e çevir ya da numarasız bırak.
4. İki parçayı [PDF Birleştir](/merge-pdf) ile yeniden birleştir.

“Başlangıç numarası” ayarı başka durumlarda da işe yarar. Örneğin bir kitabın 5. bölümünü ayrı bir dosya olarak gönderiyorsan numaraları 87'den başlatabilirsin.

## Birleştirilmiş dosyalarda numaralandırma

Birden çok belgeyi tek dosyada topladıysan numarayı birleştirmeden sonra ekle. Böylece numaralar baştan sona kesintisiz ilerler. Önce numaralandırıp sonra birleştirirsen her belge yeniden 1'den başlar. İstediğin bu değilse sıralamayı tersine çevir.

## Numara metnin üstüne binerse

Numaralar sayfa kenarına yakın, küçük bir boşluğa yerleştirilir. Kenar boşluğu çok dar olan sayfalarda:

- Yazı boyutunu küçült; 9-10 punto çoğu belge için yeterlidir.
- Konumu, metnin daha az yoğun olduğu kenara (üst ya da alt) taşı.
- Taranmış sayfalarda kenarlardaki gri gölgeler numaranın okunmasını zorlaştırabilir. Taramayı [Belge Tara](/scan-to-pdf) ile kırparak temiz bir kenar elde edebilirsin.

## Sık sorulan sorular

### Var olan numaraların üzerine yazar mı?

Hayır. Araç yeni bir numara ekler, var olanı silmez. Belgede zaten numara varsa farklı bir konum seç ya da numarasız asıl dosyayı kullan.

### Numaralar sonradan değiştirilebilir mi?

Numara sayfaya içerik olarak eklenir. Değiştirmek istersen orijinal dosyaya yeni ayarlarla yeniden numara eklemek en temiz yoldur. Bu yüzden numarasız asıl dosyayı sakla.`,
  },

  "how-to-add-watermark-to-pdf": {
    title: "PDF'e filigran nasıl eklenir? Belgelerini ve kimlik fotokopilerini koruma rehberi",
    description: "Filigranın ne işe yaradığını, kimlik fotokopilerine neden amaç yazmak gerektiğini ve okunabilir bir filigran için ayarları anlatıyoruz.",
    body: `Filigran, belgenin üzerine basılan yarı saydam bir yazıdır. “TASLAK” yazan bir teklif, “GİZLİ” yazan bir rapor ya da “Yalnızca X bankası başvurusu içindir” yazan bir kimlik fotokopisi... Filigran hem belgenin durumunu açıkça gösterir hem de izinsiz kullanılmasını zorlaştırır.

## Filigran ne zaman işe yarar?

- **Taslaklar:** Henüz onaylanmamış bir sözleşmenin ya da teklifin son hâliyle karıştırılmasını önler.
- **Gizli belgeler:** Alıcıya belgenin dağıtılmaması gerektiğini hatırlatır.
- **Tasarım ve teklif dosyaları:** Şirket adını ekleyerek çalışmanın izinsiz kullanılmasını zorlaştırır.
- **Kimlik ve tapu fotokopileri:** Belgenin kime ve hangi amaçla verildiğini yazar.

## Kimlik fotokopilerine neden filigran eklemelisin?

Kimlik kartının, ehliyetin ya da pasaportun bir kopyası, kötü niyetli birinin elinde başka işlemler için kullanılabilir. Fotokopinin üzerine “Yalnızca ABC Kira Sözleşmesi için, 12.01.2027” gibi bir ifade yazmak, o kopyanın başka bir yerde kullanılmasını çok zorlaştırır. Kişisel verilerin korunması açısından da yalnızca gereken amaçla paylaşım yapmanın iyi bir yoludur.

İpucu: Filigranı kimlik numarası ve fotoğraf gibi önemli alanların üzerinden geçecek şekilde, çapraz ya da döşeme yerleşimle ekle. Böylece kırpılarak kaldırılması zorlaşır.

## Adım adım filigran ekleme

1. [Filigran Ekle](/watermark-pdf) aracını aç ve PDF'ini seç.
2. Filigran metnini yaz.
3. Yerleşimi seç:
   - **Çapraz:** Klasik görünüm, sayfanın ortasından geçer.
   - **Yatay:** Daha sade, okunması kolay.
   - **Döşeme:** Metin sayfa boyunca tekrarlanır; kırpılarak kaldırılması en zor olanıdır.
4. Boyutu, rengi ve saydamlığı önizlemeye bakarak ayarla.
5. “Filigran ekle”ye bas ve dosyayı indir.

İşlem tarayıcında yapılır. Kimlik fotokopisi gibi hassas belgeler hiçbir sunucuya gönderilmez.

## Okunabilir bir filigranın ayarları

- **Saydamlık:** %20-30 arası, filigranın görünmesi ile alttaki metnin okunması arasında iyi bir denge kurar. Kimlik fotokopilerinde %35-45'e çıkabilirsin.
- **Renk:** Gri ya da açık kırmızı en yaygın seçimlerdir. Siyah, alttaki metinle karışır.
- **Boyut:** Kısa metinler (“TASLAK”) için büyük, uzun cümleler için orta boyut seç.
- **Metin uzunluğu:** Çapraz yerleşimde 25-30 karakteri aşan metinler sayfadan taşabilir. Uzun açıklamalar için döşeme yerleşimini kullan.

## Filigran kaldırılabilir mi?

Filigran sayfaya içerik olarak eklenir ve sıradan PDF okuyucularla kaldırılamaz. Ancak gelişmiş düzenleme programlarıyla uğraşan biri onu kaldırmayı deneyebilir. Gerçekten gizli belgeler için filigranı tek başına yeterli görme; belgeyi ayrıca [PDF Şifrele](/protect-pdf) ile parolayla koru.

## Filigranla birlikte kullanılabilecek araçlar

- Göndermeden önce gereksiz sayfaları [PDF Böl](/split-pdf) ile çıkar.
- Telefonla çektiğin kimlik fotoğrafını önce [Belge Tara](/scan-to-pdf) ile düz ve temiz bir PDF'e çevir.
- İmzalanması gereken belgeleri [PDF İmzala](/sign-pdf) ile imzala, sonra filigran ekle.

## Sık sorulan sorular

### Belgenin metni seçilebilir kalır mı?

Evet. Filigran üstüne eklenir; belgenin kendi metni değişmez.

### Her sayfaya ayrı filigran ekleyebilir miyim?

Filigran bütün sayfalara aynı şekilde eklenir. Farklı sayfalara farklı metin gerekiyorsa belgeyi bölüp her parçaya ayrı filigran ekledikten sonra yeniden birleştirebilirsin.`,
  },

  "how-to-rotate-and-reorder-pdf-pages": {
    title: "PDF sayfaları nasıl döndürülür, sıralanır ve silinir?",
    description: "Ters taranmış sayfaları düzeltmenin, sayfaların sırasını değiştirmenin ve gereksiz sayfaları çıkarmanın en hızlı yolu.",
    body: `Toplu taramadan çıkan bir belgede bazı sayfaların ters, bazılarının yan, bazılarının da yanlış sırada olması çok sık görülür. Arada boş sayfalar ya da gereksiz bir kapak da olabilir. Bu rehberde bir PDF'in sayfalarını tek ekranda nasıl düzelteceğini anlatıyoruz.

## Hangi aracı kullanmalıyım?

- Yalnızca yönü düzelteceksen [PDF Döndür](/rotate-pdf) en hızlısıdır: Sayfaya her dokunuşun onu 90 derece çevirir.
- Sırayı değiştirecek, sayfa silecek ya da bunları döndürmeyle birlikte yapacaksan [Sayfaları Düzenle](/organize-pdf) hepsini tek ekranda yapar.

## Adım adım sayfaları düzenleme

1. [Sayfaları Düzenle](/organize-pdf) aracını aç ve PDF'ini seç. Bütün sayfalar küçük resim olarak görünür.
2. **Sırayı değiştir:** Bir sayfayı tutup sürükle ve yeni yerine bırak.
3. **Seç:** Bir ya da birden çok sayfaya dokunarak seç.
4. **Döndür:** Seçili sayfaları sola ya da sağa 90 derece çevir.
5. **Sil:** Seçili sayfaları kaldır. Belgede en az bir sayfa kalmalıdır.
6. “Değişiklikleri kaydet”e bas ve yeni PDF'i indir.

İşlem tarayıcında yapılır ve orijinal dosyan değişmez.

## Döndürme kaliteyi etkiler mi?

Hayır. PDF'te döndürme, sayfanın içeriğini yeniden işlemez; yalnızca sayfanın hangi yönde gösterileceğini belirten bir bilgiyi değiştirir. Bu yüzden metin seçilebilir kalır, görseller bulanıklaşmaz ve dosya boyutu değişmez.

## Sık karşılaşılan durumlar

### Çift taraflı taramada sayfalar karıştı

Bazı tarayıcılar önce bütün ön yüzleri, sonra bütün arka yüzleri tarar. Sonuçta sayfalar 1, 3, 5, 2, 4, 6 gibi sıralanır. Küçük belgelerde sayfaları sürükleyerek düzeltmek en kolayıdır. Çok sayfalı belgelerde ön ve arka yüzleri ayrı taramak, ardından [PDF Birleştir](/merge-pdf) ile birleştirip son sırayı burada düzenlemek daha hızlı olabilir.

### Arka yüzler ters çıktı

Kağıdı tarayıcıya ters çevirerek koyduğunda arka yüzler baş aşağı görünür. Bu sayfaları birlikte seçip iki kez sağa çevirmek (180 derece) yeterlidir.

### Tablo sayfası yan duruyor

Yatay hazırlanmış tablo ve grafikler dikey bir belgede yan görünebilir. Sayfayı çevirmek hem ekranda okumayı hem yazdırmayı kolaylaştırır.

### Boş sayfalar var

Tek taraflı belgeleri çift taraflı taradığında araya boş sayfalar girer. Küçük resimlerde boş sayfalar kolayca görünür; seçip silebilirsin.

## Başka bir belgeden sayfa eklemek

Sayfaları Düzenle mevcut sayfalarla çalışır. Başka bir PDF'ten sayfa eklemek için:

1. Eklemek istediğin sayfaları gerekiyorsa [PDF Böl](/split-pdf) ile ayır.
2. İki dosyayı [PDF Birleştir](/merge-pdf) ile birleştir.
3. Birleştirilmiş dosyayı Sayfaları Düzenle'de açıp sayfaları istediğin yere taşı.

## Sık sorulan sorular

### Silinen sayfaları geri getirebilir miyim?

Silinen sayfa kaydedilen yeni dosyada yer almaz. Ama orijinal dosyan değişmediği için işlemi istediğin zaman baştan yapabilirsin.

### Çok sayfalı belgelerde yavaşlar mı?

Küçük resimler sayfa sayfa hazırlanır. Yüzlerce sayfalık belgelerde ilk açılış birkaç saniye sürebilir, sonrasında düzenleme akıcıdır.`,
  },

  "how-to-convert-pdf-to-jpg": {
    title: "PDF JPG'ye nasıl çevrilir? Sayfaları görsele dönüştürme rehberi",
    description: "PDF sayfalarını JPG ya da PNG olarak kaydetmenin yolu, doğru çözünürlüğü seçmek ve sosyal medya için ipuçları.",
    body: `Bir afişi Instagram'da paylaşmak, bir rapordaki grafiği sunuma eklemek ya da yalnızca görsel kabul eden bir sisteme belge yüklemek istediğinde PDF sayfasını görsele çevirmen gerekir. Bu rehberde doğru format ve çözünürlüğü nasıl seçeceğini anlatıyoruz.

## Adım adım PDF'den görsele

1. [PDF'den Görsele](/pdf-to-jpg) aracını aç ve PDF'ini seç.
2. Formatı seç: **JPG** ya da **PNG**.
3. Çözünürlüğü seç: **Düşük**, **Normal** ya da **Yüksek**.
4. Bütün sayfaları mı yoksa belirli sayfaları mı istediğini belirt. Belirli sayfalar için “1-3, 5” gibi yazabilirsin.
5. Dönüştür ve görselleri tek tek ya da ZIP olarak indir.

Sayfalar tarayıcında görsele çevrilir; dosyan hiçbir yere yüklenmez.

## JPG mi, PNG mi?

**JPG**, fotoğraflar ve renk geçişleri olan sayfalar için idealdir. Dosya boyutu küçüktür, her yerde açılır. Ancak keskin kenarlarda, özellikle küçük metinlerin çevresinde hafif bulanıklık oluşabilir.

**PNG** kayıpsızdır. Metin, çizgi, tablo ve logo içeren sayfalarda keskinliği korur. Dezavantajı, fotoğraflı sayfalarda dosyanın çok büyük olmasıdır.

Kısaca: Afiş, broşür ve fotoğraflı sayfalar için JPG; metin, tablo ve diyagram için PNG.

## Hangi çözünürlük?

- **Düşük:** Hızlı önizleme ya da mesajla gönderilecek küçük görseller.
- **Normal:** Ekranda görüntüleme, sosyal medya ve sunumlar. Çoğu durumda yeterlidir.
- **Yüksek:** Baskı, yakınlaştırılarak incelenecek teknik çizimler ve küçük yazılı belgeler.

Yüksek çözünürlük dosya boyutunu belirgin biçimde artırır. Görseli bir forma yükleyeceksen boyut sınırını aşmamak için Normal ile başla.

## Sosyal medya için ipuçları

- Instagram gönderileri için genellikle 1080 piksel genişlik önerilir. Normal çözünürlükte bir A4 sayfası bunu rahatça karşılar.
- Çok sayfalı bir broşürü kaydırmalı gönderi (carousel) olarak paylaşmak için sayfaları ayrı ayrı dönüştür; numaralandırılmış dosya adları sıralamayı kolaylaştırır.
- Dikey A4 sayfalar akışta kırpılabilir. Paylaşmadan önce önizlemeyi kontrol et.

## Görselden sonra

- Görseller hâlâ büyükse [Fotoğraf Küçült](/compress-image) ile boyutlarını düşürebilirsin.
- Belirli bir piksel ölçüsü gerekiyorsa [Fotoğraf Boyutlandır](/resize-image) kullan.
- Tersini yapmak, yani görselleri yeniden PDF'e çevirmek için [Fotoğraftan PDF](/jpg-to-pdf) aracı var.

## Sık sorulan sorular

### Metin görselde seçilebilir mi?

Hayır. Görsel, sayfanın bir fotoğrafıdır. Metni kopyalamak istiyorsan PDF'in kendisini kullan ya da [PDF'den Word'e](/pdf-to-word) dönüştür.

### Şifreli PDF'leri dönüştürebilir miyim?

Evet, parolasını biliyorsan. Araç parolayı bir kez sorar ve dosyayı tarayıcında açar.`,
  },

  "how-to-convert-pdf-to-excel": {
    title: "PDF Excel'e nasıl çevrilir? Banka ekstreleri ve tablolar için rehber",
    description: "PDF'teki tabloları Excel'e aktarmanın yolu, Türkçe sayı biçimi sorunları ve dönüşümden sonra verileri temizleme ipuçları.",
    body: `Banka ekstresindeki harcamaları kategorilere ayırmak, bir tedarikçinin fiyat listesini karşılaştırmak ya da bir rapordaki rakamlarla grafik çizmek istediğinde, PDF'teki tabloyu elle Excel'e yazmak saatler alabilir. PDF'den Excel'e dönüştürme bu işi dakikalara indirir.

## Adım adım PDF'den Excel'e

1. [PDF'den Excel'e](/pdf-to-excel) aracını aç ve PDF'ini seç.
2. Belgenin dilini seç. Bu, özellikle taranmış belgelerde harflerin ve rakamların doğru tanınmasını sağlar.
3. “Dönüştür”e bas. Dosya güvenli bir sunucuda işlenir ve işlemden sonra silinir.
4. XLSX dosyasını indir ve Excel, Numbers ya da Google E-Tablolar'da aç.

## Hangi PDF'ler iyi dönüşür?

- **En iyi sonuç:** Bir programdan doğrudan PDF olarak kaydedilmiş, kenarlıkları belirgin tablolar. Banka ekstreleri, e-faturalar ve sistemlerden alınan raporlar genellikle bu gruptadır.
- **İyi sonuç:** Kenarlıksız ama düzenli sütunlu tablolar.
- **Dikkat gerektiren:** Taranmış belgeler, birleştirilmiş hücreler, sayfa boyunca bölünen tablolar ve çok sütunlu metinler.

## Türkçe sayı biçimi sorunu

Türkiye'de ondalık ayırıcı virgül, binlik ayırıcı noktadır: 1.234,56. Birçok sistem ve İngilizce ayarlı Excel ise tersini kullanır: 1,234.56. Bu fark, dönüşümden sonra rakamların metin olarak görünmesine ya da yanlış okunmasına yol açabilir.

Kontrol etmek için: Rakamlar hücrenin sağına mı yaslanmış? Sağa yaslanmışsa Excel onları sayı olarak tanımıştır. Sola yaslanmışsa metin olarak kalmıştır.

Çözüm yolları:

- Excel'de sütunu seç, **Veri > Metni Sütunlara Dönüştür**'ü aç ve “Gelişmiş” bölümünden ondalık ve binlik ayırıcıları belirt.
- Ya da **Bul ve Değiştir** ile önce noktaları kaldır, sonra virgülleri noktaya çevir (İngilizce ayarlı Excel için).
- Excel'in bölge ayarı Türkçe ise 1.234,56 biçimindeki rakamlar genellikle doğrudan sayı olarak tanınır.

## Dönüşümden sonra verileri temizleme

- **Başlık satırları:** Çok sayfalı tablolarda her sayfanın başlığı tekrar gelebilir. Filtre ekleyip bu satırları silebilirsin.
- **Boş satırlar:** **Git > Özel > Boşluklar** ile boş satırları seçip tek seferde silebilirsin.
- **Tarihler:** Tarihlerin tarih olarak tanındığını kontrol et; tanınmadıysa hücre biçimini “Tarih” yap.
- **Toplamlar:** Dönüştürdüğün verinin toplamını, PDF'teki toplamla karşılaştır. Bu, eksik satır olup olmadığını anlamanın en hızlı yoludur.

## Taranmış belgeler

Taranmış bir ekstre ya da fatura da dönüştürülebilir; araç metin tanıma uygular. Ancak sonuç, taramanın kalitesine bağlıdır. Net, düz ve 300 DPI civarında taranmış sayfalar en iyi sonucu verir. Telefonla çekiyorsan [Belge Tara](/scan-to-pdf) aracı perspektifi düzeltir.

## Gizlilik

Banka ekstreleri hassas bilgiler içerir. Dosya şifreli bağlantıyla gönderilir ve işlemden sonra sunucudan silinir. Yine de yalnızca ihtiyacın olan sayfaları göndermek istersen önce [PDF Böl](/split-pdf) ile o sayfaları ayırabilirsin. Ekstre parolalıysa araç parolayı sorar.

## Sık sorulan sorular

### Formüller oluşturuluyor mu?

Hayır. PDF yalnızca sonuçları içerdiği için Excel'e değerler aktarılır. Toplam ve ortalama gibi formülleri sonradan ekleyebilirsin.

### Ücretli mi?

Hayır. Bulut araçlarını her gün belirli sayıda ücretsiz kullanabilirsin.`,
  },

  "how-to-convert-excel-to-pdf": {
    title: "Excel PDF'e nasıl çevrilir? Tabloların sayfaya düzgün sığması için rehber",
    description: "Excel tablolarını taşmadan, okunabilir biçimde PDF'e çevirmek için yazdırma alanı, sayfa yönü ve başlık satırı ayarları.",
    body: `Excel'de mükemmel görünen bir tablo, PDF'e çevrildiğinde sütunları ikinci sayfaya taşmış, minicik yazılarla dolu ya da onlarca boş sayfayla bitebilir. Sorun dönüştürücüde değil, Excel'in sayfa düzeni ayarlarındadır. Bu rehberde tabloyu PDF'e çevirmeden önce yapman gereken birkaç ayarı anlatıyoruz.

## Adım adım Excel'den PDF'e

1. Önce aşağıdaki sayfa düzeni ayarlarını kontrol et ve dosyayı kaydet.
2. [Excel'den PDF](/excel-to-pdf) aracını aç ve XLS, XLSX ya da ODS dosyanı seç.
3. “Dönüştür”e bas.
4. PDF'i indir ve sayfaların doğru bölündüğünü kontrol et.

Dönüştürme, Office uyumlu bir motorla güvenli bir sunucuda yapılır ve dosyan işlemden sonra silinir. Excel'de yaptığın sayfa düzeni ayarları dikkate alınır.

## Dönüştürmeden önce 5 ayar

### 1. Yazdırma alanı

Yalnızca tablonun bir bölümünü PDF'e çevirmek istiyorsan o hücreleri seç ve **Sayfa Düzeni > Yazdırma Alanı > Yazdırma Alanını Belirle**'yi kullan. Böylece kenardaki notlar ve yardımcı hesaplamalar PDF'e girmez.

### 2. Sayfa yönü

Sütun sayısı fazla olan tablolar için **Sayfa Düzeni > Yönlendirme > Yatay**'ı seç. Bu, sütunların ikinci sayfaya taşmasını büyük ölçüde önler.

### 3. Sayfaya sığdırma

**Sayfa Düzeni > Sığdır** bölümünde genişliği “1 sayfa”, yüksekliği “Otomatik” yap. Tablo bütün sütunlarıyla tek sayfa genişliğine sığar, satırlar gerektiği kadar sayfaya yayılır. Genişliği bir sayfaya zorlamak yazıyı çok küçültüyorsa yatay yönle birlikte kullan.

### 4. Başlık satırını tekrarla

Çok sayfalı tablolarda sütun başlıklarının her sayfada görünmesi okumayı çok kolaylaştırır. **Sayfa Düzeni > Başlıkları Yazdır > Üstte yinelenecek satırlar** alanına başlık satırını seç.

### 5. Boş sayfaları önle

Tablodan uzakta unutulmuş tek bir hücre bile Excel'in onlarca boş sayfa üretmesine neden olabilir. **Ctrl + End** ile sayfanın son kullanılan hücresine git; tablonun çok dışındaysa o satır ve sütunları sil.

## Birden çok sayfa (sekme)

Çalışma kitabındaki sekmeler PDF'te ayrı sayfalar olarak yer alır. Gizli sekmeler genellikle dahil edilmez. Yalnızca belirli sekmeleri göndermek istiyorsan diğerlerini geçici olarak silip ayrı bir kopya kaydet ya da dönüştürdükten sonra [PDF Böl](/split-pdf) ile istediğin sayfaları ayır.

## Grafikler ve biçimlendirme

- Grafikler PDF'te görsel olarak yer alır ve keskin görünür.
- Koşullu biçimlendirme renkleri korunur.
- Hücre kenarlıkları korunur, ama Excel'in gri kılavuz çizgileri varsayılan olarak yazdırılmaz. Tablonun çizgili görünmesini istiyorsan hücrelere kenarlık ekle.

## PDF'e çevirdikten sonra

- Fiyat teklifini [imzalayabilir](/sign-pdf), şirket adını [filigran](/watermark-pdf) olarak ekleyebilirsin.
- Birden çok tabloyu tek dosyada toplamak için [PDF Birleştir](/merge-pdf) kullan.
- Tersini yapmak, yani bir PDF tablosunu Excel'e aktarmak için [PDF'den Excel'e](/pdf-to-excel) aracı var.

## Sık sorulan sorular

### Formüller PDF'te çalışır mı?

Hayır. PDF, formüllerin o anki sonuçlarını gösterir. Bu, alıcının rakamları değiştirememesi açısından teklif ve faturalar için bir avantajdır.

### Makrolu dosyalar dönüştürülebilir mi?

Dosyanın görünen içeriği dönüştürülür; makrolar çalıştırılmaz.`,
  },

  "how-to-repair-corrupted-pdf": {
    title: "Bozuk PDF nasıl onarılır? Açılmayan dosyaları kurtarma rehberi",
    description: "PDF'lerin neden bozulduğunu, onarmadan önce denemen gereken basit adımları ve onarım aracının neleri kurtarabildiğini anlatıyoruz.",
    body: `“Dosya açılamıyor”, “Dosya bozuk ve onarılamadı” ya da yalnızca boş bir ekran... Önemli bir PDF'i açamamak can sıkıcıdır, özellikle de dosyanın başka bir kopyası yoksa. Bu rehberde PDF'lerin neden bozulduğunu ve onları nasıl kurtarabileceğini anlatıyoruz.

## PDF'ler neden bozulur?

- **Yarım kalan indirme:** İnternet bağlantısı kesildiğinde dosyanın yalnızca bir kısmı iner. En yaygın nedendir.
- **Hatalı e-posta eki:** Bazı e-posta sistemleri büyük ekleri bozabilir ya da keser.
- **Düzgün kapatılmayan program:** PDF kaydedilirken program çökerse ya da bilgisayar kapanırsa dosyanın sonu eksik kalır.
- **Taşıma sırasında hata:** USB bellekten çıkarırken “Güvenle kaldır” yapılmazsa dosya eksik kopyalanabilir.
- **Hatalı oluşturma:** Bazı programlar standartlara tam uymayan PDF'ler üretir. Bu dosyalar bir okuyucuda açılıp diğerinde açılmayabilir.

## Onarmadan önce denemen gerekenler

1. **Dosya boyutuna bak.** Dosya 0 KB ya da beklenenden çok küçükse indirme yarım kalmıştır. Onarmak yerine yeniden indir.
2. **Yeniden indir ya da yeniden iste.** E-postadan geldiyse eki yeniden indir; olmazsa gönderenden yeniden göndermesini iste.
3. **Başka bir okuyucuda aç.** Tarayıcın (Chrome, Safari, Edge), Önizleme ya da Acrobat Reader gibi farklı bir programda açmayı dene. Bazı okuyucular küçük hataları kendiliğinden tolere eder.
4. **Dosya uzantısını kontrol et.** Bazen “.pdf” uzantılı bir dosya aslında bir Word belgesi ya da ZIP arşividir.

## Adım adım PDF onarma

1. [PDF Onar](/repair-pdf) aracını aç ve açılmayan dosyayı seç.
2. “Onar”a bas. Dosya güvenli bir sunucuda işlenir.
3. Onarılan dosyayı indir ve PDF okuyucunda aç.

Onarım aracı, dosyanın iç yapısını (sayfaların ve nesnelerin nerede olduğunu gösteren tabloları) yeniden oluşturur ve okunabilen bütün sayfaları yeni bir PDF'e yazar. Dosyan işlemden sonra sunucudan silinir.

## Onarım neleri kurtarabilir?

- **Genellikle kurtarılır:** Yapısal tabloları bozulmuş, sonu eksik kaydedilmiş ya da standartlara tam uymayan dosyalar.
- **Kısmen kurtarılır:** Yarım inmiş dosyaların inen kısmındaki sayfalar.
- **Kurtarılamaz:** Verisi tamamen silinmiş, üzerine yazılmış ya da şifreli olup parolası bilinmeyen dosyalar.

Onarılan dosyada bazı sayfalar boş ya da eksikse, o sayfaların verisi dosyada büyük olasılıkla hiç kalmamıştır.

## Onarımdan sonra

- Dosyayı hemen yeni bir adla kaydet ve bir yedeğini al.
- Dosya büyükse [PDF Sıkıştır](/compress-pdf) ile küçültebilirsin.
- Taranmış bir belgeyse ve metin arayamıyorsan [OCR](/ocr-pdf) ile metin katmanı ekle.

## Bozulmayı önlemek için

- Önemli belgelerin en az iki yerde (bilgisayar ve bulut) kopyasını tut.
- Büyük dosyaları e-posta yerine bulut depolama bağlantısıyla paylaş.
- USB bellekleri her zaman güvenle çıkar.

## Sık sorulan sorular

### Şifreli bir dosyayı onarabilir miyim?

Onarım aracı şifreli dosyaların içeriğini okuyamaz. Parolasını biliyorsan önce [Şifre Kaldır](/unlock-pdf) ile şifreyi kaldırmayı dene.

### Ücretli mi?

Hayır. Bulut araçlarını her gün belirli sayıda ücretsiz kullanabilirsin.`,
  },

  "how-to-remove-password-from-pdf": {
    title: "PDF şifresi nasıl kaldırılır? Banka ekstreleri ve e-faturalar için rehber",
    description: "Parolasını bildiğin bir PDF'ten şifreyi kaldırmanın yolu, açma ve izin parolaları arasındaki fark ve şifresiz kopyayı güvenle saklama.",
    body: `Bankalar, operatörler ve muhasebe sistemleri ekstreleri, faturaları ve bordroları sık sık parolalı PDF olarak gönderir. Bu, belgenin yanlış ellere geçmesine karşı iyi bir önlemdir. Ama aynı belgeyi her açışta parola yazmak, onu başka dosyalarla birleştirmek ya da arşivlemek zahmetlidir. Parolayı biliyorsan şifreyi kaldırmak birkaç saniye sürer.

## Önemli: Bu araç parola kırmaz

[Şifre Kaldır](/unlock-pdf) yalnızca parolasını bildiğin dosyalar içindir. Parolayı bir kez girersin, araç parolanın doğru olduğunu doğrular ve şifresiz bir kopya oluşturur. Parolasını bilmediğin bir dosyayı açmaz. Başkasına ait korumalı belgelerin şifresini kaldırmaya çalışmak hem etik hem hukuki sorunlar doğurabilir.

## Adım adım PDF şifresi kaldırma

1. [Şifre Kaldır](/unlock-pdf) aracını aç ve parolalı PDF'i seç.
2. Parolayı gir. Araç parolanın doğru olduğunu kontrol eder.
3. “Şifreyi kaldır”a bas ve şifresiz dosyayı indir.

İşlem tarayıcında yapılır. Ne dosyan ne de parolan hiçbir sunucuya gönderilir.

## Açma parolası ve izin parolası

PDF'lerde iki tür koruma vardır:

- **Açma parolası (kullanıcı parolası):** Dosyayı açmak için gerekir. Banka ekstrelerinde genellikle bu kullanılır.
- **İzin parolası (sahip parolası):** Dosya açılır, ama yazdırma, kopyalama ya da düzenleme gibi işlemler kısıtlanır.

Bir dosyanın yazdırılamadığını ya da metninin kopyalanamadığını görüyorsan izin parolası olabilir. Bu tür kısıtlamaları yalnızca dosyanın sahibiysen ya da sahibinden izin aldıysan kaldırmalısın.

## Parolayı nereden bulurum?

Kurumlar parolayı genellikle belgeyle birlikte gelen e-postada, SMS'te ya da müşteri sözleşmesinde açıklar. Çoğu zaman kişisel bir bilginin belirli haneleri gibi bir kural kullanılır. Parolayı bulamıyorsan kurumun müşteri hizmetlerine sor. Parolayı tahmin etmeye çalışmak yerine doğru bilgiyi almak hem daha hızlı hem daha güvenlidir.

## Şifresiz kopyayı güvenle saklama

Şifreyi kaldırdığında belge artık herkes tarafından açılabilir. Bu yüzden:

- Şifresiz kopyayı yalnızca kendi cihazlarında ve şifreli bir bulut klasöründe sakla.
- Belgeyi başkasıyla paylaşman gerekiyorsa göndermeden önce [PDF Şifrele](/protect-pdf) ile yeni bir parola koy.
- Ortak bir bilgisayar kullandıysan işin bittikten sonra dosyayı ve [Dosyalarım](/files) listesindeki kopyayı sil.

## Şifreyi kaldırdıktan sonra neler yapabilirsin?

- Aylık ekstreleri [PDF Birleştir](/merge-pdf) ile yıllık tek bir dosyada topla.
- Harcamaları analiz etmek için [PDF'den Excel'e](/pdf-to-excel) ile tabloya dönüştür.
- Belgeyi [PDF Asistanı](/ai-pdf-assistant) ile özetle ya da belge hakkında soru sor.

## Sık sorulan sorular

### Parolayı yanlış girersem ne olur?

Araç parolanın yanlış olduğunu söyler ve dosyada hiçbir değişiklik yapmaz. Tekrar deneyebilirsin.

### Orijinal dosyam değişir mi?

Hayır. Şifresiz yeni bir kopya oluşturulur; parolalı orijinal dosya olduğu gibi kalır.`,
  },

  "dwg-vs-dxf-difference": {
    title: "DWG ile DXF arasındaki fark nedir? Hangi formatı ne zaman kullanmalı?",
    description: "AutoCAD'in iki temel dosya formatını, aralarındaki farkları ve lazer kesim, CNC ve dosya paylaşımı için hangisinin doğru olduğunu anlatıyoruz.",
    body: `Teknik çizimle uğraşan herkes er ya da geç şu soruyla karşılaşır: “Dosyayı DWG olarak mı göndereyim, DXF olarak mı?” Her ikisi de Autodesk tarafından geliştirilmiş, aynı çizimi saklayabilen formatlardır. Ama farklı amaçlar için tasarlanmışlardır.

## DWG nedir?

DWG (drawing), AutoCAD'in kendi yerel dosya formatıdır. Çizimdeki bütün bilgileri (çizgiler, katmanlar, bloklar, ölçüler, düzenler, nesne özellikleri) en eksiksiz biçimde saklar. İkili (binary) bir formattır; yani metin düzenleyiciyle açılıp okunamaz.

- **Avantajları:** Dosya küçüktür, hızlı açılır, AutoCAD'in bütün özelliklerini korur.
- **Dezavantajları:** Kapalı bir formattır. AutoCAD dışındaki programlar DWG'yi okuyabilse de bazı özellikler kaybolabilir. Yeni sürümlerde kaydedilen DWG dosyaları eski AutoCAD sürümlerinde açılmayabilir.

## DXF nedir?

DXF (Drawing Exchange Format), Autodesk'in 1982'de farklı programlar arasında çizim alışverişi için yayımladığı bir değişim formatıdır. Belgelenmiş, açık bir yapısı vardır ve genellikle metin (ASCII) olarak saklanır.

- **Avantajları:** Neredeyse her CAD, CAM, lazer kesim, CNC ve vektör tasarım programı DXF'i okur. Formatın yapısı belgelendiği için programlar arası aktarımda daha öngörülebilirdir.
- **Dezavantajları:** Aynı çizim için dosya DWG'den genellikle birkaç kat büyüktür. Bazı gelişmiş AutoCAD nesneleri basitleştirilerek aktarılır.

## Kısa karşılaştırma

- **Kim geliştirdi:** İkisi de Autodesk.
- **Amaç:** DWG çalışma formatı, DXF değişim formatı.
- **Dosya yapısı:** DWG ikili; DXF çoğunlukla metin.
- **Dosya boyutu:** DWG küçük; DXF büyük.
- **Uyumluluk:** DWG en iyi AutoCAD'de; DXF neredeyse her yerde.

## Hangisini ne zaman kullanmalısın?

### DWG kullan

- Karşı taraf da AutoCAD ya da DWG'yi iyi destekleyen bir program kullanıyorsa.
- Çizim üzerinde çalışmaya devam edilecekse ve katmanlar, bloklar, düzenler eksiksiz korunmalıysa.
- Bir projeyi arşivliyorsan.

### DXF kullan

- Dosyayı lazer kesim, plazma kesim, su jeti ya da CNC tezgâhına göndereceksen. Bu makinelerin yazılımlarının büyük çoğunluğu DXF bekler.
- Karşı tarafın hangi programı kullandığını bilmiyorsan.
- Çizimi Illustrator, Inkscape ya da başka bir vektör programına aktaracaksan.

### PDF kullan

Karşı taraf çizimi yalnızca görecek, ölçecek ya da yazdıracaksa ve düzenlemeyecekse en doğru format PDF'tir. Herkes açabilir, çizim değiştirilemez ve vektörel PDF'te ölçek korunur.

## DWG ve DXF'i PDF'e çevirmek

PDFixx'te iki format da AutoCAD olmadan vektörel PDF'e çevrilebilir:

- [DWG'den PDF](/dwg-to-pdf): AutoCAD 2.5'ten 2025'e kadar DWG dosyaları.
- [DXF'den PDF](/dxf-to-pdf): Her CAD programından gelen DXF dosyaları.
- [CAD'den Görsele](/dwg-to-image): Çizimi PNG, JPG ya da SVG olarak paylaşmak için.

Model alanı, düzenler, kağıt boyutu, renk modu ve katmanlar hakkında ayrıntılı bilgi için [DWG'den PDF'e dönüştürme rehberimize](/guides/how-to-convert-dwg-to-pdf) bakabilirsin.

## Sık sorulan sorular

### DWG'yi DXF'e nasıl çeviririm?

AutoCAD'de **Farklı Kaydet** ile dosya türünü DXF seçebilirsin. Ücretsiz programlardan DraftSight ve LibreCAD de bu dönüşümü yapabilir.

### DXF sürümü önemli mi?

Evet. Eski makineler ve programlar yeni DXF sürümlerini okuyamayabilir. Kesim makinesine gönderirken genellikle R12 ya da 2000 gibi eski ve yaygın bir sürümü seçmek en güvenlisidir.`,
  },

  "how-to-annotate-pdf": {
    title: "PDF üzerine nasıl not alınır, çizilir ve vurgulanır?",
    description: "PDF'leri yazdırmadan işaretlemenin, fosforlu kalemle vurgulamanın ve metin eklemenin yolları; ders, inceleme ve form doldurma için ipuçları.",
    body: `Bir taslağa düzeltme notları yazmak, ders notlarında önemli yerleri vurgulamak, bir planın üzerinde işaretleme yapmak ya da basılı doldurulması istenen bir formu doldurmak... Bunların hepsi için PDF'i yazdırmana gerek yok. Bu rehberde bir PDF'in üzerine nasıl çizeceğini, vurgulayacağını ve yazı ekleyeceğini anlatıyoruz.

## Üç temel araç

[PDF Düzenle](/edit-pdf) aracında üç işaretleme aracı var:

- **Kalem:** Serbest çizim için. Daireler, oklar, altı çizili yerler ve el yazısı notlar.
- **Fosforlu kalem:** Yarı saydam, kalın bir çizgi. Metni kapatmadan vurgular.
- **Metin:** Sayfanın istediğin yerine yazı ekler. Form doldurmak ve düzenli notlar için idealdir.

Her araç için farklı renkler var. Yanlış bir işareti geri alabilir, geri aldığını yeniden uygulayabilirsin.

## Adım adım PDF işaretleme

1. [PDF Düzenle](/edit-pdf) aracını aç ve PDF'ini seç.
2. Üst çubuktan bir araç ve renk seç.
3. Sayfanın üzerinde çiz ya da vurgula. Metin için yazmak istediğin yere dokun ve yaz.
4. Bitirdiğinde kaydet ve yeni PDF'i indir.

Bütün işlem tarayıcında yapılır; dosyan hiçbir yere yüklenmez. İşaretlerin sayfanın üzerine eklenir ve belge her PDF okuyucuda aynı görünür. Belgenin kendi metni değişmez ve seçilebilir kalır.

## Kullanım örnekleri

### Taslak inceleme

Bir meslektaşının ya da öğrencinin taslağını incelerken renk kodu kullanmak geri bildirimi çok daha anlaşılır yapar:

- Kırmızı kalem: düzeltilmesi gereken hatalar
- Sarı fosforlu kalem: tartışılması gereken yerler
- Mavi metin: öneriler ve açıklamalar

### Ders çalışma

- Tanımları bir renkle, örnekleri başka bir renkle vurgula.
- Kenar boşluklarına kısa özetler yaz.
- Sınavdan önce yalnızca vurguladığın yerleri okuyarak tekrar yap.

### Form doldurma

Doldurulabilir alanı olmayan, basılı doldurulmak üzere hazırlanmış formlarda Metin aracıyla her alana yazı ekleyebilirsin. Ardından [PDF İmzala](/sign-pdf) ile imzanı ekle. Böylece yazıcı ve tarayıcı olmadan formu doldurup geri gönderebilirsin.

### Plan ve çizim işaretleme

Bir mimari planın ya da teknik çizimin PDF'i üzerinde değişiklik istediğin yerleri daire içine alıp not ekleyebilirsin. CAD dosyaların varsa önce [DWG'den PDF](/dwg-to-pdf) ile PDF'e çevir.

## İyi işaretleme için ipuçları

- **Az ve öz:** Her şeyi vurgulamak, hiçbir şeyi vurgulamamakla aynıdır.
- **Yakınlaştır:** Küçük metinlerin üzerinde çalışırken sayfayı yakınlaştırmak daha düzgün çizgiler sağlar.
- **Telefonda parmak, bilgisayarda fare ya da kalem:** Dokunmatik ekranlarda el yazısı notlar çok daha doğal görünür.

## Var olan metni değiştirmek

Bu araç PDF'e yeni içerik ekler; var olan metni değiştirmez. Bir paragrafı yeniden yazman gerekiyorsa belgeyi [PDF'den Word'e](/pdf-to-word) ile düzenlenebilir bir belgeye çevir, değişikliklerini yap ve [Word'den PDF](/word-to-pdf) ile yeniden PDF'e dönüştür.

## Sık sorulan sorular

### İşaretlerimi sonradan silebilir miyim?

Kaydetmeden önce geri alabilirsin. Kaydedilen işaretler sayfanın bir parçası olur; değiştirmek için orijinal dosyayı yeniden işaretlemen gerekir. Bu yüzden işaretsiz asıl dosyayı sakla.

### İşaretli dosya büyür mü?

İşaretler sayfaya hafif bir katman olarak eklenir. Dosya biraz büyüyebilir; gerekirse [PDF Sıkıştır](/compress-pdf) ile küçültebilirsin.`,
  },

  "how-to-convert-photos-to-pdf": {
    title: "Fotoğraflar PDF'e nasıl çevrilir? Birden çok görseli tek dosyada toplama",
    description: "JPG, PNG ve iPhone fotoğraflarını tek bir PDF'te birleştirmenin yolu; sayfa boyutu, kenar boşluğu ve dosya boyutu için ipuçları.",
    body: `Bir ödevin sayfalarını tek dosya olarak teslim etmek, fatura fotoğraflarını muhasebeye göndermek ya da bir ürün kataloğu hazırlamak istediğinde onlarca ayrı fotoğraf yerine tek bir PDF göndermek çok daha düzenlidir. Bu rehberde fotoğrafları nasıl PDF'e çevireceğini ve sonucun nasıl iyi görüneceğini anlatıyoruz.

## Adım adım fotoğraflardan PDF

1. [Fotoğraftan PDF](/jpg-to-pdf) aracını aç ve görselleri seç ya da sayfaya sürükle.
2. Sürükleyerek sıralarını ayarla. Her görsel bir sayfa olur.
3. Gerekirse bir görseli kırp, düzelt ya da filtre uygula.
4. Sayfa boyutunu (A4, Letter ya da görsele uydur) ve kenar boşluğunu seç.
5. PDF'i oluştur ve indir.

Dönüştürme tamamen tarayıcında yapılır; fotoğrafların hiçbir yere yüklenmez.

## Hangi sayfa boyutunu seçmeliyim?

- **A4:** Türkiye ve Avrupa'da standart kağıt boyutu. Belge fotoğrafları, ödevler ve yazdırılacak dosyalar için en doğru seçim.
- **Letter:** ABD ve Kanada'da kullanılan boyut. Bu ülkelere gönderilecek belgeler için.
- **Görsele uydur:** Her sayfa, fotoğrafın kendi boyutunda olur. Fotoğraf albümleri, portfolyolar ve ekranda görüntülenecek dosyalar için en iyisi.

A4 ve Letter'da **yön** otomatik seçilir: Dikey fotoğraflar dikey, yatay fotoğraflar yatay sayfaya yerleşir.

## Kenar boşluğu

- **Yok:** Görsel sayfayı tamamen doldurur. Fotoğraf albümleri için.
- **Küçük:** Belgeler için önerilen. Yazdırırken kenarların kesilmesini önler.
- **Büyük:** Kenarlara not almak isteyenler ya da daha zarif bir görünüm için.

## Belge fotoğrafları için daha iyi sonuç

Bir belgenin fotoğrafını çektiysen kenarlarda masa, gölgeler ve eğik bir sayfa görünür. Bu durumda [Belge Tara](/scan-to-pdf) aracı daha uygun olur: Kenarları otomatik bulur, perspektifi düzeltir ve metni netleştirir. Fotoğraftan PDF aracındaki kırpma ve filtre seçenekleri de aynı düzeltmeyi tek tek görseller için yapmanı sağlar.

## Dosya boyutunu kontrol altında tutmak

Telefonla çekilen her fotoğraf 3-8 MB olabilir. 20 fotoğraftan oluşan bir PDF kolayca 100 MB'ı geçer. E-postayla göndermek ya da bir forma yüklemek için:

1. Önce fotoğrafları [Fotoğraf Küçült](/compress-image) ile “Dengeli” seviyede küçült.
2. Gerekirse [Fotoğraf Boyutlandır](/resize-image) ile uzun kenarı 2000 piksele indir. A4 bir sayfa için bu bile fazlasıyla nettir.
3. Sonra PDF'e çevir.

PDF'i oluşturduktan sonra da [PDF Sıkıştır](/compress-pdf) ile küçültebilirsin.

## iPhone fotoğrafları (HEIC)

iPhone fotoğrafları varsayılan olarak HEIC formatında kaydedilir. Safari'de HEIC görseller doğrudan açılır. Başka bir tarayıcıda sorun yaşarsan iPhone'da **Ayarlar > Kamera > Formatlar > En Uyumlu**'yu seçerek fotoğrafların JPG olarak kaydedilmesini sağlayabilirsin.

## Sık sorulan sorular

### Kaç fotoğraf ekleyebilirim?

Belirli bir sınır yok. Çok sayıda büyük fotoğrafla çalışırken önce küçültmek, işlemi hızlandırır.

### PDF'teki fotoğrafları sonradan çıkarabilir miyim?

Sayfaları görsel olarak geri almak için [PDF'den Görsele](/pdf-to-jpg) aracını kullanabilirsin.`,
  },

  "how-to-convert-powerpoint-to-pdf": {
    title: "PowerPoint PDF'e nasıl çevrilir? Sunumları herkesin açabileceği biçimde paylaşma",
    description: "Sunumları PDF'e çevirmenin yolu, animasyon ve videoların ne olduğu, ders notu olarak dağıtma ve tersine dönüşüm için ipuçları.",
    body: `Bir sunumu katılımcılara göndermek, başka bir bilgisayarda yazı tipleri bozulmadan göstermek ya da bir başvuruya portfolyo eklemek istediğinde en güvenli format PDF'tir. PowerPoint yüklü olmayan biri de PDF'i telefonunda, tabletinde ya da bilgisayarında açabilir. Bu rehberde sunumunu nasıl PDF'e çevireceğini ve nelere dikkat etmen gerektiğini anlatıyoruz.

## Adım adım PowerPoint'ten PDF

1. [PowerPoint'ten PDF](/powerpoint-to-pdf) aracını aç.
2. PPT, PPTX ya da ODP dosyanı seç.
3. “Dönüştür”e bas.
4. PDF'i indir. Her slayt bir sayfa olur.

Dönüştürme, Office uyumlu bir motorla güvenli bir sunucuda yapılır ve dosyan işlemden sonra silinir. Tasarım, yazı tipleri, görseller ve slayt düzeni korunur.

## PDF'e neler aktarılır, neler aktarılmaz?

**Aktarılır:**

- Slayt tasarımı, arka planlar ve temalar
- Metinler, tablolar, grafikler ve SmartArt'lar
- Görseller ve şekiller
- Köprüler (tıklanabilir bağlantılar)

**Aktarılmaz:**

- **Animasyonlar ve geçişler:** Her slaytın son hâli sayfa olur. Animasyonla sırayla beliren maddeler PDF'te hepsi birlikte görünür.
- **Videolar ve sesler:** PDF'te oynatılamaz; slaytta görünen kare kalır.
- **Konuşmacı notları:** PDF yalnızca slaytları içerir.

## Animasyonlu sunumlar için ipucu

Sunumunda maddeler tek tek beliriyorsa ve PDF'te bu akışı korumak istiyorsan, önemli slaytları kopyalayıp her kopyada bir madde daha göstermek işe yarar. Böylece PDF'te sayfa sayfa ilerlerken aynı etki elde edilir.

## Dosya boyutu

Yüksek çözünürlüklü fotoğraflar içeren sunumlar büyük PDF'ler üretebilir. Dosyayı e-postayla göndermeden önce [PDF Sıkıştır](/compress-pdf) ile “Önerilen” seviyede küçültmek, slaytların görünümünü bozmadan boyutu çoğu zaman yarıdan fazla azaltır.

## Ders notu olarak dağıtmak

- PDF'e çevirdikten sonra [Sayfa Numarası](/add-page-numbers) ekleyerek katılımcıların “12. slayt” diye soru sormasını kolaylaştırabilirsin.
- Telif hakkı olan içerikler için slaytlara [filigran](/watermark-pdf) ekleyebilirsin.
- Katılımcıların slaytlara not almasını istiyorsan PDF'i paylaşman yeterli; [PDF Düzenle](/edit-pdf) ile kendi notlarını ekleyebilirler.

## Tersine dönüşüm: PDF'den PowerPoint'e

Elinde yalnızca PDF'i olan bir sunumu güncellemen gerekiyorsa [PDF'den PowerPoint'e](/pdf-to-powerpoint) aracı her sayfayı düzenlenebilir bir slayta çevirir. Metinler düzenlenebilir kutular, görseller ayrı nesneler olarak gelir. Sonuçta yazı tiplerini kendi şablonundakilerle değiştirerek tutarlı bir görünüm elde edebilirsin.

## Sık sorulan sorular

### Yazı tipleri bozulur mu?

Yaygın yazı tipleri olduğu gibi korunur. Bilgisayarına sonradan yüklediğin özel bir yazı tipi kullandıysan PowerPoint'te **Dosya > Seçenekler > Kaydet > Yazı tiplerini dosyaya katıştır**'ı açıp kaydetmek en iyi sonucu verir.

### Gizli slaytlar ne olur?

Gizli slaytlar genellikle PDF'e dahil edilmez. Hepsinin görünmesini istiyorsan dönüştürmeden önce gizlemeyi kaldır.`,
  },
};
