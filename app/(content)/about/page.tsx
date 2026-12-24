import type { Metadata } from "next";

import { Bilingual } from "@/components/content";
import { GuideBody } from "@/components/guide-body";
import { APP_STORE_URL, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Hakkında · About",
  description: "PDFixx nedir, dosyalarını nasıl işler, hangi araçları sunar ve nasıl ücretsiz kalır.",
  alternates: { canonical: "/about" },
};

const tr = `# PDFixx hakkında

PDFixx, PDF, fotoğraf ve teknik çizim dosyalarıyla yapılan günlük işleri tek bir yerde toplayan ücretsiz bir araç setidir. Bir başvuru dosyasını birleştirmek, bir sözleşmeyi imzalamak, taranmış bir belgeyi aranabilir yapmak, bir fotoğrafı form sınırına göre küçültmek ya da bir AutoCAD çizimini herkesin açabileceği bir PDF'e çevirmek... Bunların hepsini hesap açmadan, program kurmadan ve çoğu zaman dosyanı hiçbir yere yüklemeden yapabilirsin.

## Neden yaptık?

PDF araçları sunan sitelerin çoğu dosyanı kendi sunucularına yükletir, günlük sınırlar koyar ve basit bir iş için bile üyelik ister. Oysa birleştirme, bölme, sıkıştırma, imzalama ya da şifreleme gibi işler bugün tarayıcının içinde, dosya cihazından hiç çıkmadan yapılabilir. PDFixx'i, bu işleri olabildiğince gizli, hızlı ve sade yapmak için geliştirdik.

## Dosyalarına ne oluyor?

Gizlilik, PDFixx'in tasarımındaki ilk ilkedir. Her aracın sayfasında dosyanın nerede işlendiği açıkça yazar.

- **Tarayıcında çalışan araçlar:** [Birleştir](/merge-pdf), [Böl](/split-pdf), [Sayfaları Düzenle](/organize-pdf), [Döndür](/rotate-pdf), cihazda [sıkıştırma](/compress-pdf), [İmzala](/sign-pdf), [Filigran](/watermark-pdf), [Sayfa Numarası](/add-page-numbers), [Şifrele](/protect-pdf), [Şifre Kaldır](/unlock-pdf), [PDF Düzenle](/edit-pdf), [PDF'den Görsele](/pdf-to-jpg), [Belge Tara](/scan-to-pdf), [Fotoğraftan PDF](/jpg-to-pdf), [Fotoğraf Küçült](/compress-image) ve [Fotoğraf Boyutlandır](/resize-image). Bu araçlarda dosyan cihazından hiç çıkmaz.
- **Güvenli bulut kullanan araçlar:** Word, Excel ve PowerPoint dönüştürmeleri, [OCR](/ocr-pdf), [PDF Onar](/repair-pdf), bulut sıkıştırma ve [DWG](/dwg-to-pdf), DXF dönüştürmeleri. Bu işler özel yazılım gerektirdiği için dosya şifreli bağlantıyla bir dönüştürme sunucusuna gönderilir ve işlemden sonra silinir.
- **[PDF Asistanı](/ai-pdf-assistant):** Cevap verebilmek için belgenin içeriğini Anthropic'in Claude modeline gönderir. Bunu başlamadan önce açıkça soran bir onay ekranı gösteririz. PDFixx sunucusu belgeni saklamaz.

İşlediğin dosyalar, sonradan yeniden açabilmen için yalnızca bu tarayıcının yerel depolamasında tutulur ve [Dosyalarım](/files) sayfasından istediğin zaman silinebilir. Ayrıntılar için [gizlilik politikamızı](/privacy) okuyabilirsin.

## Neler yapabilirsin?

- **Düzenleme:** PDF'leri birleştir, böl, sayfaların sırasını değiştir, döndür ve sil.
- **Optimize etme:** PDF'leri sıkıştır, taranmış belgeleri OCR ile aranabilir yap, bozuk dosyaları onar.
- **Dönüştürme:** Word, Excel, PowerPoint ve fotoğrafları PDF'e; PDF'leri Word, Excel, PowerPoint ve görsele çevir.
- **Fotoğraf araçları:** Fotoğrafları kalite kaybı olmadan küçült ve boyutlandır.
- **CAD çizimleri:** DWG, DXF ve DWF dosyalarını vektörel PDF'e ya da PNG, JPG, SVG görsellere dönüştür.
- **İmzalama ve güvenlik:** İmza at, filigran ve sayfa numarası ekle, PDF'leri AES-256 ile şifrele.
- **Yapay zekâ:** Uzun belgeleri özetle, önemli noktaları listele, çevir ve belge hakkında soru sor.

## Rehberler

Araçları doğru kullanmak, aracın kendisi kadar önemlidir. [Rehberler](/guides) bölümünde PDF sıkıştırmadan elektronik imzanın hukuki geçerliliğine, telefonla belge taramadan DWG ile DXF arasındaki farka kadar pek çok konuyu adım adım anlatıyoruz. Rehberleri araçlar değiştikçe güncelliyoruz.

## Web ve iOS

Bu site, [PDFixx iOS uygulamasının](${APP_STORE_URL}) web sürümüdür ve aynı araçları sunar. iPhone ve iPad uygulamasında bunlara ek olarak çevrimdışı çalışma, canlı kenar tespitli tarama, Face ID ile korunan gizli klasör ve daha yüksek yapay zekâ sınırı sunan Pro üyelik bulunur.

## PDFixx nasıl ücretsiz kalıyor?

Web sitesindeki bütün araçlar ücretsizdir ve hesap gerektirmez. Sitenin giderlerini (sunucular, dönüştürme hizmetleri ve yapay zekâ) sayfalarda gösterilen reklamlarla ve iOS uygulamasındaki isteğe bağlı Pro üyelikle karşılıyoruz. Reklamlar yalnızca içerik sayfalarında, araçları kullanırken dikkatini dağıtmayacak yerlerde gösterilir; dosyalarının ya da belgelerinin içeriği reklam için hiçbir zaman kullanılmaz.

## İletişim

Bir hata bulduysan, bir özellik önermek istiyorsan ya da bir sorun yaşıyorsan [${SUPPORT_EMAIL}](mailto:${SUPPORT_EMAIL}) adresine yazabilirsin. Gelen her mesajı okuyoruz. Diğer iletişim seçenekleri için [İletişim](/contact) sayfasına bakabilirsin.`;

