import type { ToolArticles } from "./types";

export const toolArticlesTr: ToolArticles = {
  ai: {
    intro: [
      "PDF Asistanı, uzun bir belgeyi baştan sona okumadan ne anlattığını öğrenmeni sağlar. Bir sözleşme, rapor, makale ya da resmi yazı yüklediğinde belgeyi okur; özetini çıkarır, önemli tarih ve tutarları listeler, istediğin dile çevirir ve belge hakkında sorduğun sorulara cevap verir.",
      "Asistan, Anthropic'in Claude modelini kullanır. Metni olan sayfaların yanında tabloları, damgaları ve görselleri de sayfanın görüntüsünden okuyabilir. Cevaplarda bilginin geçtiği sayfaya bağlantı verir; tek dokunuşla o sayfaya gidip doğrusunu kendin kontrol edebilirsin.",
    ],
    steps: [
      "PDF Asistanı'nı aç ve PDF dosyanı seç ya da sayfaya sürükle.",
      "Belgenin Claude'a gönderileceğini anlatan onay ekranını oku ve devam et.",
      "Özetle, Önemli noktalar, Çevir veya Basitçe anlat düğmelerinden birine dokun ya da kendi sorunu yaz.",
      "Cevaptaki sayfa bağlantılarıyla kaynağı kontrol et; istersen cevabı kopyala ya da PDF olarak kaydet.",
    ],
    uses: [
      "Kira, iş ya da abonelik sözleşmesinde senden ne beklendiğini ve cezai şartları bulmak",
      "Uzun bir raporun ya da akademik makalenin ana fikrini birkaç dakikada öğrenmek",
      "Yabancı dilde gelen bir belgeyi Türkçe okumak",
      "Bir resmi yazının, tebligatın veya faturanın ne istediğini sade bir dille anlamak",
    ],
    tips: [
      "Soruyu ne kadar somut sorarsan cevap o kadar iyi olur: “Fesih şartları neler?” gibi.",
      "Taranmış belgelerde metin yoksa önce OCR aracından geçirirsen asistan daha uzun belgeleri okuyabilir.",
      "Yapay zekâ hata yapabilir. Önemli kararlardan önce cevabı belgenin kendisiyle karşılaştır.",
    ],
    faq: [
      ["Belgem saklanıyor mu?", "Hayır. Belgenin içeriği cevap üretmek için şifreli bağlantıyla Claude'a gönderilir; PDFixx sunucusu belgeni saklamaz."],
      ["Ne kadar uzun belgeleri okuyabilir?", "Metni olan belgelerde yüzlerce sayfaya kadar çalışır. Çok uzun belgelerde ilk sayfalar kullanılır ve bunu sana söyler. Yalnızca görüntüden oluşan taranmış belgeler için dosyanın 7 MB'den küçük olması gerekir."],
      ["Ücretli mi?", "Hayır. Sitede her gün belirli sayıda ücretsiz soru hakkın var; hak ertesi gün yenilenir."],
      ["Hangi dillerde çalışır?", "Türkçe ve İngilizce başta olmak üzere birçok dilde belgeyi okuyabilir, cevap verebilir ve çeviri yapabilir."],
    ],
  },

  merge: {
    intro: [
      "PDF Birleştir, birden fazla PDF dosyasını tek bir belgede toplar. Faturaları aylık bir dosyada birleştirmek, bir başvurunun parçalarını tek PDF olarak göndermek ya da taranmış sayfaları bir araya getirmek için kullanılır.",
      "Birleştirme tamamen tarayıcında yapılır, dosyaların hiçbir sunucuya yüklenmez. Yüzlerce sayfalık ve yüzlerce megabaytlık dosyalar bile birkaç saniyede birleşir. Sayfaların kalitesine dokunulmaz; metinler seçilebilir, bağlantılar ve sayfa boyutları olduğu gibi kalır.",
    ],
    steps: [
      "PDF dosyalarını seç ya da sayfaya sürükleyip bırak. Sonradan “PDF ekle” ile yenilerini ekleyebilirsin.",
      "Dosyaları tutup sürükleyerek sıraya koy. Birleştirme yukarıdan aşağıya doğru yapılır.",
      "Toplam sayfa sayısını ve boyutu kontrol et.",
      "“PDF'leri birleştir” düğmesine bas ve oluşan dosyayı indir.",
    ],
    uses: [
      "Bir iş başvurusu için özgeçmiş, diploma ve referans mektubunu tek dosyada göndermek",
      "Ay boyunca gelen faturaları muhasebeye tek PDF olarak iletmek",
      "Ayrı ayrı taranmış sayfaları tek bir belge hâline getirmek",
      "Bir sunumun bölümlerini farklı kişilerden toplayıp birleştirmek",
    ],
    tips: [
      "Şifreli bir PDF eklersen şifresini bir kez sorarız. Dosya yine yalnızca tarayıcında açılır.",
      "Birleştirdikten sonra “Bu dosyayla devam et” ile sonucu sıkıştırabilir, sayfa numarası ekleyebilir ya da imzalayabilirsin.",
      "Yalnızca bazı sayfalara ihtiyacın varsa önce PDF Böl ile o sayfaları ayır, sonra birleştir.",
    ],
    faq: [
      ["Kaç dosyayı birleştirebilirim?", "Belirli bir sınır yok. Sınırı cihazının belleği belirler; günümüz bilgisayar ve telefonlarında yüzlerce sayfa sorunsuz birleşir."],
      ["Dosyalarım bir yere yükleniyor mu?", "Hayır. Birleştirme tarayıcının içinde çalışır; internet bağlantını kessen bile işlem tamamlanır."],
      ["Birleştirince kalite düşer mi?", "Hayır. Sayfalar yeniden işlenmeden kopyalanır, bu yüzden metin, görsel ve çözünürlük aynı kalır."],
    ],
  },

  split: {
    intro: [
      "PDF Böl, bir PDF'i birden çok dosyaya ayırır ya da içinden istediğin sayfaları çıkarır. Uzun bir raporun yalnızca bir bölümünü göndermen gerektiğinde veya her sayfanın ayrı dosya olması istendiğinde işini görür.",
      "Dört bölme şekli var: aralıklara göre (örneğin 1-3, 5, 8-10), her N sayfada bir, her sayfa ayrı dosya ya da seçtiğin sayfaları tek PDF'de toplama. İşlem tarayıcında yapılır ve sayfaların kalitesi korunur.",
    ],
    steps: [
      "Bölmek istediğin PDF'i seç.",
      "Bölme şeklini seç: Aralık, Her N sayfa, Her sayfa ya da Sayfa seç.",
      "Aralıkları yaz veya sayfaları işaretle. Kaç dosya oluşacağı hemen altında görünür.",
      "“PDF'i böl” düğmesine bas. Birden çok dosya oluşursa hepsini tek ZIP olarak indirebilirsin.",
    ],
    uses: [
      "Bir sözleşmenin yalnızca imza sayfasını ayırmak",
      "Toplu taranmış bir belgeyi her biri ayrı dosya olacak şekilde parçalamak",
      "E-posta eki sınırına takılan büyük bir PDF'i küçük parçalara bölmek",
      "Bir kitabın ya da ders notunun belirli bölümlerini çıkarmak",
    ],
    tips: [
      "Aralık modunda “Aralıkları tek dosyada birleştir” seçeneğini açarsan, örneğin 1-2 ve 7-9 sayfalarını tek PDF olarak alırsın.",
      "Sayfaları görerek seçmek istiyorsan “Sayfa seç” modunu kullan; küçük resimlerden dokunarak işaretleyebilirsin.",
    ],
    faq: [
      ["Bölünen dosyaların kalitesi değişir mi?", "Hayır. Sayfalar olduğu gibi yeni dosyalara kopyalanır."],
      ["Şifreli PDF'i bölebilir miyim?", "Evet. Şifreyi bir kez girersin, işlem yine tarayıcında yapılır."],
      ["Çok sayıda dosya nasıl inecek?", "Tek tek indirebilir ya da “Tümünü indir (ZIP)” ile hepsini tek arşivde alabilirsin."],
    ],
  },

  organize: {
    intro: [
      "Sayfaları Düzenle, bir PDF'in sayfalarını küçük resimler hâlinde gösterir. Sayfaları sürükleyerek yerini değiştirebilir, gereksiz olanları silebilir ve yanlış yönde duranları döndürebilirsin.",
      "Taranmış belgelerde sayfaların karışık sırada ya da ters taranması çok sık olur. Bu araçla hepsini tek ekranda düzeltip yeni bir PDF olarak kaydedersin. Her şey tarayıcında yapılır.",
    ],
    steps: [
      "Düzenlemek istediğin PDF'i aç. Bütün sayfalar küçük resim olarak gelir.",
      "Bir sayfayı tutup sürükleyerek yeni yerine bırak.",
      "Sayfaya dokunarak seç; seçili sayfaları sola ya da sağa döndür veya sil.",
      "“Değişiklikleri kaydet” ile yeni PDF'i oluştur ve indir.",
    ],
    uses: [
      "Karışık sırada taranmış belgeleri doğru sıraya koymak",
      "Boş sayfaları ve gereksiz kapak sayfalarını çıkarmak",
      "Yan dönmüş tablo sayfalarını düzeltmek",
    ],
    tips: [
      "Birden çok sayfayı birlikte seçip tek seferde döndürebilir ya da silebilirsin.",
      "Belgede en az bir sayfa kalmalı; hepsini silmeye çalışırsan araç seni uyarır.",
    ],
    faq: [
      ["Orijinal dosyam değişir mi?", "Hayır. Değişiklikler yeni bir PDF olarak kaydedilir; orijinal dosyan olduğu gibi kalır."],
      ["Sayfa eklemek için ne kullanmalıyım?", "Başka bir PDF'den sayfa eklemek için PDF Birleştir'i kullan, sonra bu araçla sırayı düzenle."],
    ],
  },

  rotate: {
    intro: [
      "PDF Döndür, yan ya da ters duran sayfaları düzeltir. Telefonla taranan belgelerde ve yatay tablolarda sık görülen bu sorunu birkaç dokunuşla çözersin.",
      "Her sayfaya dokundukça 90 derece döner. İstersen bütün sayfaları birlikte sola ya da sağa çevirebilirsin. Döndürme sayfanın içeriğini yeniden işlemez, yalnızca yönünü değiştirir; bu yüzden kalite hiç düşmez.",
    ],
    steps: [
      "PDF dosyanı seç. Sayfalar küçük resim olarak görünür.",
      "Döndürmek istediğin sayfaya dokun; her dokunuş 90 derece çevirir.",
      "Bütün sayfalar için “Tümü” altındaki Sol ya da Sağ düğmelerini kullan.",
      "“Döndür ve kaydet” ile yeni dosyayı indir.",
    ],
    uses: [
      "Ters taranmış sayfaları düzeltmek",
      "Yatay hazırlanmış tablo ve grafikleri okunur hâle getirmek",
      "Telefonla çekilmiş belgelerin yönünü düzeltmek",
    ],
    tips: [
      "Hem döndürme hem sıralama yapacaksan Sayfaları Düzenle aracı ikisini birlikte yapar.",
    ],
    faq: [
      ["Döndürme kalıcı mı?", "Evet. Kaydettiğin dosya her PDF okuyucuda yeni yönüyle açılır."],
      ["Kalite kaybı olur mu?", "Hayır. Sayfanın içeriği değişmez, yalnızca görüntülenme yönü ayarlanır."],
    ],
  },

  compress: {
    intro: [
      "PDF Sıkıştır, dosya boyutunu küçülterek e-postayla gönderilebilir ve forma yüklenebilir hâle getirir. PDF'leri büyük yapan şey çoğunlukla içlerindeki yüksek çözünürlüklü görseller ve gömülü yazı tipleridir; araç bunları ihtiyaca göre optimize eder.",
      "Üç seviye var. Hafif, görüntüye dokunmadan kayıpsız küçültür. Önerilen, kaliteyi gözle görülür biçimde bozmadan boyutu belirgin azaltır. Maksimum ise en küçük dosyayı hedefler. İşlemi tarayıcında ya da metni korumak için güvenli bulut sunucusunda yaptırmayı seçebilirsin.",
    ],
    steps: [
      "Sıkıştırmak istediğin PDF'i seç.",
      "Sıkıştırma seviyesini seç: Hafif, Önerilen ya da Maksimum.",
      "İşlemin nerede yapılacağını seç: cihazında ya da bulutta.",
      "“Sıkıştır” düğmesine bas. Sonuç ekranında dosyanın yüzde kaç küçüldüğünü görürsün.",
    ],
    uses: [
      "E-posta eki sınırını aşan dosyaları gönderilebilir hâle getirmek",
      "Resmi başvuru formlarının dosya boyutu sınırına uymak",
      "Taranmış belgelerin kapladığı yeri azaltmak",
      "Bulut depolama alanından tasarruf etmek",
    ],
    tips: [
      "Cihazda güçlü sıkıştırma sayfaları görüntüye çevirir; metin artık seçilemez ve aranamaz. Metnin kalmasını istiyorsan Bulut'u seç.",
      "Dosya zaten optimize edilmişse daha fazla küçülmeyebilir; araç bunu sana söyler.",
      "Şifreli dosyalar cihazda yalnızca hafif sıkıştırılabilir. Daha fazla küçültmek için önce şifreyi kaldır.",
    ],
    faq: [
      ["Ne kadar küçülür?", "İçeriğe bağlı. Fotoğraf ve tarama içeren dosyalar çoğu zaman yüzde 50 ile 90 arası küçülür. Yalnızca metinden oluşan dosyalar zaten küçük olduğu için daha az kazanç sağlar."],
      ["Kalite bozulur mu?", "Hafif seviye kayıpsızdır. Önerilen seviyede fark çoğunlukla gözle görülmez. Maksimum seviyede görsellerde kalite düşüşü fark edilebilir."],
      ["Bulut sıkıştırma güvenli mi?", "Dosya şifreli bağlantıyla dönüştürme sunucusuna gönderilir ve işlemden sonra silinir. Hiç yüklemek istemiyorsan cihazda sıkıştırmayı seç."],
    ],
  },

  ocr: {
    intro: [
      "OCR (optik karakter tanıma), taranmış ya da fotoğraftan oluşturulmuş PDF'lerdeki yazıyı gerçek metne çevirir. İşlemden sonra belgede kelime arayabilir, metni seçip kopyalayabilir ve ekran okuyucularla okuyabilirsin.",
      "Sayfaların görünümü değişmez; görüntünün arkasına görünmez bir metin katmanı eklenir. Doğru sonuç için belgenin dilini seçmen önemlidir. Türkçe, İngilizce ya da ikisi birlikte seçilebilir. Bu araç dosyayı işlemek için güvenli bir sunucu kullanır.",
    ],
    steps: [
      "Taranmış PDF'ini seç.",
      "Belgenin dilini seç: Türkçe, İngilizce ya da ikisi birden.",
      "“Metni tanı” düğmesine bas.",
      "İşlem bitince aranabilir PDF'i indir ve Ctrl+F ile arama yaparak dene.",
    ],
    uses: [
      "Taranmış arşiv belgelerinde arama yapabilmek",
      "Eski bir kitaptan ya da makaleden alıntı kopyalamak",
      "PDF Asistanı veya PDF'den Word'e dönüştürme öncesinde belgeyi hazırlamak",
    ],
    tips: [
      "Düz, iyi ışıkta ve net taranmış sayfalar çok daha doğru tanınır.",
      "Türkçe karakterlerin (ç, ğ, ı, ö, ş, ü) doğru tanınması için dili mutlaka Türkçe seç.",
    ],
    faq: [
      ["El yazısını tanır mı?", "OCR basılı metin için tasarlanmıştır. Düzgün el yazısında kısmen çalışabilir ama sonuç garanti değildir."],
      ["Belgemin görünümü değişir mi?", "Hayır. Sayfa aynı görünür, yalnızca arkasına seçilebilir bir metin katmanı eklenir."],
      ["Günlük bir sınır var mı?", "Bulut araçlarını her gün belirli sayıda ücretsiz kullanabilirsin; hak ertesi gün yenilenir."],
    ],
  },

  repair: {
    intro: [
      "PDF Onar, açılmayan, hata veren ya da yarım inmiş PDF dosyalarını kurtarmaya çalışır. Bozuk dosya yapısını yeniden oluşturur ve okunabilen sayfaları yeni bir PDF'e kaydeder.",
      "Dosyalar en çok yarıda kesilen indirmeler, hatalı e-posta ekleri ve düzgün kapatılmamış programlar yüzünden bozulur. Araç bu tür yapısal hataların çoğunu düzeltebilir. İşlem güvenli bir dönüştürme sunucusunda yapılır.",
    ],
    steps: [
      "Açılmayan PDF dosyasını seç.",
      "“Onar” düğmesine bas.",
      "Onarılan dosyayı indir ve PDF okuyucunda aç.",
    ],
    uses: [
      "“Dosya bozuk” ya da “açılamıyor” hatası veren PDF'leri kurtarmak",
      "Eksik inmiş e-posta eklerini açılır hâle getirmek",
      "Bazı programlarda açılıp bazılarında açılmayan dosyaları düzeltmek",
    ],
    tips: [
      "Önce dosyayı yeniden indirmeyi dene; sorun yarım kalan bir indirmeyse en temiz çözüm budur.",
      "Onarılan dosyada bazı sayfalar eksikse o sayfaların verisi dosyada hiç kalmamış olabilir.",
    ],
    faq: [
      ["Her bozuk dosya kurtarılabilir mi?", "Hayır. Verisi tamamen silinmiş ya da üzerine yazılmış dosyalar kurtarılamaz; ancak yapısı bozulmuş dosyaların çoğu düzelir."],
      ["Dosyam saklanıyor mu?", "Hayır. Dosya şifreli bağlantıyla gönderilir ve işlemden sonra sunucudan silinir."],
    ],
  },

  scan: {
    intro: [
      "Belge Tara, telefonunun kamerasını bir tarayıcıya dönüştürür. Belgenin fotoğrafını çektiğinde kenarlarını otomatik bulur, perspektifi düzeltir ve sayfayı dümdüz, okunaklı bir PDF sayfasına çevirir.",
      "Köşeleri elle de ayarlayabilir, sonra Orijinal, İyileştir, Gri ya da Siyah-beyaz filtrelerinden birini seçebilirsin. Birden çok sayfayı tarayıp tek PDF'de toplarsın. Bütün işlem cihazında yapılır; fotoğrafların hiçbir yere yüklenmez.",
    ],
    steps: [
      "Telefonda kamerayı aç ya da bilgisayarda bir belge fotoğrafı seç.",
      "Araç belgenin kenarlarını bulur. Gerekirse köşeleri sürükleyerek düzelt.",
      "Bir filtre seç. Metin belgeleri için İyileştir ya da Siyah-beyaz en okunaklı sonucu verir.",
      "Diğer sayfaları da ekle, sırayı ayarla ve PDF'i oluştur.",
    ],
    uses: [
      "İmzalı bir formu tarayıcı olmadan PDF olarak geri göndermek",
      "Fiş, fatura ve makbuzları dijital arşive almak",
      "Ders notlarını ve tahtadaki yazıları kaydetmek",
      "Kimlik ya da belge fotokopisi yerine temiz bir PDF hazırlamak",
    ],
    tips: [
      "Belgeyi koyu renkli ve düz bir zemine koy; kenar tespiti çok daha isabetli olur.",
      "Gölge düşmemesi için ışığı karşıdan değil yandan al ve flaşı kapalı tut.",
      "Taramadan sonra metin aramak istiyorsan PDF'i OCR aracından geçir.",
    ],
    faq: [
      ["Uygulama yüklemem gerekiyor mu?", "Hayır. Tarama tarayıcıda çalışır. Daha sık kullanacaksan iOS uygulamamızda canlı kenar tespiti de var."],
      ["Fotoğraflarım bir yere gönderiliyor mu?", "Hayır. Kenar bulma, düzeltme ve PDF oluşturma tamamen cihazında yapılır."],
    ],
  },

  imagepdf: {
    intro: [
      "Fotoğraftan PDF aracı, JPG, PNG, WebP ve diğer görselleri tek bir PDF dosyasında toplar. Her görsel ayrı bir sayfa olur; sıralamayı sen belirlersin.",
      "Sayfa boyutunu (A4, Letter ya da görsele uydur) ve kenar boşluğunu seçebilirsin. Dikey ve yatay görseller sayfaya otomatik yerleşir. Dönüştürme tamamen tarayıcında yapılır.",
    ],
    steps: [
      "Görselleri seç ya da sayfaya sürükle.",
      "Sürükleyerek sıralarını ayarla; gerekirse kırp ya da filtre uygula.",
      "Sayfa boyutunu ve kenar boşluğunu seç.",
      "PDF'i oluştur ve indir.",
    ],
    uses: [
      "Telefonla çekilmiş belge fotoğraflarını tek PDF olarak göndermek",
      "Ödev ya da proje sayfalarını tek dosyada teslim etmek",
      "Bir fotoğraf albümünü paylaşılabilir bir PDF'e dönüştürmek",
    ],
    tips: [
      "Belgeler için A4 ve küçük kenar boşluğu, fotoğraflar için “Görsele uydur” daha iyi sonuç verir.",
      "Çok sayıda büyük fotoğraf ekleyeceksen önce Fotoğraf Küçült ile küçültürsen PDF de küçük olur.",
    ],
    faq: [
      ["Hangi formatları destekliyor?", "Tarayıcının açabildiği bütün görselleri: JPG, PNG, WebP ve GIF. iPhone fotoğraflarındaki HEIC formatı Safari'de doğrudan açılır."],
      ["Görsellerin kalitesi düşer mi?", "Görseller PDF'e yüksek kalitede yerleştirilir; baskıda net görünür."],
    ],
  },

  word_pdf: {
    intro: [
      "Word'den PDF aracı, DOC, DOCX, ODT ve RTF belgelerini PDF'e dönüştürür. PDF her cihazda ve programda aynı görünür; bu yüzden özgeçmiş, dilekçe, teklif ve ödev gibi belgeleri paylaşmanın en güvenli yoludur.",
      "Dönüştürme, Microsoft Office uyumlu bir motorla güvenli sunucuda yapılır. Yazı tipleri, tablolar, görseller, üst ve alt bilgiler ile sayfa düzeni korunur. Dosyan işlemden sonra sunucudan silinir.",
    ],
    steps: [
      "Word belgeni seç (.doc, .docx, .odt ya da .rtf).",
      "“Dönüştür” düğmesine bas.",
      "Oluşan PDF'i indir ya da başka bir araçla devam et.",
    ],
    uses: [
      "Özgeçmişi her bilgisayarda aynı görünecek şekilde göndermek",
      "Resmi başvurular için dilekçeyi PDF olarak hazırlamak",
      "Ödev ve tezleri teslim formatına çevirmek",
    ],
    tips: [
      "Özel bir yazı tipi kullandıysan, Word'de “yazı tiplerini dosyaya göm” seçeneğini açmak sonucu iyileştirir.",
      "Dönüştürdükten sonra imza eklemek için PDF İmzala aracına geçebilirsin.",
    ],
    faq: [
      ["Biçimlendirme bozulur mu?", "Hayır, sayfa düzeni korunur. Çok nadir kullanılan yazı tipleri benzer bir yazı tipiyle değiştirilebilir."],
      ["Dosya boyutu sınırı var mı?", "Bulut araçları 250 MB'ye kadar dosyaları işleyebilir."],
      ["Ücretli mi?", "Hayır. Bulut araçlarını her gün belirli sayıda ücretsiz kullanabilirsin."],
    ],
  },

  excel_pdf: {
    intro: [
      "Excel'den PDF aracı, XLS, XLSX ve ODS tablolarını PDF'e dönüştürür. Tablolar, hücre biçimleri, grafikler ve sayfa yapısı korunur; alıcı Excel'e sahip olmasa bile tabloyu doğru görür.",
      "Dönüştürme güvenli bir sunucuda Office uyumlu bir motorla yapılır. Excel'de belirlediğin yazdırma alanları ve sayfa yönü dikkate alınır.",
    ],
    steps: [
      "Excel dosyanı seç (.xls, .xlsx ya da .ods).",
      "“Dönüştür” düğmesine bas.",
      "PDF'i indir ve sayfaların doğru bölündüğünü kontrol et.",
    ],
    uses: [
      "Fiyat teklifleri ve faturaları değiştirilemez biçimde göndermek",
      "Raporları ve bütçe tablolarını yöneticiyle paylaşmak",
      "Tabloyu çıktı almaya hazırlamak",
    ],
    tips: [
      "Geniş tablolar için Excel'de sayfa yönünü yatay yapıp “Tek sayfaya sığdır” ayarını kullanırsan PDF daha düzgün olur.",
      "Yalnızca bir bölümü dönüştürmek istiyorsan Excel'de yazdırma alanı belirle.",
    ],
    faq: [
      ["Birden çok sayfa (sekme) dönüşür mü?", "Evet, sekmeler PDF'de ayrı sayfalar olarak yer alır."],
      ["Formüller PDF'de çalışır mı?", "Hayır. PDF formüllerin sonuçlarını gösterir; hesaplama yapmaz."],
    ],
  },

  ppt_pdf: {
    intro: [
      "PowerPoint'ten PDF aracı, PPT, PPTX ve ODP sunumlarını PDF'e dönüştürür. Her slayt bir sayfa olur; tasarım, yazı tipleri ve görseller korunur.",
      "PDF sunumu, PowerPoint yüklü olmayan bir bilgisayarda ya da telefonda göstermenin en kolay yoludur. Dosya boyutu da çoğu zaman orijinal sunumdan küçüktür. Dönüştürme güvenli bir sunucuda yapılır.",
    ],
    steps: [
      "Sunum dosyanı seç (.ppt, .pptx ya da .odp).",
      "“Dönüştür” düğmesine bas.",
      "PDF'i indir.",
    ],
    uses: [
      "Sunumu katılımcılara ders notu olarak dağıtmak",
      "Başka bir bilgisayarda yazı tipi bozulmadan sunum yapmak",
      "Portfolyo ve tanıtım dosyalarını paylaşmak",
    ],
    tips: [
      "Animasyonlar ve geçişler PDF'e aktarılmaz; her slaytın son hâli sayfa olur.",
      "Dosya büyük çıkarsa PDF Sıkıştır ile küçültebilirsin.",
    ],
    faq: [
      ["Konuşmacı notları da gelir mi?", "Hayır, PDF yalnızca slaytların kendisini içerir."],
      ["Videolar ne olur?", "Gömülü videolar PDF'de oynatılamaz; slaytta görünen kare kalır."],
    ],
  },

  pdf_image: {
    intro: [
      "PDF'den Görsele aracı, PDF sayfalarını JPG ya da PNG görsellerine dönüştürür. Bir sayfayı sosyal medyada paylaşmak, sunuma eklemek ya da görsel kabul eden bir forma yüklemek istediğinde kullanılır.",
      "Bütün sayfaları ya da yalnızca istediğin sayfaları dönüştürebilirsin. Düşük, Normal ve Yüksek çözünürlük seçenekleri var. İşlem tarayıcında yapılır.",
    ],
    steps: [
      "PDF dosyanı seç.",
      "Formatı (JPG ya da PNG) ve çözünürlüğü seç.",
      "Bütün sayfaları mı yoksa belirli sayfaları mı istediğini belirt (ör. 1-3, 5).",
      "Dönüştür ve görselleri tek tek ya da ZIP olarak indir.",
    ],
    uses: [
      "Bir afişi ya da broşürü Instagram'da paylaşmak",
      "PDF'deki bir grafiği sunuma eklemek",
      "Yalnızca görsel kabul eden sistemlere belge yüklemek",
    ],
    tips: [
      "JPG daha küçük dosya verir ve fotoğraflı sayfalar için idealdir. Keskin metin ve çizgiler için PNG daha iyidir.",
      "Baskı için Yüksek çözünürlüğü, ekranda paylaşım için Normal'i seç.",
    ],
    faq: [
      ["Görseller ne kadar net olur?", "Yüksek çözünürlükte sayfalar baskı kalitesinde dönüştürülür."],
      ["Dosyalarım yükleniyor mu?", "Hayır, sayfalar tarayıcında görsele çevrilir."],
    ],
  },

  pdf_word: {
    intro: [
      "PDF'den Word'e aracı, PDF dosyalarını düzenlenebilir DOCX belgelerine dönüştürür. Paragraflar, başlıklar, tablolar ve görseller Word'de düzenlenebilecek şekilde yeniden oluşturulur.",
      "Taranmış PDF'lerde metin tanıma (OCR) devreye girer. Belgenin dilini Türkçe ya da İngilizce olarak seçmen, harflerin doğru tanınmasını sağlar. Dönüştürme güvenli bir sunucuda yapılır ve dosyan işlemden sonra silinir.",
    ],
    steps: [
      "PDF dosyanı seç.",
      "Belgenin dilini seç; bu ayar özellikle taranmış belgelerde önemlidir.",
      "“Dönüştür” düğmesine bas.",
      "DOCX dosyasını indir ve Word, Pages ya da Google Dokümanlar'da aç.",
    ],
    uses: [
      "Elinde yalnızca PDF'i kalan bir belgeyi güncellemek",
      "Bir sözleşme şablonunu kendine göre düzenlemek",
      "PDF'deki tabloları ve metinleri başka bir belgede kullanmak",
    ],
    tips: [
      "Çok sütunlu dergi sayfaları ve karmaşık tasarımlar dönüşümden sonra biraz düzeltme gerektirebilir.",
      "Şifreli PDF'lerin şifresini araç sorar; şifreyi bilmediğin dosyalar dönüştürülemez.",
    ],
    faq: [
      ["Türkçe karakterler bozulur mu?", "Hayır. Metni olan PDF'lerde karakterler olduğu gibi aktarılır. Taranmış belgelerde dili Türkçe seçersen ç, ğ, ı, ö, ş, ü doğru tanınır."],
      ["Tablolar korunur mu?", "Evet, tablolar Word tablosu olarak oluşturulur."],
      ["Günlük sınır var mı?", "Bulut araçlarını her gün belirli sayıda ücretsiz kullanabilirsin."],
    ],
  },

  pdf_excel: {
    intro: [
      "PDF'den Excel'e aracı, PDF'deki tabloları düzenlenebilir XLSX çalışma sayfalarına aktarır. Banka ekstreleri, fiyat listeleri ve raporlardaki rakamları elle yeniden yazmana gerek kalmaz.",
      "Araç sayfadaki tabloları bulur, satır ve sütunları hücrelere yerleştirir. Taranmış belgeler için metin tanıma da yapılır. Dönüştürme güvenli bir sunucuda gerçekleşir.",
    ],
    steps: [
      "Tablo içeren PDF'ini seç.",
      "Belgenin dilini seç.",
      "“Dönüştür” düğmesine bas.",
      "XLSX dosyasını indir ve Excel ya da Google E-Tablolar'da aç.",
    ],
    uses: [
      "Banka ekstresindeki harcamaları analiz etmek",
      "Tedarikçi fiyat listelerini karşılaştırmak",
      "Rapor tablolarındaki verilerle grafik hazırlamak",
    ],
    tips: [
      "Kenarlıkları belirgin tablolar en temiz sonucu verir.",
      "Dönüştürmeden sonra rakamların sayı olarak tanındığını (sola değil sağa yaslandığını) kontrol et.",
    ],
    faq: [
      ["Metin de aktarılır mı?", "Evet, tablo dışındaki metinler de çalışma sayfasına yerleştirilir; ama araç en iyi tablolarda çalışır."],
      ["Her sayfa ayrı sekme mi olur?", "Belgenin yapısına göre tablolar bir ya da birden çok sayfaya yerleşir."],
    ],
  },

  pdf_ppt: {
    intro: [
      "PDF'den PowerPoint'e aracı, PDF sayfalarını düzenlenebilir PPTX slaytlarına dönüştürür. Elinde yalnızca PDF'i olan bir sunumu yeniden düzenlemek ya da sayfaları kendi sunumunda kullanmak için idealdir.",
      "Her PDF sayfası bir slayt olur. Metinler düzenlenebilir kutular olarak, görseller ayrı nesneler olarak yerleştirilir. Dönüştürme güvenli bir sunucuda yapılır.",
    ],
    steps: [
      "PDF dosyanı seç.",
      "Belgenin dilini seç.",
      "“Dönüştür” düğmesine bas ve PPTX dosyasını indir.",
    ],
    uses: [
      "PDF olarak gönderilmiş bir sunumu güncellemek",
      "Rapor sayfalarını toplantı sunumuna eklemek",
      "Eski bir sunumun tasarımını yeniden kullanmak",
    ],
    tips: [
      "Sonuçta yazı tiplerini kendi şablonundakilerle değiştirerek tutarlı bir görünüm elde edebilirsin.",
    ],
    faq: [
      ["Animasyonlar gelir mi?", "Hayır. PDF animasyon içermediği için slaytlar düz olarak oluşturulur."],
      ["Slaytlar düzenlenebilir mi?", "Evet, metin kutuları ve görseller PowerPoint'te tek tek düzenlenebilir."],
    ],
  },

  image_compress: {
    intro: [
      "Fotoğraf Küçült aracı, JPG, PNG ve WebP görsellerin dosya boyutunu gözle görülür kalite kaybı olmadan küçültür. Telefonla çekilen 4-8 MB'lık fotoğraflar çoğu zaman birkaç yüz kilobayta iner.",
      "Üç hazır seviye var: Yüksek kalite, Dengeli ve En küçük. İstersen “Hedef boyut” ile her fotoğrafın belirli bir KB değerinin altında kalmasını sağlayabilirsin; bu, boyut sınırı olan başvuru formları için çok kullanışlıdır. Bütün işlem tarayıcında yapılır.",
    ],
    steps: [
      "Fotoğrafları seç ya da sayfaya sürükle. Birden çok fotoğrafı aynı anda işleyebilirsin.",
      "Bir sıkıştırma seviyesi seç ya da hedef boyutu KB olarak yaz.",
      "“Sıkıştır” düğmesine bas.",
      "Küçültülen fotoğrafları tek tek ya da ZIP olarak indir.",
    ],
    uses: [
      "Fotoğrafları e-posta ya da WhatsApp ile daha hızlı göndermek",
      "Başvuru formlarındaki “en fazla 200 KB” gibi sınırlara uymak",
      "Web sitesindeki görselleri hızlandırmak",
      "Telefonun ve bulut depolamanın dolmasını önlemek",
    ],
    tips: [
      "Paylaşım için Dengeli seviye neredeyse her zaman yeterlidir.",
      "Boyut hâlâ büyükse Fotoğraf Boyutlandır ile piksel ölçüsünü de küçült; ikisi birlikte en iyi sonucu verir.",
    ],
    faq: [
      ["Fotoğraflarım yükleniyor mu?", "Hayır. Sıkıştırma tamamen tarayıcında yapılır."],
      ["Kalite ne kadar düşer?", "Yüksek kalite ve Dengeli seviyelerde fark çoğu ekranda görülmez. En küçük seviye e-posta ve form yüklemeleri içindir."],
      ["Kaç fotoğrafı aynı anda sıkıştırabilirim?", "Belirli bir sınır yok; onlarca fotoğrafı tek seferde işleyebilirsin."],
    ],
  },

  image_resize: {
    intro: [
      "Fotoğraf Boyutlandır aracı, görsellerin genişliğini ve yüksekliğini değiştirir. Yüzdeyle (ör. %50), piksel ölçüsüyle ya da uzun kenarı belirli bir değere getirerek boyutlandırabilirsin.",
      "En-boy oranı korunur, yani fotoğraf basık ya da uzamış görünmez. Birden çok fotoğrafı aynı ayarla tek seferde boyutlandırabilirsin. İşlem tarayıcında yapılır.",
    ],
    steps: [
      "Fotoğrafları seç.",
      "Boyutlandırma şeklini seç: Yüzde, Piksel ya da Uzun kenar.",
      "Değeri gir; yeni ölçüler önizlemede görünür.",
      "“Boyutlandır” düğmesine bas ve sonuçları indir.",
    ],
    uses: [
      "Vesikalık ya da profil fotoğrafını istenen piksel ölçüsüne getirmek",
      "Blog ve e-ticaret görsellerini aynı genişliğe ayarlamak",
      "Büyük fotoğrafları sunuma eklemeden önce küçültmek",
    ],
    tips: [
      "Web için uzun kenarı 1600-2000 piksel yapmak çoğu ekranda net görünür ve dosyayı ciddi biçimde küçültür.",
      "Küçük bir fotoğrafı büyütmek ayrıntı eklemez; büyütme bulanık görünebilir.",
    ],
    faq: [
      ["En-boy oranı bozulur mu?", "Hayır, oran her zaman korunur."],
      ["Dosya boyutu da küçülür mü?", "Evet. Piksel sayısı azaldıkça dosya da küçülür."],
    ],
  },

  dwg_pdf: {
    intro: [
      "DWG'den PDF aracı, AutoCAD çizimlerini yüksek kaliteli vektörel PDF'e dönüştürür. Vektörel PDF, ne kadar yakınlaştırırsan yakınlaştır keskin kalır; çizgiler, yazılar ve ölçülendirmeler seçilebilir.",
      "Kaydedilmiş düzeni, model alanını ya da bütün düzenleri (her biri ayrı sayfa) dönüştürebilirsin. Kağıt boyutu, renkli, gri ya da siyah-beyaz çıktı, katmanların korunması ve sayfaya sığdırma ayarlanabilir. AutoCAD 2.5'ten 2025'e kadar DWG, DXF ve DWF dosyaları desteklenir. Dönüştürme güvenli bir sunucuda yapılır.",
    ],
    steps: [
      "DWG dosyanı seç.",
      "Neyi dönüştüreceğini seç: Kaydedilmiş düzen, Model alanı ya da Tüm düzenler.",
      "Kağıt boyutunu, renk modunu ve katman seçeneklerini ayarla.",
      "“Dönüştür” düğmesine bas ve PDF'i indir.",
    ],
    uses: [
      "AutoCAD'i olmayan müşteriye ya da şantiyeye proje göndermek",
      "Belediye ve kurum başvuruları için çizimleri PDF'e çevirmek",
      "Projeleri tablet ve telefonda görüntülemek",
      "Çizim paftalarını yazdırmaya hazırlamak",
    ],
    tips: [
      "Paftalar düzen (layout) sekmelerinde hazırlandıysa “Tüm düzenler” ile her paftayı ayrı sayfa olarak alırsın.",
      "“Katmanları koru” açıkken PDF okuyucunda katmanları açıp kapatabilirsin.",
      "Baskıda renkler soluk çıkıyorsa Siyah-beyaz modunu dene.",
    ],
    faq: [
      ["Çizimim vektörel mi kalıyor?", "Evet. Çıktı vektörel PDF'dir; çizgiler pikselleşmez ve ölçek korunur."],
      ["Hangi AutoCAD sürümleri destekleniyor?", "AutoCAD 2.5'ten 2025'e kadar kaydedilmiş DWG, DXF ve DWF dosyaları."],
      ["Dış referanslar (xref) ne olur?", "Dosyaya gömülü olmayan dış referanslar dönüştürmeye dahil edilemez. Göndermeden önce AutoCAD'de “Bind” ile çizime bağlamanı öneririz."],
    ],
  },

  dxf_pdf: {
    intro: [
      "DXF'den PDF aracı, DXF çizim dosyalarını vektörel PDF'e dönüştürür. DXF, AutoCAD, LibreCAD, SolidWorks, lazer kesim ve CNC yazılımları arasında çizim taşımak için kullanılan yaygın bir formattır.",
      "Çıktı vektörel olduğu için çizgiler her yakınlaştırmada keskin kalır. Kağıt boyutu, renk modu, katmanlar ve sayfaya sığdırma seçenekleri DWG dönüştürmeyle aynıdır. Dönüştürme güvenli bir sunucuda yapılır.",
    ],
    steps: [
      "DXF dosyanı seç.",
      "Model alanını ya da düzenleri seç.",
      "Kağıt boyutu ve renk ayarlarını yap.",
      "Dönüştür ve PDF'i indir.",
    ],
    uses: [
      "Lazer kesim ve CNC çizimlerini müşteri onayına göndermek",
      "Farklı CAD programlarından gelen çizimleri herkesin açabileceği biçime getirmek",
      "Teknik resimleri arşivlemek",
    ],
    tips: [
      "Çizim sayfaya küçük sığıyorsa “Sayfaya sığdır” seçeneğinin açık olduğundan emin ol.",
      "Teknik resimlerde ince çizgilerin belirgin olması için Siyah-beyaz modu genellikle en okunaklı sonucu verir.",
    ],
    faq: [
      ["DXF ile DWG arasındaki fark nedir?", "DWG, AutoCAD'in kendi kapalı formatıdır. DXF ise programlar arası değişim için tasarlanmış açık bir formattır. Aracımız ikisini de kabul eder."],
      ["Ölçek korunur mu?", "Evet, vektörel çıktıda oranlar korunur."],
    ],
  },

  cad_image: {
    intro: [
      "CAD'den Görsele aracı, DWG, DXF ve DWF çizimlerini PNG, JPG ya da SVG görsellerine dönüştürür. Bir çizimi web sitesinde göstermek, sunuma eklemek ya da mesajla paylaşmak için idealdir.",
      "PNG ve JPG için çözünürlüğü (DPI) seçebilirsin. SVG ise vektörel olduğu için her boyutta keskin kalır ve web sayfalarında doğrudan kullanılabilir. Dönüştürme güvenli bir sunucuda yapılır.",
    ],
    steps: [
      "CAD dosyanı seç.",
      "Çıktı formatını seç: PNG, JPG ya da SVG.",
      "PNG ve JPG için çözünürlüğü ayarla.",
      "Dönüştür ve görseli indir.",
    ],
    uses: [
      "Proje çizimlerini portfolyoda ya da web sitesinde göstermek",
      "Çizimi WhatsApp veya e-postayla hızlıca paylaşmak",
      "Sunum ve raporlara plan ya da kesit eklemek",
    ],
    tips: [
      "Ekran için 150 DPI, baskı için 300 DPI çoğu zaman yeterlidir.",
      "Teknik çizimlerde PNG, JPG'ye göre çizgileri daha temiz tutar.",
    ],
    faq: [
      ["SVG ne işe yarar?", "SVG vektörel bir görsel formatıdır. Tarayıcılarda ve tasarım programlarında kalite kaybı olmadan büyütülebilir."],
      ["Birden çok düzen varsa ne olur?", "Seçtiğin alana göre çizim bir ya da birden çok görsele dönüştürülür."],
    ],
  },

  annotate: {
    intro: [
      "PDF Düzenle aracı, PDF'in üzerine kalemle çizmeni, metni fosforlu kalemle vurgulamanı ve istediğin yere yazı eklemeni sağlar. Bir belgeyi incelerken not almak ya da bir formu doldurmak için birebirdir.",
      "Kalem, fosforlu kalem ve metin araçları için farklı renkler var. Yaptığın her işaret sayfaya kalıcı olarak eklenir ve PDF her okuyucuda aynı görünür. Bütün işlem tarayıcında yapılır.",
    ],
    steps: [
      "PDF dosyanı aç.",
      "Üst çubuktan Kalem, Fosforlu kalem ya da Metin aracını ve bir renk seç.",
      "Sayfanın üzerinde çiz, vurgula ya da yazmak istediğin yere dokunup metni gir.",
      "Bitirdiğinde kaydet ve yeni PDF'i indir.",
    ],
    uses: [
      "Bir taslağa düzeltme notları eklemek",
      "Ders notlarında önemli yerleri vurgulamak",
      "Basılı olarak doldurulması istenen formları dijital doldurmak",
      "Bir plan ya da görsel üzerinde işaretleme yapmak",
    ],
    tips: [
      "Yanlış bir işareti geri alma düğmesiyle silebilirsin.",
      "İmza eklemek istiyorsan PDF İmzala aracı imzanı kaydeder ve her seferinde yeniden çizmen gerekmez.",
    ],
    faq: [
      ["Mevcut metni değiştirebilir miyim?", "Bu araç PDF'e yeni içerik ekler. Var olan metni değiştirmek için PDF'den Word'e dönüştürüp Word'de düzenlemeni öneririz."],
      ["Dosyam yükleniyor mu?", "Hayır, bütün düzenleme tarayıcında yapılır."],
    ],
  },

  sign: {
    intro: [
      "PDF İmzala, imzanı parmağınla ya da fareyle çizip belgede istediğin yere yerleştirmeni sağlar. Yazıcı, tarayıcı ve kağıt olmadan bir sözleşmeyi ya da formu birkaç saniyede imzalayıp geri gönderebilirsin.",
      "İmzan bu tarayıcıda kaydedilir; bir sonraki belgede yeniden çizmen gerekmez. İmzayı sürükleyerek taşıyabilir, köşesinden çekerek boyutlandırabilir, istersen bütün sayfalara uygulayabilirsin. İmza ve belge hiçbir sunucuya gönderilmez.",
    ],
    steps: [
      "İmzalamak istediğin PDF'i aç.",
      "“Yeni imza” ile imzanı çiz ya da kaydedilmiş imzanı seç.",
      "İmzayı sayfada doğru yere sürükle ve köşesinden boyutunu ayarla.",
      "“İmzala” düğmesine bas ve imzalı PDF'i indir.",
    ],
    uses: [
      "Kira sözleşmesi, izin formu ya da teklif onayını imzalayıp geri göndermek",
      "Okul ve kurum formlarını çıktı almadan imzalamak",
      "Her sayfanın paraflanması gereken belgeleri hızlıca hazırlamak",
    ],
    tips: [
      "İmzayı telefonda parmağınla çizmek, bilgisayarda fareyle çizmekten daha doğal sonuç verir.",
      "Her sayfaya paraf gerekiyorsa “Tüm sayfalara uygula” seçeneğini kullan.",
    ],
    faq: [
      ["Bu imza hukuken geçerli mi?", "Çizilerek eklenen imza, günlük işlerin çoğunda kabul edilen basit bir elektronik imzadır. Türkiye'de ıslak imzayla eş değer sayılan “güvenli elektronik imza” ise yetkili bir kurumdan alınan sertifikayla atılır. Önemli resmi işlemlerde karşı tarafın hangi imzayı istediğini sor."],
      ["İmzam nerede saklanıyor?", "Yalnızca bu tarayıcıda. İstediğin zaman silebilirsin; hiçbir sunucuya gönderilmez."],
    ],
  },

  watermark: {
    intro: [
      "Filigran Ekle, PDF sayfalarının üzerine “GİZLİ”, “TASLAK”, “ÖRNEK” ya da şirket adın gibi bir metin basar. Filigran, belgenin izinsiz kullanılmasını zorlaştırır ve belgenin durumunu herkese açıkça gösterir.",
      "Yazıyı, boyutunu, rengini ve saydamlığını (%5 ile %80 arası) seçebilirsin. Çapraz, yatay ya da sayfayı döşeyen tekrarlı yerleşim seçenekleri var. Değişiklikleri önizlemede anında görürsün. İşlem tarayıcında yapılır.",
    ],
    steps: [
      "PDF dosyanı seç.",
      "Filigran metnini yaz.",
      "Yerleşimi, boyutu, rengi ve saydamlığı önizlemeye bakarak ayarla.",
      "“Filigran ekle” düğmesine bas ve dosyayı indir.",
    ],
    uses: [
      "Taslak belgeleri “TASLAK” olarak işaretlemek",
      "Kimlik ya da tapu fotokopisini “Yalnızca X başvurusu içindir” yazısıyla korumak",
      "Teklif ve tasarım dosyalarına şirket adını eklemek",
    ],
    tips: [
      "Kimlik fotokopilerine kime ve ne amaçla verildiğini filigran olarak yazmak, kötüye kullanılmasını zorlaştırır.",
      "Metnin okunabilir kalması için saydamlığı %20-30 civarında tut.",
    ],
    faq: [
      ["Filigran kaldırılabilir mi?", "Filigran sayfaya içerik olarak eklenir; sıradan PDF okuyucularla kaldırılamaz. Yine de güçlü düzenleme araçlarıyla kaldırılabileceğini unutma."],
      ["Belgenin metni seçilebilir kalır mı?", "Evet. Filigran üstüne eklenir; belgenin kendi metni değişmez."],
    ],
  },

  page_numbers: {
    intro: [
      "Sayfa Numarası aracı, PDF'in her sayfasına numara basar. Numaranın konumunu (üst ya da alt; sol, orta ya da sağ), biçimini (“3”, “Sayfa 3” ya da “3 / 12”) ve yazı boyutunu seçebilirsin.",
      "Numaralandırmayı istediğin sayıdan başlatabilir ve kapak sayfasını atlayabilirsin. Tez, rapor ve başvuru dosyaları gibi sayfa numarası istenen belgeler için idealdir. İşlem tarayıcında yapılır.",
    ],
    steps: [
      "PDF dosyanı seç.",
      "Konumu altı seçenekten birine dokunarak belirle.",
      "Biçimi, başlangıç numarasını ve yazı boyutunu seç; kapak sayfasını atlamak istiyorsan işaretle.",
      "“Numara ekle” düğmesine bas ve dosyayı indir.",
    ],
    uses: [
      "Tez ve ödevlerde sayfa numarası kuralına uymak",
      "Birleştirilmiş başvuru dosyalarında sayfaları takip edilebilir yapmak",
      "Toplantıda “5. sayfaya bakalım” diyebilmek",
    ],
    tips: [
      "Birden çok dosyayı birleştirdikten sonra numara eklersen numaralar baştan sona kesintisiz olur.",
      "“3 / 12” biçimi, alıcının belgenin eksiksiz olup olmadığını anlamasını kolaylaştırır.",
    ],
    faq: [
      ["Kapak sayfası numarasız kalabilir mi?", "Evet. “Kapak sayfasını atla” seçeneği ilk sayfayı numarasız bırakır."],
      ["Numaralar mevcut yazının üstüne biner mi?", "Numara sayfa kenarına yakın, küçük bir boşluğa yerleştirilir. Kenar boşluğu çok dar sayfalarda boyutu küçültmen yeterli olur."],
    ],
  },

  protect: {
    intro: [
      "PDF Şifrele, dosyanı bir parolayla kilitler. Parolayı bilmeyen kimse belgeyi açamaz. Şifreleme, bankaların ve devlet kurumlarının da kullandığı AES-256 standardıyla yapılır.",
      "Maaş bordrosu, sağlık raporu, kimlik fotokopisi ya da sözleşme gibi kişisel bilgiler içeren belgeleri e-postayla göndermeden önce şifrelemek iyi bir alışkanlıktır. Şifreleme tarayıcında yapılır; dosyan da parolan da hiçbir yere gönderilmez.",
    ],
    steps: [
      "Şifrelemek istediğin PDF'i seç.",
      "Bir parola yaz ve tekrar gir.",
      "“Şifrele” düğmesine bas ve korumalı dosyayı indir.",
      "Parolayı alıcıya dosyayla aynı kanaldan değil, ayrı bir yoldan (örneğin telefonla) ilet.",
    ],
    uses: [
      "Kişisel ve finansal belgeleri e-postayla güvenle göndermek",
      "Müşteri dosyalarını bulut depolamada korumak",
      "Paylaşılan bilgisayarlarda gizli belgeleri saklamak",
    ],
    tips: [
      "En az 10 karakterli, harf, rakam ve sembol içeren bir parola kullan.",
      "Parolayı unutursan dosya açılamaz. Parolayı güvenli bir parola yöneticisinde sakla.",
    ],
    faq: [
      ["Şifreleme ne kadar güvenli?", "AES-256, bugün bilinen yöntemlerle kırılamayan bir standarttır. Asıl risk zayıf paroladır; uzun ve tahmin edilmesi zor bir parola seç."],
      ["Zaten şifreli bir dosyayı yeniden şifreleyebilir miyim?", "Evet. Yeni parola eskisinin yerine geçer."],
      ["Parolamı kaydediyor musunuz?", "Hayır. Parola yalnızca şifreleme sırasında tarayıcında kullanılır."],
    ],
  },

  unlock: {
    intro: [
      "Şifre Kaldır aracı, parolasını bildiğin bir PDF'den şifreyi kaldırır. Her açışta parola yazmak zorunda kalmazsın; dosyayı birleştirmek, sıkıştırmak ya da yazdırmak da kolaylaşır.",
      "Banka ekstreleri, e-faturalar ve bordrolar sık sık parolayla gelir. Bu araç, parolayı bir kez girmeni ister ve şifresiz bir kopya oluşturur. İşlem tarayıcında yapılır.",
    ],
    steps: [
      "Şifreli PDF'i seç.",
      "Parolasını gir; araç parolanın doğru olduğunu doğrular.",
      "“Şifreyi kaldır” düğmesine bas ve şifresiz dosyayı indir.",
    ],
    uses: [
      "Her ay parolayla gelen ekstreleri arşivlemek",
      "Şifreli bir belgeyi başka PDF'lerle birleştirmek",
      "Parola yüzünden yazdırılamayan bir dosyayı yazdırmak",
    ],
    tips: [
      "Şifresiz kopyayı yalnızca güvendiğin cihazlarda sakla.",
    ],
    faq: [
      ["Parolasını bilmediğim bir dosyayı açabilir mi?", "Hayır. Bu araç yalnızca parolasını bildiğin dosyalar içindir; parola kırma yapmaz."],
      ["Orijinal dosyam değişir mi?", "Hayır, şifresiz yeni bir kopya oluşturulur."],
    ],
  },
};