const en = `# About PDFixx

PDFixx is a free set of tools for everyday work with PDFs, photos and technical drawings, all in one place. Merging an application file, signing a contract, making a scanned document searchable, shrinking a photo to meet a form's limit, or turning an AutoCAD drawing into a PDF anyone can open: you can do all of it without an account, without installing anything, and usually without uploading your file anywhere.

## Why we built it

Most PDF websites make you upload your file to their servers, set daily limits and ask you to sign up even for simple tasks. Yet merging, splitting, compressing, signing and encrypting can now be done inside the browser, without the file ever leaving your device. We built PDFixx to make these jobs as private, fast and simple as possible.

## What happens to your files?

Privacy is the first principle in how PDFixx is designed. Every tool's page says clearly where your file is processed.

- **Tools that run in your browser:** [Merge](/merge-pdf), [Split](/split-pdf), [Organize Pages](/organize-pdf), [Rotate](/rotate-pdf), on-device [compression](/compress-pdf), [Sign](/sign-pdf), [Watermark](/watermark-pdf), [Page Numbers](/add-page-numbers), [Protect](/protect-pdf), [Unlock](/unlock-pdf), [Edit & Annotate](/edit-pdf), [PDF to Image](/pdf-to-jpg), [Scan Document](/scan-to-pdf), [Photo to PDF](/jpg-to-pdf), [Compress Photos](/compress-image) and [Resize Photos](/resize-image). With these, your file never leaves your device.
- **Tools that use a secure cloud:** Word, Excel and PowerPoint conversions, [OCR](/ocr-pdf), [Repair PDF](/repair-pdf), cloud compression and [DWG](/dwg-to-pdf) and DXF conversions. These need specialized software, so the file is sent over an encrypted connection to a conversion server and deleted after processing.
- **The [PDF Assistant](/ai-pdf-assistant):** sends the document's content to Anthropic's Claude so it can answer. We show a consent screen that asks about this clearly before you start. The PDFixx server doesn't store your document.

Files you work on are kept only in this browser's local storage so you can open them again, and you can delete them any time from [My Files](/files). See our [privacy policy](/privacy) for details.

## What you can do

- **Organize:** merge, split, reorder, rotate and delete PDF pages.
- **Optimize:** compress PDFs, make scans searchable with OCR, repair damaged files.
- **Convert:** Word, Excel, PowerPoint and photos to PDF; PDFs to Word, Excel, PowerPoint and images.
- **Photo tools:** shrink and resize photos without visible quality loss.
- **CAD drawings:** turn DWG, DXF and DWF files into vector PDFs or PNG, JPG and SVG images.
- **Signing and security:** sign, add watermarks and page numbers, encrypt PDFs with AES-256.
- **AI:** summarize long documents, list key points, translate, and ask questions about them.

## Guides

Using a tool well matters as much as the tool itself. In our [guides](/guides) we walk through everything from compressing PDFs and the legal validity of electronic signatures to scanning with your phone and the difference between DWG and DXF. We update them as the tools change.

## Web and iOS

This site is the web version of the [PDFixx iOS app](${APP_STORE_URL}) and offers the same tools. The iPhone and iPad app adds offline use, scanning with live edge detection, a Face ID private folder, and an optional Pro subscription with a higher AI limit.

## How PDFixx stays free

Every tool on the website is free and needs no account. We cover the site's costs (servers, conversion services and AI) with ads shown on the pages and the optional Pro subscription in the iOS app. Ads appear only on content pages, in places that don't get in the way while you use a tool, and the content of your files and documents is never used for advertising.

## Contact

If you've found a bug, want to suggest a feature or have a problem, write to [${SUPPORT_EMAIL}](mailto:${SUPPORT_EMAIL}). We read every message. See the [Contact](/contact) page for other options.`;

/** The first line is the page title; the rest is the article body. */
function Page({ source }: { source: string }) {
  const [title, ...rest] = source.split("\n");
  return (
    <>
      <h1>{title.replace(/^# /, "")}</h1>
      <GuideBody source={rest.join("\n")} />
    </>
  );
}

export default function AboutPage() {
  return <Bilingual tr={<Page source={tr} />} en={<Page source={en} />} />;
}
